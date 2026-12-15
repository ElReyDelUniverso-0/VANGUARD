// ═══════════════════════════════════════════════════════════════════
// v476.18 · LA MEMORIA CORTA, PARA TODA LA CASA
//
// El patrón de src/lib/hoy/cache.ts (v476.7) generalizado: una pieza que se
// calcula UNA vez cada ventana de vida y se comparte entre peticiones; si
// dos llegan a la vez, solo una va a la fuente (promesa en vuelo). Si la
// fuente cae, se recuerda lo último y se DECLARA (`caida: true`) — nunca se
// sirve algo de hace más de la ventana sin decirlo.
//
// NOTA DE TIPOS (v476.18): los valores viajan como `unknown` a propósito.
// Los tipos de Prisma son gigantes y recursivos; al pasarlos por un genérico
// el type-checker de Next se desbordaba la pila (SIGABRT en el build). Cada
// ruta hace su CAST a un tipo local pequeño al recibir el valor.
// ═══════════════════════════════════════════════════════════════════

/** Cinco minutos: lo que tarda en cambiar el mundo y lo que aguanta el borde. */
export const VIDA_MS = 5 * 60 * 1000;

export type Memoria = {
  valor: unknown;
  caida: boolean;
  haceMs: number;
};

/**
 * Envuelve un cálculo caro o frágil en memoria corta por isolate.
 * - Éxito: sirve el valor hasta cumplir `vidaMs`.
 * - Fallo con valor previo: sirve el previo con `caida: true` (para AVISAR).
 * - Fallo sin valor previo: propaga el error (que la ruta lo diga a su manera).
 */
export function memoriaCorta(calcular: () => Promise<unknown>, vidaMs: number = VIDA_MS) {
  let actual: { at: number; valor: unknown } | null = null;
  let enVuelo: Promise<unknown> | null = null;

  return async function obtener(): Promise<Memoria> {
    const ahora = Date.now();
    if (actual && ahora - actual.at < vidaMs) {
      return { valor: actual.valor, caida: false, haceMs: ahora - actual.at };
    }
    if (!enVuelo) {
      enVuelo = calcular().then(
        (valor) => {
          actual = { at: Date.now(), valor };
          enVuelo = null;
          return valor;
        },
        (e) => {
          enVuelo = null;
          throw e;
        },
      );
    }
    try {
      const valor = await enVuelo;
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
  const cache = new Map<string, { at: number; valor: unknown; enVuelo: Promise<unknown> | null }>();
  return async function obtener(clave: string, calcular: () => Promise<unknown>): Promise<unknown> {
    let e = cache.get(clave);
    if (!e) {
      e = { at: 0, valor: undefined, enVuelo: null };
      cache.set(clave, e);
    }
    const celda = e;
    if (celda.enVuelo) return celda.enVuelo;
    if (celda.at && Date.now() - celda.at < vidaMs) return celda.valor;
    const vuelo = calcular().then(
      (v) => {
        celda.at = Date.now();
        celda.valor = v;
        celda.enVuelo = null;
        return v;
      },
      (err) => {
        celda.enVuelo = null;
        throw err;
      },
    );
    celda.enVuelo = vuelo;
    return vuelo;
  };
}
