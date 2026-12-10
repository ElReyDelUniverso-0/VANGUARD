"use client";

import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { useRef, useState, useEffect, useMemo } from "react";
import { useT } from "@/lib/i18n";
import { tabLabel, TAB_SHORTS } from "@/lib/i18n-tabs-etiquetas";
import {
  Map, Target, Newspaper, Images, Brain, ShoppingBag, Trophy, BarChart3, Layers,
  FileText, Award, Gamepad2, ScrollText, Zap, ChevronLeft, ChevronRight, Users,
  Bell, Flame, Globe, HelpCircle, Swords, Skull, Dice5, Globe2, Video,
  Radio, MessagesSquare, Vote, Command, Radar, Signal, TrendingUp, Shield,
  Castle, CircleDollarSign, MessageCircle, Network, Gift, Medal, Rocket, Fingerprint,
  Joystick, Flag, Coins, BookOpen, Sparkles, Hourglass, Earth, Activity, VenetianMask,
  AppWindow,
  Siren, BookLock, Gavel, BrainCircuit, ShieldAlert, Home, LayoutGrid,
  Bomb, Clapperboard, Banknote, UserCog, Scale, MapPinned, Flame as FlameIcon, AlertOctagon,
  Crosshair, UserCheck, Send, Laugh, Palette, Satellite, Eye,
  Wand2, Landmark, Orbit, Search, Dices, FolderOpen, Warehouse,
  Infinity as InfinityIcon, Bot, Vault, Briefcase, ScanLine, PenTool,
  FileSearch, Gauge, Ship,
  TowerControl, NotebookPen, Truck, Waypoints, Radiation, Rss,
  BookMarked, FileStack, Plane, Bug, Waves, LineChart, Crown,
  Telescope, KeyRound, Feather, ScanEye, RadioTower, MonitorPlay, GraduationCap,
  History, FlipHorizontal2, FlaskConical, RefreshCw, Share2,
  Hammer, ShieldCheck, LayoutPanelLeft,
  LayoutDashboard,
  Compass, BedDouble, Gem, Wrench,
} from "lucide-react";
import { useGameStore } from "@/lib/game-store";
import { toast } from "sonner";
import {
  EXPLORE_STEPS,
  exploreRewardFor,
  claimedMilestones,
  markMilestoneClaimed,
} from "@/lib/explore";

export type TabKey =
  | "inicio"
  | "redaccion"
  | "googles"
  | "briefing" | "mapa" | "misiones" | "noticias" | "galeria" | "briefings"
  | "quiz" | "predicciones" | "fusion" | "recompensas" | "tienda" | "logros"
  | "minijuego" | "registro" | "torneos" | "retos" | "estadisticas" | "amigos"
  | "notificaciones" | "racha" | "ayuda" | "camaras" | "combate" | "historia"
  | "muertes" | "apuestas" | "conquista" | "foros" | "encuestas" | "videos"
  // v195 TU LADO: la pregunta de la casa y las redes oficiales
  | "lados" | "redes"
  | "mundo" | "bolsa" | "salas" | "multijugador" | "gancho" | "ranking"
  // v79 IA: el Consejo de Acero entra en SOCIAL
  | "consejoia"
  | "dron" | "detective"
  // v12 expansion x100
  | "edad" | "arcade" | "bookmaker" | "enciclopedia" | "curiosidades"
  | "epocas" | "conquistas3d" | "contadores" | "carteles"
  // v13 centro de mando global
  | "osint" | "warsim" | "espionaje" | "crisis" | "radar"
  | "biblioteca" | "tribunal" | "alianzas" | "agente" | "agenteia"
  // v19 mundo expandido: frentes en vivo, estudio de video, divisas, perfil
  | "frente" | "estudio" | "divisas" | "perfil"
  // v359 VANGUARD ID: la firma viva — identidad, KNOWLEDGE LEVEL y privacidad
  | "identidad"
  // v22 directos en vivo con donaciones
  | "directos"
  // v23 en vivo mundial (streaming real) + comunidad de contribuidores
  | "envivo" | "contribuidores"
  // v24 verdad cruda: el lado oscuro de los conflictos
  | "abusos" | "incidentes" | "memorial" | "sala18" | "dronguerra" | "recluta" | "embajadores" | "telegram"
  // v25 memes geopolíticos: estudio de memes con galería comunitaria
  | "memes"
  // v26 comunidad creadora: todo lo sube la gente
  | "creador" | "armeria" | "maps"
  // v27 estudios creadores: un estudio para cada sección + gobierno + bolsa
  | "studios" | "gobierno" | "bolsamonedas"
  // v28 para ti: feed vertical estilo TikTok/YouTube con el contenido de la comunidad
  | "foryou"
  | "pantalla"
  // v30 vista dios: observación omnisciente del sistema
  | "ojodios"
  // v82 TODO EL MUNDO: Banco Central de la economía del guerrero
  | "hacienda"
  // v57 ARCHIVO SECRETO: expedientes desclasificados coleccionables
  | "expedientes"
  // v59 ALEJANDRÍA OSCURA: biblioteca geopolítica del miedo
  | "oscura"
  // v40 GEOPOLÍTICA EN VIVO: datos reales del planeta (Banco Mundial/USGS/Wikipedia/EEI)
  | "geopolitica"
  // v41 PLANETA VIVO: globo con capas NASA EONET + auroras NOAA + sismos + EEI en directo
  | "planeta"
  // v51.0 PULSO MUNDIAL: intel REAL sin API key (ISS + OpenSky + Spaceflight News)
  | "pulso"
  // v67.0 EL HANGAR: hub 3D con agente, puertas holográficas y estaciones
  | "hangar"
  // v72.0 INFINITA VERDADES: el mayor centro de noticias del mundo
  | "verdades"
  // v72.0 MI PAÍS: simulador de nación + uniones + reclutamiento aleatorio
  | "mipais"
  // v81.0 MAPAS DE GUERRA: sala de operaciones con tablero táctico animado
  | "operaciones"
  // v85.0 EL MUNDO DENTRO: empleos con sueldos, AR y constructor de mapas
  | "empleos" | "armodo" | "mapascrea"
  // v102.0 LA CIUDADELA: taller de juegos de la comunidad + fortaleza de acero
  | "taller" | "fortaleza"
  // v86.0 CENTINELA GLOBAL: mesa de verificación, alerta temprana y espectro
  | "verifica" | "centinela" | "espectro"
  // v89.0 OPERACIÓN ESPEJO: los grandes portales de conflicto del mundo, clonados
  | "pulsos" | "evaluacion" | "perdidas" | "frentes" | "simulador" | "canales"
  // v90.0 ESPEJOS SIN FIN: la segunda hornada del espejo infinito
  | "mundial" | "wikiguerra" | "cielos" | "ciber" | "sismo" | "mercados"
  // v91.0 AUGE Y CAÍDA: RTS territorial jugable — el trono se toma
  | "imperio"
  // v92.0 OJO DEL MUNDO: la tercera hornada del espejo — pronósticos, explicadores,
  // revista, GEOINT, monitor global, canal de briefing y escuela de estrategia
  | "pronosticos" | "enclaves" | "extranjera" | "geoint" | "monitorglobal" | "canalbrief" | "estrategia"
  // v93.0 VANGUARD EARTH: el googles de Vanguard — simulador de satélite espía
  | "tierra"
  // v95.0 EXPEDIENTE TOTAL: grafo mundial, espejo y máquina del tiempo
  | "grafo" | "espejo" | "maquina"
  // v98.0 ORO TOTAL: IMÁGENES — búsqueda visual de fotos reales
  | "imagenes"
  // v99.0 MENTE VIVA: el cerebro central de la plataforma
  | "mente"
  // v100.0 LABORATORIO DEL DESTINO: WHAT IF? LAB — simulación contrafactual
  // conectada a EL ESPEJO (sus crisis + la geometría real del frente del Karsk)
  | "laboratorio"
  // v101.0 EL REGRESO: los tres pilares de retención — el mundo cambia,
  // el usuario progresa y la gente crea y participa
  | "cambios" | "analista" | "escenarios"
  // v104.0 LA VITRINA: el muro unificado de TODAS las obras de la comunidad
  | "obras"
  // v113.0 LETRAS VIVAS: EXPERIMENTAL — la página de los imposibles
  | "experimental"
  // v115.0 SINGULARIDAD: EL ARQUITECTO — el agente autónomo que mejora Vanguard solo
  | "arquitecto"
  // v106.0 PESTAÑAS DE CROMO: navegación como las webs más usadas del mundo —
  // cada vista es una pestaña que se abre, se elige y se cierra + la página
  // NUEVA PESTAÑA para elegir destino + el OBSERVATORIO como sala con cuerpo propio
  | "nueva"
  | "observatorio"
  // v121.0 LA CAMA MÁS CÓMODA: el ATLAS MUNDIAL (todos los países y las
  // personas importantes del planeta con sus ubicaciones) + LA CAMA (la
  // habitación de personalización total que se adapta a cada visitante)
  | "atlas"
  | "cama"
  // v126.0 LA CASA · ATELIER: la sala de las 5 leyes del lujo —
  // materia, escasez numerada, serie grabada, modo galería e historia
  | "atelier"
  // v127.0 LA COMUNIDAD: los 18 ojos de la Comunidad de Inteligencia de EE. UU.
  | "comunidad"
  // v128.0 LA RED MUNDIAL: los 18 servicios del resto del planeta (sala hermana)
  | "redmundial"
  // v129.0 LA SALA DE GUERRA: el mando supremo — teatros en vivo, teatro 3D,
  // mapa maestro, fuerzas, pulso real y la bolsa de guerra
  | "salaguerra"
  // v130.0 LOS ROSTROS DEL PODER: el dossier de las personas que mueven el mundo
  | "rostros"
  // v131.0 EL GOBIERNO LIBRE: la credencial exclusiva + los agentes autónomos
  | "agentes"
  // v172.0 LA AGENCIA CENTRAL: el centro mundial de noticias por importancia
  // e impacto, cada cable con su pie de foto e info + EL MAPA MUNDIAL 3D
  | "centro"
  // v176.0 LAS FICHAS DE GUERRA: la colección coleccionable de conflictos
  // mundiales — una carta por frente vivo, rareza según su impacto de hoy
  | "fichas"
  // MOTOR TÁCTICO MUNDIAL 2D/3D UNIFICADO (#1 primero)
  | "teatro3d"
  // MENÚ LO NUEVO + EXPANSIÓN 10X (10 funciones nuevas con links directos)
  | "novedades"
  // THE DAILY UNIVERSE (Credits, 8 Colecciones 3D, Marketplace Ético, Base Personal)
  | "universo"
  // v406.7 VANGUARD TOOLS: suite operativa de análisis, creación, exploración, laboratorios y workspace
  | "tools";
