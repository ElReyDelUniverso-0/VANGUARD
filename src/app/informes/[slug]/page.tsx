// ═══════════════════════════════════════════════════════════════════
// VANGUARD KNOWLEDGE FACTORY — /informes/<slug>.
// Plantilla editorial reutilizable: encabezado con imagen y metadatos,
// cuerpo tipado, datos verificables con fuente y año, cronología,
// perspectivas, mapas de la casa, fuentes, enlaces internos e informes
// relacionados. Prerenderizada, cero JS de cliente, JSON-LD Article.
// ═══════════════════════════════════════════════════════════════════
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import "../informes.css";
import { CuerpoInforme } from "@/components/informes/cuerpo-kf";
import { jsonLdSeguro } from "@/lib/jsonld-seguro";
import { SITE_URL } from "@/lib/site";
import { INFORMES, informe, relacionados, minutosLectura } from "@/lib/informes";

export const dynamicParams = false;

export function generateStaticParams() {
  return INFORMES.map((i) => ({ slug: i.slug }));
}

type Props = { params: Promise<{ slug: string }> };

const FECHA_ES = (iso: string) =>
  new Date(iso + "T12:00:00Z").toLocaleDateString("es-ES", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const inf = informe(slug);
  if (!inf) return { title: "Informe no encontrado — Vanguard" };
  return {
    title: `${inf.titulo} — Vanguard Knowledge Factory`,
    description: inf.entradilla,
    alternates: { canonical: `/informes/${inf.slug}` },
    openGraph: {
      type: "article",
      title: inf.titulo,
      description: inf.entradilla,
      url: `/informes/${inf.slug}`,
      images: [{ url: inf.imagen, width: 1408, height: 704 }],
      publishedTime: inf.publicado,
      modifiedTime: inf.actualizado,
      section: "Informes de investigación",
      tags: inf.etiquetas,
    },
  };
}

