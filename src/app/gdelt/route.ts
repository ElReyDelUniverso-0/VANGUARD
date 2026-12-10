// v461.0 EL TALLER DE NOTICIAS — proxy GDELT DOC 2.0.
// El mando (termómetro, cruzamiento de crisis, fichas de país) y la pestaña
// Noticias del NEXO llaman a /gdelt?query=…&mode=artlist&format=json.
// GDELT limita a ~1 petición cada 5 s, así que la respuesta buena se queda
// 3 minutos en el borde y el resto del tráfico golpea la caché, no a GDELT.
// Contrato devuelto: el JSON nativo de GDELT ({ articles:[{ title, url, domain, seendate, … }] }).
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const sp = req.nextUrl.searchParams;
  const query = (sp.get("query") || "").trim();
  if (!query) return NextResponse.json({ articles: [] }, { status: 400 });
  const p = new URL("https://api.gdeltproject.org/api/v2/doc/doc");
  p.searchParams.set("query", query.slice(0, 500));
  p.searchParams.set("mode", sp.get("mode") || "artlist");
  const max = Math.min(Number(sp.get("maxrecords")) || 25, 250);
  p.searchParams.set("maxrecords", String(max));
  p.searchParams.set("format", sp.get("format") || "json");
  const timespan = sp.get("timespan");
  if (timespan) p.searchParams.set("timespan", timespan.slice(0, 16));
  const sort = sp.get("sort");
  if (sort) p.searchParams.set("sort", sort.slice(0, 24));
  try {
    const r = await fetch(p.toString(), {
      headers: { "user-agent": "VANGUARD/1.0 (+https://vanguard.vanguard-casa.workers.dev/nexo)" },
      cache: "no-store",
      signal: AbortSignal.timeout(12000),
    });
    const txt = await r.text();
    try {
      const j = JSON.parse(txt);
      return NextResponse.json(j, {
        headers: { "cache-control": "public, s-maxage=180, stale-while-revalidate=900" },
      });
    } catch {
      // GDELT responde 200 con texto de rate-limit: se sirve vacío y rotulado.
      return NextResponse.json(
        { articles: [], aviso: "GDELT pidió esperar unos segundos" },
        { status: 502, headers: { "cache-control": "no-store" } },
      );
    }
  } catch {
    return NextResponse.json(
      { articles: [] },
      { status: 502, headers: { "cache-control": "no-store" } },
    );
  }
}
