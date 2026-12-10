// ═══════════════════════════════════════════════════════════════════
// v459.8 · LA CRÍTICA — EL DESTRUCTOR Y EL CONSTRUCTOR.
//
// Mandato del Dueño: algo crítico, honesto, que destruya y construya
// de verdad. Dos herramientas calculadas en el navegador y un
// método que se dice tal cual:
//
//   ① DESTRUCTOR — verificador de afirmaciones: desmenuza una frase
//      con método (falencias, absolutismos, carga emocional, lo que
//      le falta) y dice qué se cae y qué se puede reconstruir.
//   ② CONSTRUCTOR — argumientero: arma el esquema de un argumento
//      (premisas → conclusión) y declara, con honestidad, qué le
//      falta para ser de verdad.
//
// HONESTIDAD DEL SISTEMA: no hay web ni base. No decide la verdad del
// mundo: decide si la estructura se sostiene y qué le falta para
// ser verificable. Lo que no se puede saber, se declara.
//
// La página se construye una vez (revalidate = false). El módulo está
// registrado en el menú, en el atlas, en el Núcleo y como familia del
// ecosistema.
// ═══════════════════════════════════════════════════════════════════

import type { Metadata } from "next";
import Link from "next/link";
import CriticaCliente from "@/components/critica/critica-cliente";
import {
  FALENCIAS,
  PASOS_METODO,
  PREGUNTAS_CRITICO,
} from "@/lib/critica/critica-lib";

export const revalidate = false;

export const metadata: Metadata = {
  title: "La crítica · destruye lo falso y construye lo verdadero en Vanguard",
  description:
    "El módulo crítico y honesto de Vanguard: el destructor de afirmaciones (falencias, absolutismos, carga emocional, lo que le falta) y el constructor de argumentos (premisas → conclusión). Método puro, calculado en el navegador, con sus límites declarados.",
  alternates: { canonical: "/critica" },
};

const card: React.CSSProperties = {
  background: "rgba(17,12,40,0.72)",
  border: "1px solid rgba(167,139,250,0.25)",
  borderRadius: 12,
  padding: 16,
};
const label: React.CSSProperties = {
  fontSize: 11,
  letterSpacing: "0.12em",
  textTransform: "uppercase",
  fontWeight: 700,
  color: "#fbbf24",
};

