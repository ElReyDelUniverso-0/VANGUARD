"use client";

// VANGUARD v17 — MULTIJUGADOR TERMINADO + MOTOR DE CARGA RAPIDA.
// v17 RENDIMIENTO: los paneles ahora se cargan con code-splitting perezoso
// (next/dynamic ssr:false). El bundle inicial solo contiene la portada + nav;
// cada módulo pesado (3D, bolsa, wiki...) baja su propio chunk al visitarlo.
// v17 ESTABILIDAD: PanelErrorBoundary aísla fallos por panel — un módulo caído
// ya NO tumba la app; tarjeta de recuperación con REINTENTAR por módulo.

import { useState, useEffect, useCallback, useMemo, useRef } from "react";
import dynamic from "next/dynamic";
import { HudHeader } from "@/components/vanguard/hud-header";
import { sectionOfTab, accentOfSection, ALL_TABS, SECTIONS, type TabKey } from "@/components/vanguard/tab-nav";
// v106.0 PESTAÑAS DE CROMO: la franja del navegador interno reemplaza a la
// barra de secciones — pestañas que se abren, se eligen y se cierran.
import { ChromeTabs, MAX_PESTANAS } from "@/components/vanguard/chrome-tabs";
// v170.0 EL RIEL DE SECCIÓN: los hermanos de tu sección siempre a un toque
// + recientes de La Cama + prefetch de módulos al hover (apertura instantánea)
import { RielSeccion } from "@/components/vanguard/riel-seccion";
import { toast } from "sonner";
import { APP_VERSION_LABEL } from "@/lib/version";
// v140.0 MUNDO WEBGL: el MOD de videojuego — el usuario vive dentro de un
// mundo Three.js y la navegación es VUELO DE CÁMARA entre 5 zonas.
// v110.0 MATRIZ 2100 — motor 3D global (ajustes → CSS vars + paralaje)
const Motor3D = dynamic(() => import("@/components/vanguard/motor-3d").then((m) => m.Motor3D), { ssr: false });
import { PanelErrorBoundary } from "@/components/vanguard/panel-error-boundary";
import { StatsTicker } from "@/components/vanguard/stats-ticker";
// v193.0 LA CASA LIGERA — modales y overlays en diferido: viajan en SU
// propio chunk y bajan solo cuando se abren; el arranque pesa menos KB.
const SettingsModal = dynamic(() => import("@/components/vanguard/settings-modal").then((m) => m.SettingsModal), { ssr: false });
const ActivityLogModal = dynamic(() => import("@/components/vanguard/activity-log-modal").then((m) => m.ActivityLogModal), { ssr: false });
import { motion, AnimatePresence, type Variants } from "framer-motion";
// v14: reestructuración — portada INICIO con noticias primero + menú llamativo
import { HomePanel } from "@/components/vanguard/home-panel";
// v194.0 LA CASA PESO PLUMA: los motores de ambiente montan TARDÍO
import { MontajeTardio } from "@/components/vanguard/montaje-tardio";
const MegaMenu = dynamic(() => import("@/components/vanguard/mega-menu").then((m) => m.MegaMenu), { ssr: false });
// v121.0 LA CAMA MÁS CÓMODA: ATLAS MUNDIAL (el modo que faltaba: cada país y
// cada persona importante con su ubicación) + LA CAMA (la habitación de
// personalización total) + TRANSICIÓN MAESTRA (5 estilos de viaje) + el
// MOTOR DE LA CAMA (CSS vars) + FRANJA ILUSTRADA (ilustraciones funcionales)
const AtlasPanel = dynamic(() => import("@/components/vanguard/panels/atlas-panel").then((m) => m.AtlasPanel), { ssr: false, loading: PanelSkeleton });
const CamaPanel = dynamic(() => import("@/components/vanguard/panels/cama-panel").then((m) => m.CamaPanel), { ssr: false, loading: PanelSkeleton });
// v126.0 LA CASA · ATELIER: las cinco leyes del lujo — materia, escasez
// numerada, serie grabada, MODO GALERÍA (espacio negativo) e historia
const AtelierPanel = dynamic(() => import("@/components/vanguard/panels/atelier-panel").then((m) => m.AtelierPanel), { ssr: false, loading: PanelSkeleton });
// v127.0 LA COMUNIDAD — los 18 ojos de la Comunidad de Inteligencia de EE. UU.
const ComunidadPanel = dynamic(() => import("@/components/vanguard/panels/comunidad-panel").then((m) => m.ComunidadPanel), { ssr: false, loading: PanelSkeleton });
// v128.0 LA RED MUNDIAL — los 18 servicios del resto del planeta (sala hermana de LA COMUNIDAD)
const RedMundialPanel = dynamic(() => import("@/components/vanguard/panels/red-mundial-panel").then((m) => m.RedMundialPanel), { ssr: false, loading: PanelSkeleton });
// v129.0 LA SALA DE GUERRA — el mega simulador del mando supremo
const SalaGuerraPanel = dynamic(() => import("@/components/vanguard/panels/sala-guerra-panel").then((m) => m.SalaGuerraPanel), { ssr: false, loading: PanelSkeleton });
// #1 VANGUARD 3D — Motor Táctico Global 2D/3D (Mundo, Frentes, Uniformes, Escuadrones, Armas)
const TeatroTotalPanel = dynamic(() => import("@/components/vanguard/panels/teatro-total-panel").then((m) => m.TeatroTotalPanel), { ssr: false, loading: PanelSkeleton });
// #2 LO NUEVO 10X — Panel de novedades con links directos + 10 funciones nuevas en vivo
const NovedadesPanel = dynamic(() => import("@/components/vanguard/panels/novedades-panel").then((m) => m.NovedadesPanel), { ssr: false, loading: PanelSkeleton });
// #3 THE DAILY UNIVERSE — Vanguard Credits, 8 Colecciones 3D, Marketplace Ético y Base Personal
const UniversoDiarioPanel = dynamic(() => import("@/components/vanguard/panels/universo-diario-panel").then((m) => m.UniversoDiarioPanel), { ssr: false, loading: PanelSkeleton });
// v130.0 LOS ROSTROS DEL PODER — el dossier de las personas que mueven el mundo
const RostrosPanel = dynamic(() => import("@/components/vanguard/panels/rostros-panel").then((m) => m.RostrosPanel), { ssr: false, loading: PanelSkeleton });
// v131.0 EL GOBIERNO LIBRE — la credencial exclusiva y los agentes autónomos
const GobiernoLibrePanel = dynamic(() => import("@/components/vanguard/panels/gobierno-libre-panel").then((m) => m.GobiernoLibrePanel), { ssr: false, loading: PanelSkeleton });
const TransicionMaestra = dynamic(() => import("@/components/vanguard/transicion-maestra").then((m) => m.TransicionMaestra), { ssr: false });
// v189.0: el cine automático murió — v208.0 EL ESTRENO lo revive OPT-IN
// (botón ◉ ESTRENO; jamás auto-arranca) — dinámico ssr:false, peso diferido
import { MotorCama } from "@/components/vanguard/motor-cama";
// v126.0 LA CASA · ATELIER — motor del lujo: acabado, MODO GALERÍA y serie grabada
import { MotorLuxe } from "@/components/vanguard/motor-luxe";
import { CaraPortada } from "@/components/vanguard/cara-portada";
import { FranjaIlustrada } from "@/components/vanguard/ilustraciones-vivas";
import { useCama } from "@/lib/cama-store";
// v96.0 GOOGLE VIVO: barra estructura Google + transición de cine + motor CineVivo
import { GoogleBar } from "@/components/vanguard/google-bar";
const CineVivo = dynamic(() => import("@/components/vanguard/cine-vivo").then((m) => m.CineVivo), { ssr: false });
// v120.0 GRAN SALTO 3D: la ciudad viva REINA en la portada — cielo real
// (día/noche según tu reloj), región rotativa a mano y VANGUARD en letras 3D
import { NavZonas } from "@/components/vanguard/nav-zonas";
// v173.0 LA CASA EN VIVO: el mercado real (Binance + Yahoo, keyless) es el héroe
const MercadoVivo = dynamic(() => import("@/components/vanguard/mercado-vivo"), { ssr: false });
// v47.0 BUSCADOR DE SECCIONES: paleta para saltar a cualquiera de las 81 secciones
const SectionSearch = dynamic(() => import("@/components/vanguard/section-search").then((m) => m.SectionSearch), { ssr: false });
// v201.0 LA VOZ VIVA — la tarjeta del PERMISO DE HABLAR: la casa pide voz
// con una notificación honesta y el toque del Dueño abre la boca del aparato.
const PermisoVoz = dynamic(() => import("@/components/vanguard/permiso-voz").then((m) => m.PermisoVoz), { ssr: false });
// v299.0 LA VOZ DE VANGUARD — el permiso de HABLARLE: la tarjeta del oído
const PermisoMic = dynamic(() => import("@/components/vanguard/permiso-mic").then((m) => m.PermisoMic), { ssr: false });
// v214.0 LA PUERTA — el ritual de entrada en 3 pasos: permiso de voz →
// cuenta → modo («¿qué quieres hacer en Vanguard?»). Una vez por aparato.
const CentinelaImpacto = dynamic(() => import("@/components/vanguard/centinela-impacto").then((m) => m.CentinelaImpacto), { ssr: false });
const AccountModal = dynamic(() => import("@/components/vanguard/account-modal").then((m) => m.AccountModal), { ssr: false });
import { useGameStore } from "@/lib/game-store";
import { useT, useLangStore, type Lang } from "@/lib/i18n";
import { initSound, sfx } from "@/lib/sound";
// v193.0 LA CASA LIGERA — banners de crecimiento y SEO en diferido: viven
// bajo el doblez de la portada; nadie los necesita en los primeros 5 segundos.
const GrowthShare = dynamic(() => import("@/components/vanguard/growth-share").then((m) => m.GrowthShare), { ssr: false });
const GoalBanner = dynamic(() => import("@/components/vanguard/goal-banner").then((m) => m.GoalBanner), { ssr: false });
const ShareGoalBanner = dynamic(() => import("@/components/vanguard/share-goal").then((m) => m.ShareGoalBanner), { ssr: false });
const ReferralLanding = dynamic(() => import("@/components/vanguard/referral-landing").then((m) => m.ReferralLanding), { ssr: false });
const PromoKit = dynamic(() => import("@/components/vanguard/promo-kit").then((m) => m.PromoKit), { ssr: false });
const Mission100 = dynamic(() => import("@/components/vanguard/mission-100").then((m) => m.Mission100), { ssr: false });
const SeoFaq = dynamic(() => import("@/components/vanguard/seo-faq").then((m) => m.SeoFaq), { ssr: false });
// v26 RADIO VANGUARD: música de conflicto global (widget flotante, solo cliente)
import { ensurePlayerCounted } from "@/lib/realtime";
import { startPresenceHeartbeat, LiveTitle } from "@/components/vanguard/presence-ping";
// v476.12 · su piel inmersiva viaja con esta página, no con toda la casa.
import "@/app/piel-salas.css";
// v476.13 · hojas de ruta: solo lo que esta página pinta.
import "@/app/animaciones-generadas-rutas.css";
import "@/app/animaciones-rutas.css";
import "@/app/pantallas-rutas.css";
// v67.0 EL HANGAR — capa global de crisis/PROTOCOLO ROJO + easter eggs + contador de guerra + rival
const ProtocoloRojo = dynamic(() => import("@/components/vanguard/protocolo-rojo").then((m) => m.ProtocoloRojo), { ssr: false });
const EasterEggs = dynamic(() => import("@/components/vanguard/easter-eggs").then((m) => m.EasterEggs), { ssr: false });
const CostoGuerra = dynamic(() => import("@/components/vanguard/costo-guerra").then((m) => m.CostoGuerra), { ssr: false });
const RivalStrip = dynamic(() => import("@/components/vanguard/rival-strip").then((m) => m.RivalStrip), { ssr: false });
// v67.0 EL HANGAR — el hub 3D del agente
const HangarPanel = dynamic(() => import("@/components/vanguard/hangar-3d").then((m) => m.HangarPanel), { ssr: false, loading: PanelSkeleton });
const MusicPlayer = dynamic(() => import("@/components/vanguard/music-player").then((m) => m.MusicPlayer), { ssr: false });
const ConnectionWatchdog = dynamic(() => import("@/components/vanguard/connection-watchdog").then((m) => m.ConnectionWatchdog), { ssr: false });
// v32 CIELO DE ACERO: badge global del estado del socket multijugador
const RealtimeStatus = dynamic(() => import("@/components/realtime-status").then((m) => m.RealtimeStatus), { ssr: false });
const BandejaMovil = dynamic(() => import("@/components/vanguard/bandeja-movil").then((m) => m.BandejaMovil), { ssr: false });
// v84.0 FORTUNA DE GUERRA: lluvia de monedas del GOLPE DE FORTUNA (global)
const FortunaLluvia = dynamic(() => import("@/components/vanguard/fortuna-lluvia").then((m) => m.FortunaLluvia), { ssr: false });
// v40 GEOPOLÍTICA EN VIVO: el tablón del planeta con datos reales (Banco Mundial/USGS/Wikipedia)
const GeopoliticaPanel = dynamic(() => import("@/components/vanguard/panels/geopolitica-panel").then((m) => m.GeopoliticaPanel), { ssr: false, loading: PanelSkeleton });
// v41 PLANETA VIVO: globo con capas NASA EONET + auroras NOAA + sismos + EEI en directo
const PlanetaPanel = dynamic(() => import("@/components/vanguard/panels/planeta-panel").then((m) => m.PlanetaPanel), { ssr: false, loading: PanelSkeleton });
// v33 ESCUELA DE GUERRA — manual del comandante

// ══════════════════════════════════════════════════════════
// v185.0 EL SOCORRISTA — SEÑAL TEMPRANA DE VIDA (fuera de React).
// __vgvivo solo dispara cuando el árbol GIGANTE termina de hidratarse
// (useEffect): en un aparato lento eso llega muy tarde, y si el bundle
// jamás baja, la casa prerenderizada queda eterna llena de «Cargando
// módulo...» — LA SEGUNDA PANTALLA que el Dueño vio (2026-10-27). Esta
// línea corre en cuanto el bundle de la Casa LLEGA Y PARSEA: el
// socorrista (script inline de layout.tsx) distingue «el bundle no
// llega» de «el bundle llegó y la casa está hidratando» y solo
// re-anima el primer caso — recargar una hidratación en marcha sería
// tirar el progreso de la descarga.
// ══════════════════════════════════════════════════════════
if (typeof window !== "undefined") {
  (window as unknown as { __vgcasa?: boolean }).__vgcasa = true;
}

