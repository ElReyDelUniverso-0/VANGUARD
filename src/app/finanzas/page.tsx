// ═══════════════════════════════════════════════════════════════════
// v459.7 · FINANZAS — el módulo de las cosas de todo el día que
// todos calculamos a mano: vuelto, porcentaje, aumento y descuento,
// interés compuesto y conversor de unidades. Todo en el navegador,
// cero red, y cada resultado dice su convención.
//
// La página se construye una vez (revalidate = false), nada de
// force-dynamic. El módulo está registrado en el menú, en el atlas,
// en el Núcleo y como familia del ecosistema.
// ═══════════════════════════════════════════════════════════════════

import type { Metadata } from "next";
import Link from "next/link";
import FinanzasCliente from "@/components/finanzas/finanzas-cliente";
import { CANT_HERRAMIENTAS } from "@/lib/finanzas/finanzas-lib";

export const revalidate = false;

export const metadata: Metadata = {
  title: "Finanzas · herramientas de todo el día en Vanguard",
  description:
    "El módulo de finanzas de Vanguard: vuelto, porcentaje, aumento y descuento, interés compuesto y conversor de unidades, calculados en el navegador. Cero red, orientativo y sin asesoría financiera.",
  alternates: { canonical: "/finanzas" },
};

export default function PaginaFinanzas() {
  return (
    <div style={{ minHeight: "100vh", background: "radial-gradient(circle at 50% 0%, #1e293b 0%, #0b0a1f 55%, #050510 100%)", color: "#e5e7eb", fontFamily: "'Segoe UI', system-ui, sans-serif" }}>
      <header style={{ maxWidth: 1180, margin: "0 auto", padding: "28px clamp(14px, 4vw, 40px) 8px", textAlign: "center" }}>
        <p style={{ color: "#a5b4fc", fontSize: 12, letterSpacing: "0.3em", textTransform: "uppercase", margin: 0 }}>
          VANGUARD · FINANZAS
        </p>
        <h1 style={{ color: "#fff", fontSize: "clamp(26px, 4vw, 42px)", margin: "8px 0 6px" }}>
          Las cuentas de <em style={{ color: "#c4b5fd", fontStyle: "normal" }}>todo el día</em>
        </h1>
        <p style={{ color: "#a5b4fc", maxWidth: 760, margin: "0 auto", fontSize: 14 }}>
          Vuelto al pagar, porcentajes, lo que sube y lo que baja, el interés compuesto y las unidades del mundo:
          las cuentas que todos hacemos a mano, calculadas aquí, en tu navegador. Cero red y cero base: cada
          resultado dice la convención de su cálculo.
        </p>
        <div style={{ marginTop: 14, display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap" }}>
          <span style={{ background: "rgba(124,58,237,0.18)", border: "1px solid rgba(167,139,250,0.5)", borderRadius: 999, padding: "6px 14px", fontSize: 12, color: "#ddd6fe" }}>
            {CANT_HERRAMIENTAS} herramientas en el navegador
          </span>
          <a href="/mapa" style={{ background: "rgba(124,58,237,0.18)", border: "1px solid rgba(167,139,250,0.5)", borderRadius: 999, padding: "6px 14px", fontSize: 12, color: "#ddd6fe", textDecoration: "none" }}>
            ↑ Mapa de la casa
          </a>
        </div>
      </header>

      <section style={{ maxWidth: 1180, margin: "24px auto 0", padding: "0 clamp(14px, 4vw, 40px)" }}>
        <FinanzasCliente />
      </section>

      <footer style={{ maxWidth: 1180, margin: "44px auto 60px", padding: "0 clamp(14px, 4vw, 40px)", color: "#6366f1", fontSize: 11, textAlign: "center" }}>
        <p>
          El módulo Finanzas vive en el menú de la casa, en el atlas de portadas, en el Núcleo y como familia del{" "}
          <Link href="/ecosistema" style={{ color: "#818cf8" }}>ecosistema 3D</Link> — sacable a tu mesa personal.
        </p>
        <p>
          Los resultados son orientativos y no sustituyen a una entidad financiera: cada herramienta dice su
          convención, y el interés compuesto compueba como se enseña en los libros, no como lo hacen los bancos.
        </p>
      </footer>
    </div>
  );
}
