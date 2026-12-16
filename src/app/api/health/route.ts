import { NextResponse } from "next/server";
import { sondearBd, type ResultadoSondeoBd } from "@/lib/db";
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
export const GET = conManejo("/api/health", async (_req, t0) => {
  const started = t0;
  let reloj: ReturnType<typeof setTimeout> | undefined;
  const resultado = await Promise.race([
    sondearBd(),
    new Promise<ResultadoSondeoBd | "consulta_lenta">(resolver => {
      reloj = setTimeout(() => resolver("consulta_lenta"), DB_TIMEOUT_MS);
    }),
  ]).finally(() => clearTimeout(reloj));
  const dbStatus = resultado === "up" ? "up" : resultado === "consulta_lenta" ? "slow" : "down";
  const mem = process.memoryUsage();
  return NextResponse.json(
    {
      ok: true, // el PROCESO responde: para el cliente esto es lo que importa
      db: dbStatus,
      ms: Date.now() - started,
      rss: Math.round(mem.rss / 1048576),
      heap: Math.round(mem.heapUsed / 1048576),
      uptime: Math.round(process.uptime()),
      version: APP_VERSION,
      ...(resultado !== "up" ? { db_motivo: resultado, db_cuando: Date.now() } : {}),
    },
    { headers: { "Cache-Control": "no-store" } }
  );
});
