// ═══════════════════════════════════════════════════════════════════
// VANGUARD KNOWLEDGE FACTORY — /informes, el departamento de informes.
// Colección inaugural: diez informes de investigación con fuentes, datos
// verificables, cronología, perspectivas y fecha de actualización.
// ═══════════════════════════════════════════════════════════════════
import type { Metadata } from "next";
import Link from "next/link";
import "./informes.css";
import { PortadaSala } from "@/components/vanguard/portada-sala";
import { jsonLdSeguro } from "@/lib/jsonld-seguro";
import { SITE_URL } from "@/lib/site";
import { INFORMES, TOTAL_CIFRAS, TOTAL_CRONOLOGIA, TOTAL_FUENTES, minutosLectura } from "@/lib/informes";

export const metadata: Metadata = {
  title: "Vanguard Knowledge Factory — diez informes de investigación con fuentes verificables",
  description:
    "Rusia, Ucrania, Gaza, Taiwán, EE.UU., China, la economía mundial, los recursos estratégicos, la historia de las grandes potencias y las organizaciones internacionales: diez informes originales, con datos fechados, cronología, perspectivas y fuentes primarias.",
  alternates: { canonical: "/informes" },
};

export default function Informes() {
  const ld = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Vanguard Knowledge Factory",
    url: `${SITE_URL}/informes`,
    inLanguage: "es",
    mainEntity: {
      "@type": "ItemList",
      itemListElement: INFORMES.map((i, n) => ({
        "@type": "ListItem",
        position: n + 1,
        url: `${SITE_URL}/informes/${i.slug}`,
        name: i.titulo,
      })),
    },
  };

  return (
    <main className="vx kf">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdSeguro(ld) }} />
      <PortadaSala ruta="/informes"
        imagen="/imagenes-reales/arco.jpg"
        alt="Gran sala de archivo con estanterías y luz dorada"
        volanta="VANGUARD KNOWLEDGE FACTORY · COLECCIÓN FUNDACIONAL"
        titulo="La Fábrica de Conocimiento"
        sumario="Diez informes originales: Rusia, Ucrania, Gaza, Taiwán, EE.UU., China, economía mundial, recursos estratégicos, grandes potencias y organizaciones internacionales. Cada dato con su fuente y su año; cada informe con fecha de actualización."
        cifras={[
          { valor: INFORMES.length, etiqueta: "informes publicados" },
          { valor: TOTAL_CIFRAS, etiqueta: "cifras verificables", nota: "cada una con fuente y año" },
          { valor: TOTAL_CRONOLOGIA, etiqueta: "hitos cronológicos" },
          { valor: TOTAL_FUENTES, etiqueta: "fuentes citadas" },
        ]}
        anclas={[
          { etiqueta: "Colección", href: "#coleccion" },
          { etiqueta: "Método", href: "#metodo" },
          { etiqueta: "Reglas", href: "#reglas" },
        ]}
        acento="#e8c56a"
        prioritaria
        nivel="h1"
        nota="Ningún dato sin fuente · ninguna cifra sin fecha · ninguna afirmación sin respaldo."
      />

      {/* ── la colección ──────────────────────────────────────────── */}
      <section className="vx-sec" id="coleccion" aria-labelledby="kf-coleccion-t">
        <div className="vx-wrap">
          <div className="vx-sec-h">
            <div>
              <h2 id="kf-coleccion-t">La colección inaugural · 10 informes</h2>
              <p>Escritos desde cero con fuentes primarias. Ninguno de los 13 artículos de la redacción cubre estos temas: la colección no duplica, complementa y enlaza lo que la casa ya tiene.</p>
            </div>
          </div>
          <div className="kf-rejilla">
            {INFORMES.map((inf) => (
              <article key={inf.slug} className="kf-tarjeta">
                <Link href={`/informes/${inf.slug}`} className="kf-tarjeta-enl">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={inf.imagen} alt={inf.imagenAlt} loading="lazy" width={1408} height={704} />
                  <div className="kf-tarjeta-txt">
                    <span className="kf-tema">{inf.tema}</span>
                    <span className="kf-tarjeta-t">{inf.titulo}</span>
                    <span className="kf-tarjeta-e">{inf.entradilla}</span>
                    <div className="kf-tarjeta-pie">
                      <span>{minutosLectura(inf)} min de lectura</span>
                      <span>{inf.cifras.length} cifras</span>
                      <span>{inf.fuentes.length} fuentes</span>
                      <span>act. {inf.actualizado}</span>
                    </div>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── el método ─────────────────────────────────────────────── */}
      <section className="vx-sec" id="metodo" aria-labelledby="kf-metodo-t">
        <div className="vx-wrap">
          <div className="vx-sec-h">
            <div>
              <h2 id="kf-metodo-t">Cómo se produce un informe</h2>
              <p>Seis pasos fijos. Si un paso no tiene respaldo, la pieza no se publica.</p>
            </div>
          </div>
          <div className="kf-metodo">
            <div className="kf-paso"><span className="kf-paso-n">01</span><h3>Comprobar que no existe</h3><p>Se revisa la redacción (/editorial), las fichas de país (/mundos), el archivo (/oscura) y los informes ya publicados. Si existe y es mejorable, se mejora; si no, se escribe.</p></div>
            <div className="kf-paso"><span className="kf-paso-n">02</span><h3>Título original</h3><p>Ninguna pieza repite un titular de la casa ni de terceros. El encabezado declara el argumento, no el tema.</p></div>
            <div className="kf-paso"><span className="kf-paso-n">03</span><h3>Contexto y evidencia</h3><p>Introducción, contexto e historia corta solo con datos verificables: FMI, ONU, SIPRI, AIE, OCHA, CIA, USGS, Banco Mundial… Cada cifra lleva fuente y año.</p></div>
            <div className="kf-paso"><span className="kf-paso-n">04</span><h3>Cronología y perspectivas</h3><p>Fechas de los hitos que importan y al menos tres miradas distintas sobre el mismo hecho: quien vive, quien sufre, quien decide y quien arbitra.</p></div>
            <div className="kf-paso"><span className="kf-paso-n">05</span><h3>Mapas y salas enlazadas</h3><p>Cada informe abre las puertas de la casa: fichas de país, taller de mapas, salas de organizaciones, guerra en vivo y artículos relacionados.</p></div>
            <div className="kf-paso"><span className="kf-paso-n">06</span><h3>Fecha y revisión</h3><p>Publicación, fecha de actualización y cadencia de revisión visibles. Cuando un hito lo exige, la pieza se revisa fuera de ciclo.</p></div>
          </div>
        </div>
      </section>

      {/* ── reglas de la casa ─────────────────────────────────────── */}
      <section className="vx-sec" id="reglas" aria-labelledby="kf-reglas-t">
        <div className="vx-wrap">
          <div className="kf-reglas">
            <h2 id="kf-reglas-t">Las reglas de la fábrica</h2>
            <ol>
              <li>Ningún dato sin fuente. Las cifras se toman de organismos que las producen (FMI, ONU, SIPRI, AIE, OCHA, USGS, CIA), no de resúmenes de prensa.</li>
              <li>Ningún dato viejo presentado como actual: cada cifra lleva su año al lado.</li>
              <li>Cuando no hay dato, se escribe «sin dato». Nunca se rellena con una cifra plausible.</li>
              <li>Las fuentes primarias mandan; las secundarias solo matizan. Cada URL es comprobable.</li>
              <li>Diferentes perspectivas siempre: quien decide, quien sufre y quien arbitra — con sus propias palabras.</li>
              <li>Cada informe enlaza a lo que la casa ya tiene: nada se repite, todo se conecta.</li>
              <li>Cada informe declara su fecha de publicación y de actualización, y su cadencia de revisión.</li>
            </ol>
          </div>
        </div>
      </section>
    </main>
  );
}
