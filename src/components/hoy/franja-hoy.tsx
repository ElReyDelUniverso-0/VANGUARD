"use client";

// ══════════════════════════════════════════════════════════════════════
// v476.6 · LA FRANJA DE HOY — la frescura entra en la portada sin romperla
//
// La portada es la presentación (D1) y es estática (velocidad). Las dos cosas
// se respetan: esto NO es una capa de menú ni un segundo índice; es la edición
// del día puesta al pie de la presentación, pedida DESPUÉS de pintar, cuando el
// navegador está libre. Si no llega, no hay hueco roto: hay una línea honesta.
//
// Estados que se declaran en voz alta:
//   cargando · 3 titulares del día · «hoy no hay edición» · «las fuentes no
//   respondieron» · «la edición no cargó». Nunca una lista vacía disfrazada.
// ══════════════════════════════════════════════════════════════════════
import { useEffect, useState } from "react";
import Link from "next/link";
import { hoyEnSantoDomingo } from "@/lib/hoy/edicion";
import { HORNO, MARCOS, claveDe } from "@/lib/hoy/idiomas";
import type { CargaHoy } from "@/lib/hoy/horneada";

// ══════════════════════════════════════════════════════════════════════
// v476.9 · LA FRANJA DE HOY — horneada, no pedida
//
// v476.6 la pedía a /api/hoy después de pintar. En producción eso dio
// 503 · error 1102: el plan del Worker da 10 ms de CPU y leer los diez RSS no
// cabe. Ahora la edición llega YA COCIDA desde el servidor (JSON del build):
// cero peticiones, cero esqueleto, cero espera, y la frescura se declara con
// su hora en vez de fingirse.
//
// Estados que se dicen en voz alta: 3 titulares · «hoy no hay edición» ·
// «las fuentes no respondieron» · «la de hoy aún no está horneada».
// Nunca una lista vacía disfrazada de noticias.
// ══════════════════════════════════════════════════════════════════════

export function FranjaHoy({ datos }: { datos: CargaHoy }) {
  const [clave, setClave] = useState<keyof typeof MARCOS>("es");

  const [fechaLocal, setFechaLocal] = useState<string | null>(null);

  useEffect(() => {
    setClave(claveDe(typeof document !== "undefined" ? document.documentElement.lang : "es"));
    const actualizarFecha = () => {
      if (document.visibilityState === "visible") setFechaLocal(hoyEnSantoDomingo());
    };
    actualizarFecha();
    // También si la pestaña cruza medianoche sin navegar. No vuelve a pedir datos.
    const reloj = window.setInterval(actualizarFecha, 60_000);
    document.addEventListener("visibilitychange", actualizarFecha);
    return () => {
      window.clearInterval(reloj);
      document.removeEventListener("visibilitychange", actualizarFecha);
    };
  }, []);

  const m = MARCOS[clave];
  const h = HORNO[clave];
  const lista = datos.piezas;
  const desfasada = fechaLocal ? datos.fecha < fechaLocal : datos.desfasada;

  const nota = datos.fuenteCaida ? m.caidaTitulo : datos.vacia ? m.vaciaTitulo : null;

  return (
    <section className="vh" aria-labelledby="vh-t">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="vh-cab">
        <p className="vh-kicker">
          <span className="vh-punto" aria-hidden="true" /> {m.kicker}
          <time dateTime={datos.fecha}> · {datos.fecha}</time>
        </p>
        <h2 id="vh-t" className="vh-titulo">{m.titulo}</h2>
        <Link className="vh-cta" href="/hoy">{m.abrir === "Abrir la ficha" ? "Leer la edición" : m.abrir} →</Link>
      </div>

      {nota ? (
        <p className="vh-nota" role="status">{nota}</p>
      ) : (
        <ol className="vh-lista" aria-live="polite">
          {lista.map((p) => (
            <li key={p.id} className="vh-item" data-hueco="0">
              <>
                <Link className="vh-titular" href={`/noticia/${p.id}`}>{p.titulo}</Link>
                <p className="vh-pie">
                  <span className="vh-fuente">{m.fuenteDe}: {p.fuente}</span>
                  <span className="vh-sello" data-conf={p.confianza}>
                    {p.confianza === "confirmado" ? `✓ ${p.fuentes} ${m.fuentes}` : `! ${m.unaFuente}`}
                  </span>
                </p>
              </>
            </li>
          ))}
        </ol>
      )}

      {!nota ? (
        <p className="vh-cifras">
          {datos.asuntos} {m.asuntos} · {datos.cables} {m.cablesLeidos}
          {desfasada ? ` · ${h.desfasada}` : ""}
        </p>
      ) : desfasada ? (
        <p className="vh-cifras">{h.desfasada}</p>
      ) : null}
    </section>
  );
}

