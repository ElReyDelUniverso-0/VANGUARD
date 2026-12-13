// v474.0 MISIÓN 002 · DEPARTAMENTO DE DATOS — panel de serie real.
// Serie del Banco Mundial dibujada con SerieSvg + CSV descargable. El usuario
// elige país e indicador; los datos salen de /api/datos/serie (fuente viva).
"use client";

import { useState } from "react";
import { SerieSvg, type PuntoSerie } from "@/components/vanguard/serie-svg";

const INDICADORES = [
  { id: "SP.POP.TOTL", nombre: "Población total" },
  { id: "NY.GDP.MKTP.CD", nombre: "PIB (US$)" },
  { id: "SP.DYN.LE00.IN", nombre: "Esperanza de vida" },
  { id: "EN.ATM.CO2E.KT", nombre: "CO₂ (kt)" },
  { id: "AG.LND.TOTL.K2", nombre: "Superficie (km²)" },
];
const PAISES = [
  { iso: "DOM", nombre: "República Dominicana" },
  { iso: "HTI", nombre: "Haití" },
  { iso: "USA", nombre: "Estados Unidos" },
  { iso: "CHN", nombre: "China" },
  { iso: "BRA", nombre: "Brasil" },
  { iso: "WLD", nombre: "Mundo" },
];

export function SerieDatos() {
  const [pais, setPais] = useState("DOM");
  const [indicador, setIndicador] = useState("SP.POP.TOTL");
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [serie, setSerie] = useState<PuntoSerie[]>([]);
  const [titulo, setTitulo] = useState("");
  const [unidad, setUnidad] = useState("");
  const [csv, setCsv] = useState<string | null>(null);

  async function cargar() {
    setCargando(true);
    setError(null);
    try {
      const r = await fetch(`/api/datos/serie?pais=${pais}&indicador=${indicador}`);
      const j = await r.json();
      if (!j.ok) {
        setError(j.error ?? "La fuente no respondió");
        setSerie([]);
        setCsv(null);
        return;
      }
      setSerie(j.serie);
      setTitulo(`${j.indicador.nombre} — ${j.pais.nombre}`);
      setUnidad(j.indicador.unidad);
      setCsv(j.csv);
    } catch {
      setError("No se pudo consultar la fuente — sin datos inventados");
    } finally {
      setCargando(false);
    }
  }

  return (
    <section className="mt-10">
      <h3 className="text-sm uppercase tracking-[0.3em] text-amber-200/80">
        Serie real · Banco Mundial
      </h3>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <select
          value={pais}
          onChange={(e) => setPais(e.target.value)}
          className="border border-neutral-700 bg-neutral-950 px-2 py-1 text-xs text-neutral-200"
        >
          {PAISES.map((p) => (
            <option key={p.iso} value={p.iso}>{p.nombre}</option>
          ))}
        </select>
        <select
          value={indicador}
          onChange={(e) => setIndicador(e.target.value)}
          className="border border-neutral-700 bg-neutral-950 px-2 py-1 text-xs text-neutral-200"
        >
          {INDICADORES.map((i) => (
            <option key={i.id} value={i.id}>{i.nombre}</option>
          ))}
        </select>
        <button
          onClick={cargar}
          disabled={cargando}
          className="border border-amber-700 bg-amber-700/10 px-3 py-1 text-xs text-amber-300 disabled:opacity-50"
        >
          {cargando ? "Consultando la fuente…" : "Cargar serie"}
        </button>
        {csv && (
          <a href={csv} download className="border border-neutral-700 px-3 py-1 text-xs text-neutral-300">
            Descargar CSV
          </a>
        )}
      </div>
      {error && (
        <p className="mt-3 border border-red-900 bg-red-950/30 p-3 text-xs text-red-300">
          {error}
        </p>
      )}
      {!error && serie.length > 0 && (
        <div className="mt-4">
          <SerieSvg serie={serie} titulo={titulo} unidad={unidad} fuente="Banco Mundial (api.worldbank.org) · datos abiertos" />
        </div>
      )}
    </section>
  );
}
