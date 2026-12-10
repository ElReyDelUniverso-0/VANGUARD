"use client";

// v47.0 RADAR TOTAL — BUSCADOR DE SECCIONES (paleta de comandos).
// Problema real reportado por el comandante: con 81 subtemas y scroll
// horizontal, las secciones del fondo quedan "opacadas" — nadie las ve.
// Solución estándar: paleta de búsqueda (Ctrl+K o /) que salta a CUALQUIER
// sección en 2 toques, con recientes persistentes y flechas del teclado.

import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import { SECTIONS } from "./tab-nav";
import { VitrinaSala } from "./portadas";
import type { TabKey } from "./tab-nav";
import { useT } from "@/lib/i18n";
import { tabLabel } from "@/lib/i18n-tabs-etiquetas";
import { EXPEDIENTES } from "@/lib/expedientes";
import { TEORIAS, ARMAS, CIVILIZACIONES, DOCS } from "@/lib/oscura";
import { Search, CornerDownLeft, Clock, X, Globe, FolderOpen, BookOpen, Dices, Newspaper, Eye, EyeOff, Languages, Trophy, Mic, Network, Landmark, Crosshair, Activity, Users, ScrollText, Camera, NotebookPen } from "lucide-react";
import { cn } from "@/lib/utils";

const LS_RECENT = "vanguard_recent_tabs_v1";

// v102: cabecera de cada grupo en los resultados (lupa / pestañas / páginas / expedientes / oscura)
const GRUPO_LABEL: Record<Item["kind"], string> = {
  noticia: "ARCHIVO DE NOTICIAS · LA LUPA",
  page: "PÁGINAS GLOBALES",
  tab: "PESTAÑAS DE VANGUARD",
  exp: "EXPEDIENTES SECRETOS",
  osc: "ALEJANDRÍA OSCURA",
};

function fechaCorta(iso: string): string {
  try {
    const d = new Date(iso);
    return `${d.getDate()}/${d.getMonth() + 1}`;
  } catch { return ""; }
}

/** v102: resalta la coincidencia en el resultado (como los buscadores de verdad) */
function Resaltar({ texto, q }: { texto: string; q: string }) {
  const query = q.trim();
  if (!query) return <>{texto}</>;
  const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "");
  const nTexto = norm(texto);
  const nQ = norm(query);
  const i = nTexto.indexOf(nQ);
  if (i < 0 || !nQ) return <>{texto}</>;
  // el recorte se mapea sobre el texto ORIGINAL (los acentos no alteran longitud en NFD→drop)
  return (
    <>
      {texto.slice(0, i)}
      <mark className="bg-amber-hud/40 text-foreground rounded-[2px] px-0.5">{texto.slice(i, i + query.length)}</mark>
      {texto.slice(i + query.length)}
    </>
  );
}

const norm = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "");

interface Item {
  key: string;
  label: string;
  short: string;
  icon: React.ReactNode;
  sectionKey: string;
  sectionLabel: string;
  icon_color: string;
  // v58.0 BUSCADOR TOTAL: pestaña | página global | expediente secreto | v60 entrada oscura
  // v208.0 LA LUPA: + cable real del archivo de noticias (BD, búsqueda server)
  kind: "tab" | "page" | "exp" | "osc" | "noticia";
  href?: string;
}

