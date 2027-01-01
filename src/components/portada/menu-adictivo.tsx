"use client";

import { useEffect, useMemo, useRef, useState, type KeyboardEvent, type MouseEvent } from "react";
import Link from "next/link";
import { createPortal } from "react-dom";
import { MODULOS_PUBLICOS } from "./modulos";
import { crearBuscadorVanguard, type DestinoVanguard } from "./busqueda-vanguard";
import "./menu-adictivo.css";

const SECCIONES = [
  { id: "mirar", num: "01", label: "Noticias y análisis", bajada: "Entiende lo que pasa, escucha y contrasta.", modulos: ["redaccion", "critica"] },
  { id: "mundo", num: "02", label: "Mundo y datos", bajada: "Recorre países y encuentra herramientas prácticas.", modulos: ["mundo", "gobierno", "finanzas"] },
  { id: "saber", num: "03", label: "Aprendizaje y misterios", bajada: "Sigue tu curiosidad: ciencia, espacio y archivos.", modulos: ["saber", "aliens", "morbo"] },
  { id: "casa", num: "04", label: "Creación y comunidad", bajada: "Haz algo tuyo y orienta tu próxima visita.", modulos: ["studio", "casa", "mapa-casa"] },
];

const IDs_CON_SECCION = new Set(SECCIONES.flatMap(s => s.modulos));
const MODULOS_SIN_SECCION = MODULOS_PUBLICOS.filter(m => !IDs_CON_SECCION.has(m.id));
const CATALOGO = MODULOS_SIN_SECCION.length ? [...SECCIONES, {
  id: "nuevos", num: "05", label: "Más módulos", bajada: "Otros lugares para explorar.", modulos: MODULOS_SIN_SECCION.map(m => m.id),
}] : SECCIONES;

const ACCESOS = [
  { id: "hoy", titulo: "Infórmate", label: "Lee Hoy", href: "/hoy", txt: "Noticias con enlace a la fuente original.", alias: "edición noticias actualidad prensa titulares leer pasó pasando hoy fuentes resumen" },
  { id: "explorar", titulo: "Explorar", label: "Atlas de países", href: "/atlas", txt: "Encuentra un país y abre su ficha en Tierra.", alias: "países capitales geografía mapa atlas república dominicana rd" },
  { id: "aprender", titulo: "Aprender", label: "Academia Vanguard", href: "/academia", txt: "Elige un tema y empieza con una lección.", alias: "cursos lecciones estudiar clases aprender ciencia academia" },
  { id: "crear", titulo: "Crear", label: "Vanguard Studio", href: "/estudio", txt: "Empieza con una plantilla y guarda en tu dispositivo.", alias: "estudio mundos juegos juego videojuego videojuegos hacer construir crear plantillas diseño proyectos" },
];
// Estampas de ambiente: son decorativas y no sustituyen los nombres de sala.
const ESTAMPAS: Readonly<Partial<Record<string, string>>> = {
  "redaccion": "/arte/vanguard-sala-redaccion.webp",
  "mundo": "/arte/vanguard-sala-mundo.webp",
  "saber": "/arte/vanguard-sala-saber.webp",
  "casa": "/arte/vanguard-sala-casa.webp",
  "aliens": "/arte/vanguard-sala-aliens.webp",
  "gobierno": "/arte/vanguard-gobierno.webp",
  "morbo": "/arte/vanguard-sala-morbo.webp",
  "finanzas": "/arte/vanguard-sala-finanzas.webp",
  "mapa-casa": "/arte/vanguard-sala-mapa-casa.webp",
  "critica": "/arte/vanguard-critica.webp",
  "studio": "/arte/vanguard-sala-studio.webp",
};
const nombreSala = (sala: { href: string; label: string }) => sala.href === "/guerra-hoy" ? "Frentes hoy" : sala.label;
const SUGERENCIAS = ["Noticias", "Mapas", "Cursos", "Crear un juego"];
const PAGINA = 10;
const BUSCAR = (() => {
  const destinos = new Map<string, DestinoVanguard>();
  function agregar(destino: DestinoVanguard) {
    const previo = destinos.get(destino.href);
    if (previo) previo.aliases = `${previo.aliases ?? ""} ${destino.label} ${destino.aliases ?? ""}`;
    else destinos.set(destino.href, destino);
  }
  for (const a of ACCESOS) agregar({ href:a.href, label:a.label, contexto:a.titulo, descripcion:a.txt, aliases:a.alias, signo:a.id, principal:true });
  agregar({ href:"/empezar", label:"Guía para empezar", contexto:"Primeros pasos", descripcion:"Una orientación breve para tu primera visita.", aliases:"inicio ayuda tutorial guia nuevo", signo:"casa" });
  const lenguajeNatural: Record<string, string> = {
    "/aliens": "historias extraterrestres ovnis ufos vida alienigena espacio",
    "/gobierno": "documentos estado trámites información pública instituciones oficiales",
    "/divisas": "convertir monedas cambio divisas pesos dólares euros tasa",
    "/finanzas": "calcular vuelto porcentajes unidades interes descuentos cuentas",
    "/mapa": "todas salas secciones rutas modulos directorio sitio",
    "/critica": "verificar noticia falsa desinformación comprobar rumores afirmaciones fact check",
  };
  agregar({ href:"/#pc-guardados-titulo", label:"Tus favoritos en Vanguard", contexto:"Tu mesa de trabajo", descripcion:"Vuelve a lo que guardaste con la estrella en este dispositivo.", aliases:"mis favoritos guardados guardé biblioteca volver", signo:"casa", principal:true });
  for (const m of MODULOS_PUBLICOS) {
    agregar({ href:m.nav, label:m.nombre, contexto:"Módulo", descripcion:m.lema, aliases:lenguajeNatural[m.nav], signo:m.id });
    for (const sala of m.pestanas) agregar({ href:sala.href, label:nombreSala(sala), contexto:m.corto, descripcion:sala.txt, aliases:`${sala.label} ${lenguajeNatural[sala.href] ?? ""}`, signo:m.id });
  }
  return crearBuscadorVanguard([...destinos.values()]);
})();

