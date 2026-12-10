"use client";

// VANGUARD v96.0 · GOOGLE VIVO — BARRA ESTRUCTURA GOOGLE
// La estructura de las webs más usadas del mundo, con identidad atardecer:
//   [ LETRAS VIVAS ]  [ barra de búsqueda central con autocompletado ]  [ INVESTIGAR ] [ rejilla de apps ]
// Buscar = investigar: Enter lleva a GOOGLES DE VANGUARD con la consulta cargada.
// La rejilla abre el LANZADOR (launcher) con los 14 mundos + el MENÚ DE CINE.
// v98.0 ORO TOTAL — BÚSQUEDA UNIVERSAL ("buscar mucho más cosas"): el
// autocompletado ahora busca en TODO Vanguard y agrupa por tipo:
//   · PESTAÑAS — salta directo al mundo
//   · IMÁGENES — abre el lightbox de la foto real en IMÁGENES DE VANGUARD
//   · CONOCIMIENTO — términos del índice de GOOGLES (entidades, crisis,
//     expedientes, teorías, armas, civilizaciones, papers, medios)
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Dices, Fingerprint, X, Clapperboard, CornerDownLeft, Images, Globe2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { VanguardMarkSvg } from "@/components/vanguard/vanguard-mark-svg";
import { SECTIONS, type TabKey } from "@/components/vanguard/tab-nav";
import { sugerenciasGoogles } from "@/lib/googles";
import { buscarImagenes } from "@/lib/imagenes-data";
import { useT } from "@/lib/i18n";
import { tabLabel } from "@/lib/i18n-tabs-etiquetas";
import { sfx } from "@/lib/sound";

// paleta atardecer de Vanguard para las letras vivas
const LETRA_HEX = ["#FFE3A0", "#FFD07A", "#FFC94D", "#FFB347", "#FF9A3C", "#FF8A2A", "#FFC94D", "#FFE3A0"];

// ── LETRAS VIVAS: las 8 letras de VANGUARD entran en cascada, flotan,
// laten y saltan al pasar el ratón (pura animación CSS, 60fps) ──
export function LetrasVivas({ compact = false, onClick }: { compact?: boolean; onClick?: () => void }) {
  const letras = "VANGUARD".split("");
  return (
    <button
      onClick={onClick}
      className="gbar-logo flex items-center gap-1.5 select-none shrink-0"
      aria-label="VANGUARD — ir al inicio"
      title="VANGUARD · The World Intelligence Platform"
    >
      <VanguardMarkSvg size={compact ? 22 : 28} idPrefix={compact ? "gbar-c" : "gbar-m"} className="shrink-0" />
      <span className="inline-flex items-end">
        {letras.map((l, i) => (
          <span
            key={i}
            className={cn("lv-letra font-display font-black", compact ? "text-[15px] sm:text-lg" : "text-lg sm:text-2xl")}
            style={
              {
                "--i": i,
                color: LETRA_HEX[i % LETRA_HEX.length],
                textShadow: `0 0 ${10 + (i % 3) * 4}px ${LETRA_HEX[i % LETRA_HEX.length]}66`,
              } as React.CSSProperties
            }
          >
            {l}
          </span>
        ))}
      </span>
    </button>
  );
}

// mapa cálido del atardecer para el lanzador (identidad Vanguard, no azul genérico)
const APP_HEX: Record<string, string> = {
  amber: "#FFC94D",
  cyan: "#38BDF8",
  red: "#FF5A4E",
  green: "#3DDC97",
  violet: "#B48CFF",
};

