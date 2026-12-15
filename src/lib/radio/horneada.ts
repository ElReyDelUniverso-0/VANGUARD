// v476.19 · LA RADIO HORNEADA — el programa del día, leído y no cocinado.
//
// El porqué está medido en `tools/radio/hornear.ts`: `/api/radio/programa`
// devolvía 200/503/503/200/503 en producción (503 · `error code: 1102`, CPU), y
// en local construir el guion costaba ~305 ms de CPU más ~165 ms de cifras
// sobre 10 RSS. Con 10 ms de presupuesto no cabe.
//
// Aquí solo se LEE lo que el horno de CI dejó en `programa-horneado.json`.
// Ni una consulta, ni una lectura de red, ni una línea de guion nueva: las
// funciones que lo escriben son las mismas de `src/lib/radio/*`.
//
// Lo que se pide y no está horneado (otro estilo, otra duración) se sirve con
// lo horneado y se declara: `servido.horneado = false`. La casa no inventa.
import HORNEADO from "./programa-horneado.json";

export type ProgramaHorneado = typeof HORNEADO;

export const PROGRAMA_HORNEADO = HORNEADO;

/** ms desde epoch en que se coció la hornada que se está sirviendo. */
export function generadoMs(): number {
  return Number((HORNEADO as { generado?: number }).generado ?? 0);
}

/** ISO de la hornada — la emisora puede decir de cuándo es lo que suena. */
export function generadoIso(): string {
  const ms = generadoMs();
  return ms > 0 ? new Date(ms).toISOString() : "";
}

/** Un programa horneado, o `null` si esa combinación no se coció. */
export function programaHorneado(idioma: string, min: number): unknown | null {
  const porIdioma = (HORNEADO as { programas?: Record<string, Record<string, unknown>> }).programas;
  const tabla = porIdioma?.[idioma];
  if (!tabla) return null;
  return tabla[String(min)] ?? null;
}

/** Las duraciones y los idiomas que SÍ están horneados (para declararlo). */
export function horneados(): { minutos: readonly number[]; idiomas: readonly string[] } {
  return {
    minutos: (HORNEADO as { minutos?: readonly number[] }).minutos ?? [],
    idiomas: (HORNEADO as { idiomas?: readonly string[] }).idiomas ?? [],
  };
}