export default function PaginaCritica() {
  return (
    <div style={{ minHeight: "100vh", background: "radial-gradient(circle at 50% 0%, #2a1a1f 0%, #0b0a1f 55%, #050510 100%)", color: "#e5e7eb", fontFamily: "'Segoe UI', system-ui, sans-serif" }}>
      <header style={{ maxWidth: 1180, margin: "0 auto", padding: "28px clamp(14px, 4vw, 40px) 8px", textAlign: "center" }}>
        <p style={{ color: "#a5b4fc", fontSize: 12, letterSpacing: "0.3em", textTransform: "uppercase", margin: 0 }}>
          VANGUARD · LA CRÍTICA
        </p>
        <h1 style={{ color: "#fff", fontSize: "clamp(26px, 4vw, 42px)", margin: "8px 0 6px" }}>
          Destruye lo falso, <em style={{ color: "#c4b5fd", fontStyle: "normal" }}>construye lo verdadero</em>
        </h1>
        <p style={{ color: "#a5b4fc", maxWidth: 780, margin: "0 auto", fontSize: 14 }}>
          El destructor y el constructor, con método y sin cortina: toma una afirmación y la desmenuza — falencias,
          absolutismos, carga emocional, lo que le falta — y luego construye la versión que podría sostenerse. Y cuando
          se trata de un argumento, arma el esquema y te dice, con honestidad, qué le falta.
        </p>
        <div style={{ marginTop: 14, display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap" }}>
          <span style={{ background: "rgba(124,58,237,0.18)", border: "1px solid rgba(167,139,250,0.5)", borderRadius: 999, padding: "6px 14px", fontSize: 12, color: "#ddd6fe" }}>
            2 herramientas · cero red · límites declarados
          </span>
          <a href="/mapa" style={{ background: "rgba(124,58,237,0.18)", border: "1px solid rgba(167,139,250,0.5)", borderRadius: 999, padding: "6px 14px", fontSize: 12, color: "#ddd6fe", textDecoration: "none" }}>
            ↑ Mapa de la casa
          </a>
        </div>
      </header>

      <div style={{ maxWidth: 1180, margin: "0 auto", padding: "0 clamp(14px, 4vw, 40px)" }}>
        <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap", fontSize: 12, color: "#818cf8", marginBottom: 10 }}>
          <Link href="/mapa" style={{ color: "#7dd3fc", textDecoration: "none" }}>🧭 Mapa de la casa</Link>
          <span>·</span>
          <span>Casa · <b style={{ color: "#c4b5fd" }}>LA CRÍTICA</b></span>
        </div>
      </div>

      {/* ── LAS DOS HERRAMIENTAS ─────────────────────────────────── */}
      <section style={{ maxWidth: 1180, margin: "10px auto 0", padding: "0 clamp(14px, 4vw, 40px)" }}>
        <h2 style={{ color: "#fff", margin: "0 0 6px", fontSize: 22 }}>El destructor y el constructor</h2>
        <p style={{ color: "#a5b4fc", fontSize: 13, margin: "0 0 14px" }}>
          Ambos calculan en tu navegador: nada de red, nada de modelo. El veredicto no decide la verdad del mundo —
          decide, con método, si la estructura se sostiene.
        </p>
        <CriticaCliente />
      </section>

      {/* ── EL MÉTODO ──────────────────────────────────────────── */}
      <section style={{ maxWidth: 1180, margin: "40px auto 0", padding: "0 clamp(14px, 4vw, 40px)" }}>
        <h2 style={{ color: "#fff", margin: "0 0 6px", fontSize: 22 }}>El método: desmenuzar, dudar, contrastar, reconstruir</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 12 }}>
          {PASOS_METODO.map((p, i) => (
            <div key={p.paso} style={card}>
              <div style={{ ...label, color: "#fbbf24" }}>Paso {i + 1} · {p.paso}</div>
              <p style={{ color: "#c4b5fd", fontSize: 12, margin: "6px 0 0" }}>{p.queHace}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── FALENCIAS ──────────────────────────────────────────── */}
      <section style={{ maxWidth: 1180, margin: "40px auto 0", padding: "0 clamp(14px, 4vw, 40px)" }}>
        <h2 style={{ color: "#fff", margin: "0 0 6px", fontSize: 22 }}>Las falencias que el destructor busca</h2>
        <p style={{ color: "#a5b4fc", fontSize: 13, margin: "0 0 14px" }}>
          Lo que no es prueba, sino recurso. Cada una con su definición y su ejemplo propio.
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 12 }}>
          {FALENCIAS.map((f) => (
            <div key={f.nombre} style={{ ...card, borderColor: "rgba(239,68,68,0.3)" }}>
              <div style={{ ...label, color: "#fca5a5" }}>{f.nombre}</div>
              <p style={{ color: "#e5e7eb", fontSize: 13, margin: "6px 0 8px" }}>{f.queEs}</p>
              <p style={{ color: "#94a3b8", fontSize: 11, margin: 0 }}>Ejemplo: {f.ejemplo}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── PREGUNTAS ──────────────────────────────────────────── */}
      <section style={{ maxWidth: 1180, margin: "40px auto 0", padding: "0 clamp(14px, 4vw, 40px)" }}>
        <h2 style={{ color: "#fff", margin: "0 0 6px", fontSize: 22 }}>Las preguntas que todo crítico hace</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: 12 }}>
          {PREGUNTAS_CRITICO.map((q, i) => (
            <div key={i} style={card}>
              <div style={{ ...label, color: "#38bdf8" }}>Pregunta {i + 1}</div>
              <p style={{ color: "#c4b5fd", fontSize: 13, margin: "6px 0 0" }}>{q}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── HONESTIDAD ─────────────────────────────────────────── */}
      <section style={{ maxWidth: 1180, margin: "40px auto 0", padding: "0 clamp(14px, 4vw, 40px)" }}>
        <h2 style={{ color: "#fff", margin: "0 0 6px", fontSize: 22 }}>La honestidad del sistema</h2>
        <div style={{ ...card, borderColor: "rgba(245,158,11,0.4)" }}>
          <p style={{ color: "#c4b5fd", fontSize: 13, margin: "0 0 8px", lineHeight: 1.6 }}>
            Este módulo no tiene web ni base de datos: no puede comprobar si un hecho es verdadero en el mundo, y
            <b style={{ color: "#fcd34d" }}> nunca finge que puede</b>. Lo que hace es aplicar método: detectar los
            recursos retóricos, pedir lo verificable (número, fecha, porcentaje, fuente), armar el esquema de un
            argumento y declarar qué le falta. La verdad del hecho, siempre, la gana la evidencia fuera de aquí —
            y el módulo lo dice en cada resultado.
          </p>
        </div>
      </section>

      <footer style={{ maxWidth: 1180, margin: "44px auto 60px", padding: "0 clamp(14px, 4vw, 40px)", color: "#6366f1", fontSize: 11, textAlign: "center" }}>
        <p>
          El módulo La crítica vive en el menú de la casa, en el atlas de portadas, en el Núcleo y como familia del{" "}
          <Link href="/ecosistema" style={{ color: "#818cf8" }}>ecosistema 3D</Link> — sacable a tu mesa personal.
        </p>
        <p>
          Destruir y construir son dos herramientas de método. La última palabra sobre la verdad no vive aquí: vive
          en la evidencia, y este módulo se niega a reemplazarla.
        </p>
      </footer>
    </div>
  );
}