// v363.0 EL MENÚ ILUSTRADO — cada tile del lanzador lleva una pieza de la
// biblioteca propia de la casa (public/ilustraciones, 107 piezas — la misma
// medicina de las cabeceras v360): un div con backgroundImage — sin <img>,
// sin layout shift, aria-hidden, con velo de legibilidad para que el nombre
// siempre se lea. La pieza de cada sección es SU lugar de la casa.
const ILU_DE_SECCION: Record<string, string> = {
  teatro3d: "nuclear.jpg",
  novedades: "suez.jpg",
  universo: "tokio.jpg",
  hangar: "portaaviones.jpg",
  inteligencia: "cia.jpg",
  inicio: "suez.jpg",
  juego: "tokio.jpg",
  mercado: "shanghai.jpg",
  archivo: "muroberlin.jpg",
  comando: "kremlin.jpg",
  observatorio: "satelite.jpg",
  estrategia: "satelite.jpg",
  emisora: "control.jpg",
  oscsuro: "area51.jpg",
  creadores: "control.jpg",
  social: "control.jpg",
  sistema: "satelite.jpg",
  experimental: "nuclear.jpg",
  arquitecto: "constructor.jpg",
};
const ILU_INV = "area51.jpg";   // INVESTIGAR — el dossier de la agencia
const ILU_CINE = "control.jpg";  // MENÚ DE CINE — la ciudad viva de salas

/** el fondo ilustrado del tile: la pieza de la casa + el velo que la hace legible */
function FondoIlustrado({ pieza }: { pieza: string }) {
  return (
    <>
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{ backgroundImage: `url(/imagenes-reales/${pieza})`, backgroundSize: "cover", backgroundPosition: "center", opacity: 0.38 }}
      />
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{ background: "linear-gradient(180deg, rgba(4,5,9,0.62) 0%, rgba(4,5,9,0.22) 42%, rgba(4,5,9,0.86) 100%)" }}
      />
    </>
  );
}

