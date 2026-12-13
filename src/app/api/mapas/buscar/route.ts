// v474.0 MISIÓN 002 · DEPARTAMENTO DE MAPAS — buscador de lugares con ficha.
// GET /api/mapas/buscar?q=santo domingo → fichas OSM (nombre, categoría, bbox).
// Fuente viva y citada: Nominatim de OpenStreetMap (ODbL) — geocodificación
// pública, sin clave, con atribución impresa. Si la fuente calla, 502 honesto.
// cache 24 h: una coordenada no se mueve; también ahorra cuota a Nominatim.
import { NextResponse } from "next/server";
import { anotar } from "@/lib/sistema/actividad";

export const revalidate = 86400;

type LugarNominatim = {
  display_name: string;
  name?: string;
  category?: string;
  type?: string;
  lat: string;
  lon: string;
  boundingbox?: [string, string, string, string];
};

export async function GET(req: Request) {
  const url = new URL(req.url);
  const q = (url.searchParams.get("q") ?? "").trim();
  if (q.length < 2) {
    return NextResponse.json(
      { ok: false, error: "Escribe al menos 2 letras para buscar un lugar" },
      { status: 400 }
    );
  }
  try {
    const r = await fetch(
      `https://nominatim.openstreetmap.org/search?format=jsonv2&limit=5&q=${encodeURIComponent(q)}`,
      {
        signal: AbortSignal.timeout(8000),
        headers: {
          // Nominatim pide identificación honesta: quién llama y para qué
          "User-Agent": "VANGUARD/474 (https://vanguard.vanguard-casa.workers.dev)",
          Accept: "application/json",
        },
      }
    );
    if (!r.ok) throw new Error(`Nominatim respondió ${r.status}`);
    const filas = (await r.json()) as LugarNominatim[];
    return NextResponse.json(
      {
        ok: true,
        total: filas.length,
        lugares: filas.map((l) => ({
          nombre: l.name ?? l.display_name.split(",")[0],
          ficha: l.display_name,
          categoria: `${l.category ?? "?"} · ${l.type ?? "?"}`,
          centro: { lat: Number(l.lat), lng: Number(l.lon) },
          // bbox de OSM: [sur, norte, oeste, este]
          bbox: l.boundingbox
            ? {
                sur: Number(l.boundingbox[0]),
                norte: Number(l.boundingbox[1]),
                oeste: Number(l.boundingbox[2]),
                este: Number(l.boundingbox[3]),
              }
            : null,
          fuente: "OpenStreetMap · Nominatim (ODbL)",
        })),
        atribucion: "© colaboradores de OpenStreetMap (ODbL) · geocodificación Nominatim",
      },
      { headers: { "Cache-Control": "s-maxage=86400, stale-while-revalidate=604800" } }
    );
  } catch (e) {
    anotar("error", "buscador-lugares", {
      modulo: "departamentos",
      resultado: "fallo",
      detalle: `q=${q.slice(0, 40)}`,
      error: String(e).slice(0, 120),
    });
    return NextResponse.json(
      {
        ok: false,
        error: "Nominatim (OpenStreetMap) no respondió — sin resultados fabricados",
        fuente: "OpenStreetMap · Nominatim",
      },
      { status: 502 }
    );
  }
}
