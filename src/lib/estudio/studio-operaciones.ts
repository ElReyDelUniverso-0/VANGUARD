import { LADO, MAX_OBJETOS, objetoNuevo, type Mundo } from './modelo';
export function moverPieza(m:Mundo,id:string,x:number,y:number):boolean {
 if(!Number.isInteger(x)||!Number.isInteger(y)||x<0||y<0||x>=LADO||y>=LADO)return false;
 const o=m.objetos.find(o=>o.id===id);if(!o||m.objetos.some(v=>v.id!==id&&v.x===x&&v.y===y))return false;
 o.x=x;o.y=y;return true;
}
export function duplicarPieza(m:Mundo,id:string):boolean {
 const o=m.objetos.find(o=>o.id===id);if(!o||m.objetos.length>=MAX_OBJETOS)return false;
 for(let dy=0;dy<LADO;dy++)for(let dx=0;dx<LADO;dx++){const x=(o.x+dx)%LADO,y=(o.y+dy)%LADO;if(!m.objetos.some(v=>v.x===x&&v.y===y)){m.objetos.push({...o,id:objetoNuevo(o.tipo,x,y).id,x,y});return true;}}
 return false;
}
/** Quitar una pieza también quita sus referencias; nunca deja un JSON que no se pueda reabrir. */
export function quitarPieza(m:Mundo,id:string):void {
 m.objetos=m.objetos.filter(o=>o.id!==id);
 m.reglas=m.reglas.filter(r=>r.objetoId!==id).map(r=>({...r,acciones:r.acciones.filter(a=>!('objetoId' in a)||a.objetoId!==id)})).filter(r=>r.acciones.length>0);
}
