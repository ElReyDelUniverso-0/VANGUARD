import type { Metadata } from "next";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { edicionDelDia, fechaValida, hoyEnSantoDomingo } from "@/lib/hoy/edicion";
import type { Nota } from "@/lib/portada/notas";
import { archivoDeLaEdicion } from "@/lib/hoy/cache";
import { VistaEdicion } from "../edicion-vista";

// v476.3 · La edición de un día concreto — URL estable, para siempre.
// `/hoy/2026-12-11` es un documento: no cambia cuando avanza el calendario.
// Una fecha imposible o futura no existe (404 honesto, no una página vacía
// disfrazada de edición).

export const dynamic = "force-dynamic";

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

  // v476.7: misma memoria corta que /hoy — la fecha no cambia el coste.
  const { notas, caida } = await archivoDeLaEdicion();
  const edicion = edicionDelDia(notas, fecha, Date.now(), 8, caida);
  const cabeceras = await headers();
  return (
    <VistaEdicion edicion={edicion} notas={notas} aceptaLenguas={cabeceras.get("accept-language")} />
  );
}
