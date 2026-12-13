// ══════════════════════════════════════════════════════════════════════
// v475.0 · DESCUBRIR SIN ENGAÑAR
//
// El Dueño pidió «módulos que aparezcan aleatoriamente para que las
// personas los descubran». Eso se puede hacer de dos maneras:
//   · fingiendo: un «popular» inventado, un contador de visitas que no
//     existe, un ranking pagado;
//   · de verdad: un sorteo HONESTO sobre los módulos reales, con semilla
//     declarada, evitando repetir lo que ya viste y repartiendo entre las
//     cinco familias para que no salgan cinco veces seguidas del mismo
//     cajón.
// Este módulo hace lo segundo. La semilla es determinista (misma semilla →
// mismo resultado), así que el servidor y el navegador pintan lo mismo y
// no hay saltos de hidratación; y «otra tirada» cambia la semilla, que es
// lo que la persona entiende por azar.
// ══════════════════════════════════════════════════════════════════════
import type { Categoria, EntradaIndice, EntradaModulo, Indice } from "./universal";

/** Hash barato y estable (FNV-1a) — misma cadena, mismo número, siempre. */
export function semillaDe(texto: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < texto.length; i++) {
    h ^= texto.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h >>> 0;
}

/** PRNG determinista (mulberry32): la misma semilla da la misma tirada. */
export function prng(semilla: number): () => number {
  let a = semilla >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function alAzar<T>(lista: readonly T[], cuantas: number, semilla: number): T[] {
  const copia = [...lista];
  const rnd = prng(semilla);
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia.slice(0, Math.max(0, cuantas));
}

/** La semilla del día: el descubrimiento cambia cada día, no en cada tecla. */
export function semillaDelDia(fecha = new Date()): number {
  return semillaDe(`vanguard-${fecha.getUTCFullYear()}-${fecha.getUTCMonth()}-${fecha.getUTCDate()}`);
}

/**
 * La tirada de descubrimiento: módulos VIVOS, sin repetir, y con variedad
 * de familia (no dos seguidos del mismo cajón mientras haya de otros).
 */
export function descubrir(
  modulos: readonly EntradaModulo[],
  opciones: { semilla?: number; cuantas?: number; evitar?: string[]; categoria?: Categoria | null } = {},
): EntradaModulo[] {
  const cuantas = opciones.cuantas ?? 3;
  const evitar = new Set(opciones.evitar ?? []);
  const candidatos = modulos.filter(
    (m) => m.e === "VIVO" && !evitar.has(m.r) && (!opciones.categoria || m.c === opciones.categoria),
  );
  const tirada = alAzar(candidatos, candidatos.length, opciones.semilla ?? semillaDelDia());

  const salida: EntradaModulo[] = [];
  const usadas = new Set<Categoria>();
  for (const m of tirada) {
    if (salida.length >= cuantas) break;
    if (!usadas.has(m.c)) {
      salida.push(m);
      usadas.add(m.c);
    }
  }
  // Si no hubo variedad suficiente, se completa con el resto (mejor repetir
  // familia que devolver menos de lo pedido, y se dice en la interfaz).
  for (const m of tirada) {
    if (salida.length >= cuantas) break;
    if (!salida.includes(m)) salida.push(m);
  }
  return salida;
}

/**
 * Recomendaciones por INTERÉS DECLARADO (el de /empezar, que ya existe en la
 * casa). Se pasan sus palabras clave: se puntúa lo que las contiene y se
 * reparte entre familias. Sin interés declarado no se recomienda nada: se
 * enseña el descubrimiento honesto en su lugar — nunca «lo más popular»,
 * porque la casa no mide popularidad y no va a inventarla.
 */
export function recomendar(
  indice: Indice,
  opciones: { palabras?: string[]; evitar?: string[]; cuantas?: number; semilla?: number } = {},
): EntradaIndice[] {
  const cuantas = opciones.cuantas ?? 4;
  const evitar = new Set(opciones.evitar ?? []);
  const claves = (opciones.palabras ?? []).map((p) => p.toLowerCase().trim()).filter(Boolean);
  if (!claves.length) return [];

  const puntuar = (e: EntradaIndice): number => {
    const texto = `${e.t} ${e.d ?? ""} ${e.r} ${e.g === "modulo" ? e.a : ""}`.toLowerCase();
    let puntos = 0;
    for (const clave of claves) if (texto.includes(clave)) puntos += 10;
    if (e.g === "modulo") puntos += 4;
    return puntos;
  };

  const candidatos = [...indice.modulos, ...indice.paginas]
    .filter((e) => !evitar.has(e.r) && !(e.g === "modulo" && e.e !== "VIVO"))
    .map((e) => ({ e, p: puntuar(e) }))
    .filter((x) => x.p > 0);

  const tirada = alAzar(candidatos, candidatos.length, opciones.semilla ?? semillaDelDia());
  tirada.sort((a, b) => b.p - a.p);

  // variedad: primero lo que no comparte familia con lo ya elegido
  const salida: EntradaIndice[] = [];
  const familias = new Set<string>();
  for (const { e } of tirada) {
    if (salida.length >= cuantas) break;
    const familia = e.g === "modulo" ? e.c : e.r.split("/")[1] ?? "otra";
    if (!familias.has(familia)) {
      salida.push(e);
      familias.add(familia);
    }
  }
  for (const { e } of tirada) {
    if (salida.length >= cuantas) break;
    if (!salida.includes(e)) salida.push(e);
  }
  return salida;
}
