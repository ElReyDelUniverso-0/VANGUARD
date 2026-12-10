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
  horasTrabajadas,
  interesSimple,
  ivaPartes,
  itbPartes,
  aguinaldoPartes,
  vacacionesPartes,
  salarioPartes,
  validarCedula,
  validarRnc,
  type IvaModo,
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

  // ── 5. ITBIS ──────────────────────────────────────────────────
  const [ivaImporte, setIvaImporte] = useState("");
  const [ivaTasa, setIvaTasa] = useState(18);
  const [ivaModo, setIvaModo] = useState<IvaModo>("base");
  const [ivaRes, setIvaRes] = useState<ReturnType<typeof ivaPartes> | null>(null);
  const calcularIva = () => {
    setIvaRes(ivaPartes(Number(ivaImporte) || 0, Number(ivaTasa) || 0, ivaModo));
  };

  // ── 6. ITB ───────────────────────────────────────────────────
  const [itbValor, setItbValor] = useState("");
  const [itbRes, setItbRes] = useState<ReturnType<typeof itbPartes> | null>(null);
  const calcularItb = () => {
    setItbRes(itbPartes(Number(itbValor) || 0));
  };

  // ── 7. Horas trabajadas ───────────────────────────────────────
  const [entrada, setEntrada] = useState("");
  const [salida, setSalida] = useState("");
  const [descanso, setDescanso] = useState(0);
  const [horasRes, setHorasRes] = useState<ReturnType<typeof horasTrabajadas> | null>(null);
  const calcularHoras = () => {
    setHorasRes(horasTrabajadas(entrada, salida, Number(descanso) || 0));
  };

  // ── 9. Aguinaldo ────────────────────────────────────────────
  const [sueldoAnual, setSueldoAnual] = useState("");
  const [meses, setMeses] = useState(12);
  const [aguiRes, setAguiRes] = useState<ReturnType<typeof aguinaldoPartes> | null>(null);
  const calcularAguinaldo = () => {
    setAguiRes(aguinaldoPartes(Number(sueldoAnual) || 0, Number(meses) || 0));
  };

  // ── 10. Vacaciones ───────────────────────────────────────────
  const [anosServ, setAnosServ] = useState("");
  const [vacRes, setVacRes] = useState<ReturnType<typeof vacacionesPartes> | null>(null);
  const calcularVac = () => {
    setVacRes(vacacionesPartes(Number(anosServ) || 0));
  };

  // ── 8. Interés simple ────────────────────────────────────────
  const [capital, setCapital] = useState("");
  const [tasa, setTasa] = useState(10);
  const [diasInt, setDiasInt] = useState(30);
  const [intRes, setIntRes] = useState<ReturnType<typeof interesSimple> | null>(null);
  const calcularInteres = () => {
    setIntRes(interesSimple(Number(capital) || 0, Number(tasa) || 0, Number(diasInt) || 0));
  };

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

      {/* 5. ITBIS */}
      <div style={cardStyle}>
        <div style={labelStyle}>ITBIS (IVA)</div>
        <p style={{ color: "#a5b4fc", fontSize: 12, margin: "6px 0 10px" }}>
          Cálculo del impuesto al valor agregado: 18% general, 16% reducida, 0% exportaciones.
        </p>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <button
            style={{ ...btnStyle, background: ivaModo === "base" ? "linear-gradient(135deg,#7c3aed,#4f46e5)" : "rgba(255,255,255,0.08)", color: ivaModo === "base" ? "#fff" : "#a5b4fc" }}
            onClick={() => setIvaModo("base")}
          >
            Desde base
          </button>
          <button
            style={{ ...btnStyle, background: ivaModo === "final" ? "linear-gradient(135deg,#7c3aed,#4f46e5)" : "rgba(255,255,255,0.08)", color: ivaModo === "final" ? "#fff" : "#a5b4fc" }}
            onClick={() => setIvaModo("final")}
          >
            Desde precio con ITBIS
          </button>
        </div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 10 }}>
          <input type="number" style={{ ...inputStyle, width: 140 }} value={ivaImporte} onChange={(e) => setIvaImporte(e.target.value)} placeholder={ivaModo === "base" ? "Base gravada" : "Precio final"} />
          <select style={{ ...inputStyle, width: 110 }} value={ivaTasa} onChange={(e) => setIvaTasa(Number(e.target.value))}>
            <option value={18}>18% general</option>
            <option value={16}>16% reducida</option>
            <option value={0}>0% exportación</option>
          </select>
          <button style={btnStyle} onClick={calcularIva}>Calcular</button>
        </div>
        {ivaRes ? (
          <div style={resStyle}>
            Base: {ivaRes.base.toFixed(2)} · ITBIS: {ivaRes.iva.toFixed(2)} · total: {ivaRes.total.toFixed(2)}
            <div style={{ fontSize: 11, fontWeight: 400, color: "#a5b4fc", marginTop: 4 }}>{ivaRes.nota}</div>
          </div>
        ) : null}
      </div>

      {/* 6. ITB */}
      <div style={cardStyle}>
        <div style={labelStyle}>ITB (bienes raíces)</div>
        <p style={{ color: "#a5b4fc", fontSize: 12, margin: "6px 0 10px" }}>
          Impuesto sobre transferencias de bienes: tasa básica del 3% sobre el valor del bien.
        </p>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <input type="number" style={{ ...inputStyle, width: 160 }} value={itbValor} onChange={(e) => setItbValor(e.target.value)} placeholder="Valor del bien" />
          <button style={btnStyle} onClick={calcularItb}>Calcular</button>
        </div>
        {itbRes ? (
          <div style={resStyle}>
            ITB: {itbRes.impuesto.toFixed(2)} · total con impuesto: {itbRes.total.toFixed(2)}
            <div style={{ fontSize: 11, fontWeight: 400, color: "#a5b4fc", marginTop: 4 }}>{itbRes.nota}</div>
          </div>
        ) : null}
      </div>

      {/* 7. Horas trabajadas */}
      <div style={cardStyle}>
        <div style={labelStyle}>Horas trabajadas</div>
        <p style={{ color: "#a5b4fc", fontSize: 12, margin: "6px 0 10px" }}>
          Cuántas horas hay entre dos horarios, descontando el descanso.
        </p>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <input type="time" style={{ ...inputStyle, width: 120 }} value={entrada} onChange={(e) => setEntrada(e.target.value)} />
            <input type="time" style={{ ...inputStyle, width: 120 }} value={salida} onChange={(e) => setSalida(e.target.value)} />
          </div>
          <label style={{ color: "#c4b5fd", fontSize: 12, display: "flex", alignItems: "center", gap: 6 }}>
             Descanso (minutos)
            <input type="number" style={{ ...inputStyle, width: 90 }} value={descanso} onChange={(e) => setDescanso(Number(e.target.value) || 0)} />
          </label>
          <div>
            <button style={btnStyle} onClick={calcularHoras}>Calcular</button>
          </div>
        </div>
        {horasRes ? (
          <div style={resStyle}>
            {horasRes.horas.toFixed(2)} horas trabajadas
            <div style={{ fontSize: 11, fontWeight: 400, color: "#a5b4fc", marginTop: 4 }}>{horasRes.nota}</div>
          </div>
        ) : null}
      </div>

      {/* 8. Interés simple */}
      <div style={cardStyle}>
        <div style={labelStyle}>Interés simple</div>
        <p style={{ color: "#a5b4fc", fontSize: 12, margin: "6px 0 10px" }}>
          Cálculo orientativo del interés sobre un capital, a una tasa anual y un plazo.
        </p>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <input type="number" style={{ ...inputStyle, width: 120 }} value={capital} onChange={(e) => setCapital(e.target.value)} placeholder="Capital" />
          <input type="number" style={{ ...inputStyle, width: 100 }} value={tasa} onChange={(e) => setTasa(Number(e.target.value) || 0)} placeholder="Tasa %" />
          <input type="number" style={{ ...inputStyle, width: 100 }} value={diasInt} onChange={(e) => setDiasInt(Number(e.target.value) || 0)} placeholder="Días" />
          <button style={btnStyle} onClick={calcularInteres}>Calcular</button>
        </div>
        {intRes ? (
          <div style={resStyle}>
            Interés: {intRes.interes.toFixed(2)} · total: {intRes.total.toFixed(2)}
            <div style={{ fontSize: 11, fontWeight: 400, color: "#a5b4fc", marginTop: 4 }}>{intRes.nota}</div>
          </div>
        ) : null}
      </div>

      {/* 9. Aguinaldo */}
      <div style={cardStyle}>
        <div style={labelStyle}>Aguinaldo</div>
        <p style={{ color: "#a5b4fc", fontSize: 12, margin: "6px 0 10px" }}>
          Sueldo de Navidad: 1/12 del sueldo por cada mes trabajado en el año.
        </p>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <input type="number" style={{ ...inputStyle, width: 130 }} value={sueldoAnual} onChange={(e) => setSueldoAnual(e.target.value)} placeholder="Sueldo mensual" />
          <input type="number" style={{ ...inputStyle, width: 90 }} value={meses} onChange={(e) => setMeses(Number(e.target.value) || 0)} placeholder="Meses" />
          <button style={btnStyle} onClick={calcularAguinaldo}>Calcular</button>
        </div>
        {aguiRes ? (
          <div style={resStyle}>
            Aguinaldo: {aguiRes.aguinaldo.toFixed(2)}
            <div style={{ fontSize: 11, fontWeight: 400, color: "#a5b4fc", marginTop: 4 }}>{aguiRes.nota}</div>
          </div>
        ) : null}
      </div>

      {/* 10. Vacaciones */}
      <div style={cardStyle}>
        <div style={labelStyle}>Vacaciones</div>
        <p style={{ color: "#a5b4fc", fontSize: 12, margin: "6px 0 10px" }}>
          Vacaciones anuales: 15 días por año de servicios, tras el primer año.
        </p>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <input type="number" style={{ ...inputStyle, width: 130 }} value={anosServ} onChange={(e) => setAnosServ(e.target.value)} placeholder="Años de servicios" step="0.1" />
          <button style={btnStyle} onClick={calcularVac}>Calcular</button>
        </div>
        {vacRes ? (
          <div style={resStyle}>
            {vacRes.dias} días de vacaciones
            <div style={{ fontSize: 11, fontWeight: 400, color: "#a5b4fc", marginTop: 4 }}>{vacRes.nota}</div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
