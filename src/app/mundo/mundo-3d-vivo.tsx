"use client";

// ════════════════════════════════════════════════════════════════
// v215.0 EL MUNDO — EL GLOBO VIVO (client).
// Reusa el motor GlobeMap3D de la casa (globe.gl + polígonos reales):
//  · teatros de guerra encendidos por cables reales de 24 h (anillo pulsante)
//  · plazas del poder: gobiernos, ONU/OTAN y gargantas estratégicas
//  · arcos de las grandes fricciones (Rusia▸Ucrania, Irán▸Israel…)
//  · territorios que se tiñen por intensidad; vista OSCURIDAD/SATÉLITE/NOCHE
//  · sondeo /api/mundo cada 60 s con pestaña visible — la página jamás
//    se recarga (ley v190) y respeta prefers-reduced-motion (ley de la casa)
//
// v278.0 LA MEMORIA EN EL PLANETA — el archivo de la historia (v274)
// enciende el globo: las 10 guerras reales de HISTORICAL_WARS (lat/lng
// EN la fuente) viajan como marcas rosas con SU periodo compuesto desde
// los años reales (guardia v234) y SU desenlace; la puerta ?guerra= nace
// seleccionada y enfocada (mismo patrón ?teatro= de la v264) y el planeta
// se detiene mientras una memoria está abierta. La capa NO depende de la
// señal viva: funciona incluso con la BD fría. La fuente completa no
// cruza al cliente — solo el mapa slim que la página server ya compuso.
// ════════════════════════════════════════════════════════════════

import dynamic from "next/dynamic";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import type { Globe3DArc, Globe3DMarker, GlobeFlyTo, GlobeViewMode } from "@/components/vanguard/globe-map-3d";
import {
  ARCAS_MUNDO,
  PLAZAS_MUNDO,
  TEATRO_TERRITORIO,
  colorPorCables,
  colorTension,
  haceDe,
  recortar,
  tensionPorCables,
} from "@/lib/mundo";
import type { InstantaneaMundo } from "@/lib/mundo-datos";

const GlobeMap3D = dynamic(
  () => import("@/components/vanguard/globe-map-3d").then((m) => m.GlobeMap3D),
  {
    ssr: false,
    loading: () => (
      <div
        className="w-full rounded-md border border-zinc-800 bg-zinc-900/40 flex items-center justify-center"
        style={{ height: "min(72vh, 700px)", minHeight: 320 }}
      >
        <p className="font-mono text-[11px] uppercase tracking-widest text-zinc-500 animate-pulse">
          Desplegando el planeta…
        </p>
      </div>
    ),
  }
);

const COLOR_PLAZA = "#7DD3FC";
const COLOR_ORG = "#C4B5FD";
const COLOR_GARGANTA = "#FBBF24";
const COLOR_MEMORIA = "#F472B6";

// v278.0 — la capa de memoria: el mapa slim que la página server compone
// desde HISTORICAL_WARS (la fuente completa jamás cruza al cliente)
export interface GuerraMemoria {
  id: string;
  name: string;
  lat: number;
  lng: number;
  region: string;
  periodo: string;
  outcome: string;
}

type Seleccion =
  | { kind: "teatro"; slug: string }
  | { kind: "plaza"; id: string }
  | { kind: "guerra"; id: string }
  | null;

interface Props {
  inicial: InstantaneaMundo | null;
  teatroInicial: string | null;
  guerras: GuerraMemoria[];
  guerraInicialId: string | null;
}

