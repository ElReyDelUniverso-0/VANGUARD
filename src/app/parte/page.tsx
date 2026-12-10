// ============================================================
// v470.0 · /parte — EL PARTE DE LAS 06:00
//
// El diagnóstico del nicho, en una frase: la casa tenía 203 salas y ningún
// motivo para volver mañana. Esto es el motivo.
//
// Una pieza, siempre a la misma hora, siempre con la misma forma:
//   · qué cambió en las últimas horas
//   · cinco cables con su fuente y su hora — nada sin enlace al original
//   · la línea del tiempo del día
// Y si un día no hay parte, se publica el parte diciendo que no hay parte.
// La constancia es el producto; el silencio con excusa es peor que el vacío
// declarado.
//
// Se genera en el build (revalidate = false), igual que /noticia/[id]: en el
// plan gratis de Workers cada render arriesga el 1102. La frescura la da el
// workflow, que reconstruye cada 2 horas — y el parte es diario.
// ============================================================
import type { Metadata } from "next";
import Link from "next/link";
import { jsonLdSeguro } from "@/lib/jsonld-seguro";
import { obtenerNotas } from "@/lib/portada/notas";
import { haceTexto } from "@/lib/portada/clasificar";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://vanguard.vanguard-casa.workers.dev";

export const revalidate = false;

export const metadata: Metadata = {
  title: "EL PARTE — qué cambió en el mundo en las últimas horas",
  description:
    "El parte diario de VANGUARD: qué se movió en cada frente en las últimas horas, con la fuente y la hora de cada cable. Cinco minutos, cero relleno.",
  alternates: { canonical: "/parte" },
};

const MAX = 8;

