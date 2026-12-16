"use client";

// ════════════════════════════════════════════════════════════════
// v213.0 EL PULSO — LA SALA EN VIVO (el cliente de /en-vivo)
// La redacción abierta las 24 h: sondea /api/pulso cada 30 s SOLO con
// la pestaña visible, y los cables nuevos entran SOLOS, con su hora,
// su sello de exactitud (fuente + credibilidad) y su impacto — la
// página JAMÁS se recarga (ley v190: nada navega solo, nada se
// recarga). El morbo con regla: LO MÁS CALIENTE ranquea por impacto.
// ════════════════════════════════════════════════════════════════

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { VanguardMarkSvg } from "@/components/vanguard/vanguard-mark-svg";
// v259.0 EL TEATRO CON NOMBRE — el catálogo canónico de la casa (la misma
// fuente única que viste /conflicto/[tag] y el sitemap): los teatros de la
// sala dejan de ser tags crudos y hablan humano. Fallback honesto: si un
// tag no estuviera en el catálogo, viaja tal cual — nunca se inventa.
import { fechaHora } from "@/lib/procedencia";
import "./sala-confiable.css";
import { TEATROS } from "@/lib/teatros";

export interface CableVivo {
  id: string;
  t: string;          // título
  f: string;          // fuente
  u: string;          // url original
  fecha: string;      // ISO
  impacto: number;
  tier: "urgente" | "critico" | "alto" | "desarrollo" | "contexto";
  cred: number;
  tag: string;        // etiqueta táctica (ALERTA…)
  conflicto: string;  // teatro (gaza, ucrania…)
  pais: string;       // código ISO
  paisNombre: string;
  s: string;          // resumen real o redactado por la Agencia
  img?: string;       // v402: foto del medio (si la trae)
}

export interface StatsVivo {
  archivo?: number;
  hoy: number;
  ultimaHora: number;
  urgente: number;
  teatros: number;
  paises: number;
  frescoMin: number | null;
  generado: string;
}

const TIER_ESTILO: Record<CableVivo["tier"], { label: string; chip: string; punto: string; barra: string }> = {
  urgente:    { label: "URGENTE",    chip: "border-red-500/60 bg-red-500/15 text-red-300",           punto: "bg-red-500",    barra: "bg-red-500" },
  critico:    { label: "CRÍTICO",    chip: "border-orange-400/60 bg-orange-400/15 text-orange-300",  punto: "bg-orange-400", barra: "bg-orange-400" },
  alto:       { label: "ALTO",       chip: "border-amber-500/60 bg-amber-500/15 text-amber-300",     punto: "bg-amber-500",  barra: "bg-amber-500" },
  desarrollo: { label: "EN DESARROLLO", chip: "border-cyan-400/60 bg-cyan-400/15 text-cyan-300",        punto: "bg-cyan-400",   barra: "bg-cyan-400" },
  contexto:   { label: "CONTEXTO",   chip: "border-zinc-600 bg-zinc-700/30 text-zinc-300",           punto: "bg-zinc-500",   barra: "bg-zinc-500" },
};

function edadViva(iso: string): string {
  const t = new Date(iso).getTime();
  if (Number.isNaN(t)) return "FECHA NO DISPONIBLE";
  if (t > Date.now()) return "FECHA POSTERIOR AL RELOJ";
  const min = Math.max(0, Math.round((Date.now() - t) / 60000));
  if (min < 1) return "AHORA MISMO";
  if (min < 60) return `HACE ${min} MIN`;
  const h = Math.round(min / 60);
  if (h < 24) return `HACE ${h} H`;
  return `HACE ${Math.round(h / 24)} D`;
}

function nivelDe(cred: number): string {
  if (cred >= 9) return "AGENCIA A++";
  if (cred >= 8) return "AGENCIA A+";
  if (cred >= 6) return "MEDIO A";
  if (cred >= 5) return "MEDIO B";
  return "MEDIO C";
}

interface PropsSala {
  iniciales: CableVivo[];
  calientesIniciales: CableVivo[];
  statsIniciales: StatsVivo;
}

