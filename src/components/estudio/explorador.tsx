"use client";
import { useState } from 'react';
import { LADO, type Mundo } from '@/lib/estudio/modelo';
import type { StudioTextos } from '@/lib/estudio/studio-idiomas';
import type { Seleccion } from './propiedades';
export function Explorador({mundo,seleccion,onSeleccion,onMover,t}:{mundo:Mundo;seleccion:Seleccion;onSeleccion:(s:Seleccion)=>void;onMover:(id:string,x:number,y:number)=>void;t:StudioTextos}){
 const [buscar,setBuscar]=useState('');const q=buscar.trim().toLocaleLowerCase();const objeto=mundo.objetos.find(o=>seleccion.tipo==='objeto'&&o.id===seleccion.id);
 return <section className="studio-explorer" aria-label={t.explorer}><h3>{t.explorer}</h3><p className="vg-est-nota">{t.selectHelp}</p><input type="search" className="vg-est-input" aria-label={t.search} placeholder={t.search} value={buscar} maxLength={80} onChange={e=>setBuscar(e.target.value)}/>
 <div className="studio-explorer-list"><button type="button" className="vg-est-btn" aria-pressed={seleccion.tipo==='mundo'} onClick={()=>onSeleccion({tipo:'mundo',id:''})}>{t.world} · {mundo.nombre}</button>
 {mundo.personajes.filter(p=>p.nombre.toLocaleLowerCase().includes(q)).map(p=><button type="button" className="vg-est-btn" key={p.id} aria-pressed={seleccion.tipo==='personaje'&&seleccion.id===p.id} onClick={()=>onSeleccion({tipo:'personaje',id:p.id})}>{t.characters} · {p.nombre}<small>{p.x+1},{p.y+1}</small></button>)}
 {mundo.objetos.filter(o=>(o.nombre+' '+o.tipo).toLocaleLowerCase().includes(q)).map(o=><button type="button" className="vg-est-btn" key={o.id} aria-pressed={seleccion.tipo==='objeto'&&seleccion.id===o.id} onClick={()=>onSeleccion({tipo:'objeto',id:o.id})}>{o.nombre}<small>{o.x+1},{o.y+1}</small></button>)}</div>
 {objeto&&<fieldset className="studio-transform"><legend>{t.move} · 1–{LADO}</legend>{(['x','y'] as const).map(k=><label key={k}>{k.toUpperCase()}<input type="number" className="vg-est-input" min={1} max={LADO} step={1} aria-label={t.move+' '+k.toUpperCase()} value={objeto[k]+1} onChange={e=>{const n=Number(e.target.value)-1;if(Number.isInteger(n))onMover(objeto.id,k==='x'?n:objeto.x,k==='y'?n:objeto.y);}}/></label>)}</fieldset>}
 </section>;
}
