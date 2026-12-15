// ══════════════════════════════════════════════════════════════════════
// v476.9 · LA EDICIÓN HORNEADA — leer un JSON cuesta ~0 ms de CPU
//
// El Worker de la casa está en el plan Free: **10 ms de CPU por petición**.
// Leer diez RSS y clasificar cientos de cables no cabe ahí: producción
// devolvía 503 · error 1102 en `/hoy`, `/hoy/<fecha>` y `/api/hoy`.
//
// Por eso la edición se cocina en CI (`tools/hoy/hornear.mjs`) y aquí solo se
// LEE el JSON resultante. Cero red, cero parseo, cero 1102. Lo que se gana en
// velocidad se paga en frescura, y eso no se esconde: cada edición lleva su
// hora de horneado, y si la de hoy no está horneada la casa lo dice en voz
// alta en vez de servir la de ayer como si fuera la de hoy.
// ══════════════════════════════════════════════════════════════════════
import bruto from "./edicion-horneada.json";
import { enlaceOriginal, hoyEnSantoDomingo, type Edicion } from "./edicion";

export type Horneado = {
  generado: number;
  ventanaHoras: number;
  medios: number;
  mediosVivos: number;
  fuenteCaida: boolean;
  dias: Edicion[];
};

export type PiezaCorta = {
  id: string;
  titulo: string;
  fuente: string;
  fuentes: number;
  confianza: "confirmado" | "una-fuente";
};

/** El contrato corto de `/api/hoy` y de la franja de la portada. */
export type CargaHoy = {
  fecha: string;
  cables: number;
  asuntos: number;
  vacia: boolean;
  fuenteCaida: boolean;
  piezas: PiezaCorta[];
  /** ms desde epoch en que se coció esta edición */
  horneada: number;
  /** Día de Santo Domingo al calcular este payload estático. */
  fechaEvaluada: string;
  /** true cuando la edición no era del día de Santo Domingo al generar el payload. */
  desfasada: boolean;
};

export const HORNEADO = bruto as unknown as Horneado;

/** Días que tienen edición horneada, del más nuevo al más viejo. */
export function diasHorneados(): string[] {
  return (HORNEADO.dias ?? []).map((d) => d.fecha);
}

/** La edición de un día concreto, o `null` si ese día no se horneó. */
export function edicionHorneada(fecha: string): Edicion | null {
  return (HORNEADO.dias ?? []).find((d) => d.fecha === fecha) ?? null;
}

/** La edición más nueva que haya en el horno (nunca inventa una). */
export function edicionMasNueva(): Edicion | null {
  return HORNEADO.dias?.[0] ?? null;
}

/**
 * Solo las fichas enlazadas por la ventana reciente de Hoy. Sin leer RSS,
 * descodificar IDs como URLs ni consultar la base durante el prerender.
 */
export function fichasHorneadas(horneado = HORNEADO) {
  const fichas = new Map<string, {
    id: string; title: string; source: string; url: string;
    publishedAt: Date; conflictTag: string | null; summary: string | null;
  }>();
  for (const dia of (horneado.dias ?? []).slice(0, 4)) {
    for (const pieza of dia.piezas.slice(0, 8)) {
      const url = enlaceOriginal(pieza.urlOriginal);
      const publicada = Date.parse(pieza.fecha);
      // Next convierte el ID en un nombre de archivo con sufijos; dejar margen
      // bajo los 255 bytes por componente. Los IDs largos mantienen su ruta normal.
      if (!url || !Number.isFinite(publicada) || !pieza.titulo.trim() || !pieza.fuente.trim() ||
          !/^[A-Za-z0-9_-]{16,240}$/.test(pieza.id) || fichas.has(pieza.id)) continue;
      fichas.set(pieza.id, {
        id: pieza.id, title: pieza.titulo, source: pieza.fuente, url,
        publishedAt: new Date(publicada), conflictTag: pieza.conflicto,
        summary: pieza.resumenOriginal?.trim() || null,
      });
    }
  }
  return fichas;
}

/**
 * La carga corta del día. Si hoy no está horneado devuelve la más nueva con
 * `desfasada: true` — la casa lo dirá, no lo tapará.
 */
export function cargaDeHoy(ahora = Date.now()): CargaHoy {
  const hoy = hoyEnSantoDomingo(ahora);
  const e = edicionHorneada(hoy) ?? edicionMasNueva();
  if (!e) {
    // Ni una edición en el horno: hueco declarado, ni un titular inventado.
    return {
      fecha: hoy, fechaEvaluada: hoy, cables: 0, asuntos: 0, vacia: true, fuenteCaida: true,
      piezas: [], horneada: HORNEADO.generado ?? 0, desfasada: true,
    };
  }
  return {
    fecha: e.fecha,
    fechaEvaluada: hoy,
    cables: e.cables,
    asuntos: e.piezas.length,
    vacia: e.vacia,
    fuenteCaida: e.fuenteCaida,
    piezas: e.piezas.slice(0, 3).map((p) => ({
      id: p.id,
      titulo: p.titulo,
      fuente: p.fuente,
      fuentes: p.fuentes.length,
      confianza: p.confianza,
    })),
    horneada: HORNEADO.generado ?? 0,
    desfasada: e.fecha !== hoy,
  };
}

/** Horas desde que se horneó: sirve para avisar de una edición vieja. */
export function horasDesdeElHorno(ahora = Date.now()): number {
  const g = HORNEADO.generado ?? 0;
  if (!g) return Infinity;
  return Math.max(0, Math.round((ahora - g) / 3600_000));
}