export function GoogleBar({
  active,
  onChange,
  onOpenMenu,
}: {
  active: TabKey;
  onChange: (k: TabKey) => void;
  onOpenMenu: () => void;
}) {
  const { t, lang } = useT();
  const [q, setQ] = useState("");
  const [focus, setFocus] = useState(false);
  const [idx, setIdx] = useState(-1);
  const [launcher, setLauncher] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // v98.0 BÚSQUEDA UNIVERSAL: el índice de pestañas de TODOS los mundos
  const tabsIdx = useMemo(
    () =>
      SECTIONS.flatMap((s) =>
        s.tabs.map((tb) => ({
          tab: tb.key,
          label: tabLabel(lang, tb.key, tb.label),
          sec: s.key,
        }))
      ),
    [lang]
  );

  // sugerencias universales agrupadas: pestañas → imágenes → conocimiento
  interface Sug {
    kind: "tab" | "img" | "goog";
    text: string;
    sub?: string;
    tab?: TabKey;
    imgId?: string;
  }
  const sugs = useMemo<Sug[]>(() => {
    const v = q.trim();
    if (!focus || v.length < 2) return [];
    const vl = v.toLowerCase();
    const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "");
    const vn = norm(v);
    const out: Sug[] = [];
    // 1) PESTAÑAS: saltar directo al mundo
    const tabs = tabsIdx.filter((tb) => norm(tb.label).includes(vn)).slice(0, 4);
    for (const tb of tabs) out.push({ kind: "tab", text: tb.label, sub: t(`sec.${tb.sec}`), tab: tb.tab });
    // 2) IMÁGENES: la foto real coincide
    const imgs = buscarImagenes(v).slice(0, 3);
    for (const im of imgs) out.push({ kind: "img", text: im.label, sub: t("img.title"), imgId: im.id });
    // 3) CONOCIMIENTO: el índice de GOOGLES (entidades del mundo incluidas)
    const goog = sugerenciasGoogles(v, 6).filter((s) => s.toLowerCase() !== vl);
    for (const s of goog) out.push({ kind: "goog", text: s, sub: t("gbar.grupoGoog") });
    return out.slice(0, 11);
  }, [q, focus, tabsIdx, t]);
  const idxOk = idx >= 0 && idx < sugs.length ? idx : -1;

  // cerrar lanzador y sugerencias con Escape / clic fuera
  useEffect(() => {
    if (!launcher) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLauncher(false);
    };
    const onClick = (e: MouseEvent) => {
      if (!boxRef.current?.contains(e.target as Node)) setLauncher(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("mousedown", onClick);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("mousedown", onClick);
    };
  }, [launcher]);

  const buscar = useCallback(
    (texto: string) => {
      const v = texto.trim();
      if (!v) return;
      try {
        sessionStorage.setItem("vg-gbar-q", v);
      } catch {
        /* almacenamiento no disponible — el evento igual llega */
      }
      window.dispatchEvent(new CustomEvent("vanguard:buscar", { detail: { q: v } }));
      sfx.tab();
      setFocus(false);
      setLauncher(false);
      onChange("googles");
    },
    [onChange]
  );

  // v98.0: selección de una sugerencia universal — cada tipo viaja a su sala
  const elegir = useCallback(
    (s: Sug) => {
      sfx.tab();
      setFocus(false);
      setLauncher(false);
      if (s.kind === "tab" && s.tab) {
        onChange(s.tab);
        return;
      }
      if (s.kind === "img" && s.imgId) {
        try {
          sessionStorage.setItem("vg-imagenes-sel", s.imgId);
        } catch { /* noop */ }
        // si la sala IMÁGENES ya está montada, el evento abre el lightbox al vuelo
        window.dispatchEvent(new CustomEvent("vanguard:abrir-imagen", { detail: s.imgId }));
        onChange("imagenes");
        return;
      }
      buscar(s.text);
    },
    [onChange, buscar]
  );

  const suerte = () => {
    // dado del atardecer: una búsqueda al azar del mundo — siempre hay hallazgo
    const pool = ["Valle del Karsk", "Emirato de Sarn", "Ojo de Dios", "Estrecho de Vand", "MK-ULTRA", "República de Zenit", "Grafo Mundial", "VANGUARD EARTH", "Alejandría Oscura", "Operación PAPERCLIP"];
    buscar(pool[Math.floor(Math.random() * pool.length)]);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      setFocus(false);
      inputRef.current?.blur();
      return;
    }
    if (!sugs.length) {
      if (e.key === "Enter") buscar(q);
      return;
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setIdx((i) => (i + 1) % sugs.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setIdx((i) => (i <= 0 ? sugs.length - 1 : i - 1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (idxOk >= 0) elegir(sugs[idxOk]);
      else buscar(q);
    }
  };

  return (
    <div className="sticky top-[78px] sm:top-[109px] z-[25] hud-panel border-b border-amber-hud/70" ref={boxRef} data-vx-pieza="google">
      <div className="h-[46px] sm:h-[49px] px-2 sm:px-4 max-w-7xl mx-auto flex items-center gap-1.5 sm:gap-3">
        {/* logo de letras vivas */}
        <LetrasVivas compact onClick={() => { sfx.tab(); onChange("inicio"); }} />

        {/* barra de búsqueda central — la estructura Google */}
        <div className="relative flex-1 min-w-0 max-w-xl mx-auto">
          <div
            className={cn(
              "gbar-search flex items-center gap-1.5 h-9 rounded-full border px-3 transition-colors",
              focus ? "gbar-search-on" : ""
            )}
          >
            <Search className={cn("w-4 h-4 shrink-0 transition-colors", focus ? "text-amber" : "text-muted-foreground")} />
            <input
              ref={inputRef}
              value={q}
              onChange={(e) => setQ(e.target.value)}
              onFocus={() => setFocus(true)}
              onBlur={() => setTimeout(() => setFocus(false), 140)}
              onKeyDown={onKeyDown}
              placeholder={t("gbar.ph")}
              aria-label={t("gbar.ph")}
              className="flex-1 min-w-0 bg-transparent outline-none text-[12px] sm:text-sm text-foreground placeholder:text-muted-foreground/70 font-mono"
            />
            {q && (
              <button onClick={() => { setQ(""); inputRef.current?.focus(); }} aria-label="Limpiar" className="text-muted-foreground hover:text-foreground transition-colors">
                <X className="w-3.5 h-3.5" />
              </button>
            )}
            <button
              onClick={suerte}
              title={t("gbar.suerte")}
              aria-label={t("gbar.suerte")}
              className="shrink-0 w-7 h-7 rounded-full flex items-center justify-center border border-amber-hud/60 text-amber hover:bg-amber-hud/25 transition-colors"
            >
              <Dices className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* autocompletado UNIVERSAL — pestañas, imágenes reales y conocimiento */}
          <AnimatePresence>
            {focus && sugs.length > 0 && (
              <motion.ul
                initial={{ opacity: 0, y: -6, scale: 0.99 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -4, scale: 0.99 }}
                transition={{ duration: 0.16, ease: "easeOut" }}
                className="absolute left-0 right-0 top-[42px] z-50 rounded-2xl border border-amber-hud/40 bg-[#0B0E14]/97 backdrop-blur-md overflow-hidden shadow-[0_18px_50px_-12px_rgba(0,0,0,0.9)]"
                role="listbox"
              >
                {sugs.map((s, i) => {
                  const Icono = s.kind === "tab" ? Globe2 : s.kind === "img" ? Images : Search;
                  const esSel = i === idxOk;
                  return (
                    <li key={`${s.kind}-${s.text}-${i}`}>
                      <button
                        onMouseDown={(e) => { e.preventDefault(); elegir(s); }}
                        onMouseEnter={() => setIdx(i)}
                        className={cn(
                          "w-full flex items-center gap-2.5 px-4 py-2.5 text-left text-[12px] sm:text-sm font-mono transition-colors",
                          esSel ? "bg-amber-hud/20 text-amber" : "text-muted-foreground hover:text-foreground"
                        )}
                        role="option"
                        aria-selected={esSel}
                      >
                        <Icono className={cn("w-3.5 h-3.5 shrink-0", s.kind === "img" && "text-cyan-hud", s.kind === "tab" && "text-electric", s.kind === "goog" && "opacity-60")} />
                        <span className="truncate flex-1">{s.text}</span>
                        {s.sub && (
                          <span className="hidden sm:block shrink-0 text-[8px] font-mono uppercase tracking-widest opacity-50">
                            {s.sub}
                          </span>
                        )}
                        {esSel && <CornerDownLeft className="w-3 h-3 ml-1 shrink-0 opacity-70" />}
                      </button>
                    </li>
                  );
                })}
              </motion.ul>
            )}
          </AnimatePresence>
        </div>

        {/* INVESTIGAR — el modo investigación ahora tiene su asiento en la barra */}
        <button
          onClick={() => { sfx.tab(); onChange("expedientes"); }}
          title={t("gbar.inv")}
          aria-label={t("gbar.inv")}
          className={cn(
            "btn-cine shrink-0 flex items-center gap-1.5 h-9 px-2.5 sm:px-3.5 rounded-full border font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-widest transition-colors",
            active === "expedientes"
              ? "border-amber text-amber bg-amber-hud/40"
              : "border-amber-hud/70 text-amber hover:bg-amber-hud/25"
          )}
        >
          <Fingerprint className="w-4 h-4" />
          <span className="hidden md:inline">{t("gbar.inv")}</span>
        </button>

        {/* rejilla de apps — 9 puntos como las webs más usadas del mundo */}
        <button
          onClick={() => { sfx.click(); setLauncher((v) => !v); }}
          title={t("gbar.apps")}
          aria-label={t("gbar.apps")}
          aria-expanded={launcher}
          className={cn(
            "shrink-0 w-9 h-9 rounded-full flex items-center justify-center border transition-colors",
            launcher ? "border-amber text-amber bg-amber-hud/30" : "border-border/70 text-muted-foreground hover:text-foreground hover:border-amber-hud/60"
          )}
        >
          <span className="grid grid-cols-3 gap-[2.5px]" aria-hidden>
            {Array.from({ length: 9 }).map((_, i) => (
              <span key={i} className={cn("w-[3.5px] h-[3.5px] rounded-full", launcher ? "bg-amber" : "bg-current")} />
            ))}
          </span>
        </button>
      </div>

      {/* LANZADOR DE MUNDOS — panel de aplicaciones con los 14 sectores + MENÚ DE CINE */}
      <AnimatePresence>
        {launcher && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="absolute right-2 sm:right-4 top-full mt-2 w-[320px] sm:w-[420px] rounded-2xl border border-amber-hud/40 bg-[#0B0E14]/97 backdrop-blur-md shadow-[0_24px_70px_-16px_rgba(0,0,0,0.95)] overflow-hidden z-50"
            role="dialog"
            aria-label={t("gbar.apps")}
          >
            <div className="px-4 pt-3 pb-2 flex items-center justify-between">
              <span className="text-[9px] font-mono uppercase tracking-[0.3em] text-amber">{t("gbar.apps")}</span>
              <button onClick={() => setLauncher(false)} aria-label="Cerrar" className="text-muted-foreground hover:text-foreground transition-colors">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="grid grid-cols-3 gap-1.5 p-3 pt-1 max-h-[62vh] overflow-y-auto thin-scroll">
              {/* INVESTIGAR como primera aplicación del lanzador — ilustrada (v363) */}
              <motion.button
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.02 }}
                onClick={() => { sfx.tab(); setLauncher(false); onChange("expedientes"); }}
                className="app-tile relative flex flex-col items-center justify-end gap-1.5 overflow-hidden rounded-xl border border-amber-hud/60 hover:bg-amber-hud/30 transition-colors py-3.5 px-1"
                style={{ background: "rgba(10,12,18,0.6)" }}
              >
                <FondoIlustrado pieza={ILU_INV} />
                <span className="relative z-10 w-9 h-9 rounded-lg flex items-center justify-center text-amber" style={{ background: "linear-gradient(150deg, #FFC94D44, rgba(6,6,10,0.9))", boxShadow: "0 0 18px #FFC94D44" }}>
                  <Fingerprint className="w-4.5 h-4.5" />
                </span>
                <span className="relative z-10 text-[9px] font-mono font-bold uppercase tracking-wider text-amber text-center leading-tight" style={{ textShadow: "0 1px 4px rgba(0,0,0,0.9)" }}>{t("gbar.inv")}</span>
              </motion.button>

              {SECTIONS.map((s, i) => {
                const hex = APP_HEX[s.color] ?? "#FFC94D";
                const ilu = ILU_DE_SECCION[s.key] ?? null;
                return (
                  <motion.button
                    key={s.key}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.03 + i * 0.025 }}
                    onClick={() => { sfx.tab(); setLauncher(false); onChange(s.tabs[0].key); }}
                    title={s.desc}
                    className="app-tile relative flex flex-col items-center justify-end gap-1.5 overflow-hidden rounded-xl border border-border/50 hover:border-amber-hud/50 transition-colors py-3.5 px-1"
                    style={{ background: "rgba(10,12,18,0.6)" }}
                  >
                    {ilu && <FondoIlustrado pieza={ilu} />}
                    <span
                      className="relative z-10 w-9 h-9 rounded-lg flex items-center justify-center"
                      style={{ color: hex, background: `linear-gradient(150deg, ${hex}40, rgba(6,6,10,0.9))`, boxShadow: `0 0 16px ${hex}44` }}
                    >
                      {s.icon}
                    </span>
                    <span className="relative z-10 text-[9px] font-mono font-bold uppercase tracking-wider text-muted-foreground text-center leading-tight" style={{ color: `${hex}DD`, textShadow: "0 1px 4px rgba(0,0,0,0.9)" }}>
                      {t(`sec.${s.key}`)}
                    </span>
                  </motion.button>
                );
              })}

              {/* MENÚ DE CINE — el mega-menú cinematográfico de v78 sigue vivo, ilustrado (v363) */}
              <motion.button
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.03 + SECTIONS.length * 0.025 }}
                onClick={() => { sfx.tab(); setLauncher(false); onOpenMenu(); }}
                className="app-tile relative flex flex-col items-center justify-end gap-1.5 overflow-hidden rounded-xl border border-electric-hud/50 hover:bg-electric-hud/25 transition-colors py-3.5 px-1"
                style={{ background: "rgba(10,12,18,0.6)" }}
              >
                <FondoIlustrado pieza={ILU_CINE} />
                <span className="relative z-10 w-9 h-9 rounded-lg flex items-center justify-center text-electric" style={{ background: "linear-gradient(150deg, #38BDF844, rgba(6,6,10,0.9))", boxShadow: "0 0 16px #38BDF844" }}>
                  <Clapperboard className="w-4.5 h-4.5" />
                </span>
                <span className="relative z-10 text-[9px] font-mono font-bold uppercase tracking-wider text-electric text-center leading-tight" style={{ textShadow: "0 1px 4px rgba(0,0,0,0.9)" }}>{t("gbar.cine")}</span>
              </motion.button>
            </div>
            <div className="px-4 py-2 border-t border-border/40 text-[8px] font-mono uppercase tracking-[0.25em] text-muted-foreground/60 text-center">
              VANGUARD · {lang.toUpperCase()} · ESC para cerrar
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