interface TabDef {
  key: TabKey;
  label: string;
  short: string;
  icon: React.ReactNode;
  color: string;
}

interface SectionDef {
  key: string;
  label: string;
  short: string;
  icon: React.ReactNode;
  color: string;
  desc: string;
  tabs: TabDef[];
}

export const TABS: Record<TabKey, TabDef> = {
  inicio:        { key: "inicio",        label: "Inicio (Noticias)", short: "INICIO", icon: <Home className="w-3.5 h-3.5" />, color: "amber" },
  // v105.0 LA REDACCIÓN: el lugar para LEER — portada real, porqués, investigación en vivo
  redaccion:     { key: "redaccion",     label: "LA REDACCIÓN (el lugar para leer el mundo: portada real con resumen, ¿por qué importa? e investigación en vivo)", short: "REDACCIÓN", icon: <Newspaper className="w-3.5 h-3.5" />, color: "amber" },
  briefing:      { key: "briefing",      label: "Briefing diario",   short: "BRIEFING", icon: <Globe className="w-3.5 h-3.5" />, color: "amber" },
  misiones:      { key: "misiones",      label: "Misiones",          short: "MISIONES", icon: <Target className="w-3.5 h-3.5" />, color: "red" },
  retos:         { key: "retos",         label: "Retos diarios",     short: "RETOS", icon: <Zap className="w-3.5 h-3.5" />, color: "amber" },
  gancho:        { key: "gancho",        label: "Centro de Ganancias", short: "GANANCIAS", icon: <Gift className="w-3.5 h-3.5" />, color: "amber" },
  conquista:     { key: "conquista",     label: "Conquista",         short: "CONQUISTA", icon: <Globe2 className="w-3.5 h-3.5" />, color: "amber" },
  mundo:         { key: "mundo",         label: "Mundo de Guerra",   short: "GUERRA",   icon: <Castle className="w-3.5 h-3.5" />, color: "red" },
  multijugador:  { key: "multijugador",  label: "Multijugador",      short: "MULTI",    icon: <Network className="w-3.5 h-3.5" />, color: "red" },
  detective:     { key: "detective",     label: "Archivos Nación (Detective)", short: "DETECTIVE", icon: <Fingerprint className="w-3.5 h-3.5" />, color: "violet" },

  // ====== v12: expansion x100 ======
  edad:          { key: "edad",          label: "Age of Nations",    short: "AOF",     icon: <Flag className="w-3.5 h-3.5" />, color: "red" },
  arcade:        { key: "arcade",        label: "Arcade Pack",       short: "ARCADE",  icon: <Joystick className="w-3.5 h-3.5" />, color: "red" },
  // v102.0 LA CIUDADELA — TALLER DE JUEGOS: crea, publica y juega juegos de la comunidad
  taller:        { key: "taller",        label: "TALLER DE JUEGOS (crea, publica y juega juegos de la comunidad — sin código)", short: "TALLER", icon: <Hammer className="w-3.5 h-3.5" />, color: "amber" },
  bookmaker:     { key: "bookmaker",     label: "BetNación (Casa de Apuestas)", short: "BETNACIÓN", icon: <Coins className="w-3.5 h-3.5" />, color: "green" },
  enciclopedia:  { key: "enciclopedia",  label: "Enciclopedia mundial", short: "ENCICLO", icon: <BookOpen className="w-3.5 h-3.5" />, color: "cyan" },
  curiosidades:  { key: "curiosidades",  label: "Curiosidades",      short: "CURIOSO", icon: <Sparkles className="w-3.5 h-3.5" />, color: "amber" },
  epocas:        { key: "epocas",        label: "Épocas antiguas",   short: "EPOCAS",  icon: <Hourglass className="w-3.5 h-3.5" />, color: "violet" },
  conquistas3d:  { key: "conquistas3d",  label: "Conquistas 3D",     short: "CONQ.3D", icon: <Earth className="w-3.5 h-3.5" />, color: "cyan" },
  contadores:    { key: "contadores",    label: "Contadores mundiales", short: "CONTADORES", icon: <Activity className="w-3.5 h-3.5" />, color: "red" },
  carteles:      { key: "carteles",      label: "Carteles",          short: "CARTELES", icon: <VenetianMask className="w-3.5 h-3.5" />, color: "violet" },

  // ====== v13: centro de mando global ======
  osint:         { key: "osint",         label: "Sala OSINT (15 capas)", short: "OSINT",  icon: <Radar className="w-3.5 h-3.5" />, color: "cyan" },
  warsim:        { key: "warsim",        label: "Simulador de Guerras", short: "WARSIM", icon: <Swords className="w-3.5 h-3.5" />, color: "red" },
  espionaje:     { key: "espionaje",     label: "Red de Espionaje",  short: "ESPIONAJE", icon: <VenetianMask className="w-3.5 h-3.5" />, color: "violet" },
  crisis:        { key: "crisis",        label: "Crisis Mundial",    short: "CRISIS", icon: <Siren className="w-3.5 h-3.5" />, color: "red" },
  // v40
  geopolitica:   { key: "geopolitica",   label: "Geopolítica en Vivo (ONU/USGS)", short: "GEO", icon: <Landmark className="w-3.5 h-3.5" />, color: "cyan" },
  // v41
  planeta:       { key: "planeta",       label: "Planeta Vivo (NASA/auroras/EEI)", short: "PLANETA", icon: <Orbit className="w-3.5 h-3.5" />, color: "cyan" },
  // v19
  frente:        { key: "frente",        label: "Líneas de Frente en Vivo", short: "FRENTE", icon: <Bomb className="w-3.5 h-3.5" />, color: "red" },
  estudio:       { key: "estudio",       label: "Estudio de Video",  short: "ESTUDIO", icon: <Clapperboard className="w-3.5 h-3.5" />, color: "red" },
  directos:      { key: "directos",      label: "Directos en Vivo",  short: "DIRECTOS", icon: <Radio className="w-3.5 h-3.5" />, color: "red" },
  envivo:        { key: "envivo",        label: "EN VIVO Mundial (Noticias + Comunidad)", short: "EN VIVO", icon: <Signal className="w-3.5 h-3.5" />, color: "red" },
  contribuidores:{ key: "contribuidores",label: "Comunidad de Contribuidores", short: "CONTRIB", icon: <Users className="w-3.5 h-3.5" />, color: "green" },
  // v24 verdad cruda
  abusos:        { key: "abusos",        label: "Crímenes y Abusos", short: "ABUSOS", icon: <Scale className="w-3.5 h-3.5" />, color: "red" },
  incidentes:    { key: "incidentes",    label: "Mapa de Incidentes", short: "INCIDEN", icon: <MapPinned className="w-3.5 h-3.5" />, color: "red" },
  memorial:      { key: "memorial",      label: "Memorial †", short: "MEMORIAL", icon: <FlameIcon className="w-3.5 h-3.5" />, color: "violet" },
  sala18:        { key: "sala18",        label: "Sala Roja (18+)", short: "SALA 18+", icon: <AlertOctagon className="w-3.5 h-3.5" />, color: "red" },
  dronguerra:    { key: "dronguerra",    label: "Guerra de Drones", short: "DR.GUERRA", icon: <Crosshair className="w-3.5 h-3.5" />, color: "red" },
  recluta:       { key: "recluta",       label: "Cómo se Recluta (3D)", short: "RECLUTA", icon: <UserCheck className="w-3.5 h-3.5" />, color: "cyan" },
  embajadores:   { key: "embajadores",   label: "Embajadores por País", short: "EMBAJAD", icon: <Vote className="w-3.5 h-3.5" />, color: "green" },
  telegram:      { key: "telegram",      label: "Bot de Telegram", short: "TELEGRAM", icon: <Send className="w-3.5 h-3.5" />, color: "cyan" },
  // v25 memes geopolíticos
  memes:         { key: "memes",         label: "Estudio de Memes",  short: "MEMES",   icon: <Laugh className="w-3.5 h-3.5" />, color: "violet" },
  // v26 comunidad creadora: todo lo sube la gente
  creador:       { key: "creador",       label: "Estudio Comunitario (sube tu contenido)", short: "CREADOR", icon: <Palette className="w-3.5 h-3.5" />, color: "violet" },
  armeria:       { key: "armeria",       label: "Armería Real (fotos + armado)", short: "ARMERÍA", icon: <Crosshair className="w-3.5 h-3.5" />, color: "red" },
  maps:          { key: "maps",          label: "Google Maps de Conflictos", short: "G.MAPS", icon: <Satellite className="w-3.5 h-3.5" />, color: "cyan" },
  // v27 estudios creadores
  studios:       { key: "studios",       label: "Estudios Creadores (noticias, banderas, mapas, música)", short: "ESTUDIOS", icon: <Wand2 className="w-3.5 h-3.5" />, color: "violet" },
  gobierno:      { key: "gobierno",      label: "Gobierno Mundial (presidente, decretos, reclutar)", short: "GOBIERNO", icon: <Landmark className="w-3.5 h-3.5" />, color: "amber" },
  bolsamonedas:  { key: "bolsamonedas",  label: "Bolsa de Monedas (crea tu propia moneda)", short: "MONEDAS", icon: <Coins className="w-3.5 h-3.5" />, color: "green" },
  // v82 TODO EL MUNDO — Banco Central
  hacienda:      { key: "hacienda",      label: "Banco Central (sueldo, bóvedas, tesorería)", short: "BANCO", icon: <Vault className="w-3.5 h-3.5" />, color: "amber" },
  // v28 para ti
  foryou:        { key: "foryou",        label: "Para Ti (feed de la comunidad)", short: "PARA TI", icon: <Flame className="w-3.5 h-3.5" />, color: "red" },
  pantalla:      { key: "pantalla",      label: "Vanguard TV (feed vertical + sala de proyección)", short: "V.TV", icon: <MonitorPlay className="w-3.5 h-3.5" />, color: "amber" },
  // v30 vista dios
  ojodios:       { key: "ojodios",       label: "Vista Dios (Ojo de Dios)", short: "OJO", icon: <Eye className="w-3.5 h-3.5" />, color: "cyan" },
  expedientes:   { key: "expedientes",   label: "Archivo Secreto (expedientes desclasificados)", short: "ARCHIVO.S", icon: <FolderOpen className="w-3.5 h-3.5" />, color: "violet" },
  oscura:        { key: "oscura",        label: "Alejandría Oscura (teorías, armas y civilizaciones)", short: "OSCURA", icon: <Skull className="w-3.5 h-3.5" />, color: "red" },
  divisas:       { key: "divisas",       label: "Divisas del Mundo", short: "DIVISAS", icon: <Banknote className="w-3.5 h-3.5" />, color: "green" },
  perfil:        { key: "perfil",        label: "Personalizar Perfil", short: "PERFIL", icon: <UserCog className="w-3.5 h-3.5" />, color: "violet" },
  // v359 VANGUARD ID — el carnet del agente
  identidad:     { key: "identidad",     label: "VANGUARD ID (carnet, KNOWLEDGE LEVEL y privacidad)", short: "ID", icon: <Fingerprint className="w-3.5 h-3.5" />, color: "amber" },
  radar:         { key: "radar",         label: "Radar Desinfo + Conexiones", short: "RADAR", icon: <ShieldAlert className="w-3.5 h-3.5" />, color: "green" },
  operaciones:   { key: "operaciones",   label: "Sala de Operaciones",        short: "OPERACIONES", icon: <Crosshair className="w-3.5 h-3.5" />, color: "amber" },
  // v85.0 EL MUNDO DENTRO
  empleos:       { key: "empleos",       label: "Empleos de Vanguard (trabaja por sueldos)", short: "EMPLEOS", icon: <Briefcase className="w-3.5 h-3.5" />, color: "amber" },
  armodo:        { key: "armodo",        label: "MODO AR (conflictos en tu cámara)", short: "AR", icon: <ScanLine className="w-3.5 h-3.5" />, color: "cyan" },
  mapascrea:     { key: "mapascrea",     label: "Constructor de Mapas", short: "MAPAS.C", icon: <PenTool className="w-3.5 h-3.5" />, color: "violet" },
  biblioteca:    { key: "biblioteca",    label: "LA GRAN BIBLIOTECA (las constituciones del mundo, el tablero geopolítico, LA ARMERÍA DEL MUNDO con todas las armas, y la carta del deber obligatoria: buscar, seleccionar y aprender por puntos como en la escuela)", short: "BIBLIOTECA", icon: <BookLock className="w-3.5 h-3.5" />, color: "amber" },
  tribunal:      { key: "tribunal",      label: "Juicio Histórico",  short: "TRIBUNAL", icon: <Gavel className="w-3.5 h-3.5" />, color: "amber" },
  alianzas:      { key: "alianzas",      label: "Alianzas",          short: "ALIANZAS", icon: <Flag className="w-3.5 h-3.5" />, color: "violet" },
  agente:        { key: "agente",        label: "Perfil del Agente (IQ)", short: "AGENTE", icon: <BrainCircuit className="w-3.5 h-3.5" />, color: "cyan" },
  // v103.0 MODO AGENTE — la IA que crea dentro de Vanguard (juegos, escenarios, informes)
  agenteia:      { key: "agenteia",      label: "MODO AGENTE (la IA superpotente que crea dentro de Vanguard)", short: "M.AGENTE", icon: <Bot className="w-3.5 h-3.5" />, color: "cyan" },

  mapa:          { key: "mapa",          label: "Mapa mundial",      short: "MAPA", icon: <Map className="w-3.5 h-3.5" />, color: "amber" },
  noticias:      { key: "noticias",      label: "Noticias",          short: "NOTICIAS", icon: <Newspaper className="w-3.5 h-3.5" />, color: "amber" },
  // v172.0 LA AGENCIA CENTRAL — el centro mundial de noticias por impacto
  centro:        { key: "centro",        label: "CENTRO MUNDIAL (noticias en vivo por importancia e impacto + mapa 3D)", short: "CENTRO", icon: <Siren className="w-3.5 h-3.5" />, color: "red" },
  // v176.0 LAS FICHAS DE GUERRA — la colección coleccionable de conflictos
  fichas:        { key: "fichas",        label: "LA COLECCIÓN DE GUERRA (fichas coleccionables de cada conflicto: rareza viva, stats y la noticia única de cada frente)", short: "FICHAS", icon: <Layers className="w-3.5 h-3.5" />, color: "violet" },
  galeria:       { key: "galeria",       label: "Galería OSINT",     short: "GALERÍA", icon: <Images className="w-3.5 h-3.5" />, color: "violet" },
  briefings:     { key: "briefings",     label: "Briefings clasificados", short: "BRIEFINGS", icon: <FileText className="w-3.5 h-3.5" />, color: "cyan" },
  camaras:       { key: "camaras",       label: "Cámaras CCTV",      short: "CÁMARAS", icon: <Video className="w-3.5 h-3.5" />, color: "cyan" },
  // v51.0 pulso mundial: intel REAL sin API key (ISS + OpenSky + Spaceflight News)
  pulso:         { key: "pulso",         label: "Pulso Mundial (satélite + radar aéreo)", short: "PULSO", icon: <Activity className="w-3.5 h-3.5" />, color: "cyan" },
  // v67.0 EL HANGAR: el hub 3D del agente
  hangar:        { key: "hangar",        label: "EL HANGAR (Base 3D)", short: "HANGAR", icon: <Warehouse className="w-3.5 h-3.5" />, color: "cyan" },
  // v72.0 INFINITA VERDADES + MI PAÍS
  verdades:      { key: "verdades",      label: "INFINITA VERDADES (el mayor centro de noticias)", short: "VERDADES", icon: <InfinityIcon className="w-3.5 h-3.5" />, color: "amber" },
  // v86.0 CENTINELA GLOBAL
  verifica:      { key: "verifica",      label: "Mesa de Verificación (OSINT: sellos + las dos orillas)", short: "VERIFICA", icon: <FileSearch className="w-3.5 h-3.5" />, color: "amber" },
  centinela:     { key: "centinela",     label: "Centinela (alerta temprana del planeta)", short: "CENTINELA", icon: <Gauge className="w-3.5 h-3.5" />, color: "cyan" },
  espectro:      { key: "espectro",      label: "Espectro en Vivo (tráfico aéreo y marítimo)", short: "ESPECTRO", icon: <Ship className="w-3.5 h-3.5" />, color: "cyan" },
  // v89.0 OPERACIÓN ESPEJO — clones de los portales de conflicto más usados del mundo
  pulsos:        { key: "pulsos",        label: "Mapa de Pulsos en Vivo", short: "PULSOS", icon: <TowerControl className="w-3.5 h-3.5" />, color: "red" },
  evaluacion:    { key: "evaluacion",    label: "Evaluación de Campaña diaria", short: "EVAL", icon: <NotebookPen className="w-3.5 h-3.5" />, color: "amber" },
  perdidas:      { key: "perdidas",      label: "Pérdidas Confirmadas (registro visual)", short: "PÉRDIDAS", icon: <Truck className="w-3.5 h-3.5" />, color: "red" },
  frentes:       { key: "frentes",       label: "Línea del Frente (zonas de control)", short: "FRENTES", icon: <Waypoints className="w-3.5 h-3.5" />, color: "cyan" },
  simulador:     { key: "simulador",     label: "Simulador de Detonación", short: "SIMULADOR", icon: <Radiation className="w-3.5 h-3.5" />, color: "red" },
  // v100.0 LABORATORIO DEL DESTINO — WHAT IF? LAB conectado a EL ESPEJO
  laboratorio:   { key: "laboratorio",   label: "LABORATORIO DEL DESTINO (¿y si...? simulación contrafactual conectada al Espejo)", short: "LAB", icon: <FlaskConical className="w-3.5 h-3.5" />, color: "sky" },
  // v101.0 EL REGRESO — los tres pilares de retención
  cambios:       { key: "cambios",       label: "EL MUNDO CAMBIA (informe de regreso: qué cambió desde tu última visita, con fechas y fuentes verificables)", short: "CAMBIOS", icon: <RefreshCw className="w-3.5 h-3.5" />, color: "amber" },
  analista:      { key: "analista",      label: "PERFIL DE ANALISTA (nivel, insignias, retos semanales de investigación y ELO)", short: "ANALISTA", icon: <GraduationCap className="w-3.5 h-3.5" />, color: "amber" },
  // v102.0 LA CIUDADELA — FORTALEZA: la seguridad de acero, visible
  fortaleza:     { key: "fortaleza",     label: "FORTALEZA DE ACERO (sellos de seguridad, muros y blindajes de la Ciudadela)", short: "FORTALEZA", icon: <ShieldCheck className="w-3.5 h-3.5" />, color: "green" },
  escenarios:    { key: "escenarios",    label: "GALERÍA DEL DESTINO (escenarios ¿Y SI...? de la comunidad: explóralos, coméntalos y mejóralos)", short: "ESCENARIOS", icon: <Share2 className="w-3.5 h-3.5" />, color: "violet" },
  // v104.0 LA VITRINA — el muro unificado de todas las obras de la comunidad
  obras:         { key: "obras",         label: "MURO DE OBRAS (la vitrina de la comunidad: juega, simula, remezcla y expón — con Paseo de la Fama y el agente que evalúa)", short: "OBRAS", icon: <LayoutDashboard className="w-3.5 h-3.5" />, color: "violet" },
  // v106.0 PESTAÑAS DE CROMO — la página NUEVA PESTAÑA (elegir destino como en
  // el navegador más usado del mundo) y el OBSERVATORIO como sala con cuerpo
  nueva:         { key: "nueva",         label: "NUEVA PESTAÑA (elige tu destino: buscador, atajos y todo el índice de Vanguard)", short: "NUEVA", icon: <AppWindow className="w-3.5 h-3.5" />, color: "amber" },
  observatorio:  { key: "observatorio",  label: "MURALLA DE VIGILANCIA (el corazón del Observatorio: sismos, pulso, presencia y las 17 salas en vivo)", short: "OBSERV", icon: <Telescope className="w-3.5 h-3.5" />, color: "cyan" },
  // v113.0 LETRAS VIVAS: la página donde la gente toca la materia tipográfica
  experimental:  { key: "experimental",   label: "EXPERIMENTAL (la página de los imposibles: forja de letras 3D, órbita de palabras y lluvia de letras)", short: "EXPERIM", icon: <FlaskConical className="w-3.5 h-3.5" />, color: "violet" },
  arquitecto:    { key: "arquitecto",     label: "ARQUITECTO (el agente autónomo que mejora Vanguard solo: se promptea a sí mismo, instala módulos, compone obras y nunca se detiene)", short: "ARQUIT", icon: <Bot className="w-3.5 h-3.5" />, color: "green" },
  canales:       { key: "canales",       label: "Canales OSINT en vivo", short: "CANALES", icon: <Rss className="w-3.5 h-3.5" />, color: "violet" },
  // v90.0 ESPEJOS SIN FIN — segunda hornada de clones adaptados a Vanguard
  mundial:       { key: "mundial",       label: "Dossier Mundial de Naciones", short: "MUNDIAL", icon: <BookMarked className="w-3.5 h-3.5" />, color: "amber" },
  wikiguerra:    { key: "wikiguerra",    label: "WIKIGUERRA (enciclopedia del conflicto)", short: "WIKI", icon: <FileStack className="w-3.5 h-3.5" />, color: "cyan" },
  cielos:        { key: "cielos",        label: "CIELOS (vuelos militares en vivo)", short: "CIELOS", icon: <Plane className="w-3.5 h-3.5" />, color: "violet" },
  ciber:         { key: "ciber",         label: "CIBER (mapa de amenazas en vivo)", short: "CIBER", icon: <Bug className="w-3.5 h-3.5" />, color: "green" },
  sismo:         { key: "sismo",         label: "SISMO (red sismológica global)", short: "SISMO", icon: <Waves className="w-3.5 h-3.5" />, color: "red" },
  mercados:      { key: "mercados",      label: "Mercados de Guerra", short: "MERCADOS", icon: <LineChart className="w-3.5 h-3.5" />, color: "green" },
  // v91.0 AUGE Y CAÍDA — RTS territorial jugable del espejo infinito
  imperio:       { key: "imperio",       label: "IMPERIO (auge y caída del continente)", short: "IMPERIO", icon: <Crown className="w-3.5 h-3.5" />, color: "amber" },
  // v92.0 OJO DEL MUNDO — tercera hornada de espejos (7 nuevos)
  pronosticos:   { key: "pronosticos",   label: "Pronósticos de Inteligencia (escenarios + riesgo)", short: "PRONÓST", icon: <Telescope className="w-3.5 h-3.5" />, color: "green" },
  enclaves:      { key: "enclaves",      label: "El Mundo en Clave (explicador en 5 claves)", short: "EN CLAVE", icon: <KeyRound className="w-3.5 h-3.5" />, color: "red" },
  extranjera:    { key: "extranjera",    label: "Asuntos Exteriores (revista de ensayos)", short: "REVISTA", icon: <Feather className="w-3.5 h-3.5" />, color: "amber" },
  geoint:        { key: "geoint",        label: "OJO-GEOINT (capas, detecciones IA y pases)", short: "GEOINT", icon: <ScanEye className="w-3.5 h-3.5" />, color: "cyan" },
  monitorglobal: { key: "monitorglobal", label: "Monitor Global (índices del núcleo neuronal)", short: "MONITOR", icon: <RadioTower className="w-3.5 h-3.5" />, color: "green" },
  canalbrief:    { key: "canalbrief",    label: "Canal Brief (briefing en vídeo con capítulos)", short: "BRIEF.TV", icon: <MonitorPlay className="w-3.5 h-3.5" />, color: "red" },
  estrategia:    { key: "estrategia",    label: "Estrategia Global (doctrinas y wargames)", short: "ESTRAT", icon: <GraduationCap className="w-3.5 h-3.5" />, color: "violet" },
  // v93.0 VANGUARD EARTH — el googles de Vanguard (simulador de satélite espía)
  tierra:        { key: "tierra",        label: "VANGUARD EARTH (el googles de Vanguard)", short: "EARTH", icon: <Earth className="w-3.5 h-3.5" />, color: "amber" },
  // v94.0 GOOGLES TOTAL — Vanguard como el Google de los problemas geopolíticos
  googles:       { key: "googles",       label: "GOOGLES DE VANGUARD (buscador, tendencias, traductor, académico, noticias y alertas)", short: "GOOGLES", icon: <Search className="w-3.5 h-3.5" />, color: "amber" },
  // v98.0 ORO TOTAL: IMÁGENES — la búsqueda visual de fotos REALES (estructura
  // del buscador de imágenes más usado del mundo, contenido 100% Vanguard)
  imagenes:      { key: "imagenes",      label: "IMÁGENES DE VANGUARD (búsqueda visual de fotos reales: lugares, poder, archivo, armas y civilizaciones)", short: "IMAGENES", icon: <Images className="w-3.5 h-3.5" />, color: "cyan" },
  mente:         { key: "mente",         label: "LA MENTE DE VANGUARD (IA central: pulso autónomo del mundo, charla y expedientes neuronales)", short: "MENTE", icon: <Brain className="w-3.5 h-3.5" />, color: "cyan" },
  grafo:         { key: "grafo",         label: "GRAFO MUNDIAL (la red del conocimiento geopolítico de Vanguard)", short: "GRAFO", icon: <Network className="w-3.5 h-3.5" />, color: "cyan" },
  espejo:        { key: "espejo",        label: "EL ESPEJO (una crisis, todas las perspectivas: confirmado, omitido y en disputa)", short: "ESPEJO", icon: <FlipHorizontal2 className="w-3.5 h-3.5" />, color: "red" },
  maquina:       { key: "maquina",       label: "MÁQUINA DEL TIEMPO (viaja por la historia de cada crisis, teatro del Karsk en vivo)", short: "TIEMPO", icon: <History className="w-3.5 h-3.5" />, color: "amber" },
  mipais:        { key: "mipais",        label: "MI PAÍS (simulador de nación)", short: "MI PAÍS", icon: <Flag className="w-3.5 h-3.5" />, color: "red" },

  videos:        { key: "videos",        label: "GlobalVision",      short: "VIDEOS", icon: <Signal className="w-3.5 h-3.5" />, color: "red" },
  combate:       { key: "combate",       label: "Simulador de combate", short: "COMBATE", icon: <Swords className="w-3.5 h-3.5" />, color: "red" },
  historia:      { key: "historia",      label: "Guerras históricas", short: "HISTORIA", icon: <ScrollText className="w-3.5 h-3.5" />, color: "amber" },
  muertes:       { key: "muertes",       label: "Figuras y bajas",   short: "MUERTES", icon: <Skull className="w-3.5 h-3.5" />, color: "red" },

  quiz:          { key: "quiz",          label: "Quiz geopolítico",  short: "QUIZ", icon: <Brain className="w-3.5 h-3.5" />, color: "green" },
  bolsa:         { key: "bolsa",         label: "Mercado geopolítico", short: "MERCADO", icon: <CircleDollarSign className="w-3.5 h-3.5" />, color: "green" },
  predicciones:  { key: "predicciones",  label: "Predicciones",      short: "PREDIC", icon: <BarChart3 className="w-3.5 h-3.5" />, color: "amber" },
  apuestas:      { key: "apuestas",      label: "Apuestas de guerra", short: "APUESTAS", icon: <Dice5 className="w-3.5 h-3.5" />, color: "amber" },
  // v195 TU LADO: la pregunta de la casa — declara tu bando y apuesta por él
  lados:         { key: "lados",         label: "¿De qué lado estás?", short: "TU LADO", icon: <Scale className="w-3.5 h-3.5" />, color: "red" },
  estadisticas:  { key: "estadisticas",  label: "Estadísticas",      short: "ESTADÍS", icon: <TrendingUp className="w-3.5 h-3.5" />, color: "cyan" },

  logros:        { key: "logros",        label: "Logros",            short: "LOGROS", icon: <Award className="w-3.5 h-3.5" />, color: "green" },
  recompensas:   { key: "recompensas",   label: "Recompensas",       short: "RECOMP", icon: <Trophy className="w-3.5 h-3.5" />, color: "amber" },
  ranking:       { key: "ranking",       label: "Ranking global",    short: "RANKING", icon: <Medal className="w-3.5 h-3.5" />, color: "amber" },
  racha:         { key: "racha",         label: "Racha",             short: "RACHA", icon: <Flame className="w-3.5 h-3.5" />, color: "red" },
  fusion:        { key: "fusion",        label: "Fusion",            short: "FUSION", icon: <Layers className="w-3.5 h-3.5" />, color: "violet" },
  registro:      { key: "registro",      label: "Registro",          short: "REGISTRO", icon: <ScrollText className="w-3.5 h-3.5" />, color: "cyan" },

  foros:         { key: "foros",         label: "Foros",             short: "FOROS", icon: <MessagesSquare className="w-3.5 h-3.5" />, color: "cyan" },
  consejoia:     { key: "consejoia",     label: "Consejo de Acero (IA)", short: "CONSEJO", icon: <Bot className="w-3.5 h-3.5" />, color: "cyan" },
  salas:         { key: "salas",         label: "Salas sociales",    short: "SALAS", icon: <MessageCircle className="w-3.5 h-3.5" />, color: "violet" },
  encuestas:     { key: "encuestas",     label: "Encuestas",         short: "ENCUESTAS", icon: <Vote className="w-3.5 h-3.5" />, color: "green" },
  // v195 TU LADO: las redes oficiales de Vanguard + compartir con recompensa
  redes:         { key: "redes",         label: "Redes de Vanguard", short: "REDES", icon: <Share2 className="w-3.5 h-3.5" />, color: "cyan" },
  amigos:        { key: "amigos",        label: "Amigos",            short: "AMIGOS", icon: <Users className="w-3.5 h-3.5" />, color: "cyan" },
  torneos:       { key: "torneos",       label: "Torneos",           short: "TORNEOS", icon: <Trophy className="w-3.5 h-3.5" />, color: "amber" },
  notificaciones:{ key: "notificaciones",label: "Alertas",           short: "ALERTAS", icon: <Bell className="w-3.5 h-3.5" />, color: "amber" },

  tienda:        { key: "tienda",        label: "Tienda",            short: "TIENDA", icon: <ShoppingBag className="w-3.5 h-3.5" />, color: "cyan" },
  minijuego:     { key: "minijuego",     label: "Minijuegos",        short: "MINIJUEGO", icon: <Gamepad2 className="w-3.5 h-3.5" />, color: "red" },
  // v121.0 MODO ATLAS MUNDIAL — el modo que faltaba: todo el planeta
  atlas:         { key: "atlas",         label: "ATLAS MUNDIAL (todos los países y las personas importantes del planeta con sus ubicaciones en vivo)", short: "ATLAS", icon: <Compass className="w-3.5 h-3.5" />, color: "cyan" },
  // v121.0 LA CAMA — la habitación de personalización total
  cama:          { key: "cama",          label: "LA CAMA (personalización total: Vanguard se adapta a ti como la cama más cómoda)", short: "CAMA", icon: <BedDouble className="w-3.5 h-3.5" />, color: "violet" },
  // v126.0 LA CASA · ATELIER — las cinco leyes del lujo en una sala
  atelier:       { key: "atelier",       label: "EL ATELIER (las cinco leyes del lujo: acabados finos, edición limitada numerada, tu serie grabada, modo galería e historia de la Casa)", short: "ATELIER", icon: <Gem className="w-3.5 h-3.5" />, color: "amber" },
  // v127.0 LA COMUNIDAD: los 18 ojos de la Casa, expediente a expediente
  comunidad:     { key: "comunidad",     label: "LA COMUNIDAD (los 18 ojos de la Casa: la Comunidad de Inteligencia de EE. UU. — ODNI, CIA, NSA y 15 más: pirámide, corredor de sedes, expedientes y pulso real)", short: "COMUNIDAD", icon: <Eye className="w-3.5 h-3.5" />, color: "cyan" },
  // v128.0 LA RED MUNDIAL: los 18 servicios del resto del planeta, sala hermana de LA COMUNIDAD
  redmundial:    { key: "redmundial",    label: "LA RED MUNDIAL (los 18 servicios del resto del planeta: MI6, Mossad, SVR/FSB/GRU, MSS, DGSE, BND, CNI, RAW, ISI y los Cinco Ojos — mapa del mundo, expedientes y pulso real)", short: "RED MUNDIAL", icon: <Network className="w-3.5 h-3.5" />, color: "cyan" },
  // v129.0 LA SALA DE GUERRA: el mega simulador del mando supremo
  salaguerra:    { key: "salaguerra",    label: "LA SALA DE GUERRA (el mando supremo: entra a un teatro 3D de la guerra en vivo, mapa maestro de frentes y control, fuerzas enfrentadas, pulso real y la bolsa de guerra)", short: "SALA GUERRA", icon: <Swords className="w-3.5 h-3.5" />, color: "red" },
  // v130.0 LOS ROSTROS DEL PODER: el dossier de las personas que mueven el planeta
  rostros:       { key: "rostros",       label: "LOS ROSTROS DEL PODER (el dossier de las personas que mueven el mundo: presidentes, banqueros centrales, jueces y nuevos poderes — mapa de ubicaciones reales, expedientes finos y pulso real)", short: "ROSTROS", icon: <Users className="w-3.5 h-3.5" />, color: "amber" },
  // v131.0 EL GOBIERNO LIBRE: la credencial exclusiva y el cuerpo de pulido
  agentes:       { key: "agentes",       label: "EL GOBIERNO LIBRE (tu credencial exclusiva y los agentes autónomos que pulen Vanguard cada cierto tiempo — como un gobierno, pero libre)", short: "AGENTES", icon: <Landmark className="w-3.5 h-3.5" />, color: "green" },
  teatro3d:      { key: "teatro3d",      label: "VANGUARD 3D (Cualquier lugar del planeta en 3D y 2D + frentes activos en vivo + uniformes, escuadrones y armas interactivas)", short: "VANGUARD 3D", icon: <Crown className="w-3.5 h-3.5" />, color: "amber" },
  novedades:     { key: "novedades",     label: "LO NUEVO · EXPANSIÓN 10X (Registro de todo lo recién añadido a VANGUARD con links directos + 10 funciones nuevas en vivo)", short: "LO NUEVO 10X", icon: <Sparkles className="w-3.5 h-3.5" />, color: "cyan" },
  universo:      { key: "universo",      label: "THE DAILY UNIVERSE (Vanguard Credits VC, 8 Colecciones con Cartas 3D mejorables, Marketplace Ético 7 categorías y Base Personal)", short: "DAILY UNIVERSE", icon: <Gem className="w-3.5 h-3.5" />, color: "amber" },
  tools:         { key: "tools",         label: "VANGUARD TOOLS (Análisis, Creación y Exploración)", short: "TOOLS", icon: <Wrench className="w-3.5 h-3.5" />, color: "amber" },
  dron:          { key: "dron",          label: "Dron Strike 3D",   short: "DRON",     icon: <Rocket className="w-3.5 h-3.5" />, color: "red" },
  ayuda:         { key: "ayuda",         label: "Ayuda",             short: "AYUDA", icon: <HelpCircle className="w-3.5 h-3.5" />, color: "amber" },
};

