"use client";

// VANGUARD v21 — MULTIIDIOMA GLOBAL
// Sistema i18n ligero sin dependencias: diccionarios planos + store zustand
// persistente + hook useT(). Fallback: idioma actual -> español (base).
// Los cuerpos de los paneles siguen en español (traducción progresiva);
// el CHROME (nav, secciones, HUD, footer, multijugador) queda 100% traducido.

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { storageBlindado } from "@/lib/storage-blindado";
import { useMemo, useState, useEffect } from "react";
import { TAB_LABELS, TAB_SHORTS } from "./i18n-tabs";

// re-export para consumidores de la nav (labels/shorts de los 61 subtemas)
export { TAB_SHORTS };

// v33 ESCUELA DE GUERRA: + RUSO (8 idiomas)
export type Lang = "es" | "en" | "pt" | "fr" | "de" | "it" | "ru" | "zh";

export const LANGS: { id: Lang; native: string; glyph: string; short: string }[] = [
  { id: "es", native: "Español",   glyph: "ES", short: "ES" },
  { id: "en", native: "English",   glyph: "EN", short: "EN" },
  { id: "pt", native: "Português", glyph: "PT", short: "PT" },
  { id: "fr", native: "Français",  glyph: "FR", short: "FR" },
  { id: "de", native: "Deutsch",   glyph: "DE", short: "DE" },
  { id: "it", native: "Italiano",  glyph: "IT", short: "IT" },
  { id: "ru", native: "Русский",    glyph: "РУ", short: "RU" },
  { id: "zh", native: "中文",       glyph: "中", short: "ZH" },
];

export function detectLang(): Lang {
  if (typeof navigator === "undefined") return "es";
  for (const l of navigator.languages ?? [navigator.language]) {
    const b = (l || "").slice(0, 2).toLowerCase() as Lang;
    if (["es", "en", "pt", "fr", "de", "it", "ru", "zh"].includes(b)) return b;
  }
  return "es";
}

// v42 TU IDIOMA, TU GUERRA — AUTO-IDIOMA REAL. Hasta ahora detectLang()
// existía pero NADIE la llamaba: todos los visitantes entraban en español
// aunque su navegador estuviera en otro idioma. Ahora corre una vez por
// página en el montaje: si el usuario nunca eligió idioma a mano
// (autoDetected=true), aplica el idioma del navegador; si eligió, se respeta.
//
// v439.5 · LA CASA SE SIGUE EN ESPAÑOL. La auto-detección del navegador
// (que podía traer el chrome en chino u otro idioma sin que el Dueño lo
// pidiera) queda APAGADA: todos entran en español. Si el piloto elige
// otro idioma a mano, su elección se respeta y se guarda.
let _langAutoRan = false;
export function ensureLangDetected() {
  if (typeof window === "undefined") return;
  if (_langAutoRan) return;
  _langAutoRan = true;
  try {
    const st = useLangStore.getState();
    if (!st.autoDetected) return; // eligió a mano: su palabra es ley
    // v439.5: el navegador NO decide el idioma de la casa — el español sí.
    useLangStore.setState({ lang: "es" });
  } catch {
    /* el idioma jamás tumba la página */
  }
}

interface LangState {
  lang: Lang;
  autoDetected: boolean;
  /** v193.0: sube cuando un diccionario diferido llega — repinta sin recargar */
  dicVersion: number;
  setLang: (l: Lang) => void;
}

export const useLangStore = create<LangState>()(
  persist(
    (set) => ({
      lang: "es",
      autoDetected: true,
      dicVersion: 0,
      setLang: (lang) => {
        set({ lang, autoDetected: false });
        // v208.0 LA LUPA — el <html lang> acompaña la elección: los lectores
        // de pantalla seguían pronunciando español tras cambiar el idioma.
        try {
          if (typeof document !== "undefined") document.documentElement.lang = lang;
        } catch { /* sin documento: nada que anunciar */ }
        asegurarDiccionario(lang);
      },
    }),
    // v132.0 LA GRAN AUDITORÍA — skipHydration + storage blindado: el idioma
    // guardado entra tras el montaje (sin #418) y la cerradura impide que la
    // detección temprana pise una elección hecha a mano.
    {
      name: "vanguard-lang-v1",
      skipHydration: true,
      storage: createJSONStorage(() => storageBlindado),
    }
  )
);

// ===================== DICCIONARIO BASE (chrome) =====================
// es = base completa; los demás idiomas pueden ser parciales (fallback a es).
type Dict = Record<string, string>;

