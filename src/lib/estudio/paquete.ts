import { validarMundo, type Mundo } from './modelo';
import { CLAVE_MUNDOS, MAX_MUNDOS } from './historial';
import { CLAVE as CLAVE_DISENO, MAX_PROYECTOS, validarProyecto, type Proyecto } from '@/lib/taller/modelo';
import { CLAVE as CLAVE_MAPAS, MAX_MAPAS, normalizar, type DocumentoMapa } from '@/lib/mapas/taller';

export const MAX_PAQUETE = 6_000_000;
export type PaqueteStudio = { formato: 'vanguard.studio/1'; mundos: Mundo[]; disenos: Proyecto[]; mapas: DocumentoMapa[] };
type Almacen = Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>;
export class ErrorPaquete extends Error { constructor(public codigo: 'invalid' | 'limit' | 'storage' | 'rollback') { super(codigo); } }
function lista(x: unknown, max: number): unknown[] {
  if (!Array.isArray(x) || x.length > max) throw new ErrorPaquete('limit');
  return x;
}
function unicos<T extends { id: string }>(xs: T[]): T[] {
  if (new Set(xs.map(x => x.id)).size !== xs.length) throw new ErrorPaquete('invalid');
  return xs;
}
function canonico(x: unknown): string {
 if(Array.isArray(x))return '['+x.map(canonico).join(',')+']';
 if(x&&typeof x==='object')return '{'+Object.entries(x).sort(([a],[b])=>a.localeCompare(b)).map(([k,v])=>JSON.stringify(k)+':'+canonico(v)).join(',')+'}';
 return JSON.stringify(x);
}
function mapa(x: unknown): DocumentoMapa {
  // El normalizador histórico repara entradas; un respaldo no debe perder piezas silenciosamente.
  if (!x || typeof x !== 'object') throw new ErrorPaquete('invalid');
  const d = x as DocumentoMapa;
  if (!Number.isFinite(Date.parse(d.actualizado)) || d.version !== 1 || typeof d.id !== 'string' || !d.id || !Array.isArray(d.puntos) || !Array.isArray(d.trazos)) throw new ErrorPaquete('invalid');
  const r = normalizar(d);
  if (!r || canonico(r) !== canonico({ version:d.version,id:d.id,nombre:d.nombre,lema:d.lema,autor:d.autor,actualizado:d.actualizado,puntos:d.puntos,trazos:d.trazos })) throw new ErrorPaquete('invalid');
  return r;
}
export function validarPaquete(x: unknown): PaqueteStudio {
  if (!x || typeof x !== 'object') throw new ErrorPaquete('invalid');
  const p = x as PaqueteStudio;
  if (p.formato !== 'vanguard.studio/1') throw new ErrorPaquete('invalid');
  const r: PaqueteStudio = { formato:p.formato, mundos:unicos(lista(p.mundos,MAX_MUNDOS).map(validarMundo)), disenos:unicos(lista(p.disenos,MAX_PROYECTOS).map(validarProyecto)), mapas:unicos(lista(p.mapas,MAX_MAPAS).map(mapa)) };
  if (new TextEncoder().encode(JSON.stringify(r)).length > MAX_PAQUETE) throw new ErrorPaquete('limit');
  return r;
}
export function importarPaquete(raw: string): PaqueteStudio {
  if (new TextEncoder().encode(raw).length > MAX_PAQUETE) throw new ErrorPaquete('limit');
  try { return validarPaquete(JSON.parse(raw)); } catch(e) { if(e instanceof ErrorPaquete) throw e; throw new ErrorPaquete('invalid'); }
}
export function leerPaquete(a: Almacen): PaqueteStudio {
  const leer = (k: string) => { const raw = a.getItem(k); if(raw && raw.length > MAX_PAQUETE) throw new ErrorPaquete('limit'); return raw ? JSON.parse(raw) : []; };
  return validarPaquete({ formato:'vanguard.studio/1', mundos:leer(CLAVE_MUNDOS), disenos:leer(CLAVE_DISENO), mapas:leer(CLAVE_MAPAS) });
}
/** Importación aditiva: ningún ID existente se reemplaza, ningún proyecto se expulsa por capacidad. */
export function fusionarPaquetes(actual: PaqueteStudio, entrada: PaqueteStudio): PaqueteStudio {
  const a=validarPaquete(actual), b=validarPaquete(entrada);
  const unir = <T extends {id:string}>(xs:T[],ys:T[]) => [...xs,...ys.filter(y=>!xs.some(x=>x.id===y.id))];
  return validarPaquete({formato:a.formato,mundos:unir(a.mundos,b.mundos),disenos:unir(a.disenos,b.disenos),mapas:unir(a.mapas,b.mapas)});
}
/** Rollback explícito si una escritura falla. Un fallo del rollback se comunica, nunca se declara éxito. */
export function restaurarPaquete(a: Almacen, entrada: PaqueteStudio): PaqueteStudio {
  const nuevo=fusionarPaquetes(leerPaquete(a),entrada);
  const cambios: [string,string][]=[[CLAVE_MUNDOS,JSON.stringify(nuevo.mundos)],[CLAVE_DISENO,JSON.stringify(nuevo.disenos)],[CLAVE_MAPAS,JSON.stringify(nuevo.mapas)]];
  const anteriores = cambios.map(([k])=>[k,a.getItem(k)] as const);
  const escritos: number[]=[];
  try { cambios.forEach(([k,v],i)=>{a.setItem(k,v);escritos.push(i);}); }
  catch { let fallo=false; for(const i of escritos.reverse()){const [k,v]=anteriores[i];try{if(v===null)a.removeItem(k);else a.setItem(k,v);}catch{fallo=true;}} throw new ErrorPaquete(fallo?'rollback':'storage'); }
  return nuevo;
}
