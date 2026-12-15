import { NextResponse } from "next/server";
import { cargaDeHoy } from "@/lib/hoy/horneada";

// ══════════════════════════════════════════════════════════════════════
// v476.6 · /api/hoy — la edición del día en 3 titulares, para la entrada
//
// La portada es estática a propósito (D1: es la presentación; y velocidad:
// no puede costar CPU por visita). Así que la frescura NO entra por el HTML:
// entra por esta puerta pequeña, que la portada pide después de pintarse.
//
// Contrato del payload — deliberadamente corto (3 asuntos, sin párrafos):
//   { fecha, cables, asuntos, vacia, fuenteCaida, piezas: [{id,titulo,fuente,fuentes,confianza}] }
// Cache: 5 minutos en el borde, porque la edición es diaria y los cables
// cambian por minutos, no por segundos. Protege los 10 ms de CPU de Workers.
// ══════════════════════════════════════════════════════════════════════

export const dynamic = "force-static";

export async function GET() {
  // v476.9: la carga sale de la edición horneada (JSON ya en el bundle).
  // Esta ruta no lee ningún medio ni toca la BD: ~0 ms de CPU, sin 1102.
  const cuerpo = cargaDeHoy();

  // Un fallo de las fuentes viaja como 200 con `fuenteCaida: true` a propósito:
  // la portada necesita poder DECIRLO, y un 503 la dejaría muda. Es la única
  // excepción a la regla de la casa, y está declarada aquí: no hay dato que
  // pueda ser falso, solo un estado que se nombra.
  return NextResponse.json(cuerpo, {
    headers: {
      "cache-control": "public, s-maxage=300, stale-while-revalidate=600",
    },
  });
}