// ============ MOTOR DE CARGA PEREZOSA v17 ============
// v170.0 ESQUELETO HERMOSO: el «Cargando módulo...» de puntos planos era
// la cara aburrida de la casa — ahora el skeleton respira con el acento
// de la sección (shimmer transform/opacity, reduced-motion lo apaga).
function PanelSkeleton() {
  return (
    <div className="hud-panel p-10 flex flex-col items-center justify-center gap-4 text-[11px] font-mono text-muted-foreground uppercase tracking-widest vg170-skel" aria-busy="true">
      <div className="flex items-center gap-2">
        <span className="vg170-skel-dot" />
        <span className="vg170-skel-dot" style={{ animationDelay: "0.18s" }} />
        <span className="vg170-skel-dot" style={{ animationDelay: "0.36s" }} />
      </div>
      <div className="flex flex-col items-center gap-2 w-full max-w-md">
        <span className="vg170-skel-line" style={{ width: "72%" }} />
        <span className="vg170-skel-line" style={{ width: "54%" }} />
        <span className="vg170-skel-line" style={{ width: "38%" }} />
      </div>
      Cargando módulo...
    </div>
  );
}

// ══════════════════════════════════════════════════════════
// v171.0 MAPA DE ZONAS DEL MUNDO (sin importar three) — las 4 salas que
// viven en una ZONA del universo 3D. Antes duplicado en dos sitios (ir-a
// y VER EN 3D): una sola verdad para el toast honesto.
// ══════════════════════════════════════════════════════════
const ZONAS_WGL: Record<string, number> = { inicio: 1, crisis: 2, arcade: 3, perfil: 4 };

// ══════════════════════════════════════════════════════════
// v170.0 PREFETCH DE MÓDULOS — EL ASCENSOR PRIVADO.
// El riel de sección y la franja despachan vg:prefetch-tab al pasar el
// ratón: el chunk del módulo se baja ANTES del click. Abrir una sala
// pasa de «cargando...» a instantáneo. webpack deduplica estos imports
// con los dynamic() de arriba (mismo módulo = mismo chunk).
// Mapa curado: las salas de mayor tráfico de cada sección.
// ══════════════════════════════════════════════════════════
const PREFETCH_MODULOS: Partial<Record<TabKey, () => Promise<unknown>>> = {
  // #1 VANGUARD 3D
  teatro3d: () => import("@/components/vanguard/panels/teatro-total-panel"),
  // #2 LO NUEVO 10X
  novedades: () => import("@/components/vanguard/panels/novedades-panel"),
  // #3 THE DAILY UNIVERSE
  universo: () => import("@/components/vanguard/panels/universo-diario-panel"),
  // INICIO
  redaccion: () => import("@/components/vanguard/panels/redaccion-panel"),
  fichas: () => import("@/components/vanguard/panels/fichas-panel"),
  noticias: () => import("@/components/vanguard/panels/news-panel"),
  cambios: () => import("@/components/vanguard/panels/cambios-panel"),
  verdades: () => import("@/components/vanguard/panels/infinita-panel"),
  verifica: () => import("@/components/vanguard/panels/verifica-panel"),
  // COMANDO
  briefing: () => import("@/components/vanguard/panels/daily-briefing-panel"),
  misiones: () => import("@/components/vanguard/panels/missions-panel"),
  quiz: () => import("@/components/vanguard/panels/quiz-panel"),
  // CRISIS / OBSERVATORIO
  crisis: () => import("@/components/vanguard/panels/crisis-panel"),
  mapa: () => import("@/components/vanguard/panels/map-panel"),
  geopolitica: () => import("@/components/vanguard/panels/geopolitica-panel"),
  planeta: () => import("@/components/vanguard/panels/planeta-panel"),
  radar: () => import("@/components/vanguard/panels/radar-panel"),
  observatorio: () => import("@/components/vanguard/panels/observatorio-panel"),
  osint: () => import("@/components/vanguard/panels/osint-panel"),
  // MERCADO
  bolsa: () => import("@/components/vanguard/panels/bolsa-panel"),
  mercados: () => import("@/components/vanguard/panels/mercados-panel"),
  hacienda: () => import("@/components/vanguard/panels/hacienda-panel"),
  divisas: () => import("@/components/vanguard/panels/divisas-panel"),
  bookmaker: () => import("@/components/vanguard/panels/bookmaker-panel"),
  apuestas: () => import("@/components/vanguard/panels/war-betting-panel"),
  predicciones: () => import("@/components/vanguard/panels/predictions-panel"),
  espionaje: () => import("@/components/vanguard/panels/espionaje-panel"),
  // JUEGO
  mundo: () => import("@/components/vanguard/panels/world-conquest-panel"),
  multijugador: () => import("@/components/vanguard/panels/multiplayer-panel"),
  frente: () => import("@/components/vanguard/panels/frente-panel"),
  detective: () => import("@/components/vanguard/panels/detective-panel"),
  arcade: () => import("@/components/vanguard/panels/arcade-panel"),
  edad: () => import("@/components/vanguard/panels/age-of-nations-panel"),
  mipais: () => import("@/components/vanguard/panels/mi-pais-panel"),
  // INTELIGENCIA
  salaguerra: () => import("@/components/vanguard/panels/sala-guerra-panel"),
  googles: () => import("@/components/vanguard/panels/googles-panel"),
  tierra: () => import("@/components/vanguard/panels/tierra-panel"),
  espejo: () => import("@/components/vanguard/panels/espejo-panel"),
  maquina: () => import("@/components/vanguard/panels/maquina-panel"),
  grafo: () => import("@/components/vanguard/panels/grafo-panel"),
  // ARCHIVO
  atlas: () => import("@/components/vanguard/panels/atlas-panel"),
  enciclopedia: () => import("@/components/vanguard/panels/encyclopedia-panel"),
  historia: () => import("@/components/vanguard/panels/historical-wars-panel"),
  // EMISORA
  pantalla: () => import("@/components/vanguard/panels/pantalla-panel"),
  foryou: () => import("@/components/vanguard/panels/foryou-panel"),
  envivo: () => import("@/components/vanguard/panels/en-vivo-panel"),
  videos: () => import("@/components/vanguard/panels/videos-panel"),
  directos: () => import("@/components/vanguard/panels/directos-panel"),
  // SOCIAL / SISTEMA
  perfil: () => import("@/components/vanguard/panels/perfil-panel"),
  foros: () => import("@/components/vanguard/panels/forum-panel"),
  empleos: () => import("@/components/vanguard/panels/empleos-panel"),
  logros: () => import("@/components/vanguard/panels/achievements-panel"),
  ranking: () => import("@/components/vanguard/panels/ranking-panel"),
  tienda: () => import("@/components/vanguard/panels/shop-panel"),
  // CREADORES
  obras: () => import("@/components/vanguard/panels/muro-obras-panel"),
  studios: () => import("@/components/vanguard/panels/studios-panel"),
  agenteia: () => import("@/components/vanguard/panels/agente-ia-panel"),
  // HERRAMIENTAS
  tools: () => import("@/components/vanguard/panels/tools-panel"),
};
// NOTA Next 16: las opciones de dynamic() deben ir inline en cada llamada
// (no se puede compartir un objeto literal entre llamadas).

// VANGUARD TOOLS
const ToolsPanel = dynamic(() => import("@/components/vanguard/panels/tools-panel").then((m) => m.ToolsPanel), { ssr: false, loading: PanelSkeleton });

// PORTADA / INICIO
const NewsPanel = dynamic(() => import("@/components/vanguard/panels/news-panel").then((m) => m.NewsPanel), { ssr: false, loading: PanelSkeleton });
// v172.0 LA AGENCIA CENTRAL — el centro mundial de noticias por impacto
const CentroPanel = dynamic(() => import("@/components/vanguard/panels/centro-panel").then((m) => m.CentroPanel), { ssr: false, loading: PanelSkeleton });
// v176.0 LAS FICHAS DE GUERRA — la colección coleccionable de conflictos
const FichasPanel = dynamic(() => import("@/components/vanguard/panels/fichas-panel").then((m) => m.FichasPanel), { ssr: false, loading: PanelSkeleton });
// v105.0 LA REDACCIÓN — el lugar optimizado para leer el mundo
const RedaccionPanel = dynamic(() => import("@/components/vanguard/panels/redaccion-panel").then((m) => m.RedaccionPanel), { ssr: false, loading: PanelSkeleton });
// v106.0 PESTAÑAS DE CROMO: la NUEVA PESTAÑA (elegir destino con ómnibox) + la
// MURALLA DE VIGILANCIA (el corazón nuevo del OBSERVATORIO)
const NuevaPanel = dynamic(() => import("@/components/vanguard/panels/nueva-panel").then((m) => m.NuevaPanel), { ssr: false, loading: PanelSkeleton });
const ObservatorioPanel = dynamic(() => import("@/components/vanguard/panels/observatorio-panel").then((m) => m.ObservatorioPanel), { ssr: false, loading: PanelSkeleton });
// v113.0 LETRAS VIVAS: la página de los imposibles (forja de letras 3D, órbita, lluvia)
const ExperimentalPanel = dynamic(() => import("@/components/vanguard/panels/experimental-panel").then((m) => m.ExperimentalPanel), { ssr: false, loading: PanelSkeleton });
// v115.0 SINGULARIDAD: la sala del ARQUITECTO + su motor perpetuo global
const ArquitectoPanel = dynamic(() => import("@/components/vanguard/panels/arquitecto-panel").then((m) => m.ArquitectoPanel), { ssr: false, loading: PanelSkeleton });
const MotorArquitecto = dynamic(() => import("@/components/vanguard/panels/arquitecto-panel").then((m) => m.MotorArquitecto), { ssr: false });
// v105.0 EL NAVEGADOR — brújula "¿qué quiero hacer hoy?" (global)
const Navegador = dynamic(() => import("@/components/vanguard/navegador").then((m) => m.Navegador), { ssr: false });
const DailyBriefingPanel = dynamic(() => import("@/components/vanguard/panels/daily-briefing-panel").then((m) => m.DailyBriefingPanel), { ssr: false, loading: PanelSkeleton });
const MapPanel = dynamic(() => import("@/components/vanguard/panels/map-panel").then((m) => m.MapPanel), { ssr: false, loading: PanelSkeleton });
// v81.0 MAPAS DE GUERRA — sala de operaciones táctica
const OpsPanel = dynamic(() => import("@/components/vanguard/panels/ops-panel").then((m) => m.OpsPanel), { ssr: false, loading: PanelSkeleton });
const MissionsPanel = dynamic(() => import("@/components/vanguard/panels/missions-panel").then((m) => m.MissionsPanel), { ssr: false, loading: PanelSkeleton });

// JUEGO
const WorldConquestPanel = dynamic(() => import("@/components/vanguard/panels/world-conquest-panel").then((m) => m.WorldConquestPanel), { ssr: false, loading: PanelSkeleton });
const MultiplayerPanel = dynamic(() => import("@/components/vanguard/panels/multiplayer-panel").then((m) => m.MultiplayerPanel), { ssr: false, loading: PanelSkeleton });
const DetectivePanel = dynamic(() => import("@/components/vanguard/panels/detective-panel").then((m) => m.DetectivePanel), { ssr: false, loading: PanelSkeleton });
const DroneStrikePanel = dynamic(() => import("@/components/vanguard/drone-strike-3d").then((m) => m.DroneStrikePanel), { ssr: false, loading: PanelSkeleton });
const MiniGamePanel = dynamic(() => import("@/components/vanguard/panels/minigame-panel").then((m) => m.MiniGamePanel), { ssr: false, loading: PanelSkeleton });
const CombatSimulatorPanel = dynamic(() => import("@/components/vanguard/panels/combat-simulator-panel").then((m) => m.CombatSimulatorPanel), { ssr: false, loading: PanelSkeleton });
const CountryControlPanel = dynamic(() => import("@/components/vanguard/panels/country-control-panel").then((m) => m.CountryControlPanel), { ssr: false, loading: PanelSkeleton });
const AgeOfNationsPanel = dynamic(() => import("@/components/vanguard/panels/age-of-nations-panel").then((m) => m.AgeOfNationsPanel), { ssr: false, loading: PanelSkeleton });
const ArcadePanel = dynamic(() => import("@/components/vanguard/panels/arcade-panel").then((m) => m.ArcadePanel), { ssr: false, loading: PanelSkeleton });
// v102.0 LA CIUDADELA — TALLER DE JUEGOS (crear/publicar/jugar) + FORTALEZA
const TallerJuegosPanel = dynamic(() => import("@/components/vanguard/panels/taller-juegos-panel").then((m) => m.TallerJuegosPanel), { ssr: false, loading: PanelSkeleton });
const FortalezaPanel = dynamic(() => import("@/components/vanguard/panels/fortaleza-panel").then((m) => m.FortalezaPanel), { ssr: false, loading: PanelSkeleton });

