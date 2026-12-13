// v474.0 MISIÓN 002 · DEPARTAMENTO DE MAPAS — buscador de lugares con ficha.
// Busca en Nominatim (OpenStreetMap) vía /api/mapas/buscar y muestra la ficha
// de cada lugar: nombre, categoría, centro y bbox (los mismos delimitadores
// que usan los mapas de la casa). Atribución OSM impresa siempre.
"use client";

import { useState } from "react";

type Lugar = {
  nombre: string;
  ficha: string;
  categoria: string;
  centro: { lat: number; lng: number };
  bbox: { sur: number; norte: number; oeste: number; este: number } | null;
  fuente: string;
};

export function BuscadorLugares() {
  const [q, setQ] = useState("");
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lugares, setLugares] = useState<Lugar[]>([]);

  async function buscar(e: React.FormEvent) {
    e.preventDefault();
    if (q.trim().length < 2) return;
    setCargando(true);
    setError(null);
    try {
      const r = await fetch(`/api/mapas/buscar?q=${encodeURIComponent(q.trim())}`);
      const j = await r.json();
      if (!j.ok) {
        setError(j.error ?? "La fuente no respondió");
        setLugares([]);
        return;
      }
      setLugares(j.lugares);
      if (j.lugares.length === 0) setError("Sin resultados para esa búsqueda — nada inventado");
    } catch {
      setError("No se pudo consultar OpenStreetMap — sin resultados fabricados");
    } finally {
      setCargando(false);
    }
  }

  return (
    <section className="mt-10">
      <h3 className="text-sm uppercase tracking-[0.3em] text-amber-200/80">
        Buscador de lugares · ficha con bbox
      </h3>
      <form onSubmit={buscar} className="mt-3 flex gap-2">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Busca un lugar: ciudad, región, país…"
          className="flex-1 border border-neutral-700 bg-neutral-950 px-3 py-2 text-sm text-neutral-200 placeholder:text-neutral-600"
        />
        <button
          type="submit"
          disabled={cargando}
          className="border border-amber-700 bg-amber-700/10 px-4 py-2 text-xs text-amber-300 disabled:opacity-50"
        >
          {cargando ? "Buscando…" : "Buscar"}
        </button>
      </form>
      {error && (
        <p className="mt-3 border border-red-900 bg-red-950/30 p-3 text-xs text-red-300">{error}</p>
      )}
      <div className="mt-4 space-y-3">
        {lugares.map((l, i) => (
          <article key={i} className="border border-neutral-800 bg-neutral-950 p-4">
            <h4 className="text-sm font-semibold text-neutral-100">{l.nombre}</h4>
            <p className="mt-1 text-xs text-neutral-400">{l.ficha}</p>
            <p className="mt-2 text-[11px] text-amber-200/70">{l.categoria}</p>
            <p className="mt-1 text-[11px] text-neutral-500">
              Centro: {l.centro.lat.toFixed(3)}, {l.centro.lng.toFixed(3)}
              {l.bbox && (
                <> · bbox [{l.bbox.sur.toFixed(2)}, {l.bbox.norte.toFixed(2)}, {l.bbox.oeste.toFixed(2)}, {l.bbox.este.toFixed(2)}]</>
              )}
            </p>
            <p className="mt-1 text-[10px] text-neutral-600">Fuente: {l.fuente}</p>
          </article>
        ))}
      </div>
      <p className="mt-3 text-[10px] text-neutral-600">
        © colaboradores de OpenStreetMap (ODbL) · geocodificación Nominatim
      </p>
    </section>
  );
}
