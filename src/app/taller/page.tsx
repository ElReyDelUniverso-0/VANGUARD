import type { Metadata } from "next";
import { EntradaTaller } from "@/components/taller/entrada";
// Se construye una vez: ningún dato privado se calcula durante el render del servidor.
export const revalidate = false;
export const metadata: Metadata = {
  title: "El Taller — crea dentro de Vanguard",
  description: "Un espacio de creación con proyectos, piezas combinables y exportación real de portadas, personajes vectoriales, experiencias HTML, calculadoras, juegos de preguntas y secuencias WebM.",
  alternates: { canonical: "/taller" },
};
export default function TallerPage() { return <EntradaTaller />; }
