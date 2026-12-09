"use client";

// Simulación opt-in. No es un detector de publicaciones ni un indicador OSINT.
import { useEffect, useState } from "react";
import Link from "next/link";
import { eventosPulso, pulsoActual } from "@/lib/mente-data";
import { iniciarSondeoVisible } from "@/lib/actualizaciones/sondeo-visible";

export function PulsoAuto() {
  const [abierto, setAbierto] = useState(false);
  const [ahora, setAhora] = useState<number | null>(null);
  useEffect(() => {
    if (!abierto) return;
    return iniciarSondeoVisible(async () => { setAhora(Date.now()); }, 15_000);
  }, [abierto]);
  const eventos = ahora === null ? [] : eventosPulso(pulsoActual(ahora));
  return <section aria-label="Simulación de La Mente" style={{border:"1px solid #65552d",borderRadius:10,padding:20,color:"#e9e2cf",background:"#17150e"}}>
    <h2 style={{fontSize:20,marginTop:0}}>La Mente · simulación</h2>
    <p>Ejercicio generado por un reloj determinista. No son noticias, alertas verificadas ni mediciones del riesgo real.</p>
    <button type="button" onClick={() => setAbierto(!abierto)} aria-expanded={abierto} style={{minHeight:44,padding:"10px 16px",background:"#ffcf55",color:"#17140a",border:0,borderRadius:6}}>{abierto ? "Cerrar simulación" : "Explorar simulación"}</button>
    {abierto && <div>{ahora === null ? <p role="status">Preparando ejercicio…</p> : <><p>Escenarios simulados · ciclo {pulsoActual(ahora)}</p><ul>{eventos.map((e,i) => <li key={i}>{e.titulo} <small>· escenario ficticio</small></li>)}</ul></>}<Link href="/sala/mente" prefetch={false} style={{display:"inline-block",padding:"12px 0",color:"#ffcf55"}}>Abrir La Mente ↗</Link></div>}
  </section>;
}
