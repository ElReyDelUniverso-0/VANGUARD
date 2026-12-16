// ═══════════════════════════════════════════════════════════════════
// v476.17 · LA MEMORIA CORTA, PARA TODA LA CASA
//
// El patrón de src/lib/hoy/cache.ts (v476.7) generalizado: una pieza que se
// calcula UNA vez cada ventana de vida y se comparte entre peticiones; si
// dos llegan a la vez, solo una va a la fuente (promesa en vuelo). Si la
// fuente cae, se recuerda lo último y se DECLARA (`caida: true`) — nunca se
// sirve algo de hace más de la ventana sin decirlo.
//
// CONTRATO DE USO (grabado por los golpes de build): `obtener()` devuelve
// `Memoria<T>` = `{ valor, caida, haceMs }` — NO el valor pelado. Para leer
// el valor: `const { valor } = await obtener()`. Los `as` entre tipos que no
// se solapan hacen fallar `next build` (TS2352): no los uses; el genérico ya
// tipa lo que devuelva tu cálculo.
// ═══════════════════════════════════════════════════════════════════

import { idPeticion } from "@/lib/sistema/peticion";

/** Cinco minutos: lo que tarda en cambiar el mundo y lo que aguanta el borde. */
export const VIDA_MS = 5 * 60 * 1000;

export type Memoria<T> = {
  valor: T;
  caida: boolean;
  haceMs: number;
};

/**
 * Envuelve un cálculo caro o frágil en memoria corta por isolate.
 * - Éxito: sirve el valor hasta cumplir `vidaMs`.
 * - Fallo con valor previo: sirve el previo con `caida: true` (para AVISAR).
 * - Fallo sin valor previo: propaga el error (que la ruta lo diga a su manera).
 */
export function memoriaCorta<T>(calcular: () => Promise<T>, vidaMs: number = VIDA_MS) {
  let actual: { at: number; valor: T } | null = null;
  // v476.35 · LA PROMESA NO CRUZA DE PETICIÓN. Antes esto guardaba la promesa en
  // vuelo y la servía a la siguiente petición: en workerd eso es ilegal —una
  // promesa creada por una petición no puede resolverse en otra— y su rechazo
  // («created by a request that has since ended») se convertía en un 503 para el
  // visitante. Medido: 20 de 250 consultas bajo carga mixta, y 30 % de fallos en
  // /api/nucleo/acontecimientos y /api/verify.
  // Ahora la promesa en vuelo se comparte SOLO dentro de la misma petición; dos
  // peticiones simultáneas hacen el cálculo cada una (el valor queda cacheado
  // para las siguientes, que es lo que de verdad ahorra).
  let enVuelo: { p: Promise<T>; pid: number } | null = null;

  return async function obtener(): Promise<Memoria<T>> {
    const ahora = Date.now();
    if (actual && ahora - actual.at < vidaMs) {
      return { valor: actual.valor, caida: false, haceMs: ahora - actual.at };
    }
    const pid = idPeticion();
    if (!enVuelo || enVuelo.pid !== pid) {
      const p = calcular().then(
        (valor) => {
          actual = { at: Date.now(), valor };
          if (enVuelo?.p === p) enVuelo = null;
          return valor;
        },
        (e) => {
          if (enVuelo?.p === p) enVuelo = null;
          throw e;
        },
      );
      enVuelo = { p, pid };
    }
    try {
      const valor = await enVuelo.p;
      return { valor, caida: false, haceMs: 0 };
    } catch (e) {
      if (actual) {
        // la fuente cayó: se sirve lo último y se DECLARA
        return { valor: actual.valor, caida: true, haceMs: Date.now() - actual.at };
      }
      throw e;
    }
  };
}

/** Memoria corta con claves: cada combinación (clave) tiene su ventana. */
export function memoriaCortaConClaves(vidaMs: number = VIDA_MS) {
  const cache = new Map<string, { at: number; valor: unknown; enVuelo: { p: Promise<unknown>; pid: number } | null }>();
  return async function obtener<T>(clave: string, calcular: () => Promise<T>): Promise<T> {
    let e = cache.get(clave);
    if (!e) {
      e = { at: 0, valor: undefined, enVuelo: null };
      cache.set(clave, e);
    }
    const celda = e;
    // v476.35 · misma ley que arriba: la promesa en vuelo no cruza de petición.
    const pid = idPeticion();
    if (celda.enVuelo && celda.enVuelo.pid === pid) return celda.enVuelo.p as Promise<T>;
    if (celda.at && Date.now() - celda.at < vidaMs) return celda.valor as T;
    const vuelo = calcular().then(
      (v) => {
        celda.at = Date.now();
        celda.valor = v;
        if (celda.enVuelo?.p === vuelo) celda.enVuelo = null;
        return v;
      },
      (err) => {
        if (celda.enVuelo?.p === vuelo) celda.enVuelo = null;
        throw err;
      },
    );
    celda.enVuelo = { p: vuelo, pid };
    return vuelo;
  };
}
