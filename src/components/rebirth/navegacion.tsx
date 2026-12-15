import { ESPACIOS_REBIRTH, ETIQUETAS_ESPACIOS } from '@/lib/rebirth/espacios';
import './navegacion.css';
/** Selector nativo: todos los destinos siguen disponibles incluso sin JavaScript. */
export function NavegacionRebirth() {
  return <nav className="rb-nav-salas" aria-label="Los ocho espacios de Vanguard">
    <a className="rb-nav-inicio" href="/">◎ Inicio</a>
    <details className="rb-nav-selector"><summary><span>8 espacios</span><span aria-hidden="true">＋</span></summary>
      <div className="rb-nav-destinos">{ESPACIOS_REBIRTH.map((e,i)=><a key={e.id} href={`/?espacio=${e.id}#descubrir`}><span aria-hidden="true">0{i+1} / {e.icono}</span><strong>{ETIQUETAS_ESPACIOS[e.id]}</strong><small>{e.nombre}</small></a>)}</div>
    </details>
    <a className="rb-nav-equipo" href="/equipo">Equipo ↗</a>
  </nav>;
}
