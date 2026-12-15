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

const ACCESOS = [
  { id: "explorar", titulo: "Explorar", label: "Atlas de países", href: "/atlas", txt: "Encuentra un país y abre su ficha en Tierra.", alias: "países capitales geografía mapa atlas república dominicana" },
  { id: "aprender", titulo: "Aprender", label: "Academia Vanguard", href: "/academia", txt: "Elige un tema y empieza con una lección.", alias: "cursos lecciones estudiar clases" },
  { id: "crear", titulo: "Crear", label: "Vanguard Studio", href: "/estudio", txt: "Empieza con una plantilla y guarda en tu dispositivo.", alias: "estudio mundos juegos plantillas diseño proyectos" },
];
const normalizar = (texto: string) => texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const BUSCAR = (() => {
  const destinos = new Map<string, { href: string; label: string; contexto: string; clave: string; texto: string }>();
  function agregar(href: string, label: string, contexto: string, detalle = "") {
    const previo = destinos.get(href);
    const clave = normalizar(label);
    const texto = normalizar(`${label} ${contexto} ${href} ${detalle}`);
    if (previo) previo.texto += ` ${texto}`;
    else destinos.set(href, { href, label, contexto, clave, texto });
  }
  for (const acceso of ACCESOS) agregar(acceso.href, acceso.label, acceso.titulo, acceso.alias);
  agregar("/hoy", "La edición de hoy", "Noticias y fuentes", "noticias prensa actualidad");
  agregar("/empezar", "Guía para empezar", "Primeros pasos", "inicio ayuda");
  for (const modulo of MODULOS_PUBLICOS) {
    agregar(modulo.nav, modulo.nombre, "Módulo", modulo.lema);
    for (const sala of modulo.pestanas) agregar(sala.href, sala.label, modulo.corto, sala.txt);
  }
  return [...destinos.values()];
})();

const SIGNOS: Record<string, string> = {
  redaccion: "M4 4h12v12H4z M7 7h6 M7 10h6 M7 13h4",
  mundo: "M10 2a8 8 0 1 0 0 16 8 8 0 0 0 0-16z M2 10h16 M10 2c5 4 5 12 0 16 M10 2c-5 4-5 12 0 16",
  saber: "m10 2 2.2 5.8L18 10l-5.8 2.2L10 18l-2.2-5.8L2 10l5.8-2.2z",
  explorar: "M10 2a8 8 0 1 0 0 16 8 8 0 0 0 0-16z M13 7l-2 4-4 2 2-4z",
  aprender: "M2 4h5l3 2 3-2h5v11h-5l-3 2-3-2H2z M10 6v11",
  crear: "M10 2v16M2 10h16 M4 4l12 12 M16 4 4 16",
  casa: "m2 9 8-6 8 6 M4 8v8h12V8 M8 16v-5h4v5",
};

export function BotonMenuAdictivo() {
  const [filtro, setFiltro] = useState("todos");
  const [consulta, setConsulta] = useState("");
  const entrada = useRef<HTMLInputElement>(null);
  const [abierto, setAbierto] = useState(false);
  const dialogo = useRef<HTMLDialogElement>(null);
  const boton = useRef<HTMLButtonElement>(null);
  const cerrar = useRef<HTMLButtonElement>(null);
  const pulsadoFuera = useRef(false);
  const categoria = FILTROS.find((c) => c.id === filtro);
  const modulos = MODULOS_PUBLICOS.filter((m) => filtro === "todos" || categoria?.modulos.includes(m.id));

  const consultaNormal = normalizar(consulta).trim();
  const palabras = consultaNormal.split(/\s+/);
  const resultados = consultaNormal ? BUSCAR.filter((d) => palabras.every((p) => d.texto.includes(p)))
    .sort((a, b) => Number(b.clave.includes(consultaNormal)) - Number(a.clave.includes(consultaNormal))) : [];

  function abrir() {
    const panel = dialogo.current;
    if (!panel || panel.open) return;
    setFiltro("todos");
    setConsulta("");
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
          <path d="M3 5h14M3 10h14M3 15h14" />
        </svg>
        <span>Índice</span>
      </button>
      <dialog ref={dialogo} id="vg-indice-clasico" className="vg-atlas-menu" aria-label="El índice de la casa"
        onClose={() => { setAbierto(false); boton.current?.focus(); }}
        onPointerDown={(e) => { pulsadoFuera.current = e.target === e.currentTarget; }}
        onClick={(e) => { if (pulsadoFuera.current && e.target === e.currentTarget) cerrarMenu(); }}>
        <div className="vg-atlas-frame">
          <header className="vg-atlas-head">
            <div><p>VANGUARD / EXPLORA A TU RITMO</p><h2>¿Qué quieres hacer?</h2>
              <span>Elige un punto de partida o busca una herramienta.</span></div>
            <button type="button" ref={cerrar} className="vg-atlas-close" onClick={cerrarMenu} aria-label="Cerrar índice">×</button>
          </header>
          <div className="vg-atlas-body">
            <form className="vg-atlas-search" role="search" aria-label="Buscar dentro del índice" onSubmit={(e) => e.preventDefault()}>
              <label htmlFor="vg-indice-busqueda">Buscar una herramienta</label>
              <div className="vg-atlas-search-box">
                <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="8.5" cy="8.5" r="5"/><path d="m12 12 5 5"/></svg>
                <input id="vg-indice-busqueda" ref={entrada} type="search" placeholder="Atlas, cursos, Studio…" maxLength={80} autoComplete="off" value={consulta} onChange={(e) => setConsulta(e.target.value)} onKeyDown={(e) => { if (e.key === "Escape" && !e.nativeEvent.isComposing) { e.preventDefault(); cerrarMenu(); } }} />
                {consulta && <button type="button" onClick={() => { setConsulta(""); entrada.current?.focus(); }}>Limpiar</button>}
              </div>
              <p className="vg-atlas-sr" role="status">{consultaNormal ? `${resultados.length} destinos encontrados` : ""}</p>
            </form>
            {consultaNormal ? <section className="vg-atlas-resultados" aria-label="Resultados">
              <h3>{resultados.length ? "Resultados del menú" : "No encontramos ese destino"}</h3>
              {resultados.length ? <ul>{resultados.map((destino) => <li key={destino.href}>
                <Link href={destino.href} prefetch={false} onClick={navegar}><span>{destino.label}<small>{destino.contexto}</small></span><span aria-hidden="true">↗</span></Link>
              </li>)}</ul> : <p>Prueba con un nombre más corto, como «mapas», «cursos» o «Studio».</p>}
            </section> : <>
            <nav className="vg-atlas-start" aria-label="Caminos para empezar">
              {ACCESOS.map((acceso) => <Link href={acceso.href} prefetch={false} onClick={navegar} key={acceso.id} className={`vg-atlas-path vg-atlas-path-${acceso.id}`}>
                <svg viewBox="0 0 20 20" width="23" height="23" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinejoin="round" strokeLinecap="round"><path d={SIGNOS[acceso.id]}/></svg>
                <span><small>{acceso.titulo}</small><strong>{acceso.label}</strong><span>{acceso.txt}</span></span><b aria-hidden="true">↗</b>
              </Link>)}
            </nav>
            <div className="vg-atlas-section"><h3>Todo Vanguard</h3><Link href="/empezar" prefetch={false} onClick={navegar}>Guía para empezar <span aria-hidden="true">→</span></Link></div>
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
            </>}
          </div>
        </div>
      </dialog>
    </>
  );
}