export default async function Parte() {
  let notas: Awaited<ReturnType<typeof obtenerNotas>> = [];
  let fallo = "";
  try {
    notas = await obtenerNotas();
  } catch (e) {
    fallo = e instanceof Error ? e.message.slice(0, 120) : "la red no respondió";
  }

  const ahora = new Date();
  const delDia = notas.slice(0, MAX);
  const porFrente = new Map<string, number>();
  for (const n of notas) {
    const k = n.conflicto ?? n.region;
    porFrente.set(k, (porFrente.get(k) ?? 0) + 1);
  }
  const frentes = [...porFrente.entries()].sort((a, b) => b[1] - a[1]).slice(0, 5);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: `El parte · ${ahora.toLocaleDateString("es-ES", { day: "numeric", month: "long", year: "numeric" })}`,
    datePublished: ahora.toISOString(),
    dateModified: ahora.toISOString(),
    inLanguage: "es",
    url: `${SITE_URL}/parte`,
    author: { "@type": "Organization", name: "Redacción VANGUARD", url: `${SITE_URL}/quienes-somos` },
    publisher: {
      "@type": "NewsMediaOrganization",
      name: "VANGUARD",
      url: SITE_URL,
      logo: { "@type": "ImageObject", url: `${SITE_URL}/icons/icon-512.png` },
    },
    isPartOf: { "@type": "WebSite", name: "VANGUARD", url: SITE_URL },
  };

  const fechaLarga = ahora.toLocaleDateString("es-ES", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  const hora = ahora.toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit" });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdSeguro(jsonLd) }} />
      <main className="min-h-screen bg-[#070604] text-zinc-200">
        <div className="mx-auto max-w-3xl px-4 py-12 sm:py-16">
          <p className="font-mono text-[10px] uppercase tracking-[0.32em] text-[#e8c56a]">
            El parte · {hora} · actualizado cada día
          </p>
          <h1 className="mt-3 text-2xl sm:text-4xl font-bold leading-tight text-zinc-50">
            Qué cambió en el mundo
          </h1>
          <p className="mt-2 text-sm text-zinc-400 first-letter:uppercase">{fechaLarga}</p>

          {delDia.length === 0 ? (
            <div className="mt-8 rounded border border-white/10 bg-white/[0.02] p-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-amber-300/90">
                Sin parte hoy
              </p>
              <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                La red de fuentes no devolvió cables en las últimas horas
                {fallo ? ` (${fallo})` : ""}. No se rellena con material viejo ni con suposiciones:
                si no hay parte, se dice. Vuelve en un rato.
              </p>
            </div>
          ) : (
            <>
              <section className="mt-8">
                <h2 className="font-mono text-[11px] uppercase tracking-[0.28em] text-[#e4002b]">
                  Los cinco que importan
                </h2>
                <ol className="mt-3 space-y-4">
                  {delDia.slice(0, 5).map((n, i) => (
                    <li key={n.id} className="border-l-2 border-white/15 pl-4 hover:border-[#e8c56a]/70">
                      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                        {String(i + 1).padStart(2, "0")} · {n.fuente} · {haceTexto(n.fecha)}
                      </p>
                      <h3 className="mt-1 text-base sm:text-lg font-semibold leading-snug text-zinc-100">
                        <Link href={`/lectura/${n.id}`} className="hover:text-[#e8c56a]">
                          {n.titulo}
                        </Link>
                      </h3>
                      {n.resumen && (
                        <p className="mt-1 text-sm leading-relaxed text-zinc-400">
                          {n.resumen.length > 180 ? n.resumen.slice(0, 177) + "…" : n.resumen}
                        </p>
                      )}
                    </li>
                  ))}
                </ol>
              </section>

              <section className="mt-10">
                <h2 className="font-mono text-[11px] uppercase tracking-[0.28em] text-[#e4002b]">
                  Dónde se movió
                </h2>
                <div className="mt-3 overflow-hidden rounded border border-white/10">
                  <table className="w-full text-sm">
                    <tbody className="divide-y divide-white/10">
                      {frentes.map(([k, v]) => (
                        <tr key={k}>
                          <td className="px-3 py-2 text-zinc-300">{k}</td>
                          <td className="px-3 py-2 text-right font-mono text-zinc-400">
                            {v} {v === 1 ? "cable" : "cables"}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="mt-2 text-xs text-zinc-500">
                  Conteo de cables de las últimas horas por frente. Es un recuento de actividad, no de
                  gravedad: no mide víctimas ni intensidad.
                </p>
              </section>

              {delDia.length > 5 && (
                <section className="mt-10">
                  <h2 className="font-mono text-[11px] uppercase tracking-[0.28em] text-[#e4002b]">
                    Y lo demás
                  </h2>
                  <ul className="mt-3 space-y-2">
                    {delDia.slice(5).map((n) => (
                      <li key={n.id} className="text-sm text-zinc-300">
                        <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                          {n.fuente} · {haceTexto(n.fecha)}
                        </span>{" "}
                        <Link href={`/lectura/${n.id}`} className="hover:text-[#e8c56a]">
                          {n.titulo}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </>
          )}

          <p className="mt-10 text-xs leading-relaxed text-zinc-500">
            Cada cable enlaza a su medio original. Lo que no se pudo verificar no entra. El método
            completo está en <Link href="/metodo" className="text-[#e8c56a] underline underline-offset-2">/metodo</Link>{" "}
            y las equivocaciones, en <Link href="/correcciones" className="text-[#e8c56a] underline underline-offset-2">/correcciones</Link>.
          </p>

          <nav className="mt-8 flex flex-wrap gap-3 text-sm">
            <Link href="/" className="rounded border border-white/15 px-3 py-2 text-zinc-200 hover:border-[#e8c56a]/60">La portada →</Link>
            <Link href="/en-vivo" className="rounded border border-white/15 px-3 py-2 text-zinc-200 hover:border-[#e8c56a]/60">El pulso, minuto a minuto →</Link>
            <Link href="/conflictos" className="rounded border border-white/15 px-3 py-2 text-zinc-200 hover:border-[#e8c56a]/60">Todos los frentes →</Link>
          </nav>
        </div>
      </main>
    </>
  );
}
