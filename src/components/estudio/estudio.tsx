"use client";

// ============================================================
// v474.0 EL ESTUDIO — EL ARMAZÓN (NIVEL 1 completo, semillas del 2 y 3)
//
// El recorrido que pidió el Dueño, entero y en una sola pantalla:
//   entrar → elegir plantilla → modificar → probar → guardar → publicar.
//
// · Panel de herramientas, biblioteca, escenario editable, propiedades,
//   historial de versiones, autoguardado y tutorial que se marca solo.
// · Deshacer/rehacer de verdad (historial.ts, funciones puras).
// · La prueba es REAL: el mismo motor y el mismo tablero, con teclado.
// ============================================================

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  LADO,
  MAX_OBJETOS,
  TIPOS_OBJETO,
  clonar,
  importarMundo,
  tocar,
  objetoNuevo,
  type Mundo,
  type TipoObjeto,
} from "@/lib/estudio/modelo";
import { PLANTILLAS, TUTORIAL, crearDesdePlantilla, type ClavePlantilla } from "@/lib/estudio/plantillas";
import {
  anadirVersion,
  borrarMundo,
  deshacer,
  empujar,
  guardarMundo,
  guardarSesion,
  leerMundos,
  leerSesion,
  mundoDeVersion,
  pilaNueva,
  rehacer,
  type Pila,
  type Version,
} from "@/lib/estudio/historial";
import { NOMBRE_TERRENO, PALETAS } from "@/lib/estudio/terreno";
import { TEXTOS, textos, type IdiomaEstudio } from "@/lib/estudio/idiomas";
import { FormaObjeto, Tablero } from "./lienzo";
import { Logica } from "./logica";
import { Propiedades, type Seleccion } from "./propiedades";
import { Publicar } from "./publicar";
import { Reproductor } from "./reproductor";
import "./estudio.css";
import { studioTextos } from "@/lib/estudio/studio-idiomas";
import { moverPieza, duplicarPieza, quitarPieza } from "@/lib/estudio/studio-operaciones";
import { Explorador } from "./explorador";

const ICONO: Record<TipoObjeto, string> = {
  bloque: "Bloque", arbol: "Árbol", torre: "Torre", puerta: "Puerta", cofre: "Cofre",
  antorcha: "Antorcha", bandera: "Bandera", agua: "Agua", meta: "Meta",
};

