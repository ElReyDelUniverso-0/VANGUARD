'use client';
import {emitirEventoVisual} from './estado';
type Cable={id:string;titulo:string;fecha:string};
type Respuesta={ids:string[];tele:Cable[];total:number};
let anteriores:string[]|null=null;let pendiente:Promise<Respuesta>|null=null;let ultima:Respuesta|null=null;let fecha=0;
/** Shared adapter for the existing /api/portada request. No new backend or fake heartbeat. */
export function consultarActividadNoticias():Promise<Respuesta>{
 if(pendiente)return pendiente;if(ultima&&Date.now()-fecha<3000)return Promise.resolve(ultima);
 const ahora=Date.now(),op=`noticias:${ahora}`;
 const emitir=(estado:'normal'|'nuevo'|'actualizando'|'completado'|'error',detalle:string)=>emitirEventoVisual({id:`${op}:${estado}`,modulo:'intelligence',estado,origen:'/api/portada',detalle,fecha:Date.now(),operacion:op});
 emitir('actualizando','Consulta real de noticias en curso.');
 pendiente=(async()=>{
  try{
   const ctrl=new AbortController();const timer=setTimeout(()=>ctrl.abort(),12000);let r:Response;
   try{r=await fetch('/api/portada',{signal:ctrl.signal})}finally{clearTimeout(timer)}
   if(!r.ok)throw new Error('respuesta');const d=await r.json() as Respuesta;
   if(!Array.isArray(d.ids)||!Array.isArray(d.tele)||!d.ids.every(i=>typeof i==='string'))throw new Error('formato');
   const novedades=anteriores?d.ids.filter(id=>!anteriores!.includes(id)).length:0;
   emitir(anteriores?(novedades?'nuevo':'completado'):'normal',anteriores?(novedades?`${novedades} identificadores nuevos frente a la observación anterior de esta sesión.`:'Consulta completada; no se observaron identificadores nuevos.'):'Primera respuesta observada; no se afirma que haya contenido nuevo.');
   anteriores=[...d.ids];ultima=d;fecha=Date.now();return d;
  }catch(e){emitir('error','No se pudo comprobar la fuente. Esto no indica que toda la plataforma esté caída.');throw e}
  finally{pendiente=null}
 })();return pendiente;
}
