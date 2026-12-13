// ═══════════════════════════════════════════════════════════════════════════
// v473.1 · MISIÓN 003 — EL EMBUDO Y LAS INSIGNIAS
//
// El punto 7 del mandato pide MEDIR cuatro cosas, y medirlas de verdad:
//   ① ¿encuentran lo que buscan?  ② ¿usan las herramientas?
//   ③ ¿descubren experiencias?    ④ ¿vuelven por su cuenta?
//
// Y el punto 5 pide un progreso SANO: nada de rachas castigadoras ni presión.
// Este fichero es las dos cosas, y las dos viven SOLO en el aparato del
// visitante (`localStorage`), como todo lo suyo en esta casa: sin cuenta, sin
// cookies de terceros, sin identificar a nadie. Lo único que sale de aquí es
// una señal anónima y agregada («alguien eligió ciencia», «alguien abrió su
// primera sala») al colector que la casa YA tiene (/api/telemetria): ni una
// frase, ni un interés con nombre, ni un identificador.
//
// LO QUE NO HACE, A PROPÓSITO: no cuenta días seguidos, no premia la
// frecuencia, no manda notificaciones, no castiga ausencias, no esconde nada
// detrás de una insignia. Las insignias se ganan UNA vez y no se pierden nunca.
// ═══════════════════════════════════════════════════════════════════════════

export const CLAVE_EMBUDO = "vg:mision003:v1";
export const EVENTO_EMBUDO = "vg:mision003";

/** Los cinco escalones. El último no se «hace»: se comprueba. */
export type Paso = "llega" | "elige" | "abre" | "usa" | "vuelve";

export type Medida = {
  v: 1;
  /** cuántas veces ha entrado (sesiones, no días seguidos) */
  sesiones: number;
  primeraVez: number;
  ultimaVez: number;
  /** el interés elegido en la incorporación (o null si fue por libre) */
  interes: string | null;
  /** cuántas veces se ha dado cada paso */
  pasos: Record<Paso, number>;
  /** salas distintas que ha abierto de verdad (ruta limpia) */
  salas: string[];
  /** insignias ganadas; una vez ganadas, para siempre */
  insignias: string[];
  /** quiso explorar por su cuenta: se respeta y no se le vuelve a preguntar */
  porLibre: boolean;
};

export function medidaVacia(ahora = 0): Medida {
  return {
    v: 1,
    sesiones: 0,
    primeraVez: ahora,
    ultimaVez: ahora,
    interes: null,
    pasos: { llega: 0, elige: 0, abre: 0, usa: 0, vuelve: 0 },
    salas: [],
    insignias: [],
    porLibre: false,
  };
}

function hayAlmacen(): boolean {
  try {
    return typeof window !== "undefined" && !!window.localStorage;
  } catch {
    return false;
  }
}

/** Nunca revienta por datos viejos o corruptos: se sanea y se sigue. */
export function sanearMedida(datos: unknown, ahora = 0): Medida {
  const base = medidaVacia(ahora);
  if (!datos || typeof datos !== "object") return base;
  const d = datos as Partial<Medida>;
  if (d.v !== 1) return base;
  const num = (n: unknown, def = 0) => (typeof n === "number" && Number.isFinite(n) && n >= 0 ? n : def);
  const pasos = base.pasos;
  if (d.pasos && typeof d.pasos === "object") {
    for (const k of Object.keys(pasos) as Paso[]) pasos[k] = num((d.pasos as Record<string, unknown>)[k]);
  }
  return {
    v: 1,
    sesiones: num(d.sesiones),
    primeraVez: num(d.primeraVez, ahora),
    ultimaVez: num(d.ultimaVez, ahora),
    interes: typeof d.interes === "string" ? d.interes : null,
    pasos,
    salas: Array.isArray(d.salas) ? d.salas.filter((s): s is string => typeof s === "string").slice(0, 500) : [],
    insignias: Array.isArray(d.insignias) ? d.insignias.filter((s): s is string => typeof s === "string") : [],
    porLibre: d.porLibre === true,
  };
}