// ====== SECCIONES PRINCIPALES ======
// v11: lo que divierte y mueve dinero VA DELANTE (JUEGO + MERCADO).
// v12: JUEGO crece (Age of Nations, Arcade), MERCADO gana BetNación,
// y nueva seccion ARCHIVO MUNDIAL con enciclopedia y datos del mundo.
// v13: WARSIM y ESPIONAJE entran en juego/mercado; OSINT y RADAR lideran
// inteligencia; CRISIS y ALIANZAS encabezan social; AGENTE abre sistema.
export const SECTIONS: SectionDef[] = [
  {
    // #1 VANGUARD 3D: posición primera en el índice — Motor Táctico Global 2D/3D
    key: "teatro3d", label: "VANGUARD 3D", short: "VANGUARD 3D", icon: <Crown className="w-4 h-4" />, color: "amber",
    desc: "#1 VANGUARD 3D: convierte cualquier lugar del planeta en teatro 3D/2D de guerra, vigila frentes en vivo e inspecciona uniformes, escuadrones y armas interactivas",
    tabs: [TABS.teatro3d],
  },
  {
    // #2 LO NUEVO · EXPANSIÓN 10X: todo lo agregado + links directos + 10 funciones nuevas
    key: "novedades", label: "LO NUEVO 10X", short: "LO NUEVO 10X", icon: <Sparkles className="w-4 h-4" />, color: "cyan",
    desc: "Panel Lo Nuevo con enlaces directos a cada novedad y las 10 funciones interactivas de expansión en vivo",
    tabs: [TABS.novedades],
  },
  {
    // #3 THE DAILY UNIVERSE: economía diaria VC, 8 colecciones 3D, marketplace ético y base personal
    key: "universo", label: "DAILY UNIVERSE", short: "DAILY UNIVERSE", icon: <Gem className="w-4 h-4" />, color: "amber",
    desc: "Vanguard Credits (VC), VANGUARD Collections (8 álbumes con cartas 3D mejorables), Marketplace Ético y Base Personal",
    tabs: [TABS.universo],
  },
  {
    // #4 VANGUARD TOOLS: suite operativa de análisis, creación, exploración, laboratorios y workspace
    key: "herramientas", label: "HERRAMIENTAS", short: "TOOLS", icon: <Wrench className="w-4 h-4" />, color: "amber",
    desc: "VANGUARD TOOLS: comparadores de países, mapas temáticos, cronologías, simuladores what-if, calculadoras CINC, megapuertos y espacio personal de trabajo",
    tabs: [TABS.tools],
  },
  {
    // v67.0 EL HANGAR: la base 3D del agente
    key: "hangar", label: "HANGAR", short: "HANGAR", icon: <Warehouse className="w-4 h-4" />, color: "cyan",
    desc: "Tu base 3D: camina entre puertas holográficas, tarot, detector de propaganda y diario",
    tabs: [TABS.hangar],
  },
  {
    // v96.0 GOOGLE VIVO: INTELIGENCIA deja de estar sobrecargada — quedan solo
    // las 12 salas de conocimiento; los espejos pasan a OBSERVATORIO y las
    // simulaciones a ESTRATEGIA (estructura limpia como las webs más usadas).
    key: "inteligencia", label: "INTELIGENCIA", short: "INTEL", icon: <Radar className="w-4 h-4" />, color: "cyan",
    desc: "LA SALA DE GUERRA (el mando supremo: teatros en vivo con teatro 3D, mapa maestro y bolsa de guerra), LA COMUNIDAD (los 18 ojos de la Comunidad de Inteligencia de EE. UU.: ODNI, CIA, NSA y 15 más con pirámide, corredor de sedes y pulso real), LA RED MUNDIAL (los 18 servicios del resto del planeta: MI6, Mossad, el bloque ruso-chino y los Cinco Ojos con mapa y expedientes), GOOGLES DE VANGUARD (el buscador de los problemas geopolíticos), LA MENTE (el cerebro central de IA), el GRAFO MUNDIAL (la red del conocimiento), EL ESPEJO (una crisis, todas las perspectivas), la MÁQUINA DEL TIEMPO, VANGUARD EARTH y los expedientes desclasificados — el núcleo de conocimiento de Vanguard",
    tabs: [TABS.salaguerra, TABS.comunidad, TABS.redmundial, TABS.rostros, TABS.googles, TABS.mente, TABS.imagenes, TABS.grafo, TABS.espejo, TABS.maquina, TABS.tierra, TABS.expedientes, TABS.ojodios, TABS.osint, TABS.mapa, TABS.canales, TABS.mundial, TABS.wikiguerra],
  },
  {
    // v101.0 EL REGRESO — PILAR 1: EL MUNDO CAMBIA. La segunda pestaña de INICIO:
    // qué cambió desde la última visita, con fechas y fuentes verificables.
    key: "inicio", label: "INICIO", short: "INICIO", icon: <Home className="w-4 h-4" />, color: "amber",
    // v105.0 LA REDACCIÓN abre el INICIO: primero se lee, después se explora
    // v172.0 LA AGENCIA CENTRAL manda: el CENTRO MUNDIAL abre la sección
    desc: "EL CENTRO MUNDIAL DE NOTICIAS (en vivo por importancia e impacto, pie de foto e info, mapa 3D), LA COLECCIÓN DE GUERRA (las fichas coleccionables de cada conflicto vivo), LA REDACCIÓN (el lugar optimizado para leer el mundo), portada con noticias en vivo, EL MUNDO CAMBIA, muro infinito de verdades y verificación",
    tabs: [TABS.centro, TABS.fichas, TABS.inicio, TABS.redaccion, TABS.cambios, TABS.verdades, TABS.verifica, TABS.noticias],
  },
  {
    key: "juego", label: "JUEGO", short: "JUEGO", icon: <Castle className="w-4 h-4" />, color: "red",
    desc: "Guerra, detective, Warsim, Age of Nations, MI PAÍS, Arcade y el TALLER DE JUEGOS de la comunidad",
    tabs: [TABS.mundo, TABS.multijugador, TABS.frente, TABS.detective, TABS.edad, TABS.mipais, TABS.arcade, TABS.taller, TABS.dron, TABS.minijuego, TABS.combate, TABS.warsim, TABS.conquista],
  },
  {
    key: "mercado", label: "MERCADO", short: "MERCADO", icon: <CircleDollarSign className="w-4 h-4" />, color: "green",
    desc: "Exchange, apuestas, ¿de qué lado estás?, predicciones y espionaje — gana o pierde monedas",
    tabs: [TABS.bolsa, TABS.hacienda, TABS.divisas, TABS.bookmaker, TABS.apuestas, TABS.lados, TABS.predicciones, TABS.espionaje, TABS.gancho],
  },
  {
    // v48.0 COHERENCIA: Guerras históricas y Figuras y bajas viven aquí — son
    // ARCHIVO, no emisión en vivo. Todo lo histórico queda en un solo lugar.
    key: "archivo", label: "ARCHIVO MUNDIAL", short: "ARCHIVO", icon: <BookOpen className="w-4 h-4" />, color: "cyan",
    desc: "El ATLAS MUNDIAL (cada país y cada persona importante con su ubicación), enciclopedia, épocas, guerras históricas, figuras, biblioteca, tribunal y el ARCHIVO SECRETO",
    tabs: [TABS.atlas, TABS.enciclopedia, TABS.curiosidades, TABS.epocas, TABS.historia, TABS.muertes, TABS.conquistas3d, TABS.contadores, TABS.carteles, TABS.biblioteca, TABS.tribunal, TABS.oscura],
  },
  {
    key: "comando", label: "COMANDO", short: "COMANDO", icon: <Command className="w-4 h-4" />, color: "amber",
    desc: "Centro de operaciones diarias",
    tabs: [TABS.briefing, TABS.misiones, TABS.retos, TABS.quiz],
  },
  {
    // v96.0 GOOGLE VIVO: nueva sala de VIGILANCIA TOTAL — los espejos y monitores
    // salen de INTELIGENCIA para que respire (17 pestañas propias)
    key: "observatorio", label: "OBSERVATORIO", short: "OBSERV", icon: <Telescope className="w-4 h-4" />, color: "cyan",
    // v106.0: el OBSERVATORIO abre con su MURALLA DE VIGILANCIA — la muralla
    // manda en la sala y las 17 salas quedan a un toque (pestañas de cromo)
    desc: "La sala de vigilancia total del planeta: la MURALLA DE VIGILANCIA, el centinela, el espectro, pulsos, evaluación, pérdidas, frentes, GEOINT, monitor global, cámaras del mundo, cielos, sismos, ciber, el pulso, radar, planeta vivo, geopolítica y la galería",
    tabs: [TABS.observatorio, TABS.centinela, TABS.espectro, TABS.pulsos, TABS.evaluacion, TABS.perdidas, TABS.frentes, TABS.geoint, TABS.monitorglobal, TABS.camaras, TABS.cielos, TABS.sismo, TABS.ciber, TABS.pulso, TABS.radar, TABS.planeta, TABS.geopolitica, TABS.galeria],
  },
  {
    // v96.0 GOOGLE VIVO: gran estrategia y simulación en su propia sala
    key: "estrategia", label: "ESTRATEGIA", short: "ESTRAT", icon: <Crosshair className="w-4 h-4" />, color: "violet",
    desc: "Simuladores y gran estrategia: el LABORATORIO DEL DESTINO (¿y si...? conectado al Espejo), el simulador de guerra, RTS IMPERIO, enclaves, guerra exterior, canal de briefing, análisis estratégico, mercados, pronósticos, armería, operaciones y el archivo de briefings",
    tabs: [TABS.laboratorio, TABS.simulador, TABS.imperio, TABS.enclaves, TABS.extranjera, TABS.canalbrief, TABS.estrategia, TABS.mercados, TABS.pronosticos, TABS.armodo, TABS.operaciones, TABS.briefings],
  },
  {
    // v48.0 COHERENCIA: solo emisión/media en vivo — lo histórico se fue a ARCHIVO
    key: "emisora", label: "EMISORA", short: "EMISORA", icon: <Signal className="w-4 h-4" />, color: "red",
    desc: "VANGUARD TV (feed vertical + sala de proyección), Para Ti, EN VIVO mundial, GlobalVision, directos, estudio de video y memes",
    tabs: [TABS.pantalla, TABS.foryou, TABS.envivo, TABS.videos, TABS.directos, TABS.estudio, TABS.memes],
  },
  {
    key: "oscsuro", label: "VERDAD CRUDA", short: "VERDAD", icon: <Skull className="w-4 h-4" />, color: "red",
    desc: "El lado oscuro: abusos documentados, incidentes, memorial y material fuerte con advertencia",
    tabs: [TABS.abusos, TABS.incidentes, TABS.memorial, TABS.sala18, TABS.dronguerra, TABS.recluta],
  },
  {
    key: "creadores", label: "CREADORES", short: "CREADORES", icon: <Palette className="w-4 h-4" />, color: "violet",
    desc: "Crear dentro de Vanguard: el MURO DE OBRAS (la vitrina de la comunidad con Paseo de la Fama), el MODO AGENTE (la IA que crea juegos, escenarios e informes y los publica firmados), estudio comunitario, GALERÍA DEL DESTINO (escenarios ¿Y SI...? que se exploran, comentan y mejoran), constructor de mapas, armería real y mapas de Google sin lag",
    tabs: [TABS.agenteia, TABS.obras, TABS.creador, TABS.escenarios, TABS.studios, TABS.mapascrea, TABS.armeria, TABS.maps, TABS.bolsamonedas],
  },
  {
    key: "social", label: "SOCIAL", short: "SOCIAL", icon: <MessagesSquare className="w-4 h-4" />, color: "violet",
    desc: "Empleos con sueldos reales, crisis mundial, embajadores, salas, encuestas del mundo, redes oficiales y comunidad — con VANGUARD ID (el carnet del agente con KNOWLEDGE LEVEL, insignias y privacidad)",
    tabs: [TABS.empleos, TABS.consejoia, TABS.crisis, TABS.contribuidores, TABS.gobierno, TABS.embajadores, TABS.alianzas, TABS.salas, TABS.foros, TABS.encuestas, TABS.redes, TABS.amigos, TABS.torneos, TABS.perfil, TABS.identidad],
  },
  {
    key: "sistema", label: "SISTEMA", short: "SISTEMA", icon: <Shield className="w-4 h-4" />, color: "cyan",
    desc: "EL GOBIERNO LIBRE (tu credencial exclusiva y los agentes autónomos que pulen Vanguard), EL ATELIER (las cinco leyes del lujo de la Casa), LA CAMA (la habitación de personalización total), PERFIL DE ANALISTA, FORTALEZA DE ACERO, perfil, progreso, logros, tienda, telegram y ayuda",
    tabs: [TABS.agentes, TABS.cama, TABS.atelier, TABS.agente, TABS.analista, TABS.fortaleza, TABS.logros, TABS.recompensas, TABS.ranking, TABS.racha, TABS.fusion, TABS.registro, TABS.estadisticas, TABS.notificaciones, TABS.telegram, TABS.tienda, TABS.ayuda],
  },
  {
    // v113.0 LETRAS VIVAS: EXPERIMENTAL — el 15º mundo. La página de los
    // imposibles donde la persona toca la materia: la FORJA DE LETRAS
    // convierte cualquier texto en volumen 3D real (material, profundidad,
    // giro, arrastre), la ÓRBITA DE PALABRAS y la LLUVIA DE LETRAS.
    key: "experimental", label: "EXPERIMENTAL", short: "EXPERIM", icon: <FlaskConical className="w-4 h-4" />, color: "violet",
    desc: "La página de los imposibles: escribe y mira tus palabras convertirse en letras 3D de verdad (forja de letras, órbita de palabras y lluvia de letras — todo en vivo, sin imágenes)",
    tabs: [TABS.experimental],
  },
  {
    // v115.0 SINGULARIDAD: EL ARQUITECTO — el 16º mundo. La IA autónoma que
    // mejora Vanguard sin manos: se promptea a sí misma, instala módulos
    // funcionales reales, compone obras para el estudio, firma doctrinas,
    // vigila el frente y audita su propia obra — en un bucle perpetuo.
    key: "arquitecto", label: "ARQUITECTO", short: "ARQUIT", icon: <Bot className="w-4 h-4" />, color: "green",
    desc: "El agente autónomo de Vanguard: se promptea a sí mismo y trabaja sin fin — instala módulos funcionales, compone obras para la radio, firma doctrinas, vigila el frente y nunca se detiene (más grande en cada ciclo, con o sin tu ayuda)",
    tabs: [TABS.arquitecto],
  },
];

