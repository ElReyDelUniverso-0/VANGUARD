// ═══════════════════════════════════════════════════════════════════
// v459.7 · FINANZAS — herramientas de todo el día, calculadas en el
// navegador (cero red, cero base). Todas declaran su convención:
// los resultados son orientativos y NO son asesoría financiera.
// ═══════════════════════════════════════════════════════════════════

/** Las cinco herramientas del módulo (para el censo y el contador). */
export const CANT_HERRAMIENTAS = 5;

/* ── 1. Vuelto ────────────────────────────────────────────────── */

/**
 * Vuelto: cuánto te devuelven (o cuánto te falta) al pagar.
 * `entregado` es lo que das; `pagado` es lo que cuesta.
 */
export function vueltoPartes(
  pagado: number,
  entregado: number
): { vuelto: number; falta: number | null; nota: string } | null {
  if (!pagado || pagado <= 0) return null;
  if (!entregado || entregado < 0) return null;
  const diferencia = entregado - pagado;
  return {
    vuelto: diferencia,
    falta: diferencia < 0 ? Math.abs(diferencia) : null,
    nota:
      "Cálculo de vuelto puro: lo que das menos lo que cuesta. Si el resultado es negativo, es lo que falta para cubrir el pago.",
  };
}

/* ── 2. Porcentaje ───────────────────────────────────────────── */

/** Cuánto es un porcentaje de un valor. */
export function porcentajePartes(
  valor: number,
  porcentaje: number
): { parte: number; nota: string } | null {
  if (!valor || valor <= 0) return null;
  if (!porcentaje) return null;
  return {
    parte: (valor * porcentaje) / 100,
    nota: "Cálculo puro: parte = valor × porcentaje / 100.",
  };
}

/* ── 3. Aumento y descuento ─────────────────────────────────── */

/** El nuevo precio tras un aumento o un descuento del mismo porcentaje. */
export function cambioPartes(
  valor: number,
  porcentaje: number
): { aumento: number; descuento: number; nota: string } | null {
  if (!valor || valor <= 0) return null;
  if (!porcentaje || porcentaje < 0) return null;
  const k = porcentaje / 100;
  return {
    aumento: valor * (1 + k),
    descuento: valor * (1 - k),
    nota: "Cálculo puro: nuevo precio = valor × (1 ± porcentaje/100), según suba o baje.",
  };
}

/* ── 4. Interés compuesto ────────────────────────────────────── */

/**
 * Interés compuesto: C · (1 + r)^t, con t en años.
 * Orientativo: las entidades compueban a su manera (días, meses,
 * regímenes distintos). No es asesoría financiera.
 */
export function interesCompuestoPartes(
  capital: number,
  tasaAnual: number,
  anos: number
): { interes: number; total: number; nota: string } | null {
  if (!capital || capital <= 0) return null;
  if (!tasaAnual || tasaAnual < 0) return null;
  if (!anos || anos <= 0) return null;
  const r = tasaAnual / 100;
  const total = capital * Math.pow(1 + r, anos);
  return {
    interes: total - capital,
    total,
    nota:
      "Interés compuesto orientativo: C · (1 + r)^t, con t en años. Los bancos y las entidades compueban de otra manera: consulta a la institución.",
  };
}

/* ── 5. Conversor de unidades ───────────────────────────────── */

/** Unidades con su factor hacia la unidad base (metro, gramo). */
export const UNIDAS: {
  longitud: Record<string, number>;
  peso: Record<string, number>;
} = {
  longitud: {
    mm: 0.001,
    cm: 0.01,
    m: 1,
    km: 1000,
    in: 0.0254,
    ft: 0.3048,
    mi: 1609.344,
  },
  peso: {
    g: 1,
    kg: 1000,
    t: 1000000,
    oz: 28.349523125,
    lb: 453.59237,
  },
};

export const ETIQUETAS_UNIDAS: { longitud: string[]; peso: string[] } = {
  longitud: ["mm", "cm", "m", "km", "in", "ft", "mi"],
  peso: ["g", "kg", "t", "oz", "lb"],
};

/** Convierte una cantidad entre dos unidades de la misma categoría. */
export function convertirPartes(
  cantidad: number,
  categoria: "longitud" | "peso",
  desde: string,
  hasta: string
): { valor: number; nota: string } | null {
  if (!cantidad) return null;
  const tabla = UNIDAS[categoria];
  if (!tabla[desde] || !tabla[hasta]) return null;
  const base = cantidad * tabla[desde];
  return {
    valor: base / tabla[hasta],
    nota: `Conversión pura por factores: ${cantidad} ${desde} = ${(base / tabla[hasta]).toFixed(4)} ${hasta}.`,
  };
}
