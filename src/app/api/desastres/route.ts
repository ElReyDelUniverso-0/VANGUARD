// ============================================================
// v473.0 · MISIÓN 002 · FASE 4 — /api/desastres migrada al contrato
// conManejo (una a una, como manda docs/CORE.md). El cuerpo legado
// { usgs, eonet } NO cambia: el Radar de /desastres lo lee tal cual.
// El dato de desastres tolera 5 minutos de frescura → revalidate +
// cacheable: antes cada visita costaba dos fetches externos y en el plan
// gratis de Workers (10 ms de CPU por visita) eso era el reloj que corre.
// ============================================================
import { NextResponse } from "next/server";
import { obtenerFuente } from "@/lib/desastres/datos";
import { conManejo, cacheable } from "@/lib/sistema/contrato";

// ISR: la respuesta se regenera como mucho cada 5 min (occache/D1 en Workers).
export const revalidate = 300;

export const GET = conManejo("/api/desastres", async () => {
  const [usgs, eonet] = await Promise.all([obtenerFuente("usgs"), obtenerFuente("eonet")]);
  return NextResponse.json({ usgs, eonet }, { headers: cacheable(300) });
});
