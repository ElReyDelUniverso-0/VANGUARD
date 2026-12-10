"use client";

// ═══════════════════════════════════════════════════════════════════
// v459.7 · FINANZAS — las cinco herramientas del módulo, calculadas
// en el navegador. Cero red, cero base: todo puro, con la convención
// de cada cálculo dicha en el resultado.
// ═══════════════════════════════════════════════════════════════════

import { useState } from "react";
import {
  CANT_HERRAMIENTAS,
  ETIQUETAS_UNIDAS,
  cambioPartes,
  convertirPartes,
  interesCompuestoPartes,
  porcentajePartes,
  vueltoPartes,
} from "@/lib/finanzas/finanzas-lib";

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

export default function FinanzasCliente() {
  // 1. Vuelto
  const [pagado, setPagado] = useState("");
  const [entregado, setEntregado] = useState("");
  const [vuel, setVuel] = useState<ReturnType<typeof vueltoPartes> | null>(null);
  const calcVuelto = () => {
    setVuel(vueltoPartes(Number(pagado) || 0, Number(entregado) || 0));
  };

  // 2. Porcentaje
  const [valor, setValor] = useState("");
  const [pct, setPct] = useState("");
  const [porc, setPorc] = useState<ReturnType<typeof porcentajePartes> | null>(null);
  const calcPorc = () => {
    setPorc(porcentajePartes(Number(valor) || 0, Number(pct) || 0));
  };

  // 3. Aumento / descuento
  const [camValor, setCamValor] = useState("");
  const [camPct, setCamPct] = useState("");
  const [cambio, setCambio] = useState<ReturnType<typeof cambioPartes> | null>(null);
  const calcCambio = () => {
    setCambio(cambioPartes(Number(camValor) || 0, Number(camPct) || 0));
  };

  // 4. Interés compuesto
  const [cap, setCap] = useState("");
  const [tasaC, setTasaC] = useState("");
  const [anosC, setAnosC] = useState("");
  const [comp, setComp] = useState<ReturnType<typeof interesCompuestoPartes> | null>(null);
  const calcComp = () => {
    setComp(interesCompuestoPartes(Number(cap) || 0, Number(tasaC) || 0, Number(anosC) || 0));
  };

  // 5. Conversor
  const [categoria, setCategoria] = useState<"longitud" | "peso">("longitud");
  const [cantConv, setCantConv] = useState("");
  const [desde, setDesde] = useState("m");
  const [hasta, setHasta] = useState("km");
  const [conv, setConv] = useState<ReturnType<typeof convertirPartes> | null>(null);
  const calcConv = () => {
    setConv(convertirPartes(Number(cantConv) || 0, categoria, desde, hasta));
  };

  return (
    <>
      <p style={{ color: "#a5b4fc", fontSize: 13, margin: "0 0 14px" }}>
        {CANT_HERRAMIENTAS} herramientas, calculadas en tu navegador: nada de red, nada de base.
        Los resultados son orientativos y no sustituyen a una entidad.
      </p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: 14 }}>

        {/* 1. Vuelto */}
        <div style={cardStyle}>
          <div style={labelStyle}>Vuelto</div>
          <p style={{ color: "#a5b4fc", fontSize: 12, margin: "6px 0 10px" }}>
            Cuánto te devuelven (o cuánto te falta) al pagar.
          </p>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <input type="number" style={{ ...inputStyle, width: 120 }} value={pagado} onChange={(e) => setPagado(e.target.value)} placeholder="Cuesta" />
            <input type="number" style={{ ...inputStyle, width: 120 }} value={entregado} onChange={(e) => setEntregado(e.target.value)} placeholder="Entregas" />
            <button style={btnStyle} onClick={calcVuelto}>Calcular</button>
          </div>
          {vuel ? (
            <div style={resStyle}>
              {vuel.falta !== null
                ? `Falta: ${vuel.falta.toFixed(2)}`
                : `Vuelto: ${vuel.vuelto.toFixed(2)}`}
              <div style={{ fontSize: 11, fontWeight: 400, color: "#a5b4fc", marginTop: 4 }}>{vuel.nota}</div>
            </div>
          ) : null}
        </div>

        {/* 2. Porcentaje */}
        <div style={cardStyle}>
          <div style={labelStyle}>Porcentaje</div>
          <p style={{ color: "#a5b4fc", fontSize: 12, margin: "6px 0 10px" }}>
            Cuánto es un porcentaje de un valor.
          </p>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <input type="number" style={{ ...inputStyle, width: 120 }} value={valor} onChange={(e) => setValor(e.target.value)} placeholder="Valor" />
            <input type="number" style={{ ...inputStyle, width: 100 }} value={pct} onChange={(e) => setPct(e.target.value)} placeholder="%" />
            <button style={btnStyle} onClick={calcPorc}>Calcular</button>
          </div>
          {porc ? (
            <div style={resStyle}>
              {porc.parte.toFixed(2)}
              <div style={{ fontSize: 11, fontWeight: 400, color: "#a5b4fc", marginTop: 4 }}>{porc.nota}</div>
            </div>
          ) : null}
        </div>

        {/* 3. Aumento / descuento */}
        <div style={cardStyle}>
          <div style={labelStyle}>Aumento / descuento</div>
          <p style={{ color: "#a5b4fc", fontSize: 12, margin: "6px 0 10px" }}>
            El nuevo precio si sube o si baja ese porcentaje.
          </p>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <input type="number" style={{ ...inputStyle, width: 120 }} value={camValor} onChange={(e) => setCamValor(e.target.value)} placeholder="Valor" />
            <input type="number" style={{ ...inputStyle, width: 100 }} value={camPct} onChange={(e) => setCamPct(e.target.value)} placeholder="%" />
            <button style={btnStyle} onClick={calcCambio}>Calcular</button>
          </div>
          {cambio ? (
            <div style={resStyle}>
              +{cambio.aumento.toFixed(2)} · −{cambio.descuento.toFixed(2)}
              <div style={{ fontSize: 11, fontWeight: 400, color: "#a5b4fc", marginTop: 4 }}>{cambio.nota}</div>
            </div>
          ) : null}
        </div>

        {/* 4. Interés compuesto */}
        <div style={cardStyle}>
          <div style={labelStyle}>Interés compuesto</div>
          <p style={{ color: "#a5b4fc", fontSize: 12, margin: "6px 0 10px" }}>
            C · (1 + r)^t: cuánto da un capital a una tasa anual y un plazo.
          </p>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <input type="number" style={{ ...inputStyle, width: 110 }} value={cap} onChange={(e) => setCap(e.target.value)} placeholder="Capital" />
            <input type="number" style={{ ...inputStyle, width: 90 }} value={tasaC} onChange={(e) => setTasaC(e.target.value)} placeholder="Tasa %" />
            <input type="number" style={{ ...inputStyle, width: 90 }} value={anosC} onChange={(e) => setAnosC(e.target.value)} placeholder="Años" />
            <button style={btnStyle} onClick={calcComp}>Calcular</button>
          </div>
          {comp ? (
            <div style={resStyle}>
              Interés: {comp.interes.toFixed(2)} · total: {comp.total.toFixed(2)}
              <div style={{ fontSize: 11, fontWeight: 400, color: "#a5b4fc", marginTop: 4 }}>{comp.nota}</div>
            </div>
          ) : null}
        </div>

        {/* 5. Conversor de unidades */}
        <div style={cardStyle}>
          <div style={labelStyle}>Conversor de unidades</div>
          <p style={{ color: "#a5b4fc", fontSize: 12, margin: "6px 0 10px" }}>
            Entre las unidades métricas y las imperiales, de a ciencia exacta.
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <select style={{ ...inputStyle, width: "100%" }} value={categoria} onChange={(e) => setCategoria(e.target.value as "longitud" | "peso")}>
              <option value="longitud">Longitud</option>
              <option value="peso">Peso</option>
            </select>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              <select style={{ ...inputStyle, width: 110 }} value={desde} onChange={(e) => setDesde(e.target.value)}>
                {ETIQUETAS_UNIDAS[categoria].map((u) => (
                  <option key={u} value={u}>{u}</option>
                ))}
              </select>
              <input type="number" style={{ ...inputStyle, width: 110 }} value={cantConv} onChange={(e) => setCantConv(e.target.value)} placeholder="Cantidad" />
              <select style={{ ...inputStyle, width: 110 }} value={hasta} onChange={(e) => setHasta(e.target.value)}>
                {ETIQUETAS_UNIDAS[categoria].map((u) => (
                  <option key={u} value={u}>{u}</option>
                ))}
              </select>
              <button style={btnStyle} onClick={calcConv}>Convertir</button>
            </div>
          </div>
          {conv ? (
            <div style={resStyle}>
              {conv.nota}
            </div>
          ) : null}
        </div>

      </div>
    </>
  );
}
