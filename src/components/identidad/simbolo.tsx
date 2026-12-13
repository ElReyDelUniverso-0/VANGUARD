'use client';
import { FORMA_D,sigiloDe } from '@/lib/simbolos-vivos/modelo';
import { IDENTIDADES,ETIQUETAS,estadoObservado,type ModuloVisual } from '@/lib/simbolos-vivos/contrato';
import { useVidaStore } from '@/lib/simbolos-vivos/estado';
import { useIdentidad } from './proveedor';
export function SimboloModulo({modulo,conEstado=false}:{modulo:ModuloVisual;conEstado?:boolean}){
 const id=IDENTIDADES[modulo];const s=sigiloDe(id.sigilo);const a=useVidaStore(x=>x.actividad[modulo]);const {ahora}=useIdentidad();const estado=estadoObservado(a,ahora||Date.now());
 return <span className="vl-module" data-vl-state={estado} title={a?`${ETIQUETAS[estado]} · ${a.evento.detalle} · ${a.evento.origen}`:'Sin observación de actividad en esta sesión; no significa que el servicio esté inactivo.'}>
  <span className="vl-symbol" data-vl-behavior={id.comportamiento} data-vl-surface="simbolo" aria-hidden="true">
   <svg viewBox="0 0 48 48" fill="none" focusable="false" style={{color:s.acento}}><path className="vl-outline" d={FORMA_D[s.forma]} stroke="currentColor" strokeWidth="1.2"/><g className="vl-core" style={{transformOrigin:'24px 24px'}}>{s.piezas.map((p,i)=><path key={i} d={p.d} transform={p.transform} stroke="currentColor" strokeWidth="1.4" fill={p.relleno?'currentColor':'none'}/>)}</g><circle className="vl-satellite" cx="24" cy="5" r="1.5" fill="currentColor"/></svg>
  </span>
  {!conEstado && a && <span className="vl-sr">{ETIQUETAS[estado]}: {a.evento.detalle}</span>}
  {conEstado&&<span className="vl-status"><b>{id.nombre}</b><span>{a?ETIQUETAS[estado]:'Sin señal observada'}</span></span>}
 </span>;
}
