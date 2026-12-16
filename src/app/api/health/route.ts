import { NextResponse } from "next/server";
import { db, motivoBd } from "@/lib/db";
import { contextosVistos } from "@/lib/sistema/peticion";
import { APP_VERSION } from "@/lib/version";
import { conManejo } from "@/lib/sistema/contrato";

export const dynamic = "force-dynamic";

// v27 ESTABILIDAD — latido del server que el watchdog del cliente consulta.
// Si falla 3 veces seguidas, el cliente muestra "RECONECTANDO" y recarga
// cuando vuelve: el usuario ya no ve "la página se cayó" sin explicación.
//
// v84.0 FORTUNA DE GUERRA — ADIÓS A LOS FALSOS "SE CAYÓ LA CONEXIÓN":
// la consulta de BD ya NO puede colgar el latido. Supabase (plan gratis) a
// veces tarda o se pausa → antes el route devolvía 503 o se pasaba del
// timeout del cliente y el watchdog contaba 3 fallos seguidos → overlay
// RECONECTANDO en pantalla aunque la app funcionaba perfectamente (todo el
// progreso vive en localStorage). Ahora:
//   · la consulta corre contra un reloj de 3.5s (Promise.race)
//   · el route SIEMPRE responde 200 si el proceso Next está vivo (que es lo
//     único que el watchdog necesita saber); el estado de la BD va en el payload
//     como db: "up" | "slow" | "down" para diagnóstico.
const DB_TIMEOUT_MS = 3500;

// v473.0 MISIÓN 002 FASE 4 — migrada a conManejo (una a una). El contrato del
// latido NO cambia: el watchdog sigue recibiendo siempre 200 con db/memoria.
export const GET = conManejo("/api/health", async (req, t0) => {
  const started = t0;

  // v476.32 · LA PRUEBA DE INSISTENCIA · ?bd=N (1..10)
  // Un solo SELECT 1 por latido no caza un fallo que aparece en 1 de cada 10
  // consultas: el barrido de 320 rutas sí lo vio («la base no respondió»), el
  // latido no. Aquí se hacen N consultas DENTRO de la misma petición —mismo
  // isolate, mismo binding— y se declara cada intento con su motivo. Es el
  // instrumento que faltaba para nombrar el fallo en vez de adivinarlo.
  // v476.41 · LA PRUEBA DE MODELO · ?modelo=1
  // El incidente: TODAS las rutas con consultas de modelo respondían 503 (0/10)
  // mientras SELECT 1 seguía en 35-50 ms. Dos caminos a la misma base, uno sano y
  // otro muerto — y el motivo no salía en ningún sitio porque las rutas se lo
  // callan en su fail-soft. Aquí se ejecutan tres consultas de modelo y se declara
  // cada una con su tiempo y su mensaje, para no volver a adivinar.
  if (new URL(req.url).searchParams.get("modelo") === "1") {
    const d = db as unknown as Record<string, {
      count: () => Promise<number>;
      findMany: (a?: unknown) => Promise<unknown[]>;
    }>;
    const pruebas: Array<{ nombre: string; ok: boolean; ms: number; n?: number; motivo?: string }> = [];
    const correr = async (nombre: string, fn: () => Promise<unknown>) => {
      const t = Date.now();
      try {
        const r = await fn();
        pruebas.push({ nombre, ok: true, ms: Date.now() - t, n: Array.isArray(r) ? r.length : Number(r) });
      } catch (e) {
        pruebas.push({ nombre, ok: false, ms: Date.now() - t, motivo: String((e as Error)?.message ?? e).slice(0, 240) });
      }
    };
    await correr("newsVerify.count", () => d.newsVerify.count());
    await correr("newsVerify.findMany+votes", () => d.newsVerify.findMany({ take: 2, include: { votes: true } }));
    await correr("newsItem.count", () => d.newsItem.count());
    return NextResponse.json(
      { ok: true, version: APP_VERSION, prueba_modelo: pruebas, db_motivo: motivoBd().motivo },
      { headers: { "Cache-Control": "no-store" } }
    );
  }

  const veces = Math.max(0, Math.min(10, Number(new URL(req.url).searchParams.get("bd") ?? 0)));
  if (veces > 0) {
    const intentos: Array<{ ok: boolean; ms: number; motivo?: string }> = [];
    for (let i = 0; i < veces; i++) {
      const t = Date.now();
      try {
        await db.$queryRaw`SELECT 1`;
        intentos.push({ ok: true, ms: Date.now() - t });
      } catch (e) {
        intentos.push({
          ok: false,
          ms: Date.now() - t,
          motivo: (e instanceof Error ? e.message : String(e)).slice(0, 160),
        });
      }
    }
    const fallos = intentos.filter((x) => !x.ok).length;
    return NextResponse.json(
      {
        ok: true,
        version: APP_VERSION,
        prueba_bd: { intentos: veces, fallos, detalle: intentos, ...contextosVistos() },
        db_motivo: motivoBd().motivo,
      },
      { headers: { "Cache-Control": "no-store" } }
    );
  }
  let dbStatus: "up" | "slow" | "down" = "down";
  try {
    await Promise.race([
      db.$queryRaw`SELECT 1`,
      new Promise((_, rej) => setTimeout(() => rej(new Error("db-timeout")), DB_TIMEOUT_MS)),
    ]);
    dbStatus = "up";
  } catch (e) {
    dbStatus = e instanceof Error && e.message === "db-timeout" ? "slow" : "down";
  }
  const mem = process.memoryUsage();
  // v476.28: cuando la BD no está «up», el latido dice POR QUÉ (ya saneado: sin
  // rutas ni credenciales). Un semáforo sin motivo no sirve para arreglar nada.
  const fallo = dbStatus === "up" ? null : motivoBd();
  return NextResponse.json(
    {
      ok: true, // el PROCESO responde: para el cliente esto es lo que importa
      db: dbStatus,
      ms: Date.now() - started,
      rss: Math.round(mem.rss / 1048576),
      heap: Math.round(mem.heapUsed / 1048576),
      uptime: Math.round(process.uptime()),
      version: APP_VERSION,
      ...(fallo ? { db_motivo: fallo.motivo, db_fallos: fallo.veces, db_cuando: fallo.cuando } : {}),
    },
    { headers: { "Cache-Control": "no-store" } }
  );
});
