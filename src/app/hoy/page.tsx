import type { Metadata } from "next";
import { headers } from "next/headers";
import { hoyEnSantoDomingo, type Edicion } from "@/lib/hoy/edicion";
import { HORNEADO, diasHorneados, edicionHorneada, edicionMasNueva } from "@/lib/hoy/horneada";
import { VistaEdicion } from "./edicion-vista";

// v476.3 · HOY EN VANGUARD — la edición del día (T2 del Dueño).
//
// Una URL estable por fecha: `/hoy` siempre es hoy (en la zona del Dueño) y
// `/hoy/AAAA-MM-DD` es ese día, para siempre. La edición se compone del
// archivo vivo de la casa (los medios en español que ya alimentan la portada):
// aquí no se escribe ni una línea de noticia propia.
//
// v476.9: la edición NO se calcula aquí. El plan del Worker es Free (10 ms de
// CPU) y leer los diez RSS por petición daba 503 · error 1102 en producción.
// Se cocina en CI (`tools/hoy/hornear.mjs`) y esta página solo lee el JSON: es
// tan barata que no necesita `dynamic` ni `revalidate`. La frescura se declara
// con la hora de horneado, no se supone.

export const metadata: Metadata = {
  title: "HOY EN VANGUARD — la edición del día, con sus fuentes",
  description:
    "La edición diaria de VANGUARD: qué pasó, por qué importa y cuántos medios lo sostienen. Cada asunto con su fuente, los que solo publica un medio marcados como no confirmados, y un archivo por fecha que no se reescribe.",
  alternates: { canonical: "/hoy" },
  openGraph: {
    title: "HOY EN VANGUARD — la edición del día",
    description: "Qué pasó, por qué importa y cuántos medios lo sostienen. Con sus fuentes.",
    type: "article",
  },
};

export default async function HoyPage() {
  const hoy = hoyEnSantoDomingo();
  // Si hoy no está horneado se sirve la más nueva, con su fecha a la vista: la
  // página nunca finge que la de ayer es la de hoy.
  const edicion: Edicion = edicionHorneada(hoy) ?? edicionMasNueva() ?? {
    fecha: hoy, cables: 0, piezas: [], vacia: true, fuenteCaida: true, generada: HORNEADO.generado ?? 0,
  };
  const cabeceras = await headers();
  return (
    <VistaEdicion
      edicion={edicion}
      dias={diasHorneados()}
      desfasada={edicion.fecha < hoy}
      aceptaLenguas={cabeceras.get("accept-language")}
    />
  );
}
