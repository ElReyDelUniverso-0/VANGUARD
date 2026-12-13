// ═══════════════════════════════════════════════════════════════════════════
// v473.2 · MISIÓN 003 — EL RETO DE LA SEMANA Y LOS ACONTECIMIENTOS
//
// Punto 5 del mandato: «misiones creativas opcionales», «desafíos
// comunitarios», «eventos y novedades». Lo que hay aquí:
//
//   · RETO DE LA SEMANA: una propuesta concreta que cambia sola cada semana
//     (determinista: la misma semana da siempre el mismo reto, en todos los
//     aparatos, sin base de datos ni sorteo). Se calcula sobre las categorías
//     REALES del catálogo.
//   · ACONTECIMIENTOS: lo que acaba de llegar a la casa, sacado de los
//     `DESTACADOS` (versiones reales con puerta). No se inventa un calendario.
//
// NO HAY PREMIO, Y SE DICE EN PANTALLA. Nada de contadores de racha, nada de
// «vuelve mañana o pierdes el reto». El premio es haberlo hecho: si completas
// el reto, la casa te lo apunta como una insignia más de las tuyas y ya está.
// ═══════════════════════════════════════════════════════════════════════════

import { CATEGORIAS, censoCategorias, salasDe, type Categoria } from "./intereses";
import { DESTACADOS, type Destacado } from "@/lib/descubrimiento/destacados";

/** Lunes de la semana ISO, en UTC, como número de semanas desde 2026-01-05. */
export function semanaISO(ahora = Date.now()): number {
  const MS_SEMANA = 7 * 24 * 60 * 60 * 1000;
  const base = Date.UTC(2026, 0, 5); // lunes
  return Math.floor((ahora - base) / MS_SEMANA);
}

/** La semana en curso, en formato legible (para no confundirla con otra). */
export function etiquetaSemana(ahora = Date.now()): string {
  const n = semanaISO(ahora);
  const inicio = new Date(Date.UTC(2026, 0, 5) + n * 7 * 24 * 60 * 60 * 1000);
  const fin = new Date(inicio.getTime() + 6 * 24 * 60 * 60 * 1000);
  const f = (d: Date) => `${String(d.getUTCDate()).padStart(2, "0")}/${String(d.getUTCMonth() + 1).padStart(2, "0")}`;
  return `${f(inicio)} → ${f(fin)}`;
}

export type Reto = {
  /** identifica el reto de esta semana (mismo en todos los aparatos) */
  clave: string;
  semana: string;
  titulo: string;
  /** qué hay que hacer, en concreto y contable */
  que: string;
  /** cuántas salas hay que abrir (0 si el reto no es de abrir salas) */
  cuantas: number;
  /** las salas propuestas para cumplirlo */
  salas: { href: string; nombre: string; primerPaso: string }[];
  /** el premio REAL: una insignia que ya existía, o ninguna */
  premio: string;
  /** la verdad sobre el premio, sin adornos */
  letra: string;
};

/** Las categorías con contenido suficiente para sostener un reto. */
function categoriasUtiles(): Categoria[] {
  return censoCategorias()
    .filter((c) => c.total >= 3)
    .map((c) => c.categoria);
}

/**
 * El reto de esta semana. Dos familias que se alternan:
 * semanas pares → DESCUBRIR (abrir salas de una categoría)
 * semanas impares → CREAR (usar una herramienta o escribir en el cuaderno)
 */
export function retoDeLaSemana(ahora = Date.now()): Reto {
  const n = semanaISO(ahora);
  const utiles = categoriasUtiles();
  if (!utiles.length) {
    // sin catálogo no hay reto: se dice, no se inventa
    return {
      clave: "sin-catalogo",
      semana: etiquetaSemana(ahora),
      titulo: "Sin reto esta semana",
      que: "El catálogo no tiene categorías suficientes para proponer algo serio.",
      cuantas: 0,
      salas: [],
      premio: "ninguno",
      letra: "No se propone un reto vacío.",
    };
  }

  const cat = utiles[Math.abs(n) % utiles.length];

  if (n % 2 === 0) {
    const salas = salasDe(cat, 3).map((f) => ({ href: f.href, nombre: f.nombre, primerPaso: f.primerPaso }));
    return {
      clave: `descubrir-${cat.id}-${n}`,
      semana: etiquetaSemana(ahora),
      titulo: `Descubrir ${cat.nombre.toLowerCase()}`,
      que: `Abre las tres salas de ${cat.nombre.toLowerCase()} que van aquí abajo y quédate con la que te sirva.`,
      cuantas: 3,
      salas,
      premio: "Cartógrafo (si llegas a seis salas distintas en total)",
      letra: "No hay premio material ni sorteo. La insignia se gana una vez y no se pierde.",
    };
  }

  const salas = salasDe(cat, 2).map((f) => ({ href: f.href, nombre: f.nombre, primerPaso: f.primerPaso }));
  return {
    clave: `crear-${cat.id}-${n}`,
    semana: etiquetaSemana(ahora),
    titulo: `Contar lo que aprendas de ${cat.nombre.toLowerCase()}`,
    que: "Abre una de estas dos salas y apunta en tu cuaderno, con tus palabras, lo que no sabías antes.",
    cuantas: 0,
    salas,
    premio: "ninguno",
    letra: "Escribir en el cuaderno no da premio: sirve para acordarte. Es el único fin.",
  };
}

/** Los acontecimientos reales de la casa: lo último que llegó, con su puerta. */
export function acontecimientos(limite = 4): Destacado[] {
  return DESTACADOS.slice(0, limite);
}

export const TODAS_LAS_CATEGORIAS = CATEGORIAS;
