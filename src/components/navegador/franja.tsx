"use client";

// ══════════════════════════════════════════════════════════════════════
// v475.0 · LA FRANJA DEL NAVEGADOR — pestañas, atrás y adelante
//
// Se monta en la carcasa de la casa. No aparece si la persona no ha abierto
// pestañas: la navegación normal no paga peaje. En cuanto hay una pestaña,
// la franja enseña dónde estás, deja volver atrás/adelante sin usar el
// historial del sistema, y permite cerrar o fijar.
//
// El estado vive en `almacen-cliente` (localStorage), y la franja mantiene
// el estado sincronizado con la ruta real de Next: una sola verdad.
// ══════════════════════════════════════════════════════════════════════
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { TEXTOS, idiomaDeLaCasa } from "@/lib/navegacion/idiomas";
import { navegador, useNavegador } from "./almacen-cliente";

export function FranjaNavegador() {
  const nav = useNavegador();
  const ruta = usePathname() ?? "/";
  const router = useRouter();
  const [idioma, setIdioma] = useState<keyof typeof TEXTOS>("es");
  const ultima = useRef<string | null>(null);

  useEffect(() => {
    let vivo = true;
    queueMicrotask(() => {
      if (vivo) setIdioma(idiomaDeLaCasa());
    });
    return () => {
      vivo = false;
    };
  }, []);

  // La ruta real manda: si hay pestañas, la activa sigue el camino; si no
  // hay ninguna, solo se anota la visita (historial sin barra de chrome).
  useEffect(() => {
    if (ultima.current === ruta) return;
    ultima.current = ruta;
    if (navegador.estado().pestanas.length > 0) navegador.abrir(ruta);
    else navegador.visitar(ruta);
  }, [ruta]);

  if (nav.pestanas.length === 0) return null;

  const t = TEXTOS[idioma];
  const activa = nav.pestanas.find((p) => p.id === nav.activa);

  return (
    <div className="nv-franja" role="navigation" aria-label={t.navigator}>
      <div className="nv-franja-flechas">
        <button
          type="button"
          className="nv-franja-flecha"
          disabled={nav.atras.length === 0}
          onClick={() => {
            const destino = navegador.atras();
            if (destino) router.push(destino);
          }}
          aria-label={t.back}
          title={t.back}
        >
          ‹
        </button>
        <button
          type="button"
          className="nv-franja-flecha"
          disabled={nav.adelante.length === 0}
          onClick={() => {
            const destino = navegador.adelante();
            if (destino) router.push(destino);
          }}
          aria-label={t.forward}
          title={t.forward}
        >
          ›
        </button>
      </div>

      <ul className="nv-franja-pestanas" role="tablist" aria-label={t.tabs}>
        {nav.pestanas.map((p) => (
          <li key={p.id} className="nv-franja-item" data-on={p.id === nav.activa ? "1" : "0"} data-fija={p.fijada ? "1" : "0"}>
            <button
              type="button"
              role="tab"
              aria-selected={p.id === nav.activa}
              className="nv-franja-tab"
              onClick={() => {
                navegador.activar(p.id);
                if (p.ruta !== ruta) router.push(p.ruta);
              }}
              title={p.ruta}
            >
              {p.fijada && <span aria-hidden="true">★</span>}
              <span className="nv-franja-tab-texto">{p.titulo}</span>
            </button>
            <button
              type="button"
              className="nv-franja-cerrar"
              onClick={() => navegador.cerrar(p.id)}
              aria-label={`${t.closeTab}: ${p.titulo}`}
              title={t.closeTab}
            >
              ×
            </button>
          </li>
        ))}
      </ul>

      <div className="nv-franja-acciones">
        <button
          type="button"
          className="nv-franja-accion"
          onClick={() => {
            navegador.abrirEnPestana("/");
            router.push("/");
          }}
          aria-label={t.newTab}
          title={t.newTab}
        >
          +
        </button>
        {activa && (
          <button
            type="button"
            className="nv-franja-accion"
            onClick={() => (navegador.estaGuardado(activa.ruta) ? navegador.soltar(activa.ruta) : navegador.guardar(activa.ruta, "Favoritos", activa.titulo))}
            aria-label={t.save}
            title={t.save}
            data-on={navegador.estaGuardado(activa.ruta) ? "1" : "0"}
          >
            ★
          </button>
        )}
        <Link href="/navegador" className="nv-franja-accion nv-franja-abrir" title={t.navigator} aria-label={t.navigator}>
          ◱
        </Link>
      </div>
    </div>
  );
}
