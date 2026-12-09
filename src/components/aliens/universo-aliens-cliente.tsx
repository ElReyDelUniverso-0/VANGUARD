"use client";

// ═══════════════════════════════════════════════════════════════════
// VANGUARD ALIENS · UNIVERSO ALIENS — cliente (universo-aliens-cliente.tsx)
//
// Un universo alienígena completo en el navegador: mundos generados con
// biomas fractal, civilizaciones con razas, personajes, recursos, noticias
// y eventos; la Zona Cero de la cápsula (motores, automatización, claves,
// tecnologías, agujero negro); el HERMANO LEGENDARIO, que golpea al jugador
// como EVENTO ALEATORIO; y el HERMANO DIVINO, que habla del mundo, los
// tiempos, Enoc, el diluvio y las religiones, con cada emoción como energía.
//
// Sin red: todo se genera y se guarda localmente (localStorage).
// ═══════════════════════════════════════════════════════════════════

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  CIVILIZACIONES,
  CLAVES_DEF,
  ENERGIAS,
  ESCENARIOS,
  MOTORES_DEF,
  RECURSOS,
  TECNOLOGIAS_ZONA,
  TIPOS_CONSTRUCCION,
  anadirMundo,
  construirMotor,
  fabricarPiezas,
  marcarNoticiasLeidas,
  simularTick,
  usarClave,
  universoNuevo,
  subirNivel,
  activarAgujero,
  desactivarAgujero,
  agujeroErra,
  agujeroAislar,
} from "@/lib/aliens/modelo";
import {
  HERMANOS_DEF,
  hermanoActivo,
  invocarHermano,
  leyendasReveladas,
  generarGolpeHermano,
  resistirGolpe,
} from "@/lib/aliens/hermano";
import {
  NOMBRE_DIVino,
  PORTADAS_DIVINA,
  DISCURSO_DIVino,
  EMOQUIAS_DIVINA,
  portadaDivina,
  discursoPorTema,
  discursoAleatorio,
  temasDivinos,
  emocionesDivina,
  discursoPorEmocion,
  emocionAleatoria,
} from "@/lib/aliens/divino";
import { ALMACEN_KEY, borrarUniverso, cargarUniverso, guardarUniverso } from "@/lib/aliens/almacen";

// ── Tipos (el alma de datos es JS: se tipa aquí para la UI) ──────────

type Universo = {
  id: string;
  nombre: string;
  civilizaciones: any[];
  red: any;
  mundos: any[];
  construccionesActivas: number;
  automatizacion: any[];
  progreso: any;
  modulos: any[];
  tick: number;
  eventos: any[];
  eventosActivos: boolean;
  zona: any;
  noticias: any[];
  claves: string[];
  agujeroNegro: any | null;
  tecnologiasZona: string[];
};

type Vista = "resumen" | "generar" | "mundos" | "civiles" | "personajes" | "recursos" | "noticias" | "eventos" | "zona" | "hermano" | "divino" | "galeria" | "sobre";

const VISTAS: { id: Vista; label: string; icono: string }[] = [
  { id: "resumen", label: "Resumen", icono: "✦" },
  { id: "generar", label: "Generar", icono: "⊕" },
  { id: "mundos", label: "Mundos", icono: "🌍" },
  { id: "civiles", label: "Civilizaciones", icono: "👽" },
  { id: "personajes", label: "Personajes", icono: "🧬" },
  { id: "recursos", label: "Recursos", icono: "⛏" },
  { id: "noticias", label: "Noticias", icono: "📰" },
  { id: "eventos", label: "Eventos", icono: "⚡" },
  { id: "zona", label: "Zona Cero", icono: "◉" },
  { id: "hermano", label: "Hermano", icono: "⚔" },
  { id: "divino", label: "Divino", icono: "✝" },
  { id: "galeria", label: "Galería", icono: "🖼" },
  { id: "sobre", label: "Sobre", icono: "📖" },
];

// ── Piezas pequeñas de UI ───────────────────────────────────────────

const estiloCard: React.CSSProperties = {
  background: "rgba(17,12,40,0.72)",
  border: "1px solid rgba(167,139,250,0.25)",
  borderRadius: 12,
  padding: 16,
};

const estiloLabel: React.CSSProperties = {
  color: "#a5b4fc",
  fontSize: 11,
  letterSpacing: "0.12em",
  textTransform: "uppercase",
};

const Btn = ({
  children,
  onClick,
  disabled,
  variant = "normal",
}: {
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  variant?: "normal" | "primario" | "peligro" | "sutil";
}) => {
  const base: React.CSSProperties = {
    border: "none",
    borderRadius: 8,
    padding: "9px 14px",
    cursor: "pointer",
    fontSize: 13,
    fontWeight: 600,
    fontFamily: "inherit",
    transition: "filter .15s ease, transform .1s ease",
  };
  const variantes: Record<string, React.CSSProperties> = {
    normal: { background: "rgba(124,109,214,0.25)", color: "#ddd6fe" },
    primario: { background: "linear-gradient(135deg,#7c3aed,#4f46e5)", color: "#fff" },
    peligro: { background: "linear-gradient(135deg,#b91c1c,#7f1d1d)", color: "#fee2e2" },
    sutil: { background: "rgba(255,255,255,0.06)", color: "#c4b5fd" },
  };
  return (
    <button
      style={{ ...base, ...variantes[variant], opacity: disabled ? 0.45 : 1 }}
      onClick={onClick}
      disabled={disabled}
      onMouseEnter={(e) => (e.currentTarget.style.filter = "brightness(1.25)")}
      onMouseLeave={(e) => (e.currentTarget.style.filter = "none")}
      onMouseDown={(e) => (e.currentTarget.style.transform = "scale(0.97)")}
      onMouseUp={(e) => (e.currentTarget.style.transform = "none")}
    >
      {children}
    </button>
  );
};

const Stat = ({ label, valor, sub }: { label: string; valor: React.ReactNode; sub?: string }) => (
  <div style={{ ...estiloCard, textAlign: "center", minWidth: 110 }}>
    <div style={estiloLabel}>{label}</div>
    <div style={{ color: "#fff", fontSize: 22, fontWeight: 700, margin: "6px 0 2px" }}>{valor}</div>
    {sub ? <div style={{ color: "#818cf8", fontSize: 11 }}>{sub}</div> : null}
  </div>
);

const Bar = ({ valor, max, color }: { valor: number; max: number; color: string }) => (
  <div style={{ background: "rgba(255,255,255,0.08)", borderRadius: 999, height: 8, overflow: "hidden", width: "100%" }}>
    <div
      style={{
        width: `${Math.max(0, Math.min(100, (valor / Math.max(1, max)) * 100))}%`,
        background: color,
        height: "100%",
        borderRadius: 999,
        transition: "width .4s ease",
      }}
    />
  </div>
);

