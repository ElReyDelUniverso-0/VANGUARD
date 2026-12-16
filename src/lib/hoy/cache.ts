// ══════════════════════════════════════════════════════════════════════
// v476.7 · LA EDICIÓN SE CALCULA UNA VEZ, NO UNA VEZ POR VISITA
//
// Medido en producción: `/hoy/2026-12-14` respondió **503 · error 1102**
// (límite de CPU de Cloudflare Workers) mientras `/hoy/2026-12-13` respondía
// 200. El código era el mismo: lo caro no era la fecha, era que CADA visita
// volvía a leer y parsear los 10 canales RSS de la casa para reconstruir el
// archivo del día. En un Worker eso son milisegundos de CPU por visita y, con
// suerte variable, se cruza el límite.
//
// La solución honesta: memoria corta por isolate. La edición se calcula una
// vez cada 5 minutos y se comparte; si dos peticiones llegan a la vez, solo
// una va a la red (promesa en vuelo). Nunca se sirve algo de hace más de 5
// minutos, y si la fuente cae se recuerda el fallo para poder DECIRLO.
// ══════════════════════════════════════════════════════════════════════
import { obtenerNotas, type Nota } from "@/lib/portada/notas";

export type Archivo = { at: number; notas: Nota[]; caida: boolean };

/** Cinco minutos: lo que tarda en cambiar el día y lo que aguanta el borde. */
export const VIDA_MS = 5 * 60 * 1000;

import { idPeticion } from "@/lib/sistema/peticion";

let actual: Archivo | null = null;
// v476.35 · la promesa en vuelo NO cruza de petición (workerd: una promesa
// creada por una petición no puede resolverse en otra; su rechazo se convertía
// en «la base no respondió»). Se comparte solo dentro de la misma petición.
let enVuelo: { p: Promise<Archivo>; pid: number } | null = null;

/** Solo para las pruebas: deja el módulo como recién arrancado. */
export function olvidarArchivo() {
  actual = null;
  enVuelo = null;
}

function vigente(a: Archivo | null, ahora: number): a is Archivo {
  return !!a && ahora - a.at < VIDA_MS;
}

/**
 * El archivo del día, con memoria corta.
 * - Si hay copia de menos de 5 minutos, se devuelve al instante (0 CPU de red).
 * - Si no, se pide UNA vez, aunque lleguen diez peticiones a la vez.
 * - Si la red falla, se devuelve `caida: true` (y no se inventa un archivo).
 */
export async function archivoDeLaEdicion(ahora = Date.now()): Promise<Archivo> {
  if (vigente(actual, ahora)) return actual;
  const pid = idPeticion();
  if (enVuelo && enVuelo.pid === pid) return enVuelo.p;

  const vuelo = (async () => {
    try {
      const notas = await obtenerNotas();
      const nuevo: Archivo = { at: Date.now(), notas, caida: false };
      actual = nuevo;
      return nuevo;
    } catch {
      // Se recuerda el fallo con su hora: la página dirá «las fuentes no
      // respondieron», que no es lo mismo que «no pasó nada».
      const fallo: Archivo = { at: Date.now(), notas: actual?.notas ?? [], caida: true };
      actual = fallo;
      return fallo;
    } finally {
      if (enVuelo?.pid === pid) enVuelo = null;
    }
  })();

  enVuelo = { p: vuelo, pid };
  return vuelo;
}
