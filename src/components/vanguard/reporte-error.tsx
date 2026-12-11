"use client";
// ============================================================
// v473.0 · MISIÓN 002 · FASE 5 — REPORTE DE ERRORES POR PÁGINA
// Departamento «Comunidad y participación»: el dato señalado se reporta SIN
// salir de la ficha. Usa la puerta EXISTENTE /api/denuncias (category
// «ERROR_DATO», location = la ruta exacta de la ficha) — sin tablas nuevas,
// sin cuentas nuevas, con los mismos muros anti-spam de siempre (5/día,
// 3 minutos entre reportes). La casa lo revisa en /denuncias.
// ============================================================

import { useState } from "react";

type Estado = "cerrado" | "abierto" | "enviando" | "hecho" | "fallo";

export function ReporteError({ ruta, etiqueta }: { ruta: string; etiqueta?: string }) {
  const [estado, setEstado] = useState<Estado>("cerrado");
  const [autor, setAutor] = useState("");
  const [detalle, setDetalle] = useState("");
  const [mensaje, setMensaje] = useState("");

  if (estado === "cerrado") {
    return (
      <button
        type="button"
        onClick={() => setEstado("abierto")}
        className="mt-3 font-mono text-[10px] uppercase tracking-widest text-zinc-500 border border-zinc-800 rounded-sm px-2 py-1 hover:text-amber-300 hover:border-amber-800/60 transition-colors"
      >
        ⚑ ¿Hay un error en esta ficha?
      </button>
    );
  }

  if (estado === "hecho") {
    return (
      <div className="mt-3 rounded-sm border border-emerald-900/60 bg-zinc-950/40 px-3 py-2">
        <div className="font-mono text-[9px] uppercase tracking-widest text-emerald-400">REPORTADO</div>
        <p className="mt-1 text-[12px] text-zinc-300">
          Gracias. El reporte queda registrado con el dato señalado y la ruta de esta ficha, para la
          revisión de la casa.
        </p>
        <button
          type="button"
          onClick={() => {
            setEstado("cerrado");
            setDetalle("");
          }}
          className="mt-2 font-mono text-[10px] uppercase tracking-widest text-zinc-500 hover:text-zinc-300"
        >
          ← volver
        </button>
      </div>
    );
  }

  return (
    <form
      className="mt-3 rounded-sm border border-zinc-800 bg-zinc-950/40 px-3 py-2"
      onSubmit={async (e) => {
        e.preventDefault();
        setEstado("enviando");
        setMensaje("");
        try {
          const r = await fetch("/api/denuncias", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              author: autor.trim() || "anónimo",
              country: "us",
              category: "ERROR_DATO",
              title: `Error en ${etiqueta || ruta}`.slice(0, 140),
              detail: detalle.trim(),
              location: ruta.slice(0, 120),
            }),
          });
          const j = (await r.json().catch(() => ({}))) as { error?: string };
          if (r.ok) {
            setEstado("hecho");
          } else {
            setEstado("fallo");
            setMensaje(j.error || `La puerta respondió ${r.status}.`);
          }
        } catch {
          setEstado("fallo");
          setMensaje("Sin conexión con la casa — inténtalo de nuevo en un momento.");
        }
      }}
    >
      <div className="font-mono text-[9px] uppercase tracking-widest text-amber-400">
        REPORTE DE ERROR · {etiqueta || ruta}
      </div>
      <p className="mt-1 text-[11px] leading-relaxed text-zinc-400">
        Señala el dato equivocado. Se guarda la ruta exacta de esta ficha para que la casa encuentre el error
        sin buscarse la vida.
      </p>
      <input
        value={autor}
        onChange={(e) => setAutor(e.target.value)}
        maxLength={40}
        placeholder="tu nombre o alias (opcional)"
        className="mt-2 w-full rounded-sm border border-zinc-800 bg-zinc-950 px-2 py-1 font-mono text-[11px] text-zinc-200 placeholder:text-zinc-600"
      />
      <textarea
        value={detalle}
        onChange={(e) => setDetalle(e.target.value)}
        maxLength={3000}
        rows={3}
        placeholder="qué dato está mal y cuál sería el correcto (mínimo 20 caracteres)"
        className="mt-2 w-full rounded-sm border border-zinc-800 bg-zinc-950 px-2 py-1 font-mono text-[11px] text-zinc-200 placeholder:text-zinc-600"
      />
      <div className="mt-2 flex items-center gap-2">
        <button
          type="submit"
          disabled={estado === "enviando" || detalle.trim().length < 20}
          className="rounded-sm border border-amber-800/60 px-2 py-1 font-mono text-[10px] uppercase tracking-widest text-amber-300 disabled:opacity-40"
        >
          {estado === "enviando" ? "enviando…" : "enviar reporte"}
        </button>
        <button
          type="button"
          onClick={() => setEstado("cerrado")}
          className="font-mono text-[10px] uppercase tracking-widest text-zinc-500 hover:text-zinc-300"
        >
          cancelar
        </button>
      </div>
      {estado === "fallo" && mensaje && (
        <p className="mt-2 font-mono text-[10px] text-red-400">{mensaje}</p>
      )}
    </form>
  );
}
