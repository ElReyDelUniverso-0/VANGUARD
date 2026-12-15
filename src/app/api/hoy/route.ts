import { NextResponse } from "next/server";
import { cargaDeHoy } from "@/lib/hoy/horneada";

// El dato se publica con el build. `desfasada` describe `fechaEvaluada`,
// no la hora de la petición. Para saber si caducó después de medianoche,
// compara `fecha` con el día de Santo Domingo de la consulta.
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