const SIGNOS: Record<string, string> = {
  redaccion: "M4 4h12v12H4z M7 7h6 M7 10h6 M7 13h4",
  mundo: "M10 2a8 8 0 1 0 0 16 8 8 0 0 0 0-16z M2 10h16 M10 2c5 4 5 12 0 16 M10 2c-5 4-5 12 0 16",
  saber: "m10 2 2.2 5.8L18 10l-5.8 2.2L10 18l-2.2-5.8L2 10l5.8-2.2z",
  explorar: "M10 2a8 8 0 1 0 0 16 8 8 0 0 0 0-16z M13 7l-2 4-4 2 2-4z",
  aprender: "M2 4h5l3 2 3-2h5v11h-5l-3 2-3-2H2z M10 6v11",
  crear: "M10 2v16M2 10h16 M4 4l12 12 M16 4 4 16",
  hoy: "M1 10s4-5 9-5 9 5 9 5-4 5-9 5-9-5-9-5z M13 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0z",
  critica: "M10 2v15m-4-4h8M4 7h12M4 7 2 12h4L4 7zm12 0-2 5h4l-2-5zM6 18h8",
  aliens: "M5 16C-2 9 9-2 16 5s-4 18-11 11z M8 9h.1m4 3h.1M2 15c3 3 15-9 16-12",
  gobierno: "M2 7l8-4 8 4H2zm2 2v6m4-6v6m4-6v6m4-6v6M2 17h16",
  morbo: "M7 17v-3H5v-2a6 6 0 1 1 10 0v2h-2v3H7zm1 0v-2m4 2v-2M7 9h.2m5.6 0h.2m-3 3h.1",
  finanzas: "M3 16h14M4 13l4-4 3 2 5-6m-4 0h4v4",
  "mapa-casa": "M2 5l5-2 6 2 5-2v12l-5 2-6-2-5 2V5zm5-2v12m6-10v12",
  studio: "M10 2c3 4 1 6 5 7 4 3 2 9-4 9-6 0-9-5-5-9 0 3 4 3 4-7zm1 16c-3-1-3-4-1-6 0 2 3 2 1 6z",
  casa: "m2 9 8-6 8 6 M4 8v8h12V8 M8 16v-5h4v5",
};

