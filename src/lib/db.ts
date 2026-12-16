import fs from "fs"
import path from "path"
import { PrismaClient } from '@prisma/client'
import { PrismaD1 } from '@prisma/adapter-d1'
import { getCloudflareContext } from '@opennextjs/cloudflare'

// v183.1 EL RELEVO — LA BD RESPIRA EN VERCEL:
// la casa corre con SQLite (db/custom.db, 38 modelos, comprometida al repo),
// pero en Vercel el filesystem del lambda es DE SOLO LECTURA y el .env no
// viaja (gitignored): DATABASE_URL no existe allí o apunta a un camino que
// el motor no puede abrir → /api/health reportaba db:"down" y las 48 rutas
// API vivían en fail-soft para siempre. Cura sin servicios externos, fiel a
// la casa SQLite:
//   ① BUSCAR el archivo real: la ruta de DATABASE_URL (los file: relativos
//      se resuelven contra cwd/prisma y cwd, como hace Prisma contra el
//      schema) o los candidatos canónicos db/custom.db y prisma/db/custom.db.
//   ② si el archivo es ESCRIBIBLE (casa local) → se usa tal cual: cero cambio.
//   ③ si es de SOLO LECTURA o no abrible (Vercel) → se copia a /tmp (el único
//      rincón escribible del lambda) y el cliente apunta allí: la BD despierta
//      de verdad (db:"up") con los datos del repo.
//   ④ si no hay archivo → cliente como siempre: las rutas siguen en fail-soft
//      honesto (nunca colgar el boot).
// Ephemeral honesto: cada instancia del lambda tiene su copia — lo comunitario
// vive por-instancia mientras el progreso real del piloto vive en localStorage
// (ley de la casa desde v27).

function primeraExistente(rutas: string[]): string | null {
  for (const r of rutas) {
    try {
      const abs = path.resolve(r)
      if (fs.existsSync(abs) && fs.statSync(abs).size > 0) return abs
    } catch {
      // candidato muerto, siguiente
    }
  }
  return null
}

function resolverDbUrl(): string | undefined {
  try {
    const envUrl = process.env.DATABASE_URL
    const candidatos: string[] = []
    if (envUrl && envUrl.startsWith("file:")) {
      const rel = envUrl.slice(5)
      // Prisma resuelve los file: relativos contra el DIRECTORIO DEL SCHEMA
      candidatos.push(path.join(process.cwd(), "prisma", rel))
      candidatos.push(rel)
    }
    candidatos.push(path.join(process.cwd(), "db", "custom.db"))
    candidatos.push(path.join(process.cwd(), "prisma", "db", "custom.db"))
    const archivo = primeraExistente(candidatos)
    if (!archivo) return undefined

    try {
      fs.accessSync(archivo, fs.constants.W_OK)
      return `file:${archivo}` // casa local: escribible, tal cual
    } catch {
      // Vercel: read-only → copia escribible en /tmp (una vez por instancia)
      const destino = "/tmp/vanguard-custom.db"
      try {
        if (!fs.existsSync(destino) || fs.statSync(destino).size === 0) {
          fs.copyFileSync(archivo, destino)
        }
        // la copia hereda el modo del original (p.ej. 444) y SQLite necesita
        // escribir WAL/journal: la copia SIEMPRE se vuelve escribible
        try {
          fs.chmodSync(destino, 0o644)
        } catch {
          // chmod fallido (FS exótico): el fail-soft de las rutas cubre
        }
        return `file:${destino}`
      } catch {
        return undefined // sin /tmp no hay milagro: fail-soft de siempre
      }
    }
  } catch {
    return undefined
  }
}

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

// v443.1 LA MEMORIA EN D1 — en un Worker (workerd) no hay motor nativo de
// Prisma ni archivo SQLite: la casa usa D1 (la SQLite de Cloudflare, binding
// «DB» en wrangler.jsonc) con el adaptador oficial @prisma/adapter-d1. El
// binding solo existe DENTRO de una petición, así que `db` es un proxy que
// pide el cliente de la petición en curso (uno por binding, reutilizado).
// Si D1 no está (sin binding), toda consulta se rechaza y las rutas caen en su
// fail-soft de siempre. En Vercel/local nada cambia.
const EN_WORKERD =
  typeof navigator !== "undefined" &&
  (navigator as { userAgent?: string }).userAgent === "Cloudflare-Workers"

function clienteAusente(): PrismaClient {
  const rechazo = () => {
    anotarFalloBd(estadoBd.motivo || "BD no disponible en Cloudflare Workers (sin binding DB o sin contexto de petición)");
    return Promise.reject(new Error("BD no disponible en Cloudflare Workers"));
  }
  const hoja: ProxyHandler<(...a: unknown[]) => unknown> = {
    get: (_t, prop) => (prop === "then" ? undefined : new Proxy(() => undefined, hoja)),
    apply: () => rechazo(),
  }
  return new Proxy(() => undefined, hoja) as unknown as PrismaClient
}

// v476.28 · EL LATIDO DICE POR QUÉ — el semáforo de la BD decía "down" y nada
// más. Medido desde fuera, /api/health devolvía db:"down" con ms:0 en ~1 de cada
// 3 peticiones (y las rutas de BD caían en su fail-soft), un fallo INSTANTÁNEO:
// no es una consulta lenta, es una consulta que no llega a salir. Sin el motivo,
// el diagnóstico de la casa no puede distinguir «D1 no disponible», «sin binding»
// o «I/O de otra petición» — los tres se ven igual. Aquí queda el motivo de la
// última vez, saneado (sin rutas ni credenciales), para que /api/health lo diga.
const estadoBd: { motivo: string; cuando: number; veces: number } = { motivo: "", cuando: 0, veces: 0 };

