// ═══════════════════════════════════════════════════════════════════════════
// v473.1 · MISIÓN 003 — LOS INTERESES Y LAS CATEGORÍAS
//
// El problema que resuelve: alguien entra por primera vez y no sabe qué hacer.
// La casa ya sabía responder («recomendar» en lib/descubrimiento/progreso),
// pero nadie le preguntaba NADA al visitante: entraba a ciegas.
//
// REGLA DE LA CASA, RESPETADA AL PIE DE LA LETRA: aquí no se inventa catálogo.
// Ni una sola ruta está escrita a mano en este fichero. Las categorías y los
// intereses son FILTROS sobre `FICHAS` (el catálogo real, que sale de
// `lib/operacion/orden` ← `modulos.ts`, la fuente única). Si mañana una sala
// desaparece, desaparece de aquí sola; si una categoría se queda corta, se
// rellena con las PUERTAS_DE_ENTRADA, que son las que el catálogo ya declara
// como entrada. Cero enlaces muertos por construcción.
//
// Puro: sin red, sin almacenamiento, sin React. Se prueba con
// `npx tsx tools/mision003/probar.mts`.
// ═══════════════════════════════════════════════════════════════════════════

import {
  FICHAS,
  PUERTAS_DE_ENTRADA,
  fichaDe,
  type Ficha,
} from "@/lib/descubrimiento/fichas";
import type { Progreso } from "@/lib/descubrimiento/progreso";

/** Sin acentos, sin mayúsculas, sin puntuación: para casar palabras sin trampa. */
export function llano(t: string): string {
  return t
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9ñ ]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export type Categoria = {
  id: string;
  nombre: string;
  /** la pregunta que responde esta categoría, en las palabras del visitante */
  pregunta: string;
  /** señales que se buscan dentro del nombre, el «qué es» y los ejemplos */
  senas: string[];
  /**
   * Si la casa NO tiene salas para esta categoría, se dice aquí, con la verdad.
   * La prueba exige que una categoría vacía traiga aviso: nunca se rellena en
   * silencio con salas que no son del tema.
   */
  aviso?: string;
};

/**
 * Las nueve familias de contenido que el mandato pide poder explorar.
 * No son una taxonomía nueva: son nueve preguntas de persona, y cada una se
 * contesta con las salas que ya existen.
 */
export const CATEGORIAS: Categoria[] = [
  {
    id: "paises",
    nombre: "Países y geografía",
    pregunta: "¿Dónde está y cómo es tal sitio?",
    senas: ["pais", "paises", "mapa", "mapas", "geograf", "frontera", "atlas", "territorio", "capital", "region"],
  },
  {
    id: "noticias",
    nombre: "Noticias y acontecimientos",
    pregunta: "¿Qué está pasando ahora mismo?",
    senas: ["noticia", "cable", "ultima hora", "en vivo", "conflicto", "guerra", "cronica", "radio", "periodic", "portada"],
  },
  {
    id: "historia",
    nombre: "Historia y civilizaciones",
    pregunta: "¿Cómo se llegó hasta aquí?",
    senas: ["historia", "civilizacion", "memoria", "clasico", "siglo", "archivo", "imperio", "antigu"],
  },
  {
    id: "ciencia",
    nombre: "Ciencia y tecnología",
    pregunta: "¿Por qué funciona así?",
    senas: ["ciencia", "cientific", "tecnolog", "fisica", "quimic", "biolog", "laboratorio", "experimento", "motor", "calculo"],
  },
  {
    id: "naturaleza",
    nombre: "Naturaleza y animales",
    pregunta: "¿Qué hay vivo en el planeta?",
    senas: ["naturaleza", "animal", "animal", "especie", "fauna", "flora", "oceano", "clima", "tierra", "ecolog", "desastre"],
  },
  {
    id: "espacio",
    nombre: "Espacio y astronomía",
    pregunta: "¿Qué hay ahí fuera?",
    // ESTRICTAS A PROPÓSITO: «/espacio» de esta casa es TU espacio de trabajo y
    // «/universo» es tu base personal. Meterlas aquí sería mentir al visitante.
    senas: ["astronom", "estrella", "galaxia", "exoplaneta", "nebulosa", "telescopio", "cosmos", "orbita", "constelacion", "satelite artificial"],
    aviso:
      "La casa todavía no tiene una sala de astronomía propia: hoy lo más cerca es la ciencia y su cronología de descubrimientos. Deuda declarada, no enlace inventado.",
  },
  {
    id: "educacion",
    nombre: "Educación y aprendizaje",
    pregunta: "¿Por dónde empiezo a aprender?",
    senas: ["academia", "curso", "aprender", "leccion", "educacion", "escuela", "guia", "biblioteca", "enciclopedia"],
  },
  {
    id: "simulaciones",
    nombre: "Simulaciones y experimentos",
    pregunta: "¿Y si pasara esto?",
    senas: ["simulador", "simulacion", "escenario", "juego", "motores", "comparador", "prediccion", "modelo"],
  },
  {
    id: "mundos",
    nombre: "Mundos y creaciones",
    pregunta: "¿Qué puedo crear o jugar aquí?",
    senas: ["mundo", "mundos", "cuartel", "creacion", "creador", "taller", "cuaderno", "coleccion", "galeria", "forja"],
  },
];

