// ============================================================
// v474.0 EL ESTUDIO — PUBLICAR ES UN CONTRATO, NO UN BOTÓN
//
// Un mundo se publica como DATOS dentro de la comunidad que ya existe
// (UgcItem, kind="mundo"): sin tablas nuevas, sin migración de D1, con el
// moderador IA y el muro de la Ciudadela que ya protegen a la casa.
//
// Aquí vive lo que se exige antes de publicar (`requisitos`) y el paquete
// exacto que viaja (`aPaquete` / `desdePaquete`). El servidor valida EL
// MISMO módulo: un mundo que no pasa `validarMundo` no se guarda.
// Módulo puro: sin DOM, sin red.
// ============================================================

import {
  ErrorEstudio,
  MAX_BYTES,
  contarBytes,
  validarMundo,
  type Mundo,
} from "./modelo";

/** Marca del paquete publicado (dentro de UgcItem.specs). */
export const MARCA = 1 as const;

export type Paquete = { estudio: typeof MARCA; mundo: Mundo };

/** Lo que le falta a un mundo para poder publicarse. */
export type Requisito = "nombre" | "objetos" | "personaje" | "regla" | "tamano";

export const REQUISITOS_MINIMOS = {
  objetos: 3,
  personajes: 1,
  reglas: 1,
} as const;

export type Revision = {
  ok: boolean;
  faltan: Requisito[];
  cifras: { objetos: number; personajes: number; reglas: number; bytes: number; maxBytes: number };
};

/** La lista de comprobación que ve el creador (y que el servidor re-verifica). */
export function requisitos(mundo: Mundo): Revision {
  const faltan: Requisito[] = [];
  if (mundo.nombre.trim().length < 3) faltan.push("nombre");
  if (mundo.objetos.length < REQUISITOS_MINIMOS.objetos) faltan.push("objetos");
  if (mundo.personajes.length < REQUISITOS_MINIMOS.personajes) faltan.push("personaje");
  if (mundo.reglas.length < REQUISITOS_MINIMOS.reglas) faltan.push("regla");
  const bytes = contarBytes(mundo);
  if (bytes > MAX_BYTES) faltan.push("tamano");
  return {
    ok: faltan.length === 0,
    faltan,
    cifras: {
      objetos: mundo.objetos.length,
      personajes: mundo.personajes.length,
      reglas: mundo.reglas.length,
      bytes,
      maxBytes: MAX_BYTES,
    },
  };
}

export function aPaquete(mundo: Mundo): Paquete {
  return { estudio: MARCA, mundo };
}

export function serializarPaquete(mundo: Mundo): string {
  return JSON.stringify(aPaquete(mundo));
}

/** Lee lo que llega del servidor o de un remix. Devuelve null si no es un mundo. */
export function desdePaquete(raw: unknown): Mundo | null {
  try {
    const datos = typeof raw === "string" ? (JSON.parse(raw) as unknown) : raw;
    if (!datos || typeof datos !== "object") return null;
    const paquete = datos as { estudio?: unknown; mundo?: unknown };
    if (paquete.estudio !== MARCA || !paquete.mundo) return null;
    return validarMundo(paquete.mundo);
  } catch (e) {
    if (e instanceof ErrorEstudio) return null;
    return null;
  }
}

/**
 * El texto que va al moderador IA y al muro: SOLO lo que el creador escribió
 * (nombre del mundo, nombres de objetos, personajes, variables y los textos
 * de las acciones). Nada de coordenadas ni JSON: el moderador lee lenguaje.
 */
export function resumenParaModeracion(mundo: Mundo): { title: string; summary: string; body: string } {
  const textos = mundo.reglas
    .flatMap((r) => r.acciones)
    .filter((a): a is { tipo: "texto"; valor: string } => a.tipo === "texto")
    .map((a) => a.valor);
  const trozos = [
    `Mundo del Estudio: ${mundo.objetos.length} objetos, ${mundo.personajes.length} personajes, ${mundo.reglas.length} reglas.`,
    `Terreno: ${mundo.tema.terreno}.`,
    mundo.variables.length ? `Marcadores: ${mundo.variables.map((v) => v.nombre).join(", ")}.` : "",
    textos.length ? `Mensajes del mundo: ${textos.slice(0, 12).join(" · ")}` : "",
    `Personajes: ${mundo.personajes.map((p) => p.nombre).join(", ")}.`,
  ].filter(Boolean);
  return {
    title: mundo.nombre.slice(0, 120),
    summary: trozos.join(" ").slice(0, 300),
    body: trozos.join("\n").slice(0, 6000),
  };
}

/** Lo que se pide al endpoint /api/ugc (el resto lo pone el servidor). */
export type Envio = {
  kind: "mundo";
  title: string;
  summary: string;
  body: string;
  author: string;
  specs: string;
};

export function envioDePublicacion(mundo: Mundo, autor: string): Envio {
  const rev = requisitos(mundo);
  if (!rev.ok) throw new ErrorEstudio(rev.faltan.includes("tamano") ? "tooLarge" : "invalid");
  const texto = resumenParaModeracion(mundo);
  return {
    kind: "mundo",
    title: texto.title,
    summary: texto.summary,
    body: texto.body,
    author: autor.slice(0, 24),
    specs: serializarPaquete(mundo),
  };
}

/**
 * Copia de un mundo publicado para REMEZCLARLO: id nuevo, autor vacío y
 * "remezcla de" en el nombre. El original no se toca jamás.
 */
export function remezclar(mundo: Mundo, idNuevo: string): Mundo {
  const copia: Mundo = JSON.parse(JSON.stringify(mundo)) as Mundo;
  return {
    ...copia,
    id: idNuevo,
    autor: "",
    nombre: `Remezcla de ${mundo.nombre}`.slice(0, 40),
    actualizado: new Date().toISOString(),
  };
}
