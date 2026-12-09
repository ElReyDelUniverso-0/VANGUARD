// ═══════════════════════════════════════════════════════════════════
// v459.2 · GOBIERNO · HERRAMIENTAS — la página completa de las
// herramientas que se calculan en el navegador (cero red).
// ═══════════════════════════════════════════════════════════════════

import type { Metadata } from "next";
import Link from "next/link";
import HerramientasGobierno from "@/components/gobierno/herramientas-gobierno-cliente";

export const revalidate = false;

export const metadata: Metadata = {
  title: "Herramientas de gobierno · Vanguard",
  description:
    "Herramientas de gobierno que se calculan en el navegador: plazos y fechas, edad, salario por horas y validación de formato de cédula y RNC.",
  alternates: { canonical: "/gobierno/herramientas" },
};

export default function PaginaHerramientasGobierno() {
  return (
    <div style={{ minHeight: "100vh", background: "radial-gradient(circle at 50% 0%, #1e1b4b 0%, #0b0a1f 55%, #050510 100%)", color: "#e5e7eb", fontFamily: "'Segoe UI', system-ui, sans-serif" }}>
      <header style={{ maxWidth: 1180, margin: "0 auto", padding: "28px clamp(14px, 4vw, 40px) 8px", textAlign: "center" }}>
        <p style={{ color: "#a5b4fc", fontSize: 12, letterSpacing: "0.3em", textTransform: "uppercase", margin: 0 }}>
          VANGUARD · GOBIERNO · HERRAMIENTAS
        </p>
        <h1 style={{ color: "#fff", fontSize: "clamp(26px, 4vw, 42px)", margin: "8px 0 6px" }}>
          Herramientas que <em style={{ color: "#c4b5fd", fontStyle: "normal" }}>se calculan aquí</em>
        </h1>
        <p style={{ color: "#a5b4fc", maxWidth: 720, margin: "0 auto", fontSize: 14 }}>
          Plazos y fechas, edad, salario por horas y validación de formato de cédula y RNC. Todo en tu navegador, sin
          red y sin dependencias: la convención o el límite de cada resultado se dice en la propia herramienta.
        </p>
        <p style={{ marginTop: 14 }}>
          <Link href="/gobierno" style={{ color: "#7dd3fc", fontSize: 13, textDecoration: "none" }}>
            ← volver a Gobierno
          </Link>
        </p>
      </header>

      <section style={{ maxWidth: 1180, margin: "24px auto 60px", padding: "0 clamp(14px, 4vw, 40px)" }}>
        <HerramientasGobierno />
      </section>
    </div>
  );
}