export function SalaEnVivo({ iniciales, calientesIniciales, statsIniciales }: PropsSala) {
  const [cables, setCables] = useState<CableVivo[]>(iniciales);
  const [calientes, setCalientes] = useState<CableVivo[]>(calientesIniciales);
  const [stats, setStats] = useState<StatsVivo>(statsIniciales);
  const [ahora, setAhora] = useState<number | null>(null);
  const [ultimaConsulta, setUltimaConsulta] = useState<string | null>(null);
  const [conexion, setConexion] = useState<"inicial" | "consultando" | "ok" | "error">("inicial");
  const [busqueda, setBusqueda] = useState("");
  const [limiteVisible, setLimiteVisible] = useState(12);
  const consultaRef = useRef<(() => void) | null>(null);
  const peticionRef = useRef<AbortController | null>(null);
  const [flash, setFlash] = useState<Set<string>>(new Set());
  const [filtro, setFiltro] = useState<"todo" | "urgente" | "teatro">("todo");
  const [teatroElegido, setTeatroElegido] = useState("");
  useEffect(() => { setLimiteVisible(12); }, [busqueda, filtro, teatroElegido]);
  const vistos = useRef<Set<string>>(new Set(iniciales.map((c) => c.id)));
  // v254.0 EL LATIDO QUE RESPETA — la pausa es honesta: el visitante
  // congela el sondeo con SU mano y lo reanuda con SU mano (ley v190:
  // nada se para ni se reanuda solo). El ref evita la cáscara vieja
  // del closure — el latido SIEMPRE lee el estado real de la pausa.
  const [pausado, setPausado] = useState(false);
  const pausaRef = useRef(false);
  // la pila de los que llegaron mientras leías: si el visitante está
  // bajado en la línea del tiempo, los nuevos no se le esconden — la
  // sala los cuenta y le ofrece la subida con UN toque (nada automático).
  const [nuevosEspera, setNuevosEspera] = useState(0);
  const abajoRef = useRef(false);

  // Un solo reloj de 30 s; no rerenderizar todas las noticias cada segundo.
  useEffect(() => {
    setAhora(Date.now());
    const id = window.setInterval(() => { if (!document.hidden) setAhora(Date.now()); }, 30_000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    let vivo = true, timer = 0, flashTimer = 0;
    const sondear = async () => {
      window.clearTimeout(timer);
      if (!vivo || pausaRef.current || document.hidden || peticionRef.current) return;
      const controller = new AbortController();
      peticionRef.current = controller;
      const limite = window.setTimeout(() => controller.abort("timeout"), 12_000);
      setConexion("consultando");
      try {
        const r = await fetch("/api/pulso?forma=sala", { cache: "no-store", signal: controller.signal });
        if (!r.ok) throw Error("HTTP " + r.status);
        const j = await r.json();
        const cableValido = (c: CableVivo) => c && [c.id,c.t,c.f,c.u,c.fecha,c.s,c.conflicto,c.pais,c.paisNombre,c.tag].every(x=>typeof x === "string") && !!c.id && Number.isFinite(Date.parse(c.fecha)) && Number.isFinite(c.impacto) && Number.isFinite(c.cred) && ["urgente","critico","alto","desarrollo","contexto"].includes(c.tier) && (c.img === undefined || typeof c.img === "string");
        if (!j.ok || !Array.isArray(j.items) || !j.items.every(cableValido) || !Array.isArray(j.calientes) || !j.calientes.every(cableValido) || !j.stats || !Number.isFinite(Date.parse(j.stats.generado)) || ![j.stats.hoy,j.stats.ultimaHora,j.stats.urgente,j.stats.teatros,j.stats.paises].every(x=>Number.isFinite(x) && x>=0)) throw Error("Respuesta no válida");
        if (!vivo || controller.signal.aborted || pausaRef.current) return;
        const nuevos = j.items.filter((c: CableVivo) => !vistos.current.has(c.id));
        for (const c of j.items) vistos.current.add(c.id);
        if (nuevos.length) {
          setFlash(new Set(nuevos.map((c: CableVivo) => c.id)));
          window.clearTimeout(flashTimer);
          flashTimer = window.setTimeout(() => { if (vivo) setFlash(new Set()); }, 5000);
          if (abajoRef.current) setNuevosEspera(n => n + nuevos.length);
        }
        setCables(j.items);setCalientes(j.calientes);setStats(j.stats);
        setUltimaConsulta(new Date().toISOString());setAhora(Date.now());setConexion("ok");
      } catch {
        if (vivo && !pausaRef.current && !document.hidden) setConexion("error");
      } finally {
        window.clearTimeout(limite);
        if (peticionRef.current === controller) peticionRef.current = null;
        if (vivo && !pausaRef.current && !document.hidden) timer = window.setTimeout(sondear, 30_000);
      }
    };
    const visibilidad = () => {
      if (document.hidden) {window.clearTimeout(timer);peticionRef.current?.abort();}
      else if (!pausaRef.current) void sondear();
    };
    consultaRef.current = () => { void sondear(); };
    document.addEventListener("visibilitychange", visibilidad);
    void sondear();
    return () => {vivo=false;window.clearTimeout(timer);window.clearTimeout(flashTimer);peticionRef.current?.abort();peticionRef.current=null;consultaRef.current=null;document.removeEventListener("visibilitychange",visibilidad);};
  }, []);

  useEffect(() => {
    const enScroll = () => {
      const lejos = window.scrollY > 480;
      abajoRef.current = lejos;
      if (!lejos) setNuevosEspera(0);
    };
    enScroll();
    window.addEventListener("scroll", enScroll, { passive: true });
    return () => window.removeEventListener("scroll", enScroll);
  }, []);

  // los teatros vivos de la muestra (chips de filtro, top 6 por cables)
  const teatrosChips = useMemo(() => {
    const cuenta = new Map<string, number>();
    for (const c of cables) if (c.conflicto) cuenta.set(c.conflicto, (cuenta.get(c.conflicto) ?? 0) + 1);
    return [...cuenta.entries()].sort((a, b) => b[1] - a[1]).slice(0, 6);
  }, [cables]);

  const filtrados = useMemo(() => {
    const q = busqueda.trim().toLocaleLowerCase("es");
    return cables.filter(c => (filtro !== "urgente" || c.tier === "urgente" || c.tier === "critico") && (filtro !== "teatro" || c.conflicto === teatroElegido) && (!q || `${c.t} ${c.s} ${c.f} ${c.paisNombre}`.toLocaleLowerCase("es").includes(q)));
  }, [cables, filtro, teatroElegido, busqueda]);
  const edadPrimero = ahora !== null && cables[0] ? ahora - Date.parse(cables[0].fecha) : Infinity;
  const rompiendo = edadPrimero >= 0 && edadPrimero <= 15 * 60_000 ? cables[0] : null;

  // v259.0 EL TEATRO CON NOMBRE — la señal más fresca de la sala, derivada
  // del cable [0] de la muestra (los más nuevos primero, pulso v213): la
  // MISMA gramática «última señal hace N» que el espejo (v256) y el puente
  // (v257) enseñaron, ahora en la tercera sala de guerra. Cero consultas:
  // viaja en la instantánea. El reloj de la sala (1 s) la mantiene viva.
  // Sin cables: la línea ni se pinta (vacío honesto). El texto se compone
  // COMPLETO en JS antes del JSX (lección v256: React intercala comentarios
  // SSR entre estático e interpolación y partiría la frase).
  const masFresca = cables[0] ?? null;

  return (
    <main id="sala-cables" className="sala-confiable min-h-screen bg-zinc-950 text-zinc-200">
      {/* ===== cabecera de la sala ===== */}
      <div className="border-b border-zinc-800 bg-zinc-950/95 sticky top-0 z-20">
        <div className="max-w-3xl mx-auto px-5 py-3 flex items-center justify-between gap-3">
          <Link href="/" className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-amber-400 hover:text-amber-300">
            <VanguardMarkSvg size={18} idPrefix="vivo-mark" />
            <span>VANGUARD</span>
          </Link>
          <div className="flex items-center gap-4">
            <Link href="/vertigo" className="font-mono text-[10px] uppercase tracking-widest text-amber-500/90 hover:text-amber-300">
              VÉRTIGO ▸▸
            </Link>
            <Link href="/guerra-hoy" className="font-mono text-[10px] uppercase tracking-widest text-zinc-500 hover:text-zinc-300">
              Primera página
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-5 pb-16">
        {/* ===== título de la sala ===== */}
        <header className="pt-8 pb-4">
          <div className="flex items-center gap-3 flex-wrap">
            <span className="flex items-center gap-2 font-mono text-[10px] tracking-[0.3em] uppercase text-red-400 border border-red-500/50 bg-red-500/10 rounded px-2.5 py-1">
              
              Archivo de noticias · actualización periódica
            </span>
            
          </div>
          {/* v402.0 — el título grande ya lo da la portada de la sala: aquí, el rótulo del directo */}
          <h2 className="mt-3 font-display text-lg sm:text-xl font-black tracking-[0.12em] uppercase text-zinc-100">
            Noticias con fuente
          </h2>
        </header>

        {/* ===== ÚLTIMA HORA (rompe si el cable más nuevo tiene ≤ 15 min) ===== */}
        {rompiendo && (
          <Link
            href={`/noticia/${rompiendo.id}`}
            className="block border border-red-500/60 bg-gradient-to-r from-red-950/70 via-zinc-950 to-zinc-950 rounded-md p-4 hover:border-red-400 transition-colors"
          >
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-mono text-[10px] tracking-[0.25em] uppercase text-red-300 border border-red-500/60 bg-red-500/15 rounded px-2 py-0.5">
                ● ÚLTIMA HORA
              </span>
              <span className="font-mono text-[10px] uppercase text-red-400/90" suppressHydrationWarning>{edadViva(rompiendo.fecha)}</span>
            </div>
            <p className="mt-2 font-display text-lg font-bold leading-snug text-zinc-100">
              {rompiendo.t}
            </p>
            <p className="mt-1 font-mono text-[10px] uppercase tracking-widest text-red-300">
              Leer el cable completo →
            </p>
          </Link>
        )}

        <section className="sala-estado" aria-label="Estado de actualización">
          <p role="status">{pausado ? "Actualización pausada por ti." : conexion === "error" ? "Sin señal de actualización. Conservamos la última muestra; no es una consulta nueva." : conexion === "consultando" ? "Consultando el archivo…" : conexion === "ok" ? "Archivo consultado correctamente. Eso no verifica cada noticia." : "Muestra inicial del archivo; aún no consultada en este navegador."}</p>
          <p>Fecha de la muestra: {fechaHora(stats.generado)}{ultimaConsulta ? ` · Última consulta correcta: ${fechaHora(ultimaConsulta)}` : ""}</p>
          {stats.archivo !== undefined && stats.archivo > 0 && <p role="note">Esta muestra incluye {stats.archivo} noticias del archivo de respaldo. Consultar el archivo no confirma que los medios estén respondiendo ahora.</p>}
          {ahora !== null && masFresca && ahora - Date.parse(masFresca.fecha) > 24 * 3600_000 && <p role="note">La noticia más reciente de esta muestra tiene más de 24 horas. No es información de última hora.</p>}
          <p>La valoración del medio y el impacto son orientativos, no verifican el hecho. El resumen puede estar redactado por Vanguard. Abre la fuente original y contrasta.</p>
          <div className="sala-acciones">
            <button type="button" disabled={conexion === "consultando" && !pausado} onClick={() => {pausaRef.current=false;setPausado(false);consultaRef.current?.();}}>Actualizar ahora</button>
            <button type="button" aria-pressed={pausado} onClick={() => {const nuevo=!pausado;pausaRef.current=nuevo;setPausado(nuevo);if(nuevo){peticionRef.current?.abort();setConexion("inicial");}else window.setTimeout(()=>consultaRef.current?.(),0);}}>{pausado ? "Reanudar actualización" : "Pausar actualización"}</button>
          </div>
        </section>

        <div className="sala-busqueda"><label htmlFor="buscar-cables">Buscar en esta muestra por noticia, medio o país</label><input id="buscar-cables" type="search" value={busqueda} onChange={e=>setBusqueda(e.target.value)} placeholder="Título, medio o país" /><p>{filtrados.length} de {cables.length} noticias</p></div>
        {/* ===== FILTROS ===== */}
        <section className="mt-6 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setFiltro("todo")}
            className={`px-3 py-1 rounded-full font-mono text-[10px] uppercase tracking-widest border transition-colors ${filtro === "todo" ? "border-amber-500 text-amber-300 bg-amber-500/10" : "border-zinc-700 text-zinc-400 hover:border-zinc-500"}`}
          >
            TODO
          </button>
          <button
            type="button"
            onClick={() => setFiltro("urgente")}
            className={`px-3 py-1 rounded-full font-mono text-[10px] uppercase tracking-widest border transition-colors ${filtro === "urgente" ? "border-red-500 text-red-300 bg-red-500/10" : "border-zinc-700 text-zinc-400 hover:border-zinc-500"}`}
          >
            URGENTE + CRÍTICO
          </button>
          {teatrosChips.map(([tag, n]) => (
            <button
              key={tag}
              type="button"
              onClick={() => { setFiltro("teatro"); setTeatroElegido(tag); }}
              className={`px-3 py-1 rounded-full font-mono text-[10px] uppercase tracking-widest border transition-colors ${filtro === "teatro" && teatroElegido === tag ? "border-cyan-400 text-cyan-300 bg-cyan-400/10" : "border-zinc-700 text-zinc-400 hover:border-zinc-500"}`}
            >
              {TEATROS[tag]?.nombre ?? tag} · {n}
            </button>
          ))}
        </section>

        {/* ===== LA LÍNEA DEL TIEMPO ===== */}
        <section className="mt-4 space-y-2">
          {filtrados.length === 0 && (
            <div className="border border-zinc-800 rounded-md bg-zinc-900/40 px-4 py-8 text-center">
              <p className="font-mono text-[11px] uppercase tracking-widest text-zinc-500">
                No hay noticias con estos filtros en la muestra.
              </p>
            </div>
          )}
          {filtrados.slice(0, limiteVisible).map((c) => {
            const t = TIER_ESTILO[c.tier] ?? TIER_ESTILO.contexto;
            const esNuevo = flash.has(c.id);
            return (
              <article
                key={c.id}
                className={`border rounded-md p-3.5 transition-colors ${esNuevo ? "border-amber-500/70 bg-amber-500/5" : "border-zinc-800 bg-zinc-900/40 hover:border-zinc-600"}`}
              >
                <div className="flex items-center gap-2 flex-wrap">
                  <time
                    dateTime={c.fecha}
                    className="font-mono text-[11px] font-bold text-zinc-300 tabular-nums"
                    suppressHydrationWarning
                  >
                    {fechaHora(c.fecha)}
                  </time>
                  <span className={`font-mono text-[8px] uppercase tracking-widest border rounded px-1.5 py-0.5 ${t.chip}`}>
                    {t.label}
                  </span>
                  <span className="font-mono text-[8px] uppercase tracking-widest text-zinc-500">
                    IMPACTO {c.impacto}
                  </span>
                  {c.conflicto && (
                    <Link
                      href={`/conflicto/${c.conflicto}`}
                      className="font-mono text-[8px] uppercase tracking-widest text-cyan-300/90 hover:text-cyan-200 border border-cyan-400/30 rounded px-1.5 py-0.5"
                    >
                      {TEATROS[c.conflicto]?.nombre ?? c.conflicto}
                    </Link>
                  )}
                  {esNuevo && (
                    <span className="font-mono text-[8px] uppercase tracking-widest text-amber-300">
                      ● NUEVO
                    </span>
                  )}
                  <span className="ml-auto font-mono text-[9px] uppercase text-zinc-500 tabular-nums" suppressHydrationWarning>
                    {edadViva(c.fecha)}
                  </span>
                </div>
                <Link prefetch={false} href={`/noticia/${c.id}`} className="mt-2 flex gap-3 items-start">
                  {c.img ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={c.img}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      onError={(e) => { e.currentTarget.style.display = "none"; }}
                      className="vx-vivo-foto shrink-0 w-24 h-16 sm:w-32 sm:h-20 object-cover rounded border border-zinc-800"
                    />
                  ) : null}
                  <h3 className="font-display text-[15px] font-bold leading-snug text-zinc-100 hover:text-amber-200 transition-colors">
                    {c.t}
                  </h3>
                </Link>
                {c.s && (
                  <p className="mt-1.5 text-[12px] text-zinc-400 leading-relaxed line-clamp-2">
                    {c.s}
                  </p>
                )}
                <div className="mt-2 flex items-center gap-2 flex-wrap font-mono text-[8px] uppercase tracking-widest">
                  <span className="text-zinc-400">{c.f}</span>
                  <span className={`border rounded px-1 py-0.5 ${c.cred >= 8 ? "border-green-500/50 text-green-300" : c.cred >= 5 ? "border-cyan-400/40 text-cyan-300/90" : "border-zinc-700 text-zinc-500"}`}>
                    Valoración del medio: {nivelDe(c.cred)}
                  </span>
                  {c.paisNombre && c.paisNombre !== "Internacional" && (
                    <span className="text-zinc-600">{c.paisNombre}</span>
                  )}
                  {/^https?:\/\//i.test(c.u) ? (
                    <a
                      href={c.u}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ml-auto -my-2 inline-flex min-h-[44px] items-center px-2 -mr-2 text-zinc-400 hover:text-zinc-200"
                    >
                      Abrir fuente original ↗
                    </a>
                  ) : <span>Sin enlace de fuente original</span>}
                </div>
              </article>
            );
          })}
        </section>

        {filtrados.length > limiteVisible && <div className="sala-mas"><p>Mostrando {Math.min(limiteVisible, filtrados.length)} de {filtrados.length} coincidencias. La búsqueda recorre toda la muestra.</p><button type="button" onClick={() => setLimiteVisible(n => n + 12)}>Mostrar 12 noticias más</button></div>}
        <noscript><p>Activa JavaScript para buscar o mostrar el resto de la muestra. Los enlaces de estas noticias siguen disponibles.</p></noscript>

        {/* ===== EL MEDIDOR DEL PLANETA ===== */}
        <section className="mt-5 grid grid-cols-3 sm:grid-cols-5 gap-2">
          {([
            { l: "Cables hoy", v: stats.hoy, c: "text-zinc-100" },
            { l: "Última hora", v: stats.ultimaHora, c: "text-red-300" },
            { l: "Urgentes", v: stats.urgente, c: "text-orange-300" },
            { l: "Teatros vivos", v: stats.teatros, c: "text-amber-300" },
            { l: "Países", v: stats.paises, c: "text-cyan-300" },
          ] as const).map((m) => (
            <div key={m.l} className="border border-zinc-800 rounded-md bg-zinc-900/60 px-3 py-2.5">
              <div className="font-mono text-[8px] uppercase tracking-widest text-zinc-500">{m.l}</div>
              <div className={`font-display text-xl font-black mt-0.5 tabular-nums ${m.c}`}>{m.v}</div>
            </div>
          ))}
        </section>
        {/* v259.0 — la declaración de frescura de la sala: amber con la MISMA
            regla del rompiendo (≤ 15 min), zinc si no; el title lleva la hora
            exacta formateada por Intl (patrón refugio v251 / espejo v256 /
            puente v257) — cero fechas escritas a mano, guardia v234 en pie. */}
        {masFresca && (() => {
          const frescoMin = Math.max(0, Math.round((Date.now() - new Date(masFresca.fecha).getTime()) / 60000));
          const lineaFresca = `la señal más fresca de la sala: ${masFresca.f} — última señal ${edadViva(masFresca.fecha).toLowerCase()}`;
          return (
            <p
              title={`El cable más nuevo de la muestra: ${masFresca.t} · ${new Date(masFresca.fecha).toLocaleString("es-ES", { dateStyle: "medium", timeStyle: "short" })}`}
              suppressHydrationWarning
              className={`mt-3 font-mono text-[10px] uppercase tracking-widest ${frescoMin <= 15 ? "text-amber-300" : "text-zinc-500"}`}
            >
              {lineaFresca}
            </p>
          );
        })()}
        {/* ===== LO MÁS CALIENTE (el morbo con regla: impacto 0-100) ===== */}
        {calientes.length > 0 && (
          <section className="mt-6">
            <h2 className="font-mono text-[10px] uppercase tracking-[0.3em] text-amber-400">
              LO MÁS CALIENTE — POR IMPACTO
            </h2>
            <div className="mt-3 flex gap-3 overflow-x-auto pb-2 -mx-5 px-5">
              {calientes.map((c) => {
                const t = TIER_ESTILO[c.tier] ?? TIER_ESTILO.contexto;
                return (
                  <Link
                    key={c.id}
                    href={`/noticia/${c.id}`}
                    className="shrink-0 w-64 border border-zinc-800 rounded-md bg-zinc-900/60 p-3 hover:border-amber-500/60 transition-colors"
                  >
                    <div className="flex items-center gap-2">
                      <span className={`font-display text-2xl font-black tabular-nums ${c.tier === "urgente" ? "text-red-400" : c.tier === "critico" ? "text-orange-300" : "text-amber-300"}`}>
                        {c.impacto}
                      </span>
                      <div className="flex-1 h-1.5 rounded-full bg-zinc-800 overflow-hidden">
                        <div className={`h-full ${t.barra}`} style={{ width: `${c.impacto}%` }} />
                      </div>
                    </div>
                    <p className="mt-2 text-[12px] font-bold leading-snug text-zinc-200 line-clamp-3">
                      {c.t}
                    </p>
                    <p className="mt-1.5 font-mono text-[8px] uppercase tracking-widest text-zinc-500 truncate">
                      {c.f} · <span suppressHydrationWarning>{edadViva(c.fecha)}</span>
                    </p>
                  </Link>
                );
              })}
            </div>
          </section>
        )}

        {/* ===== v254.0 LA PILA DE LOS QUE LLEGARON MIENTRAS LEÍAS —
            solo existe si llegaron lejos de tu vista y nunca se navega
            sola: la subida es UN toque del visitante (ley v190). Cero
            mismatch: en el SSR la cuenta es 0 y la pila no existe. */}
        {nuevosEspera > 0 && (
          <button
            type="button"
            onClick={() => {
              document.getElementById("sala-cables")?.scrollIntoView({behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"});
              setNuevosEspera(0);
            }}
            aria-live="polite"
            className="fixed bottom-5 left-1/2 -translate-x-1/2 z-30 font-mono text-[10px] uppercase tracking-widest rounded-full border border-amber-500/70 bg-amber-500/15 text-amber-200 px-4 py-2 shadow-lg shadow-black/50 hover:bg-amber-500/25 transition-colors"
          >
            ▲ {nuevosEspera} cable{nuevosEspera === 1 ? "" : "s"} nuevo{nuevosEspera === 1 ? "" : "s"} mientras leías — subir
          </button>
        )}

        {/* ===== salidas de la sala ===== */}
        <footer className="mt-10 border-t border-zinc-800 pt-5 text-center space-y-2">
          <p className="font-mono text-[9px] uppercase tracking-widest text-zinc-600">
            Actualización cada 30 s con la pestaña visible · puedes pausarla · consulta siempre la fuente original
          </p>
          <div className="flex items-center justify-center gap-5 font-mono text-[10px] uppercase tracking-widest">
            <Link href="/vertigo" className="text-amber-400 hover:text-amber-300">VÉRTIGO ▸▸</Link>
            <Link href="/guerra-hoy" className="text-zinc-500 hover:text-zinc-300">GUERRA HOY</Link>
            <Link href="/zona-cero" className="text-red-400/90 hover:text-red-300">ZONA CERO</Link>
          </div>
        </footer>
      </div>
    </main>
  );
}