// v19 MUNDO EXPANDIDO: frentes tácticos, estudio de video, divisas mundiales, perfil
const FrentePanel = dynamic(() => import("@/components/vanguard/panels/frente-panel").then((m) => m.FrentePanel), { ssr: false, loading: PanelSkeleton });
const EstudioPanel = dynamic(() => import("@/components/vanguard/panels/estudio-panel").then((m) => m.EstudioPanel), { ssr: false, loading: PanelSkeleton });
// v22 DIRECTOS EN VIVO: streaming con donaciones
const DirectosPanel = dynamic(() => import("@/components/vanguard/panels/directos-panel").then((m) => m.DirectosPanel), { ssr: false, loading: PanelSkeleton });
// v23 EN VIVO MUNDIAL (streaming real) + COMUNIDAD DE CONTRIBUIDORES
const EnVivoPanel = dynamic(() => import("@/components/vanguard/panels/en-vivo-panel").then((m) => m.EnVivoPanel), { ssr: false, loading: PanelSkeleton });
const ContribuidoresPanel = dynamic(() => import("@/components/vanguard/panels/contribuidores-panel").then((m) => m.ContribuidoresPanel), { ssr: false, loading: PanelSkeleton });
// v25 MEMES GEOPOLÍTICOS — estudio de memes con galería comunitaria
const MemeStudioPanel = dynamic(() => import("@/components/vanguard/panels/meme-studio-panel").then((m) => m.MemeStudioPanel), { ssr: false, loading: PanelSkeleton });
// v26 COMUNIDAD CREADORA — todo lo sube la gente
const CreadorPanel = dynamic(() => import("@/components/vanguard/panels/creador-panel").then((m) => m.CreadorPanel), { ssr: false, loading: PanelSkeleton });
const ArmeriaPanel = dynamic(() => import("@/components/vanguard/panels/armeria-panel").then((m) => m.ArmeriaPanel), { ssr: false, loading: PanelSkeleton });
const GMapsPanel = dynamic(() => import("@/components/vanguard/panels/gmaps-panel").then((m) => m.GMapsPanel), { ssr: false, loading: PanelSkeleton });
const StudiosPanel = dynamic(() => import("@/components/vanguard/panels/studios-panel").then((m) => m.StudiosPanel), { ssr: false, loading: PanelSkeleton });
const GobiernoPanel = dynamic(() => import("@/components/vanguard/panels/gobierno-panel").then((m) => m.GobiernoPanel), { ssr: false, loading: PanelSkeleton });
const BolsaPanel = dynamic(() => import("@/components/vanguard/panels/bolsa-panel").then((m) => m.BolsaPanel), { ssr: false, loading: PanelSkeleton });
// v28 PARA TI — feed vertical estilo TikTok con el contenido de la comunidad
const ForYouPanel = dynamic(() => import("@/components/vanguard/panels/foryou-panel").then((m) => m.ForYouPanel), { ssr: false, loading: PanelSkeleton });
// v191.0 EL PULSO TEATRAL — animaciones de Vanguard en cierto tiempo (jamás bloquean, jamás parecen carga)
// v97.0 PANTALLA TOTAL: la plataforma de video de Vanguard (feed vertical + sala de proyección)
const PantallaPanel = dynamic(() => import("@/components/vanguard/panels/pantalla-panel").then((m) => m.PantallaPanel), { ssr: false, loading: PanelSkeleton });
// v24 VERDAD CRUDA — el lado oscuro de los conflictos
// v359.0 VANGUARD ID — LA FIRMA VIVA: el carnet del agente (KNOWLEDGE LEVEL,
// privacidad, bloqueos, huella) con metodología pública y cero datos inventados
const IdentidadPanel = dynamic(() => import("@/components/vanguard/panels/identidad-panel").then((m) => m.IdentidadPanel), { ssr: false, loading: PanelSkeleton });
const AbusosPanel = dynamic(() => import("@/components/vanguard/panels/abusos-panel").then((m) => m.AbusosPanel), { ssr: false, loading: PanelSkeleton });
const IncidentesPanel = dynamic(() => import("@/components/vanguard/panels/incidentes-panel").then((m) => m.IncidentesPanel), { ssr: false, loading: PanelSkeleton });
const MemorialPanel = dynamic(() => import("@/components/vanguard/panels/memorial-panel").then((m) => m.MemorialPanel), { ssr: false, loading: PanelSkeleton });
const SalaRojaPanel = dynamic(() => import("@/components/vanguard/panels/sala-roja-panel").then((m) => m.SalaRojaPanel), { ssr: false, loading: PanelSkeleton });
const DronGuerraPanel = dynamic(() => import("@/components/vanguard/panels/dronguerra-panel").then((m) => m.DronGuerraPanel), { ssr: false, loading: PanelSkeleton });
const ReclutamientoPanel = dynamic(() => import("@/components/vanguard/panels/reclutamiento-panel").then((m) => m.ReclutamientoPanel), { ssr: false, loading: PanelSkeleton });
const EmbajadoresPanel = dynamic(() => import("@/components/vanguard/panels/embajadores-panel").then((m) => m.EmbajadoresPanel), { ssr: false, loading: PanelSkeleton });
const TelegramPanel = dynamic(() => import("@/components/vanguard/panels/telegram-panel").then((m) => m.TelegramPanel), { ssr: false, loading: PanelSkeleton });
const DivisasPanel = dynamic(() => import("@/components/vanguard/panels/divisas-panel").then((m) => m.DivisasPanel), { ssr: false, loading: PanelSkeleton });
const PerfilPanel = dynamic(() => import("@/components/vanguard/panels/perfil-panel").then((m) => m.PerfilPanel), { ssr: false, loading: PanelSkeleton });

// MERCADO
const MarketsPanel = dynamic(() => import("@/components/vanguard/panels/markets-panel").then((m) => m.MarketsPanel), { ssr: false, loading: PanelSkeleton });
// v82.0 TODO EL MUNDO — Banco Central de Vanguard
const HaciendaPanel = dynamic(() => import("@/components/vanguard/panels/hacienda-panel").then((m) => m.HaciendaPanel), { ssr: false, loading: PanelSkeleton });
const BookmakerPanel = dynamic(() => import("@/components/vanguard/panels/bookmaker-panel").then((m) => m.BookmakerPanel), { ssr: false, loading: PanelSkeleton });
const WarBettingPanel = dynamic(() => import("@/components/vanguard/panels/war-betting-panel").then((m) => m.WarBettingPanel), { ssr: false, loading: PanelSkeleton });
const PredictionsPanel = dynamic(() => import("@/components/vanguard/panels/predictions-panel").then((m) => m.PredictionsPanel), { ssr: false, loading: PanelSkeleton });
const HooksPanel = dynamic(() => import("@/components/vanguard/panels/hooks-panel").then((m) => m.HooksPanel), { ssr: false, loading: PanelSkeleton });
const ShopPanel = dynamic(() => import("@/components/vanguard/panels/shop-panel").then((m) => m.ShopPanel), { ssr: false, loading: PanelSkeleton });

// COMANDO / INTELIGENCIA
const OsintPanel = dynamic(() => import("@/components/vanguard/panels/osint-panel").then((m) => m.OsintPanel), { ssr: false, loading: PanelSkeleton });
const WarsimPanel = dynamic(() => import("@/components/vanguard/panels/warsim-panel").then((m) => m.WarsimPanel), { ssr: false, loading: PanelSkeleton });
// v100.0 LABORATORIO DEL DESTINO: WHAT IF? LAB — simulación contrafactual conectada al Espejo
const LaboratorioPanel = dynamic(() => import("@/components/vanguard/panels/laboratorio-panel").then((m) => m.LaboratorioPanel), { ssr: false, loading: PanelSkeleton });
// v101.0 EL REGRESO — los tres pilares de retención
const CambiosPanel = dynamic(() => import("@/components/vanguard/panels/cambios-panel").then((m) => m.CambiosPanel), { ssr: false, loading: PanelSkeleton });
const AnalistaPanel = dynamic(() => import("@/components/vanguard/panels/analista-panel").then((m) => m.AnalistaPanel), { ssr: false, loading: PanelSkeleton });
const EscenariosPanel = dynamic(() => import("@/components/vanguard/panels/escenarios-panel").then((m) => m.EscenariosPanel), { ssr: false, loading: PanelSkeleton });
const EspionagePanel = dynamic(() => import("@/components/vanguard/panels/espionaje-panel").then((m) => m.EspionagePanel), { ssr: false, loading: PanelSkeleton });
const CrisisPanel = dynamic(() => import("@/components/vanguard/panels/crisis-panel").then((m) => m.CrisisPanel), { ssr: false, loading: PanelSkeleton });
const RadarPanel = dynamic(() => import("@/components/vanguard/panels/radar-panel").then((m) => m.RadarPanel), { ssr: false, loading: PanelSkeleton });
// v30 VISTA DIOS: observación omnisciente del sistema (guerra + salas + planeta)
const OjoDiosPanel = dynamic(() => import("@/components/vanguard/panels/ojo-dios-panel").then((m) => m.OjoDiosPanel), { ssr: false, loading: PanelSkeleton });
// v72.0 INFINITA VERDADES + MI PAÍS
const InfinitaPanel = dynamic(() => import("@/components/vanguard/panels/infinita-panel").then((m) => m.InfinitaPanel), { ssr: false, loading: PanelSkeleton });
const MiPaisPanel = dynamic(() => import("@/components/vanguard/panels/mi-pais-panel").then((m) => m.MiPaisPanel), { ssr: false, loading: PanelSkeleton });
const ExpedientesPanel = dynamic(() => import("@/components/vanguard/panels/expedientes-panel").then((m) => m.ExpedientesPanel), { ssr: false, loading: PanelSkeleton });
// v59 ALEJANDRÍA OSCURA: biblioteca geopolítica del miedo
const OscuraPanel = dynamic(() => import("@/components/vanguard/panels/oscura-panel").then((m) => m.OscuraPanel), { ssr: false, loading: PanelSkeleton });
// v364.0 LA GRAN BIBLIOTECA: tres salas bajo un techo — CONSTITUCIONES
// (cartas magnas reales), GEOPOLÍTICA (tratados/doctrinas/conceptos) y la
// SALA SECRETA montada TAL CUAL (biblioteca-panel intacto, pin v336)
const BibliotecaPanel = dynamic(() => import("@/components/vanguard/panels/biblioteca-gran-panel").then((m) => m.GranBibliotecaPanel), { ssr: false, loading: PanelSkeleton });
const TribunalPanel = dynamic(() => import("@/components/vanguard/panels/tribunal-panel").then((m) => m.TribunalPanel), { ssr: false, loading: PanelSkeleton });
const AlianzasPanel = dynamic(() => import("@/components/vanguard/panels/alianzas-panel").then((m) => m.AlianzasPanel), { ssr: false, loading: PanelSkeleton });
const AgentePanel = dynamic(() => import("@/components/vanguard/panels/agente-panel").then((m) => m.AgentePanel), { ssr: false, loading: PanelSkeleton });
const CamerasPanel = dynamic(() => import("@/components/vanguard/panels/cameras-panel").then((m) => m.CamerasPanel), { ssr: false, loading: PanelSkeleton });
// v51.0 PULSO MUNDIAL — intel REAL en vivo: ISS + OpenSky + Spaceflight News (sin API key)
const PulsoPanel = dynamic(() => import("@/components/vanguard/panels/pulso-panel").then((m) => m.PulsoPanel), { ssr: false, loading: PanelSkeleton });

// ARCHIVO MUNDIAL
const EncyclopediaPanel = dynamic(() => import("@/components/vanguard/panels/encyclopedia-panel").then((m) => m.EncyclopediaPanel), { ssr: false, loading: PanelSkeleton });
const CuriosidadesPanel = dynamic(() => import("@/components/vanguard/panels/curiosidades-panel").then((m) => m.CuriosidadesPanel), { ssr: false, loading: PanelSkeleton });
const ErasPanel = dynamic(() => import("@/components/vanguard/panels/eras-panel").then((m) => m.ErasPanel), { ssr: false, loading: PanelSkeleton });
const Conquistas3DPanel = dynamic(() => import("@/components/vanguard/panels/conquistas-3d-panel").then((m) => m.Conquistas3DPanel), { ssr: false, loading: PanelSkeleton });
const CountersPanel = dynamic(() => import("@/components/vanguard/panels/counters-panel").then((m) => m.CountersPanel), { ssr: false, loading: PanelSkeleton });
const CartelesPanel = dynamic(() => import("@/components/vanguard/panels/carteles-panel").then((m) => m.CartelesPanel), { ssr: false, loading: PanelSkeleton });
const HistoricalWarsPanel = dynamic(() => import("@/components/vanguard/panels/historical-wars-panel").then((m) => m.HistoricalWarsPanel), { ssr: false, loading: PanelSkeleton });
const FamousDeathsPanel = dynamic(() => import("@/components/vanguard/panels/famous-deaths-panel").then((m) => m.FamousDeathsPanel), { ssr: false, loading: PanelSkeleton });
const QuizPanel = dynamic(() => import("@/components/vanguard/panels/quiz-panel").then((m) => m.QuizPanel), { ssr: false, loading: PanelSkeleton });

