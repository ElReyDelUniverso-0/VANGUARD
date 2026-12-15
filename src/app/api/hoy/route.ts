import { NextResponse } from "next/server";
import { edicionDelDia, hoyEnSantoDomingo } from "@/lib/hoy/edicion";
import type { Nota } from "@/lib/portada/notas";
import { archivoDeLaEdicion } from "@/lib/hoy/cache";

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

export const dynamic = "force-dynamic";

export async function GET() {
  const fecha = hoyEnSantoDomingo();
  // v476.7: la misma memoria corta que la página (una lectura cada 5 minutos).
  const { notas, caida } = await archivoDeLaEdicion();
  const edicion = edicionDelDia(notas, fecha, Date.now(), 8, caida);

  const cuerpo = {
    fecha: edicion.fecha,
    cables: edicion.cables,
    asuntos: edicion.piezas.length,
    vacia: edicion.vacia,
    fuenteCaida: edicion.fuenteCaida,
    piezas: edicion.piezas.slice(0, 3).map((p) => ({
      id: p.id,
      titulo: p.titulo,
      fuente: p.fuente,
      fuentes: p.fuentes.length,
      confianza: p.confianza,
    })),
  };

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
