"use client";

// ═══════════════════════════════════════════════════════════════════
// v459.2 · GOBIERNO — herramientas que se calculan en el navegador.
//
// Cinco herramientas útiles y honestas, cero red: plazos y fechas, edad,
// salario por horas y validación de FORMATO de cédula/RNC. Cada una dice
// su convención o su límite (la validación de formato no sustituye a la
// institución; el salario es orientativo, no asesoría legal).
// ═══════════════════════════════════════════════════════════════════

import { useState } from "react";
import {
  diasEntre,
  edadPartes,
  fechaMasDias,
  salarioPartes,
  validarCedula,
  validarRnc,
} from "@/lib/gobierno/gobierno-lib";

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
  background: "rgba(0,0,0,0.4)",
  border: "1px solid rgba(167,139,250,0.3)",
  borderRadius: 8,
  padding: "9px 12px",
  color: "#fff",
  fontFamily: "inherit",
  fontSize: 13,
  minWidth: 130,
};
const btnStyle: React.CSSProperties = {
  border: "none",
  borderRadius: 8,
  padding: "9px 14px",
  cursor: "pointer",
  fontSize: 13,
  fontWeight: 600,
  fontFamily: "inherit",
  background: "linear-gradient(135deg,#7c3aed,#4f46e5)",
  color: "#fff",
};
const okStyle: React.CSSProperties = {
  marginTop: 10,
  padding: "10px 12px",
  borderRadius: 8,
  background: "rgba(34,211,238,0.12)",
  border: "1px solid rgba(34,211,238,0.4)",
  color: "#a5f3fc",
  fontSize: 13,
};
const errStyle: React.CSSProperties = {
  marginTop: 10,
  padding: "10px 12px",
  borderRadius: 8,
  background: "rgba(239,68,68,0.12)",
  border: "1px solid rgba(239,68,68,0.4)",
  color: "#fecaca",
  fontSize: 13,
};
const resStyle: React.CSSProperties = {
  marginTop: 10,
  padding: "10px 12px",
  borderRadius: 8,
  background: "rgba(124,58,237,0.14)",
  border: "1px solid rgba(167,139,250,0.4)",
  color: "#ddd6fe",
  fontSize: 14,
  fontWeight: 600,
};