export function BotonMenuAdictivo({ etiqueta = "Índice" }: { etiqueta?: string } = {}) {
  const [filtro, setFiltro] = useState("todos");
  const [consulta, setConsulta] = useState("");
  const [limite, setLimite] = useState(PAGINA);
  const entrada = useRef<HTMLInputElement>(null);
  const lista = useRef<HTMLUListElement>(null);
  const tituloCatalogo = useRef<HTMLHeadingElement>(null);
  const siguienteResultado = useRef<number | null>(null);
  const [abierto, setAbierto] = useState(false);
  const [montado, setMontado] = useState(false);
  useEffect(() => setMontado(true), []);
  const dialogo = useRef<HTMLDialogElement>(null);
  const boton = useRef<HTMLButtonElement>(null);
  const cerrar = useRef<HTMLButtonElement>(null);
  const pulsadoFuera = useRef(false);
  const secciones = CATALOGO.filter((s) => filtro === "todos" || s.id === filtro);

  const buscando = consulta.trim().length > 0;
  const { resultados, aproximada } = useMemo(() => BUSCAR(consulta), [consulta]);
  const modulosVisibles = secciones.reduce((n, s) => n + s.modulos.filter(id => MODULOS_PUBLICOS.some(m => m.id === id)).length, 0);

  useEffect(() => {
    const siguiente = siguienteResultado.current;
    if (siguiente === null) return;
    siguienteResultado.current = null;
    lista.current?.querySelectorAll<HTMLAnchorElement>("a")[siguiente]?.focus();
  }, [limite]);

  function explorarModulos() {
    tituloCatalogo.current?.focus({ preventScroll:true });
    tituloCatalogo.current?.scrollIntoView({ block:"start" });
  }

  function volverABuscar() {
    entrada.current?.focus({ preventScroll:true });
    entrada.current?.closest("form")?.scrollIntoView({ block:"start" });
  }


  function cambiarConsulta(texto: string) {
    siguienteResultado.current = null;
    setConsulta(texto);
    setLimite(PAGINA);
  }

  function sugerir(tema: string) {
    cambiarConsulta(tema);
    entrada.current?.focus();
  }

  function moverResultado(evento: KeyboardEvent, paso: number) {
    if (evento.nativeEvent.isComposing) return;
    const enlaces = Array.from(lista.current?.querySelectorAll<HTMLAnchorElement>("a") ?? []);
    if (!enlaces.length) return;
    const actual = enlaces.indexOf(document.activeElement as HTMLAnchorElement);
    evento.preventDefault();
    if (actual === 0 && paso < 0) entrada.current?.focus();
    else enlaces[Math.min(enlaces.length - 1, Math.max(0, actual + paso))]?.focus();
  }

  function abrir() {
    const panel = dialogo.current;
    if (!panel || panel.open) return;
    setFiltro("todos");
    cambiarConsulta("");
    panel.showModal();
    setAbierto(true);
    cerrar.current?.focus();
    panel.scrollTop = 0;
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
      <noscript><style>{`.vg-atlas-trigger[aria-haspopup="dialog"]{display:none!important}`}</style><a href="/mapa" className="vg-atlas-trigger vg-atlas-sin-js">Mapa de Vanguard</a></noscript>
      <button ref={boton} type="button" aria-label={etiqueta} disabled={!montado} className="vg-atlas-trigger" onClick={abrir}
        aria-haspopup="dialog" aria-expanded={abierto} aria-controls="vg-indice-clasico">
        <svg viewBox="0 0 20 20" width="17" height="17" aria-hidden="true" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="1.5">
          <path d="M3 5h14M3 10h14M3 15h14" />
        </svg>
        <span>{etiqueta}</span>
      </button>
      {montado && createPortal(<dialog ref={dialogo} id="vg-indice-clasico" className="vg-atlas-menu" aria-label="El índice de la casa"
        onClose={() => { setAbierto(false); boton.current?.focus(); }}
        onPointerDown={(e) => { pulsadoFuera.current = e.target === e.currentTarget; }}
        onClick={(e) => { if (pulsadoFuera.current && e.target === e.currentTarget) cerrarMenu(); }}>
        <div className="vg-atlas-frame">
          <div className="vg-renacer-cerrar">
            <button type="button" ref={cerrar} className="vg-atlas-close" onClick={cerrarMenu} aria-label="Cerrar índice">×</button>
          </div>
          <header className="vg-atlas-head">
            <div className="vg-archivo-arte" aria-hidden="true" />
            <div className="vg-archivo-trama" aria-hidden="true" />
            <div className="vg-renacer-marca"><p>ÍNDICE GENERAL <span aria-hidden="true">/</span> VANGUARD</p><h2>Vanguard</h2>
              <span>Noticias con fuentes, mapas para explorar y herramientas para aprender y crear.</span></div>
          </header>
          <div className="vg-atlas-body">
            <form className="vg-atlas-search" role="search" aria-label="Faro: buscar dentro del índice" onSubmit={(e) => { e.preventDefault(); lista.current?.querySelector("a")?.focus(); }}>
              <div className="vg-faro-barra">
                <label htmlFor="vg-indice-busqueda"><span>Faro</span> ¿Qué quieres encontrar?</label>
                {!buscando && <button type="button" onClick={explorarModulos} className="vg-faro-salto">Ver {MODULOS_PUBLICOS.length} módulos <span aria-hidden="true">↓</span></button>}
              </div>
              <div className="vg-atlas-search-box">
                <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="8.5" cy="8.5" r="5"/><path d="m12 12 5 5"/></svg>
                <input id="vg-indice-busqueda" ref={entrada} type="search" placeholder="Noticias, mapas, crear un juego…" maxLength={80} autoComplete="off" value={consulta} onChange={(e) => cambiarConsulta(e.target.value)} onKeyDown={(e) => { if (e.key === "ArrowDown") moverResultado(e, 1); if (e.key === "Escape" && !e.nativeEvent.isComposing) { e.preventDefault(); cerrarMenu(); } }} />
                {consulta && <button type="button" onClick={() => { cambiarConsulta(""); entrada.current?.focus(); }}>Limpiar</button>}
              </div>
              <p className="vg-atlas-sr" role="status">{buscando ? `${resultados.length} destinos encontrados` : ""}</p>
            </form>
            {(!buscando || !resultados.length) && <div className="vg-renacer-sugerencias" role="group" aria-label="Búsquedas sugeridas">
              <span>Prueba:</span>{SUGERENCIAS.map((tema) => <button type="button" key={tema} onClick={() => sugerir(tema)}>{tema}</button>)}
            </div>}
            {buscando ? <section className="vg-atlas-resultados" aria-label="Resultados">
              <h3>{resultados.length ? (aproximada ? "Coincidencias aproximadas" : "Resultados del índice") : "No encontramos ese destino"}</h3>
              {resultados.length ? <>
                <p className="vg-faro-meta">{resultados.length} {resultados.length === 1 ? "destino" : "destinos"}{aproximada && " · Puede haber una letra distinta"}</p>
                <ul ref={lista} onKeyDown={(e) => { if (e.key === "ArrowDown") moverResultado(e, 1); if (e.key === "ArrowUp") moverResultado(e, -1); }}>
                  {resultados.slice(0, limite).map((destino) => <li key={destino.href}>
                    <Link href={destino.href} prefetch={false} onClick={navegar}>
                      <svg viewBox="0 0 20 20" width="23" height="23" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"><path d={SIGNOS[destino.signo ?? ""] ?? SIGNOS.explorar}/></svg>
                      <span><small>{destino.contexto}</small><strong>{destino.label}</strong>{destino.descripcion && <span className="vg-faro-descripcion">{destino.descripcion}</span>}</span><span aria-hidden="true">↗</span>
                    </Link>
                  </li>)}
                </ul>
                {resultados.length > limite && <button type="button" className="vg-faro-mas" onClick={() => { siguienteResultado.current = limite; setLimite(limite + PAGINA); }}>Mostrar {Math.min(PAGINA, resultados.length - limite)} resultados más</button>}
              </> : <p>Prueba con «mapas», «cursos» o «Studio». También puedes limpiar la búsqueda para volver a todas las secciones.</p>}
            </section> : <>
            <h3 className="vg-renacer-inicio">Empieza aquí</h3>
            <nav className="vg-atlas-start" aria-label="Caminos para empezar">
              {ACCESOS.map((acceso) => <Link href={acceso.href} prefetch={false} onClick={navegar} key={acceso.id} className={`vg-atlas-path vg-atlas-path-${acceso.id}`}>
                <span className="vg-faro-emblema" aria-hidden="true"><svg viewBox="0 0 20 20" width="23" height="23" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinejoin="round" strokeLinecap="round"><path d={SIGNOS[acceso.id]}/></svg></span>
                <span><small>{acceso.titulo}</small><strong>{acceso.label}</strong><span>{acceso.txt}</span></span><b aria-hidden="true">↗</b>
              </Link>)}
            </nav>
            <div className="vg-atlas-section"><h3 ref={tituloCatalogo} tabIndex={-1}>Todo Vanguard</h3><Link href="/empezar" prefetch={false} onClick={navegar}>Guía para empezar <span aria-hidden="true">→</span></Link></div>
            <div className="vg-atlas-filters" role="group" aria-label="Filtrar módulos">
              {[{ id: "todos", label: "Todas" }, ...CATALOGO].map((c) => <button type="button" key={c.id} aria-pressed={filtro === c.id} onClick={() => setFiltro(c.id)}>{c.label}</button>)}
            </div>
            <p className="vg-faro-conteo" role="status">{modulosVisibles} de {MODULOS_PUBLICOS.length} módulos</p>
            {secciones.map((seccion) => <section className="vg-renacer-sector" data-sector={seccion.id} key={seccion.id} aria-labelledby={`vg-sector-${seccion.id}`}>
              <header><span aria-hidden="true">{seccion.num}</span><div><h4 id={`vg-sector-${seccion.id}`}>{seccion.label}</h4><p>{seccion.bajada}</p></div></header>
              <div className="vg-atlas-grid" aria-label="Módulos">
              {seccion.modulos.map((id) => MODULOS_PUBLICOS.find((m) => m.id === id)).filter((m): m is (typeof MODULOS_PUBLICOS)[number] => Boolean(m)).map((m) => (
                <article key={m.id} className="vg-atlas-card" data-modulo={m.id}>
                  {ESTAMPAS[m.id] && <img className="vg-atlas-estampa" src={ESTAMPAS[m.id]} alt="" width={640} height={235} loading="lazy" decoding="async" />}
                  <Link href={m.nav} prefetch={false} onClick={navegar} className="vg-atlas-door">
                    <svg viewBox="0 0 20 20" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={SIGNOS[m.id] ?? SIGNOS.saber} /></svg>
                    <span><small>{m.corto}</small><strong>{m.nombre}</strong></span><span aria-hidden="true">↗</span>
                  </Link>
                  <p>{m.lema}</p>
                  <div className="vg-atlas-links">
                    {m.pestanas.slice(0, 4).map((p) => <Link key={p.href} href={p.href} prefetch={false} onClick={navegar}>{nombreSala(p)}</Link>)}
                  </div>
                  {m.pestanas.length > 4 && <details><summary>Ver {m.pestanas.length - 4} salas más</summary>
                    <div className="vg-atlas-links">{m.pestanas.slice(4).map((p) => <Link key={p.href} href={p.href} prefetch={false} onClick={navegar}>{nombreSala(p)}</Link>)}</div>
                  </details>}
                </article>
              ))}
              </div>
            </section>)}
            <footer className="vg-atlas-foot">
              <button type="button" onClick={volverABuscar}>Volver a buscar <span aria-hidden="true">↑</span></button>
              <button type="button" onClick={() => { cerrarMenu(); window.dispatchEvent(new CustomEvent("abrir-guia-vanguard")); }}>Guía visual <span aria-hidden="true">↗</span></button>
              <button type="button" onClick={sorprender}>Sorpréndeme <span aria-hidden="true">✦</span></button>
            </footer>
            </>}
          </div>
        </div>
      </dialog>, document.body)}
    </>
  );
}