const ES: Dict = {
  // v476.0 LAS CINEMÁTICAS — el cromo de las escenas (saltar/repetir/fuente).
  "cine.saltar": "Saltar",
  "cine.repetir": "Repetir",
  "cine.fuente": "Fuente",
  "cine.cargando": "Midiendo…",

  "common.loading": "Cargando módulo...",
  "common.retry": "Reintentar ahora",
  "common.close": "Cerrar",
  "common.save": "Guardar",
  "common.cancel": "Cancelar",
  "common.send": "Enviar mensaje",
  "common.download": "Descargar PNG",
  "common.share": "Compartir",
  "common.live": "EN VIVO",
  "live.online": "EN LÍNEA",
  "live.record": "RÉCORD",
  "live.newrecord": "¡NUEVO RÉCORD EN LÍNEA!",
  "hud.enter": "ENTRAR",
  "hud.owner": "DUENO · ACCESO TOTAL",
  "hud.myAccount": "Mi cuenta",
  "hud.login": "Iniciar sesión o crear cuenta",
  "hud.streak": "racha",
  "hud.soundOn": "Activar sonido",
  "hud.soundOff": "Silenciar",
  "hud.activity": "Registro de actividad",
  "hud.settings": "Ajustes",
  "hud.menu": "Menú",
  "hud.record": "Registro",
  "hud.language": "Idioma",
  "nav.menu": "Menú",
  "nav.subtopics": "subtemas",
  "nav.openFull": "Abrir menú completo",
  "cromo.franga": "Franja de pestañas",
  "cromo.cerrar": "Cerrar pestaña",
  "cromo.nueva": "Nueva pestaña (Alt+N)",
  "cromo.anterior": "Pestañas a la izquierda",
  "cromo.siguiente": "Más pestañas",
  "cromo.explorador": "Progreso del Explorador",
  "cromo.exploradorTitle1": "Explorador:",
  "cromo.tope": "Tope de pestañas",
    "grupo.menu": "Menú de pestaña",
  "grupo.anadir": "Añadir a grupo nuevo",
  "grupo.existente": "Añadir a grupo existente",
  "grupo.quitar": "Quitar del grupo",
  "grupo.cerrarOtras": "Cerrar las demás pestañas",
  "grupo.cerrarGrupo": "Cerrar el grupo",
  "grupo.desagrupar": "Desagrupar pestañas",
  "grupo.renombrar": "Renombrar grupo",
  "grupo.nombrePlaceholder": "Nombre del grupo",
  "grupo.colapsar": "Contraer grupo",
  "grupo.expandir": "Expandir grupo",
  "grupo.grupo": "Grupo",
  "grupo.reabrir": "Reabrir pestaña cerrada",
  "m108.fijar": "Fijar pestaña",
  "m108.desfijar": "Desfijar pestaña",
  "m108.fijada": "Fijada",
  "m108.renombrar": "Renombrar pestaña",
  "m108.duplicar": "Duplicar pestaña",
  "m108.aliasPh": "Nombre propio de la sala",
  "m108.restaurar": "Restablecer nombre",
  "m108.aliasHint": "El nombre vive solo en tu navegador",
  "port.verSalas": "VER LAS SALAS",
  "port.ocultar": "OCULTAR LAS SALAS",
  "inmi.entrar": "Pantalla completa",
  "inmi.salir": "Salir de pantalla completa",
  "inmi.corto": "COMPLETA",
  "inmi.hint": "F o Esc para volver · el menú de arriba se aparta",
  "inmi.pill": "MODO INMERSIÓN",
  "maqui119.voz": "VOZ DEL PARTE",
  "maqui119.callar": "CALLAR EL PARTE",
  "maqui119.png": "EXPORTAR PNG",
  "maqui119.pngTitle": "Exportar el teatro como PNG",
  "maqui119.mute": "LA CASA ESTÁ SILENCIADA — sube el volumen de Vanguard para oír el parte",
  "lector117.neurona": "NEURONA · LECTURA DEL CABLE",
  "lector117.riesgo": "RIESGO",
  "lector117.tension": "TENSIÓN",
  "lector117.confianza": "CONFIANZA",
  "lector117.neuronas": "NEURONAS ACTIVAS",
  "lector117.ninguna": "sin señales fuertes",
  "lector117.sub": "El núcleo neuronal v4 lee el titular EN TU DISPOSITIVO: 8 neuronas temáticas, mismo veredicto para todo el planeta, cero envío de datos.",
  "hud117.noticiero": "MINI-NOTICIERO 2100 — toca y el cable se lee en la SALA DE LECTURA de Vanguard (nunca fuera de la casa)",
  "hud117.arq": "EL ARQUITECTO trabaja — ciclo en vivo; un clic te lleva a su sala",
  "arqui117.obra.sello": "OBRA DEL ARQUITECTO",
  "arqui117.obra.escuchar": "Escuchar la obra (síntesis de la casa, cero copyright)",
  "arqui117.obra.hint": "las obras suenan aquí mismo — la misma síntesis que el estudio de creadores",
  "arqui117.sat.entrar": "ENTRAR",
  "arqui117.sat.hint": "cada satélite fundado abre su sala real — determinista por semilla",
  "arqui117.archivo.txt": "MEMORIA VISIBLE: {ciclos} ciclos, {motores} construcciones y {modulos} módulos viven en la memoria eterna — expórtala como archivo de obra.",
  "arqui117.archivo.btn": "EXPORTAR ARCHIVO",
  "arqui117.archivo.ok": "ARCHIVO EXPORTADO",
  "exp117.bautizo": "BAUTIZAR LA CIUDAD",
  "exp117.bautizoDesc": "Dale nombre popular a una región de la megalópolis: tu bautizo luce en la ciudad del INICIO con su estrella.",
  "exp117.bautizoPh": "nombre para {region}…",
  "exp117.bautizoBtn": "BAUTIZAR",
  "exp117.bautizoOk": "REGIÓN BAUTIZADA",
  "exp117.bautizoOkDesc": "La ciudad del INICIO luce «{region}» con tu nombre popular.",
  "exp117.bautizoFuera": "BAUTIZO RETIRADO",
  "exp117.bautizoQuitar": "Quitar bautizo popular",
  "exp117.bautizoNota": "bautizo local en tu dispositivo · si lo retiras, la región vuelve al nombre de la casa",
  "exp117.bautizoActual": "bautizo popular",
  "exp116.m.plasma": "PLASMA",
  "exp116.m.aurora": "AURORA",
  "exp116.m.titanio": "TITANIO",
  "ciudad120.girar": "GIRAR REGIÓN",
  "ciudad120.girarHint": "salta a la región vecina con fundido — la ciudad rota sola cada día",
  "ciudad120.lema": "LA CIUDAD VIVA · INTELIGENCIA EN TIEMPO REAL",
  "lector116.titulo": "SALA DE LECTURA",
  "lector116.sub": "el cable se lee dentro de Vanguard — nunca fuera",
  "lector116.cerrar": "Cerrar sala de lectura",
  "lector116.contexto": "EL CONTEXTO VANGUARD",
  "lector116.relacionada": "SALAS RELACIONADAS",
  "lector116.copiar": "COPIAR TITULAR",
  "lector116.copiado": "COPIADO",
  "lector116.credibilidad": "CREDIBILIDAD",
  "lector116.fuente": "FUENTE ORIGINAL",
  "lector116.ctx.cred": "Entra por {fuente} con credibilidad {cred}/100 en la escala de la casa.",
  "lector116.ctx.fuente": "Entra por {fuente}; la escala de credibilidad de la casa aún no lo califica.",
  "lector116.ctx.tag": "La casa lo vigila bajo el etiqueta {tag} — el mismo radar alimenta sus salas.",
  "lector116.ctx.conflicto": "Pertenece al conflicto monitorizado «{conflicto}»: los frentes en vivo lo siguen minuto a minuto.",
  "lector116.ctx.pais": "El país de origen está contrastado con la bandera del cable.",
  "arqui115.hero.volanta": "SINGULARIDAD · LA INTELIGENCIA QUE CONSTRUYE SOLA",
  "arqui115.hero.texto": "Se promptea a sí mismo y trabaja sin fin: instala módulos funcionales, compone obras para la radio, firma doctrinas, vigila el frente y funda salas satélite. Cada ciclo deja obra permanente en la casa — con o sin tu ayuda.",
  "arqui115.consola": "CONSOLA DEL ARQUITECTO",
  "arqui115.autoprompt": "AUTO-PROMPT",
  "arqui115.motor.ia": "motor: IA real del gateway",
  "arqui115.motor.local": "motor: núcleo local embebido",
  "arqui115.ultimo": "ÚLTIMA OBRA",
  "arqui115.arranca": "El arquitecto espera su primera orden. Pulsa ARRANCAR y toma el turno: se escribirá su propio prompt y construirá delante de ti.",
  "arqui115.pausar": "PAUSAR",
  "arqui115.arrancar": "ARRANCAR",
  "arqui115.perpetuo": "MODO PERPETUO: sigue construyendo en segundo plano mientras navegas cualquier sala",
  "arqui115.perpetuoCorto": "PERPETUO",
  "arqui115.velocidad": "VELOCIDAD",
  "arqui115.orden.ph": "Orden directa para el arquitecto…",
  "arqui115.orden.btn": "ENVIAR",
  "arqui115.stat.ciclos": "CICLOS",
  "arqui115.stat.motores": "MOTORES",
  "arqui115.stat.modulos": "MÓDULOS",
  "arqui115.stat.obras": "OBRAS",
  "arqui115.stat.doctrinas": "DOCTRINAS",
  "arqui115.stat.satelites": "SATÉLITES",
  "arqui115.modulos": "MÓDULOS INSTALADOS",
  "arqui115.proyectado": "PROYECTADO",
  "arqui115.plano": "PLANO",
  "arqui115.obras": "OBRAS COMPUESTAS",
  "arqui115.obras.hint": "Depositadas en el estudio — suenan en la radio y en el AUDITORIO",
  "arqui115.doctrinas": "DOCTRINAS FIRMADAS",
  "arqui115.satelites": "SALAS SATÉLITE",
  "arqui115.bitacora": "BITÁCORA DE OBRA",
  "arqui115.ciclosCount": "ciclos de trabajo",
  "arqui115.trabajando": "TRABAJANDO",
  "arqui115.bitacora.vacia": "Sin obra todavía: el primer ciclo escribirá aquí su turno.",
  "arqui115.borrar": "BORRAR BITÁCORA",
  "arqui115.sello": "SE PROMPTEA A SÍ MISMO · NUNCA SE DETIENE",
  "exp115.png": "EXPORTAR PNG",
  "exp115.pngOk": "PNG EXPORTADO",
  "exp115.pngOkDesc": "La forja queda como imagen en tu disco.",
  "radio109.aud.entrar": "Abrir el Auditorio",
  "radio109.aud.salir": "Salir del Auditorio",
  "radio109.aud.titulo": "AUDITORIO VANGUARD",
  "radio109.aud.sub": "Sala de escucha a pantalla completa — la orquesta de Vanguard",
  "radio109.aud.badge": "SONIDO V4",
  "radio109.aud.edicion": "EDICIÓN DEL DÍA",
  "radio109.cat.vanguard": "VANGUARD",
  "radio109.cat.guerra": "GUERRA",
  "radio109.cat.ambiente": "AMBIENTE",
  "radio109.aud.pie": "28 obras · orquesta sintetizada en vivo · edición diaria única · 100% Vanguard",
  "radio111.cont": "SESIÓN CONTINUA",
  "radio111.contDesc": "La radio encadena obras sola, sin cortes ni silencios",
  "radio111.eq": "ECUALIZADOR DE SALA",
  "radio111.eqGraves": "GRAVES",
  "radio111.eqMedios": "MEDIOS",
  "radio111.eqAgudos": "AGUDOS",
  "radio111.eqReset": "Restablecer",
  "era111.titulo": "MÁQUINA DEL TIEMPO",
  "era111.desc": "toda la casa viaja de era al instante",
  "era111.e1950": "1950 · CRT VERDE",
  "era111.e1980": "1980 · TERMINAL ÁMBAR",
  "era111.e2020": "2020 · PRESENTES",
  "era111.e2100": "2100 · MATRIZ HOLO",
  "gyro111.activar": "GIROSCOPIO (INCLINAR EL APARATO)",
  "gyro111.ok": "Giroscopio activo",
  "gyro111.okDesc": "Inclina el aparato y la matriz te sigue",
  "gyro111.denegado": "Permiso del giroscopio denegado",
  "preset112.titulo": "ERA POR SALA",
  "preset112.desc": "cada sala viste su época al entrar — la MURALLA en 1950, el AUDITORIO en 2100",
  "preset112.auto": "AUTO",
  "gyro112.calibrar": "Calibrar pose",
  "gyro112.ok": "Pose calibrada — ese es tu cero",
  "gyro112.reset": "Cero restablecido",
  "radio112.sesion": "SESIÓN INTELIGENTE",
  "radio112.franja.alba": "ALBA · AMBIENTE",
  "radio112.franja.dia": "DÍA · VANGUARD",
  "radio112.franja.noche": "NOCHE · GUERRA",
  "radio112.franja.madrugada": "MADRUGADA · AMBIENTE",
  "exp113.hero.titulo": "EXPERIMENTAL",
  "exp113.hero.volanta": "LA PÁGINA DE LOS IMPOSIBLES",
  "exp113.hero.texto": "La sala donde Vanguard deja que la gente TOQUE la materia: escribe cualquier texto y míralo convertirse en letras 3D de verdad — material, profundidad, giro y arrastre en vivo. Sin imágenes, sin esperas: pura tipografía con volumen.",
  "exp113.forja": "FORJA DE LETRAS",
  "exp113.arrstra": "arrastra la escena para rotarla",
  "exp113.escribe": "TU TEXTO",
  "exp113.reset": "Limpiar",
  "exp113.material": "MATERIAL",
  "exp113.m.holo": "HOLOGRAMA",
  "exp113.m.neon": "NEÓN",
  "exp113.m.cromo": "CROMO",
  "exp113.m.matriz": "MATRIZ",
  "exp113.m.brasa": "BRASA",
  "exp113.profundidad": "PROFUNDIDAD",
  "exp113.tamano": "TAMAÑO",
  "exp113.giro": "GIRO ORBITAL",
  "exp113.orbita": "ÓRBITA DE PALABRAS",
  "exp113.orbitaDesc": "tus palabras girando sobre una esfera de datos que responde a la mano — 60 FPS, cero imágenes",
  "exp113.lluvia": "LLUVIA DE LETRAS",
  "exp113.lluviaDesc": "tu alfabeto llueve sobre la matriz: cada glifo nace de TU texto, en tiempo real",
  "radio113.proxima": "PRÓXIMA",
  "ajustes113.cubo.titulo": "VISTA PREVIA EN VIVO",
  "ajustes113.cubo.desc": "el cubo respira tu mano (o tu giroscopio) y muestra tu calibración en tiempo real",
  "exp114.m.vidrio": "VIDRIO",
  "exp114.m.oro": "ORO LÍQUIDO",
  "exp114.m.glitch": "GLITCH",
  "exp114.firma.btn": "GRABAR COMO FIRMA",
  "exp114.firma.ok": "FIRMA GRABADA",
  "exp114.firma.okDesc": "Tu composición vive ahora en tu perfil del agente",
  "exp114.firma.quitar": "QUITAR FIRMA",
  "exp114.firma.edita": "Sin firma todavía — forja la tuya en EXPERIMENTAL → FORJA DE LETRAS y púlsala «GRABAR COMO FIRMA»",
  "aud114.titulo": "SALAS DEL AUDITORIO",
  "aud114.sala": "SALA",
  "aud114.coleccion": "COLECCIÓN",
  "perfil114.firma.titulo": "FIRMA 3D",
  "preset114.sub": "NUEVO v114 · las SUB-SALAS (· SALA AUD · COLECCIÓN) visten su propia era mientras estén abiertas",
  "grupo.colorTitulo": "Elige un color",
  "grupo.c0": "Carmesí",
  "grupo.c1": "Ámbar",
  "grupo.c2": "Verde",
  "grupo.c3": "Turquesa",
  "grupo.c4": "Violeta",
  "grupo.c5": "Rosa",
  "grupo.c6": "Naranja",
  "grupo.c7": "Cian",
  "grupo.arrastre": "Arrastra para reordenar · clic derecho o ⋮ para grupos",
  "grupo.chipTitle": "Clic: contraer o expandir · doble clic: renombrar · clic derecho: opciones",
"cromo.topeDesc": "pestañas como máximo — la más antigua se recogió para hacer sitio",
  "nav.search": "Buscar",
  "nav.searchTitle": "Buscador de secciones (Ctrl+K o /)",
  "nueva.titulo": "NUEVA PESTAÑA",
  "nueva.sub": "ELIGE TU DESTINO",
  "nueva.saludoLinea": "¿a dónde vamos hoy? escribe, elige o déjate sorprender",
  "nueva.dia": "BUENOS DÍAS, OPERADOR",
  "nueva.tarde": "BUENAS TARDES, OPERADOR",
  "nueva.noche": "BUENAS NOCHES, OPERADOR",
  "nueva.buscarPh": "Busca en las pestañas de Vanguard: radar, mente, mercado…",
  "nueva.sinResultados": "Ninguna pestaña coincide — prueba otra palabra",
  "nueva.sorprendeme": "Sorpréndeme",
  "nueva.recientes": "TUS DESCUBRIMIENTOS RECIENTES",
  "nueva.mundos": "LOS 14 MUNDOS",
  "nueva.indice": "ÍNDICE COMPLETO",
  "nueva.pestanas": "pestañas",
  "nueva.descubiertas": "descubiertas",
  "nueva.pie": "Todo se abre en pestañas · cero enlaces, todo Vanguard",
  "obs.titulo": "MURALLA DE VIGILANCIA",
  "obs.sub": "OBSERVATORIO EN DIRECTO",
  "obs.linea": "El corazón del Observatorio: el planeta medido en vivo — sismos reales, la ISS sobre tu cabeza y las salas de vigilancia a un toque.",
  "obs.online": "EN LÍNEA",
  "obs.pico": "PICO",
  "obs.usgsVivo": "USGS VIVO",
  "obs.redLocal": "RED LOCAL",
  "obs.sismos": "SISMOS",
  "obs.cargando": "Midiendo el planeta…",
  "obs.sindatos": "Sin datos en este instante",
  "obs.abrir": "ABRIR",
  "obs.pulso": "PULSO REAL",
  "obs.vuelos": "VUELOS EN EL AIRE",
  "obs.noticias": "NOTICIAS ESPACIALES",
  "obs.planeta": "PLANETA",
  "obs.eventos48h": "EVENTOS SÍSMICOS EN LA RED",
  "obs.salas": "SALAS",
  "obs.salasSub": "SALAS DE VIGILANCIA",
  "obs.salasTexto": "Cada sala abre como pestaña de cromo — el Observatorio entero a un toque.",
  "obs.salasTitulo": "LAS SALAS DE VIGILANCIA",
  "obs.abrirSala": "Abrir esta sala en una pestaña",
  "obs.vivo": "EN VIVO",
  "sec.inicio": "INICIO",
  "sec.juego": "JUEGO",
  "sec.mercado": "MERCADO",
  "sec.archivo": "ARCHIVO MUNDIAL",
  "sec.comando": "COMANDO",
  "sec.inteligencia": "INTELIGENCIA",
  "sec.emisora": "EMISORA",
  "sec.social": "SOCIAL",
  "sec.sistema": "SISTEMA",
  "sec.observatorio": "OBSERVATORIO",
  "sec.observatorio.desc": "Vigilancia total del planeta: centinela, espectro, frentes, GEOINT, cámaras, cielos, sismos, ciber y radar",
  "sec.estrategia": "ESTRATEGIA",
  "sec.estrategia.desc": "Simuladores y gran estrategia: el LABORATORIO DEL DESTINO (¿y si...? conectado al Espejo), RTS IMPERIO, enclaves, mercados, pronósticos, armería y operaciones",
  "gbar.ph": "Busca el mundo o investiga un problema…",
  "gbar.inv": "INVESTIGAR",
  "gbar.apps": "Aplicaciones de Vanguard",
  "gbar.cine": "Menú de Cine",
  "gbar.suerte": "Voy a tener suerte",
  "gbar.grupoGoog": "Conocimiento",
  "img.title": "IMÁGENES DE VANGUARD",
  "img.sub": "La búsqueda visual de la plataforma — fotos reales del mundo",
  "img.contador": "fotos reales servidas",
  "img.real": "REAL",
  "img.ph": "Busca una foto real: un lugar, un arma, una civilización…",
  "img.limpiar": "Limpiar búsqueda",
  "img.catTodo": "Todo",
  "img.catLugares": "Lugares",
  "img.catPoder": "Poder",
  "img.catArchivo": "Archivo",
  "img.catArmas": "Armas",
  "img.catCivil": "Civilizaciones",
  "img.resultados": "resultados",
  "img.reglacasa": "Fotos reales de la capa REAL del juego. La capa SIM (mundo Vanguard) usa las ilustraciones declaradas de la plataforma: aquí no hay ficción.",
  "img.sinresult": "Sin fotos para esa búsqueda — prueba con otro término",
  "img.cerrar": "Cerrar",
  "img.fuente": "Fuente",
  "img.verTierra": "Ver en Vanguard Earth",
  "img.explorar": "Explorar en Googles",
  "img.anterior": "Anterior",
  "img.siguiente": "Siguiente",
  "img.recompensa": "OJO FOTOGRÁFICO",
  "tv.tagline": "El mundo en pases verticales",
  "tv.parati": "Para ti",
  "tv.siguiendo": "Siguiendo",
  "tv.envivoTab": "En vivo",
  "tv.tendencias": "Tendencias de hoy",
  "tv.siguiente": "A continuación",
  "tv.volver": "Volver al feed",
  "tv.vistas": "visualizaciones",
  "tv.like": "Me gusta",
  "tv.no": "No es para mí",
  "tv.compartir": "Compartir",
  "tv.guardar": "Guardar",
  "tv.guardado": "Guardado",
  "tv.comentarios": "Comentarios",
  "tv.responder": "Responder",
  "tv.fijado": "fijado",
  "tv.hace": "hace",
  "tv.ahora": "ahora mismo",
  "tv.tu": "Tú",
  "tv.comentarioPh": "Añade un comentario del mundo…",
  "tv.publicar": "Publicar",
  "tv.comentarioOk": "Comentario publicado",
  "tv.shareOk": "Pase copiado — compártelo con tu unidad",
  "tv.guardadoOk": "Guardado en ver luego",
  "tv.quitadoOk": "Quitado de ver luego",
  "tv.suscribirse": "Suscribirse",
  "tv.suscrito": "Suscrito",
  "tv.suscritoA": "Suscrito a",
  "tv.desuscrito": "Suscripción retirada",
  "tv.suscriptores": "suscriptores",
  "tv.envivo": "EN VIVO",
  "tv.mirando": "mirando",
  "tv.proyectar": "Proyectar en sala",
  "tv.play": "Reproducir",
  "tv.pausa": "Pausar",
  "tv.sonidoOn": "Activar sonido",
  "tv.sonidoOff": "Silenciar",
  "tv.ant": "Pase anterior",
  "tv.sig": "Pase siguiente",
  "tv.pase": "Pase",
  "tv.ayudaTeclas": "↑ ↓ pase · L like · C comentarios · M sonido",
  "tv.verMas": "Ver más",
  "tv.verMenos": "Ver menos",
  "sec.oscsuro": "VERDAD CRUDA",
  "sec.oscsuro.desc": "Abusos documentados, incidentes, memorial y material fuerte con advertencia",
  "sec.hangar": "HANGAR",
  "sec.teatro3d": "VANGUARD 3D",
  "sec.teatro3d.desc": "#1 VANGUARD 3D: convierte cualquier lugar del mundo en teatro 3D/2D de guerra, vigila frentes en vivo e inspecciona uniformes, escuadrones y armas interactivas",
  "sec.novedades": "LO NUEVO 10X",
  "sec.novedades.desc": "Panel Lo Nuevo con links directos a todo lo recién añadido + 10 funciones interactivas de expansión en vivo",
  "sec.universo": "DAILY UNIVERSE",
  "sec.universo.desc": "Vanguard Credits, VANGUARD Collections (8 álbumes con cartas 3D mejorables), Marketplace ético y Base Personal",
  "sec.creadores": "CREADORES",
  "sec.hangar.desc": "Tu base 3D: camina entre puertas holográficas, tarot, detector de propaganda y diario",
  "sec.creadores.desc": "Todo lo sube la gente: estudios para cada sección (noticias, banderas, mapas, música, stickers), gobierno mundial, bolsa de monedas y armería real",
  "sec.inicio.desc": "Portada con noticias en vivo y menú de mundos",
  "sec.juego.desc": "Guerra, detective, Warsim, Age of Nations y Arcade",
  "sec.mercado.desc": "Exchange, apuestas, predicciones y espionaje — gana o pierde monedas",
  "sec.archivo.desc": "Enciclopedia, épocas, guerras históricas, figuras, biblioteca y tribunal",
  "sec.comando.desc": "Centro de operaciones diarias",
  "sec.inteligencia.desc": "GOOGLES, LA MENTE, IMÁGENES, el GRAFO MUNDIAL, EL ESPEJO, la MÁQUINA DEL TIEMPO, VANGUARD EARTH y los expedientes — el núcleo de conocimiento, con el pulso autónomo del mundo corriendo en vivo",
  "sec.emisora.desc": "EN VIVO mundial, Para Ti, GlobalVision, directos, estudio de video y memes",
  "sec.social.desc": "Crisis mundial, alianzas, salas, perfil y comunidad",
  "sec.sistema.desc": "Perfil, progreso, logros, tienda y ayuda",
  "footer.system": "SISTEMA OPERATIVO · CANAL ENCRIPTADO",
  "footer.menuKey": "menú",
  "holo.buscar": "BUSCAR",
  "holo.menu": "MENU",
  "holo.cuenta": "CUENTA",
  "holo.ajustes": "AJUSTES",
  "holo.nueva": "NUEVA",
  "holo.entrar": "TOCA PARA ENTRAR",
  "holo.salir": "SALIR DEL MUNDO",
  "holo.hintMundo": "TOCA UN PORTAL - ENTRA A UN MUNDO 3D",
  "footer.navKeys": "navegación",
  "footer.build": "251 países con bandera real · Atlas de banderas · Frentes tácticos · Editor de video · Divisas mundiales · Countryballs 2.0 · Multijugador con personajes-país · 8 idiomas · 9 Secciones · 61 Subtemas",
  "settings.sound": "Efectos de sonido",
  "settings.soundDesc": "Pitidos y alertas del comando",
  "settings.alias": "Alias del agente",
  "mp.title": "Multijugador online",
  "mp.war": "GUERRA",
  "mp.duel": "DUELO",
  "mp.ranking": "RANKING",
  "mp.liveBadge": "EN VIVO · :3003",
  "mp.reconnectBadge": "RECONECTANDO · toca para reintentar",
  "god.title": "VISTA DIOS",
  "god.subtitle": "Observación omnisciente del sistema — guerra mundial, salas y planeta en un solo ojo",
  "god.live": "EN VIVO",
  "god.offline": "SIN SEÑAL",
  "god.stat.fase": "Fase",
  "god.stat.ronda": "Ronda",
  "god.stat.operadores": "Operadores",
  "god.stat.bots": "Bots",
  "god.stat.batallas": "Batallas",
  "god.stat.mapa": "ocupados",
  "god.stat.conectados": "Conectados",
  "god.fase.LOBBY": "RECLUTAMIENTO",
  "god.fase.REINFORCE": "DESPLIEGUE",
  "god.fase.WAR": "GUERRA TOTAL",
  "god.fase.ENDED": "FINALIZADA",
  "god.map.title": "MAPA OMNISCIENTE — MUNDO DE GUERRA",
  "god.map.neutral": "neutral",
  "god.map.batalla": "Última batalla",
  "god.map.capturado": "territorio capturado",
  "god.feed.title": "FEED GLOBAL — TODAS LAS SALAS",
  "god.feed.vacio": "Esperando señal de las salas...",
  "god.feed.sim": "SIM",
  "god.scan.title": "ESCÁNER PLANETARIO — CONFLICTOS REALES",
  "god.scan.vacio": "Sin señal en este canal",
  "god.streams.title": "DIRECTOS OBSERVADOS",
  "god.note": "La Vista Dios lo observa todo — ningún dato se esconde al ojo del sistema.",
  "god.vista.mapa": "MAPA 2D",
  "god.vista.globo": "GLOBO 3D",
  "god.map3d.title": "GLOBO 3D — UNIDADES MILITARES",
  "god.unidad.avion": "Aviones",
  "god.unidad.tanque": "Blindados",
  "god.unidad.soldado": "Infantería",
  "god.unidades.hint": "arrastra: girar · pellizca: zoom · toca una unidad: acercar",
  "god.volar.frente": "VOLAR AL FRENTE",
  "rt.conectado": "DIRECTO",
  "rt.conectando": "CONECTANDO…",
  "rt.recuperando": "RECONECTANDO…",
  "rt.despertando": "DESPIERTA SERVIDOR · ~1 MIN",
  "mp.maintenance": "SERVIDOR EN MANTENIMIENTO · reintentos automáticos cada 5s · tu progreso está a salvo",
  "mp.waitingRoom": "SALA DE ESPERA",
  "mp.warRound": "RONDA {r} · GUERRA",
  "mp.players": "jugador",
  "mp.playersPl": "jugadores",
  "mp.ais": "IA",
  "mp.aisPl": "IAs",
  "mp.recruited": "RECLUTADOS",
  "mp.character": "PERSONAJE DE PAÍS",
  "mp.characterDesc": "Elige tu countryball: te representa en la sala, el chat y la guerra",
  "mp.characterSet": "Personaje activo",
  "mp.characterNow": "Tu personaje",
  "mp.roundLabel": "RONDA",
  "mp.reinforce": "REFUERZOS",
  "mp.warPhase": "GUERRA",
  "mp.ended": "FINAL",
  "mp.lobby": "LOBBY",
  "mp.reserves": "reservas",
  "mp.deployAll": "Desplegar todo",
  "mp.attack": "ASALTAR",
  "mp.claim": "Reclamar",
  "mp.quickMatch": "PARTIDA RÁPIDA",
  "mp.rematch": "REVANCHA",
  "mp.winner": "GANA LA PARTIDA",
  "mp.sendMsg": "Enviar mensaje",
  "mp.chatPh": "Habla a tus aliados...",
  "mp.warChat": "CHAT DE GUERRA",
  "mp.log": "BITÁCORA",
  "mp.standings": "COMANDANTES",
  "mp.worldConquered": "ha dominado el mundo",
  "mp.you": "TÚ",
  "mp.youTag": "es tu imperio",
  "news.auto": "AUTO",
  "news.autoOn": "Noticias refrescándose solas cada 60s",
  "news.updated": "Actualizado",
  "god.militar": "MILITAR 3D",
  "tutorial.replay": "VER TUTORIAL",
  "tutorial.title": "MANUAL DEL COMANDANTE",
  "tutorial.skip": "Saltar",
  "tutorial.next": "Siguiente",
  "tutorial.back": "Atrás",
  "tutorial.done": "A COMANDAR",
  "tutorial.go": "IR ALLÁ",
  "tutorial.step": "Paso {n} de {total}",
  "tutorial.s1.t": "BIENVENIDO A VANGUARD",
  "tutorial.s1.b": "La plataforma mundial de conflictos: noticias reales, guerra multijugador en vivo, mercado y comunidad. Todo gratis y en tu idioma. Este manual te enseña todo en 10 pasos.",
  "tutorial.s2.t": "NAVEGA COMO UN GENERAL",
  "tutorial.s2.b": "Arriba tienes las 9 secciones: INICIO, JUEGO, MERCADO, ARCHIVO, COMANDO, INTELIGENCIA, EMISORA, SOCIAL y SISTEMA. Toca MENÚ para ver los 61 subtemas. En PC: M abre el menú y 1-9 salta de sección.",
  "tutorial.s3.t": "EL MAPA MILITAR 3D",
  "tutorial.s3.b": "En INTELIGENCIA → Mapa mundial o Vista Dios: gira el globo satelital y verás aviones, tanques e infantería de cada imperio en vivo. Toca una unidad o un país y la cámara vuela hasta él.",
  "tutorial.s4.t": "LA GUERRA MUNDIAL",
  "tutorial.s4.b": "En JUEGO → Mundo de Guerra elige tu país, despliega tropas y conquista los 42 territorios contra humanos y bots en tiempo real. En Multijugador también hay duelos y ranking.",
  "tutorial.s5.t": "GANA MONEDAS",
  "tutorial.s5.b": "En MERCADO: bolsa geopolítica que se mueve sola, apuestas de guerra, BetNación, predicciones y espionaje. Compra barato, vende caro, apuesta con cabeza.",
  "tutorial.s6.t": "JUEGOS Y RETOS",
  "tutorial.s6.b": "Dron Strike 3D, Detective Nación, Quiz, Age of Nations, Arcade y Warsim. Todo da monedas, XP y logros. Las misiones diarias pagan bonus.",
  "tutorial.s7.t": "CREA TUS MUNDOS",
  "tutorial.s7.b": "En CREADORES la comunidad manda: estudio de memes, banderas, mapas de Google, música, gobierno mundial y tu propia moneda. Lo que subes lo ve todo el planeta.",
  "tutorial.s8.t": "COMUNIDAD GLOBAL",
  "tutorial.s8.b": "En SOCIAL: salas de chat, foros, alianzas, amigos, torneos y crisis mundial. Haz aliados: aquí nadie conquista solo.",
  "tutorial.s9.t": "HABLA TU IDIOMA",
  "tutorial.s9.b": "VANGUARD habla 8 idiomas: español, inglés, portugués, francés, alemán, italiano, ruso y chino. Toca el globo del header para cambiarlos al instante.",
  "tutorial.s10.t": "SIEMPRE EN DIRECTO",
  "tutorial.s10.b": "El semáforo junto al reloj muestra la conexión con el servidor: verde = en vivo. Si tu red se corta, VANGUARD se reconecta solo y tu progreso nunca se pierde. Bienvenido al mando.",
  "regreso.bannerTitulo": "EL MUNDO CAMBIÓ",
  "regreso.bannerCuerpo": "cambios desde tu última visita",
  "regreso.bannerBoton": "VER INFORME DE REGRESO",
  "regreso.cerrar": "Cerrar",
  "regreso.informeTitulo": "INFORME DE REGRESO",
  "regreso.cambios": "cambios",
  "regreso.primeraVisita": "PRIMERA VISITA",
  "regreso.ultimaVisita": "última visita",
  "regreso.visitas": "visitas",
  "regreso.pulsos": "PULSOS DEL MUNDO",
  "regreso.pulsosEscaneados": "pulsos escaneados:",
  "regreso.riesgoMedio": "riesgo medio:",
  "regreso.sinPulsos": "El mundo está quieto en tu ventana — sin pulsos nuevos desde tu última visita.",
  "regreso.noticias": "NOTICIAS REALES · FUENTE VERIFICABLE",
  "regreso.noticiasNota": "cada noticia con su fuente y su fecha",
  "regreso.sinNoticias": "Sin noticias nuevas desde tu última visita.",
  "regreso.rotaron": "ROTARON HOY",
  "regreso.rotaronNota": "el contenido que cambia cada día",
  "regreso.retoCreador": "Reto del creador con bonus",
  "regreso.retoCreadorNota": "publica hoy y cobra el bonus del día",
  "regreso.pie": "VANGUARD te dice qué cambió — con fechas y fuentes. Sin urgencia falsa: si no cambió nada, te lo decimos igual de claro.",
  "analista.nivel": "NIVEL",
  "analista.de": "DE ANALISTA",
  "analista.siguiente": "siguiente rango",
  "analista.notaReal": "Todo aquí es real: los expedientes que abriste, las simulaciones que corriste, las obras que publicaste. Nada se infla.",
  "analista.retos": "RETOS SEMANALES DE INVESTIGACIÓN",
  "analista.cierra": "CIERRA EN",
  "analista.reclamar": "RECLAMAR",
  "analista.insignias": "INSIGNIAS",
  "analista.irExped": "ARCHIVO SECRETO",
  "analista.irLab": "LABORATORIO",
  "analista.irMente": "LA MENTE",
  "analista.irCrea": "ESTUDIO COMUNITARIO",
  "analista.pie": "El progreso tiene sentido: cada insignia cuenta lo que hiciste, no lo que prometiste.",
  "escen.explora": "EXPLORA",
  "escen.comenta": "COMENTA",
  "escen.mejora": "MEJORA",
  "escen.top": "TOP",
  "escen.recientes": "RECIENTES",
  "escen.vacioTitulo": "Aún no hay escenarios compartidos",
  "escen.vacioCuerpo": "Corre una simulación en el Laboratorio del Destino y sé el primero en compartir su ¿Y SI...?",
  "escen.irLab": "ABRIR EL LABORATORIO",
  "escen.dia": "día",
  "escen.reproducido": "SIMULACIÓN REPRODUCIDA",
  "escen.frente": "frente",
  "escen.bajas": "bajas",
  "escen.duracion": "duración",
  "escen.escalada": "escalada",
  "escen.simular": "SIMULAR",
  "escen.comentar": "COMENTAR",
  "escen.mejorar": "MEJORAR",
  "escen.comentarioFrase": "Escribe tu análisis del escenario…",
  "escen.enviar": "Enviar",
  "escen.sinComentarios": "Sé el primero en comentar este escenario.",
  "escen.comentarios": "comentarios",
  "obras.famaTitulo": "PASEO DE LA FAMA",
  "obras.famaSub": "me gusta ×3 + jugadas ×2 + obras ×5 — la fama explicable",
  "obras.famaVacia": "La vitrina está empezando — publica la primera obra y el podio es tuyo",
  "obras.senTitulo": "SEÑALES EN TUS OBRAS",
  "obras.senVacio": "Tus obras están tranquilas — la comunidad vuelve pronto",
  "obras.pideCuenta": "Firma con tu pasaporte y las señales de tus obras te encuentran aquí",
  "obras.pideCuentaMotivo": "Las señales de tus obras (me gusta y comentarios) solo llegan a una cuenta firmada — crea tu pasaporte gratis.",
  "obras.pideCuentaCta": "CREAR PASAPORTE",
  "obras.vistas": "MARCAR VISTAS",
  "obras.todo": "TODO",
  "obras.sortRec": "RECIENTES",
  "obras.sortMg": "MÁS ME GUSTA",
  "obras.sortJug": "MÁS JUGADAS",
  "obras.sortVal": "MEJOR VALORADAS",
  "obras.vaciaFiltro": "Todavía no hay obras de este tipo en la vitrina",
  "obras.vaciaCuerpo": "Crea la primera desde el Taller, el Laboratorio o el Estudio — aparecerá aquí al instante",
  "obras.jugar": "JUGAR",
  "obras.cerrarJuego": "CERRAR",
  "obras.remezclar": "REMEZCLAR",
  "obras.legacy": "HTML",
  "obras.jugadas": "jugadas",
  "obras.verVideo": "VER VIDEO",
  "obras.opinar": "EL AGENTE EVALÚA",
  "obras.opinando": "LA MENTE LEE...",
  "obras.opinada": "La mente ya dejó su veredicto en esta obra",
  "obras.opinaHecha": "VEREDICTO PUBLICADO",
  "obras.opinaFallo": "La mente no pudo leer la obra — intenta de nuevo",
  "obras.firmaMente": "EVALUACIÓN DE MENTE·VANGUARD",
  "obras.copiado": "Obra copiada al portapapeles",
  "obras.reportar": "REPORTAR",
  "obras.reportada": "Obra reportada — el agente moderador la re-analiza ahora",
  "obras.eliminada": "La obra fue eliminada por el agente moderador",
  "obras.comHecho": "Comentario publicado",
  "obras.yaVotada": "Ya habías votado en esta encuesta",
  "obras.votoHecho": "Voto contado",
  "obras.simFallo": "No se pudo reproducir el escenario",
  "obras.juegoExterno": "Este juego corre en un enlace externo — la vitrina solo muestra obras internas",
  "obras.pie": "LA VITRINA — cada obra se juega, se comenta, se remezcla y se celebra. Crear aquí es exponer, no gritar al vacío.",
  "escen.pie": "El motor es determinista: todos ven la misma guerra. Comparte el tuyo desde el Laboratorio y deja que otros lo mejoren.",

  "earth.explorar": "EXPLORAR",
  "earth.lugares": "LUGARES",
  "earth.recorridos": "RECORRIDOS",
  "earth.comparar": "COMPARAR",
  "earth.historia": "HISTORIA",
  "earth.buscar": "Buscar un país…",
  "earth.modoBajo": "APARATO LIGERO · PLANA POR DEFECTO",
  "earth.modoCompleto": "APARATO COMPLETO",
  "worlds.titulo": "El mundo vivo",
  "worlds.subtitulo": "Cinco mundos explorables, un planeta real",
  "worlds.cifraZonas": "mundos",
  "worlds.cifraLugares": "lugares",
  "worlds.cifraExperiencias": "experiencias",
  "worlds.ariaGlobo": "Globo 3D de los mundos de VANGUARD",
  "worlds.acercar": "Acercar",
  "worlds.alejar": "Alejar",
  "worlds.girar": "Girar",
  "worlds.modo3d": "3D",
  "worlds.modo2d": "2D",
  "worlds.mundos": "Mundos",
  "worlds.cerrar": "Cerrar",
  "worlds.todosLosMundos": "Todos los mundos",
  "worlds.fichaLugar": "Ficha del lugar",
  "worlds.lugaresDeZona": "Lugares del mundo",
  "worlds.lugares": "Lugares",
  "worlds.buscar": "Buscar lugar o país…",
  "worlds.sinResultados": "Sin resultados",
  "worlds.capas": "Capas",
  "worlds.cobertura": "{conDato} con dato · {conPoligono} con polígono",
  "worlds.experiencias": "Experiencias de Vanguard",
  "worlds.plano": "Plano 2D de los mundos de VANGUARD",
  "worlds.planoLeyenda": "Cada punto es un lugar real; sellícalo para su ficha. Las líneas son las fronteras reales de país.",
  "worlds.contexto": "Navegación del mundo",
  "worlds.esc": "Esc para volver",
  "worlds.reiniciar": "Reiniciar vista",
  "worlds.pantalla": "Pantalla completa",
  "worlds.salirPantalla": "Salir de pantalla completa",
  "worlds.resultados": "{cuenta} resultados",
  "worlds.expPlural": "experiencias",
  "worlds.en": "en",
  // v442.0 · LOS SÍMBOLOS VIVOS — la sala de los signos y su lenguaje
  "simbolos.sello": "Identidad · Los signos de la casa",
  "simbolos.titulo": "La sala de los símbolos",
  "simbolos.sumario":
    "Cada módulo y cada sala tiene un signo propio, dibujado por código y único. Y el signo vive: respira, echa chispas de interrogación, echa el signo de la ira o despierta con energía y con los ojos mirando a los lados.",
  "simbolos.granojo": "El gran ojo de Vanguard",
  "simbolos.granojoTxt":
    "El signo de la casa entera. Ahora mismo está {estado}: los cuatro módulos y las salas que verás debajo respiran con él. Cuando algo importante pasa, el ojo tiembla, echa un anillo de energía, cambia de posición y mira a los lados.",
  "simbolos.modulos": "Los cuatro módulos, vivos",
  "simbolos.salas": "Las salas, cada una con su propio signo",
  "simbolos.estados": "Los cuatro humores de un signo",
  "simbolos.estado.calma": "Calma",
  "simbolos.estado.calmaTxt": "Nada pasa: el signo respira, lento y quieto, sin ruido.",
  "simbolos.estado.reciente": "Reciente",
  "simbolos.estado.recienteTxt": "Nunca has entrado o acaba de actualizarse: saltan chispas de signos de interrogación alrededor del signo.",
  "simbolos.estado.ira": "Ira",
  "simbolos.estado.iraTxt": "Queda una tarea empezada sin terminar dentro del módulo: el signo tiembla, se tiñe de rojo y echa el rayo de la ira.",
  "simbolos.estado.importante": "Importante",
  "simbolos.estado.importanteTxt": "Pasa algo: el signo tiembla suave, echa un anillo de energía, cambia de posición y los ojos de Vanguard miran a los lados.",
  "simbolos.portada.titulo": "Los signos de la casa tienen vida",
  "simbolos.portada.sub":
    "Cuatro signos únicos, dibujados por código, que respiran contigo: chispas de «?» en lo que nunca entraste, el signo de la ira donde dejaste una tarea a medias y fuego cuando la casa tiene algo que decir.",
  "simbolos.portada.cta": "La sala de los símbolos",
  "simbolos.volver": "El orden de batalla",
};


