"use client";

import { useEffect, useMemo, useRef, useState, type ChangeEvent } from "react";
import { CLAVE, MAX_BYTES, MAX_PIEZAS, ErrorTaller, TIPOS, borrarProyecto, duracion, guardarProyecto, idNuevo, importarProyecto, leerBiblioteca, piezaNueva, proyectoNuevo, validarProyecto, type Pieza, type Proyecto, type TipoPieza } from "@/lib/taller/modelo";
import { TEXTOS, type ClaveTexto, type IdiomaTaller } from "@/lib/taller/idiomas";
import { descargar, formatoVideo, grabarProyecto, htmlProyecto, nombreArchivo, pngPieza, svgPieza } from "@/lib/taller/exportar";
import { CLAVE_PUENTE, prepararJuego } from "@/lib/taller/puente-juegos";
import { cargarImagenesProyecto, normalizarImagen } from "@/lib/taller/imagenes";
import "./taller.css";

type Historia = { presente: Proyecto | null; antes: Proyecto[]; despues: Proyecto[] };
const VACIO: Historia = { presente: null, antes: [], despues: [] };
const AYUDA: Record<TipoPieza, ClaveTexto> = { portada: "coverHelp", personaje: "characterHelp", modulo: "moduleHelp", herramienta: "toolHelp", juego: "gameHelp", video: "videoHelp" };
const ICONOS: Record<TipoPieza, string> = { portada: "◩", personaje: "◉", modulo: "▦", herramienta: "⌘", juego: "✣", video: "▷" };

