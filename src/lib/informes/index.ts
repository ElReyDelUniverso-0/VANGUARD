// ═══════════════════════════════════════════════════════════════════
// VANGUARD KNOWLEDGE FACTORY — registro único de informes.
//
// Añadir un informe = importarlo aquí. El índice, las fichas, el sitemap y
// la sala /informes lo recogen solos. El registro se auto-comprueba al
// cargar: slug repetido, pieza sin fuentes, secciones vacías o cifras sin
// fuente rompen el build (reglas de calidad n.º 1 y n.º 2).
// ═══════════════════════════════════════════════════════════════════
import { rusia } from "./piezas/rusia";
import { ucrania } from "./piezas/ucrania";
import { gaza } from "./piezas/gaza-oriente-medio";
import { taiwan } from "./piezas/taiwan";
import { eeuu } from "./piezas/eeuu";
import { china } from "./piezas/china";
import { economiaMundial } from "./piezas/economia-mundial";
import { recursos } from "./piezas/recursos-naturales";
import { historia } from "./piezas/historia-grandes-potencias";
import { organizaciones } from "./piezas/organizaciones-internacionales";
import type { InformeVanguard } from "./tipos";

export const INFORMES: InformeVanguard[] = [
  rusia,
  ucrania,
  gaza,
  taiwan,
  eeuu,
  china,
  economiaMundial,
  recursos,
  historia,
  organizaciones,
];

// ── auto-comprobación del registro ──────────────────────────────────
{
  const vistos = new Set<string>();
  for (const inf of INFORMES) {
    if (vistos.has(inf.slug)) throw new Error(`Knowledge Factory: slug repetido «${inf.slug}»`);
    vistos.add(inf.slug);
    if (inf.fuentes.length < 4)
      throw new Error(`Knowledge Factory: «${inf.slug}» tiene menos de 4 fuentes`);
    if (inf.cuerpo.length === 0)
      throw new Error(`Knowledge Factory: «${inf.slug}» no tiene cuerpo`);
    if (inf.cifras.length < 6)
      throw new Error(`Knowledge Factory: «${inf.slug}» tiene menos de 6 cifras verificables`);
    if (inf.cronologia.length < 8)
      throw new Error(`Knowledge Factory: «${inf.slug}» tiene menos de 8 hitos cronológicos`);
    if (inf.perspectivas.length < 3)
      throw new Error(`Knowledge Factory: «${inf.slug}» tiene menos de 3 perspectivas`);
    for (const c of inf.cifras) {
      if (!c.fuente || !c.anio)
        throw new Error(`Knowledge Factory: «${inf.slug}» — cifra sin fuente o sin año: «${c.etiqueta}»`);
    }
    for (const r of inf.relacionados) {
      if (!INFORMES.some((x) => x.slug === r))
        throw new Error(`Knowledge Factory: «${inf.slug}» relaciona «${r}», que no existe`);
    }
    if (!inf.mapas || inf.mapas.length === 0)
      throw new Error(`Knowledge Factory: «${inf.slug}» no enlaza mapas de la casa`);
    if (!inf.enlaces || inf.enlaces.length === 0)
      throw new Error(`Knowledge Factory: «${inf.slug}» no tiene enlaces internos`);
  }
}

export const POR_SLUG = new Map(INFORMES.map((i) => [i.slug, i]));

export function informe(slug: string): InformeVanguard | null {
  return POR_SLUG.get(slug) ?? null;
}

export function relacionados(inf: InformeVanguard, n = 3): InformeVanguard[] {
  return inf.relacionados
    .map((s) => POR_SLUG.get(s))
    .filter((x): x is InformeVanguard => !!x)
    .slice(0, n);
}

/** minutos de lectura a 190 palabras/min (español) */
export function minutosLectura(inf: InformeVanguard): number {
  const texto = inf.cuerpo
    .map((b) => {
      switch (b.t) {
        case "p":
        case "h2":
        case "aviso":
        case "cita":
          return b.x;
        case "lista":
          return b.items.join(" ");
        case "tabla":
          return [...b.cab, ...b.filas.flat().map(String)].join(" ");
        case "datos":
          return b.filas.flat().join(" ");
      }
    })
    .join(" ")
    .concat(" ")
    .concat(inf.cifras.map((c) => `${c.etiqueta} ${c.valor}`).join(" "))
    .concat(" ")
    .concat(inf.cronologia.map((c) => `${c.fecha} ${c.hecho}`).join(" "))
    .concat(" ")
    .concat(inf.perspectivas.map((p) => `${p.quien} ${p.enfasis}`).join(" "));
  return Math.max(8, Math.round(texto.split(/\s+/).length / 190));
}

export const TOTAL_FUENTES = INFORMES.reduce((s, i) => s + i.fuentes.length, 0);
export const TOTAL_CIFRAS = INFORMES.reduce((s, i) => s + i.cifras.length, 0);
export const TOTAL_CRONOLOGIA = INFORMES.reduce((s, i) => s + i.cronologia.length, 0);