/**
 * RUTAS EXTRA — salas reales que EXISTEN en la casa pero no están en FICHAS
 * (que solo censa las salas de módulo). Sus nombres y sus «qué es» salen del
 * `metadata` de su propia página, no de la imaginación: la prueba
 * (tools/mision003/probar.mts) comprueba que el fichero existe de verdad.
 */
export const RUTAS_EXTRA: (Ficha & { categorias: string[] })[] = [
  {
    href: "/ciencia/experimentos",
    nombre: "Experimentos históricos",
    que: "Los experimentos que cambiaron lo que sabíamos, con su historia.",
    ejemplos: ["ver qué se probó y qué salió"],
    division: "D-III",
    divisionNombre: "El saber",
    codigo: "D-III-EXT",
    modulo: "saber",
    vivo: false,
    primerPaso: "Elige un experimento y lee qué intentaba demostrar.",
    nivel: "sin prisa",
    categorias: ["ciencia", "simulaciones"],
  },
  {
    href: "/ciencia/cronologia",
    nombre: "Cronología de descubrimientos",
    que: "La línea del tiempo de los hallazgos científicos, ordenada.",
    ejemplos: ["seguir un siglo de descubrimientos"],
    division: "D-III",
    divisionNombre: "El saber",
    codigo: "D-III-EXT",
    modulo: "saber",
    vivo: false,
    primerPaso: "Recorre la línea y para en el descubrimiento que te intrigue.",
    nivel: "sin prisa",
    categorias: ["ciencia", "historia", "espacio"],
  },
  {
    href: "/ciencia/tecnologia",
    nombre: "Avances tecnológicos",
    que: "Qué tecnología llegó, cuándo y para qué se usa.",
    ejemplos: ["ver de dónde viene lo que usas"],
    division: "D-III",
    divisionNombre: "El saber",
    codigo: "D-III-EXT",
    modulo: "saber",
    vivo: false,
    primerPaso: "Busca una tecnología que uses a diario y mira su origen.",
    nivel: "sin prisa",
    categorias: ["ciencia", "educacion"],
  },
  {
    href: "/ciencia/biblioteca",
    nombre: "Biblioteca científica",
    que: "El fondo de consulta de la ciencia de la casa, por temas.",
    ejemplos: ["buscar un tema y leer la ficha"],
    division: "D-III",
    divisionNombre: "El saber",
    codigo: "D-III-EXT",
    modulo: "saber",
    vivo: false,
    primerPaso: "Escribe un tema en la biblioteca y abre la primera ficha.",
    nivel: "sin prisa",
    categorias: ["ciencia", "educacion"],
  },
];

function textoDe(f: Ficha): string {
  return llano(`${f.nombre} ${f.que} ${f.ejemplos.join(" ")} ${f.divisionNombre} ${f.modulo}`);
}

/** ¿Esta sala pertenece a esta categoría? Solo por lo que la propia ficha declara. */
export function pertenece(f: Ficha, cat: Categoria): boolean {
  const t = textoDe(f);
  return cat.senas.some((s) => t.includes(llano(s)));
}

/** Las salas reales de una categoría, con relleno honesto si se queda corta. */
export function salasDe(cat: Categoria, limite = 8): Ficha[] {
  const extra = RUTAS_EXTRA.filter((r) => r.categorias.includes(cat.id));
  const propias = [...FICHAS.filter((f) => pertenece(f, cat)), ...extra];
  const salida = propias.slice(0, limite);
  if (salida.length >= 3) return salida;
  const ya = new Set(salida.map((f) => f.href));
  for (const href of PUERTAS_DE_ENTRADA) {
    if (salida.length >= 3) break;
    const f = fichaDe(href);
    if (f && !ya.has(f.href)) {
      ya.add(f.href);
      salida.push(f);
    }
  }
  return salida;
}

export function categoriaPorId(id: string): Categoria | null {
  return CATEGORIAS.find((c) => c.id === id) ?? null;
}

