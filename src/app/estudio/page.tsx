import type { Metadata } from "next";
import { EntradaEstudio } from "@/components/estudio/entrada";

// v474.0 EL ESTUDIO — la puerta del Creator Studio.
// El estudio trabaja con el navegador del creador: se construye una vez y no
// se calcula nada privado en el servidor.
export const revalidate = false;

export const metadata: Metadata = {
  title: "El Estudio — crea tu mundo en Vanguard",
  description:
    "Creator Studio de Vanguard: elige una plantilla, cambia el terreno, coloca objetos, escribe la lógica con bloques, pruébalo y publícalo. Sin programar para empezar; sin límites para seguir.",
  alternates: { canonical: "/estudio" },
};

export default function EstudioPage() {
  return (
    <main className="vg-est">
      <EntradaEstudio />
    </main>
  );
}
