"use client";

// ═══════════════════════════════════════════════════════════════════
// ④ EL PULSO DE LA CASA — la franja viva de la portada (permanente)
//
// No es una intro: es un instrumento. Cada pico del electrocardiograma es un
// teatro REAL y su altura son los cables REALES de las últimas 24 h que la
// casa ya cuenta en /api/mundo. Si hoy no hay señal, la línea es plana y se
// dice con todas las letras: la casa no finge un latido que no tiene.
//
// COSTE MEDIDO, NO ESTIMADO: una petición por visita (se guarda 5 minutos en
// la sesión del navegador) y ninguna mientras la pestaña está oculta. Es el
// mismo /api/mundo que sondea /mundo, con su muro de 30/min.
// ═══════════════════════════════════════════════════════════════════

import { useEffect, useState } from "react";
import { useT } from "@/lib/i18n";
import "./cine.css";

type Ultimo = { t: string; f: string; fecha: string; id: string };
type TeatroVivo = { slug: string; nombre: string; n: number; lat: number; lng: number; ultimo: Ultimo | null };
type Instantanea = { ok?: boolean; generado: string; hoy: number; paises: number; teatros: TeatroVivo[] };

const CLAVE = "vg:cine:pulso:v1";
const VIDA_MS = 5 * 60_000;
const REFRESCO_MS = 3 * 60_000;

/** Lee la instantánea guardada, si es de hace menos de 5 minutos. */
function guardada(): Instantanea | null {
  try {
    const crudo = window.sessionStorage.getItem(CLAVE);
    if (!crudo) return null;
    const x = JSON.parse(crudo) as { ts: number; snap: Instantanea };
    if (!x || Date.now() - x.ts > VIDA_MS || !Array.isArray(x.snap?.teatros)) return null;
    return x.snap;
  } catch {
    return null;
  }
}

function recordar(snap: Instantanea): void {
  try {
    window.sessionStorage.setItem(CLAVE, JSON.stringify({ ts: Date.now(), snap }));
  } catch {
    /* sin almacén, se vuelve a pedir: nunca rompe la franja */
  }
}

/** El trazo: un latido por teatro, con la altura del latido = sus cables. */
function trazo(snap: Instantanea): { d: string; plano: boolean } {
  const W = 600;
  const base = 40;
  const n = Math.max(1, snap.teatros.length);
  const max = Math.max(1, ...snap.teatros.map((t) => t.n));
  const paso = W / n;
  let d = `M0 ${base}`;
  snap.teatros.forEach((t, i) => {
    const x = paso * (i + 0.5);
    const h = (t.n / max) * 32;
    d += ` L${(x - paso * 0.34).toFixed(1)} ${base}`;
    d += ` L${(x - paso * 0.12).toFixed(1)} ${base}`;
    d += ` L${(x - paso * 0.05).toFixed(1)} ${(base - h * 0.35).toFixed(1)}`;
    d += ` L${(x).toFixed(1)} ${(base - h).toFixed(1)}`;
    d += ` L${(x + paso * 0.05).toFixed(1)} ${(base + h * 0.22).toFixed(1)}`;
    d += ` L${(x + paso * 0.12).toFixed(1)} ${base}`;
    d += ` L${(x + paso * 0.34).toFixed(1)} ${base}`;
  });
  d += ` L${W} ${base}`;
  return { d, plano: snap.teatros.every((t) => t.n === 0) };
}

export function CinePulso() {
  const { t } = useT();
  const [snap, setSnap] = useState<Instantanea | null>(null);
  const [fallo, setFallo] = useState(false);

  useEffect(() => {
    let vivo = true;
    let reloj: number | null = null;

    const pedir = async (forzar: boolean) => {
      if (!forzar) {
        const g = guardada();
        if (g) {
          if (vivo) setSnap(g);
          return;
        }
      }
      try {
        const r = await fetch("/api/mundo", { cache: "no-store" });
        const d = (await r.json()) as Instantanea;
        if (!vivo) return;
        if (!r.ok || d?.ok !== true || !Array.isArray(d.teatros) || !d.teatros.length) {
          setFallo(true);
          return;
        }
        setSnap(d);
        setFallo(false);
        recordar(d);
      } catch {
        if (vivo) setFallo(true);
      }
    };

    if (document.visibilityState === "visible") void pedir(false);
    const alMostrar = () => {
      if (document.visibilityState === "visible") void pedir(false);
    };
    document.addEventListener("visibilitychange", alMostrar);

    // Se refresca solo si la pestaña está a la vista: una pestaña dormida no
    // gasta peticiones ni CPU de nadie.
    reloj = window.setInterval(() => {
      if (document.visibilityState === "visible") void pedir(true);
    }, REFRESCO_MS);

    return () => {
      vivo = false;
      document.removeEventListener("visibilitychange", alMostrar);
      if (reloj) window.clearInterval(reloj);
    };
  }, []);

  const linea = snap ? trazo(snap) : null;
  const totalTeatros = snap?.teatros.reduce((n, teatro) => n + teatro.n, 0) ?? 0;
  const conSenal = snap ? snap.teatros.filter((x) => x.n > 0).length : 0;

  return (
    <section className="vxc vxc-pulso" aria-label="El pulso de la casa: los cables reales de las últimas 24 horas">
      <span className="vxc-pulso-lema">
        <i aria-hidden="true" />
        El pulso de la casa
      </span>

      <svg className="vxc-pulso-linea" viewBox="0 0 600 60" preserveAspectRatio="none" aria-hidden="true">
        <path
          className={linea?.plano ? "vxc-pulso-plano" : undefined}
          d={linea?.d ?? "M0 40 L600 40"}
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      <ul className="vxc-pulso-chips">
        {snap
          ? snap.teatros.map((x) => (
              <li key={x.slug}>
                <a href={`/mundo?teatro=${x.slug}`} data-cero={x.n === 0 ? "1" : "0"} title={x.ultimo ? x.ultimo.t : "Sin cables en 24 h"}>
                  {x.nombre} <b>{x.n}</b>
                </a>
              </li>
            ))
          : null}
      </ul>

      <p className="vxc-pulso-nota">
        {!snap && !fallo ? t("cine.cargando") : null}
        {fallo ? "El pulso no responde ahora mismo. Si ves datos, son de la última lectura." : null}
        {snap
          ? linea?.plano
            ? `0 cables en la muestra de teatros de 24 h · ${snap.teatros.length} teatros abiertos. El planeta no se apaga cuando la señal calla.`
            : `${totalTeatros} cables en la muestra de teatros de 24 h · ${conSenal} de ${snap.teatros.length} teatros con señal`
          : null}
      </p>
    </section>
  );
}
