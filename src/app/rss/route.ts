// v461.0 EL TALLER DE NOTICIAS — proxy RSS para el mando y EL NEXO.
// Los módulos del mando (1/2/3/60…) y la capa de mapa del NEXO ya llamaban a
// /rss?url=… (ONU News, GDACS, Al Jazeera). Este archivo hace que la puerta
// exista de verdad en producción. Contrato devuelto:
//   { fuente, captura, articulos:[{ t: título, l: enlace, f: fecha, g?: [lat,lng] }] }
// g (coordenadas georss) solo viene si la fuente la trae (GDACS); el mando la
// usa como bandera de gravedad y el NEXO como marcador del mapa.
import { NextRequest, NextResponse } from "next/server";

const DOMINIOS_OK = [
  "news.un.org",
  "www.gdacs.org",
  "gdacs.org",
  "www.aljazeera.com",
  "aljazeera.com",
];

const des = (s: string) =>
  s
    .replace(/<!\[CDATA\[|\]\]>/g, "")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&amp;/g, "&");

function lee(tag: string, xml: string): string {
  const m = xml.match(new RegExp("<" + tag + "[^>]*>([\\s\\S]*?)</" + tag + ">", "i"));
  return m ? des(m[1].trim()) : "";
}

function articulo(bloque: string) {
  const enlace =
    lee("link", bloque) ||
    (bloque.match(/<link[^>]*href="([^"]+)"/i)?.[1] ?? "");
  const punto = bloque.match(/<georss:point[^>]*>\s*(-?[\d.]+)[\s,]+(-?[\d.]+)/i);
  const a: { t: string; l: string; f: string; g?: [number, number] } = {
    t: lee("title", bloque),
    l: enlace,
    f: lee("pubDate", bloque) || lee("updated", bloque) || lee("date", bloque),
  };
  if (punto) a.g = [Number(punto[1]), Number(punto[2])];
  return a;
}

export async function GET(req: NextRequest) {
  const url = req.nextUrl.searchParams.get("url") || "";
  let u: URL;
  try {
    u = new URL(url);
  } catch {
    return NextResponse.json({ articulos: [], error: "url invalida" }, { status: 400 });
  }
  const ok = DOMINIOS_OK.some((d) => u.hostname === d || u.hostname.endsWith("." + d));
  if (!ok) {
    return NextResponse.json({ articulos: [], error: "dominio no autorizado" }, { status: 403 });
  }
  try {
    const r = await fetch(u.toString(), {
      headers: { "user-agent": "VANGUARD/1.0 (+https://vanguard.vanguard-casa.workers.dev/nexo)" },
      cache: "no-store",
      signal: AbortSignal.timeout(15000),
    });
    const xml = await r.text();
    const items = [...xml.matchAll(/<(?:item|entry)[\s\S]*?<\/(?:item|entry)>/gi)]
      .slice(0, 60)
      .map((m) => articulo(m[0]));
    return NextResponse.json(
      { fuente: u.hostname, captura: new Date().toISOString(), articulos: items },
      { headers: { "cache-control": "public, s-maxage=180, stale-while-revalidate=900" } },
    );
  } catch {
    return NextResponse.json(
      { articulos: [], error: "fuente no respondio" },
      { status: 502, headers: { "cache-control": "no-store" } },
    );
  }
}