// ── Cliente principal ──────────────────────────────────────────────

export default function UniversoAliensCliente() {
  const [u, setU] = useState<Universo | null>(null);
  const [vista, setVista] = useState<Vista>("resumen");
  const [msg, setMsg] = useState<string | null>(null);
  const [clave, setClave] = useState("");
  const [hermanoVinculado, setHermanoVinculado] = useState<string | null>(null);
  const [divinoTema, setDivinoTema] = useState<(typeof DISCURSO_DIVino)[number]["tema"]>("mundo");
  const [divinoEmocion, setDivinoEmocion] = useState<string>("alegria");
  const [divinoPortada, setDivinoPortada] = useState<string>("portada-mundo");
  const divinoPortadaObj = useMemo(() => portadaDivina(divinoPortada) ?? PORTADAS_DIVINA[4], [divinoPortada]);
  const divinoEmocionObj = useMemo(() => discursoPorEmocion(divinoEmocion) ?? EMOQUIAS_DIVINA[0], [divinoEmocion]);
  const divinoDiscurso = useMemo(() => discursoPorTema(divinoTema) ?? DISCURSO_DIVino[0], [divinoTema]);

  const [activo, setActivo] = useState(false);
  const uRef = useRef<Universo | null>(null);
  uRef.current = u;

  // Cargar guardado al iniciar
  useEffect(() => {
    const cargado = cargarUniverso<Universo>();
    if (cargado) setU(cargado);
  }, []);

  // Guardar al cambiar
  useEffect(() => {
    if (u) guardarUniverso(u);
  }, [u]);

  // Reloj del universo (solo cuando corre)
  useEffect(() => {
    if (!activo || !u) return;
    const t = setInterval(() => {
      setU((prev) => {
        if (!prev) return prev;
        const n = { ...prev };
        simularTick(n);
        return n;
      });
    }, 1200);
    return () => clearInterval(t);
  }, [activo, u]);

  const habilitar = useCallback((fn: (prev: Universo) => Universo, texto?: string) => {
    setU((prev) => {
      if (!prev) return prev;
      const n = { ...prev };
      fn(n);
      if (texto) setMsg(texto);
      return n;
    });
  }, []);

  // ── Herramientas ────────────────────────────────────────────────

  const generar = useCallback(() => {
    const nuevo = universoNuevo("Universo Aliens");
    setU(nuevo);
    setMsg("Universo generado: 6 civilizaciones, la cápsula y el agujero negro en espera.");
    setActivo(false);
  }, []);

  const uno = useCallback(() => {
    setU((prev) => {
      if (!prev) return prev;
      const n = { ...prev };
      simularTick(n);
      return n;
    });
    setMsg("Un tick del universo.");
  }, []);

  const invocar = useCallback(() => {
    const h = invocarHermano();
    setHermanoVinculado(h.id);
    setMsg(`Un Hermano se acerca… ${h.nombre} (${h.titulo}). Su golpe será aleatorio.`);
  }, []);

  const golpe = useCallback(() => {
    setU((prev) => {
      if (!prev) return prev;
      const n = { ...prev };
      const res = generarGolpeHermano(n);
      if (res.ok && res.hermano) {
        setHermanoVinculado(res.hermano.id);
        setMsg(`¡${res.hermano.nombre} golpeó el universo! ${res.hermano.golpe}`);
      } else {
        setMsg("El universo no es válido para el golpe.");
      }
      return n;
    });
  }, []);

  const defender = useCallback(() => {
    setU((prev) => {
      if (!prev) return prev;
      const n = { ...prev };
      const ev = hermanoActivo(n);
      if (!ev) {
        setMsg("No hay un Hermano activo: invoca uno o espera a que golpee.");
        return prev;
      }
      const res = resistirGolpe(n, ev.id);
      if (res.ok) setMsg(res.texto);
      return n;
    });
  }, []);

  const usarClaveHandler = useCallback(() => {
    setU((prev) => {
      if (!prev) return prev;
      const n = { ...prev };
      const res = usarClave(n, clave, "");
      if (res.ok) {
        setMsg(`Clave usada: ${clave}.`);
      } else {
        setMsg(res.error ?? "No se pudo usar la clave.");
      }
      return n;
    });
  }, [clave]);

  // ── Vistas ──────────────────────────────────────────────────────

  const renderVista = () => {
    if (!u) return <VistaVacia onGenerar={generar} />;
    if (vista === "resumen") return <VistaResumen u={u} />;
    if (vista === "generar") return <VistaGenerar u={u} habilitar={habilitar} />;
    if (vista === "mundos") return <VistaMundos u={u} />;
    if (vista === "civiles") return <VistaCiviles u={u} />;
    if (vista === "personajes") return <VistaPersonajes u={u} />;
    if (vista === "recursos") return <VistaRecursos u={u} />;
    if (vista === "noticias") return <VistaNoticias u={u} />;
    if (vista === "eventos") return <VistaEventos u={u} />;
    if (vista === "zona") return <VistaZona u={u} habilitar={habilitar} />;
    if (vista === "hermano") {
      const ev = hermanoActivo(u);
      return <VistaHermano u={u} hermanoVinculado={hermanoVinculado} evento={ev} habilitar={habilitar} />;
    }
    if (vista === "divino") {
      return (
        <VistaDivino
          divinoPortada={divinoPortada}
          divinoTema={divinoTema}
          divinoEmocion={divinoEmocion}
          divinoPortadaObj={divinoPortadaObj}
          divinoDiscurso={divinoDiscurso}
          divinoEmocionObj={divinoEmocionObj}
          setDivinoPortada={setDivinoPortada}
          setDivinoTema={setDivinoTema}
          setDivinoEmocion={setDivinoEmocion}
        />
      );
    }
    if (vista === "galeria") return <VistaGaleria />;
    if (vista === "sobre") return <VistaSobre />;
    return null;
  };

  const hermanoActivoEv = u ? hermanoActivo(u) : null;

  return (
    <div style={{ minHeight: "100vh", background: "radial-gradient(circle at 30% 0%, #1e1b4b 0%, #0b0a1f 55%, #050510 100%)", color: "#e5e7eb", fontFamily: "'Segoe UI', system-ui, sans-serif", padding: "28px clamp(14px, 4vw, 56px) 60px" }}>
      <header style={{ maxWidth: 1080, margin: "0 auto 22px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" }}>
          <div style={{ fontSize: 30 }}>🪐</div>
          <div>
            <h1 style={{ margin: 0, fontSize: 26, letterSpacing: "0.02em", color: "#fff" }}>
              {u ? u.nombre : "VANGUARD ALIENS"}
            </h1>
            <p style={{ margin: "2px 0 0", color: "#a5b4fc", fontSize: 13 }}>
              {u ? `tick ${u.tick} · ${u.mundos.length} mundos · ${u.civilizaciones.length} civilizaciones · Zona Cero nivel ${u.zona.nivel}` : "El universo alienígena como zona cero"}
            </p>
          </div>
        </div>
      </header>

      {msg ? (
        <div
          style={{
            maxWidth: 1080,
            margin: "0 auto 16px",
            background: "rgba(124,58,237,0.18)",
            border: "1px solid rgba(167,139,250,0.5)",
            borderRadius: 10,
            padding: "10px 14px",
            fontSize: 13,
            color: "#ddd6fe",
          }}
          onClick={() => setMsg(null)}
        >
          {msg}
        </div>
      ) : null}

      {/* Herramientas */}
      <div style={{ maxWidth: 1080, margin: "0 auto 18px", display: "flex", gap: 8, flexWrap: "wrap" }}>
        <Btn onClick={generar} variant="primario">⊕ Generar universo</Btn>
        <Btn onClick={() => setActivo((a) => !a)} variant={activo ? "peligro" : "sutil"}>{activo ? "⏸ Pausar" : "▶ Retomar"}</Btn>
        <Btn onClick={uno}>⚀ Tirar tick</Btn>
        <Btn onClick={invocar}>⚔ Invocar Hermano</Btn>
        <Btn onClick={golpe} variant="peligro">🔥 Golpe del Hermano</Btn>
        <Btn onClick={defender} disabled={!hermanoActivoEv}>🛡 Defender ({hermanoActivoEv ? "activo" : "—"})</Btn>
        <Btn
          onClick={() => {
            if (!u) return;
            setU({ ...u, noticias: u.noticias.map((n) => ({ ...n, leida: true })) });
            setMsg("Noticias marcadas como leídas.");
          }}
        >
          ✓ Marcar noticias
        </Btn>
        <Btn
          onClick={() => {
            const g = cargarUniverso<Universo>();
            if (g) {
              setU(g);
              setMsg("Universo cargado del guardado local.");
            } else {
              setMsg("No hay guardado local.");
            }
          }}
        >
          ↥ Cargar
        </Btn>
        <Btn
          onClick={() => {
            if (!u) return;
            const n = { ...u };
            marcarNoticiasLeidas(n);
            setU(n);
            setMsg("Guardado en el navegador.");
          }}
        >
          💾 Guardar
        </Btn>
        <Btn
          variant="peligro"
          onClick={() => {
            if (confirm("¿Borrar el universo local? Esto no se puede deshacer.")) {
              borrarUniverso();
              setU(null);
              setMsg("Universo borrado.");
            }
          }}
        >
          ✕ Borrar
        </Btn>
      </div>

      {/* Barra de vistas */}
      <nav style={{ maxWidth: 1080, margin: "0 auto 22px", display: "flex", gap: 6, flexWrap: "wrap" }}>
        {VISTAS.map((v) => (
          <button
            key={v.id}
            onClick={() => setVista(v.id)}
            style={{
              border: vista === v.id ? "1px solid rgba(167,139,250,0.7)" : "1px solid rgba(255,255,255,0.1)",
              background: vista === v.id ? "rgba(124,58,237,0.35)" : "rgba(255,255,255,0.05)",
              color: vista === v.id ? "#fff" : "#a5b4fc",
              borderRadius: 999,
              padding: "7px 13px",
              fontSize: 13,
              cursor: "pointer",
              fontFamily: "inherit",
            }}
          >
            <span style={{ marginRight: 5 }}>{v.icono}</span>
            {v.label}
          </button>
        ))}
      </nav>

      <main style={{ maxWidth: 1080, margin: "0 auto" }}>{renderVista()}</main>

      <footer style={{ maxWidth: 1080, margin: "30px auto 0", color: "#6366f1", fontSize: 11, textAlign: "center" }}>
        {u ? `Guardado en ${ALMACEN_KEY} · ${u.id}` : "Vanguard Aliens · módulo aliens"}
      </footer>
    </div>
  );
}

