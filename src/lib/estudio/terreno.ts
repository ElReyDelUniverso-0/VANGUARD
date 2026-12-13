// ============================================================
// v474.0 EL ESTUDIO — EL TERRENO SE PINTA, NO SE DESCARGA
//
// Ley de la casa: cero imágenes. Cada casilla del tablero se compone con
// dos colores calculados de forma DETERMINISTA (hash de x,y + terreno): el
// mismo mundo se ve igual hoy y en 2100, sin un solo byte de asset.
// Módulo puro: sin DOM, sin red.
// ============================================================

import type { Terreno, Tema } from "./modelo";

type Paleta = { base: string; alto: string; bajo: string; tinte: string };

export const PALETAS: Record<Terreno, Paleta> = {
  pradera: { base: "#2f4f34", alto: "#3d6642", bajo: "#243d29", tinte: "#7bd88f" },
  arena: { base: "#6b5a3a", alto: "#8a7448", bajo: "#52452c", tinte: "#f0d79a" },
  roca: { base: "#3f4550", alto: "#525a68", bajo: "#2f343d", tinte: "#b8c2d0" },
  nieve: { base: "#8e9bb0", alto: "#b6c2d4", bajo: "#6f7c92", tinte: "#eaf2ff" },
  selva: { base: "#1f3d2c", alto: "#2c5a3e", bajo: "#172e21", tinte: "#57d18b" },
  ciudad: { base: "#2b3038", alto: "#3a414c", bajo: "#21252b", tinte: "#9fb3c8" },
  agua: { base: "#123a52", alto: "#1b5473", bajo: "#0c2a3c", tinte: "#5ad1e6" },
};

export const NOMBRE_TERRENO: Record<Terreno, string> = {
  pradera: "Pradera",
  arena: "Desierto",
  roca: "Roca",
  nieve: "Nieve",
  selva: "Selva",
  ciudad: "Ciudad",
  agua: "Mar",
};

/** hash determinista y barato: dos casillas distintas casi nunca coinciden */
function ruido(x: number, y: number, semilla: number): number {
  let h = (x * 374761393 + y * 668265263 + semilla * 1442695040888963407) | 0;
  h = (h ^ (h >>> 13)) * 1274126177;
  h = h ^ (h >>> 16);
  return Math.abs(h % 1000) / 1000;
}

/**
 * Color de una casilla: el terreno manda, el ruido da textura y el acento de
 * la casa tiñe una de cada nueve casillas (la rejilla no es un plano muerto).
 */
export function colorCasilla(tema: Tema, x: number, y: number): string {
  const p = PALETAS[tema.terreno];
  const r = ruido(x, y, tema.hora);
  const base = r > 0.66 ? p.alto : r < 0.33 ? p.bajo : p.base;
  if ((x * 7 + y * 3 + tema.hora) % 9 === 0) return mezclar(base, `#${tema.acento}`, 0.18);
  return base;
}

/** mezcla dos colores hex con un factor 0–1 */
export function mezclar(a: string, b: string, factor: number): string {
  const f = Math.max(0, Math.min(1, factor));
  const pa = entero(a);
  const pb = entero(b);
  const c = pa.map((v, i) => Math.round(v + (pb[i] - v) * f));
  return `#${c.map((v) => v.toString(16).padStart(2, "0")).join("")}`;
}

function entero(hex: string): [number, number, number] {
  const h = hex.replace("#", "").slice(0, 6).padEnd(6, "0");
  return [parseInt(h.slice(0, 2), 16) || 0, parseInt(h.slice(2, 4), 16) || 0, parseInt(h.slice(4, 6), 16) || 0];
}

/** Oscurece un color (para sombras y bordes), factor 0–1 */
export function oscurecer(hex: string, factor: number): string {
  return mezclar(hex, "#000000", factor);
}

/** Aclara un color, factor 0–1 */
export function aclarar(hex: string, factor: number): string {
  return mezclar(hex, "#ffffff", factor);
}

/** El cielo de una hora: tres paradas para el degradado (deterministas). */
export function cieloPorHora(hora: number): { arriba: string; medio: string; abajo: string; noche: boolean } {
  const h = ((hora % 24) + 24) % 24;
  const noche = h < 6 || h >= 20;
  if (noche) {
    const profundo = h >= 22 || h < 4;
    return {
      arriba: profundo ? "#04070f" : "#0a1226",
      medio: profundo ? "#0b1526" : "#16233f",
      abajo: profundo ? "#111c2e" : "#22334f",
      noche: true,
    };
  }
  if (h < 8) return { arriba: "#243b63", medio: "#7a5a72", abajo: "#e08c5a", noche: false }; // amanecer
  if (h < 17) return { arriba: "#1a4a7a", medio: "#3f7fb5", abajo: "#8fbcd8", noche: false }; // día
  if (h < 20) return { arriba: "#2b2f63", medio: "#8a4f6d", abajo: "#e8894f", noche: false }; // atardecer
  return { arriba: "#0a1226", medio: "#16233f", abajo: "#22334f", noche: true };
}

/** Cuánta luz recibe el tablero a esa hora (0–1): el mundo se oscurece de verdad. */
export function luzPorHora(hora: number): number {
  const h = ((hora % 24) + 24) % 24;
  if (h >= 7 && h <= 17) return 1;
  if (h >= 18 && h < 20) return 1 - (h - 18) * 0.25; // 1 → 0.5
  if (h >= 20) return Math.max(0.28, 0.5 - (h - 20) * 0.05);
  return Math.max(0.28, 0.28 + (h / 7) * 0.72); // madrugada → amanecer
}
