// v474.0 MISIÓN 002 · DEPARTAMENTO DE ECOSISTEMAS — cadena trófica.
// MODELO determinista de flujo de energía: productor → consumidor primario →
// secundario → descomponedor. NO es una simulación de ecosistema real ni
// predice poblaciones: es el modelo escolar de transferencia energética
// (regla del 10 %, Lindeman 1942) ejecutándose con los números que el
// usuario pone. Etiquetado como MODELO en pantalla; los números que salen
// salen de la fórmula, no de la naturaleza.
"use client";

import { useState } from "react";

const NIVELES = [
  { id: "productor", nombre: "Productor", ejemplo: "hierba, fitoplancton", color: "#4ade80" },
  { id: "primario", nombre: "Consumidor primario", ejemplo: "conejo, sardina", color: "#fbbf24" },
  { id: "secundario", nombre: "Consumidor secundario", ejemplo: "serpiente, pez", color: "#f59e0b" },
  { id: "descomponedor", nombre: "Descomponedor", ejemplo: "hongos, bacterias", color: "#a78bfa" },
] as const;

export function CadenaTrofica() {
  const [energia, setEnergia] = useState(10000); // kcal/m²/año que entra al productor
  const [eficiencia, setEficiencia] = useState(10); // % de transferencia (Lindeman)
  const [muerte, setMuerte] = useState(20); // % de cada nivel que va a descomponedores

  // Modelo: cada nivel entrega eficiencia % al siguiente; muerte % se descompone.
  const flujo: number[] = [energia];
  for (let i = 1; i < 3; i++) flujo.push(flujo[i - 1] * (eficiencia / 100));
  const aDescomponedores = flujo.reduce((s, v) => s + v * (muerte / 100), 0);
  const barras = [...flujo, aDescomponedores];
  const max = Math.max(...barras, 1);

  return (
    <section className="mt-8 border border-neutral-800 bg-neutral-950 p-5">
      <h3 className="text-xs uppercase tracking-[0.3em] text-amber-200/80">
        Cadena trófica · modelo de flujo energético
      </h3>
      <p className="mt-2 text-[11px] leading-relaxed text-neutral-500">
        MODELO, no naturaleza: aplica la regla del 10 % de Lindeman (1942) a los números que tú
        pones. Sirve para entender la pirámide de energía — no predice poblaciones reales.
      </p>

      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <label className="text-[11px] text-neutral-400">
          Energía del productor: {energia.toLocaleString()} kcal/m²/año
          <input
            type="range" min={1000} max={50000} step={1000} value={energia}
            onChange={(e) => setEnergia(Number(e.target.value))}
            className="mt-1 w-full accent-amber-500"
          />
        </label>
        <label className="text-[11px] text-neutral-400">
          Eficiencia de transferencia: {eficiencia} %
          <input
            type="range" min={5} max={25} step={1} value={eficiencia}
            onChange={(e) => setEficiencia(Number(e.target.value))}
            className="mt-1 w-full accent-amber-500"
          />
        </label>
        <label className="text-[11px] text-neutral-400">
          Materia a descomponedores: {muerte} %
          <input
            type="range" min={5} max={60} step={1} value={muerte}
            onChange={(e) => setMuerte(Number(e.target.value))}
            className="mt-1 w-full accent-amber-500"
          />
        </label>
      </div>

      <div className="mt-5 space-y-2">
        {NIVELES.map((nivel, i) => {
          const valor = barras[i];
          return (
            <div key={nivel.id}>
              <div className="flex items-baseline justify-between text-[11px]">
                <span className="text-neutral-300">
                  {nivel.nombre} <span className="text-neutral-600">({nivel.ejemplo})</span>
                </span>
                <span className="font-mono text-neutral-400">
                  {Math.round(valor).toLocaleString()} kcal/m²/año
                </span>
              </div>
              <div className="mt-1 h-3 bg-neutral-900">
                <div
                  className="h-3 transition-all"
                  style={{ width: `${Math.max((valor / max) * 100, 1)}%`, backgroundColor: nivel.color }}
                />
              </div>
            </div>
          );
        })}
      </div>

      <p className="mt-3 text-[10px] text-neutral-600">
        Modelo: pirámide de energía (Lindeman 1942, «The trophic-dynamic aspect of ecology»).
        Fórmula: E(n+1) = E(n) × eficiencia; descomponedores = Σ E(n) × muerte.
      </p>
    </section>
  );
}