// ── Vista vacía ────────────────────────────────────────────────────

function VistaVacia({ onGenerar }: { onGenerar: () => void }) {
  return (
    <div style={{ ...estiloCard, textAlign: "center", padding: 48 }}>
      <div style={{ fontSize: 46, marginBottom: 12 }}>🪐</div>
      <h2 style={{ color: "#fff", margin: "0 0 8px" }}>El universo aliens no está abierto</h2>
      <p style={{ color: "#a5b4fc", maxWidth: 620, margin: "0 auto 20px" }}>
        Genera un universo para abrir la Zona Cero, los mundos, las civilizaciones, el Hermano legendario y el Hermano Divino.
        Todo se crea en tu navegador y se guarda localmente.
      </p>
      <Btn onClick={onGenerar} variant="primario">⊕ Generar universo</Btn>
    </div>
  );
}

// ── Resumen ────────────────────────────────────────────────────────

function VistaResumen({ u }: { u: Universo }) {
  const totalRecursos = u.mundos.reduce(
    (s, m) => s + Object.values(m.recursos).reduce((a: number, b: any) => a + (Number(b) || 0), 0),
    0
  );
  const energia = u.zona?.energia ?? 0;
  const capacidad = u.zona?.capacidad ?? 1;
  const poblacion = u.civilizaciones.reduce((s: number, c: any) => s + (c.poblacion || 0), 0);
  const zonas = u.mundos.reduce((s: number, m: any) => s + (m.construcciones?.length || 0), 0);
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: 12 }}>
      <Stat label="Tick" valor={u.tick} sub={u.eventosActivos ? "eventos activos" : "eventos pausados"} />
      <Stat label="Mundos" valor={u.mundos.length} sub={`${zonas} construcciones`} />
      <Stat label="Civilizaciones" valor={u.civilizaciones.length} sub={`${u.civilizaciones.filter((c: any) => c.activo).length} activas`} />
      <Stat label="Población" valor={`${Math.round(poblacion / 1000)}k`} sub="suma de las civiles" />
      <Stat label="Recursos" valor={Math.round(totalRecursos)} sub="en los mundos" />
      <Stat label="Zona Cero" valor={`n.${u.zona.nivel}`} sub={`${Math.round(energia)}/${capacidad} energía`} />
      <Stat label="Logros" valor={`${u.progreso.logros.filter((l: any) => l.alcanzado).length}/${u.progreso.logros.length}`} />
      <Stat label="Noticias" valor={u.noticias.filter((n: any) => !n.leida).length} sub={`${u.noticias.length} en total`} />
    </div>
  );
}

// ── Generar ────────────────────────────────────────────────────────