export function Estudio({ idioma = "es", activo = true }: { idioma?: IdiomaEstudio; activo?: boolean }) {
  const t = useMemo(() => textos(idioma), [idioma]);
  const st = useMemo(() => studioTextos(idioma), [idioma]);
  const [vista3d,setVista3d] = useState(false);

  const [listo, setListo] = useState(false);
  const [mundo, setMundo] = useState<Mundo | null>(null);
  const [pila, setPila] = useState<Pila>(pilaNueva());
  const [seleccion, setSeleccion] = useState<Seleccion>({ tipo: "mundo", id: "" });
  const [herramienta, setHerramienta] = useState<string>("seleccionar");
  const [panel, setPanel] = useState<"props" | "logica" | "historial">("props");
  const [modo, setModo] = useState<"editar" | "probar">("editar");
  const [versiones, setVersiones] = useState<Version[]>([]);
  const [guardado, setGuardado] = useState("");
  const [aviso, setAviso] = useState("");
  const [autor, setAutor] = useState("");
  const [biblioteca, setBiblioteca] = useState<Mundo[]>([]);
  const [publicando, setPublicando] = useState(false);
  const [publicado, setPublicado] = useState("");
  const [hechos, setHechos] = useState<Record<string, boolean>>({});
  const [bloqueado, setBloqueado] = useState(false);
  const entradaJson = useRef<HTMLInputElement>(null);

  // ── memoria del navegador ──────────────────────────────────
  // La lectura de localStorage ocurre DESPUÉS de la hidratación y fuera del
  // cuerpo del efecto (microtarea): ni se toca `window` en el servidor, ni se
  // encadenan renders en cascada (regla react-hooks/set-state-in-effect).
  useEffect(() => {
    let vivo = true;
    queueMicrotask(() => {
      if (!vivo) return;
      try {
        const sesion = leerSesion(localStorage);
        if (sesion) {
          setMundo(sesion.mundo);
          setVersiones(sesion.versiones);
        }
        setBiblioteca(leerMundos(localStorage));
        setAutor(localStorage.getItem("vanguard:estudio:autor") ?? "");
      } catch {
        setBloqueado(true);
      }
      setListo(true);
    });
    return () => {
      vivo = false;
    };
  }, []);

  // autoguardado (700 ms tras el último cambio): el trabajo no se pierde
  useEffect(() => {
    if (!mundo) return;
    const id = setTimeout(() => {
      try {
        guardarSesion(localStorage, mundo, versiones);
        setBloqueado(false);
        setGuardado(new Date().toLocaleTimeString());
      } catch {
        setGuardado("");
        setBloqueado(true);
      }
    }, 700);
    return () => clearTimeout(id);
  }, [mundo, versiones]);

  useEffect(() => {
    if (!aviso) return;
    const id = setTimeout(() => setAviso(""), 2600);
    return () => clearTimeout(id);
  }, [aviso]);

  const marcar = useCallback((clave: string) => setHechos((h) => (h[clave] ? h : { ...h, [clave]: true })), []);

  // ── edición ────────────────────────────────────────────────
  const editar = useCallback(
    (fn: (m: Mundo) => void) => {
      setMundo((actual) => {
        if (!actual) return actual;
        const copia = clonar(actual);
        try {
          fn(copia);
        } catch {
          return actual;
        }
        // la pila guarda el estado ANTERIOR: deshacer devuelve lo que había
        setPila((p) => empujar(p, actual));
        return tocar(copia);
      });
    },
    []
  );

  function abrirPlantilla(clave: ClavePlantilla) {
    try {
      const nuevo = crearDesdePlantilla(clave);
      setMundo(nuevo);
      setPila(pilaNueva());
      setSeleccion({ tipo: "mundo", id: "" });
      setModo("editar");
      setPublicado("");
      setHechos(clave === "primer-mundo" ? {} : { terreno: true, colocar: true, regla: true });
    } catch {
      setAviso(t.publishFail);
    }
  }

  function deshacerCambio() {
    if (!mundo) return;
    const r = deshacer(pila, mundo);
    if (!r) return setAviso(t.undo + ": —");
    setMundo(r.mundo);
    setPila(r.pila);
  }

  function rehacerCambio() {
    if (!mundo) return;
    const r = rehacer(pila, mundo);
    if (!r) return setAviso(t.redo + ": —");
    setMundo(r.mundo);
    setPila(r.pila);
  }

  function guardarAhora() {
    if (!mundo) return;
    try {
      const v = anadirVersion(versiones, mundo);
      setVersiones(v);
      setBiblioteca(guardarMundo(localStorage, mundo));
      guardarSesion(localStorage, mundo, v);
      setGuardado(new Date().toLocaleTimeString());
      setBloqueado(false);
      setAviso(t.saved);
    } catch {
      setGuardado("");
      setAviso("");
      setBloqueado(true);
    }
  }

  function pisar(x: number, y: number) {
    if (!mundo) return;
    if (herramienta === "personaje") {
      editar((m) => {
        const p = m.personajes[0];
        if (p) {
          p.x = x;
          p.y = y;
        }
      });
      marcar("personaje");
      return;
    }
    const ocupado = mundo.objetos.some((o) => o.x === x && o.y === y);
    if (herramienta === "seleccionar") {
      const o = mundo.objetos.find((obj) => obj.x === x && obj.y === y);
      setSeleccion(o ? { tipo: "objeto", id: o.id } : { tipo: "mundo", id: "" });
      if (o) setPanel("props");
      return;
    }
    if (ocupado) {
      setAviso(`${x + 1}·${y + 1}: ${t.props} — ${t.delete}; ${t.library}`);
      const o = mundo.objetos.find((obj) => obj.x === x && obj.y === y);
      if (o) {
        setSeleccion({ tipo: "objeto", id: o.id });
        setPanel("props");
      }
      return;
    }
    if (mundo.objetos.length >= MAX_OBJETOS) {
      setAviso(`${MAX_OBJETOS} / ${MAX_OBJETOS}`);
      return;
    }
    editar((m) => {
      m.objetos.push(objetoNuevo(herramienta as TipoObjeto, x, y));
    });
    marcar("colocar");
  }

  function exportar() {
    if (!mundo) return;
    const blob = new Blob([JSON.stringify(mundo, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${mundo.nombre.toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 40) || "mundo"}.vgmundo.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
  }

  async function importar(archivo: File) {
    try {
      const texto = await archivo.text();
      const nuevo = importarMundo(texto);
      setMundo(nuevo);
      setPila(pilaNueva());
      setSeleccion({ tipo: "mundo", id: "" });
      setPublicado("");
      marcar("colocar");
      setAviso(t.importJson);
    } catch {
      setAviso(`${t.importJson}: JSON`);
    }
  }

  // ── arranque ───────────────────────────────────────────────
  if (!listo) {
    return <div className="vg-est" style={{ padding: 40, textAlign: "center" }}>{t.workspace}…</div>;
  }

  if (publicado) {
    return (
      <div className="vg-est">
        <div className="vg-est-inicio">
          <h1 className="vg-est-h1">{t.publishOk.split(".")[0]} <span>✓</span></h1>
          <p className="vg-est-sub">{t.publishOk}</p>
          <div className="vg-est-fila" style={{ flexWrap: "wrap" }}>
            <a className="vg-est-btn principal" href={`/estudio/mundo/${publicado}`}>{t.openWorld} →</a>
            <a className="vg-est-btn" href="/estudio/galeria">{t.gallery} →</a>
            <button className="vg-est-btn" onClick={() => setPublicado("")}>{t.workspace}</button>
          </div>
        </div>
      </div>
    );
  }

  if (!mundo) {
    return (
      <div className="vg-est">
        <div className="vg-est-inicio">
          <div className="vg-est-marca">VANGUARD<small>CREATOR STUDIO</small></div>
          <h1 className="vg-est-h1">{t.title}: <span>{t.subtitle}</span></h1>
          <p className="vg-est-sub">{t.intro}</p>

          <div className="vg-est-titulo">{t.template}</div>
          <div className="vg-est-plantillas">
            {PLANTILLAS.map((p) => {
              const muestra = p.crear();
              const pal = PALETAS[muestra.tema.terreno];
              return (
                <button key={p.clave} className="vg-est-card" onClick={() => abrirPlantilla(p.clave)}>
                  <div
                    className="vg-est-mini"
                    style={{
                      background: `linear-gradient(180deg, #101a2b, ${pal.base})`,
                    }}
                    aria-hidden
                  >
                    <div style={{ position: "absolute", inset: 0, display: "grid", gridTemplateColumns: "repeat(6,1fr)" }}>
                      {Array.from({ length: 24 }, (_, i) => (
                        <div
                          key={i}
                          style={{
                            background: (i * 7) % 5 === 0 ? pal.alto : (i * 3) % 4 === 0 ? pal.bajo : "transparent",
                            opacity: 0.85,
                          }}
                        />
                      ))}
                    </div>
                    <div style={{ position: "absolute", right: 8, bottom: 6, color: pal.tinte, fontSize: 9, letterSpacing: ".1em" }}>
                      {NOMBRE_TERRENO[muestra.tema.terreno].toUpperCase()} · {muestra.objetos.length} OBJ · {muestra.reglas.length} REGLAS
                    </div>
                  </div>
                  <span className={`vg-est-nivel${p.nivel === 2 ? " n2" : ""}`}>NIVEL {p.nivel}</span>
                  <h3>{p.nombre}</h3>
                  <p className="lema">{p.lema}</p>
                  <p style={{ marginTop: 5 }}>{p.detalle}</p>
                </button>
              );
            })}
          </div>

          <div className="vg-est-fila" style={{ marginTop: 14, flexWrap: "wrap" }}>
            <button className="vg-est-btn" onClick={() => entradaJson.current?.click()}>{t.importJson}</button>
            <a className="vg-est-btn" href="/estudio/galeria">{t.gallery} →</a>
            <input
              ref={entradaJson}
              type="file"
              accept="application/json,.json"
              hidden
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) void importar(f);
                e.target.value = "";
              }}
            />
          </div>

          {biblioteca.length > 0 && (
            <>
              <div className="vg-est-titulo">{t.yourWorlds}</div>
              <div className="vg-est-plantillas">
                {biblioteca.map((m) => (
                  <div key={m.id} className="vg-est-card" style={{ cursor: "default" }}>
                    <h3 style={{ marginTop: 0 }}>{m.nombre}</h3>
                    <p>{NOMBRE_TERRENO[m.tema.terreno]} · {m.objetos.length} objetos · {m.reglas.length} reglas</p>
                    <div className="vg-est-fila" style={{ marginTop: 8 }}>
                      <button className="vg-est-btn mini" onClick={() => { setMundo(m); setPila(pilaNueva()); setSeleccion({ tipo: "mundo", id: "" }); }}>{t.openWorld}</button>
                      <button
                        className="vg-est-btn mini peligro"
                        onClick={() => {
                          try {
                            setBiblioteca(borrarMundo(localStorage, m.id));
                          } catch {
                            setBloqueado(true);
                          }
                        }}
                      >
                        {t.delete}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          {bloqueado && <div className="vg-est-error" style={{ marginTop: 12 }}>{t.storageFail}</div>}
          <p className="vg-est-nota" style={{ marginTop: 16 }}>{t.limits}</p>
        </div>
      </div>
    );
  }

  // ── el estudio ─────────────────────────────────────────────
  return (
    <div className="vg-est">
      <header className="vg-est-top">
        <span className="vg-est-marca">VANGUARD<small>ESTUDIO · {mundo.objetos.length}/{MAX_OBJETOS}</small></span>
        <input
          className="vg-est-input vg-est-crece"
          value={mundo.nombre}
          maxLength={40}
          aria-label={t.name}
          onChange={(e) => editar((m) => { m.nombre = e.target.value; })}
          style={{ maxWidth: 260 }}
        />
        <button className="vg-est-btn" onClick={deshacerCambio} disabled={pila.antes.length === 0} title={t.undo} aria-label={t.undo}>↶</button>
        <button className="vg-est-btn" onClick={rehacerCambio} disabled={pila.despues.length === 0} title={t.redo} aria-label={t.redo}>↷</button>
        <button className="vg-est-btn" onClick={guardarAhora}>{t.save}</button>
        <button
          className={`vg-est-btn ${modo === "probar" ? "activo" : ""}`}
          onClick={() => {
            if (modo === "probar") return setModo("editar");
            setModo("probar");
            marcar("probar");
          }}
        >
          {modo === "probar" ? t.stop : `▶ ${t.play}`}
        </button>
        <button className="vg-est-btn principal" onClick={() => setPublicando(true)}>{t.publish}</button>
        <span className="vg-est-nota" style={{ marginLeft: 4 }}>
          {bloqueado ? t.unsaved : guardado ? `${t.saved} · ${guardado}` : t.autosave}
        </span>
      </header>

      {bloqueado && <div role="alert" className="vg-est-error" style={{margin:"8px 12px",fontSize:16,lineHeight:1.5}}>{t.storageFail}</div>}
      {aviso && (
        <div className="vg-est-hud" style={{ margin: "8px 12px 0" }}>
          <span className="vg-est-msg">{aviso}</span>
        </div>
      )}

      <div className="vg-est-body">
        {/* ── riel de herramientas ── */}
        <aside className="vg-est-rail">
          <div className="vg-est-titulo">{t.tools}</div>
          <div className="vg-est-lib">
            <button
              className="vg-est-tool"
              aria-pressed={herramienta === "seleccionar"}
              onClick={() => setHerramienta("seleccionar")}
            >
              <svg viewBox="0 0 100 100" aria-hidden>
                <path d="M28 18l44 34-20 3 11 22-11 6-11-23-13 15z" fill="#d7e2f0" />
              </svg>
              {t.select}
            </button>
            <button
              className="vg-est-tool"
              aria-pressed={herramienta === "personaje"}
              onClick={() => setHerramienta("personaje")}
            >
              <svg viewBox="0 0 100 100" aria-hidden>
                <circle cx="50" cy="36" r="17" fill="#f6c453" />
                <path d="M32 92V62a18 18 0 0 1 36 0v30z" fill="#f6c453" opacity=".8" />
              </svg>
              {t.character}
            </button>
          </div>

          <div className="vg-est-titulo">{t.library}</div>
          <div className="vg-est-lib">
            {TIPOS_OBJETO.map((tipo) => (
              <button
                key={tipo}
                className="vg-est-tool"
                aria-pressed={herramienta === tipo}
                onClick={() => setHerramienta(tipo)}
                title={ICONO[tipo]}
              >
                <FormaObjeto tipo={tipo} color={tipo === "agua" ? "#2b6cb0" : tipo === "puerta" || tipo === "cofre" ? "#c99a2e" : tipo === "arbol" ? "#2f855a" : "#94a3b8"} escala={1} />
                {ICONO[tipo]}
              </button>
            ))}
          </div>

          <div className="vg-est-titulo">{t.terrain}</div>
          <div className="vg-est-lib">
            {(Object.keys(NOMBRE_TERRENO) as (keyof typeof NOMBRE_TERRENO)[]).map((terreno) => (
              <button
                key={terreno}
                className="vg-est-tool"
                aria-pressed={mundo.tema.terreno === terreno}
                onClick={() => { editar((m) => { m.tema.terreno = terreno; }); marcar("terreno"); }}
                title={NOMBRE_TERRENO[terreno]}
                style={{ borderBottom: `3px solid ${PALETAS[terreno].tinte}` }}
              >
                <span style={{ width: 20, height: 20, borderRadius: 4, background: PALETAS[terreno].base, display: "block" }} />
                {NOMBRE_TERRENO[terreno].slice(0, 5)}
              </button>
            ))}
          </div>

          <div className="vg-est-titulo">{t.ambience}</div>
          <label className="vg-est-label">{t.hour} · {String(mundo.tema.hora).padStart(2, "0")}:00</label>
          <input
            type="range" min={0} max={23} className="vg-est-range"
            value={mundo.tema.hora}
            onChange={(e) => { editar((m) => { m.tema.hora = Number(e.target.value); }); marcar("terreno"); }}
          />
          <label className="vg-est-label">{t.fog} · {mundo.tema.niebla}%</label>
          <input
            type="range" min={0} max={100} className="vg-est-range"
            value={mundo.tema.niebla}
            onChange={(e) => editar((m) => { m.tema.niebla = Number(e.target.value); })}
          />
          <label className="vg-est-label">{t.accent}</label>
          <input
            type="color" className="vg-est-color" value={`#${mundo.tema.acento}`}
            onChange={(e) => editar((m) => { m.tema.acento = e.target.value.replace("#", ""); })}
          />

          <div className="vg-est-titulo">{t.tutorial}</div>
          <div className="vg-est-tutorial">
            {TUTORIAL.map((paso, i) => (
              <div key={paso.clave} className={`vg-est-paso${hechos[paso.clave] ? " hecho" : ""}`}>
                <span aria-hidden>{hechos[paso.clave] ? "✓" : "○"}</span>
                <span><b>{i + 1}. {paso.titulo}</b><br />{paso.pista}</span>
              </div>
            ))}
          </div>
        </aside>

        {/* ── escenario ── */}
        <main className="vg-est-stage">
          {modo === "probar" ? (
            <Reproductor mundo={mundo} t={t} vista3d={vista3d && activo} idioma={idioma} onSalir={() => setModo("editar")} />
          ) : (
            <>
              <div className="studio-view"><button type="button" className="vg-est-btn" aria-pressed={!vista3d} onClick={()=>setVista3d(false)}>{st.view2d}</button><button type="button" className="vg-est-btn" aria-pressed={vista3d} onClick={()=>setVista3d(true)}>{st.view3d}</button></div>
              <Tablero
                vista3d={vista3d && activo} idioma={idioma}
                mundo={mundo}
                estado={null}
                modo="editar"
                herramienta={herramienta}
                seleccion={seleccion.tipo === "objeto" ? seleccion.id : ""}
                onCasilla={pisar}
                onObjeto={(id) => { setSeleccion({ tipo: "objeto", id }); setPanel("props"); }}
                onPersonaje={() => { setSeleccion({ tipo: "personaje", id: mundo.personajes[0]?.id ?? "" }); setPanel("props"); marcar("personaje"); }}
              />
              <div className="vg-est-hud">
                <span>{NOMBRE_TERRENO[mundo.tema.terreno]} · {mundo.tema.hora}:00 · {t.fog.toLowerCase()} {mundo.tema.niebla}%</span>
                <span style={{ flex: 1 }} />
                <span>{mundo.objetos.length} obj · {mundo.reglas.length} {t.rule.toLowerCase()} · {mundo.variables.length} {t.points.toLowerCase()}</span>
                <span className="vg-est-msg">{herramienta === "seleccionar" ? t.select : herramienta === "personaje" ? t.character : ICONO[herramienta as TipoObjeto]}</span>
              </div>
              <div className="vg-est-fila" style={{ marginTop: 8, flexWrap: "wrap" }}>
                <button className="vg-est-btn mini" onClick={exportar}>{t.exportJson}</button>
                <button className="vg-est-btn mini" onClick={() => entradaJson.current?.click()}>{t.importJson}</button>
                <button className="vg-est-btn mini" onClick={() => { setMundo(null); setPublicado(""); setHechos({}); }}>{t.template}</button>
                <a className="vg-est-btn mini" href="/estudio/galeria">{t.gallery}</a>
                <input
                  ref={entradaJson} type="file" accept="application/json,.json" hidden
                  onChange={(e) => { const f = e.target.files?.[0]; if (f) void importar(f); e.target.value = ""; }}
                />
              </div>
            </>
          )}
        </main>

        {/* ── panel derecho ── */}
        <aside className="vg-est-panel">
          <Explorador mundo={mundo} seleccion={seleccion} t={st} onSeleccion={s=>{setSeleccion(s);setPanel("props");}} onMover={(id,x,y)=>{if(x<0||y<0||x>=LADO||y>=LADO){setAviso(st.move+": 1–"+LADO);return;}if(mundo.objetos.some(o=>o.id!==id&&o.x===x&&o.y===y)){setAviso(st.occupied);return;}editar(m=>{moverPieza(m,id,x,y);});}} />
          <div className="vg-est-tabs">
            <button className="vg-est-btn" aria-pressed={panel === "props"} onClick={() => setPanel("props")}>{t.props}</button>
            <button className="vg-est-btn" aria-pressed={panel === "logica"} onClick={() => setPanel("logica")}>{t.logic}</button>
            <button className="vg-est-btn" aria-pressed={panel === "historial"} onClick={() => setPanel("historial")}>{t.history}</button>
          </div>

          {panel === "props" && (
            <Propiedades
              mundo={mundo}
              seleccion={seleccion}
              t={t}
              onMundo={editar}
              onEliminar={() => {
                if (seleccion.tipo !== "objeto") return;
                editar((m) => { quitarPieza(m, seleccion.id); });
                setSeleccion({ tipo: "mundo", id: "" });
              }}
              onDuplicar={() => {
                if (seleccion.tipo !== "objeto") return;
                if(mundo.objetos.length >= MAX_OBJETOS){setAviso(st.limit);return;}
                editar(m=>{duplicarPieza(m,seleccion.id);});
              }}
            />
          )}

          {panel === "logica" && <Logica mundo={mundo} t={t} onMundo={editar} />}

          {panel === "historial" && (
            <div>
              <div className="vg-est-titulo">{t.versions} · {versiones.length}/8</div>
              {versiones.length === 0 && <p className="vg-est-nota">{t.noVersions}</p>}
              <div className="vg-est-lista">
                {versiones.map((v, i) => (
                  <button
                    key={`${v.fecha}-${i}`}
                    className="vg-est-tarjeta version"
                    onClick={() => {
                      const recuperado = mundoDeVersion(v);
                      if (!recuperado) return setAviso(t.publishFail);
                      setPila((p) => empujar(p, mundo));
                      setMundo(recuperado);
                      setAviso(t.restore);
                    }}
                  >
                    <b>{v.nombre}</b> · {new Date(v.fecha).toLocaleString()}
                    <br />
                    <span className="vg-est-nota">{t.restore} →</span>
                  </button>
                ))}
              </div>
              <button className="vg-est-btn" style={{ width: "100%", marginTop: 8 }} onClick={guardarAhora}>
                {t.save} + {t.versions.toLowerCase()}
              </button>
              <div className="vg-est-titulo">{t.yourWorlds}</div>
              {biblioteca.length === 0 && <p className="vg-est-nota">{t.emptyWorlds}</p>}
              <div className="vg-est-lista">
                {biblioteca.map((m) => (
                  <button
                    key={m.id}
                    className="vg-est-tarjeta version"
                    onClick={() => { setMundo(m); setPila(pilaNueva()); setSeleccion({ tipo: "mundo", id: "" }); }}
                  >
                    <b>{m.nombre}</b>
                    <br />
                    <span className="vg-est-nota">{m.objetos.length} obj · {new Date(m.actualizado).toLocaleDateString()}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </aside>
      </div>

      {publicando && (
        <Publicar
          mundo={mundo}
          t={t}
          autorInicial={autor}
          onCerrar={() => setPublicando(false)}
          onPublicado={(id) => {
            setPublicando(false);
            setPublicado(id);
            marcar("publicar");
          }}
        />
      )}
    </div>
  );
}

/** El idioma del documento, si la casa lo tiene puesto. */
export function idiomaDeLaCasa(): IdiomaEstudio {
  if (typeof document === "undefined") return "es";
  const lang = (document.documentElement.lang || "es").slice(0, 2).toLowerCase();
  return (lang in TEXTOS ? lang : "es") as IdiomaEstudio;
}