export function SectionSearch({
  open,
  onClose,
  onChange,
  contenedor,
  consultaInicial,
}: {
  open: boolean;
  onClose: () => void;
  onChange: (tab: string) => void;
  // v145: contenedor opcional — con el universo 3D vivo la paleta se
  // proyecta DENTRO de la ventana holo (CSS3D) en vez de plana sobre el body
  contenedor?: HTMLElement | null;
  // v179.0 VG-ASSIST: consulta pre-cargada ("busca Irán" del agente de voz)
  consultaInicial?: string;
}) {
  // la consulta del agente viaja por ref: el effect de open la consume UNA vez
  const consultaPendiente = useRef<string>("");
  useEffect(() => {
    if (consultaInicial && open) consultaPendiente.current = consultaInicial;
  }, [consultaInicial, open]);
  const { t, lang } = useT();
  const router = useRouter();
  const [q, setQ] = useState("");
  const [idx, setIdx] = useState(0);
  const [recent, setRecent] = useState<string[]>([]);
  // v208.0 LA LUPA — el archivo de noticias (GDELT + 15 medios) entra en la
  // paleta: búsqueda SERVER real con debounce, máx 8 resultados arriba de todo.
  const [noticias, setNoticias] = useState<{
    id: string; t: string; s: string; f: string; fecha: string; conflicto: string; pais: string;
  }[]>([]);
  const [lupaEstado, setLupaEstado] = useState<"idle" | "buscando" | "sin-red">("idle");

  useEffect(() => {
    const query = q.trim();
    if (query.length < 2) {
      // patrón de la casa: setState en effect SOLO vía setTimeout(0)
      const t = setTimeout(() => { setNoticias([]); setLupaEstado("idle"); }, 0);
      return () => clearTimeout(t);
    }
    let vivo = true;
    const ctrl = new AbortController();
    const corte = setTimeout(() => ctrl.abort(), 6000);
    const t = setTimeout(() => {
      setLupaEstado("buscando");
      fetch(`/api/noticias?q=${encodeURIComponent(query)}`, { signal: ctrl.signal })
        .then((r) => r.json())
        .then((j) => {
          if (!vivo) return;
          setNoticias(Array.isArray(j.items) ? j.items.slice(0, 8) : []);
          setLupaEstado("idle");
        })
        .catch(() => {
          if (!vivo) return;
          setNoticias([]);
          setLupaEstado("sin-red");
        });
    }, 350);
    return () => { vivo = false; clearTimeout(corte); clearTimeout(t); };
  }, [q]);
  // v47.1: la paleta va en PORTAL a <body> — el wrapper raíz (.z-10) atrapaba
  // el z-index en su contexto de apilamiento y los modales Radix la tapaban.
  const [portalReady, setPortalReady] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  // índice plano de TODAS las secciones de TODOS los grupos
  // v48.0: deps [t] — el compilador exige coherencia y además las etiquetas
  // ahora SÍ se re-traducen cuando el comandante cambia de idioma
  const all: Item[] = useMemo(
    () =>
      SECTIONS.flatMap((s) =>
        s.tabs.map((tab) => ({
          key: tab.key,
          label: tab.label,
          short: tab.short,
          icon: tab.icon,
          sectionKey: s.key,
          sectionLabel: t(`sec.${s.key}`) || s.label,
          icon_color: tab.color,
          kind: "tab" as const,
        }))
      ),
    [t]
  );

  // v58.0 BUSCADOR TOTAL — el índice ya no son solo las 81 secciones:
  // también las 4 páginas globales y los 23 EXPEDIENTES del ARCHIVO SECRETO.
  const totalIndex: Item[] = useMemo(() => {
    const pages: Item[] = [
      {
        key: "pg:ver-guerra", label: "VER GUERRA — frente en vivo 3D", short: "guerra 3d",
        icon: <Globe className="w-4 h-4" />, sectionKey: "global",
        sectionLabel: "PÁGINA GLOBAL · simulador 3D", icon_color: "text-red-hud",
        kind: "page", href: "/ver-guerra",
      },
      {
        key: "pg:zona-cero", label: "ZONA CERO — pulso mundial en directo", short: "zona cero pulso",
        icon: <Globe className="w-4 h-4" />, sectionKey: "global",
        sectionLabel: "PÁGINA GLOBAL · OSINT en vivo", icon_color: "text-red-hud",
        kind: "page", href: "/zona-cero",
      },
      {
        // v431.6 EL CUADERNO: el anotador, en su propia sala
        key: "pg:cuaderno", label: "EL CUADERNO — escribir, señalar y anotar el mundo", short: "cuaderno anotar escribir señalar notas emblema",
        icon: <NotebookPen className="w-4 h-4" />, sectionKey: "global",
        sectionLabel: "PÁGINA GLOBAL · tu anotador", icon_color: "text-amber-300",
        kind: "page", href: "/cuaderno",
      },
      {
        key: "pg:guerra-hoy", label: "GUERRA HOY — conflictos del día", short: "guerra hoy conflictos",
        icon: <Globe className="w-4 h-4" />, sectionKey: "global",
        sectionLabel: "PÁGINA GLOBAL · frentes activos", icon_color: "text-red-hud",
        kind: "page", href: "/guerra-hoy",
      },
      {
        key: "pg:mision", label: "MISIÓN — briefing de agente", short: "mision briefing",
        icon: <Globe className="w-4 h-4" />, sectionKey: "global",
        sectionLabel: "PÁGINA GLOBAL · misión diaria", icon_color: "text-red-hud",
        kind: "page", href: "/mision",
      },
      {
        // v211.0 EL VÉRTIGO — el feed infinito entra al buscador total
        key: "pg:vertigo", label: "EL VÉRTIGO — feed infinito del mundo", short: "vertigo feed infinito tiktok",
        icon: <Newspaper className="w-4 h-4" />, sectionKey: "global",
        sectionLabel: "PÁGINA GLOBAL · el mundo en deslizamientos", icon_color: "text-amber",
        kind: "page", href: "/vertigo",
      },
      {
        // v213.0 EL PULSO — la sala EN VIVO entra al índice total
        key: "pg:envivo", label: "EL PULSO — sala EN VIVO, última hora minuto a minuto", short: "en vivo ultima hora directo pulso breaking",
        icon: <Newspaper className="w-4 h-4" />, sectionKey: "global",
        sectionLabel: "PÁGINA GLOBAL · la redacción abierta 24 h", icon_color: "text-red-hud",
        kind: "page", href: "/en-vivo",
      },
      {
        // v216.0 LOS 100 — la vitrina de objetivos entra al índice total
        key: "pg:objetivos", label: "LOS 100 OBJETIVOS — la vitrina que casi nadie termina (¿llegarás al 1%?)", short: "objetivos logros desafios recompensas monedas gemas 1% vitrina",
        icon: <Trophy className="w-4 h-4" />, sectionKey: "global",
        sectionLabel: "PÁGINA GLOBAL · la vitrina de la adicción", icon_color: "text-amber",
        kind: "page", href: "/objetivos",
      },
      {
        // v274.0 EL ARCHIVO DE LA HISTORIA — las 10 guerras reales de la fuente, en server
        key: "pg:historia", label: "EL ARCHIVO DE LA HISTORIA — de las Guerras Púnicas a la Guerra Fría: la memoria con la que se leen las de hoy", short: "historia guerras punicas cruzadas napoleonicas mundiales fria archivo eras",
        icon: <Landmark className="w-4 h-4" />, sectionKey: "global",
        sectionLabel: "PÁGINA GLOBAL · la memoria de la casa", icon_color: "text-amber",
        kind: "page", href: "/historia",
      },
      {
        // v283.0 LA ARMERÍA DEL ARCHIVO — las armas reales de la fuente, en server
        // (rodillo v326: 12 → 21 armas — el catálogo creció y la paleta lo canta)
        key: "pg:armeria", label: "LA ARMERÍA DEL ARCHIVO — las 21 armas reales que explican los conflictos: ficha, foto, despiece e impacto", short: "armeria armas ak47 shahed javelin himars dron despiece tanque rifle impacto patriot stinger",
        icon: <Crosshair className="w-4 h-4" />, sectionKey: "global",
        sectionLabel: "PÁGINA GLOBAL · la armería de la casa", icon_color: "text-amber",
        kind: "page", href: "/armeria",
      },
      {
        // v284.0 EL TABLERO DE LOS CONFLICTOS — las 33 regiones de la fuente, en server
        key: "pg:conflictos", label: "EL TABLERO DE LOS CONFLICTOS — las 33 regiones en seguimiento: nivel, intensidad, dossier y puerta a sus cables", short: "conflictos regiones tablero nivel intensidad ucrania gaza sahel taiwan seguimiento",
        icon: <Activity className="w-4 h-4" />, sectionKey: "global",
        sectionLabel: "PÁGINA GLOBAL · el tablero de la casa", icon_color: "text-amber",
        kind: "page", href: "/conflictos",
      },
      {
        // v293.0 EL ARCHIVO MUNDIAL — la fuente archive-data (v12, REAL), en server
        key: "pg:archivo-mundial", label: "EL ARCHIVO MUNDIAL — 44 curiosidades verídicas, 8 eras, los contadores de las grandes guerras y 8 expedientes de cartel", short: "archivo mundial curiosidades eras guerras contadores carteles crimen global historia veridica",
        icon: <ScrollText className="w-4 h-4" />, sectionKey: "global",
        sectionLabel: "PÁGINA GLOBAL · el archivo de la casa", icon_color: "text-amber",
        kind: "page", href: "/archivo-mundial",
      },
      {
        // v294.0 EL ATLAS DEL PLANETA — la fuente atlas-data (v121, REAL), en server
        key: "pg:atlas", label: "EL ATLAS DEL PLANETA — 84 naciones con capital, población, superficie, moneda, gobierno y líder real; 78 personas del poder con su sede real y 24 rutas del poder", short: "atlas planeta paises naciones capitales poblacion superficie moneda gobierno lider presidente personas poder rutas ejes geografia",
        icon: <Globe className="w-4 h-4" />, sectionKey: "global",
        sectionLabel: "PÁGINA GLOBAL · el atlas de la casa", icon_color: "text-cyan-hud",
        kind: "page", href: "/atlas",
      },
      {
        // v295.0 LA VERDAD CRUDA — la fuente dark-data (v24, documentada), en server
        key: "pg:verdad-cruda", label: "LA VERDAD CRUDA — 12 abusos de guerra verificados con su fuente citada (ONU, CPJ, RSF, ACLED), el memorial de 10 periodistas caídos, 14 incidentes documentados y la anatomía de la guerra de drones", short: "verdad cruda abusos guerras documentados memorial periodistas caidos kramatorsk bucha mariupol fuentes onu cpj rsf drones shahed fpv bayraktar lancet coste",
        icon: <Eye className="w-4 h-4" />, sectionKey: "global",
        sectionLabel: "PÁGINA GLOBAL · la verdad cruda de la casa", icon_color: "text-amber",
        kind: "page", href: "/verdad-cruda",
      },
      {
        // v296.0 LAS DIVISAS DEL PLANETA — la fuente world-data (v20, REAL), en server
        key: "pg:divisas", label: "DIVISAS — las 247 monedas oficiales del planeta con su moneda real (ISO 4217), símbolo y tasa por dólar; 154 monedas únicas y el euro que sirve a 37 países", short: "divisas monedas planeta tasa cambio dolar euro yen libra iso 4217 simbolo casa de cambio moneda oficial paises archivo divisas",
        icon: <Landmark className="w-4 h-4" />, sectionKey: "global",
        sectionLabel: "PÁGINA GLOBAL · la casa de moneda", icon_color: "text-cyan-hud",
        kind: "page", href: "/divisas",
      },
      {
        key: "pg:poder", label: "PODER — el ranking militar real del planeta con datos del Banco Mundial: 167 países con su gasto militar en dólares, su personal de fuerzas armadas y su esfuerzo (% del PIB), captura del 5 de noviembre de 2026", short: "poder militar ranking gasto ejercito personal fuerzas armadas banco mundial dolar pib esfuerzo division acorazada soldados tanques presupuesto defensa guerra",
        icon: <Crosshair className="w-4 h-4" />, sectionKey: "global",
        sectionLabel: "PÁGINA GLOBAL · el poder y la fuerza", icon_color: "text-red-300",
        kind: "page", href: "/poder",
      },
      {
        // v298.0 LA FOTOTECA DEL PLANETA — la capa REAL del aparato (v98), en server
        key: "pg:galeria", label: "GALERÍA — las 50 fotografías reales del planeta servidas localmente: lugares, archivo, poder, armas y civilizaciones, cada una con su nota editorial y su fuente declarada", short: "galeria fototeca fotos imagenes reales lugares archivo poder armas civilizaciones chernobil suez pentagono moais rapa nui petra angkor fotografia archivo fotografico",
        icon: <Camera className="w-4 h-4" />, sectionKey: "global",
        sectionLabel: "PÁGINA GLOBAL · la fototeca", icon_color: "text-cyan-hud",
        kind: "page", href: "/galeria",
      },
      {
        // v301.0 LA BIBLIOTECA OSCURA — la biblioteca de la v63 (oscura-data, REAL),
        // en server
        key: "pg:oscura", label: "BIBLIOTECA OSCURA — 43 secretos con veredicto REAL/MITO/PARCIAL y su documento desclasificado original: 14 teorías, 11 armas-idea, 10 civilizaciones que desaparecieron y 8 documentos (CIA, National Archives, NSA, FBI Vault)", short: "biblioteca oscura alejandria teorias veredicto mito real parcial documentos desclasificados cia nsa fbi mk-ultra tartessos gateway haarp venona arco compuesto fuego griego sumeria etruscos",
        icon: <EyeOff className="w-4 h-4" />, sectionKey: "global",
        sectionLabel: "PÁGINA GLOBAL · la biblioteca oscura", icon_color: "text-red-hud",
        kind: "page", href: "/oscura",
      },
      {
        // v285.0 LOS ROSTROS DEL PODER — las 34 fichas reales del censo de poder, en server
        key: "pg:rostros", label: "LOS ROSTROS DEL PODER — las 34 fichas reales del poder: tronos, dinero, tribunal y nuevos, con cargo, sede, ruta y frase", short: "rostros poder tronos presidentes banqueros tribunal silicio ia fichas galeria mandato",
        icon: <Users className="w-4 h-4" />, sectionKey: "global",
        sectionLabel: "PÁGINA GLOBAL · la galería de los rostros", icon_color: "text-amber",
        kind: "page", href: "/rostros"
      },
      {
        // v217.0 LA EMISORA — la guerra en voz alta + muro de audios
        key: "pg:audios", label: "EMISORA DE GUERRA — el parte hablado y manda tu audio a Vanguard", short: "audios voz micro grabar radio emisora comandante parte hablar escuchar",
        icon: <Mic className="w-4 h-4" />, sectionKey: "global",
        sectionLabel: "PÁGINA GLOBAL · la emisora de la casa", icon_color: "text-amber",
        kind: "page", href: "/audios",
      },
      {
        // v218.0 EL NÚCLEO — el censo de módulos y la búsqueda global
        key: "pg:nucleo", label: "EL NÚCLEO — el censo de módulos, entidades y la búsqueda global de la casa", short: "nucleo mapa modulos arquitectura entidades busqueda global sistema censo",
        icon: <Network className="w-4 h-4" />, sectionKey: "global",
        sectionLabel: "PÁGINA GLOBAL · el mapa que conecta todo", icon_color: "text-amber",
        kind: "page", href: "/nucleo",
      },
      {
        // v214.0 LA PUERTA — el modo y la cuenta entran al índice total
        key: "pg:modo", label: "TU MODO — elige qué hacer en Vanguard (voz, cuenta y puerta)", short: "modo cuenta registro ritual puerta elegir qué hacer voz",
        icon: <Globe className="w-4 h-4" />, sectionKey: "global",
        sectionLabel: "PÁGINA GLOBAL · tu puerta de entrada", icon_color: "text-amber",
        kind: "page", href: "/modo",
      },
      {
        // v215.0 EL MUNDO — el planeta 3D en vivo entra al índice total
        key: "pg:mundo", label: "EL MUNDO 3D — el planeta en vivo: guerras, gobiernos y gargantas", short: "mundo 3d globo planeta guerras en vivo mapa tierra",
        icon: <Globe className="w-4 h-4" />, sectionKey: "global",
        sectionLabel: "PÁGINA GLOBAL · el planeta girando en vivo", icon_color: "text-amber",
        kind: "page", href: "/mundo",
      },
      {
        // v215.0 MODO ESPÍA — el radar de gobiernos entra al índice total
        key: "pg:espia", label: "MODO ESPÍA — radar de gobiernos, escuchas oficiales y tensión", short: "espia gobierno radar escuchas osint inteligencia oficiales",
        icon: <Eye className="w-4 h-4" />, sectionKey: "global",
        sectionLabel: "PÁGINA GLOBAL · lo que los gobiernos publican", icon_color: "text-red-hud",
        kind: "page", href: "/espia",
      },
      {
        // v215.0 MODO TRADUCTOR — los 8 idiomas de Vanguard al índice total
        key: "pg:traductor", label: "MODO TRADUCTOR — las noticias del mundo en tu idioma", short: "traductor idiomas traducir ingles chino ruso frances portugues",
        icon: <Languages className="w-4 h-4" />, sectionKey: "global",
        sectionLabel: "PÁGINA GLOBAL · 8 idiomas, cero barreras", icon_color: "text-amber",
        kind: "page", href: "/traductor",
      },
      {
        // v358.0 WORLD PULSE — el centro de inteligencia mundial entra al índice total
        key: "pg:pulsomundial", label: "WORLD PULSE — centro de inteligencia mundial: indicadores, cronología y el índice WPI", short: "world pulse centro inteligencia mundial indicadores banco mundial estadisticas economia sociedad ambiente indice wpi cronologia tendencias",
        icon: <Activity className="w-4 h-4" />, sectionKey: "global",
        sectionLabel: "PÁGINA GLOBAL · el pulso del planeta con la fuente a la vista", icon_color: "text-amber",
        kind: "page", href: "/pulso-mundial",
      },
      {
        // v402.3 LAS DIEZ LLAVES — el taller de fuentes externas entra al índice
        key: "pg:llaves", label: "LAS DIEZ LLAVES — las fuentes abiertas que VANGUARD consulta en vivo", short: "herramientas fuentes api llaves datos abiertos sismos nasa gdacs banco mundial acnur wikimedia clima aire divisas bitcoin",
        icon: <Activity className="w-4 h-4" />, sectionKey: "global",
        sectionLabel: "PÁGINA GLOBAL · el mundo medido por otros, servido por esta casa", icon_color: "text-amber",
        kind: "page", href: "/herramientas",
      },
      {
        // v402.4 EL CRUCE — la distancia de lo de hoy a esta casa
        key: "pg:cruce", label: "EL CRUCE — a qué distancia de casa pasó lo de hoy", short: "cruce distancia km sismos terremotos alertas gdacs cercania efemerides",
        icon: <Activity className="w-4 h-4" />, sectionKey: "global",
        sectionLabel: "PÁGINA GLOBAL · lo de hoy medido en kilómetros desde casa", icon_color: "text-amber",
        kind: "page", href: "/cruce",
      },
    ];
    const exps: Item[] = EXPEDIENTES.map((e) => ({
      key: `exp:${e.id}`,
      label: e.titulo,
      short: `${e.agencia} ${e.cat} ${e.rareza}`,
      icon: <FolderOpen className="w-4 h-4" />,
      sectionKey: "expedientes",
      sectionLabel: `ARCHIVO SECRETO · ${e.agencia} · ${e.year} · ${e.rareza}`,
      icon_color: "text-amber",
      kind: "exp" as const,
    }));
    // v60.0 CONOCIMIENTO PROHIBIDO — las 43 entradas de ALEJANDRÍA OSCURA
    // (teorías, armas, civilizaciones y la sala de documentos) son buscables:
    // buscan por título + fuente y saltan a la pestaña oscura.
    const oscs: Item[] = [
      ...TEORIAS.map((x) => ({ id: x.id, label: x.titulo, meta: x.fuente })),
      ...ARMAS.map((x) => ({ id: x.id, label: x.titulo, meta: x.fuente })),
      ...CIVILIZACIONES.map((x) => ({ id: x.id, label: x.titulo, meta: x.fuente })),
      ...DOCS.map((x) => ({ id: x.id, label: x.titulo, meta: x.fuente })),
    ].map((x) => ({
      key: `osc:${x.id}`,
      label: x.label,
      short: x.meta,
      icon: <BookOpen className="w-4 h-4" />,
      sectionKey: "oscura",
      sectionLabel: `ALEJANDRÍA OSCURA · ${x.meta}`,
      icon_color: "text-red-hud",
      kind: "osc" as const,
    }));
    return [...pages, ...all, ...exps, ...oscs];
  }, [all]);

  // montaje del portal (solo cliente)
  useEffect(() => {
    const t = setTimeout(() => setPortalReady(true), 0);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!open) return;
    // patrón verificado: setState síncrono en effect → setTimeout(0)
    const tt = setTimeout(() => {
      try {
        const arr = JSON.parse(localStorage.getItem(LS_RECENT) || "[]");
        setRecent(Array.isArray(arr) ? arr.slice(0, 6) : []);
      } catch { setRecent([]); }
      // v179: si el agente de voz trajo consulta, entra pre-cargada (una sola vez)
      setQ(consultaPendiente.current);
      consultaPendiente.current = "";
      setIdx(0);
    }, 0);
    // enfocar tras el mount del overlay
    const t = setTimeout(() => inputRef.current?.focus(), 30);
    return () => { clearTimeout(tt); clearTimeout(t); };
  }, [open]);

  const results: Item[] = useMemo(() => {
    const query = norm(q.trim());
    if (!query) {
      const recItems = recent
        .map((k) => totalIndex.find((a) => a.key === k))
        .filter((x): x is Item => Boolean(x));
      return recItems.length > 0 ? recItems : totalIndex.slice(0, 12);
    }
    // v208.0 LA LUPA: los cables REALES de la BD van primero — el archivo
    // tenía 500+ piezas indexadas por sitemap y la paleta no veía ni una.
    const conLupa: Item[] = noticias.map((n) => ({
      key: `nt:${n.id}`,
      label: n.t,
      short: n.s,
      icon: <Newspaper className="w-4 h-4" />,
      sectionKey: "lupa",
      sectionLabel: `${n.f}${n.fecha ? ` · ${fechaCorta(n.fecha)}` : ""}${n.conflicto ? ` · ${n.conflicto.toUpperCase()}` : ""}`,
      icon_color: "text-cyan-hud",
      kind: "noticia" as const,
      href: `/noticia/${n.id}`,
    }));
    const locales = totalIndex
      .filter((a) =>
        norm(`${a.label} ${a.short} ${a.sectionLabel} ${a.key}`).includes(query)
      )
      .slice(0, 20);
    return [...conLupa, ...locales];
  }, [q, totalIndex, recent, noticias]);

  // reset del cursor al filtrar (patrón setTimeout(0) para lint)
  useEffect(() => {
    const t = setTimeout(() => setIdx(0), 0);
    return () => clearTimeout(t);
  }, [q]);

  // teclado dentro de la paleta
  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") { e.preventDefault(); onClose(); }
    else if (e.key === "ArrowDown") { e.preventDefault(); setIdx((i) => Math.min(i + 1, results.length - 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setIdx((i) => Math.max(i - 1, 0)); }
    else if (e.key === "Enter" && results[idx]) { e.preventDefault(); pick(results[idx]); }
  };

  // v103.0 VOY A TENER SUERTE (copiado exacto del botón de Google, honesto):
  // un destino determinista del día del índice total — el mismo para todo el
  // planeta, cambia a medianoche UTC. Nada random por click: es el sitio del día.
  const suerte = useMemo(() => {
    const tabs = totalIndex.filter((it) => it.kind === "tab");
    if (tabs.length === 0) return null;
    const hoy = new Date().toISOString().slice(0, 10);
    let h = 2166136261;
    for (let i = 0; i < hoy.length; i++) { h ^= hoy.charCodeAt(i); h = Math.imul(h, 16777619); }
    return { destino: tabs[Math.abs(h) % tabs.length], fecha: hoy };
  }, [totalIndex]);

  useEffect(() => {
    if (!open) return;
    const el = listRef.current?.querySelector(`[data-i="${idx}"]`);
    el?.scrollIntoView({ block: "nearest" });
  }, [idx, open]);

  const pick = (item: Item) => {
    // v208.0: páginas globales y cables navegan con ROUTER (el bundle ya
    // está en el navegador — window.location recargaba TODO el SPA, contra
    // la ley «la navegación jamás recarga» de atajos-vanguard).
    if ((item.kind === "page" || item.kind === "noticia") && item.href) {
      router.push(item.href);
      onClose();
      return;
    }
    try {
      const arr = JSON.parse(localStorage.getItem(LS_RECENT) || "[]");
      const target = item.kind === "exp" ? "expedientes" : item.kind === "osc" ? "oscura" : item.key;
      const next = [target, ...arr.filter((k: string) => k !== target)].slice(0, 8);
      localStorage.setItem(LS_RECENT, JSON.stringify(next));
    } catch { /* sin storage */ }
    onChange(item.kind === "exp" ? "expedientes" : item.kind === "osc" ? "oscura" : item.key);
    onClose();
  };

  if (!open || !portalReady) return null;

  return createPortal(
    <div
      className="fixed inset-0 flex items-start justify-center bg-black/80 backdrop-blur-sm px-3 pt-[8vh]"
      style={{ zIndex: 150 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Buscador de secciones"
    >
      <div
        className="w-full max-w-xl rounded-xl border border-amber-hud bg-zinc-950 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* input */}
        <div className="flex items-center gap-2 border-b border-amber-hud/40 px-4 py-3">
          <Search className="w-4 h-4 text-amber shrink-0" aria-hidden />
          <input
            ref={inputRef}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onKeyDown={onKeyDown}
            placeholder="Busca TODO… noticias, secciones, expedientes, páginas"
            className="flex-1 bg-transparent outline-none text-sm font-mono placeholder:text-zinc-600"
            aria-label="Buscar en todo Vanguard"
          />
          <button onClick={onClose} aria-label="Cerrar buscador" className="text-zinc-500 hover:text-zinc-200">
            <X className="w-4 h-4" aria-hidden />
          </button>
        </div>

        {/* resultados */}
        <div ref={listRef} className="max-h-[55vh] overflow-y-auto p-1.5">
          {q.trim() === "" && results.length > 0 && recent.length > 0 && (
            <p className="flex items-center gap-1.5 px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-widest text-zinc-500">
              <Clock className="w-3 h-3" aria-hidden /> Recientes
            </p>
          )}
          {q.trim() === "" && recent.length === 0 && (
            <p className="px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-widest text-zinc-500">
              {totalIndex.length} destinos — secciones, expedientes y páginas
            </p>
          )}
          {/* v211.0 EL VÉRTIGO — la fórmula Google: TENDENCIAS en el estado
              vacío. Nadie abre un buscador a ciegas: Google te muestra lo
              que el mundo busca. Aquí: los teatros vivos y las agujas
              calientes de la Casa, un toque y la Lupa sale a cazar. */}
          {q.trim() === "" && (
            <div className="px-2.5 py-2">
              <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-500 flex items-center gap-1.5">
                <Newspaper className="w-3 h-3 text-amber" aria-hidden /> Tendencias — la casa busca contigo
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {["Ucrania", "Gaza", "Ormuz", "Taiwán", "Sahel", "Mar Rojo", "dron", "OTAN"].map((t) => (
                  <button
                    key={t}
                    onClick={() => setQ(t)}
                    className="px-2.5 py-1 rounded-sm border border-zinc-800 bg-zinc-900/60 text-zinc-300 text-[11px] hover:border-amber-500/60 hover:text-amber-300 transition-colors"
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
          )}
          {results.map((a, i) => {
            const nuevoGrupo = i === 0 || results[i - 1].kind !== a.kind;
            return (
              <div key={a.key}>
                {q.trim() !== "" && nuevoGrupo && (
                  <p className="px-2.5 pt-2 pb-1 font-mono text-[9px] uppercase tracking-[0.2em] text-amber/70">
                    — {GRUPO_LABEL[a.kind]}
                  </p>
                )}
            <button
              data-i={i}
              onClick={() => pick(a)}
              onMouseEnter={() => setIdx(i)}
              className={cn(
                "w-full flex items-center gap-2.5 px-2.5 py-2 rounded-md text-left transition-colors",
                i === idx ? "bg-amber-hud/30 border border-amber-hud/60" : "border border-transparent hover:bg-secondary/40"
              )}
            >
              {/* v108: la sala se VE antes de entrar — mini-portada real en CSS */}
              {a.kind === "tab" ? (
                <VitrinaSala tab={a.key as TabKey} modo="mini" className="h-10 w-14 shrink-0 hidden sm:flex" />
              ) : (
                <span className="shrink-0 text-amber">{a.icon}</span>
              )}
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[13px] font-bold text-zinc-100">
                  <Resaltar texto={tabLabel(lang, a.key, a.label)} q={q} />
                </span>
                <span className="block truncate font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                  {a.sectionLabel}
                </span>
              </span>
              {i === idx && <CornerDownLeft className="w-3.5 h-3.5 shrink-0 text-amber" aria-hidden />}
            </button>
              </div>
            );
          })}
          {results.length === 0 && lupaEstado !== "buscando" && (
            <p className="px-3 py-6 text-center text-sm text-zinc-500">
              Nada con «{q}» en el índice ni en el archivo de noticias. Prueba con otra palabra.
            </p>
          )}
          {/* v208.0 LA LUPA — estado honesto de la búsqueda del archivo */}
          {q.trim().length >= 2 && lupaEstado === "buscando" && (
            <p className="px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest text-cyan-hud/80">
              ◎ La Lupa busca en el archivo de noticias…
            </p>
          )}
          {q.trim().length >= 2 && lupaEstado === "sin-red" && noticias.length === 0 && (
            <p className="px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest text-zinc-600">
              ◎ La Lupa no pudo llegar al archivo ahora — solo resultados locales
            </p>
          )}

          {/* v103.0: los dos botones de la portada de Google, en la paleta */}
          {q.trim() === "" && suerte && (
            <div className="flex items-center justify-center gap-2 px-3 pb-2 pt-1">
              <button
                onClick={() => pick(suerte.destino)}
                className="px-3 py-1.5 rounded-md border border-zinc-700 bg-zinc-900 text-[11px] font-mono uppercase tracking-widest text-zinc-300 hover:border-amber-hud hover:text-amber transition-colors flex items-center gap-1.5"
              >
                <Dices className="w-3.5 h-3.5" aria-hidden /> Voy a tener suerte
              </button>
              <span className="font-mono text-[9px] uppercase tracking-widest text-zinc-600 max-w-40 truncate">
                hoy: {suerte.destino.short} · cambia a 00:00 UTC
              </span>
            </div>
          )}
        </div>

        <div className="flex items-center gap-3 border-t border-zinc-800 px-4 py-2 font-mono text-[10px] text-zinc-600">
          <span>↑↓ navegar</span>
          <span>⏎ abrir</span>
          <span>esc cerrar</span>
          <span className="ml-auto">
            {q.trim().length >= 2
              ? `la lupa ${noticias.length > 0 ? `· ${noticias.length} cables` : "· archivo sin agujas"}`
              : `${results.length} / ${totalIndex.length} en el índice`}
          </span>
        </div>
      </div>
    </div>,
    contenedor ?? document.body
  );
}