export function motivoBd(): { motivo: string; cuando: number; veces: number } {
  return { ...estadoBd };
}

/** Sanea un mensaje de error de BD: sin rutas, sin URLs, sin credenciales. */
function sanearBd(mensaje: string): string {
  return mensaje
    .replace(/\b(file:|https?:\/\/)\S+/gi, "[ruta]")
    .replace(/\b[A-Za-z0-9_-]{32,}\b/g, "[credencial]")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 140);
}

function anotarFalloBd(motivo: string): void {
  estadoBd.motivo = sanearBd(motivo);
  estadoBd.cuando = Date.now();
  estadoBd.veces += 1;
}

const clientesD1 = new WeakMap<object, PrismaClient>()

// v476.34 · contador de contextos de petición vistos por esta instancia: si sube
// con cada petición, el cliente se está estrenando por petición (lo que se
// busca); si se queda clavado, `getCloudflareContext()` devuelve algo estable y
// el remedio degenera en el comportamiento anterior — saberlo es la diferencia
// entre creer y medir.
let contextosVistos = 0
const idsContexto = new WeakMap<object, number>()
function idDelContexto(): number {
  try {
    const ctx = getCloudflareContext() as unknown as object
    let id = idsContexto.get(ctx)
    if (id === undefined) {
      id = ++contextosVistos
      idsContexto.set(ctx, id)
    }
    return id
  } catch {
    return 0
  }
}
export function contextosBd(): { contextos: number; idActual: number } {
  return { contextos: contextosVistos, idActual: idDelContexto() }
}
const AUSENTE = EN_WORKERD ? clienteAusente() : (null as unknown as PrismaClient)

function clienteD1(forzarNuevo = false): PrismaClient {
  try {
    // v476.34 · EL CLIENTE NO HEREDA PROMESAS MUERTAS.
    //
    // Medido bajo carga mixta (64 peticiones contra 12 rutas con BD): 20 de 250
    // consultas fallaban con «This promise was created by a request that has
    // since ended, so it can never settle». El cliente se cacheaba POR BINDING y
    // el binding vive todo el isolate: si una consulta quedaba colgada cuando su
    // petición terminaba (un timeout que abandona, un cliente que corta), la
    // siguiente petición heredaba esa promesa muerta y su consulta no llegaba a
    // salir — el db:"down" con ms:0 del latido y los 503 de las rutas.
    //
    // Ahora se cachea POR CONTEXTO DE PETICIÓN: cada petición estrena su cliente
    // (mismo binding, otra entrada en el mapa) y una promesa colgada muere con la
    // petición que la creó. No se envuelve la consulta: la PrismaPromise sigue
    // siendo perezosa, que es lo que el lote de Prisma necesita.
    //
    // Si `getCloudflareContext()` devolviera un contexto estable, esto degenera
    // en el comportamiento anterior (mismo cliente, mismo binding): no empeora.
    const ctx = getCloudflareContext() as unknown as object
    const env = (ctx as { env?: Record<string, unknown> }).env ?? {};
    const binding = env.DB as object | undefined
    if (!binding) {
      anotarFalloBd("binding DB ausente en el entorno de la petición");
      return AUSENTE
    }
    const clave = (ctx as object) ?? binding;
    let c = forzarNuevo ? undefined : clientesD1.get(clave)
    if (!c) {
      c = new PrismaClient({ adapter: new PrismaD1(binding as never), log: ['error'] })
      clientesD1.set(clave, c)
    }
    return c
  } catch (e) {
    anotarFalloBd(`sin contexto de Cloudflare: ${e instanceof Error ? e.message : String(e)}`)
    return AUSENTE
  }
}

function clienteWorkerd(): PrismaClient {
  return new Proxy({} as PrismaClient, {
    get: (_t, prop) => {
      if (prop === "then") return undefined
      const real = clienteD1();
      const c = real as unknown as Record<string | symbol, unknown>
      const v = c[prop]
      // Conservar PrismaPromise perezosa; observar .then inicia I/O antes del lote.
      // Adopción mínima del respaldo revisado de Umbral (PR172).
      return typeof v === "function" ? v.bind(c) : v
    },
  })
}

const urlResuelta = EN_WORKERD ? undefined : resolverDbUrl()

export const db: PrismaClient = EN_WORKERD
  ? clienteWorkerd()
  : globalForPrisma.prisma ??
  new PrismaClient({
    // v27 ESTABILIDAD: log de queries desactivado (llenaba el log y frenaba el server
    // en sesiones largas) — solo errores. WAL + busy_timeout evitan "database is locked"
    // cuando varios paneles poll-ean a la vez.
    log: ['error', 'warn'],
    ...(urlResuelta ? { datasources: { db: { url: urlResuelta } } } : {}),
  })

if (!EN_WORKERD && process.env.NODE_ENV !== 'production') globalForPrisma.prisma = db

// v27: aplicar pragmas SQLite una sola vez por proceso
let pragmasDone = false
export async function ensureDbPragmas(): Promise<void> {
  if (pragmasDone) return
  pragmasDone = true
  try {
    // v127.0: TODOS los PRAGMA con asignación devuelven una fila en SQLite
    // ("Execute returned results" en el canal de ejecución) — todo por queryRaw
    await db.$queryRawUnsafe("PRAGMA journal_mode=WAL")
    await db.$queryRawUnsafe("PRAGMA busy_timeout=5000")
    await db.$queryRawUnsafe("PRAGMA synchronous=NORMAL")
  } catch {
    // si falla (p.ej. migrando), no rompe el boot
  }
}

if (!EN_WORKERD) void ensureDbPragmas()