export function sectionOfTab(tab: TabKey): SectionDef {
  // v106.0: NUEVA PESTAÑA es su propio mundo (fuera del índice del Explorador
  // — abrir pestañas no paga el mapa) con el oro de la identidad Vanguard
  if (tab === "nueva") return NUEVA_SECTION;
  return SECTIONS.find((s) => s.tabs.some((t) => t.key === tab)) ?? SECTIONS[0];
}

// v106.0 PESTAÑAS DE CROMO: la NUEVA PESTAÑA vive fuera de SECTIONS para no
// contaminar el mega-menú ni el índice del Explorador, pero necesita su propia
// definición de sección para el acento, el título y el color de la pestaña.
export const NUEVA_SECTION: SectionDef = {
  key: "nueva",
  label: "NUEVA PESTAÑA",
  short: "NUEVA",
  icon: <AppWindow className="w-4 h-4" />,
  color: "amber",
  desc: "Elige tu destino: buscador de secciones, atajos recientes, los 14 mundos y todo el índice de Vanguard",
  tabs: [TABS.nueva],
};

// v48.0 BRÚJULA: índice plano de TODAS las secciones — motor del Explorador
export const ALL_TABS: TabKey[] = SECTIONS.flatMap((s) => s.tabs.map((t) => t.key));
export const TOTAL_TABS = ALL_TABS.length;

