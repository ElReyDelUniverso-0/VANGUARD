'use client';
import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { MesaTareas } from './mesa-tareas';
import { LogoVanguard } from '@/components/portada/logo';
import { BotonMenuAdictivo } from '@/components/portada/menu-adictivo';
import { ESPACIOS_REBIRTH, espacioDeHref, ETIQUETAS_ESPACIOS } from '@/lib/rebirth/espacios';
import { alAzar } from '@/lib/navegacion/descubrir';
import type { PiezaCatalogo } from '@/lib/mi-universo/catalogo';
const DESTACADOS = ['/mundos', '/taller', '/estudio', '/mapas', '/creadores', '/investigacion', '/galeria', '/estudio/galeria', '/conocimiento', '/escenarios', '/en-vivo', '/mi-universo'];
const KEY = 'vanguard.rebirth.favoritos.v1';
const normalizar = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
export function RebirthHome({ catalogo, actualidad }: { catalogo: PiezaCatalogo[]; actualidad?: ReactNode }) {
  const [espacio, setEspacio] = useState('todos');
  const [q, setQ] = useState('');
  const [favoritos, setFavoritos] = useState<string[]>([]);
  const [soloFavoritos, setSoloFavoritos] = useState(false);
  const [limite, setLimite] = useState(12);
  const [aviso, setAviso] = useState('');
  useEffect(() => {
    const actualizar = () => {
      const e = new URLSearchParams(window.location.search).get('espacio');
      setEspacio(ESPACIOS_REBIRTH.some(x => x.id === e) ? e! : 'todos');
    };
    actualizar(); window.addEventListener('popstate', actualizar);
    try {
      const saved: unknown = JSON.parse(localStorage.getItem(KEY) ?? '[]');
      if (Array.isArray(saved)) setFavoritos(saved.filter((x): x is string => typeof x === 'string' && catalogo.some(p => p.href === x)));
    } catch { setAviso('No se pudo leer tu biblioteca local. Puedes seguir explorando.'); }
    return () => window.removeEventListener('popstate', actualizar);
  }, [catalogo]);
  function elegir(id: string) {
    setEspacio(id); setSoloFavoritos(false); setLimite(12);
    const url = new URL(window.location.href);
    if (id === 'todos') url.searchParams.delete('espacio'); else url.searchParams.set('espacio', id);
    window.history.pushState(null, '', url.pathname + url.search + '#descubrir');
  }
  function guardar(href: string) {
    const next = favoritos.includes(href) ? favoritos.filter(x => x !== href) : [...favoritos, href];
    try { localStorage.setItem(KEY, JSON.stringify(next)); setFavoritos(next); setAviso(next.includes(href) ? 'Guardado en tu biblioteca de este dispositivo.' : 'Eliminado de tu biblioteca.'); }
    catch { setAviso('El navegador no permite guardar. No se ha modificado tu biblioteca.'); }
  }
  // v476.0 · LA CURIOSIDAD TIENE BOTÓN — la tirada honesta de la casa (misma
  // librería que el descubrimiento del menú universal, que aquí se casa con la
  // presentación): un destino real del catálogo, al azar, para tropezarse con
  // algo que no se buscaba.
  function sorprender() {
    const candidatos = catalogo.filter(p => p.href !== '/');
    const [elegido] = alAzar(candidatos, 1, Math.floor(Math.random() * 2 ** 31));
    if (elegido) window.location.href = elegido.href;
  }
  const resultados = useMemo(() => catalogo.filter(p => p.href !== '/' &&
    (espacio === 'todos' || espacioDeHref(p.href) === espacio) &&
    (!soloFavoritos || favoritos.includes(p.href)) &&
    normalizar(`${p.nombre} ${p.desc} ${p.grupo}`).includes(normalizar(q.trim()))).sort((a, b) => {
      const rank = (p: PiezaCatalogo) => { const i = DESTACADOS.indexOf(p.href); return i < 0 ? DESTACADOS.length : i; };
      return rank(a) - rank(b);
    }), [catalogo, espacio, soloFavoritos, favoritos, q]);
  const coincidenciasCatalogo = useMemo(() => catalogo.filter(p => p.href !== '/' && normalizar(`${p.nombre} ${p.desc} ${p.grupo}`).includes(normalizar(q.trim()))), [catalogo, q]);
  const activo = ESPACIOS_REBIRTH.find(x => x.id === espacio);
  return <div id="vanguard-rebirth" className="rb">
    <header className="rb-header">
      <a className="rb-brand" href="/" aria-label="Vanguard, inicio"><LogoVanguard conTexto={false}/><span className="pc-wordmark">VANGUARD<small>EXPLORA · COMPRENDE · CREA</small></span></a>
      <nav aria-label="Navegación principal"><a href="#espacios">Universo</a><a href="#descubrir">Descubrir</a><a href="/estudio">Crear ↗</a><a href="/creadores">Comunidad</a><a href="/equipo">Equipo</a><a href="/empezar">Primeros pasos</a></nav>
      <div className="rb-acciones-casa"><BotonMenuAdictivo etiqueta="Menú"/><a className="rb-profile" href="/perfil">Mi perfil <span aria-hidden="true">↗</span></a></div>
    </header>
    <main id="rebirth-contenido">
      <section className="rb-hero" aria-labelledby="rb-titulo">
        <div className="rb-stars" aria-hidden="true" />
        <div className="rb-hero-copy"><p className="rb-eyebrow"><i /> TU CENTRO PARA COMPRENDER, EXPLORAR Y CREAR</p>
          <h1 id="rb-titulo">Entiende el mundo.<br /><em>Haz algo con él.</em></h1>
          <p className="rb-lead">Noticias con fuentes, países en el mapa y herramientas para tus proyectos. Empieza por una pregunta, no por un menú.</p>
          <div className="pc-command">
            <form action="/buscar" className="rb-search" role="search"><label className="rb-sr" htmlFor="rb-q">Buscar en Vanguard</label><span aria-hidden="true">⌕</span><input id="rb-q" name="q" value={q} onChange={e => { setQ(e.target.value); setLimite(12); }} placeholder="Busca mapas, noticias, herramientas…" maxLength={200} aria-describedby="pc-search-help" aria-controls="pc-coincidencias"/><button type="submit">Buscar ↗</button></form>
            <p id="pc-search-help">Herramientas al escribir. Noticias y todas las salas al pulsar Buscar.</p>
            {q.trim() && <div id="pc-coincidencias" className="pc-coincidencias"><p role="status">{coincidenciasCatalogo.length ? `${coincidenciasCatalogo.length} destinos del catálogo` : 'Sin coincidencias en el catálogo. Prueba el buscador completo.'}</p><ul>{coincidenciasCatalogo.slice(0,5).map(p=><li key={p.clave}><a href={p.href}><span><strong>{p.nombre}</strong><small>{p.desc}</small></span><span aria-hidden="true">↗</span></a><button type="button" aria-pressed={favoritos.includes(p.href)} aria-label={`${favoritos.includes(p.href) ? 'Quitar de' : 'Guardar en'} favoritos: ${p.nombre}`} onClick={() => guardar(p.href)}>{favoritos.includes(p.href) ? '★' : '☆'}</button></li>)}</ul><a className="pc-ver-resultados" href="#descubrir">Ver catálogo y filtros ↓</a></div>}
          </div>
          <div className="rb-actions"><a className="rb-primary" href="#pc-tareas-titulo">Elegir qué hacer <span>↓</span></a><a className="rb-secondary" href="/hoy">Leer la edición <span>↗</span></a></div>
          <p className="rb-hero-note">Sin recorrido obligatorio. <a href="/estudio">Abrir Studio ↗</a> · <a href="/atlas">Abrir Atlas ↗</a></p>
        </div>
        <a href="/zona-cero" className="rb-eye-scene" aria-label="Entrar en Zona Cero, el ojo de Vanguard">
          <div className="rb-orbit rb-orbit-one" /><div className="rb-orbit rb-orbit-two" />
          <svg className="rb-eye" viewBox="0 0 600 400" fill="none" aria-hidden="true"><defs><radialGradient id="rb-iris"><stop stopColor="#05080d" offset=".28"/><stop stopColor="#c6a260" offset=".3"/><stop stopColor="#29363f" offset=".45"/><stop stopColor="#bb9555" offset=".7"/><stop stopColor="#131c24" offset="1"/></radialGradient><filter id="rb-glow"><feGaussianBlur stdDeviation="8"/></filter></defs><path d="M45 200Q300 -50 555 200Q300 450 45 200Z" stroke="#bb9555" strokeWidth="2"/><path d="M45 200Q300 -50 555 200Q300 450 45 200Z" stroke="#e7be75" strokeWidth="5" opacity=".4" filter="url(#rb-glow)"/><circle cx="300" cy="200" r="111" fill="url(#rb-iris)"/><g stroke="#d2ae69" opacity=".55">{Array.from({ length: 64 }, (_, i) => <path key={i} d="M300 99V151" transform={`rotate(${i * 360 / 64} 300 200)`} />)}</g><circle cx="300" cy="200" r="43" fill="#030609"/><circle cx="300" cy="200" r="119" stroke="#b99356" strokeDasharray="2 10"/><circle cx="320" cy="177" r="8" fill="#fff1cb" opacity=".7"/></svg>
          <span className="rb-eye-label">EL OJO QUE NUNCA DUERME <b>↗</b></span>
          <span className="rb-coordinate">18.48° N · 69.93° W / ZONA CERO</span>
        </a>
        <div className="rb-hero-bottom"><span>01 / EL UNIVERSO VANGUARD</span><a href="#espacios">Desliza para descubrir ↓</a></div>
      </section>
      <div id="pc-mesa" className="pc-mesa">
        <div className="pc-main-column"><MesaTareas />
          <section className="pc-guardados" aria-labelledby="pc-guardados-titulo"><div className="pc-section-head"><h2 id="pc-guardados-titulo">Tu mesa de trabajo</h2><a href="/mi-universo">Mi universo ↗</a></div>
          <p>Los destinos que guardas con ☆, reunidos aquí. Solo en este dispositivo.</p><p className="pc-feedback" role="status">{aviso}</p>
          {favoritos.length ? <ul>{favoritos.map(href=>catalogo.find(p=>p.href===href)).filter((p): p is PiezaCatalogo=>!!p).slice(0,6).map(p=><li key={p.clave}><a href={p.href}><strong>{p.nombre}</strong><span>Continuar ↗</span></a></li>)}</ul> : <div className="pc-empty-saved"><span aria-hidden="true">☆</span><p>Tu mesa aún no tiene destinos guardados.<br/>Busca una herramienta y pulsa su estrella en el catálogo.</p><a href="#descubrir">Elegir herramientas ↓</a></div>}
          </section>
        </div>
        <aside className="pc-editorial" aria-label="Edición y accesos de Vanguard">{actualidad}<nav className="rb-shortcuts" aria-label="Accesos por objetivo"><a href="/hoy"><span>ACTUALIDAD</span><strong>Leer la edición ↗</strong><small>Fecha, titulares y fuentes</small></a><a href="/mapas"><span>TERRITORIO</span><strong>Centro de mapas ↗</strong><small>Todas las herramientas geográficas</small></a><a href="/estudio"><span>CREACIÓN</span><strong>Vanguard Studio ↗</strong><small>Proyectos y herramientas conectadas</small></a><a href="/equipo"><span>EQUIPO</span><strong>Quién hace qué ↗</strong><small>Nombres y contribuciones documentadas</small></a></nav></aside>
      </div>
      <section id="espacios" className="rb-spaces" aria-labelledby="rb-espacios"><div className="rb-section-heading"><div><p className="rb-eyebrow">UN ECOSISTEMA, NO OCHO APLICACIONES</p><h2 id="rb-espacios">Encuentra tu espacio.</h2></div><a href="/mundos">Explorador de mundos ↗</a></div>
        <div className="rb-space-grid">{ESPACIOS_REBIRTH.map((e, i) => <a className="rb-space" href={`/?espacio=${e.id}#descubrir`} key={e.id} onClick={event => { if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return; event.preventDefault(); elegir(e.id); document.getElementById('descubrir')?.scrollIntoView({ behavior: 'instant' }); }} style={{ '--rb-accent': e.color } as React.CSSProperties}>
          <div className="rb-space-top"><span>{e.icono}</span><small>0{i + 1} /</small></div><h3>{ETIQUETAS_ESPACIOS[e.id]}</h3><p className="rb-space-nombre">{e.nombre}</p><p className="rb-space-verbo">{e.verbo}</p><p>{e.desc}</p><span className="rb-space-arrow" aria-hidden="true">↗</span>
        </a>)}</div>
      </section>
      <section id="descubrir" className="rb-discover" aria-labelledby="rb-descubre"><div className="rb-section-heading"><div><p className="rb-eyebrow">ELIGE TU SIGUIENTE DESTINO</p><h2 id="rb-descubre">{soloFavoritos ? 'Tu biblioteca.' : activo ? `${ETIQUETAS_ESPACIOS[activo.id]}. A tu alcance.` : 'Un universo por descubrir.'}</h2></div><div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}><button type="button" className="rb-sorpresa" onClick={sorprender}><b aria-hidden="true">✦</b> Sorpréndeme</button><a href="/herramientas">Biblioteca de herramientas ↗</a></div></div>
        <div className="rb-filters" aria-label="Filtrar destinos"><button aria-pressed={espacio === 'todos' && !soloFavoritos} onClick={() => elegir('todos')}>Todo</button>{ESPACIOS_REBIRTH.map(e => <button key={e.id} aria-pressed={espacio === e.id && !soloFavoritos} onClick={() => elegir(e.id)} aria-label={e.nombre}>{ETIQUETAS_ESPACIOS[e.id]}</button>)}<button aria-pressed={soloFavoritos} onClick={() => { setSoloFavoritos(!soloFavoritos); setEspacio('todos'); setLimite(12); }}>☆ Guardados ({favoritos.length})</button></div>
        <p className="rb-muted" role="status">{resultados.length} destinos{soloFavoritos ? ' guardados en este navegador' : ' del catálogo de Vanguard'}{q ? ` para «${q}»` : ''}. {aviso}</p>
        <div className="rb-destinations">{resultados.slice(0, limite).map(p => { const e = ESPACIOS_REBIRTH.find(x => x.id === espacioDeHref(p.href))!; return <article key={p.clave} className="rb-destination"><a className="rb-dest-visual" href={p.href} style={{ backgroundImage: `linear-gradient(0deg,#0b1019,transparent),url("${e.imagen}")` }}><span>{e.icono} {ETIQUETAS_ESPACIOS[e.id]}</span><span aria-hidden="true">↗</span></a><div className="rb-dest-copy"><small>{p.grupo}</small><h3><a href={p.href}>{p.nombre}</a></h3><p>{p.desc}</p><div className="rb-dest-foot"><a href={p.href}>Abrir destino ↗</a><button type="button" aria-pressed={favoritos.includes(p.href)} aria-label={`${favoritos.includes(p.href) ? 'Quitar de' : 'Guardar en'} favoritos: ${p.nombre}`} onClick={() => guardar(p.href)}>{favoritos.includes(p.href) ? '★' : '☆'}</button></div></div></article>; })}</div>
        {!resultados.length && <div className="rb-empty"><h3>{soloFavoritos ? 'Tu próximo descubrimiento puede quedarse aquí.' : 'No encontramos ese destino con estos filtros.'}</h3><p>{soloFavoritos ? 'Pulsa la estrella de cualquier tarjeta para guardarla. Los favoritos son locales; no se sincronizan con tu cuenta.' : 'Prueba otra palabra o consulta las noticias y salas desde el buscador universal.'}</p><button className="rb-secondary" onClick={() => { elegir('todos'); setQ(''); }}>Ver todos los destinos</button></div>}
        {resultados.length > limite && <button className="rb-load" onClick={() => setLimite(limite + 12)}>Descubrir más destinos ↓</button>}
      </section>
      <section className="rb-next"><a href="/novedades"><small>LA CASA SIGUE CRECIENDO</small><h2>Descubre qué hay de nuevo. ↗</h2><p>Funciones y cambios con acceso directo para probarlos.</p></a><a href="/mi-universo"><small>TU RINCÓN DEL UNIVERSO</small><h2>Una casa a tu medida. ↗</h2><p>Organiza tus herramientas en Mi universo. Configuración local y exportable.</p></a></section>
      <section className="rb-community"><div><p className="rb-eyebrow">EL PRÓXIMO MUNDO PUEDE SER TUYO</p><h2>No solo explores.<br /><em>Deja tu huella.</em></h2><p>Crea, comparte y descubre el trabajo de otros creadores.</p></div><div className="rb-actions"><a href="/creadores/publicar" className="rb-primary">Compartir una creación ↗</a><a href="/creadores" className="rb-secondary">Conocer la comunidad ↗</a></div></section>
    </main>
    <footer className="rb-footer"><a className="rb-brand" href="/">◉ VANGUARD</a><p>Un solo mundo. Infinitas posibilidades.</p><nav aria-label="Información"><a href="/redaccion">Redacción</a><a href="/buscar">Buscar</a><a href="/estado">Estado</a><a href="/privacidad">Privacidad</a><a href="/arquitectura">Arquitectura</a><a href="/equipo">Equipo y coordinación</a><a href="/chat">Conversaciones</a></nav><small>REBIRTH / MISIÓN 001 · Favoritos guardados solo en este dispositivo.</small></footer>
  </div>;
}