export default async function InformePage({ params }: Props) {
  const { slug } = await params;
  const inf = informe(slug);
  if (!inf) notFound();
  const rel = relacionados(inf);
  const mins = minutosLectura(inf);

  const ld = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: inf.titulo,
    description: inf.entradilla,
    image: `${SITE_URL}${inf.imagen}`,
    datePublished: inf.publicado,
    dateModified: inf.actualizado,
    inLanguage: "es",
    articleSection: "Informes de investigación",
    keywords: inf.etiquetas.join(", "),
    mainEntityOfPage: `${SITE_URL}/informes/${inf.slug}`,
    author: { "@type": "Organization", name: "Vanguard Knowledge Factory", url: `${SITE_URL}/informes` },
    publisher: { "@type": "Organization", name: "Vanguard", url: SITE_URL },
    citation: inf.fuentes.map((f) => ({ "@type": "CreativeWork", name: f.nombre, url: f.url })),
  };

  return (
    <main className="vx kf">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdSeguro(ld) }} />

      {/* migas */}
      <nav className="kf-miga" aria-label="Ruta">
        <Link href="/informes">Knowledge Factory</Link>
        <span aria-hidden="true">›</span>
        <span>{inf.tema.split("—")[1]?.trim() ?? inf.tema}</span>
      </nav>

      {/* ── encabezado: título, entradilla, imagen, metadatos ─────── */}
      <article>
        <header className="kf-cab">
          <div className="kf-cab-txt">
            <span className="kf-tema">{inf.tema}</span>
            <h1>{inf.titulo}</h1>
            <p className="kf-entradilla">{inf.entradilla}</p>
            <div className="kf-meta" aria-label="Datos de la pieza">
              <span>Publicado <b>{FECHA_ES(inf.publicado)}</b></span>
              <span>Actualizado <b>{FECHA_ES(inf.actualizado)}</b></span>
              <span>Lectura <b>~{mins} min</b></span>
              <span>Cifras <b>{inf.cifras.length}</b></span>
              <span>Fuentes <b>{inf.fuentes.length}</b></span>
              <span>Revisión <b>cada {inf.revisarCada} días</b></span>
            </div>
          </div>
          <figure className="kf-cab-img">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={inf.imagen} alt={inf.imagenAlt} width={1408} height={704} fetchPriority="high" />
            <figcaption>{inf.imagenAlt}</figcaption>
          </figure>
        </header>

        {/* índice rápido */}
        <nav className="kf-anclas" aria-label="Secciones del informe">
          <a href="#introduccion">Introducción</a>
          <a href="#datos">Datos verificables</a>
          <a href="#cronologia">Cronología</a>
          <a href="#perspectivas">Perspectivas</a>
          <a href="#mapas">Mapas</a>
          <a href="#fuentes">Fuentes</a>
          <a href="#relacionados">Relacionados</a>
        </nav>

        {/* cuerpo (introducción y contexto) */}
        <CuerpoInforme bloques={inf.cuerpo} />
      </article>

      {/* ── datos verificables ────────────────────────────────────── */}
      <section className="kf-sec" id="datos" aria-labelledby="kf-datos-t">
        <h2 id="kf-datos-t">Datos verificables</h2>
        <div className="kf-cifras-env">
          <table className="kf-cifras">
            <caption>Cada cifra con su fuente y su año. Cuando el dato no existe o cambia con el tiempo, se dice.</caption>
            <thead>
              <tr>
                <th scope="col">Qué se mide</th>
                <th scope="col">Valor</th>
                <th scope="col">Fuente</th>
                <th scope="col">Año</th>
              </tr>
            </thead>
            <tbody>
              {inf.cifras.map((c, i) => (
                <tr key={i}>
                  <td><b>{c.etiqueta}</b></td>
                  <td>{c.valor}</td>
                  <td className="kf-f">{c.fuente}</td>
                  <td className="kf-f">{c.anio}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* ── cronología ────────────────────────────────────────────── */}
      <section className="kf-sec" id="cronologia" aria-labelledby="kf-crono-t">
        <h2 id="kf-crono-t">Cronología</h2>
        <ol className="kf-timeline">
          {inf.cronologia.map((c, i) => (
            <li key={i}>
              <span className="kf-timeline-fecha">{c.fecha}</span>
              <p>{c.hecho}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* ── diferentes perspectivas ───────────────────────────────── */}
      <section className="kf-sec" id="perspectivas" aria-labelledby="kf-persp-t">
        <h2 id="kf-persp-t">Diferentes perspectivas</h2>
        <div className="kf-perspectivas">
          {inf.perspectivas.map((p, i) => (
            <div key={i} className="kf-perspectiva">
              <h3>{p.quien}</h3>
              <p>{p.enfasis}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── mapas y salas de la casa ─────────────────────────────── */}
      <section className="kf-sec" id="mapas" aria-labelledby="kf-mapas-t">
        <h2 id="kf-mapas-t">Mapas y salas de la casa</h2>
        <div className="kf-mapa-fila">
          {inf.mapas.map((m) => (
            <Link key={m.href} href={m.href} className="kf-mapa">
              <b>{m.titulo}</b>
              <span>{m.nota}</span>
            </Link>
          ))}
        </div>
        <h2 id="kf-enl-t" style={{ fontSize: 18, borderTop: "none", marginTop: 22 }}>Más en Vanguard</h2>
        <div className="kf-enlaces">
          {inf.enlaces.map((e) => (
            <Link key={e.href} href={e.href}>{e.etiqueta}</Link>
          ))}
        </div>
      </section>

      {/* ── fuentes ───────────────────────────────────────────────── */}
      <section className="kf-sec" id="fuentes" aria-labelledby="kf-fuentes-t">
        <h2 id="kf-fuentes-t">Fuentes</h2>
        <ol className="kf-fuentes">
          {inf.fuentes.map((f, i) => (
            <li key={i}>
              <span>
                <a href={f.url} target="_blank" rel="noopener noreferrer">{f.nombre}</a>
                <span className="kf-fuente-meta">
                  <span className="kf-pill" data-tipo={f.tipo}>{f.tipo}</span>
                  {f.fecha && <span>{f.fecha}</span>}
                </span>
              </span>
            </li>
          ))}
        </ol>
      </section>

      {/* ── informes relacionados ─────────────────────────────────── */}
      <section className="kf-sec" id="relacionados" aria-labelledby="kf-rel-t">
        <h2 id="kf-rel-t">Informes relacionados</h2>
        <div className="kf-relacionados">
          {rel.map((r) => (
            <Link key={r.slug} href={`/informes/${r.slug}`}>
              <b>{r.titulo}</b>
              <span>{r.tema} · {r.fuentes.length} fuentes · act. {r.actualizado}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* ── pie metodológico ──────────────────────────────────────── */}
      <footer className="kf-pie">
        <p><b>Vanguard Knowledge Factory · informe original.</b> Publicado el {FECHA_ES(inf.publicado)} · última actualización {FECHA_ES(inf.actualizado)} · cadencia de revisión cada {inf.revisarCada} días. Las cifras corresponden al año de captura indicado en cada una; la situación en tiempo real (guerra, mercados, diplomacia) cambia a diario y se sigue en /guerra-hoy y /pulso-mundial. Si detectas un dato mejorable o una fuente más directa, escríbelo en la sala de ediciones de la casa: ningún informe es la última palabra, todos llevan fecha.</p>
      </footer>
    </main>
  );
}
