// v474.0 MISIÓN 002 · DEPARTAMENTO DE DATOS — serie real del Banco Mundial.
// GET /api/datos/serie?pais=DOM&indicador=SP.POP.TOTL         → JSON de la serie
// GET /api/datos/serie?pais=DOM&indicador=SP.POP.TOTL&formato=csv → CSV descargable
// Fuente viva y citada: api.worldbank.org (datos abiertos del Banco Mundial).
// Si la fuente calla, responde 502 con el error honesto: jamás se fabrica un
// dato ni se rellena una serie. cache 1 h: la estadística anual no cambia por minuto.
import { NextResponse } from "next/server";
import { anotar } from "@/lib/sistema/actividad";

export const revalidate = 3600;

const INDICADORES: Record<string, { nombre: string; unidad: string }> = {
  "SP.POP.TOTL": { nombre: "Población total", unidad: "personas" },
  "NY.GDP.MKTP.CD": { nombre: "PIB (US$ corrientes)", unidad: "US$" },
  "SP.DYN.LE00.IN": { nombre: "Esperanza de vida al nacer", unidad: "años" },
  "EN.ATM.CO2E.KT": { nombre: "CO₂ emisiones (kt)", unidad: "kilotoneladas" },
  "AG.LND.TOTL.K2": { nombre: "Superficie terrestre", unidad: "km²" },
};

export async function GET(req: Request) {
  const url = new URL(req.url);
  const pais = (url.searchParams.get("pais") ?? "DOM").toUpperCase().slice(0, 3);
  const indicador = url.searchParams.get("indicador") ?? "SP.POP.TOTL";
  const formato = url.searchParams.get("formato") ?? "json";
  const meta = INDICADORES[indicador] ?? { nombre: indicador, unidad: "" };

  try {
    const r = await fetch(
      `https://api.worldbank.org/v2/country/${pais}/indicator/${indicador}?format=json&per_page=60&date=2000:2025`,
      { signal: AbortSignal.timeout(8000), headers: { Accept: "application/json" } }
    );
    if (!r.ok) throw new Error(`Banco Mundial respondió ${r.status}`);
    const j = (await r.json()) as Array<
      Array<{ country?: { value?: string }; date?: string; value?: number | null }> | undefined
    >;
    const filas = (j?.[1] ?? [])
      .filter((f) => f.date && f.value !== null && f.value !== undefined)
      .map((f) => ({ etiqueta: f.date as string, valor: f.value as number }))
      .sort((a, b) => a.etiqueta.localeCompare(b.etiqueta));
    const nombrePais = j?.[1]?.[0]?.country?.value ?? pais;

    if (formato === "csv") {
      const csv = [
        `# Serie: ${meta.nombre} (${meta.unidad}) — ${nombrePais}`,
        `# Fuente: Banco Mundial, api.worldbank.org (datos abiertos) — consultado 2026-12-10`,
        `anio,valor`,
        ...filas.map((f) => `${f.etiqueta},${f.valor}`),
      ].join("\n");
      return new NextResponse(csv, {
        headers: {
          "Content-Type": "text/csv; charset=utf-8",
          "Content-Disposition": `attachment; filename="banco-mundial-${pais}-${indicador}.csv"`,
        },
      });
    }

    return NextResponse.json(
      {
        ok: true,
        pais: { iso: pais, nombre: nombrePais },
        indicador: { id: indicador, ...meta },
        serie: filas,
        fuente: "Banco Mundial (api.worldbank.org) · datos abiertos",
        csv: `/api/datos/serie?pais=${pais}&indicador=${indicador}&formato=csv`,
      },
      { headers: { "Cache-Control": "s-maxage=3600, stale-while-revalidate=86400" } }
    );
  } catch (e) {
    anotar("error", "serie-banco-mundial", {
      modulo: "departamentos",
      resultado: "fallo",
      detalle: `indicador=${indicador} pais=${pais}`,
      error: String(e).slice(0, 120),
    });
    return NextResponse.json(
      {
        ok: false,
        error: "El Banco Mundial no respondió — serie no disponible, sin datos inventados",
        fuente: "Banco Mundial (api.worldbank.org)",
      },
      { status: 502 }
    );
  }
}