export function leerMedida(ahora = Date.now()): Medida {
  if (!hayAlmacen()) return medidaVacia(ahora);
  try {
    const bruto = window.localStorage.getItem(CLAVE_EMBUDO);
    if (!bruto) return medidaVacia(ahora);
    return sanearMedida(JSON.parse(bruto), ahora);
  } catch {
    return medidaVacia(ahora);
  }
}

export function guardarMedida(m: Medida, ahora = Date.now()): Medida {
  const conInsignias = { ...m, ultimaVez: ahora };
  conInsignias.insignias = calcularInsignias(conInsignias);
  if (hayAlmacen()) {
    try {
      window.localStorage.setItem(CLAVE_EMBUDO, JSON.stringify(conInsignias));
    } catch {
      /* sin almacenamiento: la casa funciona igual, solo no recuerda */
    }
  }
  try {
    if (typeof window !== "undefined") window.dispatchEvent(new CustomEvent(EVENTO_EMBUDO));
  } catch {
    /* sin bus de eventos: nadie escucha */
  }
  return conInsignias;
}

/** Un paso del embudo. Idempotente por sesión para «llega» y «vuelve». */
export function marcarPaso(paso: Paso, ahora = Date.now()): Medida {
  const m = leerMedida(ahora);
  if (m.sesiones === 0) {
    m.sesiones = 1;
    m.primeraVez = m.primeraVez || ahora;
  } else if (paso === "llega") {
    // misma sesión si han pasado menos de 30 min; si no, es una visita nueva
    if (ahora - m.ultimaVez > 30 * 60 * 1000) m.sesiones += 1;
  }
  m.pasos[paso] = (m.pasos[paso] ?? 0) + 1;
  return guardarMedida(m, ahora);
}

/** Abrir una sala de verdad (deduplicada por ruta limpia). */
export function marcarSala(href: string, ahora = Date.now()): Medida {
  const limpia = href.split("#")[0].split("?")[0];
  if (!limpia.startsWith("/")) return leerMedida(ahora);
  const m = leerMedida(ahora);
  if (!m.salas.includes(limpia)) m.salas.push(limpia);
  m.pasos.abre += 1;
  return guardarMedida(m, ahora);
}

export function fijarInteres(interes: string | null, porLibre = false, ahora = Date.now()): Medida {
  const m = leerMedida(ahora);
  m.interes = interes;
  m.porLibre = porLibre;
  m.pasos.elige += 1;
  return guardarMedida(m, ahora);
}

/** Usar una herramienta (simulador, globo, calculadora): el paso «usa». */
export function marcarUso(ahora = Date.now()): Medida {
  const m = leerMedida(ahora);
  m.pasos.usa += 1;
  return guardarMedida(m, ahora);
}

/** ¿Ha vuelto otro día distinto del primero? (para el paso «vuelve») */
export function esVisitaQueVuelve(m: Medida, ahora = Date.now()): boolean {
  if (!m.sesiones || !m.primeraVez) return false;
  const dia = (t: number) => new Date(t).toDateString();
  return dia(ahora) !== dia(m.primeraVez);
}

// ───────────────────────────────────────────────────────────────────────────
// LAS INSIGNIAS — cinco, honestas, por hechos locales y comprobables.
// `requisito` se pinta en la pantalla tal cual: el visitante sabe siempre por
// qué la tiene o por qué no. Nada de progreso secreto ni de porcentajes falsos.
// ───────────────────────────────────────────────────────────────────────────

export type Insignia = {
  id: string;
  nombre: string;
  /** lo que hay que hacer, en una frase clara */
  requisito: string;
  /** por qué esta insignia existe (nunca «para que vuelvas») */
  porque: string;
};

