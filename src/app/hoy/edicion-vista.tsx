import Link from "next/link";
import { SITE_URL } from "@/lib/site";
import type { Edicion } from "@/lib/hoy/edicion";
import { enlaceOriginal, jsonLdEdicion, porQueImporta } from "@/lib/hoy/edicion";
import { HORNEADO } from "@/lib/hoy/horneada";
import { HORNO, MARCOS, claveDe } from "@/lib/hoy/idiomas";

// v476.3 · HOY EN VANGUARD — la vista de la edición (T2 del Dueño).
// Server component puro: no hay estado, no hay menú nuevo, no hay capa encima
// de nada. La portada sigue siendo la presentación (D1); esta es una puerta
// que se abre desde ella y se comparte sola.

const INTL: Record<string, string> = {
  es: "es-ES", en: "en-GB", pt: "pt-PT", fr: "fr-FR",
  de: "de-DE", it: "it-IT", ru: "ru-RU", zh: "zh-CN",
};

function fechaLarga(fecha: string, idioma: string): string {
  const d = new Date(fecha + "T12:00:00Z");
  if (Number.isNaN(d.getTime())) return fecha;
  try {
    return new Intl.DateTimeFormat(idioma, {
      weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC",
    }).format(d);
  } catch {
    return fecha;
  }
}

function horaLocal(ms: number, idioma: string): string {
  if (!ms) return "—";
  try {
    return new Intl.DateTimeFormat(idioma, {
      hour: "2-digit", minute: "2-digit", timeZone: "America/Santo_Domingo",
    }).format(new Date(ms));
  } catch {
    return "—";
  }
}