export function Taller({ idioma = "es" }: { idioma?: IdiomaTaller }) {
  const t = TEXTOS[idioma];
  const [historia, setHistoria] = useState<Historia>(VACIO);
  const proyecto = historia.presente;
  const [biblioteca, setBiblioteca] = useState<Proyecto[]>([]);
  const [seleccion, setSeleccion] = useState("");
  const [aviso, setAviso] = useState<{ clave: ClaveTexto; error: boolean } | null>(null);
  const [bloqueado, setBloqueado] = useState(false);
  const [listo, setListo] = useState(false);
  const [completa, setCompleta] = useState(false);
  const [guardado, setGuardado] = useState("");
  const version = useRef<string | null>(null);
  const [grabando, setGrabando] = useState(false);
  const [guardando, setGuardando] = useState(false);
  const [puedeVideo, setPuedeVideo] = useState(false);
  const [cargandoImagen, setCargandoImagen] = useState(false);
  const entradaImagen = useRef<HTMLInputElement>(null);
  const [exportando, setExportando] = useState(false);
  const cancelacion = useRef<(() => void) | null>(null);
  const vivo = useRef(true);
  const entradaArchivo = useRef<HTMLInputElement>(null);
  const pieza = proyecto?.piezas.find((p) => p.id === seleccion) ?? proyecto?.piezas[0];
  const sucio = !!proyecto && JSON.stringify(proyecto) !== guardado;
  const error = (e: unknown) => setAviso({ clave: e instanceof ErrorTaller ? e.codigo : "exportError", error: true });

  useEffect(() => {
    vivo.current = true;
    try { setBiblioteca(leerBiblioteca(localStorage)); } catch (e) { setBloqueado(true); error(e); }
    setPuedeVideo(!!formatoVideo()); setListo(true);
    const refrescar = (e: StorageEvent) => { if (e.key === CLAVE || e.key === null) { try { setBiblioteca(leerBiblioteca(localStorage)); } catch (err) { setBloqueado(true); error(err); } } };
    window.addEventListener("storage", refrescar);
    return () => { vivo.current = false; cancelacion.current?.(); window.removeEventListener("storage", refrescar); };
  }, []);
  useEffect(() => {
    if (!sucio) return;
    const salir = (e: BeforeUnloadEvent) => { e.preventDefault(); e.returnValue = ""; };
    window.addEventListener("beforeunload", salir); return () => window.removeEventListener("beforeunload", salir);
  }, [sucio]);

  const puedeCambiar = () => !sucio || window.confirm(t.discard);
  function abrir(p: Proyecto, revision: string | null) {
    setHistoria({ presente: p, antes: [], despues: [] }); setSeleccion(p.piezas[0].id); version.current = revision;
    setGuardado(revision ? JSON.stringify(p) : ""); setAviso(null);
  }
  function editar(fn: (p: Proyecto) => Proyecto) {
    setHistoria((h) => h.presente ? { presente: fn(h.presente), antes: [...h.antes.slice(-29), h.presente], despues: [] } : h);
    setAviso(null);
  }
  function editarPieza(cambio: Partial<Pieza>) { if (pieza) editar((p) => ({ ...p, piezas: p.piezas.map((v) => v.id === pieza.id ? { ...v, ...cambio } : v) })); }
  function nueva(tipo: TipoPieza) {
    if (!puedeCambiar()) return;
    abrir(proyectoNuevo(t.untitled, piezaNueva(tipo, t[tipo], t.seed, [1, 2, 3, 4].map((n) => `${t.option} ${n}`))), null);
  }
  function anadir(tipo: TipoPieza) {
    if (!proyecto) { nueva(tipo); return; }
    if (proyecto.piezas.length >= MAX_PIEZAS) { error(new ErrorTaller("pieceLimit")); return; }
    const v = piezaNueva(tipo, t[tipo], t.seed, [1, 2, 3, 4].map((n) => `${t.option} ${n}`));
    editar((p) => ({ ...p, piezas: [...p.piezas, v] })); setSeleccion(v.id);
  }
  function mover(delta: number) {
    if (!pieza) return;
    editar((p) => { const a = p.piezas.slice(); const i = a.findIndex((v) => v.id === pieza.id); const j = i + delta; if (j < 0 || j >= a.length) return p; [a[i], a[j]] = [a[j], a[i]]; return { ...p, piezas: a }; });
  }
  function duplicar() {
    if (!pieza || !proyecto) return;
    if (proyecto.piezas.length >= MAX_PIEZAS) { error(new ErrorTaller("pieceLimit")); return; }
    const copia = { ...pieza, id: idNuevo(), opciones: [...pieza.opciones], enlaces: pieza.enlaces.map((e) => ({ ...e })) };
    try { validarProyecto({ ...proyecto, piezas: [...proyecto.piezas, copia] }); } catch (e) { error(e); return; }
    editar((p) => ({ ...p, piezas: [...p.piezas, copia] })); setSeleccion(copia.id);
  }
  async function guardar() {
    if (!proyecto || bloqueado || guardando) return;
    setGuardando(true);
    const escribir = () => {
      const lista = guardarProyecto(localStorage, proyecto, version.current); const actualizado = lista.find((v) => v.id === proyecto.id)!;
      setBiblioteca(lista); version.current = actualizado.actualizado; setGuardado(JSON.stringify(actualizado)); setHistoria((h) => ({ ...h, presente: actualizado })); setAviso({ clave: "saved", error: false });
    };
    try {
      if (navigator.locks) await navigator.locks.request("vanguard-taller-storage", escribir); else escribir();
    } catch (e) { error(e); } finally { if (vivo.current) setGuardando(false); }
  }
  function cargar(id: string) {
    if (!puedeCambiar()) return;
    try { const lista = leerBiblioteca(localStorage); setBiblioteca(lista); const encontrado = lista.find((v) => v.id === id); if (!encontrado) throw new ErrorTaller("conflict"); abrir(encontrado, encontrado.actualizado); } catch (e) { error(e); }
  }
  async function eliminar(p: Proyecto) {
    if (!window.confirm(t.confirmDelete) || (proyecto?.id === p.id && !puedeCambiar())) return;
    const borrar = () => { const lista = borrarProyecto(localStorage, p.id, p.actualizado); setBiblioteca(lista); if (proyecto?.id === p.id) { setHistoria(VACIO); setGuardado(""); version.current = null; } setAviso(null); };
    try { if (navigator.locks) await navigator.locks.request("vanguard-taller-storage", borrar); else borrar(); } catch (e) { error(e); }
  }
  async function importar(e: ChangeEvent<HTMLInputElement>) {
    const archivo = e.target.files?.[0]; e.target.value = "";
    if (!archivo || !puedeCambiar() || cargandoImagen) return;
    setCargandoImagen(true);
    try {
      if (archivo.size > MAX_BYTES) throw new ErrorTaller("tooLarge");
      const p = importarProyecto(await archivo.text());
      await cargarImagenesProyecto(p);
      if (!vivo.current) return;
      abrir({ ...p, id: idNuevo(), actualizado: new Date().toISOString() }, null);
    } catch (err) { if (vivo.current) error(err); } finally { if (vivo.current) setCargandoImagen(false); }
  }
  function continuarJuego() {
    if (!proyecto || sucio) return;
    try {
      const entrega = prepararJuego(proyecto);
      sessionStorage.setItem(CLAVE_PUENTE, JSON.stringify(entrega));
      window.location.assign("/sala/taller");
    } catch (e) { error(e instanceof ErrorTaller ? e : new ErrorTaller("storageError")); }
  }
  async function importarImagen(e: ChangeEvent<HTMLInputElement>) {
    const archivo = e.target.files?.[0]; e.target.value = "";
    if (!archivo || !proyecto || !pieza || cargandoImagen) return;
    setCargandoImagen(true); setAviso(null);
    try {
      const imagen = await normalizarImagen(archivo);
      if (!vivo.current) return;
      // Validar el conjunto ANTES de reemplazar una imagen o historia anterior.
      validarProyecto({ ...proyecto, piezas: proyecto.piezas.map((p) => p.id === pieza.id ? { ...p, imagen } : p) });
      editarPieza({ imagen });
    } catch (e) { if (vivo.current) error(e); }
    finally { if (vivo.current) setCargandoImagen(false); }
  }
  function emitir(tipo: "json" | "html" | "svg") {
    if (!proyecto || !pieza) return;
    try {
      const nombre = nombreArchivo(tipo === "svg" ? pieza.titulo : proyecto.nombre);
      const texto = tipo === "json" ? JSON.stringify(validarProyecto(proyecto), null, 2) : tipo === "html" ? htmlProyecto(proyecto, t, idioma) : svgPieza(pieza);
      descargar(new Blob([texto], { type: tipo === "json" ? "application/json" : tipo === "html" ? "text/html;charset=utf-8" : "image/svg+xml;charset=utf-8" }), `${nombre}.${tipo}`);
      setAviso({ clave: "downloaded", error: false });
    } catch (e) { error(e); }
  }
  async function png() {
    if (!pieza) return; setExportando(true);
    try { const blob = await pngPieza(pieza); if (vivo.current) { descargar(blob, nombreArchivo(pieza.titulo) + ".png"); setAviso({ clave: "downloaded", error: false }); } } catch (e) { if (vivo.current) error(e); }
    finally { if (vivo.current) setExportando(false); }
  }
  async function video() {
    if (!proyecto) return;
    try {
      const proceso = grabarProyecto(proyecto); cancelacion.current = proceso.cancelar; setGrabando(true); setAviso(null);
      const blob = await proceso.promesa;
      if (blob && vivo.current) { descargar(blob, nombreArchivo(proyecto.nombre) + ".webm"); setAviso({ clave: "downloaded", error: false }); }
    } catch (e) { if (vivo.current) setAviso({ clave: e instanceof Error && ["unsupported", "limitVideo"].includes(e.message) ? e.message as ClaveTexto : "exportError", error: true }); }
    finally { cancelacion.current = null; if (vivo.current) setGrabando(false); }
  }
  const { html, errorProyecto } = useMemo(() => { if (!proyecto) return { html: "", errorProyecto: null }; try { return { html: htmlProyecto(proyecto, t, idioma, true, Math.max(0, proyecto.piezas.findIndex((v) => v.id === seleccion))), errorProyecto: null }; } catch (e) { return { html: "", errorProyecto: e instanceof ErrorTaller ? e.codigo : "invalid" as const }; } }, [proyecto, t, idioma, seleccion]);
  const indice = proyecto && pieza ? proyecto.piezas.findIndex((v) => v.id === pieza.id) : 0;
  const urlImportar = <><button type="button" onClick={() => entradaArchivo.current?.click()} disabled={!listo || grabando || guardando || cargandoImagen}>{t.import}</button><input ref={entradaArchivo} data-testid="import-file" type="file" accept="application/json,.json" onChange={importar} hidden /></>;

  return <div className="vt" lang={idioma}>
    <header className="vt-nav"><a href="/" aria-label={t.back} className="vt-brand"><span aria-hidden="true">◉</span> VANGUARD</a><a href="/creadores">{t.community} ↗</a></header>
    <main>
      <section className="vt-hero"><div><p className="vt-overline">VANGUARD / {t.title}</p><h1>{t.title}<span>.</span></h1><p className="vt-lead">{t.subtitle}</p><p>{t.intro}</p><span className="vt-local">● {t.local}</span></div><div className="vt-sculpture" aria-hidden="true"><div className="vt-orbit"/><span>✣</span><small>01 — ∞</small></div></section>
      <div className="vt-status" role="status" aria-live="polite">{grabando ? t.recording : cargandoImagen ? t.imageProcessing : aviso ? t[aviso.clave] : sucio ? t.dirty : ""}</div>
      {bloqueado && <div className="vt-recovery"><p>{t.corrupt}</p><button onClick={() => { try { descargar(new Blob([localStorage.getItem(CLAVE) ?? ""], { type: "text/plain" }), "vanguard-taller-recovery.txt"); } catch { error(new ErrorTaller("storageError")); } }}>{t.recover}</button><button onClick={() => { if (window.confirm(t.confirmReset)) { try { localStorage.removeItem(CLAVE); setBiblioteca([]); setBloqueado(false); version.current = null; setGuardado(""); setAviso(null); } catch { error(new ErrorTaller("storageError")); } } }}>{t.reset}</button></div>}
      <div className="vt-layout">
        <aside className="vt-library" aria-label={t.library}><div className="vt-section-title"><h2>{t.library}</h2><span>{biblioteca.length}/12</span></div><button className="vt-primary" onClick={() => { if (puedeCambiar()) { setHistoria(VACIO); setGuardado(""); setAviso(null); } }} disabled={grabando || guardando || cargandoImagen}>{t.new} ＋</button>{urlImportar}
          {!biblioteca.length && listo && !bloqueado && <p className="vt-muted">{t.empty}</p>}
          <ul>{biblioteca.map((p) => <li key={p.id}><button className={p.id === proyecto?.id ? "vt-current" : ""} onClick={() => cargar(p.id)} disabled={grabando || guardando || cargandoImagen}><strong>{p.nombre}</strong><small>{p.piezas.length} · {new Date(p.actualizado).toLocaleDateString(idioma)}</small></button><button className="vt-delete" aria-label={`${t.delete}: ${p.nombre}`} onClick={() => eliminar(p)} disabled={grabando || guardando || cargandoImagen}>×</button></li>)}</ul>
          <p className="vt-fine">{t.local}</p>
        </aside>
        <section className="vt-workspace" aria-label={t.title}>
          {!proyecto ? <div className="vt-start"><p className="vt-overline">01 / {t.new}</p><h2>{t.start}</h2><div className="vt-kinds">{TIPOS.map((tipo) => <button key={tipo} onClick={() => nueva(tipo)} disabled={!listo} data-testid={`new-${tipo}`}><span aria-hidden="true">{ICONOS[tipo]}</span><strong>{t[tipo]}</strong><small>{t[AYUDA[tipo]]}</small><b aria-hidden="true">↗</b></button>)}</div></div> : <>
            <fieldset disabled={grabando || guardando || cargandoImagen} className="vt-editor-fieldset"><div className="vt-toolbar"><label className="vt-project-name">{t.projectName}<input value={proyecto.nombre} maxLength={100} onChange={(e) => editar((p) => ({ ...p, nombre: e.target.value }))} /></label><div className="vt-actions"><button onClick={() => setCompleta(!completa)} aria-pressed={completa}>{completa ? t.simple : t.advanced}</button><button disabled={!historia.antes.length} onClick={() => setHistoria((h) => h.presente && h.antes.length ? { presente: h.antes[h.antes.length - 1], antes: h.antes.slice(0, -1), despues: [h.presente, ...h.despues] } : h)}>{t.undo}</button><button disabled={!historia.despues.length} onClick={() => setHistoria((h) => h.presente && h.despues.length ? { presente: h.despues[0], antes: [...h.antes, h.presente], despues: h.despues.slice(1) } : h)}>{t.redo}</button><button className="vt-primary" onClick={guardar} disabled={bloqueado || !html || !listo}>{t.save}</button></div></div>
            <div className="vt-piece-strip"><h2>{t.pieces} <small>{proyecto.piezas.length}/{MAX_PIEZAS}</small></h2><div role="group" aria-label={t.pieces}>{proyecto.piezas.map((p, i) => <button key={p.id} aria-pressed={pieza?.id === p.id} onClick={() => setSeleccion(p.id)}><span>{String(i + 1).padStart(2, "0")}</span> {ICONOS[p.tipo]} {p.titulo || t.emptyTitle}</button>)}</div><label className="vt-add">{t.add}<select aria-label={t.add} value="" onChange={(e) => { if (e.target.value) anadir(e.target.value as TipoPieza); }} disabled={proyecto.piezas.length >= MAX_PIEZAS}><option value="">＋</option>{TIPOS.map((tipo) => <option key={tipo} value={tipo}>{t[tipo]}</option>)}</select></label></div>
            {pieza && <div className="vt-editor-grid"><div className="vt-inspector" key={pieza.id}><p className="vt-overline">{t[pieza.tipo]} / {String(indice + 1).padStart(2, "0")}</p><label>{t.pieceTitle}<input value={pieza.titulo} maxLength={100} onChange={(e) => editarPieza({ titulo: e.target.value })}/></label><label>{t.body}<textarea aria-label={t.body} rows={5} value={pieza.texto} maxLength={2000} onChange={(e) => editarPieza({ texto: e.target.value })}/></label><label className="vt-color">{t.color}<input type="color" value={pieza.color} onChange={(e) => editarPieza({ color: e.target.value })}/><code>{pieza.color}</code></label>
              <fieldset className="vt-user-image"><legend>{t.imageLabel}</legend><p>{t.imageRights}</p><button type="button" onClick={() => entradaImagen.current?.click()}>{t.addImage}</button><input ref={entradaImagen} type="file" data-testid="image-file" accept="image/png,image/jpeg,image/webp" onChange={importarImagen} hidden/>{pieza.imagen && <button type="button" onClick={() => editarPieza({ imagen: undefined })}>{t.removeImage}</button>}<p>{t.imageHelp}</p></fieldset>
              {pieza.tipo === "juego" && <fieldset className="vt-game-fields"><legend>{t.answers}</legend>{pieza.opciones.map((o, i) => <label key={i}>{t.option} {i + 1}<input value={o} maxLength={100} onChange={(e) => editarPieza({ opciones: pieza.opciones.map((v, j) => j === i ? e.target.value : v) })}/></label>)}<label>{t.correct}<select value={pieza.correcta} onChange={(e) => editarPieza({ correcta: Number(e.target.value) })}>{pieza.opciones.map((_, i) => <option key={i} value={i}>{t.option} {i + 1}</option>)}</select></label></fieldset>}
              {pieza.tipo === "herramienta" && <fieldset><legend>{t.operation}</legend><select aria-label={t.operation} value={pieza.operacion} onChange={(e) => editarPieza({ operacion: e.target.value as Pieza["operacion"] })}>{["suma", "media", "producto"].map((op) => <option key={op} value={op}>{t[op as "suma"]}</option>)}</select><label>{t.fieldA}<input value={pieza.campoA} maxLength={60} onChange={(e) => editarPieza({ campoA: e.target.value })}/></label><label>{t.fieldB}<input value={pieza.campoB} maxLength={60} onChange={(e) => editarPieza({ campoB: e.target.value })}/></label></fieldset>}
              {(completa || pieza.tipo === "video") && <label>{t.seconds}<input type="number" min={1} max={15} value={pieza.segundos} onChange={(e) => editarPieza({ segundos: Math.max(1, Math.min(15, Number(e.target.value) || 1)) })}/></label>}
              {completa && <fieldset className="vt-links"><legend>{t.links}</legend>{pieza.enlaces.map((enlace, i) => <div key={i}><label>{t.linkLabel}<input value={enlace.etiqueta} maxLength={60} onChange={(e) => editarPieza({ enlaces: pieza.enlaces.map((v, j) => j === i ? { ...v, etiqueta: e.target.value } : v) })}/></label><label>{t.path}<input value={enlace.ruta} placeholder="/creadores" maxLength={160} onChange={(e) => editarPieza({ enlaces: pieza.enlaces.map((v, j) => j === i ? { ...v, ruta: e.target.value } : v) })}/></label><button onClick={() => editarPieza({ enlaces: pieza.enlaces.filter((_, j) => j !== i) })}>{t.remove}</button></div>)}<button disabled={pieza.enlaces.length >= 6} onClick={() => editarPieza({ enlaces: [...pieza.enlaces, { etiqueta: t.community, ruta: "/creadores" }] })}>{t.addLink}</button></fieldset>}
              <div className="vt-piece-actions"><button onClick={() => mover(-1)} disabled={indice === 0}>{t.up} ↑</button><button onClick={() => mover(1)} disabled={indice === proyecto.piezas.length - 1}>{t.down} ↓</button><button onClick={duplicar} disabled={proyecto.piezas.length >= MAX_PIEZAS}>{t.duplicate}</button><button onClick={() => { const restantes = proyecto.piezas.filter((v) => v.id !== pieza.id); editar((p) => ({ ...p, piezas: restantes })); setSeleccion(restantes[Math.min(indice, restantes.length - 1)].id); }} disabled={proyecto.piezas.length === 1}>{t.removePiece}</button></div>
            </div><div className="vt-stage"><div className="vt-section-title"><h2>{t.preview}</h2><span>{t[pieza.tipo]}</span></div><div className="vt-preview-art" style={{ background: pieza.color + "12" }}><img src={`data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgPieza(pieza))}`} alt={pieza.titulo || t.emptyTitle} width={1280} height={720}/></div>{html ? <iframe key={idioma} title={t.preview} srcDoc={html} sandbox="allow-scripts" referrerPolicy="no-referrer"/> : <p role="alert">{t[errorProyecto ?? "invalid"]}</p>}<details className="vt-capabilities"><summary>{t.capability}</summary><p>{t[AYUDA[pieza.tipo]]}</p></details></div></div>}
            </fieldset>
            <section className="vt-export" aria-label={t.json}><div><p className="vt-overline">02 / {t.html}</p><h2>{t.json}</h2><p className="vt-fine">{t.projectSize}: {Math.ceil(new TextEncoder().encode(JSON.stringify(proyecto, null, 2)).length / 1000)} / 300 KB</p></div><div className="vt-actions"><button onClick={() => emitir("json")} disabled={!html || grabando || cargandoImagen}>{t.json} ↓</button><button onClick={() => emitir("html")} disabled={!html || grabando || cargandoImagen}>{t.html} ↓</button><button onClick={() => emitir("svg")} disabled={!html || grabando || cargandoImagen}>{t.svg} ↓</button><button onClick={png} disabled={!html || exportando || grabando || cargandoImagen}>{t.png} ↓</button></div>{proyecto.piezas.some((v) => v.tipo === "juego") && <div className="vt-video-export"><div><strong>{t.gameEditor}</strong><p>{t.handoffHelp}</p></div><button onClick={continuarJuego} disabled={!html || sucio || grabando || guardando || cargandoImagen}>{t.handoff} ↗</button></div>}<div className="vt-video-export"><div><strong>{t.videoExport} · {duracion(proyecto)} s</strong><p>{t.videoNote}</p>{!puedeVideo && listo && <p>{t.unsupported}</p>}</div>{grabando ? <button onClick={() => cancelacion.current?.()}>{t.cancel}</button> : <button onClick={video} disabled={!puedeVideo || !html || cargandoImagen}>{t.videoExport} ●</button>}</div></section>
          </>}
        </section>
      </div>
      <section className="vt-existing"><p className="vt-overline">03 / VANGUARD</p><h2>{t.legacy}</h2><p>{t.legacyNote}</p><div>{[["/mapas/taller", "mapEditor"], ["/sala/taller", "gameEditor"], ["/sala/estudio", "videoEditor"], ["/sala/creador", "communityEditor"], ["/sala/arquitecto", "architecture"], ["/creadores", "community"]].map(([href, clave]) => <a href={href} key={href}>{t[clave as ClaveTexto]} <span aria-hidden="true">↗</span></a>)}</div></section>
    </main>
  </div>;
}
