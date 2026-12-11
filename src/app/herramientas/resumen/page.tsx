"use client";
// ============================================================
// v473.0 · MISIÓN 002 · FASE 5 — /herramientas/resumen · EL GUION VERIFICABLE
// Departamento «Contenido social y distribución» (estado: sin construir →
// primera pieza real): una plantilla de resumen de artículo que genera un
// texto corto VERIFICABLE. Cada frase de la salida corresponde a un campo
// relleno por el usuario — la herramienta no inventa métricas, ni tendencias,
// ni adjetivos. Si un campo está vacío, la frase NO sale (se declara, no se
// rellena). Todo local: sin red, sin IA, sin guardar nada.
// Acepta ?t= (titular) y ?f= (fuente) para llegar con el cable precargado
// desde /noticia/[id].
// ============================================================

import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { EstadoSala } from "@/components/vanguard/estado-sala";

function GuionInterior() {
  const sp = useSearchParams();
  const [titular, setTitular] = useState(sp.get("t") ?? "");
  const [fuente, setFuente] = useState(sp.get("f") ?? "");
  const [fecha, setFecha] = useState(sp.get("d") ?? "");
  const [donde, setDonde] = useState("");
  const [d1, setD1] = useState("");
  const [d2, setD2] = useState("");
  const [d3, setD3] = useState("");
  const [copiado, setCopiado] = useState(false);

  const salida = useMemo(() => {
    const frases: string[] = [];
    if (titular.trim()) frases.push(`▸ ${titular.trim()}`);
    const linea: string[] = [];
    if (fuente.trim()) linea.push(`Fuente: ${fuente.trim()}`);
    if (fecha.trim()) linea.push(`fecha: ${fecha.trim()}`);
    if (donde.trim()) linea.push(`lugar declarado: ${donde.trim()}`);
    if (linea.length) frases.push(linea.join(" · "));
    for (const d of [d1, d2, d3]) {
      const t = d.trim();
      if (t) frases.push(`— ${t}`);
    }
    if (frases.length) frases.push("Resumen generado por la plantilla de VANGUARD: cada línea corresponde a un campo declarado; nada se añade ni se redondea.");
    return frases.join("\n");
  }, [titular, fuente, fecha, donde, d1, d2, d3]);

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-200">
      <header className="border-b border-zinc-800 px-4 sm:px-5 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="font-mono text-[10px] uppercase tracking-widest text-amber-400">
            LA CASA · HERRAMIENTAS · DISTRIBUCIÓN
          </div>
          <h1 className="mt-2 text-2xl sm:text-3xl font-bold text-zinc-100">El guion verificable</h1>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-zinc-400">
            Un resumen corto de artículo para compartir, construido SOLO con lo que tú declaras. La plantilla
            no inventa métricas ni tendencias: cada frase de la salida viene de un campo del formulario. Lo
            que dejes vacío, no aparece.
          </p>
        </div>
      </header>

      <section className="max-w-4xl mx-auto px-4 sm:px-5 py-8 grid gap-6 lg:grid-cols-2">
        <div className="space-y-3">
          <Campo etiqueta="Titular del artículo" valor={titular} set={setTitular} max={140} />
          <div className="grid grid-cols-2 gap-3">
            <Campo etiqueta="Fuente (agencia/medio)" valor={fuente} set={setFuente} max={60} />
            <Campo etiqueta="Fecha (aaaa-mm-dd)" valor={fecha} set={setFecha} max={20} />
          </div>
          <Campo etiqueta="Lugar declarado (opcional)" valor={donde} set={setDonde} max={60} />
          <Campo etiqueta="Dato clave 1 (hecho + su fuente)" valor={d1} set={setD1} max={220} />
          <Campo etiqueta="Dato clave 2 (hecho + su fuente)" valor={d2} set={setD2} max={220} />
          <Campo etiqueta="Dato clave 3 (hecho + su fuente)" valor={d3} set={setD3} max={220} />
        </div>

        <div>
          <div className="rounded-sm border border-zinc-800 bg-zinc-950/40 px-4 py-3">
            <div className="font-mono text-[9px] uppercase tracking-widest text-zinc-500">SALIDA</div>
            {salida ? (
              <pre className="mt-2 whitespace-pre-wrap font-mono text-[11px] leading-relaxed text-zinc-200">
                {salida}
              </pre>
            ) : (
              <div className="mt-2">
                <EstadoSala
                  tipo="vacio"
                  titulo="Aún no hay guion"
                  texto="Rellena al menos el titular: la salida se construye campo a campo, sin rellenar huecos por su cuenta."
                />
              </div>
            )}
            <button
              type="button"
              disabled={!salida}
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(salida);
                  setCopiado(true);
                  setTimeout(() => setCopiado(false), 2000);
                } catch {
                  setCopiado(false);
                }
              }}
              className="mt-3 rounded-sm border border-amber-800/60 px-2 py-1 font-mono text-[10px] uppercase tracking-widest text-amber-300 disabled:opacity-40"
            >
              {copiado ? "copiado ✓" : "copiar guion"}
            </button>
          </div>
          <p className="mt-3 font-mono text-[10px] leading-relaxed text-zinc-600">
            REGLA: si un dato no tiene fuente, no va en el guion. La distribución sin verificación es el
            primer paso del ruido.
          </p>
        </div>
      </section>
    </main>
  );
}

function Campo({
  etiqueta,
  valor,
  set,
  max,
}: {
  etiqueta: string;
  valor: string;
  set: (v: string) => void;
  max: number;
}) {
  return (
    <label className="block">
      <span className="font-mono text-[9px] uppercase tracking-widest text-zinc-500">{etiqueta}</span>
      <input
        value={valor}
        maxLength={max}
        onChange={(e) => set(e.target.value)}
        className="mt-1 w-full rounded-sm border border-zinc-800 bg-zinc-950 px-2 py-1.5 font-mono text-[11px] text-zinc-200"
      />
    </label>
  );
}

export default function ResumenPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-zinc-950" />}>
      <GuionInterior />
    </Suspense>
  );
}
