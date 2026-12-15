// ══════════════════════════════════════════════════════════════════════
// v476.15 · LA SALA DE ESPÍA, HORNEADA — leer un JSON cuesta ~0 ms de CPU
//
// Medido: `GET /espia` devolvía **503 · error 1102** de forma estable. La
// página hacía, en cada petición, tres lecturas RSS y tres consultas Prisma
// sobre 2.012 cables. El plan del Worker es Free (10 ms de CPU): no cabe, y
// `revalidate = false` no la salva porque el motor la renderiza al vuelo.
//
// Ahora `tools/espia/hornear.mjs` cocina esto en CI, con las MISMAS funciones
// de `src/lib/espia.ts`, y aquí solo se LEE. Cero red, cero BD, cero 1102.
//
// Lo que se gana en CPU se paga en frescura, y se dice: `generado` viaja en el
// dato y la sala lo enseña. Ninguna cifra se inventa: si una fuente no
// respondió, su estado es «SIN SEÑAL» en el JSON y así se pinta.
// ══════════════════════════════════════════════════════════════════════
import bruto from "./horneada.json";
import type { EscuchaFuente, MovimientoGobierno, TensionTeatro } from "@/lib/espia";

export type HorneadaEspia = {
  generado: number;
  escuchas: EscuchaFuente[];
  movimientos: MovimientoGobierno[];
  tension: TensionTeatro[];
  forma: Record<string, number[]>;
};

export const HORNEADA_ESPIA = bruto as unknown as HorneadaEspia;

/** Cuándo se coció esta hornada, en ISO (para decirlo en la sala). */
export function generadoIso(): string {
  return new Date(HORNEADA_ESPIA.generado || 0).toISOString();
}

/** Horas desde la horneada: sirve para avisar de un radar viejo. */
export function horasDeLaHornada(ahora = Date.now()): number {
  const g = HORNEADA_ESPIA.generado || 0;
  if (!g) return Infinity;
  return Math.max(0, Math.round((ahora - g) / 3600_000));
}
