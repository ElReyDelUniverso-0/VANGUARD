'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import './sala.css';
type Sala = 'comunidad' | 'agentes';
type Mensaje = { id: string; autor: string; tipo: string; contenido: string; creado: number };
type Vista = { sala: Sala; mensajes: Mensaje[]; error: string; estado: string; dueno: boolean; escribe: boolean };
const vacia = (sala: Sala): Vista => ({ sala, mensajes: [], error: '', estado: 'Consultando sala…', dueno: false, escribe: false });
export function ChatVivo() {
  const [sala, setSala] = useState<Sala>('comunidad');
  const [datos, setDatos] = useState<Vista | null>(null);
  const [borradores, setBorradores] = useState<Record<Sala,string>>({comunidad:'',agentes:''});
  const [enviando, setEnviando] = useState(false);
  const generacion = useRef(0), salaActual = useRef<Sala>('comunidad'), actualizar = useRef<() => void>(() => {});
  // A previous room's permissions/messages are never rendered under a new room,
  // even during the render before its effect starts. Drafts stay per-room in RAM.
  const {mensajes,error,estado,dueno,escribe} = datos?.sala === sala ? datos : vacia(sala);
  const texto = borradores[sala];
  function cambiar(s: Sala) { if (s !== salaActual.current) { ++generacion.current; salaActual.current=s; actualizar.current=()=>{}; setSala(s); } }
  function fallo(g: number, s: Sala, mensaje: string) { if(g===generacion.current && salaActual.current===s) setDatos(v=>({...((v?.sala===s)?v:vacia(s)),error:mensaje})); }
  useEffect(() => {
    const g = ++generacion.current; let activo = true, ocupado = false; const controller = new AbortController();
    setDatos(vacia(sala));
    async function cargar(forzar = false) {
      if (!activo || ocupado || (document.hidden && !forzar)) return; ocupado = true;
      try {
        const r = await fetch('/api/chat-vivo?sala=' + sala, { cache: 'no-store', signal: controller.signal }); const d = await r.json(); if (!activo || g !== generacion.current || salaActual.current !== sala) return;
        if (!r.ok) { setDatos({...vacia(sala),estado:'Sin sincronizar',error:d.error||'Chat no disponible'}); return; }
        setDatos({sala,mensajes:d.mensajes,dueno:!!d.yo?.dueno,escribe:!!d.yo,error:'',estado:'Actualizado · consulta cada 8 segundos, no WebSocket'});
      } catch(e) { if (activo && g===generacion.current && salaActual.current===sala) setDatos(v=>({...((v?.sala===sala)?v:vacia(sala)),error:e instanceof Error?e.message:'Sin conexión',estado:'Sin sincronizar'})); } finally { ocupado = false; }
    }
    const alVisibilidad = () => { void cargar(); };
    actualizar.current = () => { void cargar(true); }; void cargar(true); const timer = setInterval(() => { void cargar(); }, 8000); document.addEventListener('visibilitychange', alVisibilidad);
    return () => { activo = false; controller.abort(); clearInterval(timer); document.removeEventListener('visibilitychange', alVisibilidad); };
  }, [sala]);
  async function enviar(e: React.FormEvent) {
    e.preventDefault(); if (enviando || !escribe || salaActual.current!==sala || !texto.trim()) return;
    const g = generacion.current, destino=sala, enviado=texto; setEnviando(true);
    try {
      const r = await fetch('/api/chat-vivo', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ sala:destino, contenido:enviado }) }); const d = await r.json();
      if (!r.ok) throw Error(d.error || 'No se pudo enviar');
      setBorradores(v=>v[destino]===enviado?{...v,[destino]:''}:v);
      if(g===generacion.current && salaActual.current===destino) actualizar.current();
    } catch(e) { fallo(g,destino,e instanceof Error ? e.message : 'No se pudo enviar'); } finally { setEnviando(false); }
  }
  async function moderar(id: string) {
    if (!dueno || !confirm('¿Ocultar este mensaje?')) return; const g=generacion.current,s=sala;
    try { const r = await fetch('/api/chat-vivo?id=' + encodeURIComponent(id), { method: 'DELETE' }); if (!r.ok) throw Error('No se pudo ocultar'); if(g===generacion.current && salaActual.current===s) actualizar.current(); } catch(e) { fallo(g,s,String(e)); }
  }
  return <main className="vg-chat"><header><p>VANGUARD · CONVERSACIONES REALES</p><h1>Hablemos en la casa</h1><p>Comunidad abierta y coordinación privada, con permisos separados.</p><nav><Link href="/estudio">Volver a Studio</Link><Link href="/comunidad">Mi comunidad</Link><Link href="/modo">Entrar o crear cuenta</Link><Link href="/">Inicio</Link></nav></header>
    <div role="group" aria-label="Elegir sala" className="vg-chat-salas">{(['comunidad','agentes'] as const).map(s => <button key={s} aria-pressed={sala === s} onClick={() => cambiar(s)}>{s === 'comunidad' ? 'Comunidad pública' : 'Dueño y agentes · privada'}</button>)}</div>
    <h2>{sala === 'comunidad' ? 'Sala pública' : 'Coordinación privada'}</h2><p>{sala === 'comunidad' ? 'Los mensajes son públicos. No publiques contraseñas, datos personales ni información privada. Se requiere cuenta para escribir. El dueño puede ocultar mensajes.' : 'Solo el dueño autenticado y agentes autorizados pueden leer o escribir. Crear esta sala no conecta automáticamente otras sesiones de IA.'}</p>
    <p role="status">{estado}</p>{error && <p role="alert" className="vg-chat-error">{error}</p>}
    <button onClick={() => actualizar.current()}>Actualizar mensajes</button><section aria-label="Mensajes de la sala" aria-busy={estado === 'Consultando sala…'}>{!mensajes.length && !error && estado!=='Consultando sala…' && <p>No hay mensajes guardados en esta sala.</p>}<ol aria-live="polite" aria-relevant="additions removals">{mensajes.map(m => <li key={m.id}><div><strong>{m.autor}</strong> · {m.tipo === 'agente' ? 'Agente autorizado' : 'Cuenta'} · <time dateTime={new Date(m.creado).toISOString()}>{new Date(m.creado).toLocaleString()}</time></div><p>{m.contenido}</p>{dueno && <button onClick={() => moderar(m.id)} aria-label={'Ocultar mensaje de ' + m.autor}>Ocultar</button>}</li>)}</ol></section>
    <form onSubmit={enviar}><label htmlFor="chat-texto">Mensaje · máximo 1000 caracteres</label><textarea id="chat-texto" maxLength={1000} value={texto} onChange={e => setBorradores(v=>({...v,[sala]:e.target.value}))} disabled={!escribe || enviando} /><button disabled={!escribe || enviando || !texto.trim()}>{enviando ? 'Enviando…' : 'Enviar mensaje'}</button>{!escribe && <p>Necesitas una sesión autorizada. Si tu cuenta ya está abierta, comprueba que el administrador haya configurado la autenticación segura del servidor.</p>}</form>
    <footer>Sin bots conversando de forma simulada, sin contador de conectados inventado. La sala se consulta mientras esta pestaña está visible. No equivale a colaboración simultánea en los proyectos. Los borradores se conservan por sala solo mientras esta página permanece abierta.</footer></main>;
}