// SOCIAL / SISTEMA
const GalleryPanel = dynamic(() => import("@/components/vanguard/panels/gallery-panel").then((m) => m.GalleryPanel), { ssr: false, loading: PanelSkeleton });
const BriefingsPanel = dynamic(() => import("@/components/vanguard/panels/briefings-panel").then((m) => m.BriefingsPanel), { ssr: false, loading: PanelSkeleton });
const FusionPanel = dynamic(() => import("@/components/vanguard/panels/fusion-panel").then((m) => m.FusionPanel), { ssr: false, loading: PanelSkeleton });
const RewardsPanel = dynamic(() => import("@/components/vanguard/panels/rewards-panel").then((m) => m.RewardsPanel), { ssr: false, loading: PanelSkeleton });
const AchievementsPanel = dynamic(() => import("@/components/vanguard/panels/achievements-panel").then((m) => m.AchievementsPanel), { ssr: false, loading: PanelSkeleton });
const ActivityLogPanel = dynamic(() => import("@/components/vanguard/panels/activity-log-panel").then((m) => m.ActivityLogPanel), { ssr: false, loading: PanelSkeleton });
const TournamentsPanel = dynamic(() => import("@/components/vanguard/panels/tournaments-panel").then((m) => m.TournamentsPanel), { ssr: false, loading: PanelSkeleton });
const DailyChallengesPanel = dynamic(() => import("@/components/vanguard/panels/daily-challenges-panel").then((m) => m.DailyChallengesPanel), { ssr: false, loading: PanelSkeleton });
const ProgressChartsPanel = dynamic(() => import("@/components/vanguard/panels/progress-charts-panel").then((m) => m.ProgressChartsPanel), { ssr: false, loading: PanelSkeleton });
const FriendsPanel = dynamic(() => import("@/components/vanguard/panels/friends-panel").then((m) => m.FriendsPanel), { ssr: false, loading: PanelSkeleton });
const NotificationsPanel = dynamic(() => import("@/components/vanguard/panels/notifications-panel").then((m) => m.NotificationsPanel), { ssr: false, loading: PanelSkeleton });
const StreakCalendarPanel = dynamic(() => import("@/components/vanguard/panels/streak-calendar-panel").then((m) => m.StreakCalendarPanel), { ssr: false, loading: PanelSkeleton });
const HelpPanel = dynamic(() => import("@/components/vanguard/panels/help-panel").then((m) => m.HelpPanel), { ssr: false, loading: PanelSkeleton });
const RankingPanel = dynamic(() => import("@/components/vanguard/panels/ranking-panel").then((m) => m.RankingPanel), { ssr: false, loading: PanelSkeleton });
const ForumPanel = dynamic(() => import("@/components/vanguard/panels/forum-panel").then((m) => m.ForumPanel), { ssr: false, loading: PanelSkeleton });
const ConsejoIaPanel = dynamic(() => import("@/components/vanguard/panels/consejo-ia-panel").then((m) => m.ConsejoIaPanel), { ssr: false, loading: PanelSkeleton });
const SalasPanel = dynamic(() => import("@/components/vanguard/panels/salas-panel").then((m) => m.SalasPanel), { ssr: false, loading: PanelSkeleton });
const PollsPanel = dynamic(() => import("@/components/vanguard/panels/polls-panel").then((m) => m.PollsPanel), { ssr: false, loading: PanelSkeleton });
// v195 TU LADO: la pregunta de la casa y las redes oficiales
const LadosPanel = dynamic(() => import("@/components/vanguard/panels/lados-panel").then((m) => m.LadosPanel), { ssr: false, loading: PanelSkeleton });
const RedesPanel = dynamic(() => import("@/components/vanguard/panels/redes-panel").then((m) => m.RedesPanel), { ssr: false, loading: PanelSkeleton });
// v85.0 EL MUNDO DENTRO
const EmpleosPanel = dynamic(() => import("@/components/vanguard/panels/empleos-panel").then((m) => m.EmpleosPanel), { ssr: false, loading: PanelSkeleton });
const ModoArPanel = dynamic(() => import("@/components/vanguard/panels/modo-ar-panel").then((m) => m.ModoArPanel), { ssr: false, loading: PanelSkeleton });
const CreadorMapasPanel = dynamic(() => import("@/components/vanguard/panels/creador-mapas-panel").then((m) => m.CreadorMapasPanel), { ssr: false, loading: PanelSkeleton });
// v86.0 CENTINELA GLOBAL — la plataforma definitiva de información de guerra
const VerificaPanel = dynamic(() => import("@/components/vanguard/panels/verifica-panel").then((m) => m.VerificaPanel), { ssr: false, loading: PanelSkeleton });
const CentinelaPanel = dynamic(() => import("@/components/vanguard/panels/centinela-panel").then((m) => m.CentinelaPanel), { ssr: false, loading: PanelSkeleton });
const EspectroPanel = dynamic(() => import("@/components/vanguard/panels/espectro-panel").then((m) => m.EspectroPanel), { ssr: false, loading: PanelSkeleton });
// v89.0 OPERACIÓN ESPEJO — los 6 espejos de los grandes portales de conflicto
const PulsosPanel = dynamic(() => import("@/components/vanguard/panels/pulsos-panel").then((m) => m.PulsosPanel), { ssr: false, loading: PanelSkeleton });
const EvaluacionPanel = dynamic(() => import("@/components/vanguard/panels/evaluacion-panel").then((m) => m.EvaluacionPanel), { ssr: false, loading: PanelSkeleton });
const PerdidasPanel = dynamic(() => import("@/components/vanguard/panels/perdidas-panel").then((m) => m.PerdidasPanel), { ssr: false, loading: PanelSkeleton });
const FrentesPanel = dynamic(() => import("@/components/vanguard/panels/frentes-panel").then((m) => m.FrentesPanel), { ssr: false, loading: PanelSkeleton });
const SimuladorPanel = dynamic(() => import("@/components/vanguard/panels/simulador-panel").then((m) => m.SimuladorPanel), { ssr: false, loading: PanelSkeleton });
const CanalesPanel = dynamic(() => import("@/components/vanguard/panels/canales-panel").then((m) => m.CanalesPanel), { ssr: false, loading: PanelSkeleton });
// v90.0 ESPEJOS SIN FIN — la segunda hornada de espejos
const MundialPanel = dynamic(() => import("@/components/vanguard/panels/mundial-panel").then((m) => m.MundialPanel), { ssr: false, loading: PanelSkeleton });
const WikiguerraPanel = dynamic(() => import("@/components/vanguard/panels/wikiguerra-panel").then((m) => m.WikiguerraPanel), { ssr: false, loading: PanelSkeleton });
const CielosPanel = dynamic(() => import("@/components/vanguard/panels/cielos-panel").then((m) => m.CielosPanel), { ssr: false, loading: PanelSkeleton });
const CiberPanel = dynamic(() => import("@/components/vanguard/panels/ciber-panel").then((m) => m.CiberPanel), { ssr: false, loading: PanelSkeleton });
const SismoPanel = dynamic(() => import("@/components/vanguard/panels/sismo-panel").then((m) => m.SismoPanel), { ssr: false, loading: PanelSkeleton });
const MercadosPanel = dynamic(() => import("@/components/vanguard/panels/mercados-panel").then((m) => m.MercadosPanel), { ssr: false, loading: PanelSkeleton });
// v91.0 AUGE Y CAÍDA — el RTS territorial del espejo infinito
const ImperioPanel = dynamic(() => import("@/components/vanguard/panels/imperio-panel").then((m) => m.ImperioPanel), { ssr: false, loading: PanelSkeleton });
// v92.0 OJO DEL MUNDO — la tercera hornada del espejo: 7 portales nuevos
const PronosticosPanel = dynamic(() => import("@/components/vanguard/panels/pronosticos-panel").then((m) => m.PronosticosPanel), { ssr: false, loading: PanelSkeleton });
const EnClavePanel = dynamic(() => import("@/components/vanguard/panels/enclaves-panel").then((m) => m.EnClavePanel), { ssr: false, loading: PanelSkeleton });
const ExtranjeraPanel = dynamic(() => import("@/components/vanguard/panels/extranjera-panel").then((m) => m.ExtranjeraPanel), { ssr: false, loading: PanelSkeleton });
const GeointPanel = dynamic(() => import("@/components/vanguard/panels/geoint-panel").then((m) => m.GeointPanel), { ssr: false, loading: PanelSkeleton });
const MonitorGlobalPanel = dynamic(() => import("@/components/vanguard/panels/monitorglobal-panel").then((m) => m.MonitorGlobalPanel), { ssr: false, loading: PanelSkeleton });
const CanalBriefPanel = dynamic(() => import("@/components/vanguard/panels/canalbrief-panel").then((m) => m.CanalBriefPanel), { ssr: false, loading: PanelSkeleton });
// v93.0 VANGUARD EARTH: el googles de Vanguard (simulador de satélite espía)
const TierraPanel = dynamic(() => import("@/components/vanguard/panels/tierra-panel").then((m) => m.TierraPanel), { ssr: false, loading: PanelSkeleton });
// v94.0 GOOGLES TOTAL: Vanguard como el Google de los problemas geopolíticos
const GooglesPanel = dynamic(() => import("@/components/vanguard/panels/googles-panel").then((m) => m.GooglesPanel), { ssr: false, loading: PanelSkeleton });
// v98.0 ORO TOTAL: IMÁGENES DE VANGUARD — búsqueda visual de fotos reales
const ImagenesPanel = dynamic(() => import("@/components/vanguard/panels/imagenes-panel").then((m) => m.ImagenesPanel), { ssr: false, loading: PanelSkeleton });
// v99.0 MENTE VIVA: LA MENTE — el cerebro central (pulso autónomo + charla + expedientes)
const MentePanel = dynamic(() => import("@/components/vanguard/panels/mente-panel").then((m) => m.MentePanel), { ssr: false, loading: PanelSkeleton });
// v103.0 MODO AGENTE: la IA superpotente que CREA dentro de Vanguard (juegos, escenarios, informes)
const AgenteIaPanel = dynamic(() => import("@/components/vanguard/panels/agente-ia-panel").then((m) => m.AgenteIaPanel), { ssr: false, loading: PanelSkeleton });

// v104.0 LA VITRINA: el muro unificado de TODAS las obras de la comunidad
const MuroObrasPanel = dynamic(() => import("@/components/vanguard/panels/muro-obras-panel").then((m) => m.MuroObrasPanel), { ssr: false, loading: PanelSkeleton });

// v95.0 EXPEDIENTE TOTAL: grafo mundial, espejo y máquina del tiempo
const GrafoPanel = dynamic(() => import("@/components/vanguard/panels/grafo-panel").then((m) => m.GrafoPanel), { ssr: false, loading: PanelSkeleton });
const EspejoPanel = dynamic(() => import("@/components/vanguard/panels/espejo-panel").then((m) => m.EspejoPanel), { ssr: false, loading: PanelSkeleton });
const MaquinaPanel = dynamic(() => import("@/components/vanguard/panels/maquina-panel").then((m) => m.MaquinaPanel), { ssr: false, loading: PanelSkeleton });
const EstrategiaGlobalPanel = dynamic(() => import("@/components/vanguard/panels/estrategia-panel").then((m) => m.EstrategiaGlobalPanel), { ssr: false, loading: PanelSkeleton });
const VideosPanel = dynamic(() => import("@/components/vanguard/panels/videos-panel").then((m) => m.VideosPanel), { ssr: false, loading: PanelSkeleton });


