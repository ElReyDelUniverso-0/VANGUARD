'use client';
import {useEffect,useRef,useState,type ComponentType} from 'react';
import { elegirCine,type EscenaVisual } from '@/lib/interfaz/visual';
import { CLAVE } from '@/lib/interfaz/vivo';
import type {DatosCine} from '@/components/cine/tipos';
import type {EscenaProps} from '@/components/cine/cine-escena';
import {useIdentidad} from './proveedor';
import {useVidaStore} from '@/lib/simbolos-vivos/estado';
const NOMBRES={ojo:'El despertar del ojo',v:'El nacimiento de la V',planeta:'El planeta Vanguard',radar:'Radar de la casa',portales:'El universo de los módulos'};
export function Cinemateca({datos}:{datos:DatosCine}){
 const {p,b}=useIdentidad();const [activa,setActiva]=useState<EscenaVisual|null>(null);const [Comp,setComp]=useState<ComponentType<EscenaProps>|null>(null);const [aviso,setAviso]=useState('');const [cargando,setCargando]=useState(false);const lanzamiento=useRef(0);const boton=useRef<HTMLButtonElement>(null);const historial=useRef<string[]>([]);
 function terminar(){lanzamiento.current++;setActiva(null);setCargando(false);boton.current?.focus({preventScroll:true})}
 useEffect(()=>{
  if(activa||cargando){lanzamiento.current++;setActiva(null);setCargando(false);setAviso('Escena detenida al cambiar las preferencias visuales.');}
  // User preferences cancel the current scene immediately; starting one does not retrigger this effect.
  // eslint-disable-next-line react-hooks/exhaustive-deps
 },[p.experiencia,p.sonido,p.particulas,p.calidad,b.cine]);
 async function reproducir(){
  if(cargando||activa)return;
  if(!b.cine||b.particulas===0){setAviso('Vista estática: activa movimiento y partículas para reproducir una escena. La navegación sigue disponible.');return}
  const token=++lanzamiento.current;setCargando(true);setAviso('Cargando solo la escena solicitada…');
  try{
   let previos=historial.current;
   try{const x=JSON.parse(localStorage.getItem(CLAVE)||'{}').cineHistorial;if(Array.isArray(x))previos=x.filter(v=>typeof v==='string').slice(-4)}catch{}
   const eventos=Object.values(useVidaStore.getState().actividad);const importante=eventos.some(a=>a?.evento.estado==='importante'&&Date.now()-a.evento.fecha<60000);
   const tipo=importante&&p.favorita==='variada'?'radar':elegirCine(p,previos,Math.random());
   const escena=await import('@/components/cine/cine-escena');
   if(token!==lanzamiento.current)return;
   historial.current=[...previos,tipo].slice(-4);
   try{const doc=JSON.parse(localStorage.getItem(CLAVE)||'{}');localStorage.setItem(CLAVE,JSON.stringify({...doc,cineHistorial:historial.current}))}catch{}
   setComp(()=>escena.default);setActiva(tipo);setAviso(`${NOMBRES[tipo]} · reproducción opcional, máximo ${p.experiencia==='cinematografica'?8:6} segundos.`);
  }catch{setAviso('No se pudo cargar la escena. Puedes seguir usando todas las herramientas.')}finally{if(token===lanzamiento.current)setCargando(false)}
 }
 const habilitada=b.cine&&b.particulas>0;
 return <section className="vl-panel" id="cinemateca" aria-labelledby="vl-cine"><p className="vl-kicker">VANGUARD CINEMATIC ENGINE · MOTOR EXISTENTE</p><h2 id="vl-cine">Cinco puertas. Ninguna espera obligatoria.</h2><p>El ojo histórico, la V moderna, el planeta, el radar y los portales. Escenas de la casa, reutilizadas en un escenario contenido: puedes navegar y trabajar mientras se reproducen.</p>
 <div className="vl-actions"><button ref={boton} type="button" onClick={reproducir} disabled={cargando||!!activa||!habilitada}>Reproducir entrada</button>{(cargando||activa)&&<button type="button" onClick={terminar}>Saltar cinemática</button>}<a className="vl-home-link" href="/config#identidad">Elegir experiencia y favorita</a></div>
 <p className="vl-note" role="status">{aviso||(!habilitada?'Composición estática: movimiento reducido, modo directo o partículas desactivadas.':'El motor y sus recursos solo se cargan al pulsar Reproducir. No se reproduce automáticamente.')}</p>
 <div className="vl-stage">{activa&&Comp&&habilitada?<Comp key={activa} tipo={activa} datos={datos} contenida silenciosa={!p.sonido} calidad={b} limiteSegundos={p.experiencia==='cinematografica'?8:6} extra={{portales:datos.modulos.map(m=>({nombre:m.nombre,nav:m.nav,estado:'EXPLORAR',tono:'visto',color:'180,210,200'}))}} onFin={terminar}/>:<div className="vl-stage-idle"><svg viewBox="0 0 64 64" fill="none" aria-hidden="true"><path d="M8 10h16l8 36 8-36h16L32 56Z" fill="#b3c9b4"/><circle cx="32" cy="28" r="22" stroke="#c5ab7566" strokeDasharray="2 5"/></svg><p>Un universo que puedes contemplar.<br/>Una plataforma que puedes utilizar inmediatamente.</p></div>}</div>
 </section>;
}
