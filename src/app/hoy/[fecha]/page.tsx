import type { Metadata } from "next";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { fechaValida, hoyEnSantoDomingo, type Edicion } from "@/lib/hoy/edicion";
import { HORNEADO, diasHorneados, edicionHorneada } from "@/lib/hoy/horneada";
import { VistaEdicion } from "../edicion-vista";

// v476.3 · La edición de un día concreto — URL estable, para siempre.
// `/hoy/2026-12-11` es un documento: no cambia cuando avanza el calendario.
// Una fecha imposible o futura no existe (404 honesto, no una página vacía
// disfrazada de edición).

// v476.9: la fecha no cambia el coste porque aquí no se lee nada: la edición ya
// está horneada en el JSON (10 ms de CPU no dan para leer diez RSS).

type Props = { params: Promise<{ fecha: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { fecha } = await params;
  if (!fechaValida(fecha)) return { title: "Edición no encontrada · VANGUARD", robots: { index: false } };
  return {
    title: `HOY EN VANGUARD — edición del ${fecha}`,
    description: `La edición de VANGUARD del ${fecha}: los asuntos del día, con sus fuentes y el número de medios que los sostienen.`,
    alternates: { canonical: `/hoy/${fecha}` },
    openGraph: { type: "article", title: `HOY EN VANGUARD — ${fecha}` },
  };
}

export default async function EdicionDelDia({ params }: Props) {
  const { fecha } = await params;
  if (!fechaValida(fecha)) notFound();
  // El futuro no tiene edición: no se inventa un hueco con la fecha de mañana.
  if (fecha > hoyEnSantoDomingo()) notFound();

  const horneada = edicionHorneada(fecha);
  // Fuera del horno no hay edición y no se inventa: se dice.
  const edicion: Edicion = horneada ?? {
    fecha, cables: 0, piezas: [], vacia: true, fuenteCaida: false, generada: HORNEADO.generado ?? 0,
  };
  const cabeceras = await headers();
  return (
    <VistaEdicion
      edicion={edicion}
      dias={diasHorneados()}
      noHorneada={!horneada}
      aceptaLenguas={cabeceras.get("accept-language")}
    />
  );
}
