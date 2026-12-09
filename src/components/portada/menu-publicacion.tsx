"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { MODULOS_PUBLICOS, type Pestana } from "./modulos";
import { SIGILOS } from "@/lib/simbolos-vivos/modelo";
import { SigiloVivo } from "@/components/vanguard/simbolos-vivos";
import { filtrarMenu, filtrarHistoricas, SALAS_HISTORICAS_MENU, TOTAL_DESTINOS_MENU } from "./menu-publicacion-modelo";
import "./menu-publicacion.css";

export function MenuPublicacion({ onCerrar }: { onCerrar: () => void }) {
  const dialogo = useRef<HTMLDialogElement>(null);
  const buscar = useRef<HTMLInputElement>(null);
  const id = useId();
  const [consulta, setConsulta] = useState("");
  const [filtro, setFiltro] = useState("todos");
  const [historicas, setHistoricas] = useState(false);
  const grupos = filtrarMenu(consulta, filtro);
  const antiguas = filtrarHistoricas(consulta);
  const total = grupos.reduce((n, g) => n + g.salas.length, 0);

  useEffect(() => {
    const el = dialogo.current;
    const anterior = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const overflow = document.body.style.overflow;
    el?.showModal();
    document.body.style.overflow = "hidden";
    buscar.current?.focus();
    return () => {
      el?.close();
      document.body.style.overflow = overflow;
      if (anterior?.isConnected) anterior.focus({ preventScroll: true });
    };
  }, []);

  const enlace = (p: Pestana) => <Link className="vmp-sala" key={p.href} href={p.href} prefetch={false} onClick={onCerrar}>
    <span>{p.label}</span><span aria-hidden="true">↗</span>
    {p.txt && <small>{p.txt}</small>}
  </Link>;

  return <dialog ref={dialogo} className="vmp" aria-modal="true" aria-labelledby={`${id}-titulo`} aria-describedby={`${id}-ayuda`}
    onCancel={(e) => { e.preventDefault(); onCerrar(); }}
    onKeyDown={(e) => {
      if (e.key !== "Tab") return;
      const controles = Array.from(e.currentTarget.querySelectorAll<HTMLElement>("a[href],button:not([disabled]),input:not([disabled]),summary,[tabindex='0']"))
        .filter((el) => el.getClientRects().length > 0);
      const primero = controles[0];
      const ultimo = controles[controles.length - 1];
      if (e.shiftKey && document.activeElement === primero) { e.preventDefault(); ultimo?.focus(); }
      else if (!e.shiftKey && document.activeElement === ultimo) { e.preventDefault(); primero?.focus(); }
    }}
    onClick={(e) => { if (e.target === dialogo.current) onCerrar(); }}>
    <div className="vmp-interior">
      <div className="vmp-cab">
        <div className="vmp-marca"><span className="vmp-ojo" aria-hidden="true"><i /></span><strong>VANGUARD<small>EL MUNDO BAJO UNA NUEVA PERSPECTIVA.</small></strong></div>
        <button type="button" className="vmp-cerrar" onClick={onCerrar} aria-label="Cerrar menú">Cerrar <span aria-hidden="true">× · ESC</span></button>
      </div>
      <div className="vmp-intro"><p className="vmp-kicker">ELIGE TU PERSPECTIVA</p><h2 id={`${id}-titulo`}>Un universo.<br /><em>Cuatro puertas.</em></h2>
        <p id={`${id}-ayuda`}>{TOTAL_DESTINOS_MENU} destinos organizados. Busca por nombre o tema; abre cada módulo para explorar sus salas.</p>
      </div>
      <div className="vmp-controles">
        <label htmlFor={`${id}-buscar`}>¿Qué quieres explorar?</label>
        <div className="vmp-busqueda"><span aria-hidden="true">⌕</span><input ref={buscar} id={`${id}-buscar`} type="search" placeholder="Mapas, ciencia, lenguas, infraestructura…" value={consulta} onChange={(e) => setConsulta(e.target.value)} autoComplete="off" />
          {consulta && <button type="button" onClick={() => {setConsulta("");buscar.current?.focus();}}>Limpiar</button>}
        </div>
        <div className="vmp-filtros" role="group" aria-label="Filtrar por módulo">
          {[{id:"todos",nombre:"Todo"},...MODULOS_PUBLICOS].map((m) => <button key={m.id} type="button" aria-pressed={filtro === m.id} onClick={() => setFiltro(m.id)}>{m.nombre}</button>)}
        </div>
        <p role="status" className="vmp-estado">{total} de {TOTAL_DESTINOS_MENU} destinos{consulta ? ` para «${consulta}»` : ""} · cuatro módulos, todas sus salas</p>
      </div>
      <div className="vmp-rejilla">
        {grupos.map(({modulo:m,salas}) => {
          const restantes = salas.filter((p) => p.href !== m.nav);
          const muestra = consulta.trim() ? restantes : restantes.slice(0,4);
          const extras = consulta.trim() ? [] : restantes.slice(4);
          const entradaCoincide = salas.some((p) => p.href === m.nav);
          return <section className="vmp-modulo" key={m.id} style={{"--vmp-acento": SIGILOS[m.id]?.acento ?? "#ffcf55"} as React.CSSProperties}>
            <div className="vmp-mod-cab"><SigiloVivo id={m.id} tam={65} /><span className="vmp-num">0{MODULOS_PUBLICOS.findIndex((x) => x.id === m.id)+1} / 04</span></div>
            <h3>{entradaCoincide ? <Link href={m.nav} prefetch={false} onClick={onCerrar}>{m.nombre}<span aria-hidden="true"> ↗</span></Link> : m.nombre}</h3>
            <p className="vmp-gancho">{m.lema}</p><div className="vmp-lista">{muestra.map(enlace)}</div>
            {extras.length > 0 && <details><summary>Ver {extras.length} salas más <span aria-hidden="true">+</span></summary><div className="vmp-lista">{extras.map(enlace)}</div></details>}
          </section>;
        })}
      </div>
      {total === 0 && <div className="vmp-vacio"><h3>No hay destinos con esa búsqueda.</h3><p>Prueba con menos palabras o cambia de módulo.</p><button type="button" onClick={() => {setConsulta("");setFiltro("todos");buscar.current?.focus();}}>Restablecer búsqueda</button></div>}
      <section className="vmp-historicas" aria-labelledby={`${id}-historicas`}>
        <div><p className="vmp-kicker">NO SE PIERDE NINGUNA SALA</p><h3 id={`${id}-historicas`}>También está el archivo del cuartel.</h3><p>{SALAS_HISTORICAS_MENU.length} accesos históricos. Algunos ofrecen otra vista de los mismos temas; no son {SALAS_HISTORICAS_MENU.length} módulos nuevos.</p></div>
        <button type="button" aria-expanded={historicas} aria-controls={`${id}-archivo`} onClick={() => setHistoricas(!historicas)}>{historicas ? "Ocultar" : "Explorar"} salas históricas</button>
        {historicas && <div id={`${id}-archivo`} className="vmp-archivo"><p role="status">{antiguas.length} salas históricas coinciden con la búsqueda. Este archivo no usa el filtro de los cuatro módulos.</p><div>{antiguas.map((s) => <Link href={s.href} key={s.clave} prefetch={false} onClick={onCerrar}><strong>{s.corto}</strong><small>{s.nombre}</small><small>{s.constelacion}</small></Link>)}</div>{antiguas.length===0 && <p>No hay coincidencias en el archivo.</p>}</div>}
      </section>
      <div className="vmp-pie"><Link href="/descubrir" prefetch={false} onClick={onCerrar}>Primera visita · guía de Vanguard ↗</Link><Link href="/orden" prefetch={false} onClick={onCerrar}>Ver el índice completo ↗</Link><span>Sin reproducción automática. Tú eliges por dónde entrar.</span></div>
    </div>
  </dialog>;
}