export function Mundo3DVivo({ inicial, teatroInicial, guerras, guerraInicialId }: Props) {
  // ?teatro=ukraine — el teatro pedido nace seleccionado (estado inicial,
  // sin efectos: el compilador de React veta los setState en cascada)
  const teatroInicialValido =
    teatroInicial && inicial?.teatros.some((t) => t.slug === teatroInicial)
      ? teatroInicial
      : null;
  // v278.0 — ?guerra=HW-PUNIC — la memoria pedida nace seleccionada y la
  // pestaña de memoria abre sola (validada contra el mapa slim real)
  const guerraInicialValida = guerraInicialId
    ? (guerras.find((g) => g.id === guerraInicialId) ?? null)
    : null;
  const [snap, setSnap] = useState<InstantaneaMundo | null>(inicial);
  const [seleccion, setSeleccion] = useState<Seleccion>(
    teatroInicialValido
      ? { kind: "teatro", slug: teatroInicialValido }
      : guerraInicialValida
        ? { kind: "guerra", id: guerraInicialValida.id }
        : null
  );
  const [pestana, setPestana] = useState<"teatros" | "lugares" | "memoria">(
    guerraInicialValida ? "memoria" : "teatros"
  );
  const [modo, setModo] = useState<GlobeViewMode>("oscuridad");
  const [flyTo, setFlyTo] = useState<GlobeFlyTo | null>(() => {
    if (guerraInicialValida) {
      return {
        lat: guerraInicialValida.lat,
        lng: guerraInicialValida.lng,
        altitude: 1.1,
        nonce: 1,
      };
    }
    const t = teatroInicialValido
      ? inicial?.teatros.find((x) => x.slug === teatroInicialValido)
      : null;
    return t ? { lat: t.lat, lng: t.lng, altitude: 1.35, nonce: 1 } : null;
  });
  // Deterministic SSR: do not import/initialize WebGL until the client has
  // chosen a budget. Mobile, reduced motion and data-saving require consent.
  const [globoAbierto, setGloboAbierto] = useState(false);
  const [reducido, setReducido] = useState(true);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const nav = navigator as Navigator & { connection?: { saveData?: boolean }; deviceMemory?: number };
    const actualizar = () => setReducido(mq.matches);
    actualizar();
    const ligero = document.documentElement.getAttribute("data-vx-ligero") === "1";
    if (!window.matchMedia("(max-width: 760px)").matches && !mq.matches && !nav.connection?.saveData && !ligero && !(nav.deviceMemory && nav.deviceMemory <= 3)) setGloboAbierto(true);
    mq.addEventListener("change", actualizar);
    return () => mq.removeEventListener("change", actualizar);
  }, []);

  const sondear = useCallback(async () => {
    if (typeof document !== "undefined" && document.visibilityState !== "visible") return;
    try {
      const res = await fetch("/api/mundo", { cache: "no-store" });
      if (!res.ok) return;
      const j = (await res.json()) as InstantaneaMundo & { ok?: boolean };
      if (j && Array.isArray(j.teatros)) setSnap(j);
    } catch {
      /* el próximo latido vuelve a intentarlo */
    }
  }, []);

  // latido del planeta: sondeo cada 60 s; si la server no pudo entregar la
  // instantánea (BD fría), el primer latido sale diferido — sin cascadas
  const tieneInicial = Boolean(inicial);
  useEffect(() => {
    const t = setInterval(() => {
      void sondear();
    }, 60_000);
    if (!tieneInicial) {
      const primero = setTimeout(() => {
        void sondear();
      }, 350);
      return () => {
        clearInterval(t);
        clearTimeout(primero);
      };
    }
    return () => {
      clearInterval(t);
    };
  }, [sondear, tieneInicial]);

  // v222.0 LA PLUMA — el planeta dejo de re-digerir en cada toque: los
  // datos derivados del globo (marcadores, arcos, territorios) viven en
  // useMemo, así globe.gl solo re-digiere cuando llega un sondeo nuevo
  // (60 s) — no cuando abres una pestaña, cambias de vista o seleccionas.
  const teatros = useMemo(() => snap?.teatros ?? [], [snap]);
  const teatroSel = seleccion?.kind === "teatro" ? teatros.find((t) => t.slug === seleccion.slug) ?? null : null;
  const plazaSel = seleccion?.kind === "plaza" ? PLAZAS_MUNDO.find((p) => p.id === seleccion.id) ?? null : null;
  const guerraSel = seleccion?.kind === "guerra" ? guerras.find((g) => g.id === seleccion.id) ?? null : null;

  const seleccionarTeatro = useCallback(
    (slug: string) => {
      const t = snap?.teatros.find((x) => x.slug === slug);
      if (!t) return;
      setSeleccion({ kind: "teatro", slug });
      setFlyTo({ lat: t.lat, lng: t.lng, altitude: 1.35, nonce: Date.now() });
    },
    [snap]
  );

  const seleccionarPlaza = useCallback((id: string) => {
    const p = PLAZAS_MUNDO.find((x) => x.id === id);
    if (!p) return;
    setSeleccion({ kind: "plaza", id });
    setFlyTo({ lat: p.lat, lng: p.lng, altitude: 0.95, nonce: Date.now() });
  }, []);

  // v278.0 — tocar una memoria del globo o de la pestaña: el planeta vuela
  // hasta sus coordenadas reales y la pestaña de memoria abre sola
  const seleccionarGuerra = useCallback(
    (id: string) => {
      const g = guerras.find((x) => x.id === id);
      if (!g) return;
      setSeleccion({ kind: "guerra", id });
      setPestana("memoria");
      setFlyTo({ lat: g.lat, lng: g.lng, altitude: 1.1, nonce: Date.now() });
    },
    [guerras]
  );

  // ---- datos derivados del globo (memoizados: identidad estable) ----
  const markers: Globe3DMarker[] = useMemo(() => {
    const lista: Globe3DMarker[] = [];
    for (const t of teatros) {
      lista.push({
        id: `teatro-${t.slug}`,
        lat: t.lat,
        lng: t.lng,
        color: colorPorCables(t.n),
        size: t.n > 0 ? 0.34 + Math.min(0.3, t.n / 150) : 0.2,
        alt: t.n > 0 ? 0.05 + Math.min(0.06, t.n / 800) : 0.03,
        ring: t.n > 0,
        ringMax: t.n > 0 ? 3 + Math.min(5, Math.floor(t.n / 12)) : undefined,
        labelTag: t.n > 0 ? `TEATRO EN VIVO · ${t.n} cables hoy` : "TEATRO · sin cables en 24 h",
        label: t.ultimo ? `${t.nombre} — ${recortar(t.ultimo.t, 90)}` : t.nombre,
        onClick: () => seleccionarTeatro(t.slug),
      });
    }
    for (const p of PLAZAS_MUNDO) {
      lista.push({
        id: `plaza-${p.id}`,
        lat: p.lat,
        lng: p.lng,
        color: p.tipo === "organizacion" ? COLOR_ORG : p.tipo === "estrategico" ? COLOR_GARGANTA : COLOR_PLAZA,
        size: 0.16,
        alt: 0.03,
        labelTag:
          p.tipo === "organizacion"
            ? "ORGANIZACIÓN"
            : p.tipo === "estrategico"
              ? "GARGANTA ESTRATÉGICA"
              : "GOBIERNO",
        label: `${p.nombre} — ${p.detalle}`,
        onClick: () => seleccionarPlaza(p.id),
      });
    }
    // v278.0 LA MEMORIA EN EL PLANETA — las guerras del archivo con sus
    // coordenadas reales de la fuente (sin anillo: no es señal viva,
    // es memoria — el pulso es de las de hoy)
    for (const g of guerras) {
      lista.push({
        id: `guerra-${g.id}`,
        lat: g.lat,
        lng: g.lng,
        color: COLOR_MEMORIA,
        size: 0.22,
        alt: 0.03,
        labelTag: "GUERRA HISTÓRICA · EL ARCHIVO",
        label: `${g.name} — ${g.periodo}`,
        onClick: () => seleccionarGuerra(g.id),
      });
    }
    return lista;
  }, [teatros, seleccionarTeatro, seleccionarPlaza, seleccionarGuerra, guerras]);

  const arcs: Globe3DArc[] = useMemo(
    () =>
      ARCAS_MUNDO.map((a) => ({
        startLat: a.desde.lat,
        startLng: a.desde.lng,
        endLat: a.hasta.lat,
        endLng: a.hasta.lng,
        color: a.color,
        dashTime: 2600,
        stroke: 0.6,
      })),
    []
  );

  // territorios del juego teñidos por la intensidad del teatro más caliente
  const territoryColors: Record<string, string> | null = useMemo(() => {
    const maxN: Record<string, number> = {};
    for (const t of teatros) {
      if (t.n <= 0) continue;
      const tid = TEATRO_TERRITORIO[t.slug];
      if (!tid) continue;
      maxN[tid] = Math.max(maxN[tid] ?? 0, t.n);
    }
    if (!Object.keys(maxN).length) return null;
    return Object.fromEntries(Object.entries(maxN).map(([tid, n]) => [tid, colorPorCables(n)]));
  }, [teatros]);

  const highlightTerritory =
    seleccion?.kind === "teatro" ? TEATRO_TERRITORIO[seleccion.slug] ?? null : null;

  const vivos = teatros.filter((t) => t.n > 0);
  const generadoHora = snap
    ? new Date(snap.generado).toLocaleTimeString("es", { hour: "2-digit", minute: "2-digit" })
    : null;

  return (
    <div className="flex flex-col lg:flex-row gap-4">
      {/* EL GLOBO */}
      <div className="flex-1 min-w-0">
        <div className="relative" data-mundo-vista={globoAbierto ? "3d" : "ligera"}>
          {!globoAbierto ? (
            <section aria-label="Vista ligera del planeta" className="rounded-md border border-zinc-700 bg-zinc-900/40 p-5" style={{fontSize:16,lineHeight:1.6}}>
              <h2 className="text-xl text-amber-200">El planeta, sin cargar el motor 3D</h2>
              <p className="my-3 text-zinc-300">Los teatros, lugares y memorias siguen disponibles en las fichas de esta página. Carga el globo si quieres rotarlo y explorar sus marcas; puede exigir más recursos al aparato.</p>
              <button type="button" onClick={() => setGloboAbierto(true)} className="rounded border border-amber-300 px-4 py-3 text-amber-100" style={{minHeight:48}}>Cargar globo 3D</button>
            </section>
          ) : <GlobeMap3D
            markers={markers}
            arcs={arcs}
            territoryColors={territoryColors}
            highlightTerritory={highlightTerritory}
            height="min(72vh, 700px)"
            minHeight={320}
            autoRotate={!reducido && !seleccion}
            rotateSpeed={0.42}
            viewMode={modo}
            flyTo={flyTo}
            ariaLabel="El mundo 3D de Vanguard: guerras en vivo, gobiernos y lugares importantes"
          />}
          {globoAbierto && <button type="button" onClick={() => setGloboAbierto(false)} className="my-2 rounded border border-zinc-500 px-4 py-2 text-zinc-200" style={{minHeight:44,fontSize:16}}>Cerrar vista 3D y liberar recursos</button>}
          {/* conmutador de vista del planeta */}
          {globoAbierto && <div className="absolute top-2 right-2 flex gap-1 flex-wrap">
            {(
              [
                ["oscuridad", "OSCURIDAD"],
                ["satelite", "SATÉLITE"],
                ["noche", "NOCHE · CIUDADES"],
              ] as Array<[GlobeViewMode, string]>
            ).map(([m, label]) => (
              <button
                key={m}
                type="button"
                onClick={() => setModo(m)}
                className={`font-mono text-[9px] uppercase tracking-widest rounded px-2 py-1 border transition-colors ${
                  modo === m
                    ? "border-amber-400/80 bg-amber-500/15 text-amber-300"
                    : "border-zinc-700 bg-zinc-900/80 text-zinc-500 hover:text-zinc-300"
                }`}
              >
                {label}
              </button>
            ))}
          </div>}
          {/* sello EN VIVO */}
          <div className="mt-2 flex items-center gap-2 pointer-events-none">
            <span className="flex items-center gap-1.5 font-mono text-[9px] tracking-[0.2em] uppercase text-red-300 border border-red-500/50 bg-zinc-950/80 rounded px-2 py-1">
              <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse inline-block" />
              En vivo
            </span>
            {generadoHora && (
              <span className="font-mono text-[9px] text-zinc-500 bg-zinc-950/80 rounded px-2 py-1">
                sondeo {generadoHora}
              </span>
            )}
          </div>
        </div>
        {/* leyenda */}
        <div className="mt-2 flex items-center gap-3 flex-wrap font-mono text-[9px] uppercase tracking-widest text-zinc-500">
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full inline-block" style={{ background: "#3DDC97" }} />
            sin cables 24 h
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full inline-block" style={{ background: colorTension(50) }} />
            tensión media
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full inline-block" style={{ background: colorTension(90) }} />
            guerra caliente
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full inline-block" style={{ background: COLOR_PLAZA }} />
            gobierno
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full inline-block" style={{ background: COLOR_ORG }} />
            organización
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full inline-block" style={{ background: COLOR_GARGANTA }} />
            garganta estratégica
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full inline-block" style={{ background: COLOR_MEMORIA }} />
            guerra histórica (el archivo)
          </span>
        </div>
      </div>

      {/* EL PANEL VIVO */}
      <aside className="w-full lg:w-[360px] shrink-0 border border-zinc-800 rounded-md bg-zinc-900/40 p-3">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <p className="font-mono text-[10px] uppercase tracking-widest text-amber-300">
            El planeta ahora
          </p>
          {snap && (
            <p className="font-mono text-[10px] text-zinc-500">
              {snap.hoy} cables · {snap.paises} países · {vivos.length} teatros
            </p>
          )}
        </div>

        {/* pestañas (v278: teatros, lugares y la memoria del archivo) */}
        <div className="mt-2 grid grid-cols-3 gap-1">
          <button
            type="button"
            onClick={() => setPestana("teatros")}
            className={`font-mono text-[9px] uppercase tracking-widest rounded px-2 py-1.5 border transition-colors ${
              pestana === "teatros"
                ? "border-amber-400/70 bg-amber-500/10 text-amber-300"
                : "border-zinc-800 text-zinc-500 hover:text-zinc-300"
            }`}
          >
            Teatros ({teatros.length})
          </button>
          <button
            type="button"
            onClick={() => setPestana("lugares")}
            className={`font-mono text-[9px] uppercase tracking-widest rounded px-2 py-1.5 border transition-colors ${
              pestana === "lugares"
                ? "border-amber-400/70 bg-amber-500/10 text-amber-300"
                : "border-zinc-800 text-zinc-500 hover:text-zinc-300"
            }`}
          >
            Lugares ({PLAZAS_MUNDO.length})
          </button>
          <button
            type="button"
            onClick={() => setPestana("memoria")}
            className={`font-mono text-[9px] uppercase tracking-widest rounded px-2 py-1.5 border transition-colors ${
              pestana === "memoria"
                ? "border-pink-400/70 bg-pink-500/10 text-pink-300"
                : "border-zinc-800 text-zinc-500 hover:text-zinc-300"
            }`}
          >
            Memoria ({guerras.length})
          </button>
        </div>

        {!snap && (
          <p className="mt-3 font-mono text-[10px] uppercase tracking-widest text-zinc-500 animate-pulse">
            Bajando la instantánea del planeta…
          </p>
        )}

        {/* TEATROS */}
        {snap && pestana === "teatros" && (
          <ul className="mt-2 space-y-1 max-h-[46vh] overflow-y-auto pr-1">
            {teatros.map((t) => {
              const activo = seleccion?.kind === "teatro" && seleccion.slug === t.slug;
              return (
                <li key={t.slug}>
                  <button
                    type="button"
                    onClick={() => seleccionarTeatro(t.slug)}
                    className={`w-full text-left rounded border px-2.5 py-2 transition-colors ${
                      activo
                        ? "border-amber-400/60 bg-amber-500/10"
                        : "border-zinc-800 hover:border-zinc-600 bg-zinc-950/40"
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <span
                        className="w-2 h-2 rounded-full shrink-0 inline-block"
                        style={{ background: colorPorCables(t.n) }}
                      />
                      <span className="flex-1 text-[13px] font-bold text-soft truncate">
                        {t.nombre}
                      </span>
                      <span className="font-mono text-[10px] text-zinc-500 shrink-0">
                        {t.n > 0 ? `${t.n} · ${t.ultimo ? haceDe(t.ultimo.fecha) : ""}` : "—"}
                      </span>
                    </span>
                    {activo && t.ultimo && (
                      <span className="block mt-1.5 border-t border-zinc-800 pt-1.5">
                        <Link
                          href={`/noticia/${t.ultimo.id}`}
                          className="text-[12px] leading-snug text-zinc-300 hover:text-amber-300"
                        >
                          {recortar(t.ultimo.t, 110)}
                        </Link>
                        <span className="block mt-1 font-mono text-[9px] uppercase tracking-widest text-zinc-500">
                          {t.ultimo.f} · hace {haceDe(t.ultimo.fecha)}
                        </span>
                        <Link
                          href={`/conflicto/${t.slug}`}
                          className="inline-block mt-1.5 font-mono text-[9px] uppercase tracking-widest text-amber-400 hover:text-amber-300"
                        >
                          Abrir el teatro ▸
                        </Link>
                      </span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        )}

        {/* v278.0 LA MEMORIA — las guerras del archivo; a diferencia de los
            teatros, esta pestaña NO depende de la señal viva: funciona con
            la BD fría (la memoria no se apaga con el presente) */}
        {pestana === "memoria" && (
          <ul className="mt-2 space-y-1 max-h-[46vh] overflow-y-auto pr-1">
            {guerras.map((g) => {
              const activa = seleccion?.kind === "guerra" && seleccion.id === g.id;
              return (
                <li key={g.id}>
                  <button
                    type="button"
                    onClick={() => seleccionarGuerra(g.id)}
                    className={`w-full text-left rounded border px-2.5 py-2 transition-colors ${
                      activa
                        ? "border-pink-400/60 bg-pink-500/10"
                        : "border-zinc-800 hover:border-zinc-600 bg-zinc-950/40"
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <span
                        className="w-2 h-2 rounded-full shrink-0 inline-block"
                        style={{ background: COLOR_MEMORIA }}
                      />
                      <span className="flex-1 text-[13px] font-bold text-soft truncate">
                        {g.name}
                      </span>
                      <span className="font-mono text-[10px] text-zinc-500 shrink-0">
                        {g.periodo}
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        )}

        {/* LUGARES */}
        {snap && pestana === "lugares" && (
          <ul className="mt-2 grid grid-cols-2 gap-1 max-h-[46vh] overflow-y-auto pr-1">
            {PLAZAS_MUNDO.map((p) => {
              const activo = seleccion?.kind === "plaza" && seleccion.id === p.id;
              return (
                <li key={p.id}>
                  <button
                    type="button"
                    onClick={() => seleccionarPlaza(p.id)}
                    className={`w-full text-left rounded border px-2 py-1.5 transition-colors ${
                      activo
                        ? "border-sky-400/60 bg-sky-500/10"
                        : "border-zinc-800 hover:border-zinc-600 bg-zinc-950/40"
                    }`}
                  >
                    <span className="flex items-center gap-1.5">
                      <span
                        className="w-1.5 h-1.5 rounded-full shrink-0 inline-block"
                        style={{
                          background:
                            p.tipo === "organizacion"
                              ? COLOR_ORG
                              : p.tipo === "estrategico"
                                ? COLOR_GARGANTA
                                : COLOR_PLAZA,
                        }}
                      />
                      <span className="text-[12px] font-bold text-soft truncate">{p.nombre}</span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        )}

        {/* SELECCIÓN */}
        {(teatroSel || plazaSel || guerraSel) && (
          <div className="mt-3 border-t border-zinc-800 pt-3">
            {teatroSel && (
              <div>
                <p className="font-mono text-[9px] uppercase tracking-widest text-amber-300">
                  Teatro seleccionado
                </p>
                <p className="mt-1 font-display text-lg font-black text-soft">
                  {teatroSel.nombre}
                </p>
                <p className="font-mono text-[10px] text-zinc-500">
                  {teatroSel.n} cables en 24 h · tensión {tensionPorCables(teatroSel.n)}/100
                </p>
                <div className="mt-2 h-1.5 w-full rounded bg-zinc-800 overflow-hidden">
                  <div
                    className="h-full rounded"
                    style={{
                      width: `${Math.max(4, tensionPorCables(teatroSel.n))}%`,
                      background: colorTension(tensionPorCables(teatroSel.n)),
                    }}
                  />
                </div>
                <Link
                  href={`/conflicto/${teatroSel.slug}`}
                  className="inline-block mt-2.5 font-mono text-[10px] uppercase tracking-widest text-amber-400 hover:text-amber-300"
                >
                  Todos los cables del teatro ▸
                </Link>
              </div>
            )}
            {plazaSel && (
              <div>
                <p className="font-mono text-[9px] uppercase tracking-widest text-sky-300">
                  {plazaSel.tipo === "organizacion"
                    ? "Organización"
                    : plazaSel.tipo === "estrategico"
                      ? "Garganta estratégica"
                      : "Gobierno"}
                </p>
                <p className="mt-1 font-display text-lg font-black text-soft">{plazaSel.nombre}</p>
                <p className="text-[12px] text-muted-foreground leading-snug">{plazaSel.detalle}</p>
                <p className="mt-1 font-mono text-[9px] text-zinc-500">
                  {plazaSel.lat.toFixed(2)}°, {plazaSel.lng.toFixed(2)}°
                </p>
                <Link
                  href="/espia"
                  className="inline-block mt-2 font-mono text-[10px] uppercase tracking-widest text-cyan-400 hover:text-cyan-300"
                >
                  Espiar lo que publica ▸
                </Link>
              </div>
            )}
            {guerraSel && (
              <div>
                <p className="font-mono text-[9px] uppercase tracking-widest text-pink-300">
                  Guerra histórica · el archivo
                </p>
                <p className="mt-1 font-display text-lg font-black text-soft">{guerraSel.name}</p>
                <p className="font-mono text-[10px] text-zinc-500">
                  {`${guerraSel.periodo} · ${guerraSel.region}`}
                </p>
                <p className="mt-1 font-mono text-[9px] text-zinc-500">
                  {`${guerraSel.lat.toFixed(1)}°, ${guerraSel.lng.toFixed(1)}°`}
                </p>
                <p className="mt-1.5 text-[12px] text-muted-foreground leading-snug">
                  {guerraSel.outcome}
                </p>
                <Link
                  href={`/historia#${guerraSel.id}`}
                  className="inline-block mt-2 font-mono text-[10px] uppercase tracking-widest text-pink-400 hover:text-pink-300"
                >
                  Su ficha en el archivo ▸
                </Link>
              </div>
            )}
          </div>
        )}
      </aside>
    </div>
  );
}
