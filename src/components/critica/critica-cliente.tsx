"use client";

// ═══════════════════════════════════════════════════════════════════
// v459.8 · LA CRÍTICA — el destructor y el constructor, en el
// navegador. Dos herramientas: verificar una afirmación (destruye
// lo que no se sostiene) y armar un argumento (construye el esquema
// y dice, con honestidad, qué le falta).
// ═══════════════════════════════════════════════════════════════════

import { useState } from "react";
import {
  construirArgumento,
  verificarAfirmacion,
} from "@/lib/critica/critica-lib";

const cardStyle: React.CSSProperties = {
  background: "rgba(17,12,40,0.72)",
  border: "1px solid rgba(167,139,250,0.25)",
  borderRadius: 12,
  padding: 16,
};
const labelStyle: React.CSSProperties = {
  fontSize: 11,
  letterSpacing: "0.12em",
  textTransform: "uppercase",
  fontWeight: 700,
  color: "#fbbf24",
};
const inputStyle: React.CSSProperties = {
  background: "rgba(2,6,23,0.7)",
  border: "1px solid rgba(148,163,184,0.35)",
  borderRadius: 8,
  color: "#f8fafc",
  padding: "8px 10px",
  fontSize: 13,
  fontFamily: "inherit",
};
const btnStyle: React.CSSProperties = {
  background: "rgba(124,58,237,0.85)",
  border: "1px solid rgba(167,139,250,0.5)",
  borderRadius: 8,
  color: "#fff",
  padding: "8px 14px",
  fontSize: 13,
  cursor: "pointer",
  fontFamily: "inherit",
};
const resStyle: React.CSSProperties = {
  marginTop: 10,
  background: "rgba(30,41,59,0.65)",
  border: "1px solid rgba(148,163,184,0.3)",
  borderRadius: 8,
  padding: "10px 12px",
  color: "#e2e8f0",
  fontSize: 13,
};
const errStyle: React.CSSProperties = {
  marginTop: 10,
  color: "#fca5a5",
  fontSize: 12,
};

/** Chip del veredicto: el color depende del nivel. */
function chipNivel(nivel: string) {
  const map: Record<string, { bg: string; bd: string; fg: string }> = {
    "construible": { bg: "rgba(34,197,94,0.15)", bd: "rgba(34,197,94,0.45)", fg: "#86efac" },
    "destructible": { bg: "rgba(239,68,68,0.15)", bd: "rgba(239,68,68,0.45)", fg: "#fca5a5" },
    "no-verificable": { bg: "rgba(245,158,11,0.15)", bd: "rgba(245,158,11,0.45)", fg: "#fcd34d" },
  };
  const c = map[nivel] ?? map["no-verificable"];
  return (
    <span
      style={{
        display: "inline-block",
        background: c.bg,
        border: `1px solid ${c.bd}`,
        borderRadius: 999,
        padding: "4px 12px",
        fontSize: 12,
        fontWeight: 700,
        color: c.fg,
        letterSpacing: "0.06em",
        textTransform: "uppercase",
      }}
    >
      {nivel === "construible" ? "Construible" : nivel === "destructible" ? "Destructible" : "No se puede verificar"}
    </span>
  );
}