function VistaGenerar({ u, habilitar }: { u: Universo; habilitar: (fn: (prev: Universo) => Universo, texto?: string) => void }) {
  const [semilla, setSemilla] = useState(String(Math.floor(Math.random() * 99999)));
  const [escenario, setEscenario] = useState(ESCENARIOS[0]?.id ?? "");
  const [mundo, setMundo] = useState("");
  const mundial = u.mundos.length;

  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 16 }}>
      <div style={estiloCard}>
        <div style={{ ...estiloLabel, marginBottom: 10 }}>Un mundo nuevo</div>
        <p style={{ color: "#c4b5fd", fontSize: 13, margin: "0 0 14px" }}>
          El universo admite hasta 12 mundos. Cada mundo se genera con biomas fractal, ecosistemas y recursos.
        </p>
        <label style={{ display: "block", color: "#a5b4fc", fontSize: 12, margin: "10px 0 4px" }}>Nombre (opcional)</label>
        <input style={{ width: "100%", background: "rgba(0,0,0,0.4)", border: "1px solid rgba(167,139,250,0.3)", borderRadius: 8, padding: "9px 12px", color: "#fff", fontFamily: "inherit" }} value={mundo} onChange={(e) => setMundo(e.target.value)} placeholder="ej. Vrynn-7" />
        <label style={{ display: "block", color: "#a5b4fc", fontSize: 12, margin: "10px 0 4px" }}>Semilla</label>
        <input style={{ width: "100%", background: "rgba(0,0,0,0.4)", border: "1px solid rgba(167,139,250,0.3)", borderRadius: 8, padding: "9px 12px", color: "#fff", fontFamily: "inherit" }} value={semilla} onChange={(e) => setSemilla(e.target.value)} />
        <label style={{ display: "block", color: "#a5b4fc", fontSize: 12, margin: "10px 0 4px" }}>Escenario</label>
        <select style={{ width: "100%", background: "rgba(0,0,0,0.4)", border: "1px solid rgba(167,139,250,0.3)", borderRadius: 8, padding: "9px 12px", color: "#fff", fontFamily: "inherit" }} value={escenario} onChange={(e) => setEscenario(e.target.value)}>
          {ESCENARIOS.map((e: any) => <option key={e.id} value={e.id}>{e.nombre}</option>)}
        </select>
        <div style={{ marginTop: 16, display: "flex", gap: 8, flexWrap: "wrap" }}>
          <Btn
            variant="primario"
            onClick={() => {
              const nombre = mundo.trim() || `Mundo ${u.mundos.length + 1}`;
              habilitar(
                (prev) => {
                  const res = anadirMundo(prev, {
                    nombre,
                    semilla: Number(semilla) || 1,
                    escenario,
                    tamano: 3,
                  });
                  if (!res.ok) throw new Error(res.error);
                  return prev;
                },
                `Mundo añadido: ${nombre}.`
              );
            }}
          >
            ⊕ Añadir mundo
          </Btn>
          <Btn onClick={() => habilitar((prev) => { fabricarPiezas(prev, 4); return prev; }, "Fabricadas 4 piezas.")}>⚒ Fabricar 4 piezas</Btn>
        </div>
        {mundial >= 12 ? <p style={{ color: "#fca5a5", fontSize: 12, marginTop: 10 }}>El universo está completo (12 mundos).</p> : null}
      </div>

      <div style={estiloCard}>
        <div style={{ ...estiloLabel, marginBottom: 10 }}>Qué hay ahora</div>
        <div style={{ color: "#c4b5fd", fontSize: 13, lineHeight: 1.7 }}>
          <p style={{ margin: "0 0 8px" }}>· <b>{u.mundos.length}</b> mundos generados</p>
          <p style={{ margin: "0 0 8px" }}>· <b>{u.civilizaciones.length}</b> civilizaciones en la red</p>
          <p style={{ margin: "0 0 8px" }}>· <b>{u.claves.length}</b> claves (para tecnologías)</p>
          <p style={{ margin: "0 0 8px" }}>· <b>{u.zona.piezas}</b> piezas en la cápsula</p>
          <p style={{ margin: 0 }}>· agujero negro: <b>{u.agujeroNegro ? (u.agujeroNegro.activo ? "activo" : "inactivo") : "por activar"}</b></p>
        </div>
        <div style={{ marginTop: 14, display: "flex", gap: 8, flexWrap: "wrap" }}>
          <Btn onClick={() => habilitar((prev) => { construirMotor(prev, "energia"); return prev; }, "Motor de energía construido.")}>⊕ Motor energía</Btn>
          <Btn onClick={() => habilitar((prev) => { subirNivel(prev); return prev; }, "La cápsula subió de nivel.")}>⬆ Subir nivel</Btn>
          <Btn
            onClick={() => habilitar((prev) => {
              const an = prev.agujeroNegro ?? { id: "AN-0", nombre: "Agujero negro · Silencio", radio: 1, erra: [], aislados: [], activo: false };
              if (an.activo) { desactivarAgujero(prev); } else { activarAgujero(prev); }
              return prev;
            }, "Estado del agujero negro cambiado.")}
          >
            ◉ Activa/desactiva agujero
          </Btn>
        </div>
      </div>
    </div>
  );
}

// ── Mundos ─────────────────────────────────────────────────────────