// SALAVIVA: el cuerpo de la Casa. El MISMO árbol vive en dos hogares:
//  · dentro de la CÁPSULA holográfica del mundo WebGL (portal React a
//    la pantalla CSS3D acoplada a la zona donde aterriza la cámara), o
//  · en el DOM plano cuando no hay universo (fallback honesto v72/v140).
// ══════════════════════════════════════════════════════════════
function Salas({ tab }: { tab: TabKey }) {
  return (
    <PanelErrorBoundary resetKey={tab} moduleName={`panel ${tab}`}>
        {tab === "inicio" && (
          <>
            {/* v173.0 LA CASA EN VIVO: cinta de tickers + velas 1m en vivo + watchlist */}
            <MercadoVivo />
            {/* v67.0 EL HANGAR: el costo del mundo y tu rival, siempre a la vista */}
            <CostoGuerra />
            <RivalStrip />
            <HomePanel />
            {/* v121.0 FRANJA ILUSTRADA: las ilustraciones vivas FUNCIONALES
                viven ENTRE los bloques de la casa — satélite, globo y ciudad
                procedurales + la hora real del visitante */}
            <FranjaIlustrada titulo="EL MUNDO NO SE DETIENE" />
            {/* v46.0→v194.0: meta comunitaria, crecimiento y misión 100 —
                retención que no pelea con la hidratación (montaje tardío) */}
            <MontajeTardio>
              <GoalBanner />
              <ShareGoalBanner />
              <GrowthShare />
              <Mission100 />
            </MontajeTardio>
            {/* v34: kit de reclutamiento (mensajes para copiar + medidor de agentes) y FAQ SEO */}
            <PromoKit />
            <SeoFaq />
          </>
        )}
        {tab === "briefing" && <DailyBriefingPanel />}
        {tab === "mapa" && <MapPanel />}
        {tab === "operaciones" && <OpsPanel />}
        {tab === "misiones" && <MissionsPanel />}
        {tab === "noticias" && <NewsPanel />}
        {/* v172.0 LA AGENCIA CENTRAL — el centro mundial de noticias */}
        {tab === "centro" && <CentroPanel />}
        {/* v176.0 LAS FICHAS DE GUERRA — la colección coleccionable de conflictos */}
        {tab === "fichas" && <FichasPanel />}
        {tab === "redaccion" && <RedaccionPanel />}
        {/* v106.0 PESTAÑAS DE CROMO — la página para ELEGIR destino */}
        {tab === "nueva" && <NuevaPanel />}
        {/* v121.0 MODO ATLAS MUNDIAL — el modo que faltaba: cada país y cada
            persona importante del planeta con su ubicación EN VIVO */}
        {tab === "atlas" && <AtlasPanel />}
        {/* v121.0 LA CAMA — la habitación de personalización total */}
        {tab === "cama" && <CamaPanel />}
        {tab === "atelier" && <AtelierPanel />}
        {tab === "comunidad" && <ComunidadPanel />}
        {tab === "redmundial" && <RedMundialPanel />}
        {/* #1 VANGUARD 3D — Motor Táctico Mundial 2D/3D + Frentes + Uniformes + Escuadrones + Armas */}
        {tab === "teatro3d" && <TeatroTotalPanel />}
        {/* #2 LO NUEVO 10X — Menú de Novedades + Links Directos + 10 Funciones Nuevas */}
        {tab === "novedades" && <NovedadesPanel />}
        {/* #3 THE DAILY UNIVERSE — Credits VC, 8 Colecciones 3D, Marketplace Ético y Base Personal */}
        {tab === "universo" && <UniversoDiarioPanel />}
        {/* v129.0 LA SALA DE GUERRA — el mando supremo: teatros en vivo, teatro 3D y bolsa de guerra */}
        {tab === "salaguerra" && <SalaGuerraPanel />}
        {tab === "rostros" && <RostrosPanel />}
        {tab === "agentes" && <GobiernoLibrePanel />}
        {/* v106.0 MURALLA DE VIGILANCIA — el corazón del OBSERVATORIO */}
        {tab === "observatorio" && <ObservatorioPanel />}
        {tab === "experimental" && <ExperimentalPanel />}
        {/* v115.0 SINGULARIDAD — la sala donde el agente autónomo construye delante de ti */}
        {tab === "arquitecto" && <ArquitectoPanel />}
        {tab === "galeria" && <GalleryPanel />}
        {tab === "briefings" && <BriefingsPanel />}
        {tab === "quiz" && <QuizPanel />}
        {tab === "predicciones" && <PredictionsPanel />}
        {tab === "fusion" && <FusionPanel />}
        {tab === "recompensas" && <RewardsPanel />}
        {tab === "tienda" && <ShopPanel />}
        {tab === "logros" && <AchievementsPanel />}
        {tab === "minijuego" && <MiniGamePanel />}
        {tab === "dron" && <DroneStrikePanel />}
        {tab === "torneos" && <TournamentsPanel />}
        {tab === "retos" && <DailyChallengesPanel />}
        {tab === "estadisticas" && <ProgressChartsPanel />}
        {tab === "amigos" && <FriendsPanel />}
        {tab === "notificaciones" && <NotificationsPanel />}
        {tab === "racha" && <StreakCalendarPanel />}
        {tab === "registro" && <ActivityLogPanel />}
        {tab === "ayuda" && <HelpPanel />}
        {tab === "camaras" && <CamerasPanel />}
        {tab === "pulso" && <PulsoPanel />}
        {/* v67.0 EL HANGAR: base 3D del agente */}
        {tab === "hangar" && <HangarPanel />}
        {tab === "combate" && <CombatSimulatorPanel />}
        {tab === "historia" && <HistoricalWarsPanel />}
        {tab === "muertes" && <FamousDeathsPanel />}
        {tab === "apuestas" && <WarBettingPanel />}
        {tab === "lados" && <LadosPanel />}
        {tab === "conquista" && <CountryControlPanel />}
        {tab === "mundo" && <WorldConquestPanel />}
        {tab === "multijugador" && <MultiplayerPanel />}
        {tab === "frente" && <FrentePanel />}
        {tab === "detective" && <DetectivePanel />}
        {tab === "edad" && <AgeOfNationsPanel />}
        {tab === "arcade" && <ArcadePanel />}
        {/* v102.0 LA CIUDADELA — taller de juegos de la comunidad */}
        {tab === "taller" && <TallerJuegosPanel />}
        {tab === "bookmaker" && <BookmakerPanel />}
        {tab === "enciclopedia" && <EncyclopediaPanel />}
        {tab === "curiosidades" && <CuriosidadesPanel />}
        {tab === "epocas" && <ErasPanel />}
        {tab === "conquistas3d" && <Conquistas3DPanel />}
        {tab === "contadores" && <CountersPanel />}
        {tab === "carteles" && <CartelesPanel />}
        {tab === "bolsa" && <MarketsPanel />}
        {tab === "hacienda" && <HaciendaPanel />}
        {tab === "divisas" && <DivisasPanel />}
        {/* v13 — centro de mando global */}
        {tab === "osint" && <OsintPanel />}
        {tab === "warsim" && <WarsimPanel />}
        {/* v100.0 LABORATORIO DEL DESTINO: ¿y si...? */}
        {tab === "laboratorio" && <LaboratorioPanel />}
        {tab === "cambios" && <CambiosPanel />}
        {tab === "analista" && <AnalistaPanel />}
        {/* v102.0 LA CIUDADELA — fortaleza de acero (seguridad visible) */}
        {tab === "fortaleza" && <FortalezaPanel />}
        {tab === "escenarios" && <EscenariosPanel />}
        {tab === "espionaje" && <EspionagePanel />}
        {tab === "crisis" && <CrisisPanel />}
        {tab === "radar" && <RadarPanel />}
        {tab === "ojodios" && <OjoDiosPanel />}
        {tab === "verdades" && <InfinitaPanel />}
        {tab === "verifica" && <VerificaPanel />}
        {tab === "centinela" && <CentinelaPanel />}
        {tab === "espectro" && <EspectroPanel />}
        {/* v89.0 OPERACIÓN ESPEJO */}
        {tab === "pulsos" && <PulsosPanel />}
        {tab === "evaluacion" && <EvaluacionPanel />}
        {tab === "perdidas" && <PerdidasPanel />}
        {tab === "frentes" && <FrentesPanel />}
        {tab === "simulador" && <SimuladorPanel />}
        {tab === "canales" && <CanalesPanel />}
        {tab === "mundial" && <MundialPanel />}
        {tab === "wikiguerra" && <WikiguerraPanel />}
        {tab === "cielos" && <CielosPanel />}
        {tab === "ciber" && <CiberPanel />}
        {tab === "sismo" && <SismoPanel />}
        {tab === "mercados" && <MercadosPanel />}
        {/* v91.0 AUGE Y CAÍDA: RTS territorial jugable */}
        {tab === "imperio" && <ImperioPanel />}
        {/* v92.0 OJO DEL MUNDO: tercera hornada de espejos */}
        {tab === "pronosticos" && <PronosticosPanel />}
        {tab === "enclaves" && <EnClavePanel />}
        {tab === "extranjera" && <ExtranjeraPanel />}
        {tab === "geoint" && <GeointPanel />}
        {tab === "monitorglobal" && <MonitorGlobalPanel />}
        {tab === "canalbrief" && <CanalBriefPanel />}
        {tab === "estrategia" && <EstrategiaGlobalPanel />}
        {/* v94.0 GOOGLES TOTAL: el Google de los problemas geopolíticos */}
        {tab === "googles" && <GooglesPanel />}
        {/* v98.0 ORO TOTAL: la búsqueda visual de Vanguard */}
        {tab === "imagenes" && <ImagenesPanel />}
        {tab === "mente" && <MentePanel />}
        {/* v95.0 EXPEDIENTE TOTAL: la red, el espejo y la máquina del tiempo */}
        {tab === "grafo" && <GrafoPanel />}
        {tab === "espejo" && <EspejoPanel />}
        {tab === "maquina" && <MaquinaPanel />}
        {/* v93.0 VANGUARD EARTH: el googles de Vanguard */}
        {tab === "tierra" && <TierraPanel />}
        {tab === "mipais" && <MiPaisPanel />}
        {/* v97.0 PANTALLA TOTAL: VANGUARD TV — feed vertical + sala de proyección */}
        {tab === "pantalla" && <PantallaPanel />}
        {/* v57 ARCHIVO SECRETO: expedientes desclasificados coleccionables */}
        {tab === "expedientes" && <ExpedientesPanel />}
        {/* v59 ALEJANDRÍA OSCURA: teorías, armas y civilizaciones */}
        {tab === "oscura" && <OscuraPanel />}
        {tab === "geopolitica" && <GeopoliticaPanel />}
        {tab === "planeta" && <PlanetaPanel />}
        {tab === "biblioteca" && <BibliotecaPanel />}
        {tab === "tribunal" && <TribunalPanel />}
        {tab === "alianzas" && <AlianzasPanel />}
        {tab === "agente" && <AgentePanel />}
        {tab === "agenteia" && <AgenteIaPanel />}
        {tab === "obras" && <MuroObrasPanel />}
        {tab === "gancho" && <HooksPanel />}
        {tab === "ranking" && <RankingPanel />}
        {tab === "foros" && <ForumPanel />}
        {tab === "consejoia" && <ConsejoIaPanel />}
        {/* v85 — EL MUNDO DENTRO: empleos con sueldos, AR y constructor de mapas */}
        {tab === "empleos" && <EmpleosPanel />}
        {tab === "armodo" && <ModoArPanel />}
        {tab === "mapascrea" && <CreadorMapasPanel />}
        {tab === "salas" && <SalasPanel />}
        {tab === "encuestas" && <PollsPanel />}
        {tab === "redes" && <RedesPanel />}
        {tab === "videos" && <VideosPanel />}
        {tab === "estudio" && <EstudioPanel />}
        {tab === "directos" && <DirectosPanel />}
        {tab === "memes" && <MemeStudioPanel />}
        {tab === "envivo" && <EnVivoPanel />}
        {tab === "contribuidores" && <ContribuidoresPanel />}
        {tab === "perfil" && <PerfilPanel />}
        {/* v359 — VANGUARD ID: la firma viva del agente */}
        {tab === "identidad" && <IdentidadPanel />}
        {/* v24 — VERDAD CRUDA: el lado oscuro de los conflictos */}
        {tab === "abusos" && <AbusosPanel />}
        {tab === "incidentes" && <IncidentesPanel />}
        {tab === "memorial" && <MemorialPanel />}
        {tab === "sala18" && <SalaRojaPanel />}
        {tab === "dronguerra" && <DronGuerraPanel />}
        {tab === "recluta" && <ReclutamientoPanel />}
        {tab === "embajadores" && <EmbajadoresPanel />}
        {tab === "telegram" && <TelegramPanel />}
        {/* v26 — COMUNIDAD CREADORA: todo lo sube la gente */}
        {tab === "creador" && <CreadorPanel />}
        {tab === "armeria" && <ArmeriaPanel />}
        {tab === "maps" && <GMapsPanel />}
        {tab === "studios" && <StudiosPanel />}
        {tab === "gobierno" && <GobiernoPanel />}
        {tab === "bolsamonedas" && <BolsaPanel />}
        {/* v28 — PARA TI: feed de la comunidad */}
        {tab === "foryou" && <ForYouPanel />}
        {/* v406.7 — VANGUARD TOOLS: suite operativa de análisis, creación y exploración */}
        {tab === "tools" && <ToolsPanel />}
    </PanelErrorBoundary>
  );
}

