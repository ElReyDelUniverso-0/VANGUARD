'use client';
import { createContext,useContext,useEffect,useMemo,useRef,useState,type ReactNode } from 'react';
import { aparatoLimitado, guardarNivel } from '@/lib/anim/preferencia';
import { EVENTO, leerVisual, guardarVisual } from '@/lib/interfaz/vivo';
import { presupuesto,VISUAL_DEFECTO,type PreferenciasVisuales,type PresupuestoVisual } from '@/lib/interfaz/visual';
const vacio={p:VISUAL_DEFECTO,b:presupuesto(VISUAL_DEFECTO,false,true),ahora:0,guardar:(_p:PreferenciasVisuales)=>false};
const Contexto=createContext(vacio);
export const useIdentidad=()=>useContext(Contexto);
export function IdentidadViva({children}:{children:ReactNode}){
 const [p,setP]=useState(VISUAL_DEFECTO);const [b,setB]=useState(vacio.b);const [ahora,setAhora]=useState(0);const memoria=useRef<PreferenciasVisuales|null>(null);
 useEffect(()=>{
  const h=document.documentElement;const mq=matchMedia('(prefers-reduced-motion: reduce)');
  const actualizar=()=>{
   const prefs=memoria.current??leerVisual();setP(prefs);
   const limitado=aparatoLimitado()||matchMedia('(hover: none) and (max-width: 760px)').matches;
   const bloqueado=mq.matches||h.getAttribute('data-vg-anim')==='desactivadas'||h.getAttribute('data-vg-mov')==='quieto';
   // Bridge the established animation level; keep explicit legacy "off" authoritative.
   if (prefs.experiencia==='directa' && h.getAttribute('data-vg-anim')!=='desactivadas') h.setAttribute('data-vg-anim','desactivadas');
   else if (prefs.experiencia==='equilibrada' && h.getAttribute('data-vg-anim')==='completas') h.setAttribute('data-vg-anim','reducidas');
   const next=presupuesto(prefs,limitado,bloqueado);setB(old=>JSON.stringify(old)===JSON.stringify(next)?old:next);
   h.dataset.vlMode=prefs.experiencia;h.dataset.vlMotion=next.movimiento?'1':'0';h.dataset.vlRain=next.lluvia?'1':'0';h.dataset.vlParticles=String(next.particulas);h.dataset.vlQuality=next.dpr===1?'baja':prefs.calidad;h.dataset.vgSon=prefs.sonido?'1':'0';
  };
  const cambio=(e:Event)=>{const v=(e as CustomEvent).detail?.visual;if(v)memoria.current=v;else memoria.current=null;actualizar()};
  const almacenamiento=()=>{memoria.current=null;actualizar()};
  const ocultar=()=>{h.dataset.vlHidden=document.hidden?'1':'0';if(!document.hidden)setAhora(Date.now())};
  const mo=new MutationObserver(actualizar);mo.observe(h,{attributes:true,attributeFilter:['data-vg-anim','data-vg-mov']});
  window.addEventListener(EVENTO,cambio);window.addEventListener('storage',almacenamiento);mq.addEventListener('change',actualizar);document.addEventListener('visibilitychange',ocultar);
  actualizar();ocultar();setAhora(Date.now());const timer=setInterval(()=>{if(!document.hidden)setAhora(Date.now())},5000);
  return()=>{clearInterval(timer);mo.disconnect();window.removeEventListener(EVENTO,cambio);window.removeEventListener('storage',almacenamiento);mq.removeEventListener('change',actualizar);document.removeEventListener('visibilitychange',ocultar)};
 },[]);
 useEffect(()=>{
  const visibles=new Set<Element>();const candidatos=new Set<Element>();
  const repartir=()=>{let n=0;for(const el of candidatos)(el as HTMLElement).dataset.vlAlive=visibles.has(el)&&n++<b.superficies?'1':'0'};
  const io=new IntersectionObserver(es=>{for(const e of es)e.isIntersecting?visibles.add(e.target):visibles.delete(e.target);repartir()},{rootMargin:'0px',threshold:0.1});
  const buscar=()=>{document.querySelectorAll<HTMLElement>('[data-vl-surface]').forEach(el=>{if(candidatos.size>=100||candidatos.has(el))return;candidatos.add(el);io.observe(el)});for(const el of candidatos)if(!el.isConnected){io.unobserve(el);candidatos.delete(el);visibles.delete(el)};repartir()};
  buscar();let pending=0;const mo=new MutationObserver(()=>{clearTimeout(pending);pending=window.setTimeout(buscar,180)});mo.observe(document.body,{childList:true,subtree:true});
  let raf=0,objetivo:HTMLElement|null=null,x=0,y=0,hitTimer=0,hit:HTMLElement|null=null;
  const mover=(e:PointerEvent)=>{if(!b.movimiento||document.hidden)return;const el=(e.target as Element)?.closest<HTMLElement>('[data-vl-react]');if(!el||el.dataset.vlAlive!=='1')return;objetivo=el;x=e.clientX;y=e.clientY;if(!raf)raf=requestAnimationFrame(()=>{raf=0;if(!objetivo)return;const r=objetivo.getBoundingClientRect();objetivo.style.setProperty('--vl-x',`${Math.max(-5,Math.min(5,(x-r.left-r.width/2)/r.width*10))}px`);objetivo.style.setProperty('--vl-y',`${Math.max(-3,Math.min(3,(y-r.top-r.height/2)/r.height*6))}px`)});};
  const pulsar=(e:PointerEvent)=>{if(!b.movimiento)return;const el=(e.target as Element)?.closest<HTMLElement>('[data-vl-effect]');if(!el)return;if(hit)delete hit.dataset.vlHit;clearTimeout(hitTimer);hit=el;el.dataset.vlHit='1';hitTimer=window.setTimeout(()=>{delete el.dataset.vlHit},240)};
  document.addEventListener('pointermove',mover,{passive:true});document.addEventListener('pointerdown',pulsar,{passive:true});
  return()=>{io.disconnect();mo.disconnect();clearTimeout(pending);clearTimeout(hitTimer);cancelAnimationFrame(raf);document.removeEventListener('pointermove',mover);document.removeEventListener('pointerdown',pulsar);for(const el of candidatos)(el as HTMLElement).dataset.vlAlive='0'};
 },[b.movimiento,b.superficies]);
 const value=useMemo(()=>({p,b,ahora,guardar:(next:PreferenciasVisuales)=>{memoria.current=next;setP(next);const ok=guardarVisual(next);guardarNivel(next.experiencia==='directa'?'desactivadas':next.experiencia==='equilibrada'?'reducidas':'completas');return ok}}),[p,b,ahora]);
 return <Contexto.Provider value={value}>{children}</Contexto.Provider>;
}
