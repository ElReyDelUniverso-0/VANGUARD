// ============================================================
// v470.0 · /sitemap-news.xml — LA PUERTA DE GOOGLE NEWS
//
// El sitemap de noticias es otro formato: sólo las piezas de las últimas
// 48 h (Google ignora lo más viejo) y con tres campos obligatorios —
// publicación, fecha y título. Es lo que le dice a Google «esto es
// periodismo fresco y en español, y aquí está fechado».
//
// Se genera al vuelo con memoria corta, igual que el índice (v421): si la
// base no responde, devuelve un sitemap válido y VACÍO, no un 500 —
// el mismo criterio honesto del resto de la casa.
// ============================================================
import { db } from "@/lib/db";
import { SITE_URL } from "@/lib/site";
import { CABECERAS_XML } from "@/lib/seo/entrega";

export const dynamic = "force-dynamic";
export const revalidate = 0;

const MAX = 1000; // límite de Google para un sitemap de noticias
const VENTANA_H = 48;

function esc(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export async function GET() {
  let urls = "";
  try {
    const desde = new Date(Date.now() - VENTANA_H * 3600_000);
    const filas = await db.newsItem.findMany({
      where: { publishedAt: { gte: desde } },
      orderBy: { publishedAt: "desc" },
      take: MAX,
      select: { id: true, title: true, publishedAt: true },
    });
    urls = filas
      .filter((f) => f.title && f.publishedAt)
      .map(
        (f) => `  <url>
    <loc>${SITE_URL}/noticia/${f.id}</loc>
    <news:news>
      <news:publication>
        <news:name>VANGUARD</news:name>
        <news:language>es</news:language>
      </news:publication>
      <news:publication_date>${new Date(f.publishedAt as Date).toISOString()}</news:publication_date>
      <news:title>${esc(String(f.title).slice(0, 200))}</news:title>
    </news:news>
  </url>`
      )
      .join("\n");
  } catch {
    // Sin base no hay noticias que anunciar: sitemap válido y vacío.
    urls = "";
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">
${urls}
</urlset>`;

  return new Response(xml, { headers: CABECERAS_XML });
}