function VistaMundos({ u }: { u: Universo }) {
  if (!u.mundos.length) return <p style={{ color: "#a5b4fc" }}>No hay mundos: genera uno en la vista «Generar».</p>;
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 14 }}>
      {u.mundos.map((m: any) => {
        const pob = m.poblacion ?? 0;
        return (
          <div key={m.id} style={estiloCard}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 8 }}>
              <strong style={{ color: "#fff", fontSize: 16 }}>{m.nombre}</strong>
              <span style={{ color: "#818cf8", fontSize: 11 }}>{m.id}</span>
            </div>
            <p style={{ color: "#a5b4fc", fontSize: 12, margin: "6px 0 10px" }}>
              Escenario {m.escenario} · semilla {m.semilla}
            </p>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 10 }}>
              <Stat label="Población" valor={Math.round(pob).toLocaleString()} />
              <Stat label="Construcciones" valor={m.construcciones?.length ?? 0} />
              <Stat label="Civiles" valor={m.civiles?.length ?? 0} />
            </div>
            <div style={{ ...estiloLabel, marginBottom: 6 }}>Recursos</div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 6, fontSize: 12 }}>
              {Object.entries(RECURSOS).map(([k, r]: any) => (
                <div key={k} style={{ background: "rgba(255,255,255,0.05)", borderRadius: 6, padding: "5px 6px", textAlign: "center" }}>
                  <div style={{ color: "#818cf8", fontSize: 10 }}>{r.nombre}</div>
                  <div style={{ color: "#fff", fontWeight: 600 }}>{m.recursos?.[k] ?? 0}</div>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ── Civilizaciones ─────────────────────────────────────────────────

function VistaCiviles({ u }: { u: Universo }) {
  const definicion = (id: string) => CIVILIZACIONES.find((c: any) => c.id === id);
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(330px, 1fr))", gap: 14 }}>
      {u.civilizaciones.map((c: any) => {
        const def = definicion(c.id);
        return (
          <div key={c.id} style={estiloCard}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 8 }}>
              <strong style={{ color: "#fff", fontSize: 16 }}>{c.id}</strong>
              <span style={{ color: "#fbbf24", fontSize: 11 }}>desarrollo {c.desarrollo}</span>
            </div>
            <p style={{ color: "#a5b4fc", fontSize: 12, margin: "6px 0 10px" }}>{def?.lema}</p>
            <p style={{ color: "#c4b5fd", fontSize: 13, margin: "0 0 10px" }}>{def?.raza}</p>
            <div style={{ ...estiloLabel, marginBottom: 6 }}>Recursos ({def?.produccionEnergetic ?? "—"})</div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 6, fontSize: 12 }}>
              {Object.entries(RECURSOS).map(([k, r]: any) => (
                <div key={k} style={{ background: "rgba(255,255,255,0.05)", borderRadius: 6, padding: "5px 6px", textAlign: "center" }}>
                  <div style={{ color: "#818cf8", fontSize: 10 }}>{r.nombre}</div>
                  <div style={{ color: "#fff", fontWeight: 600 }}>{c.recursos?.[k] ?? 0}</div>
                </div>
              ))}
            </div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 12, fontSize: 12, color: "#a5b4fc" }}>
              <span>🏙 {c.ciudades} ciudades</span>
              <span>🌍 {c.colonias?.length ?? 0} colonias</span>
              <span>🤝 {c.acuerdos?.length ?? 0} acuerdos</span>
              <span>👥 {Math.round((c.poblacion ?? 0) / 1000)}k habitantes</span>
            </div>
            {c.activo ? null : <p style={{ color: "#fca5a5", fontSize: 12, marginTop: 8 }}>Inactiva.</p>}
          </div>
        );
      })}
    </div>
  );
}

// ── Personajes ─────────────────────────────────────────────────────

function VistaPersonajes({ u }: { u: Universo }) {
  const figuras = u.civilizaciones.map((c: any) => {
    const def = CIVILIZACIONES.find((d: any) => d.id === c.id);
    return { civil: c, def };
  });
  if (!figuras.length) return <p style={{ color: "#a5b4fc" }}>No hay civilizaciones para mostrar.</p>;
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 14 }}>
      {figuras.map(({ civil, def }: any) => (
        <div key={civil.id} style={estiloCard}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
            <div style={{ width: 44, height: 44, borderRadius: "50%", background: "radial-gradient(circle at 35% 30%, #a5b4fc, #4c1d95)", flexShrink: 0 }} />
            <div>
              <strong style={{ color: "#fff" }}>{def?.nombre}</strong>
              <div style={{ color: "#a5b4fc", fontSize: 11 }}>{def?.raza}</div>
            </div>
          </div>
          <p style={{ color: "#c4b5fd", fontSize: 13, margin: "0 0 8px" }}>{def?.caracteristicas}</p>
          <p style={{ color: "#818cf8", fontSize: 12, margin: 0 }}>{def?.arquitectura}</p>
        </div>
      ))}
    </div>
  );
}

// ── Recursos ───────────────────────────────────────────────────────

