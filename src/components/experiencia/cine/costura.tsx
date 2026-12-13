"use client";

// ═══════════════════════════════════════════════════════════════════
// ② LA COSTURA DEL MUNDO — la puerta del planeta (/mundo)
//
// 249 puntos con la coordenada REAL del centro de cada país (meldode/
// countries · ISO 3166-1). La esfera se enciende país a país, el ecuador se
// cose con puntadas y la esfera se APLANA hasta ser el mapa. El aplanado no
// es un truco: es una interpolación entre la proyección ortográfica (globo) y
// la carta plana (equirectangular), así que el mapa final es el mapa de
// verdad, hecho con los mismos 249 puntos.
//
// Canvas 2D: 249 círculos por fotograma cuestan menos que respirar, y así no
// entra ninguna librería 3D en el bundle.
// ═══════════════════════════════════════════════════════════════════

import { useEffect, useMemo, useRef } from "react";
import { Controles, useEscena } from "./marco";
import type { MundoCine } from "@/lib/experiencia/cine";
import { useT } from "@/lib/i18n";
import "./cine.css";

const DURACION = 4800;

function suave(x: number): number {
  const t = Math.max(0, Math.min(1, x));
  return t * t * (3 - 2 * t);
}

export function CineCostura({ mundo }: { mundo: MundoCine }) {
  const { estado, saltar, repetir, ritmo, duracion, quieto } = useEscena({ id: "costura", ms: DURACION });
  const { t } = useT();
  const lienzo = useRef<HTMLCanvasElement | null>(null);

  const puntos = useMemo(
    () =>
      mundo.puntos
        .split(";")
        .map((par) => par.split(",").map(Number))
        .filter((p) => p.length === 2 && Number.isFinite(p[0]) && Number.isFinite(p[1])),
    [mundo.puntos],
  );

  useEffect(() => {
    const c = lienzo.current;
    if (!c) return;
    const ctx = c.getContext("2d");
    if (!ctx) return; // sin canvas, queda el pie con las cifras: la escena nunca miente

    let raf = 0;
    let vivo = true;
    let inicio = performance.now();


    const pintar = (t: number) => {
      const W = c.clientWidth || 640;
      const H = Math.round(W / 2);
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      if (c.width !== Math.round(W * dpr)) {
        c.width = Math.round(W * dpr);
        c.height = Math.round(H * dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);

      const monta = suave(t / 1400);
      const cose = suave((t - 1400) / 1200);
      const aplana = suave((t - 2600) / 1700);
      const giro = (t / 1000) * 0.34;
      const cx = W / 2;
      const cy = H / 2;
      const R = Math.min(H * 0.46, W * 0.24);
      const rad = Math.PI / 180;
      const vivos = Math.floor(monta * puntos.length);

      // ── la corteza: un punto por país ──
      for (let i = 0; i < vivos; i += 1) {
        const [lat, lng] = puntos[i];
        const la = lat * rad;
        const lo = lng * rad + giro;
        const ox = Math.cos(la) * Math.sin(lo);
        const oy = -Math.sin(la);
        const oz = Math.cos(la) * Math.cos(lo);
        const xg = cx + ox * R;
        const yg = cy + oy * R;
        const xf = W / 2 + (lng / 180) * (W / 2 - 6);
        const yf = H / 2 + (-lat / 90) * (H / 2 - 8);
        const x = xg + (xf - xg) * aplana;
        const y = yg + (yf - yg) * aplana;
        const delante = aplana > 0.6 ? 1 : oz > 0 ? 1 : 0.16;
        ctx.globalAlpha = delante * Math.min(1, t / 420);
        ctx.fillStyle = delante > 0.5 ? "#e8d6ae" : "#5f748a";
        const r = delante > 0.5 ? 1.5 + (1 - aplana) * 0.5 * Math.max(0, oz) : 1.1;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      }

      // ── la costura: puntadas que recorren el ecuador ──
      if (cose > 0 && aplana < 0.55) {
        const total = 96;
        const hechas = Math.floor(cose * total);
        ctx.strokeStyle = "rgba(255, 233, 190, 0.85)";
        ctx.lineWidth = 1.1;
        ctx.globalAlpha = 1;
        for (let k = 0; k < hechas; k += 2) {
          const lng = -180 + (k * 360) / total;
          const lo = lng * rad + giro;
          const oz = Math.cos(lo);
          if (oz <= 0) continue;
          const x1 = cx + Math.sin(lo) * R;
          const y1 = cy;
          const x2 = cx + Math.sin(lo + 2.2 * rad) * R;
          const y2 = cy - Math.sin(1.6 * rad) * R;
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
          ctx.stroke();
        }
      }

      // ── los teatros reales, sobre el mapa ya plano ──
      if (aplana > 0.92 && mundo.teatros.length) {
        ctx.globalAlpha = 1;
        ctx.font = "9px ui-monospace, SFMono-Regular, monospace";
        for (const tea of mundo.teatros) {
          const x = W / 2 + (tea.lng / 180) * (W / 2 - 6);
          const y = H / 2 + (-tea.lat / 90) * (H / 2 - 8);
          ctx.strokeStyle = "rgba(255, 196, 122, 0.9)";
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(x, y, 3.2, 0, Math.PI * 2);
          ctx.stroke();
          ctx.fillStyle = "rgba(255, 214, 150, 0.95)";
          ctx.fillText(tea.nombre, x + 6, y + 3);
        }
      }
      ctx.globalAlpha = 1;
    };

    const alRedimensionar = () => pintar(DURACION);
    if (estado === "fin" || quieto) {
      pintar(DURACION);
      window.addEventListener("resize", alRedimensionar);
      return () => window.removeEventListener("resize", alRedimensionar);
    }

    inicio = performance.now();
    const paso = (ahora: number) => {
      if (!vivo) return;
      const t = ((ahora - inicio) / (duracion ?? DURACION)) * DURACION;
      pintar(Math.min(t, DURACION));
      if (t < DURACION) raf = requestAnimationFrame(paso);
    };
    raf = requestAnimationFrame(paso);

    window.addEventListener("resize", alRedimensionar);
    return () => {
      vivo = false;
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", alRedimensionar);
    };
  }, [estado, puntos, mundo.teatros, duracion, quieto]);

  return (
    <figure className="vxc vxc-costura" data-estado={estado} style={ritmo}>
      <div className="vxc-costura-cabeza">
        <div>
          <p className="vxc-eyebrow">{t("cine.costura.titulo")}</p>
          <h2>{t("cine.costura.subtitulo")}</h2>
        </div>
        <p className="vxc-nota">
          {mundo.total} {t("cine.ojo.paises")} · {mundo.teatros.length} {t("cine.ojo.teatros")}
        </p>
      </div>
      <div className="vxc-costura-lienzo">
        <canvas ref={lienzo} role="img" aria-label={t("cine.costura.mapa", { n: mundo.total, t: mundo.teatros.length })} />
      </div>
      <figcaption className="vxc-costura-pie">
        <Controles
          estado={estado}
          onSaltar={saltar}
          onRepetir={repetir}
          nota={`${t("cine.costura.nota")} ${t("cine.fuente")}: ${mundo.fuente}.`}
        />
      </figcaption>
    </figure>
  );
}