// v143: el CUERPO de la Casa — el mismo árbol en la cápsula 3D o en el DOM.
// Los tres planos vivos (diorama → cuna → flotador) viajan con las salas:
// dentro del mundo 3D siguen meciéndose como pantallas reales del espacio.
function SalaViva({ tab, dirMov, oculta, variantesSala, alTocarBorde, alSoltarBorde }: {
  tab: TabKey;
  dirMov: 1 | -1;
  oculta: boolean;
  variantesSala: Variants;
  alTocarBorde: (e: React.TouchEvent) => void;
  alSoltarBorde: (e: React.TouchEvent) => void;
}) {
  return (
    <div
      className={`escenario-v137 flex-1 px-3 py-4 sm:px-4 sm:py-6 max-w-7xl w-full mx-auto pb-20 ${oculta ? "hidden" : ""}`}
      data-swipe118="1"
      onTouchStart={alTocarBorde}
      onTouchEnd={alSoltarBorde}
    >
      {/* v118 CRONOATLAS: transición DIRECCIONAL — adelante entra por la
          derecha, atrás invierte el movimiento; AnimatePresence pasa el
          custom a la pestaña saliente para que el exit también lo sepa. */}
      <AnimatePresence mode="wait" initial={false} custom={dirMov}>
        <motion.div
          key={tab}
          className="panel-stagger"
          custom={dirMov}
          variants={variantesSala}
          initial="entra"
          animate="centro"
          exit="sale"
        >
          {/* v137 SALE DE LA PANTALLA: el DIORAMA — la sala entera es un
              cuerpo rígido que se inclina con tu mano (puntero/giroscopio,
              vars del Motor3D, cero JS por frame). Va AQUÍ y no en los
              paneles porque el backdrop-filter del cristal aplana el 3D
              del elemento que lo lleva (lección de la autopsia Blink):
              el mundo se mueve, el cristal sigue siendo cristal. */}
          <div className="diorama-v137">
          {/* v139 3D BRUTAL: la CUNA — la sala entera se MECE SOLO (vaivén
              constante rotateX/rotateY/translateZ, sin puntero ni giroscopio):
              en móvil y en reposo el mundo ya no está quieto jamás. Cuerpo
              intermedio preserve-3d entre el tilt del diorama y el vuelo del
              flotador — tres planos anidados, cada uno con su animación. */}
          <div className="cuna-v139">
          {/* v138 MUNDO VIVO: el FLOTADOR — la sala entera vuela desde el
              fondo del escenario al entrar y luego RESPIRA acercándose en
              ciclos de 7s: la Casa nunca está quieta.
              Vive dentro del diorama (preserve-3d) para que el translateZ
              proyecte contra la perspectiva del escenario. */}
          <div className="flotador-v138">
            <Salas tab={tab} />
          </div>
          </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export default function Home() {
  // v14: la PRIMERA página es la portada con NOTICIAS EN VIVO
  const [tab, setTab] = useState<TabKey>("inicio");
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [logOpen, setLogOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  // v47.0 BUSCADOR DE SECCIONES (paleta de comandos) — nada queda enterrado
  const [searchOpen, setSearchOpen] = useState(false);
  // v108.0 MODO INMERSIÓN — pantalla completa para VER TODO: el menú de arriba
  // se aparta (mandato: "un modo pantalla completa, que el menú de arriba opaque")
  const [inmersion, setInmersion] = useState(false);
  const inmersionRef = useRef(false);
  const [accountOpen, setAccountOpen] = useState(false);
  // v102.0 LA CIUDADELA — gate del pasaporte: cualquier panel pide cuenta con
  // window.dispatchEvent(new CustomEvent("vanguard:pasaporte", { detail: { motivo } }))
  const [gatePasaporte, setGatePasaporte] = useState<string | null>(null);
  const authRefresh = useGameStore((s) => s.authRefresh);
  const alias = useGameStore((s) => s.alias);
  const { t } = useT();
  const initPlayer = useGameStore((s) => s.initPlayer);
  const checkAchievements = useGameStore((s) => s.checkAchievements);
  const recordTabVisit = useGameStore((s) => s.recordTabVisit);

  // ===== v106.0 PESTAÑAS DE CROMO — el navegador interno de Vanguard =====
  // Pestañas abiertas + activa, con persistencia honesta en localStorage
  // (vuelves donde estabas, como en el navegador de tu máquina).
  const [pestanas, setPestanas] = useState<TabKey[]>(["inicio"]);

  // ===== v118.0 CRONOATLAS — FLUIDEZ DIRECCIONAL =====
  // El panel entra desde el lado que le toca: navegación hacia delante entra
  // por la derecha y sale por la izquierda; volver invierte el movimiento.
  // Como un navegador de verdad: la dirección SE SIENTE.
  const [dirMov, setDirMov] = useState<1 | -1>(1);
  const historialTabsRef = useRef<TabKey[]>(["inicio"]);
  const forceDirRef = useRef<number | null>(null); // swipe/ciclo fuerzan dirección
  const swipeRef = useRef<{ x: number; y: number; t: number } | null>(null);

  // ABRIR pestaña: dedupe (si ya está abierta, solo se activa), tope honesto de
  // MAX_PESTANAS (la más antigua se recoge con aviso), visita registrada para el
  // Explorador — la NUEVA no cuenta: abrir pestañas no paga el mapa. Escena para
  // la radio + scroll arriba (la franja nunca tapa el inicio del panel).
  const handleTabChange = useCallback((k: TabKey) => {
    // v125.0 CORRECCIÓN TOTAL — RESOLUTOR DE SALA: si llega la CLAVE DE SECCIÓN
    // (los 16 mundos del mega-menú; el swipe de borde las usaba directo) y esa
    // clave no tiene panel propio, se resuelve a su PRIMERA PESTAÑA real. Antes:
    // 10 de 16 salas (juego, inteligencia, mercado…) quedaban con el panel VACÍO.
    const seccion = SECTIONS.find((s) => s.key === k);
    if (seccion && !ALL_TABS.includes(k)) {
      k = seccion.tabs[0].key;
    }
    // v124.0 CAVIAR: entrar a una sala suena a lujo — la campana de oro del
    // salón (dos notas con cola de sala) sustituye al toque de madera.
    sfx.campana();
    // v118: dirección del movimiento (adelante por defecto, atrás si
    // volvemos a la pestaña previa del historial, o la que fuerza el swipe)
    const hist = historialTabsRef.current;
    let dir: 1 | -1 = 1;
    if (forceDirRef.current != null) {
      dir = forceDirRef.current < 0 ? -1 : 1;
      forceDirRef.current = null;
    } else if (hist.length >= 2 && hist[hist.length - 2] === k) {
      dir = -1;
    }
    setDirMov(dir);
    // v121.0 LA CAMA: la casa aprende el camino del dueño en cada viaje
    useCama.getState().visita(k);
    historialTabsRef.current = [...hist.filter((x) => x !== k), k].slice(-12);
    setTab(k);
    if (!pestanas.includes(k)) {
      if (pestanas.length >= MAX_PESTANAS) {
        const idxVieja = pestanas.findIndex((p) => p !== tab && p !== "nueva");
        if (idxVieja >= 0) {
          setPestanas([...pestanas.slice(0, idxVieja), ...pestanas.slice(idxVieja + 1), k]);
          toast(t("cromo.tope"), { description: `${MAX_PESTANAS} ${t("cromo.topeDesc")}` });
        } else {
          setPestanas([...pestanas, k]);
        }
      } else {
        setPestanas([...pestanas, k]);
      }
    }
    if (k !== "nueva") recordTabVisit(k);
    // v112: la sala activa queda a la vista de todos (sessionStorage) — el
    // Motor 3D y la radio la leen si despiertan después que este dispatch
    try {
      sessionStorage.setItem("vg-sala-activa", sectionOfTab(k).key);
    } catch { /* noop */ }
    window.dispatchEvent(new CustomEvent("vanguard:escena", { detail: sectionOfTab(k).key }));
    // v198.0 EL SEMÁFORO DE SALA: la sala nueva se publica para TODA la
    // casa — los latidos de datos (HUD, Centinela, agentes) lo leen y
    // solo disparan red si SU agua la pide la sala donde estás.
    window.dispatchEvent(new CustomEvent("vanguard:sala", { detail: k }));
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [pestanas, tab, recordTabVisit, t]);

  // ═══ v179.0 VG-ASSIST — EL AGENTE DE VOZ: la Casa obedece la voz ═══
  // El orbe transcribe (Web Speech API), el cerebro (/api/asistente) interpreta
  // y la MANOS ejecuta aquí: navegar a una sala, abrir la paleta con la consulta
  // pre-cargada, desplegar el menú completo — y desde v181.0 ABRIR UNA FICHA
  // de la colección (la voz mira Vanguard contigo) y CAMBIAR EL IDIOMA de la
  // Casa en vivo (la voz edita la plataforma). Evento único: vg:asistente-accion.
  const [consultaAsistente, setConsultaAsistente] = useState<string | undefined>(undefined);
  useEffect(() => {
    const obedece = (e: Event) => {
      const a = (e as CustomEvent<{ tipo?: string; destino?: string; consulta?: string; subtab?: string }>).detail || {};
      if (a.tipo === "navegar" && a.destino) {
        handleTabChange(a.destino as TabKey);
        // v203.0 LA VOZ ATERRIZA DONDE TOCA: «muestra las banderas» / «crea
        // un mapa» llega a ESTUDIOS y abre el SUB-ESTUDIO correcto (banderas
        // o mapas). Doble canal honesto: sessionStorage (por si el panel monta
        // después) + evento inmediato y retrasado (por si ya vivía).
        if (a.destino === "studios" && a.subtab) {
          const sub = String(a.subtab).slice(0, 20);
          try { sessionStorage.setItem("vg203-studios-subtab", sub); } catch { /* noop */ }
          const avisa = () => {
            try {
              window.dispatchEvent(new CustomEvent("vg:studios-subtab", { detail: { tab: sub } }));
            } catch { /* noop */ }
          };
          avisa();
          window.setTimeout(avisa, 400);
        }
      } else if (a.tipo === "buscar") {
        setConsultaAsistente(a.consulta || "");
        setSearchOpen(true);
      } else if (a.tipo === "menu") {
        setMenuOpen(true);
      } else if (a.tipo === "ficha" && a.destino) {
        // v181: la voz ABRIR LA CARTA — navegamos a la colección y dejamos la
        // orden pendiente (bandera + evento retrasado): la sala recoge la
        // orden tanto si ya vivía como si nace ahora. Descubre con placa GTA,
        // sello y sonido — EXACTAMENTE como tocarla a mano.
        try {
          (window as unknown as { __vgFichaPendiente?: string }).__vgFichaPendiente = a.destino;
        } catch {}
        handleTabChange("fichas" as TabKey);
        window.setTimeout(() => {
          try {
            window.dispatchEvent(new CustomEvent("vg:asistente-ficha", { detail: { key: a.destino } }));
          } catch {}
        }, 500);
      } else if (a.tipo === "idioma" && a.destino) {
        // v181: la voz EDITA la Casa — el idioma cambia en vivo (store persistente)
        try {
          useLangStore.getState().setLang(a.destino as Lang);
        } catch {}
      }
      // tipo "hablar": la respuesta hablada ES la acción, nada que tocar
    };
    window.addEventListener("vg:asistente-accion", obedece);
    return () => window.removeEventListener("vg:asistente-accion", obedece);
  }, [handleTabChange]);
  // contexto del piloto: la pestaña viva viaja al orbe (el cerebro la usa)
  useEffect(() => {
    window.dispatchEvent(new CustomEvent("vg:asistente-contexto", { detail: { tab } }));
  }, [tab]);










  // v178.0 EL DESPERTADOR — la señal de vida propia de la Casa (lección v165
  // restaurada, se perdió con el universo 3D): la cortina de arranque se funde
  // cuando la consola RESPIRA, no cuando el evento load termina. Con el HTML
  // prerenderizado + esta señal, ni una red móvil estancada puede volver a
  // dejar al Dueño mirando «Desplegando el universo».
  useEffect(() => {
    (window as unknown as { __vgvivo?: boolean }).__vgvivo = true;
  }, []);

  // v170.0 PREFETCH DE MÓDULOS: el riel y la franja piden el chunk al pasar
  // el ratón (vg:prefetch-tab) — abrir una sala pasa a ser instantáneo.
  useEffect(() => {
    const alPrefetch = (e: Event) => {
      const k = (e as CustomEvent).detail?.key as TabKey | undefined;
      const bajar = k ? PREFETCH_MODULOS[k] : undefined;
      if (bajar) void bajar().catch(() => {/* el chunk llegará al click */});
    };
    window.addEventListener("vg:prefetch-tab", alPrefetch);
    return () => window.removeEventListener("vg:prefetch-tab", alPrefetch);
  }, []);

  // v198.0 PREFETCH EN PLENA CALMA: cuando la casa ya respira y el hilo
  // queda idle, bajamos los chunks de las salas que ESTE visitante más usa
  // (vg195-atajos-usage) — entrar a tu sala favorita ya no descarga nada:
  // el módulo abre al instante, como una lámpara que ya estaba tibia.
  useEffect(() => {
    let cancelado = false;
    const bajarFavoritas = () => {
      if (cancelado) return;
      let claves: string[] = [];
      try {
        const raw = localStorage.getItem("vg195-atajos-usage");
        const uso = raw ? (JSON.parse(raw) as Record<string, number>) : {};
        claves = Object.keys(uso).sort((a, b) => (uso[b] ?? 0) - (uso[a] ?? 0));
      } catch { /* sin historial: caemos a las de siempre */ }
      const defecto = ["noticias", "salaguerra", "arcade", "perfil", "crisis", "centro"];
      claves = [...new Set([...claves, ...defecto])].slice(0, 8);
      for (const k of claves) {
        const bajar = PREFETCH_MODULOS[k as TabKey];
        if (bajar) void bajar().catch(() => { /* el chunk llegará al click */ });
      }
    };
    const arrancar = () => {
      const w = window as unknown as { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => void };
      if (typeof w.requestIdleCallback === "function") w.requestIdleCallback(bajarFavoritas, { timeout: 15000 });
      else window.setTimeout(bajarFavoritas, 4000);
    };
    const t = window.setTimeout(arrancar, 6000);
    return () => { cancelado = true; window.clearTimeout(t); };
  }, []);


  // CERRAR pestaña: la vecina de la derecha hereda el foco (o la de la izquierda);
  // si se cierra la última, se abre la NUEVA — el navegador nunca se queda ciego.
  const cerrarPestana = useCallback((k: TabKey) => {
    const idx = pestanas.indexOf(k);
    if (idx < 0) return;
    if (pestanas.length <= 1) {
      setPestanas(["nueva"]);
      setTab("nueva");
      return;
    }
    const restantes = pestanas.filter((p) => p !== k);
    setPestanas(restantes);
    if (k === tab) setTab(restantes[Math.min(idx, restantes.length - 1)]);
  }, [pestanas, tab]);

  // v118: SWIPE EN BORDES (móvil) — desliza desde el borde para cambiar de
  // pestaña abierta, como el navegador de tu máquina. Bordes de 44 px, umbral
  // de 70 px horizontales, ignora gestos verticales, interactivos y modales.
  // v121.0 LA CAMA: el dueño elige CÓMO viaja entre salas y CUÁNTO se mueve
  const estiloTrans = useCama((s) => s.transicion);
  const movCama = useCama((s) => s.movimiento);
  const modoCamaOn = useCama((s) => s.modoCama);
  const variantesSala = useMemo<Variants>(() => {
    const mov = modoCamaOn ? Math.min(movCama, 0.35) : movCama;
    const m = Math.max(0.15, mov);          // multiplicador de distancias
    const dur = (n: number) => n / m;        // a más intensidad, más rápido
    const d = (n: number) => n * m;
    const bez = [0.22, 1, 0.36, 1] as [number, number, number, number];
    switch (estiloTrans) {
      case "cine3d":
        return {
          entra: (dir: number) => ({ opacity: 0, x: dir >= 0 ? d(60) : d(-60), rotateY: dir >= 0 ? -16 : 16, z: d(-320), transformPerspective: 1200 }),
          centro: { opacity: 1, x: 0, rotateY: 0, z: 0, transformPerspective: 1200, transition: { duration: dur(0.42), ease: bez } },
          sale: (dir: number) => ({ opacity: 0, x: dir >= 0 ? d(-50) : d(50), rotateY: dir >= 0 ? 12 : -12, z: d(140), transformPerspective: 1200, transition: { duration: dur(0.26), ease: [0.4, 0, 1, 1] as [number, number, number, number] } }),
        };
      case "telon":
        return {
          entra: () => ({ opacity: 0, scaleY: 0.82, y: d(-34), z: d(-180), transformPerspective: 1200, transformOrigin: "50% 0%" }),
          centro: { opacity: 1, scaleY: 1, y: 0, z: 0, transformPerspective: 1200, transformOrigin: "50% 0%", transition: { duration: dur(0.4), ease: bez } },
          sale: () => ({ opacity: 0, scaleY: 0.88, y: d(26), z: d(90), transformPerspective: 1200, transformOrigin: "50% 100%", transition: { duration: dur(0.24), ease: [0.4, 0, 1, 1] as [number, number, number, number] } }),
        };
      case "oro": // v124.0 CAVIAR — la sala se recibe como se recibe a un invitado de alta clase: lenta, digna, dorada
        return {
          entra: () => ({ opacity: 0, scale: 1.02, y: d(12), z: d(-160), transformPerspective: 1200 }),
          centro: { opacity: 1, scale: 1, y: 0, z: 0, transformPerspective: 1200, transition: { duration: dur(0.46), ease: bez } },
          sale: () => ({ opacity: 0, scale: 0.99, y: d(-8), z: d(70), transformPerspective: 1200, transition: { duration: dur(0.26), ease: [0.4, 0, 1, 1] as [number, number, number, number] } }),
        };
      case "hiperespacio":
        return {
          entra: () => ({ opacity: 0, scale: 1.14, z: d(-420), transformPerspective: 1200 }),
          centro: { opacity: 1, scale: 1, z: 0, transformPerspective: 1200, transition: { duration: dur(0.36), ease: bez } },
          sale: () => ({ opacity: 0, scale: 0.9, z: d(260), transformPerspective: 1200, transition: { duration: dur(0.22), ease: [0.4, 0, 1, 1] as [number, number, number, number] } }),
        };
      case "disolver":
        return {
          entra: () => ({ opacity: 0, scale: 0.992, z: d(-120), transformPerspective: 1200 }),
          centro: { opacity: 1, scale: 1, z: 0, transformPerspective: 1200, transition: { duration: dur(0.5), ease: "easeOut" } },
          sale: () => ({ opacity: 0, z: d(50), transformPerspective: 1200, transition: { duration: dur(0.3), ease: "easeIn" } }),
        };
      default: // deslizar — el v118 direccional, ahora con VUELO Z (v137): la sala viene desde el fondo de la pantalla hacia ti
        return {
          entra: (dir: number) => ({ opacity: 0, x: dir >= 0 ? d(30) : d(-30), y: d(18), scale: 0.99, z: d(-260), rotateX: 5, transformPerspective: 1200 }),
          centro: { opacity: 1, x: 0, y: 0, scale: 1, z: 0, rotateX: 0, transformPerspective: 1200, transition: { duration: dur(0.3), ease: bez } },
          sale: (dir: number) => ({ opacity: 0, x: dir >= 0 ? d(-24) : d(24), y: d(-12), scale: 0.995, z: d(110), transformPerspective: 1200, transition: { duration: dur(0.2), ease: [0.4, 0, 1, 1] as [number, number, number, number] } }),
        };
    }
  }, [estiloTrans, movCama, modoCamaOn]);

  const alTocarBorde = useCallback((e: React.TouchEvent) => {
    const tch = e.touches[0];
    if (!tch) return;
    if (tch.clientX > 44 && tch.clientX < window.innerWidth - 44) { swipeRef.current = null; return; }
    const el = e.target as HTMLElement | null;
    if (el && el.closest("input,textarea,select,iframe,canvas,button,a,[data-no-swipe]")) return;
    swipeRef.current = { x: tch.clientX, y: tch.clientY, t: Date.now() };
  }, []);
  const alSoltarBorde = useCallback((e: React.TouchEvent) => {
    const s = swipeRef.current;
    swipeRef.current = null;
    if (!s) return;
    if (menuOpen || searchOpen || settingsOpen || logOpen || accountOpen || gatePasaporte) return;
    const tch = e.changedTouches[0];
    if (!tch) return;
    const dx = tch.clientX - s.x;
    const dy = tch.clientY - s.y;
    const dt = Date.now() - s.t;
    if (Math.abs(dx) < 70 || Math.abs(dy) > 60 || dt > 800) return;
    const dirSwipe = dx < 0 ? 1 : -1; // izquierda → siguiente
    // v119: SWIPE TAMBIÉN PARA SECCIONES — con una sola pestaña abierta el
    // gesto recorre el CATÁLOGO COMPLETO de SECTIONS (la sección se abre como
    // pestaña al navegar), así el borde nunca queda sin respuesta.
    if (pestanas.length < 2) {
      const catalogo = SECTIONS.map((sct) => sct.key);
      const idxSec = catalogo.indexOf(tab);
      const destinoSec = catalogo[(idxSec + dirSwipe + catalogo.length) % catalogo.length];
      forceDirRef.current = dirSwipe;
      handleTabChange(destinoSec as TabKey);
      return;
    }
    const idx = pestanas.indexOf(tab);
    if (idx < 0) return;
    const destino = pestanas[(idx + dirSwipe + pestanas.length) % pestanas.length];
    forceDirRef.current = dirSwipe;
    handleTabChange(destino);
  }, [pestanas, tab, handleTabChange, menuOpen, searchOpen, settingsOpen, logOpen, accountOpen, gatePasaporte]);

  // la NUEVA PESTAÑA: elegir destino (el + de la franja / Alt+N)
  const abrirNueva = useCallback(() => {
    handleTabChange("nueva");
  }, [handleTabChange]);

  const abrirMenu = useCallback(() => setMenuOpen(true), []);







  // v107.0 GRUPOS DE CROMO: reordenar arrastrando + cerrar VARIAS (grupos y
  // "cerrar las demás") en UNA sola escritura de estado — cerrar de a una con
  // el mismo estado viejo dejaría pestañas fantasma en la franja.
  const cerrarVarias = useCallback(
    (ks: TabKey[]) => {
      if (ks.length === 0) return;
      const restantes = pestanas.filter((p) => !ks.includes(p));
      const lista = restantes.length > 0 ? restantes : ["nueva" as TabKey];
      setPestanas(lista);
      if (ks.includes(tab)) {
        const idx = pestanas.indexOf(tab);
        setTab(lista[Math.max(0, Math.min(idx < 0 ? 0 : idx, lista.length - 1))] ?? "nueva");
      }
    },
    [pestanas, tab],
  );

  // hidratación de las pestañas guardadas (una vez, tras montar — sin mismatch;
  // microtask para no cascada de renders, patrón v102). El guardián "hidratado"
  // evita la trampa cazada en QA: la persistencia corriendo ANTES de la
  // hidratación sobreescribía el archivo con ["inicio"] y se perdía la sesión.
  const hidratado = useRef(false);
  const handleTabChangeRef = useRef(handleTabChange);
  useEffect(() => {
    handleTabChangeRef.current = handleTabChange;
  }, [handleTabChange]);
  useEffect(() => {
    const id = setTimeout(() => {
      try {
        const raw = localStorage.getItem("vg-cromo-tabs-v106");
        if (raw) {
          const arr = JSON.parse(raw);
          if (Array.isArray(arr) && arr.length > 0) {
            const validas = arr.filter(
              (k: unknown): k is TabKey => typeof k === "string" && (k === "nueva" || ALL_TABS.includes(k as TabKey))
            );
            if (validas.length > 0) {
              setPestanas(validas.slice(0, MAX_PESTANAS));
              const guardada = localStorage.getItem("vg-cromo-activa-v106");
              if (
                guardada &&
                (guardada === "nueva" || ALL_TABS.includes(guardada as TabKey)) &&
                validas.includes(guardada as TabKey)
              ) {
                setTab(guardada as TabKey);
                // v112: la sala restaurada anuncia su escena — el Motor 3D viste
                // su preset de era y la radio sabe dónde despertó. Doble vía:
                // sessionStorage (el chunk lazy del Motor la lee al montar — su
                // montaje llega DESPUÉS de este restore) + el evento para quien
                // ya esté escuchando. (defecto de recarga en frío: nadie
                // anunciaba la sala al montar)
                try {
                  sessionStorage.setItem("vg-sala-activa", sectionOfTab(guardada as TabKey).key);
                } catch { /* sin sesión la era global manda */ }
                window.dispatchEvent(
                  new CustomEvent("vanguard:escena", { detail: sectionOfTab(guardada as TabKey).key })
                );
              }
            }
          }
        }
      } catch {
        /* sin almacenamiento el navegador abre en INICIO y ya está */
      }
      // v122.0 LA CAMA: si el dueño pidió abrir SU SALA al arrancar y esta
      // sesión no tiene pestaña guardada (arranque en frío), aterrizamos
      // directo en su favorita — como entrar a tu habitación, no al hall.
      try {
        const cama = useCama.getState();
        const guardadaActiva = localStorage.getItem("vg-cromo-activa-v106");
        if (cama.abrirFavorito && cama.favorito && ALL_TABS.includes(cama.favorito) && !guardadaActiva) {
          forceDirRef.current = 1;
          handleTabChangeRef.current(cama.favorito);
        }
      } catch { /* la casa abre en INICIO igual */ }
      // v402.4 ENLACE DIRECTO: /cuartel?sala=<clave> abre esa sala sin
      // rodeos (los botones de otras salas y los enlaces compartidos llegan
      // a su sitio, no al vestíbulo). Una clave desconocida se ignora.
      try {
        const pedida = new URLSearchParams(window.location.search).get("sala");
        if (pedida && ALL_TABS.includes(pedida as TabKey)) {
          forceDirRef.current = 1;
          handleTabChangeRef.current(pedida as TabKey);
        }
      } catch { /* sin URL legible, el vestíbulo */ }
      // v434.1 CADA SALA CON SU URL — el Dueño: «conviértelas en páginas
      // propias para que el cuartel pueda morir sin perder nada». /sala/<clave>
      // abre exactamente la misma sala que /cuartel?sala=<clave>.
      try {
        const enRuta = /^\/sala\/([a-z0-9-]+)\/?$/i.exec(window.location.pathname);
        const clave = enRuta?.[1];
        if (clave && ALL_TABS.includes(clave as TabKey)) {
          forceDirRef.current = 1;
          handleTabChangeRef.current(clave as TabKey);
        }
      } catch { /* la ruta no manda: manda el vestíbulo */ }
      hidratado.current = true;
    }, 0);
    return () => clearTimeout(id);
  }, []);

  // persistencia en cada cambio del navegador interno (solo tras hidratar:
  // escribir antes machacaría las pestañas guardadas con las iniciales)
  useEffect(() => {
    if (!hidratado.current) return;
    try {
      localStorage.setItem("vg-cromo-tabs-v106", JSON.stringify(pestanas));
      localStorage.setItem("vg-cromo-activa-v106", tab);
    } catch {
      /* la sesión vive igual sin almacenamiento */
    }
  }, [pestanas, tab]);

  // init sound + player alias + sesión de cuenta + logros
  useEffect(() => {
    initSound();
    initPlayer();
    authRefresh();
    // v39.1 CADA VISITA CUENTA: el visitante se cuenta como jugador en el
    // montaje de la página — SIN esperar al socket (Render puede tardar 30-50s
    // en despertar; antes esos móviles se iban sin contar). Idempotente.
    ensurePlayerCounted();
    // v132.0 LA GRAN AUDITORÍA — la detección de idioma ya NO corre aquí:
    // antes pisaba la elección manual (autoDetected aún no rehidratado).
    // EL REHIDRATADOR (layout) la ejecuta tras rehidratar vanguard-lang-v1.
    startPresenceHeartbeat();
    const t = setInterval(() => checkAchievements(), 5000);
    return () => clearInterval(t);
  }, [checkAchievements, initPlayer, authRefresh]);

  // v106.0 TECLADO DE CROMO: los números 1-9/0 saltan entre tus PESTAÑAS
  // ABIERTAS (ya no a un orden fijo — el navegador te obedece a ti), las flechas
  // giran entre lo abierto y Alt+N abre la NUEVA PESTAÑA. (M = mega-menú,
  // Ctrl+K o / = buscador: intactos.)
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      // Don't intercept if typing in input/textarea
      const target = e.target as HTMLElement;
      if (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable) return;

      // M abre el menú completo
      if (e.key.toLowerCase() === "m") {
        setMenuOpen((v) => !v);
        return;
      }
      // v47.0: Ctrl+K / Cmd+K o «/» abren el buscador de secciones
      if (e.key.toLowerCase() === "k" && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        setSearchOpen((v) => !v);
        return;
      }
      if (e.key === "/") {
        e.preventDefault();
        setSearchOpen(true);
        return;
      }
      // Alt+N: nueva pestaña (como el navegador, Ctrl+T está reservado por el SO)
      if (e.altKey && (e.key === "n" || e.key === "N")) {
        e.preventDefault();
        abrirNueva();
        return;
      }
      // Números 1-9 (y 0 para la última): saltar entre pestañas ABIERTAS
      if (e.key >= "1" && e.key <= "9") {
        const idx = parseInt(e.key, 10) - 1;
        if (idx < pestanas.length) {
          setTab(pestanas[idx]);
          sfx.tab();
        }
      }
      if (e.key === "0") {
        setTab(pestanas[pestanas.length - 1]);
        sfx.tab();
      }
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        // v67.0: en EL HANGAR las flechas mueven al agente — no cambian de pestaña
        if (tab === "hangar") return;
        const curIdx = pestanas.indexOf(tab);
        if (curIdx >= 0) {
          const dir = e.key === "ArrowRight" ? 1 : -1;
          // v118: el ciclo de pestañas también viaja en su dirección
          forceDirRef.current = dir;
          setTab(pestanas[(curIdx + dir + pestanas.length) % pestanas.length]);
          sfx.tab();
        }
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [tab, pestanas, abrirNueva]);

  // (v106.0: el handleTabChange vive ahora arriba, con el estado del navegador)

  // v98.0 COLOR ÚNICO POR SECCIÓN — publica el acento del mundo activo como CSS
  // var: la transición de cine, el buscador y los detalles del chrome se tiñen
  // del color de la sección (el oro de INICIO es la identidad de Vanguard).
  useEffect(() => {
    const acc = accentOfSection(sectionOfTab(tab).key);
    document.documentElement.style.setProperty("--vg-acc", acc);
  }, [tab]);

  // navegacion programatica desde otros paneles (ej: tienda -> camaras)
  useEffect(() => {
    const handler = (e: Event) => {
      const target = (e as CustomEvent).detail as TabKey;
      // v106.0: TODA la navegación programática abre PESTAÑA (dedupe + escena +
      // scroll incluidos en el navegador interno) — nada se salta la franja.
      if (target) handleTabChange(target);
    };
    const openMenu = () => {
      // v154: con el puente vivo, MENÚ = LA CIUDAD 3D (no el panel DOM)
      if ((window as unknown as { __vgCapsulaHost?: HTMLElement | null }).__vgCapsulaHost) window.dispatchEvent(new CustomEvent("vg:ciudad-toggle"));
      else setMenuOpen(true);
    };
    const openAccount = () => setAccountOpen(true);
    // v102: el pasaporte se pide desde cualquier panel del taller/estudio
    const pedirPasaporte = (e: Event) => {
      const motivo = (e as CustomEvent<{ motivo?: string }>).detail?.motivo ??
        "Necesitas un pasaporte de la Ciudadela para esto — créalo gratis en 10 segundos.";
      setGatePasaporte(motivo);
      setAccountOpen(true);
    };
    window.addEventListener("vanguard:navigate", handler);
    window.addEventListener("vanguard:open-menu", openMenu);
    window.addEventListener("vanguard:open-account", openAccount);
    window.addEventListener("vanguard:pasaporte", pedirPasaporte);
    return () => {
      window.removeEventListener("vanguard:navigate", handler);
      window.removeEventListener("vanguard:open-menu", openMenu);
      window.removeEventListener("vanguard:open-account", openAccount);
      window.removeEventListener("vanguard:pasaporte", pedirPasaporte);
    };
  }, [handleTabChange]);

  // ===== v108.0 MODO INMERSIÓN + TECLA F + DUPLICAR PESTAÑA =====
  // El fullscreen nativo es el mejor esfuerzo (algunos navegadores lo bloquean
  // en iframes); el MODO INMERSIÓN siempre funciona: aparta la cabecera, la
  // barra Google y la franja, y deja el contenido solo en pantalla.
  const alternarInmersion = useCallback(() => {
    const next = !inmersionRef.current;
    inmersionRef.current = next;
    setInmersion(next);
    // v143: la CÁPSULA 3D también obedece a la inmersión (sin atributo no
    // hay regla CSS que la apague — el contenido vive fuera del main ahora)
    try {
      if (next) document.documentElement.setAttribute("data-inmi108", "1");
      else document.documentElement.removeAttribute("data-inmi108");
    } catch { /* noop */ }
    try {
      if (next && !document.fullscreenElement) {
        const p = document.documentElement.requestFullscreen?.();
        if (p && typeof p.catch === "function") p.catch(() => {});
      } else if (!next && document.fullscreenElement) {
        const p = document.exitFullscreen?.();
        if (p && typeof p.catch === "function") p.catch(() => {});
      }
    } catch {}
    if (next) toast(t("inmi.entrar"), { description: t("inmi.hint") });
    sfx.tab();
  }, [t]);

  // v141: Esc también sale del MODO MUNDO (el mundo re-centra su pose solo)

  // Esc sale de la inmersión; si el usuario sale del fullscreen nativo con Esc,
  // fullscreenchange mantiene el estado coherente.
  useEffect(() => {
    if (!inmersion) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        inmersionRef.current = false;
        setInmersion(false);
      }
    };
    const onFs = () => {
      if (!document.fullscreenElement && inmersionRef.current) {
        inmersionRef.current = false;
        setInmersion(false);
      }
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("fullscreenchange", onFs);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("fullscreenchange", onFs);
    };
  }, [inmersion]);

  // Tecla F (fuera de campos de texto): entrar/salir de pantalla completa
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() !== "f" || e.ctrlKey || e.metaKey || e.altKey) return;
      const el = e.target as HTMLElement | null;
      if (el && (el.tagName === "INPUT" || el.tagName === "TEXTAREA" || el.isContentEditable)) return;
      alternarInmersion();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [alternarInmersion]);

  // v108: duplicar pestaña como el navegador (respeta el tope honesto de 9)
  const duplicarPestana = useCallback(
    (k: TabKey) => {
      if (pestanas.length >= MAX_PESTANAS) {
        toast(t("cromo.tope"), { description: `${MAX_PESTANAS} ${t("cromo.topeDesc")}` });
        return;
      }
      const i = pestanas.indexOf(k);
      if (i < 0) return;
      const n = [...pestanas];
      n.splice(i + 1, 0, k);
      setPestanas(n);
      sfx.tab();
    },
    [pestanas, t]
  );

  return (
    <div id="vg-casa" className="min-h-screen flex flex-col relative z-10">
      {/* v16 HERMOSA: aurora cinematográfica + partículas + viñeta */}
      <div className="aurora-layer" aria-hidden>
        <div className="aurora-orb aurora-orb-1" />
        <div className="aurora-orb aurora-orb-2" />
        <div className="aurora-orb aurora-orb-3" />
        <div className="aurora-orb aurora-orb-4" />
      </div>
      <div className="vignette-layer" aria-hidden />
      <div className="particles-layer" aria-hidden />
      {/* v170.0 AURORA DEL ACENTO: la casa se tiñe del color del mundo activo
          (var(--vg-acc) por sección). Lavado radial fijo z-0, sin puntero,
          opacity-only; el CSS la apaga sola en los modos 3D. */}
      <div className="vg170-aurora vg170-aurora-viva" aria-hidden />
      {/* v138 MUNDO VIVO: el mundo bajo la Casa — cielo estrellado con
          paralaje (contrario al puntero), horizonte cian/magenta latiendo
          y suelo de rejilla holográfica rodando en perspectiva. Capa fija
          z:-1, sin puntero; se apaga con la Tecnología 3D o reduced-motion. */}
      <div className="v138-mundo" aria-hidden>
        <div className="v138-cielo" />
        <div className="v138-horizonte" />
        <div className="v138-suelo" />
      </div>
      {/* v139 3D BRUTAL: CHISPAS AL FRENTE — polvo holográfico y un rayo de
          escaneo que VUELAN ENTRE TÚ Y LA INTERFAZ (capa fija encima de todo,
          sin puntero, solo transform/opacity). El 3D ya no depende de tu mano:
          aunque no toques nada, el futuro cruza la pantalla. */}
      <div className="v139-frente" aria-hidden>
        <i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i />
        <b className="v139-asta" />
      </div>
      {/* v110.0 MATRIZ 2100: MOTOR 3D GLOBAL — traduce los ajustes del usuario a
          CSS vars en :root y alimenta el paralaje con el puntero (rAF, 60 FPS) */}
      <MontajeTardio tope={9000}>
        <Motor3D />
      </MontajeTardio>
      {/* v189.0 EL FIN DEL CINE — la cinemática GTA de entrada está RETIRADA
          del árbol para siempre. El Dueño la nombró como la raíz del mal
          («desde ese día no ha vuelto a cargar bien vanguard») y tres curas
          sucesivas (v178 diaria, v187 honesta, v188 paciente) no le devolvieron
          la confianza: ningún aparato volverá a ver su consola despierta
          tapada por una pantalla que se pueda confundir con carga. La casa
          despierta y YA ESTÁ: sin telón, sin placas, sin 1.3MB de fotos
          compitiendo con la señal. Si algún día vuelve, será OPT-IN con un
          botón dentro de la consola — jamás automática al arranque. */}
      {/* v121.0 LA CAMA MÁS CÓMODA: el motor de personalización — letra, acento,
          movimiento, densidad y modo cama a CSS vars en :root (cero re-render) */}
      <MontajeTardio tope={9000}>
        <MotorCama />
        <MotorLuxe />
      </MontajeTardio>
      {/* v208.0 → v212.0 EL ESTRENO: la intro VUELVE AL ARRANQUE por mandato
          expreso del Dueño («la intro está bien pero es muy rápida y no
          aparece al inicio cuando Vanguard está cargando») — el cine ES la
          cara de la carga ahora, encima de la cortina, con cartel honesto
          dinámico («VANGUARD ESTÁ DESPERTANDO» → «LA CASA YA ESTÁ DESPIERTA»),
          placas más lentas (2.4s), SALTAR gigante y retirada sola a los 12s
          si el aparato no despierta (la cortina de rescate queda a la vista).
          El botón ◉ ESTRENO sigue para repetirla a demanda (ley v189). */}
      {/* v400.0 EL REDISEÑO: la intro de cine (pantalla negra + SALTAR) se retira
          del arranque — el visitante entra directo al contenido. */}
      <MontajeTardio tope={9000}>
        <CaraPortada />
      </MontajeTardio>
      {/* v191.0 EL PULSO TEATRAL: cada 6 min, 2.8s de teatro que no pide
          permiso pero jamás estorba — barras de cine + titular del mundo.
          Sin fotos que bajar, pointer-events none, se retira solo. */}
      {/* v400.0: el pulso teatral (barras de cine cada 6 min) se retira — interrumpía la lectura */}
      {/* v115.0 SINGULARIDAD: el ARQUITECTO trabaja en PERPETUO desde cualquier sala */}
      <MotorArquitecto />
      {/* v108.0 MODO INMERSIÓN: pantalla completa honesta de la consola plana.
          v173.0: el mundo WebGL se retiró — el chrome plano ES la casa y solo
          duerme si el piloto pide inmersión. Cero cajas fantasma. */}
      <div className={inmersion ? "hidden" : "contents vg-casco-v140"}>
      <HudHeader
        onOpenSettings={() => setSettingsOpen(true)}
        onOpenLog={() => setLogOpen(true)}
        onOpenAccount={() => setAccountOpen(true)}
      />
      {/* v96.0 GOOGLE VIVO: la estructura de las webs más usadas del mundo —
          letras vivas + buscador central + INVESTIGAR + rejilla de apps */}
      <GoogleBar active={tab} onChange={handleTabChange} onOpenMenu={abrirMenu} />
      {/* v106.0 PESTAÑAS DE CROMO: la franja del navegador interno — pestañas
          abiertas, + para la NUEVA, × para cerrar, buscar y menú a la derecha */}
      <ChromeTabs
        pestanas={pestanas}
        activa={tab}
        onElegir={handleTabChange}
        onCerrar={cerrarPestana}
        onCerrarVarias={cerrarVarias}
        onReordenar={setPestanas}
        onNueva={abrirNueva}
        onOpenMenu={abrirMenu}
        onOpenSearch={() => setSearchOpen(true)}
        onDuplicar={duplicarPestana}
        onInmersion={alternarInmersion}
      />
      {/* v170.0 EL RIEL DE SECCIÓN: hermanos de la sección + recientes a un
          toque, pegados bajo la franja (sticky) — la navegación que faltaba. */}
      <RielSeccion tab={tab} onChange={handleTabChange} />
      {/* v67.0 EL HANGAR: capa de crisis global + easter eggs vivos en toda la app */}
      <ProtocoloRojo />
      <EasterEggs />
      </div>

      {/* v173.0: la franja viva vuelve al DOM plano — el rail holográfico murió con el universo */}
      <div className={inmersion ? "hidden" : "contents"}>
        <LiveTitle />
        <StatsTicker />
      </div>

      {/* v108: píldora flotante para salir de la inmersión — siempre a mano */}
      {inmersion && (
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="fixed top-2 left-1/2 -translate-x-1/2 z-[70]"
        >
          <button
            onClick={alternarInmersion}
            data-salir-inmi108
            title={t("inmi.salir")}
            className="flex items-center gap-2 px-3.5 py-2 rounded-full border border-green-hud/60 bg-[#0B0B12]/92 backdrop-blur-md text-green-hud font-mono text-[10px] font-bold uppercase tracking-widest shadow-[0_12px_40px_-12px_rgba(0,0,0,0.9)] hover:bg-green-hud/20 transition-colors"
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <polyline points="4 14 10 14 10 20" />
              <polyline points="20 10 14 10 14 4" />
              <line x1="14" y1="10" x2="21" y2="3" />
              <line x1="3" y1="21" x2="10" y2="14" />
            </svg>
            {t("inmi.salir")}
            <span className="opacity-50 normal-case tracking-normal">Esc</span>
          </button>
        </motion.div>
      )}

      {/* v121.0 TRANSICIÓN MAESTRA: el dueño ELIGE cómo viaja entre salas
          (deslizar · cine 3D · telón · hiperespacio · disolver) + sello vivo */}
      <TransicionMaestra tabKey={tab} label={APP_VERSION_LABEL} />
      <MontajeTardio>
        <CineVivo />
      </MontajeTardio>

      {/* v212.0 A LA VISTA — ARREGLO DEL MODO COMPLETO (inmersión v108):
          desde v173 (adiós al universo 3D) la sala entera era el contenido,
          y oculta={inmersion} la escondía entera con display:none — el modo
          completo quedaba en pantalla negra con la píldora de salida. La
          inmersión APARTA cabecera/ticker/footer (arriba), no apaga el mundo.
          La sala vive siempre: oculta={false}. */}
      <main className="contents" aria-label="Contenido de Vanguard">
        <SalaViva tab={tab} dirMov={dirMov} oculta={false} variantesSala={variantesSala} alTocarBorde={alTocarBorde} alSoltarBorde={alSoltarBorde} />
      </main>

      <footer className={`mt-auto hud-panel border-t border-amber-hud py-3 px-4 relative ${inmersion ? "hidden" : ""}`}>
        <div className="hairline-gradient absolute top-0 left-0 right-0 opacity-70" aria-hidden />
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-[10px] sm:text-xs font-mono text-muted-foreground">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-hud blink-soft" />
            <span>{t("footer.system")}</span>
          </div>
          <div className="text-center">
            VANGUARD <span className="text-gradient font-bold">{APP_VERSION_LABEL}</span> · {t("footer.build")} · {alias || "SIN REGISTRO"}
          </div>
          <div className="hidden sm:flex items-center gap-2">
            <kbd className="px-1 py-0.5 border border-amber-hud/30 rounded text-amber">M</kbd>
            <span>{t("footer.menuKey")}</span>
            <span className="text-amber-hud/30">·</span>
            <kbd className="px-1 py-0.5 border border-amber-hud/30 rounded text-amber">1-0</kbd>
            <span>{t("footer.navKeys")}</span>
            <span className="text-amber-hud/30">·</span>
            <span>v16 → {APP_VERSION_LABEL}</span>
          </div>
        </div>
      </footer>

      {/* v173.0: navbar de zonas plana — 4 accesos rápidos; el MUNDO se retiró con el universo */}
      <NavZonas activa={ZONAS_WGL[tab as string] ?? 0} onIr={(z) => { const mapa: Record<number, TabKey> = { 1: "inicio", 2: "crisis", 3: "arcade", 4: "perfil" }; const destino = mapa[z]; if (destino) handleTabChange(destino); }} />




      {/* v145: con mundo vivo, el MENÚ es una PROYECCIÓN en el espacio
          (ventana holo acoplada a la cámara); sin mundo, capa plana de siempre */}
      <MegaMenu open={menuOpen} onChange={handleTabChange} onClose={() => setMenuOpen(false)} onOpenSearch={() => setSearchOpen(true)} />
      {/* v47.0: paleta de búsqueda — Ctrl+K, tecla / o botón Buscar del nav.
          v145: también proyectada en la ventana holo cuando el universo vive */}
      <SectionSearch open={searchOpen} onClose={() => setSearchOpen(false)} onChange={(tab) => handleTabChange(tab as TabKey)} consultaInicial={consultaAsistente} />
      <AccountModal open={accountOpen} onClose={() => { setAccountOpen(false); setGatePasaporte(null); }} gate={gatePasaporte} />
      {/* v55.0: DailyLoginModal ahora vive en RetentionLayer (layout global) */}
      <SettingsModal open={settingsOpen} onOpenChange={setSettingsOpen} />
      <ActivityLogModal open={logOpen} onOpenChange={setLogOpen} />
      {/* v145 P2: con mundo vivo, la RADIO y el ESTADO del enlace viven en
          las esquinas 3D del plano de mando (mini-pantallas CSS3D) */}
      {/* v159 DIETA HUD: en cápsula móvil, PULSO/RADIO/cofre se retiran —
          sus datos viven en el HUD 3D y en las esquinas del plano de mando;
          la pantalla móvil queda con UNA capa de información, no cinco */}
      <RealtimeStatus />
      <MusicPlayer />
      {/* v416.0 móvil: los flotantes secundarios esperan tras «MÁS» (≤640px) */}
      <BandejaMovil />
      <FortunaLluvia />
      <ConnectionWatchdog />
      {/* v34 — recepción del recluta: procesa ?ref= y da bono de bienvenida */}
      <ReferralLanding />
      {/* v33 ESCUELA DE GUERRA — manual del comandante (auto en 1ª visita) */}
      {/* v400.0: el manual de 10 pasos ya no salta solo en la 1ª visita (tapaba todo) */}
      {/* v105.0 EL NAVEGADOR — brújula global "¿qué quiero hacer hoy?" */}
      <Navegador />
      {/* v432.4 UNA SOLA VOZ — el orbe viejo (VG-ASSIST) se retira: había dos
          orbes de voz y el Dueño pidió uno. La voz de la casa es la del orbe
          global (components/mente) y la boca de lib/voz/decir, la misma que
          suena en la radio y en /voz. */}
      {/* v180.0 VANGUARD AUTOMÁTICO — el radar que te busca: nada se pierde sin buscar */}
      <MontajeTardio>
        <PermisoVoz />
        <PermisoMic />
        <CentinelaImpacto />
      </MontajeTardio>
    </div>
  );
}