function VistaRecursos({ u }: { u: Universo }) {
  const total = (k: string) => u.mundos.reduce((s: number, m: any) => s + (Number(m.recursos?.[k]) || 0), 0);
  const civiles = (k: string) => u.civilizaciones.reduce((s: number, c: any) => s + (Number(c.recursos?.[k]) || 0), 0);
  const max = Math.max(1, ...Object.keys(RECURSOS).map((k) => total(k) + civiles(k)));
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 16 }}>
      <div style={estiloCard}>
        <div style={{ ...estiloLabel, marginBottom: 12 }}>Recursos en los mundos</div>
        {Object.entries(RECURSOS).map(([k, r]: any) => (
          <div key={k} style={{ marginBottom: 12 }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: "#c4b5fd", marginBottom: 4 }}>
              <span>{r.nombre}</span><b style={{ color: "#fff" }}>{total(k)}</b>
            </div>
            <Bar valor={total(k)} max={max} color="#7c3aed" />
          </div>
        ))}
      </div>
      <div style={estiloCard}>
        <div style={{ ...estiloLabel, marginBottom: 12 }}>Recursos en las civilizaciones</div>
        {Object.entries(RECURSOS).map(([k, r]: any) => (
          <div key={k} style={{ marginBottom: 12 }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: "#c4b5fd", marginBottom: 4 }}>
              <span>{r.nombre}</span><b style={{ color: "#fff" }}>{civiles(k)}</b>
            </div>
            <Bar valor={civiles(k)} max={max} color="#22d3ee" />
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Noticias ───────────────────────────────────────────────────────

function VistaNoticias({ u }: { u: Universo }) {
  if (!u.noticias.length) return <p style={{ color: "#a5b4fc" }}>No hay noticias aún: corre el universo o suelta un evento.</p>;
  const color = (t: string) => ({ blue: "#60a5fa", green: "#34d399", amber: "#fbbf24", red: "#f87171", violet: "#a78bfa" }[t] ?? "#818cf8");
  return (
    <div style={{ display: "grid", gap: 10 }}>
      {[...u.noticias].reverse().map((n: any) => (
        <div key={n.id} style={{ ...estiloCard, borderColor: n.leida ? "rgba(255,255,255,0.08)" : "rgba(167,139,250,0.45)", display: "flex", gap: 12, alignItems: "flex-start" }}>
          <div style={{ width: 4, alignSelf: "stretch", borderRadius: 4, background: color(n.tono) }} />
          <div style={{ flex: 1 }}>
            <div style={{ color: "#818cf8", fontSize: 11 }}>tick {n.tick} · {n.tono}</div>
            <div style={{ color: n.leida ? "#94a3b8" : "#fff", fontSize: 14, marginTop: 3 }}>{n.texto}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

// ── Eventos ────────────────────────────────────────────────────────

function VistaEventos({ u }: { u: Universo }) {
  if (!u.eventos.length) return <p style={{ color: "#a5b4fc" }}>No hay eventos registrados.</p>;
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 12 }}>
      {[...u.eventos].reverse().map((e: any) => (
        <div key={e.id} style={estiloCard}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 8 }}>
            <strong style={{ color: "#fff", fontSize: 14 }}>{e.nombre}</strong>
            <span style={{ color: "#818cf8", fontSize: 11 }}>tick {e.tick}</span>
          </div>
          <p style={{ color: "#c4b5fd", fontSize: 12, margin: "6px 0 0" }}>{e.descripcion}</p>
          {e.afectados?.length ? (
            <ul style={{ color: "#a5b4fc", fontSize: 11, margin: "8px 0 0", paddingLeft: 16 }}>
              {e.afectados.map((a: string, i: number) => <li key={i}>{a}</li>)}
            </ul>
          ) : null}
        </div>
      ))}
    </div>
  );
}

// ── Zona Cero ──────────────────────────────────────────────────────

function VistaZona({ u, habilitar }: { u: Universo; habilitar: (fn: (prev: Universo) => Universo, texto?: string) => void }) {
  const z = u.zona;
  const energia = z?.energia ?? 0;
  const capacidad = z?.capacidad ?? 1;
  const [claveZ, setClaveZ] = useState("");
  const [claveTec, setClaveTec] = useState(TECNOLOGIAS_ZONA[0]?.id ?? "");

  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 16 }}>
      <div style={estiloCard}>
        <div style={{ ...estiloLabel, marginBottom: 10 }}>La cápsula</div>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 14 }}>
          <Stat label="Nivel" valor={z.nivel} />
          <Stat label="Piezas" valor={z.piezas} />
          <Stat label="Automatización" valor={z.automatizacion} />
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: "#c4b5fd", marginBottom: 4 }}>
          <span>Energía</span><b style={{ color: "#fff" }}>{Math.round(energia)}/{capacidad}</b>
        </div>
        <Bar valor={energia} max={capacidad} color="#22d3ee" />
        <div style={{ marginTop: 16, display: "flex", gap: 8, flexWrap: "wrap" }}>
          {MOTORES_DEF.map((m: any) => (
            <Btn
              key={m.id}
              onClick={() => habilitar((prev) => { construirMotor(prev, m.id); return prev; }, `Motor ${m.nombre} construido.`)}
            >
              ⊕ {m.nombre}
            </Btn>
          ))}
          <Btn onClick={() => habilitar((prev) => { fabricarPiezas(prev, 3); return prev; }, "Fabricadas 3 piezas.")}>⚒ +3 piezas</Btn>
        </div>
        <div style={{ marginTop: 14, ...estiloLabel }}>Motores</div>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 6 }}>
          {(z.motores ?? []).map((m: any) => (
            <span key={m.id} style={{ background: "rgba(124,58,237,0.25)", border: "1px solid rgba(167,139,250,0.4)", borderRadius: 999, padding: "4px 10px", fontSize: 12, color: "#ddd6fe" }}>
              {m.tipo} · {m.potencia}
            </span>
          ))}
        </div>
      </div>

      <div style={estiloCard}>
        <div style={{ ...estiloLabel, marginBottom: 10 }}>Tecnologías y claves</div>
        <p style={{ color: "#c4b5fd", fontSize: 13, margin: "0 0 12px" }}>
          Las claves desbloquean tecnologías. Tienes: {u.claves.length ? u.claves.join(", ") : "ninguna"}.
        </p>
        <label style={{ display: "block", color: "#a5b4fc", fontSize: 12, margin: "8px 0 4px" }}>Tecnología</label>
        <select style={{ width: "100%", background: "rgba(0,0,0,0.4)", border: "1px solid rgba(167,139,250,0.3)", borderRadius: 8, padding: "9px 12px", color: "#fff", fontFamily: "inherit" }} value={claveTec} onChange={(e) => setClaveTec(e.target.value)}>
          {TECNOLOGIAS_ZONA.map((t: any) => <option key={t.id} value={t.id}>{t.nombre}</option>)}
        </select>
        <label style={{ display: "block", color: "#a5b4fc", fontSize: 12, margin: "10px 0 4px" }}>Clave</label>
        <input style={{ width: "100%", background: "rgba(0,0,0,0.4)", border: "1px solid rgba(167,139,250,0.3)", borderRadius: 8, padding: "9px 12px", color: "#fff", fontFamily: "inherit" }} value={claveZ} onChange={(e) => setClaveZ(e.target.value)} placeholder="clave-fusion" />
        <div style={{ marginTop: 12, display: "flex", gap: 8, flexWrap: "wrap" }}>
          <Btn
            variant="primario"
            onClick={() => habilitar((prev) => {
              const res = usarClave(prev, claveZ, claveTec);
              if (!res.ok) throw new Error(res.error);
              return prev;
            }, "Tecnología desbloqueada.")}
          >
            🔑 Usar clave
          </Btn>
          <Btn onClick={() => habilitar((prev) => { subirNivel(prev); return prev; }, "Nivel subido.")}>⬆ Subir nivel</Btn>
        </div>
        {u.tecnologiasZona?.length ? (
          <div style={{ marginTop: 12, ...estiloLabel }}>Desbloqueadas</div>
        ) : null}
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 6 }}>
          {(u.tecnologiasZona ?? []).map((t: string) => (
            <span key={t} style={{ background: "rgba(34,211,238,0.15)", border: "1px solid rgba(34,211,238,0.4)", borderRadius: 999, padding: "4px 10px", fontSize: 12, color: "#a5f3fc" }}>{t}</span>
          ))}
        </div>
      </div>

      <div style={estiloCard}>
        <div style={{ ...estiloLabel, marginBottom: 10 }}>Agujero negro · Silencio</div>
        <p style={{ color: "#c4b5fd", fontSize: 13, margin: "0 0 12px" }}>
          {u.agujeroNegro ? (u.agujeroNegro.activo ? "ACTIVO: puede erradicar mundos o aislar nodos." : "Inactivo.") : "Sin agujero negro."}
        </p>
        {u.agujeroNegro ? (
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <Btn
              variant="peligro"
              onClick={() => habilitar((prev) => {
                const an = prev.agujeroNegro!;
                const objetivo = prev.mundos[Math.floor(Math.random() * Math.max(1, prev.mundos.length))];
                agujeroErra(prev, objetivo?.id ?? "");
                return prev;
              }, "El agujero negro erradicó un mundo.")}
            >
              💥 Erradicar
            </Btn>
            <Btn
              onClick={() => habilitar((prev) => {
                const an = prev.agujeroNegro!;
                const nodo = prev.red.nodos[Math.floor(Math.random() * Math.max(1, prev.red.nodos.length))];
                agujeroAislar(prev, nodo?.id ?? "");
                return prev;
              }, "El agujero negro aisló un nodo.")}
            >
              🔒 Aislar
            </Btn>
            <Btn onClick={() => habilitar((prev) => { const an = prev.agujeroNegro!; if (an.activo) desactivarAgujero(prev); else activarAgujero(prev); return prev; }, "Estado cambiado.")}>
              ◉ Activa/desactiva
            </Btn>
          </div>
        ) : (
          <Btn
            variant="primario"
            onClick={() => habilitar((prev) => {
              activarAgujero(prev);
              return prev;
            }, "Agujero negro activado.")}
          >
            ◉ Activar agujero
          </Btn>
        )}
        {u.agujeroNegro?.erra?.length ? <p style={{ color: "#fca5a5", fontSize: 12, marginTop: 12 }}>Erradicados: {u.agujeroNegro.erra.join(", ")}</p> : null}
        {u.agujeroNegro?.aislados?.length ? <p style={{ color: "#fbbf24", fontSize: 12, marginTop: 8 }}>Aislados: {u.agujeroNegro.aislados.join(", ")}</p> : null}
      </div>
    </div>
  );
}

