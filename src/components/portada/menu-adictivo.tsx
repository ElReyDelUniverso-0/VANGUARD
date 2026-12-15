"use client";

import { useRef, useState, type MouseEvent } from "react";
import Link from "next/link";
import { MODULOS_PUBLICOS } from "./modulos";
import "./menu-adictivo.css";

const FILTROS = [
  { id: "todos", label: "Todos", modulos: [] },
  { id: "novedades", label: "Novedades", modulos: ["redaccion", "critica"] },
  { id: "conflictos", label: "Conflictos y defensa", modulos: ["redaccion", "mundo", "gobierno"] },
  { id: "inteligencia", label: "Inteligencia y ciencia", modulos: ["saber", "mundo", "aliens", "gobierno"] },
  { id: "datos", label: "Datos y satélites", modulos: ["mundo", "finanzas", "mapa-casa"] },
  { id: "juego", label: "Juego y medios", modulos: ["casa", "redaccion", "morbo", "critica", "studio"] },
];

const SIGNOS: Record<string, string> = {
  redaccion: "M4 4h12v12H4z M7 7h6 M7 10h6 M7 13h4",
  mundo: "M10 2a8 8 0 1 0 0 16 8 8 0 0 0 0-16z M2 10h16 M10 2c5 4 5 12 0 16 M10 2c-5 4-5 12 0 16",
  saber: "m10 2 2.2 5.8L18 10l-5.8 2.2L10 18l-2.2-5.8L2 10l5.8-2.2z",
  casa: "m2 9 8-6 8 6 M4 8v8h12V8 M8 16v-5h4v5",
};

export function BotonMenuAdictivo() {
  const [filtro, setFiltro] = useState("todos");
  const [abierto, setAbierto] = useState(false);
  const dialogo = useRef<HTMLDialogElement>(null);
  const boton = useRef<HTMLButtonElement>(null);
  const cerrar = useRef<HTMLButtonElement>(null);
  const pulsadoFuera = useRef(false);
  const categoria = FILTROS.find((c) => c.id === filtro);
  const modulos = MODULOS_PUBLICOS.filter((m) => filtro === "todos" || categoria?.modulos.includes(m.id));

  function abrir() {
    const panel = dialogo.current;
    if (!panel || panel.open) return;
    setFiltro("todos");
    panel.showModal();
    setAbierto(true);
    cerrar.current?.focus();
  }

  function cerrarMenu() { dialogo.current?.close(); }
  function navegar(event: MouseEvent<HTMLAnchorElement>) {
    if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) cerrarMenu();
  }

  function sorprender() {
    const puertas = MODULOS_PUBLICOS.flatMap((m) => m.pestanas.map((p) => p.href));
    const destino = puertas[Math.floor(Math.random() * puertas.length)];
    if (destino) window.location.assign(destino);
  }

  return (
    <>
      <button ref={boton} type="button" aria-label="Índice" className="vg-atlas-trigger" onClick={abrir}
        aria-haspopup="dialog" aria-expanded={abierto} aria-controls="vg-indice-clasico">
        <svg viewBox="0 0 20 20" width="17" height="17" aria-hidden="true" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="1.5">
          <path d="M3 5h14M3 10h10M3 15h14" /><path d="M16 8v4m-2-2h4" />
        </svg>
        <span>ÍNDICE</span>
      </button>
      <dialog ref={dialogo} id="vg-indice-clasico" className="vg-atlas-menu" aria-labelledby="vg-indice-titulo"
        onClose={() => { setAbierto(false); boton.current?.focus(); }}
        onPointerDown={(e) => { pulsadoFuera.current = e.target === e.currentTarget; }}
        onClick={(e) => { if (pulsadoFuera.current && e.target === e.currentTarget) cerrarMenu(); }}>
        <div className="vg-atlas-frame">
          <header className="vg-atlas-head">
            <div><p>VANGUARD / NAVEGACIÓN</p><h2 id="vg-indice-titulo">El índice de la casa</h2>
              <span>{MODULOS_PUBLICOS.length} módulos y sus salas, en un solo lugar.</span></div>
            <button type="button" ref={cerrar} className="vg-atlas-close" onClick={cerrarMenu} aria-label="Cerrar índice">×</button>
          </header>
          <div className="vg-atlas-body">
            <div className="vg-atlas-filters" role="group" aria-label="Filtrar módulos">
              {FILTROS.map((c) => <button type="button" key={c.id} aria-pressed={filtro === c.id} onClick={() => setFiltro(c.id)}>{c.label}</button>)}
            </div>
            <div className="vg-atlas-grid" aria-label="Módulos">
              {modulos.map((m) => (
                <article key={m.id} className="vg-atlas-card" data-modulo={m.id}>
                  <Link href={m.nav} onClick={navegar} className="vg-atlas-door">
                    <svg viewBox="0 0 20 20" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={SIGNOS[m.id] ?? SIGNOS.saber} /></svg>
                    <span><small>{m.corto}</small><strong>{m.nombre}</strong></span><span aria-hidden="true">↗</span>
                  </Link>
                  <p>{m.lema}</p>
                  <div className="vg-atlas-links">
                    {m.pestanas.slice(0, 4).map((p) => <Link key={p.href} href={p.href} onClick={navegar}>{p.label}</Link>)}
                  </div>
                  {m.pestanas.length > 4 && <details><summary>Ver {m.pestanas.length - 4} salas más</summary>
                    <div className="vg-atlas-links">{m.pestanas.slice(4).map((p) => <Link key={p.href} href={p.href} onClick={navegar}>{p.label}</Link>)}</div>
                  </details>}
                </article>
              ))}
            </div>
            <footer className="vg-atlas-foot">
              <button type="button" onClick={() => { cerrarMenu(); window.dispatchEvent(new CustomEvent("abrir-guia-vanguard")); }}>Guía visual <span aria-hidden="true">↗</span></button>
              <button type="button" onClick={sorprender}>Sorpréndeme <span aria-hidden="true">✦</span></button>
            </footer>
          </div>
        </div>
      </dialog>
    </>
  );
}
