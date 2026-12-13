'use client';
import {useState} from 'react';
import {useIdentidad} from './proveedor';
import type {PreferenciasVisuales} from '@/lib/interfaz/visual';
export function ControlesIdentidad(){
 const {p,b,guardar}=useIdentidad();const [aviso,setAviso]=useState('');
 const cambiar=<K extends keyof PreferenciasVisuales>(k:K,v:PreferenciasVisuales[K])=>setAviso(guardar({...p,[k]:v})?'Preferencia guardada en este dispositivo.':'Aplicada en esta sesión; el navegador no permite guardarla.');
 return <section id="identidad" className="vl-panel" aria-labelledby="vl-preferencias"><p className="vl-kicker">TU DISPOSITIVO, TU EXPERIENCIA</p><h2 id="vl-preferencias">Identidad viva, a tu ritmo</h2><p>Los efectos no cambian las funciones. Las cinemáticas se reproducen solo cuando las pides, dentro de su escenario.</p>
  <fieldset><legend>Experiencia visual</legend><div className="vl-options">{(['cinematografica','equilibrada','directa'] as const).map(m=><button type="button" key={m} aria-pressed={p.experiencia===m} onClick={()=>cambiar('experiencia',m)}>{m==='cinematografica'?'Cinematográfica':m==='equilibrada'?'Equilibrada':'Directa'}</button>)}</div></fieldset>
  <div className="vl-controls"><label>Calidad gráfica<select value={p.calidad} onChange={e=>cambiar('calidad',e.target.value as PreferenciasVisuales['calidad'])}><option value="auto">Automática</option><option value="baja">Baja</option><option value="media">Media</option><option value="alta">Alta</option></select></label><label>Entrada favorita<select value={p.favorita} onChange={e=>cambiar('favorita',e.target.value as PreferenciasVisuales['favorita'])}><option value="variada">Variada, sin repetir las dos últimas</option><option value="ojo">El despertar del ojo</option><option value="v">El nacimiento de la V</option><option value="planeta">El planeta Vanguard</option><option value="radar">Radar de la casa</option><option value="portales">El universo de los módulos</option></select></label>
  <label><input type="checkbox" checked={p.lluvia} onChange={e=>cambiar('lluvia',e.target.checked)}/> Lluvia suave</label><label><input type="checkbox" checked={p.particulas} onChange={e=>cambiar('particulas',e.target.checked)}/> Partículas discretas</label><label><input type="checkbox" checked={p.sonido} onChange={e=>cambiar('sonido',e.target.checked)}/> Sonido opcional de las escenas</label></div>
  <p className="vl-note">Presupuesto efectivo: {b.movimiento?`${b.fps} FPS máximos de ambiente · ${b.superficies} superficies animadas · hasta ${b.particulas} partículas por capa`:'sin movimiento decorativo'}. El movimiento reducido del sistema y los límites del dispositivo tienen prioridad.</p><p className="vl-note" role="status">{aviso}</p>
 </section>;
}
