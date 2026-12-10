// ============================================================
// v470.0 · /quienes-somos — QUIÉN RESPONDE DE ESTA CASA
//
// Google Discover lo pide con todas las letras: «debe estar claro quién
// está detrás del contenido: fechas y firmas, información sobre los autores
// y el editor, la empresa detrás del sitio y datos de contacto».
//
// La casa tenía 203 salas, 469 versiones documentadas y ni una sola página
// que dijera quién la hace. Esto lo arregla, sin inventar un solo nombre:
// el modelo real de VANGUARD es una firma colectiva con revisión humana, y
// así se declara. El día que haya firmas individuales, se publican aquí.
// ============================================================
import type { Metadata } from "next";
import Link from "next/link";
import { jsonLdSeguro } from "@/lib/jsonld-seguro";
import { APP_VERSION_LABEL } from "@/lib/version";
import { BITACORA } from "@/lib/bitacora";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://vanguard.vanguard-casa.workers.dev";

export const metadata: Metadata = {
  title: "QUIÉNES SOMOS — la casa y quién responde de ella",
  description:
    "VANGUARD es un proyecto independiente de seguimiento de conflictos en español, hecho con fuentes abiertas. Aquí se declara quién publica, con qué método y cómo se corrige. Sin firmas inventadas.",
  alternates: { canonical: "/quienes-somos" },
};