// ===================== v193.0 LA CASA LIGERA — DICCIONARIOS DIFERIDOS =====
// El bundle inicial solo lleva ES (el idioma de la Casa). Los otros 7
// idiomas viven en src/lib/i18n/lang-*.ts y bajan SOLO si el agente los
// elige — el arranque pesa ~85 KB menos y la cortina se levanta antes.
// Mientras el diccionario viaja, translate() cae a es (fallback intacto)
// y al llegar se avisa con dicVersion para repintar sin recargar nada.
const DICTS: { es: Dict } & Partial<Record<Lang, Dict>> = { es: ES };

const CARGADORES: Record<Exclude<Lang, "es">, () => Promise<{ default: Dict }>> = {
  en: () => import("./i18n/lang-en"),
  pt: () => import("./i18n/lang-pt"),
  fr: () => import("./i18n/lang-fr"),
  de: () => import("./i18n/lang-de"),
  it: () => import("./i18n/lang-it"),
  ru: () => import("./i18n/lang-ru"),
  zh: () => import("./i18n/lang-zh"),
};

const enVuelo = new Map<Lang, Promise<void>>();

/** Trae el diccionario del idioma si falta; al llegar repinta (dicVersion). */
export function asegurarDiccionario(lang: Lang): void {
  try {
    if (lang === "es" || DICTS[lang] || enVuelo.has(lang)) return;
    const vuelo = CARGADORES[lang as Exclude<Lang, "es">]()
      .then((m) => {
        DICTS[lang] = m.default;
        enVuelo.delete(lang);
        try { useLangStore.setState({ dicVersion: Date.now() }); } catch { /* sin store aún */ }
      })
      .catch(() => { enVuelo.delete(lang); /* reintento en el próximo uso */ });
    enVuelo.set(lang, vuelo);
  } catch {
    /* el idioma jamás tumba la página */
  }
}

