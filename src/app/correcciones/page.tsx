// ============================================================
// v470.0 · /correcciones — EL REGISTRO QUE CASI NADIE TIENE
//
// Una página de correcciones pública y fechada es la señal de credibilidad
// más barata que existe: cuesta una tabla y dice más que veinte sellos.
//
// Hoy no hay correcciones abiertas, y eso también se declara — un registro
// vacío se publica vacío, no se rellena con ejemplos inventados.
// La lista vive en CORRECCIONES: cuando haya una, se añade aquí con fecha,
// qué se dijo, qué es correcto y qué fuente lo aclara.
// ============================================================
import type { Metadata } from "next";
import Link from "next/link";
import { jsonLdSeguro } from "@/lib/jsonld-seguro";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://vanguard.vanguard-casa.workers.dev";

export const metadata: Metadata = {
  title: "CORRECCIONES — el registro público de la casa",
  description:
    "Registro público de correcciones de VANGUARD: qué se publicó, qué era correcto, con qué fuente y en qué fecha. Sin borrar el rastro.",
  alternates: { canonical: "/correcciones" },
};

type Correccion = {
  fecha: string; // ISO
  pieza: string;
  href?: string;
  seDijo: string;
  esCorrecto: string;
  fuente: string;
};

// Registro vivo. Vacío hoy — y se dice.
const CORRECCIONES: Correccion[] = [];

export default function Correcciones() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Correcciones — VANGUARD",
    url: `${SITE_URL}/correcciones`,
    inLanguage: "es",
    isPartOf: { "@type": "WebSite", name: "VANGUARD", url: SITE_URL },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdSeguro(jsonLd) }} />
      <main className="min-h-screen bg-[#070604] text-zinc-200">
        <div className="mx-auto max-w-3xl px-4 py-12 sm:py-16">
          <p className="font-mono text-[10px] uppercase tracking-[0.32em] text-[#e8c56a]">
            La casa · lo que se corrigió
          </p>
          <h1 className="mt-3 text-2xl sm:text-4xl font-bold leading-tight text-zinc-50">
            Correcciones
          </h1>
          <p className="mt-5 text-base sm:text-lg leading-relaxed text-zinc-300">
            Cuando la casa se equivoca, lo escribe aquí: qué se dijo, qué es correcto, con qué fuente
            se comprobó y en qué fecha. La pieza original conserva su fecha y añade la nota. No se
            borra nada.
          </p>

          <div className="mt-8 rounded border border-white/10 bg-white/[0.02] p-4">
            {CORRECCIONES.length === 0 ? (
              <>
                <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-emerald-300/90">
                  Registro abierto · 0 correcciones
                </p>
                <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                  Ahora mismo <strong className="text-zinc-100">no hay ninguna corrección pendiente
                  ni publicada</strong>. Esto no es un olvido: es un registro vacío, y se publica
                  vacío. Un registro que se rellena con ejemplos para parecer honesto es exactamente
                  lo contrario de honesto.
                </p>
              </>
            ) : (
              <ul className="space-y-5">
                {CORRECCIONES.map((c, i) => (
                  <li key={i} className="border-l-2 border-[#e4002b]/60 pl-4">
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                      {new Date(c.fecha).toLocaleDateString("es-ES", { day: "numeric", month: "long", year: "numeric" })}
                    </p>
                    <p className="mt-1 text-sm font-semibold text-zinc-100">{c.pieza}</p>
                    <p className="mt-1 text-sm text-zinc-400">Se dijo: <span className="text-zinc-300">{c.seDijo}</span></p>
                    <p className="mt-1 text-sm text-zinc-400">Es correcto: <span className="text-emerald-300/90">{c.esCorrecto}</span></p>
                    <p className="mt-1 text-xs text-zinc-500">Fuente de la comprobación: {c.fuente}</p>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <h2 className="mt-10 text-lg font-semibold text-zinc-100">Cómo se reporta un error</h2>
          <ol className="mt-3 space-y-2 text-sm text-zinc-300">
            <li>1 · Se abre una incidencia en el repositorio público de la casa, indicando la pieza y el dato discutido.</li>
            <li>2 · Se comprueba contra la fuente original enlazada en la nota.</li>
            <li>3 · Si se confirma el error, se corrige la pieza y se anota aquí con fecha.</li>
            <li>4 · Si no se confirma, también se responde: el dato se mantiene y se explica por qué.</li>
          </ol>
          <p className="mt-4 text-sm text-zinc-400">
            Canal técnico: el repositorio público{" "}
            <span className="font-mono text-zinc-300">github.com/ElReyDelUniverso-0/VANGUARD</span>,
            donde las incidencias quedan registradas con fecha y no se pueden editar en silencio.
          </p>

          <nav className="mt-10 flex flex-wrap gap-3 text-sm">
            <Link href="/metodo" className="rounded border border-white/15 px-3 py-2 text-zinc-200 hover:border-[#e8c56a]/60">El método →</Link>
            <Link href="/quienes-somos" className="rounded border border-white/15 px-3 py-2 text-zinc-200 hover:border-[#e8c56a]/60">Quiénes somos →</Link>
          </nav>
        </div>
      </main>
    </>
  );
}