export default function QuienesSomos() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "Quiénes somos — VANGUARD",
    url: `${SITE_URL}/quienes-somos`,
    inLanguage: "es",
    isPartOf: { "@type": "WebSite", name: "VANGUARD", url: SITE_URL },
    about: {
      "@type": "NewsMediaOrganization",
      name: "VANGUARD",
      url: SITE_URL,
      logo: `${SITE_URL}/icons/icon-512.png`,
      publishingPrinciples: `${SITE_URL}/metodo`,
      correctionsPolicy: `${SITE_URL}/correcciones`,
      diversityPolicy: `${SITE_URL}/metodo`,
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdSeguro(jsonLd) }} />
      <main className="min-h-screen bg-[#070604] text-zinc-200">
        <div className="mx-auto max-w-3xl px-4 py-12 sm:py-16">
          <p className="font-mono text-[10px] uppercase tracking-[0.32em] text-[#e8c56a]">
            La casa · quién responde
          </p>
          <h1 className="mt-3 text-2xl sm:text-4xl font-bold leading-tight text-zinc-50">
            Quiénes somos
          </h1>
          <p className="mt-5 text-base sm:text-lg leading-relaxed text-zinc-300">
            VANGUARD es un proyecto <strong className="text-zinc-100">independiente</strong> de
            seguimiento de conflictos, en español, hecho con <strong className="text-zinc-100">fuentes
            abiertas</strong>. No hay agencia detrás, ni anunciantes, ni un fondo que decida de qué se
            habla. Hay una redacción pequeña y un archivo que se puede auditar línea por línea.
          </p>

          <h2 className="mt-10 text-lg font-semibold text-zinc-100">La firma</h2>
          <p className="mt-3 text-zinc-300 leading-relaxed">
            Lo que se publica en VANGUARD sale firmado como <strong className="text-zinc-100">
            Redacción VANGUARD</strong>. Es una firma colectiva, y se dice así a propósito: en este
            momento la casa no publica firmas individuales porque no queremos inventar nombres para
            parecer un medio con más gente de la que tiene. Cuando haya personas que quieran firmar
            lo que escriben, sus nombres, su especialidad y su historial estarán en esta misma
            página, uno por uno.
          </p>
          <p className="mt-3 text-zinc-300 leading-relaxed">
            Mientras tanto, lo que responde no es un nombre: es el <Link href="/metodo"
            className="text-[#e8c56a] underline underline-offset-2">método</Link>. Cada cable
            enlaza a su medio original, cada cifra dice de dónde sale, y lo que no se sabe se
            declara como hueco en vez de rellenarse.
          </p>

          <h2 className="mt-10 text-lg font-semibold text-zinc-100">Qué es y qué no es</h2>
          <div className="mt-3 overflow-hidden rounded border border-white/10">
            <table className="w-full text-sm">
              <tbody className="divide-y divide-white/10">
                <tr><td className="px-3 py-2 text-emerald-300/90">Es</td><td className="px-3 py-2 text-zinc-300">Un seguimiento diario de conflictos con mapa, datos y memoria, en español</td></tr>
                <tr><td className="px-3 py-2 text-emerald-300/90">Es</td><td className="px-3 py-2 text-zinc-300">Un archivo consultable: cada pieza queda fechada y enlazada a su fuente</td></tr>
                <tr><td className="px-3 py-2 text-emerald-300/90">Es</td><td className="px-3 py-2 text-zinc-300">Un proyecto que declara sus límites: ni reporteros en el frente, ni satélites propios</td></tr>
                <tr><td className="px-3 py-2 text-red-300/90">No es</td><td className="px-3 py-2 text-zinc-300">Un medio de agencia: no publicamos antes que nadie, publicamos <em>mejor situado</em></td></tr>
                <tr><td className="px-3 py-2 text-red-300/90">No es</td><td className="px-3 py-2 text-zinc-300">Propaganda de ningún bando: cuando no se puede verificar, se dice que no se puede</td></tr>
                <tr><td className="px-3 py-2 text-red-300/90">No es</td><td className="px-3 py-2 text-zinc-300">Contenido generado sin revisión: lo que no pasa la revisión, no se publica</td></tr>
              </tbody>
            </table>
          </div>

          <h2 className="mt-10 text-lg font-semibold text-zinc-100">De dónde salen los datos</h2>
          <p className="mt-3 text-zinc-300 leading-relaxed">
            De medios en español que publican en abierto (BBC Mundo, France 24, El País, El Mundo,
            ABC, DW, Europa Press, La Vanguardia, 20minutos y ONU Noticias, entre otros) y de series
            propias de la casa. <strong className="text-zinc-100">Cada nota enlaza a su original</strong>:
            si el original cambia o se retira, el enlace lo delata.
          </p>

          <h2 className="mt-10 text-lg font-semibold text-zinc-100">Contacto y correcciones</h2>
          <p className="mt-3 text-zinc-300 leading-relaxed">
            Las correcciones tienen su propia página y su propio registro público:{" "}
            <Link href="/correcciones" className="text-[#e8c56a] underline underline-offset-2">
              /correcciones
            </Link>. Cualquier error de dato, de fecha o de atribución se reporta ahí y queda
            escrito, corregido o no.
          </p>
          <p className="mt-3 text-sm text-zinc-400">
            Canal técnico de la casa: el repositorio público{" "}
            <span className="font-mono text-zinc-300">github.com/ElReyDelUniverso-0/VANGUARD</span>{" "}
            — ahí se abre una incidencia y queda registrada con fecha.
          </p>

          <div className="mt-10 rounded border border-[#e8c56a]/25 bg-[#e8c56a]/5 p-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-[#e8c56a]">
              Estado de la casa
            </p>
            <p className="mt-2 text-sm text-zinc-300">
              {APP_VERSION_LABEL} · {BITACORA.length} entregas documentadas en la bitácora pública
              de la casa. Cada una con sus hitos, sin borrar las anteriores.
            </p>
          </div>

          <nav className="mt-10 flex flex-wrap gap-3 text-sm">
            <Link href="/metodo" className="rounded border border-white/15 px-3 py-2 text-zinc-200 hover:border-[#e8c56a]/60">Cómo verificamos →</Link>
            <Link href="/correcciones" className="rounded border border-white/15 px-3 py-2 text-zinc-200 hover:border-[#e8c56a]/60">Correcciones →</Link>
            <Link href="/privacidad" className="rounded border border-white/15 px-3 py-2 text-zinc-200 hover:border-[#e8c56a]/60">Privacidad →</Link>
          </nav>
        </div>
      </main>
    </>
  );
}