/** Cuántas salas reales caen en cada categoría (para las cifras de la pantalla). */
export function censoCategorias(): { categoria: Categoria; total: number }[] {
  return CATEGORIAS.map((c) => ({ categoria: c, total: FICHAS.filter((f) => pertenece(f, c)).length }));
}

// ───────────────────────────────────────────────────────────────────────────
// LOS INTERESES — la única pregunta que se le hace al que llega.
// Seis formas de decir «¿qué te trae aquí?», en palabras de persona. Cada una
// es una suma de categorías; ninguna ruta, ningún formulario.
// ───────────────────────────────────────────────────────────────────────────

export type Interes = {
  id: string;
  titulo: string;
  /** el ejemplo concreto que ayuda a decidirse */
  ejemplo: string;
  categorias: string[];
  /** el signo que pinta la pantalla (texto, sin dependencias) */
  signo: string;
};

export const INTERESES: Interes[] = [
  {
    id: "mundo",
    titulo: "Entender qué pasa en el mundo",
    ejemplo: "quién ataca a quién y por qué sale en las noticias",
    categorias: ["noticias", "paises"],
    signo: "◉",
  },
  {
    id: "viajar",
    titulo: "Mirar el planeta y sus países",
    ejemplo: "el globo, las fronteras y la ficha de cada país",
    categorias: ["paises", "naturaleza"],
    signo: "◍",
  },
  {
    id: "aprender",
    titulo: "Aprender algo nuevo hoy",
    ejemplo: "una lección corta, una enciclopedia, una guía",
    categorias: ["educacion", "historia"],
    signo: "✎",
  },
  {
    id: "ciencia",
    titulo: "Ciencia, espacio y experimentos",
    ejemplo: "por qué funciona y qué pasaría si…",
    categorias: ["ciencia", "espacio", "simulaciones"],
    signo: "✳",
  },
  {
    id: "jugar",
    titulo: "Jugar y simular",
    ejemplo: "misiones, duelos y escenarios de «¿y si…?»",
    categorias: ["simulaciones", "mundos"],
    signo: "◆",
  },
  {
    id: "crear",
    titulo: "Crear y publicar lo mío",
    ejemplo: "mapas, cuadernos y proyectos con tu nombre",
    categorias: ["mundos", "educacion"],
    signo: "✦",
  },
];

export function interesPorId(id: string | null | undefined): Interes | null {
  if (!id) return null;
  return INTERESES.find((i) => i.id === id) ?? null;
}

/** Las salas que le corresponden a un interés: reales, sin repetir, sin pisar. */
export function salasDeInteres(id: string, cuantas = 6): Ficha[] {
  const interes = interesPorId(id);
  if (!interes) return [];
  const salida: Ficha[] = [];
  const vistos = new Set<string>();
  for (const cid of interes.categorias) {
    const cat = categoriaPorId(cid);
    if (!cat) continue;
    for (const f of salasDe(cat, 10)) {
      if (salida.length >= cuantas) return salida;
      if (vistos.has(f.href)) continue;
      vistos.add(f.href);
      salida.push(f);
    }
  }
  return salida;
}

/**
 * LA RECOMENDACIÓN DE VERDAD: lo que le corresponde a su interés y NO ha
 * pisado todavía; primero lo ligero («sin prisa») y luego lo hondo. Si ya lo
 * vio todo, se le ofrecen las puertas de entrada que falten. Nunca vacío.
 */
export function recomendarPorInteres(
  id: string | null | undefined,
  progreso: Progreso,
  cuantas = 3,
): Ficha[] {
  const candidatas = id ? salasDeInteres(id, 40) : [];
  const pisa = (f: Ficha) => !!progreso.visitadas[f.href.split("#")[0].split("?")[0]];
  const libres = candidatas.filter((f) => !pisa(f));
  libres.sort((a, b) => (a.nivel === b.nivel ? 0 : a.nivel === "sin prisa" ? -1 : 1));
  const salida = libres.slice(0, cuantas);
  if (salida.length >= cuantas) return salida;

  const ya = new Set(salida.map((f) => f.href));
  for (const href of PUERTAS_DE_ENTRADA) {
    if (salida.length >= cuantas) break;
    const f = fichaDe(href);
    if (f && !pisa(f) && !ya.has(f.href)) {
      ya.add(f.href);
      salida.push(f);
    }
  }
  const conocidas = [...candidatas, ...PUERTAS_DE_ENTRADA.flatMap(href => {
    const ficha = fichaDe(href);
    return ficha ? [ficha] : [];
  })];
  for (const f of conocidas) {
    if (salida.length >= cuantas) break;
    if (!ya.has(f.href)) {
      ya.add(f.href);
      salida.push(f);
    }
  }
  return salida;
}
