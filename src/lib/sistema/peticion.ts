// ═══════════════════════════════════════════════════════════════════
// v476.35 · LA IDENTIDAD DE LA PETICIÓN
//
// POR QUÉ EXISTE: en workerd, una promesa creada por una petición NO puede
// resolverse en otra — «This promise was created by a request that has since
// ended, so it can never settle». Medido bajo carga mixta: 20 de 250 consultas
// fallaban así, y el barrido lo veía como 503 en /api/ugc, /api/verify,
// /api/mp/stats, /api/nucleo/acontecimientos y /api/live/*.
//
// La causa no era la base: era CACHEAR PROMESAS ENTRE PETICIONES. `memoriaCorta`
// guardaba la promesa en vuelo por isolate y la servía a la siguiente petición.
// Y el cliente de Prisma se cacheaba por binding, que también vive el isolate.
//
// Este módulo da lo único que hace falta para arreglarlo bien: saber si dos
// llamadas ocurren en la MISMA petición. `getCloudflareContext()` devuelve un
// objeto por petición; su identidad (WeakMap) es esa respuesta.
//
// Fuera de workers (Node, pruebas, Vercel) devuelve 0 para todo el proceso: el
// comportamiento de siempre, sin cambios.
// ═══════════════════════════════════════════════════════════════════
import { getCloudflareContext } from "@opennextjs/cloudflare";

const EN_WORKERD =
  typeof navigator !== "undefined" &&
  (navigator as { userAgent?: string }).userAgent === "Cloudflare-Workers";

const ids = new WeakMap<object, number>();
let vistos = 0;

/** Identidad de la petición en curso. 0 = fuera de workers (todo el proceso). */
export function idPeticion(): number {
  if (!EN_WORKERD) return 0;
  try {
    const ctx = getCloudflareContext() as unknown as object;
    if (!ctx) return 0;
    let id = ids.get(ctx);
    if (id === undefined) {
      id = ++vistos;
      ids.set(ctx, id);
    }
    return id;
  } catch {
    return 0;
  }
}

/** Cuántos contextos de petición ha visto esta instancia (para diagnosticar). */
export function contextosVistos(): { contextos: number; idActual: number } {
  return { contextos: vistos, idActual: idPeticion() };
}