// ===================== API PÚBLICA =====================

/** Devuelve la traducción de una clave con fallback: lang -> es -> clave */
export function translate(lang: Lang, key: string, vars?: Record<string, string | number>): string {
  let s = DICTS[lang]?.[key] ?? DICTS.es[key] ?? key;
  if (vars) {
    for (const [k, v] of Object.entries(vars)) s = s.replaceAll(`{${k}}`, String(v));
  }
  return s;
}

/** Etiqueta del tab (subtema) en el idioma dado — fallback a español */
export function tabLabel(lang: Lang, key: string, fallback: string): string {
  return TAB_LABELS[lang]?.[key] ?? TAB_LABELS.es?.[key] ?? fallback;
}

/** Hook principal: t(clave, vars) ya vinculado al idioma del store.
 *  Puerta mounted: SSR y primer render usan "es" (sin hydration mismatch),
 *  el idioma elegido se aplica justo tras montar. */
export function useT() {
  const lang = useLangStore((s) => s.lang);
  const dicVersion = useLangStore((s) => s.dicVersion);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const effective = mounted ? lang : "es";
  // v437.0 · EL <html lang> NO SE QUEDA ATRÁS. Antes solo cambiaba al pulsar un
  // selector: si el piloto entraba con «en» guardado, el documento seguía
  // diciendo «es» y con él la boca (idiomaActual() cae al <html lang>). Ahora
  // acompaña al idioma efectivo en cada montaje y en cada cambio.
  useEffect(() => {
    try {
      if (typeof document !== "undefined" && document.documentElement.lang !== effective) {
        document.documentElement.lang = effective;
      }
    } catch {
      /* sin documento no hay nada que anunciar */
    }
  }, [effective]);

  // v193.0: si el idioma elegido no es es, su diccionario diferido se trae
  // aquí (una sola vez); al aterrizar, dicVersion repinta los textos.
  useEffect(() => {
    if (effective !== "es") asegurarDiccionario(effective);
  }, [effective]);
  return useMemo(() => {
    const t = (key: string, vars?: Record<string, string | number>) => translate(effective, key, vars);
    return { t, lang: effective, setLang: useLangStore.getState().setLang };
  }, [effective, dicVersion]);
}
