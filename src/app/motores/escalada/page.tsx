import type { Metadata } from "next";
import Link from "next/link";
import { SimuladorMotores } from "@/components/vanguard/motores/SimuladorMotores";
import { Cabecera, BarraMovil } from "@/components/portada/cabecera";
import { Pie } from "@/components/portada/pie";
// v476.13 · hojas de ruta: solo lo que esta página pinta.
import "@/app/operacion-rutas.css";
import "@/app/pantallas-rutas.css";
import "@/app/un-solo-mundo-rutas.css";
import "@/app/vida-rutas.css";

export const metadata: Metadata = {
  title: "Escala de Escalada Nuclear de Herman Kahn · Vanguard",
  description: "Modelo de 44 peldaños de escalada estratégica, umbrales de uso nuclear y niveles de alerta DEFCON.",
};

export default function PaginaEscalada() {
  return (
    <div className="min-h-screen bg-[#050508] text-zinc-100">
      <Cabecera ruta="/motores" />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-6 border-b border-purple-500/20 pb-4">
          <Link href="/motores" className="font-mono text-xs text-purple-400 hover:underline">
            ← Volver a Motores & Algoritmos
          </Link>
          <h1 className="mt-2 text-3xl font-black text-zinc-100">
            Escala de Escalada Nuclear de Herman Kahn
          </h1>
          <p className="mt-1 text-sm text-zinc-400">
            Marco doctrinal de teoría de juegos (On Escalation, 1965) que clasifica la progresión de una crisis desde desacuerdos retóricos hasta la destrucción mutua asegurada (MAD).
          </p>
        </div>

        <SimuladorMotores />
      </main>

      <Pie />
      <BarraMovil ruta="/motores" />
    </div>
  );
}