export default function HerramientasGobierno() {
  // ── 1. Plazos y fechas ──────────────────────────────────────────
  const [fechaA, setFechaA] = useState("");
  const [fechaB, setFechaB] = useState("");
  const [dias, setDias] = useState(15);
  const [plazo, setPlazo] = useState<{ fecha: string; dias: number } | null>(null);
  const [rango, setRango] = useState<number | null>(null);
  const [rangoErr, setRangoErr] = useState("");

  const calcularPlazo = () => {
    const f = fechaMasDias(fechaA, dias);
    if (f) setPlazo({ fecha: f, dias });
  };
  const calcularRango = () => {
    const d = diasEntre(fechaA, fechaB);
    if (d === null) setRangoErr("Fechas inválidas (usa el formato del calendario).");
    else {
      setRango(d);
      setRangoErr("");
    }
  };

  // ── 2. Edad ────────────────────────────────────────────────────
  const [nacimiento, setNacimiento] = useState("");
  const [edad, setEdad] = useState<ReturnType<typeof edadPartes> | null>(null);
  const [edadErr, setEdadErr] = useState("");
  const calcularEdad = () => {
    const e = edadPartes(nacimiento);
    if (!e) setEdadErr("Fecha inválida o en el futuro.");
    else {
      setEdad(e);
      setEdadErr("");
    }
  };

  // ── 3. Salario por horas ───────────────────────────────────────
  const [sueldo, setSueldo] = useState("");
  const [diasMes, setDiasMes] = useState(30);
  const [horasDia, setHorasDia] = useState(8);
  const [salario, setSalario] = useState<ReturnType<typeof salarioPartes> | null>(null);
  const calcularSalario = () => {
    const s = salarioPartes(Number(sueldo) || 0, Number(diasMes) || 0, Number(horasDia) || 0);
    setSalario(s);
  };

  // ── 4. Formatos ────────────────────────────────────────────────
  const [cedula, setCedula] = useState("");
  const [rnc, setRnc] = useState("");
  const [ced, setCed] = useState<ReturnType<typeof validarCedula> | null>(null);
  const [rncRes, setRncRes] = useState<ReturnType<typeof validarRnc> | null>(null);

  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: 14 }}>
      {/* 1. Plazos y fechas */}
      <div style={cardStyle}>
        <div style={labelStyle}>Plazos y fechas</div>
        <p style={{ color: "#a5b4fc", fontSize: 12, margin: "6px 0 10px" }}>
          Cuántos días hay entre dos fechas, y la fecha que cae N días después de una.
        </p>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <label style={{ color: "#c4b5fd", fontSize: 12 }}>
            Fecha inicio
            <input type="date" style={{ ...inputStyle, width: "100%", marginTop: 4 }} value={fechaA} onChange={(e) => setFechaA(e.target.value)} />
          </label>
          <label style={{ color: "#c4b5fd", fontSize: 12 }}>
            Fecha final
            <input type="date" style={{ ...inputStyle, width: "100%", marginTop: 4 }} value={fechaB} onChange={(e) => setFechaB(e.target.value)} />
          </label>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <button style={btnStyle} onClick={calcularRango}>Días entre</button>
            <input
              type="number"
              style={{ ...inputStyle, width: 80 }}
              value={dias}
              onChange={(e) => setDias(Number(e.target.value) || 0)}
            />
            <button style={btnStyle} onClick={calcularPlazo}>+ N días</button>
          </div>
        </div>
        {rango !== null ? (
          <div style={resStyle}>{rango} días entre las dos fechas.</div>
        ) : null}
        {rangoErr ? <div style={errStyle}>{rangoErr}</div> : null}
        {plazo ? (
          <div style={resStyle}>
            {plazo.fecha}: cae {plazo.dias} días después de la fecha de inicio.
            <div style={{ fontSize: 11, fontWeight: 400, color: "#a5b4fc", marginTop: 4 }}>
              Nota: los plazos legales de información pública corren en DÍAS HÁBILES (15, prórroga +10):
              este cálculo es de días calendario, para consulta.
            </div>
          </div>
        ) : null}
      </div>

      {/* 2. Edad */}
      <div style={cardStyle}>
        <div style={labelStyle}>Edad</div>
        <p style={{ color: "#a5b4fc", fontSize: 12, margin: "6px 0 10px" }}>
          Edad en años, meses y días desde una fecha de nacimiento.
        </p>
        <label style={{ color: "#c4b5fd", fontSize: 12 }}>
          Fecha de nacimiento
          <input type="date" style={{ ...inputStyle, width: "100%", marginTop: 4 }} value={nacimiento} onChange={(e) => setNacimiento(e.target.value)} />
        </label>
        <div style={{ marginTop: 10 }}>
          <button style={btnStyle} onClick={calcularEdad}>Calcular</button>
        </div>
        {edad ? (
          <div style={resStyle}>
            {edad.anos} años, {edad.meses} meses, {edad.dias} días
            <div style={{ fontSize: 11, fontWeight: 400, color: "#a5b4fc", marginTop: 4 }}>
              ({edad.totalDias} días en total)
            </div>
          </div>
        ) : null}
        {edadErr ? <div style={errStyle}>{edadErr}</div> : null}
      </div>

      {/* 3. Salario por horas */}
      <div style={cardStyle}>
        <div style={labelStyle}>Salario por horas</div>
        <p style={{ color: "#a5b4fc", fontSize: 12, margin: "6px 0 10px" }}>
          Conversión orientativa del sueldo mensual a horas (convención declarada).
        </p>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <label style={{ color: "#c4b5fd", fontSize: 12 }}>
            Sueldo mensual
            <input type="number" style={{ ...inputStyle, width: "100%", marginTop: 4 }} value={sueldo} onChange={(e) => setSueldo(e.target.value)} placeholder="Ej. 25000" />
          </label>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <label style={{ color: "#c4b5fd", fontSize: 12, display: "flex", alignItems: "center", gap: 6 }}>
               Días/mes
              <input type="number" style={{ ...inputStyle, width: 80 }} value={diasMes} onChange={(e) => setDiasMes(Number(e.target.value) || 0)} />
            </label>
            <label style={{ color: "#c4b5fd", fontSize: 12, display: "flex", alignItems: "center", gap: 6 }}>
               Horas/día
              <input type="number" style={{ ...inputStyle, width: 80 }} value={horasDia} onChange={(e) => setHorasDia(Number(e.target.value) || 0)} />
            </label>
          </div>
          <div>
            <button style={btnStyle} onClick={calcularSalario}>Calcular</button>
          </div>
        </div>
        {salario ? (
          <div style={resStyle}>
            Hora normal: {salario.normal.toFixed(2)} · hora extra (1.35×): {salario.extra.toFixed(2)} · dominical (1.75×): {salario.dominical.toFixed(2)}
            <div style={{ fontSize: 11, fontWeight: 400, color: "#a5b4fc", marginTop: 4 }}>{salario.nota}</div>
          </div>
        ) : null}
      </div>

      {/* 4. Formatos */}
      <div style={cardStyle}>
        <div style={labelStyle}>Formato de cédula y RNC</div>
        <p style={{ color: "#a5b4fc", fontSize: 12, margin: "6px 0 10px" }}>
          Verificación de FORMATO. La validación definitiva la hace la institución.
        </p>
        <label style={{ color: "#c4b5fd", fontSize: 12, display: "block" }}>
          Cédula (XXX-XXXXXXX-X)
          <input style={{ ...inputStyle, width: "100%", marginTop: 4 }} value={cedula} onChange={(e) => setCedula(e.target.value)} placeholder="001-0000001-1" />
        </label>
        <div style={{ marginTop: 8 }}>
          <button style={btnStyle} onClick={() => setCed(validarCedula(cedula))}>Verificar cédula</button>
        </div>
        {ced ? (ced.ok ? <div style={okStyle}>{ced.msg}</div> : <div style={errStyle}>{ced.msg}</div>) : null}
        <label style={{ color: "#c4b5fd", fontSize: 12, display: "block", marginTop: 12 }}>
          RNC (XXX-XXXX-XX)
          <input style={{ ...inputStyle, width: "100%", marginTop: 4 }} value={rnc} onChange={(e) => setRnc(e.target.value)} placeholder="131005523" />
        </label>
        <div style={{ marginTop: 8 }}>
          <button style={btnStyle} onClick={() => setRncRes(validarRnc(rnc))}>Verificar RNC</button>
        </div>
        {rncRes ? (rncRes.ok ? <div style={okStyle}>{rncRes.msg}</div> : <div style={errStyle}>{rncRes.msg}</div>) : null}
      </div>
    </div>
  );
}