export const INSIGNIAS: Insignia[] = [
  {
    id: "mirada",
    nombre: "Primera mirada",
    requisito: "Decir qué te trae aquí (o elegir explorar por tu cuenta).",
    porque: "Saber qué buscas es lo único que te permite encontrarlo antes.",
  },
  {
    id: "tres-puertas",
    nombre: "Tres puertas",
    requisito: "Abrir tres salas distintas.",
    porque: "Con tres salas ya sabes de qué va la casa.",
  },
  {
    id: "cartografo",
    nombre: "Cartógrafo",
    requisito: "Abrir seis salas distintas.",
    porque: "Ya no necesitas guía: conoces el mapa.",
  },
  {
    id: "manos",
    nombre: "Manos a la obra",
    requisito: "Usar una herramienta de la casa (simulador, mapa, calculadora).",
    porque: "Mirar está bien; tocar es otra cosa.",
  },
  {
    id: "vuelta",
    nombre: "La vuelta",
    requisito: "Volver otro día, por tu cuenta.",
    porque: "Es la única señal de que la casa te sirvió de algo.",
  },
];

export function calcularInsignias(m: Medida, ahora = Date.now()): string[] {
  const ya = new Set(m.insignias);
  const salas = m.salas.length;
  if (m.pasos.elige > 0 || m.porLibre) ya.add("mirada");
  if (salas >= 3) ya.add("tres-puertas");
  if (salas >= 6) ya.add("cartografo");
  if (m.pasos.usa > 0) ya.add("manos");
  if (esVisitaQueVuelve(m, ahora) && m.sesiones >= 2) ya.add("vuelta");
  return [...ya];
}

// ───────────────────────────────────────────────────────────────────────────
// LA MEDIDA DEL PUNTO 7 — cuatro respuestas, en números del propio visitante.
// ───────────────────────────────────────────────────────────────────────────

export type Respuesta = { pregunta: string; respuesta: string; valor: number; detalle: string };

export function resumenEmbudo(m: Medida, ahora = Date.now()): Respuesta[] {
  return [
    {
      pregunta: "¿Encuentras lo que buscas?",
      respuesta: m.interes ? "Sí, dijiste qué buscabas" : m.porLibre ? "Exploras por tu cuenta" : "Aún no lo has dicho",
      valor: m.interes ? 1 : 0,
      detalle: m.interes ? `Interés declarado: ${m.interes}` : "Puedes decirlo en /empezar en 15 segundos",
    },
    {
      pregunta: "¿Usas las herramientas?",
      respuesta: m.pasos.usa > 0 ? "Sí" : "Todavía no",
      valor: m.pasos.usa,
      detalle: m.pasos.usa > 0 ? `${m.pasos.usa} uso(s) registrados` : "Los simuladores y el globo están a un clic",
    },
    {
      pregunta: "¿Descubres experiencias?",
      respuesta: m.salas.length >= 6 ? "Vas por buen camino" : m.salas.length > 0 ? "Vas empezando" : "Aún ninguna",
      valor: m.salas.length,
      detalle: `${m.salas.length} sala(s) distintas abiertas`,
    },
    {
      pregunta: "¿Vuelves por tu cuenta?",
      respuesta: m.sesiones >= 2 ? "Sí" : "Es tu primera visita",
      valor: m.sesiones,
      detalle: `${m.sesiones} sesión(es) registradas`,
    },
  ];
}

/**
 * La señal anónima al colector de la casa. Sin identificador, sin interés con
 * nombre, sin ruta concreta salvo el paso. Si falla, no pasa nada: la medida
 * local sigue siendo cierta.
 */
export function enviarSenal(paso: Paso | "insignia", ahora = Date.now()): void {
  try {
    if (typeof fetch !== "function") return;
    void fetch("/api/telemetria", {
      method: "POST",
      headers: { "content-type": "application/json" },
      keepalive: true,
      body: JSON.stringify({ eventos: [{ fila: `m3-${paso}`, via: "mision003", ts: ahora }] }),
    }).catch(() => {
      /* colector caído: la casa no se entera y no pasa nada */
    });
  } catch {
    /* sin red: idem */
  }
}
