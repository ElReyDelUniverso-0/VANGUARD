"use client";

// ============================================================
// v474.0 EL ESTUDIO — EL REPRODUCTOR de un mundo (editor y galería)
// El mismo motor (motor.ts) y el mismo tablero (lienzo.tsx). Un mundo
// publicado se juega aquí, con teclado o toque, sin ejecutar nada del autor.
// ============================================================

import { useCallback, useEffect, useRef, useState } from "react";
import type { Mundo } from "@/lib/estudio/modelo";
import { iniciarPartida, moverJugador, tocarObjeto, type Estado } from "@/lib/estudio/motor";
import { Tablero } from "./lienzo";
import type { textos } from "@/lib/estudio/idiomas";

type T = ReturnType<typeof textos>;

export function Reproductor({
  mundo,
  t,
  onSalir,
  alturaMaxima = 640,
  vista3d = false,
  idioma = "es",
}: {
  mundo: Mundo;
  t: T;
  onSalir?: () => void;
  alturaMaxima?: number;
  vista3d?: boolean;
  idioma?: string;
}) {
  const [estado, setEstado] = useState<Estado>(() => iniciarPartida(mundo));
  const contenedor = useRef<HTMLDivElement>(null);

  const reiniciar = useCallback(() => setEstado(iniciarPartida(mundo)), [mundo]);

  useEffect(() => {
    const el = contenedor.current;
    if (!el) return;
    const manejar = (e: KeyboardEvent) => {
      if (!el.checkVisibility() || (document.activeElement instanceof HTMLElement && document.activeElement.matches("input,textarea,select,[contenteditable=true]"))) return;
      const paso: Record<string, [number, number]> = {
        ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0],
        w: [0, -1], s: [0, 1], a: [-1, 0], d: [1, 0],
        W: [0, -1], S: [0, 1], A: [-1, 0], D: [1, 0],
      };
      const movimiento = paso[e.key];
      if (!movimiento) return;
      e.preventDefault();
      setEstado((actual) => moverJugador(mundo, actual, movimiento[0], movimiento[1]));
    };
    window.addEventListener("keydown", manejar);
    return () => window.removeEventListener("keydown", manejar);
  }, [mundo]);

  const ultimo = estado.mensajes[estado.mensajes.length - 1] ?? "";

  return (
    <div ref={contenedor}>
      <div style={{ maxWidth: alturaMaxima, margin: "0 auto" }}>
        <Tablero
          vista3d={vista3d} idioma={idioma}
          mundo={mundo}
          estado={estado}
          modo="probar"
          herramienta="seleccionar"
          seleccion=""
          onObjeto={(id) => setEstado((actual) => tocarObjeto(mundo, actual, id))}
          onCasilla={(x, y) => {
            const dx = x - estado.jugador.x;
            const dy = y - estado.jugador.y;
            if (Math.abs(dx) + Math.abs(dy) === 1) {
              setEstado((actual) => moverJugador(mundo, actual, dx, dy));
            }
          }}
        />
      </div>

      <div className="studio-view" role="group" aria-label={t.position} style={{justifyContent:"center",marginTop:10}}>
        {([["↑",0,-1],["←",-1,0],["↓",0,1],["→",1,0]] as const).map(([simbolo,dx,dy])=><button key={simbolo} type="button" className="vg-est-btn" aria-label={t.position+" "+simbolo} onClick={()=>setEstado(actual=>moverJugador(mundo,actual,dx,dy))}>{simbolo}</button>)}
      </div>

      <div className="vg-est-hud">
        {Object.entries(estado.variables).map(([nombre, valor]) => (
          <span key={nombre}>{nombre}: <b>{valor}</b></span>
        ))}
        <span style={{ flex: 1 }} />
        {estado.ganado && <span className="vg-est-win">{t.win}</span>}
        <button className="vg-est-btn mini" onClick={reiniciar}>{t.reset}</button>
        {onSalir && <button className="vg-est-btn mini" onClick={onSalir}>{t.stop}</button>}
      </div>

      <div className="vg-est-hud" style={{ marginTop: 6 }}>
        <span className="vg-est-msg">{ultimo || t.moved}</span>
      </div>
    </div>
  );
}
