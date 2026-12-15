"use client";
import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';
import { useLangStore } from '@/lib/i18n';
import { studioTextos } from '@/lib/estudio/studio-idiomas';
import { importarPaquete, leerPaquete, restaurarPaquete, MAX_PAQUETE, type PaqueteStudio } from '@/lib/estudio/paquete';
import { Estudio } from './estudio';
import './studio.css';
const Diseno = dynamic(()=>import('@/components/taller/entrada').then(m=>m.EntradaTaller),{ssr:false});
const Mapas = dynamic(()=>import('@/components/mapas/taller-mapa').then(m=>m.TallerMapa),{ssr:false});
type Pestana = 'worlds'|'design'|'maps'|'library';
const TABS: Pestana[]=['worlds','design','maps','library'];
export function Studio() {
 const idioma=useLangStore(s=>s.lang), t=studioTextos(idioma);
 const [tab,setTab]=useState<Pestana>('worlds');
 const [abiertas,setAbiertas]=useState<Pestana[]>(['worlds']);
 const [biblioteca,setBiblioteca]=useState<PaqueteStudio|null>(null);
 const [pendiente,setPendiente]=useState<PaqueteStudio|null>(null);
 const [mensaje,setMensaje]=useState('');
 const [error,setError]=useState(false);
 const [importado,setImportado]=useState(false);
 const archivo=useRef<HTMLInputElement>(null);
 const fallo=()=>{setError(true);setMensaje(t.invalid);};
 function cambiar(k:Pestana){setTab(k);setAbiertas(v=>v.includes(k)?v:[...v,k]);history.replaceState(null,'','#'+k);}
 useEffect(()=>{let vivo=true;queueMicrotask(()=>{if(!vivo)return;const h=location.hash.slice(1) as Pestana;if(TABS.includes(h)){setTab(h);setAbiertas(h==='worlds'?['worlds']:['worlds',h]);}});return()=>{vivo=false};},[]);
 useEffect(()=>{if(tab!=='library')return;let vivo=true;queueMicrotask(()=>{if(!vivo)return;try{setBiblioteca(leerPaquete(localStorage));setError(false);setMensaje('');}catch{setError(true);setMensaje(t.invalid);}});return()=>{vivo=false};},[tab,t.invalid]);
 function respaldo(){try{const p=leerPaquete(localStorage);const blob=new Blob([JSON.stringify(p)],{type:'application/json'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='vanguard-studio.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);setBiblioteca(p);setMensaje('');setError(false);}catch{fallo();}}
 async function preparar(f:File){try{if(f.size>MAX_PAQUETE)throw Error();setPendiente(importarPaquete(await f.text()));setError(false);setMensaje('');}catch{fallo();}}
 function restaurar(){if(!pendiente)return;try{const p=restaurarPaquete(localStorage,pendiente);setBiblioteca(p);setPendiente(null);setImportado(true);setMensaje(t.imported);setError(false);}catch{fallo();}}
 return <div id="vg-studio" className="vg-studio">
  <header className="studio-head"><div><p>VANGUARD / CREATOR TOOLS</p><h1>Vanguard Studio</h1><p>{t.subtitle}</p></div><div className="studio-home"><span className="studio-local">{t.local}</span><nav aria-label="Vanguard"><a href="/">← VANGUARD</a><a href="/chat">Chat</a><a href="/config">{t.settings}</a></nav></div></header>
  <nav className="studio-tabs" role="tablist" aria-label="Vanguard Studio" onKeyDown={e=>{const i=TABS.indexOf(tab);let n=i;if(e.key==='ArrowRight')n=(i+1)%TABS.length;else if(e.key==='ArrowLeft')n=(i+TABS.length-1)%TABS.length;else if(e.key==='Home')n=0;else if(e.key==='End')n=TABS.length-1;else return;e.preventDefault();cambiar(TABS[n]);document.getElementById('studio-tab-'+TABS[n])?.focus();}}>
   {TABS.map(k=><button key={k} type="button" role="tab" id={'studio-tab-'+k} aria-controls={'studio-panel-'+k} aria-selected={tab===k} tabIndex={tab===k?0:-1} onClick={()=>cambiar(k)}>{t[k]}</button>)}
  </nav>
  <p className="studio-intro">{tab==='worlds'?t.worldHelp:tab==='design'?t.designHelp:tab==='maps'?t.mapsHelp:t.savedOnly}</p>
  {(['worlds','design','maps'] as const).map(k=><section key={k} role="tabpanel" id={'studio-panel-'+k} aria-labelledby={'studio-tab-'+k} hidden={tab!==k} tabIndex={0}>
   {abiertas.includes(k)&&(k==='worlds'?<Estudio idioma={idioma} activo={tab===k}/>:k==='design'?<Diseno/>:<Mapas activo={tab===k}/>)}
  </section>)}
  <section role="tabpanel" id="studio-panel-library" aria-labelledby="studio-tab-library" hidden={tab!=='library'} tabIndex={0} className="studio-library">
   <div className="studio-actions"><button type="button" onClick={respaldo}>{t.backup}</button><button type="button" onClick={()=>archivo.current?.click()}>{t.restore}</button><input ref={archivo} type="file" accept="application/json,.json" hidden aria-label={t.restore} onChange={e=>{const f=e.target.files?.[0];if(f)void preparar(f);e.target.value='';}}/></div>
   {pendiente&&<div className="studio-confirm"><p>{t.packageReady}</p><p>{t.worlds}: {pendiente.mundos.length} · {t.design}: {pendiente.disenos.length} · {t.maps}: {pendiente.mapas.length}</p><p>{t.conflicts}</p><button type="button" onClick={restaurar}>{t.confirm}</button><button type="button" onClick={()=>setPendiente(null)}>{t.cancel}</button></div>}
   {mensaje&&<p role={error?'alert':'status'} className={error?'studio-error':'studio-status'}>{mensaje}</p>}
   {importado&&<button type="button" onClick={()=>location.reload()}>{t.reload}</button>}
   <div className="studio-projects">{biblioteca&&(['worlds','design','maps'] as const).map(k=>{const xs=k==='worlds'?biblioteca.mundos:k==='design'?biblioteca.disenos:biblioteca.mapas;return <article key={k}><h2>{t[k]} <span>{xs.length}</span></h2>{xs.length===0?<p>{t.empty}</p>:<ul>{xs.map(x=><li key={x.id}><strong>{x.nombre}</strong><small>{new Date(x.actualizado).toLocaleDateString(idioma)}</small></li>)}</ul>}<button type="button" onClick={()=>cambiar(k)}>{t[k]} →</button></article>;})}</div>
   <aside className="studio-publish"><h2>{t.publish}</h2><a href="/estudio/galeria">{t.worlds} →</a><a href="/creadores">La Forja →</a></aside>
  </section>
  <footer className="studio-scope">{t.scope}</footer>
 </div>;
}
