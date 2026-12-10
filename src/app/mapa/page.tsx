// ═══════════════════════════════════════════════════════════════════
// v459.7 · EL MAPA DE LA CASA — la respuesta a la confusión: un solo
// lugar donde está TODO, agrupado por tema, con la puerta real de
// cada módulo. Todo derivado del censo de módulos (modulos.ts):
// nada escrito a mano que pueda quedarse viejo.
// ═══════════════════════════════════════════════════════════════════

import type { Metadata } from "next";
import Link from "next/link";
import { MODULOS_PUBLICOS, entradaDe } from "@/components/portada/modulos";

export const revalidate = false;

export const metadata: Metadata = {
  title: "Mapa de la casa · dónde está todo en Vanguard",
  description:
    "El mapa de Vanguard: todos los módulos de la casa agrupados por tema, con su descripción y su puerta real. Para no perderse: gobierno, finanzas, morbo, el mundo, los aliens y la casa, una tarjeta por módulo.",
  alternates: { canonical: "/mapa" },
};

/** Los módulos por tema — el índice que no deja nadie perdido. */
const GRUPOS: { titulo: string; descripcion: string; ids: string[] }[] = [
  {
    titulo: "Herramientas e información de todo el día",
    descripcion: "Las cuentas y los trámites que todos hacemos: vuelto, porcentajes, salarios, plazos, formatos.",
    ids: ["gobierno", "finanzas"],
  },
  {
    titulo: "Historias, verdad y lo macabro",
    descripcion: "Lo que pasa ahora y lo que fascina: la redacción, el mundo en guerra y las curiosidades de los muertos.",
    ids: ["redaccion", "morbo"],
  },
  {
    titulo: "El universo y el planeta",
    descripcion: "El planeta entero y el universo alienígena: mapas, países, potencias y mundos generados.",
    ids: ["mundo", "aliens"],
  },
  {
    titulo: "La casa, el saber y tu mesa",
    descripcion: "El expediente, el censo de la casa, la enciclopedia y las diez familias del ecosistema.",
    ids: ["casa", "saber"],
  },
  {
    titulo: "Método y verdad",
    descripcion: "La crítica honesta: destruye lo falso y construye argumentos, con método y límites declarados.",
    ids: ["critica"],
  },
];

const card: React.CSSProperties = {
  background: "rgba(17,12,40,0.72)",
  border: "1px solid rgba(167,139,250,0.25)",
  borderRadius: 12,
  padding: 16,
  display: "flex",
  flexDirection: "column",
  gap: 8,
};

export default function PaginaMapa() {
  return (
    <div style={{ minHeight: "100vh", background: "radial-gradient(circle at 50% 0%, #1e1b4b 0%, #0b0a1f 55%, #050510 100%)", color: "#e5e7eb", fontFamily: "'Segoe UI', system-ui, sans-serif" }}>
      <header style={{ maxWidth: 1180, margin: "0 auto", padding: "28px clamp(14px, 4vw, 40px) 8px", textAlign: "center" }}>
        <p style={{ color: "#a5b4fc", fontSize: 12, letterSpacing: "0.3em", textTransform: "uppercase", margin: 0 }}>
          VANGUARD · EL MAPA DE LA CASA
        </p>
        <h1 style={{ color: "#fff", fontSize: "clamp(26px, 4vw, 42px)", margin: "8px 0 6px" }}>
          Dónde está <em style={{ color: "#c4b5fd", fontStyle: "normal" }}>todo</em>
        </h1>
        <p style={{ color: "#a5b4fc", maxWidth: 780, margin: "0 auto", fontSize: 14 }}>
          Todas las salas de Vanguard, agrupadas por tema, con su descripción y su puerta real. Cada tarjeta
          enlaza a la sala de verdad: si no sabes por dónde empezar, empieza aquí — y de aquí sale la puerta
          a cada módulo.
        </p>
        <div style={{ marginTop: 14, display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap" }}>
          <span style={{ background: "rgba(124,58,237,0.18)", border: "1px solid rgba(167,139,250,0.5)", borderRadius: 999, padding: "6px 14px", fontSize: 12, color: "#ddd6fe" }}>
            {MODULOS_PUBLICOS.length} módulos en el mapa
          </span>
        </div>
      </header>

      {GRUPOS.map((grupo) => {
        const modulos = MODULOS_PUBLICOS.filter((m) => grupo.ids.includes(m.id));
        return (
          <section key={grupo.titulo} style={{ maxWidth: 1180, margin: "34px auto 0", padding: "0 clamp(14px, 4vw, 40px)" }}>
            <h2 style={{ color: "#fff", margin: "0 0 6px", fontSize: 20 }}>{grupo.titulo}</h2>
            <p style={{ color: "#a5b4fc", fontSize: 13, margin: "0 0 14px" }}>{grupo.descripcion}</p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: 12 }}>
              {modulos.map((m) => (
                <div key={m.id} style={card}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 8, flexWrap: "wrap" }}>
                    <b style={{ color: "#fff", fontSize: 15 }}>{m.nombre}</b>
                    <span style={{ color: "#818cf8", fontSize: 11 }}>{m.pestanas.length} salas</span>
                  </div>
                  <p style={{ color: "#c4b5fd", fontSize: 12, margin: "0" }}>{m.lema}</p>
                  <p style={{ color: "#94a3b8", fontSize: 11, margin: "2px 0 0", lineHeight: 1.5 }}>{m.gancho}</p>
                  <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 6 }}>
                    <Link href={entradaDe(m)} style={{ background: "rgba(124,58,237,0.85)", border: "1px solid rgba(167,139,250,0.5)", borderRadius: 8, padding: "6px 12px", fontSize: 12, color: "#fff", textDecoration: "none" }}>
                      Entrar
                    </Link>
                    <Link href={`/modulo/${m.id}`} style={{ background: "rgba(30,41,59,0.6)", border: "1px solid rgba(148,163,184,0.35)", borderRadius: 8, padding: "6px 12px", fontSize: 12, color: "#cbd5e1", textDecoration: "none" }}>
                      Portada del módulo
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </section>
        );
      })}

      <footer style={{ maxWidth: 1180, margin: "44px auto 60px", padding: "0 clamp(14px, 4vw, 40px)", color: "#6366f1", fontSize: 11, textAlign: "center" }}>
        <p>
          El mapa se alimenta del censo de módulos de la casa: si un módulo existe, aparece aquí; si no existe,
          no hay ficha que lo finja. <Link href="/" style={{ color: "#818cf8" }}>Volver a la portada</Link>.
        </p>
      </footer>
    </div>
  );
}