const CSS = `
.vh{position:relative;background:#080c12;border-top:1px solid #ffffff16;padding:clamp(28px,5vw,52px) 6% clamp(30px,5vw,56px);color:#ecedf2;font-family:system-ui,-apple-system,sans-serif}
.vh *{box-sizing:border-box}
.vh-cab{display:flex;align-items:baseline;justify-content:space-between;gap:16px;flex-wrap:wrap;margin-bottom:22px}
.vh-kicker{margin:0;font:11px/1.4 ui-monospace,monospace;letter-spacing:.18em;text-transform:uppercase;color:#dfc18c;display:flex;align-items:center;gap:8px;width:100%}
.vh-punto{width:6px;height:6px;border-radius:50%;background:#dfc18c;box-shadow:0 0 0 3px #dfc18c26}
.vh-titulo{margin:0;font-size:clamp(22px,3vw,34px);font-weight:500;letter-spacing:-.04em;line-height:1.15}
.vh-cta{color:#dfc18c;text-decoration:none;font:600 12px/1 ui-monospace,monospace;letter-spacing:.06em;white-space:nowrap;border-bottom:1px solid #dfc18c55;padding-bottom:4px}
.vh-cta:hover{border-bottom-color:#dfc18c}
.vh-lista{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}
.vh-item{border:1px solid #ffffff14;border-radius:8px;padding:16px 18px;background:#0d121a;display:flex;flex-direction:column;justify-content:space-between;gap:12px;min-height:132px}
.vh-item[data-hueco="1"]{background:#0b0f16}
.vh-titular{color:#ecedf2;text-decoration:none;font-size:14.5px;line-height:1.45;font-weight:500;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
.vh-titular:hover{color:#dfc18c}
.vh-pie{margin:0;display:flex;align-items:center;justify-content:space-between;gap:8px;font:10.5px/1.3 ui-monospace,monospace;color:#8791a2;letter-spacing:.04em}
.vh-sello{padding:3px 6px;border-radius:999px;border:1px solid}
.vh-sello[data-conf="confirmado"]{color:#8fd6a8;border-color:#8fd6a855}
.vh-sello[data-conf="una-fuente"]{color:#e0b463;border-color:#e0b46355}
.vh-esqueleto{display:block;height:100%;min-height:96px;border-radius:6px;background:linear-gradient(90deg,#0f1520,#141c28,#0f1520);background-size:200% 100%;animation:vh-brillo 1.6s infinite}
@keyframes vh-brillo{0%{background-position:0 0}100%{background-position:-200% 0}}
.vh-nota{margin:0;color:#a9b4c4;font-size:13.5px;line-height:1.7;border-left:2px solid #dfc18c;padding-left:12px}
.vh-cifras{margin:16px 0 0;font:10.5px/1 ui-monospace,monospace;letter-spacing:.08em;color:#6b7788}
@media (max-width:820px){.vh-lista{grid-template-columns:1fr}.vh-item{min-height:0}}
@media (prefers-reduced-motion: reduce){.vh-esqueleto{animation:none}}
`;
