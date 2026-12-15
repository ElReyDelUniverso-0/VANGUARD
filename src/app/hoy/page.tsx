import type { Metadata } from "next";
import { headers } from "next/headers";
import { edicionDelDia, hoyEnSantoDomingo } from "@/lib/hoy/edicion";
import type { Nota } from "@/lib/portada/notas";
import { archivoDeLaEdicion } from "@/lib/hoy/cache";
import { VistaEdicion } from "./edicion-vista";

// v476.3 · HOY EN VANGUARD — la edición del día (T2 del Dueño).
//
// Una URL estable por fecha: `/hoy` siempre es hoy (en la zona del Dueño) y
// `/hoy/AAAA-MM-DD` es ese día, para siempre. La edición se compone del
// archivo vivo de la casa (los medios en español que ya alimentan la portada):
// aquí no se escribe ni una línea de noticia propia.
//
// force-dynamic, no revalidate: la casa ya aprendió que las páginas que
// dependen de datos vivos no se cachean por tiempo (v474).
export const dynamic = "force-dynamic";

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
  const fecha = hoyEnSantoDomingo();
  // v476.7: el archivo se calcula una vez cada 5 minutos, no en cada visita
  // (la lectura de 10 RSS por visita cruzaba el límite de CPU de Workers: 1102).
  const { notas, caida } = await archivoDeLaEdicion();
  const edicion = edicionDelDia(notas, fecha, Date.now(), 8, caida);
  const cabeceras = await headers();
  return (
    <VistaEdicion edicion={edicion} notas={notas} aceptaLenguas={cabeceras.get("accept-language")} />
  );
}