export function VistaEdicion({
  edicion,
  dias,
  noHorneada = false,
  desfasada = false,
  aceptaLenguas,
}: {
  edicion: Edicion;
  /** días que SÍ tienen edición horneada (no se promete lo que no hay) */
  dias: string[];
  /** ese día no está en el horno: se dice, no se rellena */
  noHorneada?: boolean;
  /** /hoy sirve una edición anterior si aún no hay una del día. */
  desfasada?: boolean;
  aceptaLenguas?: string | null;
}) {
  const clave = claveDe(aceptaLenguas);
  const m = MARCOS[clave];
  const h = HORNO[clave];
  const idioma = INTL[clave] ?? "es-ES";
  const otros = dias.filter((d) => d !== edicion.fecha).slice(0, 7);

  return (
    <main className="hoy">
      <style dangerouslySetInnerHTML={{ __html: CSS_HOY }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdEdicion(edicion, SITE_URL)) }}
      />

      <header className="hoy-cab">
        <p className="hoy-kicker">
          <span className="hoy-punto" aria-hidden="true" /> {m.kicker} ·{" "}
          <time dateTime={edicion.fecha}>{fechaLarga(edicion.fecha, idioma)}</time>
        </p>
        <h1 className="hoy-titulo">{m.titulo}</h1>
        <p className="hoy-sub">{m.sub}</p>
        <p className="hoy-cifras">
          <strong>{edicion.piezas.length}</strong> {m.asuntos} · <strong>{edicion.cables}</strong>{" "}
          {m.cablesLeidos} · <span className="hoy-tenue">{m.generada} {horaLocal(edicion.generada, idioma)} ·{" "}
          {h.horneada} {horaLocal(HORNEADO.generado ?? 0, idioma)}</span>
        </p>
      </header>

      {desfasada && !noHorneada && <p className="hoy-desfasada">{h.desfasada}</p>}

      {noHorneada ? (
        <section className="hoy-vacia" aria-labelledby="hoy-horno-t">
          <h2 id="hoy-horno-t">{h.tituloNoHorneada}</h2>
          <p>{h.noHorneada}</p>
          <p>
            <Link className="hoy-volver" href="/hoy">{m.irHoy} →</Link>
          </p>
        </section>
      ) : edicion.vacia ? (
        <section className="hoy-vacia" aria-labelledby="hoy-vacia-t">
          <h2 id="hoy-vacia-t">{edicion.fuenteCaida ? m.caidaTitulo : m.vaciaTitulo}</h2>
          <p>{edicion.fuenteCaida ? m.caidaCuerpo : m.vaciaCuerpo}</p>
          <p>
            <Link className="hoy-volver" href="/hoy">{m.irHoy} →</Link>
          </p>
        </section>
      ) : (
        <ol className="hoy-lista">
          {edicion.piezas.map((p, i) => {
            const original = enlaceOriginal(p.urlOriginal);
            return (
              <li key={p.id} className="hoy-pieza">
                <div className="hoy-marca">
                  <span className="hoy-num">{String(i + 1).padStart(2, "0")}</span>
                  <span
                    className="hoy-sello"
                    data-estado={p.confianza === "confirmado" ? "ok" : "una"}
                    title={p.confianza === "confirmado" ? m.confirmado : m.unaFuente}
                  >
                    {p.confianza === "confirmado" ? `✓ ${p.fuentes.length} ${m.fuentes}` : `! ${m.unaFuente}`}
                  </span>
                </div>
                <h2 id={`hoy-titular-${i}`} className="hoy-titular">{p.titulo}</h2>
                {p.resumen ? <p className="hoy-resumen">{p.resumen}</p> : null}
                <p className="hoy-porque">{porQueImporta(p)}</p>
                <div className="hoy-pie">
                  <span className="hoy-fuente">
                    {m.fuenteDe}: <strong>{p.fuente}</strong>
                  </span>
                  <div className="hoy-acciones">
                    {original && (
                      <a className="hoy-abrir hoy-original" href={original} rel="noreferrer" aria-describedby={`hoy-titular-${i}`}>
                        {m.original} <span aria-hidden="true">↗</span>
                      </a>
                    )}
                    <Link className="hoy-abrir" href={`/noticia/${p.id}`} prefetch={false} aria-describedby={`hoy-titular-${i}`}>
                      {m.abrir} <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      )}

      {otros.length > 0 && (
        <nav className="hoy-antes" aria-label={m.anteriores}>
          <h2>{m.anteriores}</h2>
          <ul>
            {otros.map((d) => (
              <li key={d}><Link href={`/hoy/${d}`}>{d}</Link></li>
            ))}
          </ul>
        </nav>
      )}

      <footer className="hoy-limites">
        <h2>{m.limites}</h2>
        <p>{m.limitesTexto}</p>
        <p className="hoy-tenue"><Link href="/navegador">{m.indice} →</Link></p>
      </footer>
    </main>
  );
}

const CSS_HOY = `
.hoy{max-width:min(880px,94vw);margin:0 auto;padding:clamp(28px,6vw,64px) 0 72px;font-family:ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif;color:#e8edf5}
.hoy-cab{border-bottom:1px solid #1d2633;padding-bottom:clamp(18px,3vw,28px);margin-bottom:clamp(20px,3vw,32px)}
.hoy-kicker{margin:0 0 10px;font:600 12px/1.4 ui-monospace,monospace;letter-spacing:.16em;text-transform:uppercase;color:#8b97a8;display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.hoy-punto{width:7px;height:7px;border-radius:50%;background:#d9b45b;box-shadow:0 0 0 3px rgba(217,180,91,.16);display:inline-block}
.hoy-titulo{margin:0;font:800 clamp(30px,6vw,54px)/0.98 ui-sans-serif,system-ui,sans-serif;letter-spacing:-.02em}
.hoy-sub{margin:14px 0 0;color:#a9b4c4;font-size:clamp(14px,1.6vw,16px);line-height:1.65;max-width:62ch}
.hoy-cifras{margin:16px 0 0;font:500 12.5px/1.6 ui-monospace,monospace;color:#8b97a8;letter-spacing:.03em}
.hoy-cifras strong{color:#e8edf5}
.hoy-tenue{color:#6b7788}
.hoy-desfasada{margin:0 0 22px;padding:10px 14px;border-left:2px solid #d9b45b;color:#cfd7e3;font-size:14px;line-height:1.55}
.hoy-lista{list-style:none;margin:0;padding:0;display:grid;gap:clamp(18px,2.4vw,26px)}
.hoy-pieza{border:1px solid #1d2633;border-radius:14px;padding:clamp(16px,2.4vw,24px);background:linear-gradient(180deg,rgba(18,24,33,.9),rgba(11,15,21,.9))}
.hoy-marca{display:flex;align-items:center;gap:12px;margin-bottom:10px;flex-wrap:wrap}
.hoy-num{font:700 12px/1 ui-monospace,monospace;color:#5d6776;letter-spacing:.1em}
.hoy-sello{font:600 10.5px/1 ui-monospace,monospace;letter-spacing:.1em;text-transform:uppercase;padding:5px 8px;border-radius:999px;border:1px solid}
.hoy-sello[data-estado="ok"]{color:#8fd6a8;border-color:rgba(143,214,168,.35);background:rgba(143,214,168,.08)}
.hoy-sello[data-estado="una"]{color:#e0b463;border-color:rgba(224,180,99,.35);background:rgba(224,180,99,.08)}
.hoy-titular{margin:0 0 10px;font:700 clamp(18px,2.4vw,23px)/1.28 ui-sans-serif,system-ui,sans-serif;letter-spacing:-.01em}
.hoy-resumen{margin:0 0 12px;color:#aab5c5;font-size:14.5px;line-height:1.7}
.hoy-porque{margin:0 0 14px;font:500 12.5px/1.6 ui-monospace,monospace;color:#93a0b4;border-left:2px solid #d9b45b;padding-left:10px}
.hoy-pie{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin:0;font-size:12.5px;color:#7f8b9c}
.hoy-fuente strong{color:#cfd7e3}
.hoy-acciones{display:flex;flex-wrap:wrap;gap:8px;max-width:100%}
/* El mínimo móvil global pone 24px con !important; estas acciones requieren 44px. */
.hoy-acciones .hoy-abrir{display:inline-flex;align-items:center;gap:6px;min-height:44px!important;max-width:100%;box-sizing:border-box;padding:8px 10px;border:1px solid transparent;border-radius:8px;color:#d9b45b;text-decoration:none;font-weight:600;font-size:12.5px}
.hoy-original{border-color:rgba(217,180,91,.35)}
.hoy-abrir:focus-visible{outline:2px solid currentColor;outline-offset:2px}
.hoy-abrir:hover,.hoy-volver:hover{text-decoration:underline}
.hoy-vacia{border:1px dashed #2a3444;border-radius:14px;padding:clamp(18px,3vw,28px);background:rgba(14,19,26,.7)}
.hoy-vacia h2{margin:0 0 10px;font-size:18px}
.hoy-vacia p{margin:0 0 12px;color:#a9b4c4;line-height:1.7;font-size:14.5px}
.hoy-volver{color:#d9b45b;text-decoration:none;font-weight:600}
.hoy-antes{margin:clamp(24px,4vw,40px) 0 0;border-top:1px solid #1d2633;padding-top:18px}
.hoy-antes h2{margin:0 0 12px;font:600 11.5px/1 ui-monospace,monospace;letter-spacing:.16em;text-transform:uppercase;color:#8b97a8}
.hoy-antes ul{list-style:none;display:flex;flex-wrap:wrap;gap:8px;margin:0;padding:0}
.hoy-antes a{display:inline-block;padding:7px 11px;border:1px solid #222d3b;border-radius:8px;color:#c3ccda;text-decoration:none;font:500 12px/1 ui-monospace,monospace}
.hoy-antes a:hover{border-color:#d9b45b;color:#d9b45b}
.hoy-limites{margin:clamp(24px,4vw,40px) 0 0;border-top:1px solid #1d2633;padding-top:18px}
.hoy-limites h2{margin:0 0 8px;font:600 11.5px/1 ui-monospace,monospace;letter-spacing:.16em;text-transform:uppercase;color:#8b97a8}
.hoy-limites p{margin:0 0 10px;color:#8b97a8;font-size:13px;line-height:1.7;max-width:70ch}
.hoy-limites a{color:#d9b45b;text-decoration:none}
@media (max-width:560px){.hoy{padding-top:22px}.hoy-pieza{padding:14px}}
@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
`;
