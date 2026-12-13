// v475.0 · /navegador — la casa de la navegación
// Pestañas, historial, guardados, colecciones y sesiones. Todo en el
// navegador de la persona: aquí no hay cuentas ni servidor recordando nada.
import type { Metadata } from "next";
import { NavegadorCliente } from "@/components/navegador/navegador-cliente";
// v476.0 EL TELAR DE LAS LENGUAS — la misma palabra en los ocho diccionarios
// reales de la casa, tejida delante de quien mira.
import { CineTelar } from "@/components/experiencia/cine/telar";
import { lenguasDeLaCasa } from "@/lib/experiencia/cine";

export const metadata: Metadata = {
  title: "El navegador — pestañas, historial y guardados | VANGUARD",
  description:
    "Tu navegador dentro de Vanguard: pestañas, atrás y adelante, historial de lo que abriste, páginas guardadas por colecciones y sesiones que puedes restaurar. Todo vive en tu equipo.",
  alternates: { canonical: "/navegador" },
};

export default function NavegadorPage() {
  return (
    <main>
      <div className="mx-auto max-w-5xl px-4 pt-6">
        <CineTelar lenguas={lenguasDeLaCasa()} />
      </div>
      <NavegadorCliente />
    </main>
  );
}