// v98.0 ORO TOTAL — COLOR ÚNICO POR SECCIÓN (mandato del comandante: Vanguard
// dorado se queda como identidad y cada sección importante recibe su color
// propio). 14 acentos distintos, todos compatibles con el cielo nocturno y el
// ocaso: el oro de INICIO es la firma de la plataforma y los demás orbitan a su
// alrededor sin chocar. El acento activo también se publica como CSS var
// --vg-acc (page.tsx) para teñir la barra Google, la transición de cine y el
// buscador con el color del mundo donde estás.
export const SECTION_ACCENT: Record<string, string> = {
  teatro3d:      "#FFC94D", // oro — #1 VANGUARD 3D (motor global 2D/3D)
  novedades:     "#38BDF8", // cian vivo — Panel Lo Nuevo + 10 Funciones Nuevas
  universo:      "#A855F7", // amatista cósmica — THE DAILY UNIVERSE & Collections
  herramientas:  "#F59E0B", // ámbar táctico — VANGUARD TOOLS
  nueva:         "#FFC94D", // oro — la identidad de Vanguard en la nueva pestaña
  hangar:        "#52D5E0", // turquesa metálico — tu base 3D
  inicio:        "#FFC94D", // ORO — la identidad dorada de Vanguard
  inteligencia:  "#7FE3FF", // cian inteligente — conocimiento
  juego:         "#FF6B5A", // rojo batalla — guerra
  mercado:       "#4ADE80", // verde mercado — dinero
  archivo:       "#C9A85C", // bronce de archivo — historia
  comando:       "#FFA030", // ámbar operativo — mando diario
  observatorio:  "#5EEAD4", // teal de telescopio — vigilancia
  estrategia:    "#B48CFF", // violeta táctico — simulación
  laboratorio:   "#38BDF8", // cielo de posibilidades — WHAT IF? LAB (v100)
  emisora:       "#FF7EB6", // rosa neón — TV y feeds
  oscsuro:       "#FF3B30", // rojo crudo — verdad cruda
  creadores:     "#E879F9", // fucsia — creadores
  social:        "#A78BFA", // lavanda — comunidad
  sistema:       "#34D399", // esmeralda — sistema
  experimental:  "#FF5EDB", // magenta holográfico — la página de los imposibles (v113)
  arquitecto:    "#00FFA3", // verde matriz — la singularidad que construye sola (v115)
};