export default function CriticaCliente() {
  // ── Destructor: verificador de afirmaciones ──────────────────
  const [afirmacion, setAfirmacion] = useState("");
  const [ver, setVer] = useState<ReturnType<typeof verificarAfirmacion> | null>(null);
  const calcVer = () => {
    setVer(verificarAfirmacion(afirmacion));
  };

  // ── Constructor: argumientero ───────────────────────────────
  const [pre1, setPre1] = useState("");
  const [pre2, setPre2] = useState("");
  const [conc, setConc] = useState("");
  const [arg, setArg] = useState<ReturnType<typeof construirArgumento> | null>(null);
  const calcArg = () => {
    setArg(construirArgumento([pre1, pre2].map((x) => x.trim()).filter(Boolean), conc));
  };

  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(360px, 1fr))", gap: 16 }}>

      {/* ① DESTRUCTOR — verificador de afirmaciones */}
      <div style={cardStyle}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
          <div style={labelStyle}>① Destructor</div>
          {ver ? chipNivel(ver.nivel) : null}
        </div>
        <p style={{ color: "#a5b4fc", fontSize: 12, margin: "6px 0 10px" }}>
          Escribe la afirmación que quieres destruir o construir. El método la desmenuza: falencias, absolutismos, carga emocional,
          lo que le falta para sostenerse.
        </p>
        <textarea
          style={{ ...inputStyle, width: "100%", minHeight: 88, resize: "vertical", fontFamily: "inherit" }}
          value={afirmacion}
          onChange={(e) => setAfirmacion(e.target.value)}
          placeholder="Ej.: Todo el mundo siempre dice que nunca funciona y es una catástrofe, o lo crees o acabas."
        />
        <div style={{ marginTop: 10 }}>
          <button style={btnStyle} onClick={calcVer}>Destruir y construir</button>
        </div>
        {ver ? (
          <div style={resStyle}>
            <div style={{ fontSize: 12, marginBottom: 6 }}>
              {ver.palabras} palabras · falencias: {ver.falencias.length} · emocional: {ver.emocionales} · absolutismos: {ver.absolutismos} · verificable: {(ver.marcas.numeros || ver.marcas.porcentaje || ver.marcas.fechas || ver.marcas.fuente) ? "sí" : "no"}
            </div>
            <b style={{ color: "#fca5a5", fontSize: 12 }}>Destruye:</b>
            <ul style={{ margin: "4px 0 8px 18px", padding: 0, fontSize: 12, lineHeight: 1.5 }}>
              {ver.destruccion.map((d, i) => (
                <li key={i} style={{ marginBottom: 4 }}>{d}</li>
              ))}
            </ul>
            <b style={{ color: "#86efac", fontSize: 12 }}>Construye:</b>
            <ul style={{ margin: "4px 0 8px 18px", padding: 0, fontSize: 12, lineHeight: 1.5 }}>
              {ver.construccion.map((d, i) => (
                <li key={i} style={{ marginBottom: 4 }}>{d}</li>
              ))}
            </ul>
            <div style={{ fontSize: 11, fontWeight: 400, color: "#a5b4fc", marginTop: 4 }}>{ver.nota}</div>
          </div>
        ) : null}
      </div>

      {/* ② CONSTRUCTOR — argumientero */}
      <div style={cardStyle}>
        <div style={labelStyle}>② Constructor</div>
        <p style={{ color: "#a5b4fc", fontSize: 12, margin: "6px 0 10px" }}>
          Armado del argumento: premises que prueban, conclusión que se deriva. La herramienta arma el tráfico del razonamiento
          y dice, con honestidad, qué le falta.
        </p>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <input type="text" style={{ ...inputStyle, width: "100%" }} value={pre1} onChange={(e) => setPre1(e.target.value)} placeholder="Premisa 1 (hecho, con su cifra)" />
          <input type="text" style={{ ...inputStyle, width: "100%" }} value={pre2} onChange={(e) => setPre2(e.target.value)} placeholder="Premisa 2 (hecho distinto que aporte evidencia)" />
          <input type="text" style={{ ...inputStyle, width: "100%" }} value={conc} onChange={(e) => setConc(e.target.value)} placeholder="Conclusión (juicio derivado de las premises)" />
          <div>
            <button style={btnStyle} onClick={calcArg}>Construir el argumento</button>
          </div>
        </div>
        {arg ? (
          <div style={resStyle}>
            <pre style={{ margin: 0, whiteSpace: "pre-wrap", fontFamily: "'Courier New', monospace", fontSize: 12, color: "#e2e8f0" }}>{arg.esquema}</pre>
            <b style={{ color: "#fcd34d", fontSize: 12 }}>Lo que le falta:</b>
            <ul style={{ margin: "4px 0 8px 18px", padding: 0, fontSize: 12, lineHeight: 1.5 }}>
              {arg.falta.map((d, i) => (
                <li key={i} style={{ marginBottom: 4 }}>{d}</li>
              ))}
            </ul>
            <div style={{ fontSize: 11, fontWeight: 400, color: "#a5b4fc", marginTop: 4 }}>{arg.nota}</div>
          </div>
        ) : null}
      </div>

    </div>
  );
}