// ── Hermano legendario ─────────────────────────────────────────────

function VistaHermano({
  u,
  hermanoVinculado,
  evento,
  habilitar,
}: {
  u: Universo;
  hermanoVinculado: string | null;
  evento: any;
  habilitar: (fn: (prev: Universo) => Universo, texto?: string) => void;
}) {
  const revelados = leyendasReveladas(u);
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 14 }}>
      {/* Estado actual */}
      <div style={estiloCard}>
        <div style={{ ...estiloLabel, marginBottom: 10 }}>El Hermano activo</div>
        {evento ? (
          <>
            <strong style={{ color: "#fff", fontSize: 16 }}>{evento.nombre}</strong>
            <p style={{ color: "#c4b5fd", fontSize: 13, margin: "8px 0" }}>{evento.descripcion}</p>
            <div style={{ ...estiloLabel, marginTop: 10 }}>Afectados</div>
            <ul style={{ color: "#a5b4fc", fontSize: 12, paddingLeft: 16, margin: "6px 0" }}>
              {evento.afectados.map((a: string, i: number) => <li key={i}>{a}</li>)}
            </ul>
            <Btn variant="peligro" onClick={() => habilitar((prev) => {
              const ev = hermanoActivo(prev);
              if (ev) resistirGolpe(prev, ev.id);
              return prev;
            }, "Defensa calculada.")}>
              🛡 Resistir golpe
            </Btn>
          </>
        ) : (
          <p style={{ color: "#a5b4fc", fontSize: 13, margin: "0 0 12px" }}>
            No hay un Hermano activo. Invoca uno y suelta el golpe: la aparición es un evento aleatorio y su identidad solo se revela al impactar.
          </p>
        )}
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 10 }}>
          <Btn variant="primario" onClick={() => habilitar((prev) => {
            const res = generarGolpeHermano(prev);
            if (!res.ok) throw new Error(res.error);
            return prev;
          }, "¡El Hermano golpeó el universo!")}>
            🔥 Golpe del Hermano
          </Btn>
        </div>
      </div>

      {/* El rol */}
      <div style={estiloCard}>
        <div style={{ ...estiloLabel, marginBottom: 10 }}>Los Hermanos legendarios</div>
        <p style={{ color: "#c4b5fd", fontSize: 13, margin: "0 0 12px" }}>
          Seis Hermanos pueden cruzar el vacío. El que vendrá nunca se sabe ni cuándo: su golpe es aleatorio y su leyenda se revela al impactar.
        </p>
        <div style={{ display: "grid", gap: 8 }}>
          {HERMANOS_DEF.map((h) => {
            const revelado = revelados.includes(h.id) || hermanoVinculado === h.id;
            return (
              <div key={h.id} style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(167,139,250,0.15)", borderRadius: 10, padding: 12 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 8 }}>
                  <strong style={{ color: revelado ? "#fff" : "#6b7280", fontSize: 14 }}>{revelado ? h.nombre : "???"}</strong>
                  <span style={{ color: "#818cf8", fontSize: 11 }}>peligro {h.peligrosidad}/5</span>
                </div>
                {revelado ? (
                  <>
                    <div style={{ color: "#fbbf24", fontSize: 12, margin: "4px 0" }}>{h.titulo}</div>
                    <p style={{ color: "#a5b4fc", fontSize: 12, margin: "0 0 4px" }}>{h.descripcion}</p>
                    <p style={{ color: "#6b7280", fontSize: 11, fontStyle: "italic", margin: 0 }}>{h.leyenda}</p>
                  </>
                ) : (
                  <p style={{ color: "#4b5563", fontSize: 12, margin: 4 }}>Leyenda no revelada.</p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ── Hermano Divino ─────────────────────────────────────────────────

function VistaDivino({
  divinoPortada,
  divinoTema,
  divinoEmocion,
  divinoPortadaObj,
  divinoDiscurso,
  divinoEmocionObj,
  setDivinoPortada,
  setDivinoTema,
  setDivinoEmocion,
}: {
  divinoPortada: string;
  divinoTema: any;
  divinoEmocion: string;
  divinoPortadaObj: any;
  divinoDiscurso: any;
  divinoEmocionObj: any;
  setDivinoPortada: (s: string) => void;
  setDivinoTema: (t: any) => void;
  setDivinoEmocion: (s: string) => void;
}) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 16 }}>
      {/* Portadas */}
      <div style={estiloCard}>
        <div style={{ ...estiloLabel, marginBottom: 10, color: "#fbbf24" }}>{NOMBRE_DIVino}</div>
        <div
          style={{
            background: "linear-gradient(160deg,#ffffff 0%,#fef3c7 55%,#fcd34d 100%)",
            color: "#422006",
            borderRadius: 14,
            padding: 22,
            boxShadow: "0 8px 30px rgba(0,0,0,0.5), inset 0 0 0 1px rgba(255,255,255,0.8)",
            minHeight: 170,
          }}
        >
          <div style={{ fontSize: 11, letterSpacing: "0.3em", textTransform: "uppercase", color: "#92400e", fontWeight: 700 }}>manuscrito luminoso</div>
          <h3 style={{ margin: "8px 0 4px", fontSize: 20, color: "#78350f" }}>{divinoPortadaObj.titulo}</h3>
          <div style={{ fontSize: 12, color: "#a16207", fontWeight: 600, marginBottom: 10 }}>{divinoPortadaObj.subtitulo}</div>
          <p style={{ margin: 0, fontSize: 13, lineHeight: 1.6, color: "#5b4530" }}>{divinoPortadaObj.texto}</p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))", gap: 8, marginTop: 12 }}>
          {PORTADAS_DIVINA.map((p: any) => (
            <button
              key={p.id}
              onClick={() => setDivinoPortada(p.id)}
              style={{
                border: divinoPortada === p.id ? "1px solid rgba(252,211,77,0.9)" : "1px solid rgba(255,255,255,0.12)",
                background: divinoPortada === p.id ? "rgba(252,211,77,0.2)" : "rgba(255,255,255,0.05)",
                color: divinoPortada === p.id ? "#fde68a" : "#a5b4fc",
                borderRadius: 8,
                padding: "8px 10px",
                fontSize: 12,
                cursor: "pointer",
                fontFamily: "inherit",
                textAlign: "left",
              }}
            >
              {p.titulo}
            </button>
          ))}
        </div>
      </div>

      {/* Discursos */}
      <div style={estiloCard}>
        <div style={{ ...estiloLabel, marginBottom: 10, color: "#fbbf24" }}>La voz del Hermano Divino</div>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 14 }}>
          {temasDivinos().map((t: any) => (
            <button
              key={t}
              onClick={() => setDivinoTema(t)}
              style={{
                border: divinoTema === t ? "1px solid rgba(252,211,77,0.9)" : "1px solid rgba(255,255,255,0.12)",
                background: divinoTema === t ? "rgba(252,211,77,0.2)" : "rgba(255,255,255,0.05)",
                color: divinoTema === t ? "#fde68a" : "#a5b4fc",
                borderRadius: 999,
                padding: "5px 12px",
                fontSize: 12,
                cursor: "pointer",
                fontFamily: "inherit",
              }}
            >
              {t}
            </button>
          ))}
        </div>
        <div style={{ background: "rgba(0,0,0,0.35)", border: "1px solid rgba(252,211,77,0.25)", borderRadius: 12, padding: 16 }}>
          <div style={{ color: "#fbbf24", fontSize: 12, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 8 }}>{divinoDiscurso.titulo}</div>
          <p style={{ color: "#e5e7eb", fontSize: 14, lineHeight: 1.8, margin: 0, fontStyle: "italic" }}>{divinoDiscurso.texto}</p>
        </div>
        <div style={{ marginTop: 12, display: "flex", gap: 8 }}>
          <Btn onClick={() => {
            const d = discursoAleatorio();
            setDivinoTema(d.tema);
          }}>🎲 Discurso aleatorio</Btn>
        </div>
      </div>

      {/* Emociones como energía */}
      <div style={estiloCard}>
        <div style={{ ...estiloLabel, marginBottom: 10, color: "#fbbf24" }}>Cada emoción es una energía</div>
        <p style={{ color: "#c4b5fd", fontSize: 13, margin: "0 0 12px" }}>
          El Hermano Divino habla desde una emoción: la energía que mueve el corazón, el universo la transforma.
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))", gap: 8, marginBottom: 12 }}>
          {emocionesDivina().map((e: any) => (
            <button
              key={e.id}
              onClick={() => setDivinoEmocion(e.id)}
              style={{
                border: divinoEmocion === e.id ? `1px solid ${e.color}` : "1px solid rgba(255,255,255,0.12)",
                background: `linear-gradient(180deg, ${e.color}33, rgba(0,0,0,0.4))`,
                color: "#fff",
                borderRadius: 10,
                padding: "9px 10px",
                fontSize: 12,
                cursor: "pointer",
                fontFamily: "inherit",
                textAlign: "left",
              }}
            >
              <span style={{ display: "inline-block", width: 8, height: 8, borderRadius: "50%", background: e.color, marginRight: 6, verticalAlign: "middle" }} />
              {e.nombre}
            </button>
          ))}
        </div>
        <div style={{ borderLeft: `4px solid ${divinoEmocionObj.color}`, background: "rgba(0,0,0,0.3)", borderRadius: "0 10px 10px 0", padding: 14 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
            <strong style={{ color: divinoEmocionObj.color, fontSize: 15 }}>{divinoEmocionObj.nombre}</strong>
            <span style={{ color: "#818cf8", fontSize: 11 }}>energía</span>
          </div>
          <p style={{ color: "#c4b5fd", fontSize: 12, margin: "6px 0 10px" }}>{divinoEmocionObj.descripcion}</p>
          <p style={{ color: "#e5e7eb", fontSize: 13, lineHeight: 1.7, margin: 0, fontStyle: "italic" }}>{divinoEmocionObj.discurso}</p>
        </div>
      </div>
    </div>
  );
}

