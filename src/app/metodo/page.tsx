// ============================================================
// v470.0 · /metodo — CÓMO SE VERIFICA LO QUE PUBLICA LA CASA
//
// Es la página que Google llama «publishing principles» y la que un lector
// serio busca antes de creerse una cifra. No es marketing: son las reglas
// que el código de la casa YA cumple, escritas para que se puedan exigir.
// ============================================================
import type { Metadata } from "next";
import Link from "next/link";
import { jsonLdSeguro } from "@/lib/jsonld-seguro";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://vanguard.vanguard-casa.workers.dev";

export const metadata: Metadata = {
  title: "MÉTODO — cómo verificamos, qué no hacemos y cómo se corrige",
  description:
    "El método de VANGUARD: fuentes abiertas y enlazadas, cifras con fecha y origen, huecos declarados cuando no hay dato, separación entre dato y análisis, y correcciones públicas.",
  alternates: { canonical: "/metodo" },
};

const REGLAS: { n: string; t: string; d: string }[] = [
  {
    n: "01",
    t: "Cada cable enlaza a su original",
    d: "No publicamos una noticia sin la puerta a la fuente. Si el original cambia o desaparece, el enlace lo delata y la nota se puede rastrear hasta su origen.",
  },
  {
    n: "02",
    t: "Toda cifra lleva fecha y procedencia",
    d: "Un número sin fecha no es un dato: es una opinión con formato. Cada cifra dice de cuándo es y de quién sale.",
  },
  {
    n: "03",
    t: "Lo que no se sabe se declara como hueco",
    d: "Cuando no hay cifra, la casa escribe «dato no disponible» en vez de rellenar con una estimación que parezca un hecho. Es la regla que más se incumple en este nicho.",
  },
  {
    n: "04",
    t: "Dato y análisis van separados",
    d: "Lo que ocurrió y lo que creemos que significa no se mezclan en el mismo párrafo sin decirlo. El análisis se firma como análisis.",
  },
  {
    n: "05",
    t: "Nada de imágenes de personas heridas",
    d: "La crudeza de la guerra se cuenta con datos, mapas y texto. No usamos cuerpos como decoración ni como gancho: ni el cuerpo de un soldado ni el de un civil es una imagen de portada.",
  },
  {
    n: "06",
    t: "La memoria no se borra",
    d: "La bitácora de la casa es pública y acumulativa: cada entrega queda con sus hitos. Un error corregido deja su rastro en /correcciones, no desaparece.",
  },
];

export default function Metodo() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Método — VANGUARD",
    url: `${SITE_URL}/metodo`,
    inLanguage: "es",
    isPartOf: { "@type": "WebSite", name: "VANGUARD", url: SITE_URL },
    about: {
      "@type": "CreativeWork",
      name: "Principios editoriales de VANGUARD",
      author: { "@type": "NewsMediaOrganization", name: "VANGUARD", url: SITE_URL },
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdSeguro(jsonLd) }} />
      <main className="min-h-screen bg-[#070604] text-zinc-200">
        <div className="mx-auto max-w-3xl px-4 py-12 sm:py-16">
          <p className="font-mono text-[10px] uppercase tracking-[0.32em] text-[#e8c56a]">
            La casa · cómo se trabaja
          </p>
          <h1 className="mt-3 text-2xl sm:text-4xl font-bold leading-tight text-zinc-50">
            Método
          </h1>
          <p className="mt-5 text-base sm:text-lg leading-relaxed text-zinc-300">
            Seis reglas. No son una promesa de marketing: son las condiciones que el código de la
            casa aplica antes de publicar algo. Si una pieza las incumple, es un error, y se puede
            reclamar en <Link href="/correcciones" className="text-[#e8c56a] underline underline-offset-2">/correcciones</Link>.
          </p>

          <ol className="mt-8 space-y-6">
            {REGLAS.map((r) => (
              <li key={r.n} className="border-l-2 border-[#e4002b]/60 pl-4">
                <p className="font-mono text-[11px] tracking-[0.28em] text-[#e4002b]">{r.n}</p>
                <h2 className="mt-1 text-base sm:text-lg font-semibold text-zinc-100">{r.t}</h2>
                <p className="mt-2 text-sm sm:text-base leading-relaxed text-zinc-300">{r.d}</p>
              </li>
            ))}
          </ol>

          <h2 className="mt-12 text-lg font-semibold text-zinc-100">Lo que la casa NO hace</h2>
          <ul className="mt-3 space-y-2 text-sm text-zinc-300">
            <li>· No publica una cifra de bajas sin fuente identificable.</li>
            <li>· No traduce declaraciones de guerra como si fueran hechos.</li>
            <li>· No usa testimonios de redes sociales como prueba de un suceso.</li>
            <li>· No reescribe la historia de una pieza: si cambia, se corrige con fecha.</li>
            <li>· No vende la posición editorial a nadie, porque no hay nada que vender.</li>
          </ul>

          <h2 className="mt-12 text-lg font-semibold text-zinc-100">Cómo se corrige</h2>
          <p className="mt-3 text-zinc-300 leading-relaxed">
            Un error se reporta, se comprueba contra la fuente original y, si se confirma, se publica
            la corrección con fecha en <Link href="/correcciones" className="text-[#e8c56a] underline underline-offset-2">/correcciones</Link>.
            La pieza corregida conserva su fecha original y añade la nota de corrección. Nunca se
            borra el rastro.
          </p>

          <h2 className="mt-12 text-lg font-semibold text-zinc-100">Sobre las imágenes</h2>
          <p className="mt-3 text-zinc-300 leading-relaxed">
            Las ilustraciones de la casa son generadas y así se declara en el pie de cada pieza. Las
            fotografías de archivo van sin retoque documental. No se publican imágenes de personas
            heridas ni de cuerpos.
          </p>

          <nav className="mt-10 flex flex-wrap gap-3 text-sm">
            <Link href="/quienes-somos" className="rounded border border-white/15 px-3 py-2 text-zinc-200 hover:border-[#e8c56a]/60">Quiénes somos →</Link>
            <Link href="/correcciones" className="rounded border border-white/15 px-3 py-2 text-zinc-200 hover:border-[#e8c56a]/60">Correcciones →</Link>
          </nav>
        </div>
      </main>
    </>
  );
}
