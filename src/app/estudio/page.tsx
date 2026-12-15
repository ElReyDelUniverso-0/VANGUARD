import type { Metadata } from "next";
import { EntradaEstudio } from "@/components/estudio/entrada";

// v474.0 EL ESTUDIO — la puerta del Creator Studio.
// El estudio trabaja con el navegador del creador: se construye una vez y no
// se calcula nada privado en el servidor.
export const revalidate = false;

export const metadata: Metadata = {
  title: "Vanguard Studio — mundos, juegos, diseño y mapas",
  description:
    "Crea mundos y juegos con vista 2D/3D, lógica visual y versiones. Diseño, medios y cartografía en un mismo Studio, con respaldo portable de tus proyectos.",
  alternates: { canonical: "/estudio" },
};

export default function EstudioPage() {
  return (
    <main className="vg-est">
      <EntradaEstudio />
    </main>
  );
}