// ── Galería ────────────────────────────────────────────────────────

const FOTOS = [
  { f: "reptilianos", label: "Reptilianos" },
  { f: "grises", label: "Grises" },
  { f: "rubios", label: "Rubios" },
  { f: "felinos", label: "Felinoides" },
  { f: "insectoides", label: "Insectoides" },
  { f: "arcturianos", label: "Arcturianos" },
];

function VistaGaleria() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 14 }}>
      {FOTOS.map(({ f, label }) => (
        <div key={f} style={estiloCard}>
          <div style={{ aspectRatio: "3 / 4", borderRadius: 10, overflow: "hidden", background: "#000" }}>
            {/* La foto real vive en /aliens/fotos/. Si no carga, la silueta alienígena se muestra. */}
            <img
              src={`/aliens/fotos/${f}.jpg`}
              alt={label}
              style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
              loading="lazy"
            />
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 10, color: "#a5b4fc", fontSize: 13 }}>
            <strong style={{ color: "#fff" }}>{label}</strong>
            <span style={{ color: "#818cf8", fontSize: 11 }}>foto real</span>
          </div>
        </div>
      ))}
    </div>
  );
}

// ── Sobre ──────────────────────────────────────────────────────────

function VistaSobre() {
  return (
    <div style={estiloCard}>
      <h2 style={{ color: "#fff", margin: "0 0 12px" }}>Sobre el módulo aliens</h2>
      <div style={{ color: "#c4b5fd", fontSize: 14, lineHeight: 1.8 }}>
        <p style={{ margin: "0 0 12px" }}>
          El módulo aliens cierra el universo alienígena como una <b>zona cero</b>: un espacio controlado donde se genera, se observa y se decide.
        </p>
        <p style={{ margin: "0 0 12px" }}>
          <b>Mundos:</b> se generan con biomas fractal (océano, llanura, montaña, bosque, desierto, hielo, volcán, río), ecosistemas, recursos y población.<br />
          <b>Civilizaciones:</b> seis razas distintas (grises, rubios, felinoides, reptilianos, insectoides, arcturianos) con sus recursos, tecnologías y relaciones.<br />
          <b>Zona Cero:</b> cápsula con energía, piezas, motores, automatización, claves, tecnologías y un agujero negro que puede erradicar o aislar.<br />
          <b>El Hermano legendario:</b> un evento aleatorio que golpea al jugador: nunca se sabe qué Hermano vendrá ni cuándo, y su leyenda solo se revela al impactar.<br />
          <b>El Hermano Divino:</b> una voz que habla del mundo, los tiempos, Enoc, el diluvio y las religiones, con cada emoción como una energía.
        </p>
        <p style={{ margin: 0, color: "#818cf8" }}>
          Todo se crea y se guarda en el navegador. Las fotografías son reales y la música es original.
        </p>
      </div>
    </div>
  );
}