export function accentOfSection(sectionKey: string): string {
  return SECTION_ACCENT[sectionKey] ?? "#FFC94D";
}

export function TabNav({
  active,
  onChange,
  onOpenMenu,
  onOpenSearch,
}: {
  active: TabKey;
  onChange: (k: TabKey) => void;
  onOpenMenu?: () => void;
  onOpenSearch?: () => void;
}) {
  // v21 MULTIIDIOMA: traducción de secciones/subtemas (es hasta montar → sin mismatch)
  const { t, lang } = useT();
  const section = sectionOfTab(active);
  const sectionScroll = useRef<HTMLDivElement>(null);
  const tabScroll = useRef<HTMLDivElement>(null);
  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(true);
  // v48.0 BRÚJULA: la fila de SECCIONES también necesita flechas — antes en
  // móvil las secciones del final quedaban invisibles ("opacadas")
  const [secCanLeft, setSecCanLeft] = useState(false);
  const [secCanRight, setSecCanRight] = useState(true);

  // v48.0 EXPLORADOR: qué secciones ha descubierto el comandante (persistido)
  const visited = useGameStore((s) => s.visitedTabs);
  const addCoins = useGameStore((s) => s.addCoins);
  const visitedSet = useMemo(() => new Set(visited), [visited]);
  const explorePct = Math.min(100, Math.round((visited.length / TOTAL_TABS) * 100));

  // v102.0 LA CIUDADELA — DRAWER DE SECCIÓN estilo Google: un segundo toque
  // sobre la sección activa despliega TODAS sus pestañas en chips grandes
  // (como la rejilla de apps de las portadas más usadas del mundo).
  const [drawer, setDrawer] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setDrawer(false), 0);
    return () => clearTimeout(t);
  }, [section.key, active]);

  // Recompensas del Explorador: solo cuando el progreso CRECE en vivo
  // (no retro-pagamos al montar para evitar lluvia de toasts)
  const prevVisited = useRef<number | null>(null);
  useEffect(() => {
    if (prevVisited.current === null) {
      prevVisited.current = visited.length;
      return;
    }
    if (visited.length <= prevVisited.current) return;
    prevVisited.current = visited.length;
    const timer = setTimeout(() => {
      const claimed = new Set(claimedMilestones());
      const steps = [...EXPLORE_STEPS, TOTAL_TABS];
      // pagamos solo el hito más alto alcanzado sin cobrar (1 toast, sin spam)
      let highest = -1;
      for (const step of steps) {
        if (visited.length >= step && !claimed.has(step)) highest = Math.max(highest, step);
      }
      if (highest >= 0) {
        const reward = exploreRewardFor(highest, TOTAL_TABS);
        markMilestoneClaimed(highest);
        addCoins(reward, "explorador");
        toast.success(
          highest >= TOTAL_TABS
            ? `🏅 MAPA COMPLETO: las ${TOTAL_TABS} secciones descubiertas — +${reward} monedas`
            : `🧭 EXPLORADOR: ${highest} secciones descubiertas — +${reward} monedas`,
          { description: "Sigue explorando: cada rincón de VANGUARD paga" }
        );
      }
    }, 0);
    return () => clearTimeout(timer);
  }, [visited.length, addCoins]);

  const updateArrows = () => {
    const el = tabScroll.current;
    if (el) {
      setCanLeft(el.scrollLeft > 4);
      setCanRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 4);
    }
    const se = sectionScroll.current;
    if (se) {
      setSecCanLeft(se.scrollLeft > 4);
      setSecCanRight(se.scrollLeft < se.scrollWidth - se.clientWidth - 4);
    }
  };

  useEffect(() => {
    updateArrows();
    const el = tabScroll.current;
    const se = sectionScroll.current;
    const onScroll = () => updateArrows();
    el?.addEventListener("scroll", onScroll, { passive: true });
    se?.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", updateArrows);
    return () => {
      el?.removeEventListener("scroll", onScroll);
      se?.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", updateArrows);
    };
  }, [active]);

  // auto-scroll active subtab into view
  useEffect(() => {
    const el = tabScroll.current;
    if (!el) return;
    const activeBtn = el.querySelector(`[data-tab="${active}"]`) as HTMLElement | null;
    if (activeBtn) {
      const left = activeBtn.offsetLeft - el.clientWidth / 2 + activeBtn.clientWidth / 2;
      el.scrollTo({ left, behavior: "smooth" });
    }
    const secEl = sectionScroll.current;
    const secBtn = secEl?.querySelector(`[data-section="${section.key}"]`) as HTMLElement | null;
    if (secEl && secBtn) {
      const left = secBtn.offsetLeft - secEl.clientWidth / 2 + secBtn.clientWidth / 2;
      secEl.scrollTo({ left, behavior: "smooth" });
    }
  }, [active, section.key]);

  const scrollBy = (dir: number) => {
    const el = tabScroll.current;
    if (!el) return;
    el.scrollBy({ left: dir * 220, behavior: "smooth" });
  };

  const scrollSectionBy = (dir: number) => {
    const el = sectionScroll.current;
    if (!el) return;
    el.scrollBy({ left: dir * 180, behavior: "smooth" });
  };

  // v102: variantes del stagger — los subtemas ENTRAN en cascada al cambiar de
  // sección (más dinámico, como las rejillas de las portadas más usadas)
  const filaVariant = { oculto: {}, visible: { transition: { staggerChildren: 0.025 } } };
  const chipVariant = {
    oculto: { opacity: 0, y: 8 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.18 } },
  };

  // v48.0 SORPRÉNDEME: salta a una sección SIN descubrir (o cualquiera si ya
  // viste todo) — descubrimiento en un toque
  const surprise = () => {
    const unvisited = ALL_TABS.filter((k) => !visitedSet.has(k) && k !== active);
    const pool = unvisited.length > 0 ? unvisited : ALL_TABS.filter((k) => k !== active);
    if (pool.length === 0) return;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    onChange(pick);
  };

  return (
    <nav className="sticky top-[126px] sm:top-[160px] z-20 hud-panel border-y border-amber-hud shadow-[0_8px_24px_-12px_rgba(0,0,0,0.8)]">
      {/* Fila 1: secciones principales */}
      <div className="border-b border-amber-hud/20 relative">
        {/* v48.0: degradados + flechas — las secciones del final YA SON visibles en móvil */}
        <div
          className={cn(
            "absolute left-0 top-0 bottom-0 w-6 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none transition-opacity",
            secCanLeft ? "opacity-100" : "opacity-0"
          )}
        />
        <div
          className={cn(
            "absolute right-0 top-0 bottom-0 w-6 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none transition-opacity",
            secCanRight ? "opacity-100" : "opacity-0"
          )}
        />
        {secCanLeft && (
          <button onClick={() => scrollSectionBy(-1)} className="absolute left-0 top-0 bottom-0 z-20 px-0.5 flex items-center bg-background/80 hover:bg-amber-hud/30" aria-label="Secciones anteriores">
            <ChevronLeft className="w-3.5 h-3.5 text-amber" />
          </button>
        )}
        {secCanRight && (
          <button onClick={() => scrollSectionBy(1)} className="absolute right-0 top-0 bottom-0 z-20 px-0.5 flex items-center bg-background/80 hover:bg-amber-hud/30" aria-label="Más secciones">
            <ChevronRight className="w-3.5 h-3.5 text-amber" />
          </button>
        )}
        <div
          ref={sectionScroll}
          className="overflow-x-auto thin-scroll"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          <div className="flex gap-1 px-2 sm:px-4 py-1.5 min-w-max items-center">
            {SECTIONS.map((s) => {
              const isActive = s.key === section.key;
              // v98.0 COLOR ÚNICO: cada sección lleva su acento propio (el oro de
              // INICIO es la firma). La activa se tiñe con él y la píldora viaja.
              const acc = accentOfSection(s.key);
              // v48.0 EXPLORADOR: contador de secciones sin descubrir por mundo
              const sinVer = s.tabs.filter((tb) => !visitedSet.has(tb.key)).length;
              return (
                <button
                  key={s.key}
                  data-section={s.key}
                  onClick={() => {
                    // v102: 1er toque activa · 2º toque sobre la ACTIVA abre el drawer
                    if (isActive) setDrawer((v) => !v);
                    else onChange(s.tabs[0].key);
                  }}
                  title={s.desc}
                  className={cn(
                    "nexus-tab-host relative flex items-center gap-1.5 px-2.5 sm:px-3.5 py-1.5 rounded-sm font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-widest whitespace-nowrap border transition-colors",
                    isActive ? "" : "border-transparent text-muted-foreground hover:text-foreground hover:bg-secondary/50"
                  )}
                  style={isActive ? { color: acc, borderColor: `${acc}66`, backgroundColor: `${acc}1a` } : undefined}
                >
                  {isActive && (
                    <motion.div
                      layoutId="section-bg"
                      className="absolute inset-0 border rounded-sm"
                      style={{ backdropFilter: "blur(2px)", borderColor: `${acc}55`, backgroundColor: `${acc}12`, boxShadow: `0 0 18px -6px ${acc}55` }}
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1.5">
                    {s.icon}
                    {/* v136 PROFUNDIDAD TOTAL: la letra del cromo sale de la pantalla */}
                    <span className="hidden sm:inline nexus-tab nexus-letra-suave">{t(`sec.${s.key}`)}</span>
                    <span className="sm:hidden nexus-tab nexus-letra-suave">{t(`sec.${s.key}`)}</span>
                    <span
                      className={cn("w-1.5 h-1.5 rounded-full ml-0.5 transition-shadow", isActive && "vg-acc-dot")}
                      style={{ backgroundColor: acc, boxShadow: isActive ? `0 0 8px ${acc}` : undefined }}
                    />
                    {/* v102: chevron del drawer — la sección activa se puede desplegar */}
                    {isActive && (
                      <motion.span animate={{ rotate: drawer ? 180 : 0 }} transition={{ duration: 0.2 }} className="inline-flex">
                        <ChevronRight className="w-3 h-3 rotate-90 opacity-70" />
                      </motion.span>
                    )}
                    {sinVer > 0 && (
                      <span
                        className="min-w-[14px] h-[14px] px-1 rounded-full bg-amber text-black text-[8px] font-bold flex items-center justify-center leading-none"
                        title={`${sinVer} secciones sin descubrir aquí`}
                      >
                        {sinVer}
                      </span>
                    )}
                  </span>
                </button>
              );
            })}
            {/* v48.0 SORPRÉNDEME — descubrimiento en un toque */}
            <button
              onClick={surprise}
              title="Sorpréndeme: llévame a una sección que nunca has visto"
              aria-label="Sorpréndeme con una sección al azar"
              className="nexus-btn3d mr-1 flex items-center gap-1.5 px-2.5 py-1.5 rounded-sm font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-widest border border-green-hud text-green-hud bg-green-hud/15 hover:bg-green-hud/40 transition-colors"
            >
              <Dices className="w-3.5 h-3.5" />
              <span className="hidden sm:inline nexus-letra-suave">Sorpréndeme</span>
            </button>
            {/* v47.0 BUSCADOR DE SECCIONES — salta a cualquiera de las 81 en 2 toques */}
            {onOpenSearch && (
              <button
                onClick={onOpenSearch}
                title="Buscador de secciones (Ctrl+K o /)"
                aria-label="Buscar sección"
                className="nexus-btn3d mr-1 flex items-center gap-1.5 px-2.5 py-1.5 rounded-sm font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-widest border border-amber-hud text-amber bg-amber-hud/20 hover:bg-amber-hud/50 transition-colors"
              >
                <Search className="w-3.5 h-3.5" />
                <span className="hidden sm:inline nexus-letra-suave">Buscar</span>
              </button>
            )}
            {/* MENÚ llamativo a pantalla completa */}
            {onOpenMenu && (
              <button
                onClick={onOpenMenu}
                title={t("nav.openFull")}
                aria-label={t("nav.openFull")}
                className="nexus-btn3d ml-1 mr-2 flex items-center gap-1.5 px-2.5 py-1.5 rounded-sm font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-widest border border-electric-hud text-electric bg-electric-hud/40 hover:bg-electric-hud/70 transition-colors"
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span className="hidden sm:inline nexus-letra-suave">{t("nav.menu")}</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* v102.0 DRAWER DE SECCIÓN — rejilla estilo Google con TODAS las pestañas
          de la sección activa: un toque más sobre la sección la despliega */}
      <AnimatePresence>
        {drawer && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-b border-amber-hud/20"
          >
            <div className="px-3 sm:px-4 py-3">
              <div className="flex items-center gap-2 mb-2.5">
                <LayoutPanelLeft className="w-3.5 h-3.5" style={{ color: accentOfSection(section.key) }} />
                <span className="font-mono text-[9px] uppercase tracking-widest text-muted-foreground nexus-sub">
                  {section.label} · {section.tabs.length} destinos · toca para saltar
                </span>
                <button onClick={() => setDrawer(false)} className="ml-auto font-mono text-[9px] uppercase tracking-widest text-electric hover:text-foreground transition-colors">
                  cerrar ▲
                </button>
              </div>
              <motion.div variants={filaVariant} initial="oculto" animate="visible" className="flex flex-wrap gap-1.5">
                {section.tabs.map((tb) => {
                  const acc = accentOfSection(section.key);
                  const esActiva = active === tb.key;
                  return (
                    <motion.button
                      key={tb.key}
                      variants={chipVariant}
                      onClick={() => onChange(tb.key)}
                      title={tabLabel(lang, tb.key, tb.label)}
                      className={cn(
                        "nexus-tab-host flex items-center gap-2 px-3 py-2 rounded-md border text-left max-w-full transition-colors",
                        esActiva ? "border-transparent" : "border-border/60 hover:border-amber-hud/50 hover:bg-secondary/40"
                      )}
                      style={esActiva ? { backgroundColor: `${acc}1f`, boxShadow: `inset 0 0 0 1px ${acc}66` } : undefined}
                    >
                      <span style={{ color: acc }} className="shrink-0">{tb.icon}</span>
                      <span className="min-w-0">
                        <span className={cn("block text-[11px] font-bold uppercase tracking-wide truncate nexus-tab nexus-letra-suave", esActiva ? "" : "text-foreground/90")} style={esActiva ? { color: acc } : undefined}>
                          {tabLabel(lang, tb.key, tb.label).split(" (")[0]}
                        </span>
                        <span className="block font-mono text-[8px] uppercase tracking-widest text-muted-foreground/70 nexus-sub">
                          {TAB_SHORTS[lang]?.[tb.key] ?? tb.short}
                        </span>
                      </span>
                      {!visitedSet.has(tb.key) && !esActiva && (
                        <span className="w-1.5 h-1.5 rounded-full bg-electric blink-soft shrink-0" aria-hidden />
                      )}
                    </motion.button>
                  );
                })}
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Fila 2: subtemas de la seccion activa */}
      <div className="relative">
        <div
          className={cn(
            "absolute left-0 top-0 bottom-0 w-6 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none transition-opacity",
            canLeft ? "opacity-100" : "opacity-0"
          )}
        />
        <div
          className={cn(
            "absolute right-0 top-0 bottom-0 w-6 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none transition-opacity",
            canRight ? "opacity-100" : "opacity-0"
          )}
        />
        {canLeft && (
          <button onClick={() => scrollBy(-1)} className="absolute left-0 top-0 bottom-0 z-20 px-0.5 flex items-center bg-background/80 hover:bg-amber-hud/30" aria-label="Anterior">
            <ChevronLeft className="w-3.5 h-3.5 text-amber" />
          </button>
        )}
        {canRight && (
          <button onClick={() => scrollBy(1)} className="absolute right-0 top-0 bottom-0 z-20 px-0.5 flex items-center bg-background/80 hover:bg-amber-hud/30" aria-label="Siguiente">
            <ChevronRight className="w-3.5 h-3.5 text-amber" />
          </button>
        )}
        <div
          ref={tabScroll}
          className="overflow-x-auto thin-scroll"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          <motion.div
            key={section.key}
            variants={filaVariant}
            initial="oculto"
            animate="visible"
            className="flex gap-1 px-2 sm:px-4 py-1.5 min-w-max"
          >
            {section.tabs.map((t) => {
              const isActive = active === t.key;
              // v98.0: los subtemas heredan el COLOR ÚNICO de su sección y la
              // píldora deslizante viaja entre ellos (más dinámico al cambiar)
              const acc = accentOfSection(section.key);
              return (
                <motion.button
                  key={t.key}
                  variants={chipVariant}
                  data-tab={t.key}
                  onClick={() => onChange(t.key)}
                  className={cn(
                    "nexus-tab-host relative flex items-center gap-1.5 px-2 sm:px-2.5 py-1 rounded-sm font-mono text-[9px] sm:text-[11px] font-bold uppercase tracking-wide transition-colors whitespace-nowrap border",
                    isActive
                      ? "border-transparent"
                      : "border-border/60 text-muted-foreground hover:text-foreground hover:border-amber-hud/40"
                  )}
                >
                  {isActive && (
                    <motion.div
                      layoutId="tab-bg"
                      className="absolute inset-0 rounded-sm"
                      style={{ backgroundColor: `${acc}26`, boxShadow: `inset 0 0 0 1px ${acc}66, 0 0 12px -4px ${acc}88` }}
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1" style={isActive ? { color: acc } : undefined}>
                    {t.icon}
                    {/* v136 PROFUNDIDAD TOTAL: letra extruida que se levanta al foco */}
                    <span className="hidden sm:inline nexus-tab nexus-letra-suave">{tabLabel(lang, t.key, t.label)}</span>
                    <span className="sm:hidden nexus-tab nexus-letra-suave">{TAB_SHORTS[lang]?.[t.key] ?? t.short}</span>
                    {/* v48.0: punto “sin descubrir” — brilla hasta que lo visitas */}
                    {!visitedSet.has(t.key) && !isActive && (
                      <span className="w-1 h-1 rounded-full bg-electric blink-soft" aria-hidden />
                    )}
                  </span>
                </motion.button>
              );
            })}
            {/* contador de subtemas */}
            <span className="self-center ml-2 text-[8px] font-mono text-muted-foreground/60 uppercase tracking-widest whitespace-nowrap hidden md:inline">
              {t(`sec.${section.key}.desc`)} · {section.tabs.length} {t("nav.subtopics")}
            </span>
          </motion.div>
        </div>
      </div>

      {/* v48.0 BRÚJULA: barra de progreso del Explorador — X/83 secciones descubiertas */}
      <div
        className="h-[3px] bg-secondary/40 relative overflow-hidden"
        role="progressbar"
        aria-label="Progreso del Explorador"
        aria-valuemin={0}
        aria-valuemax={TOTAL_TABS}
        aria-valuenow={visited.length}
        title={`Explorador: ${visited.length}/${TOTAL_TABS} secciones descubiertas (${explorePct}%) — pulsa SORPRÉNDEME para descubrir más`}
      >
        <div
          className="h-full transition-[width] duration-500"
          style={{
            width: `${Math.max(2, explorePct)}%`,
            background: `linear-gradient(90deg, #FFC94D, ${accentOfSection(section.key)}, #4ADE80)`,
          }}
        />
      </div>
    </nav>
  );
}
