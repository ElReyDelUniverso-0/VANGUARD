// v475.0 · /navegador — la casa de la navegación
// Pestañas, historial, guardados, colecciones y sesiones. Todo en el
// navegador de la persona: aquí no hay cuentas ni servidor recordando nada.
import type { Metadata } from "next";
import { NavegadorCliente } from "@/components/navegador/navegador-cliente";

export const metadata: Metadata = {
  title: "El navegador — pestañas, historial y guardados | VANGUARD",
  description:
    "Tu navegador dentro de Vanguard: pestañas, atrás y adelante, historial de lo que abriste, páginas guardadas por colecciones y sesiones que puedes restaurar. Todo vive en tu equipo.",
  alternates: { canonical: "/navegador" },
};

export default function NavegadorPage() {
  return (
    <main>
      <NavegadorCliente />
    </main>
  );
}
