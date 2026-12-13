"use client";

// ═══════════════════════════════════════════════════════════════════════════
// v473.1 · MISIÓN 003 — EL AVISO DE LA PRIMERA VEZ (en la portada)
//
// Aparece UNA vez en la vida del aparato, y solo si nunca se eligió nada. No
// es un muro: es una tarjeta pequeña abajo, que se cierra con una × y no
// vuelve a molestar ni en esta ni en ninguna visita. No tapa contenido, no
// bloquea el scroll, no pide nada. La portada sigue siendo la portada.
// ═══════════════════════════════════════════════════════════════════════════

import { useEffect, useState } from "react";
import Link from "next/link";
import { CLAVE_EMBUDO, enviarSenal, fijarInteres, marcarPaso } from "@/lib/mision003/embudo";

const CLAVE_CERRADO = "vg:m3:aviso-cerrado";

export function AvisoEmpezar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (window.localStorage.getItem(CLAVE_EMBUDO)) return; // ya eligió: no se le molesta
      if (window.sessionStorage.getItem(CLAVE_CERRADO)) return; // ya lo cerró hoy
      const t = window.setTimeout(() => setVisible(true), 1200); // deja respirar la portada
      marcarPaso("llega");
      enviarSenal("llega");
      return () => window.clearTimeout(t);
    } catch {
      return;
    }
  }, []);

  if (!visible) return null;

  const cerrar = () => {
    setVisible(false);
    try {
      window.sessionStorage.setItem(CLAVE_CERRADO, "1");
    } catch {
      /* sin almacenamiento: se cerrará igual hasta recargar */
    }
  };

  const yaConozco = () => {
    // dijo que ya conoce la casa: no se le vuelve a preguntar nunca
    fijarInteres(null, true);
    cerrar();
  };

  return (
    <aside
      aria-label="Primera visita"
      style={{
        position: "fixed",
        right: 16,
        bottom: 16,
        zIndex: 60,
        width: "min(340px, calc(100vw - 32px))",
        background: "#0a1219",
        border: "1px solid #1f4a4a",
        borderLeft: "3px solid #22d3ee",
        borderRadius: 12,
        padding: "14px 14px 12px",
        boxShadow: "0 10px 30px rgba(0,0,0,.55)",
        color: "#e6edf3",
        fontFamily: "inherit",
      }}
    >
      <button
        type="button"
        onClick={cerrar}
        aria-label="Cerrar el aviso"
        style={{
          position: "absolute",
          top: 6,
          right: 8,
          background: "none",
          border: "none",
          color: "#66788a",
          fontSize: 16,
          cursor: "pointer",
          lineHeight: 1,
          padding: 4,
        }}
      >
        ×
      </button>

      <p style={{ margin: "0 0 4px", font: "600 10px/1 ui-monospace, monospace", letterSpacing: ".18em", color: "#22d3ee", textTransform: "uppercase" }}>
        Primera vez por aquí
      </p>
      <p style={{ margin: "0 0 10px", fontSize: 13.5, lineHeight: 1.5, color: "#b6c5d3" }}>
        Dinos qué te trae y la casa te lleva a tres salas concretas. Treinta segundos, y sin
        registrarte para nada.
      </p>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        <Link
          href="/empezar"
          onClick={() => enviarSenal("elige")}
          style={{ background: "#22d3ee", color: "#06121a", borderRadius: 8, padding: "8px 12px", fontSize: 13, fontWeight: 650, textDecoration: "none" }}
        >
          Empezar (30 s) →
        </Link>
        <button
          type="button"
          onClick={yaConozco}
          style={{ background: "none", border: "1px solid #1b2833", color: "#9fb0c0", borderRadius: 8, padding: "8px 12px", fontSize: 13, cursor: "pointer" }}
        >
          Ya conozco la casa
        </button>
      </div>
    </aside>
  );
}
