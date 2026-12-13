// ══════════════════════════════════════════════════════════════════════
// v475.0 · VANGUARD UNIVERSAL NAVIGATION — LOS TIPOS
// Una sola forma para todo lo que la casa puede ofrecer, venga de una
// página del censo, de un módulo del Núcleo, de un cable vivo o de una
// creación de alguien. Si algo no cabe aquí, no se puede navegar.
// ══════════════════════════════════════════════════════════════════════

/** Las cinco familias REALES del Núcleo (src/lib/nucleo/registro.ts). */
export const CATEGORIAS = ["REDACCION", "MUNDO", "SIMULACION", "COMUNIDAD", "SISTEMA"] as const;
export type Categoria = (typeof CATEGORIAS)[number];

export const NOMBRE_CATEGORIA: Record<Categoria, string> = {
  REDACCION: "Redacción",
  MUNDO: "Mundo",
  SIMULACION: "Simulación",
  COMUNIDAD: "Comunidad",
  SISTEMA: "Sistema",
};

export const COLOR_CATEGORIA: Record<Categoria, string> = {
  REDACCION: "#f97316",
  MUNDO: "#38bdf8",
  SIMULACION: "#a78bfa",
  COMUNIDAD: "#34d399",
  SISTEMA: "#facc15",
};

export type Grupo = "pagina" | "modulo" | "plantilla" | "cable" | "creacion" | "sala";

export const NOMBRE_GRUPO: Record<Grupo, string> = {
  pagina: "Página",
  modulo: "Módulo",
  plantilla: "Ficha",
  cable: "Noticia en vivo",
  creacion: "Creación",
  sala: "Sala",
};

export type EstadoModulo = "VIVO" | "BETA" | "PLAN";

/** Una página real del árbol (del censo) o una plantilla de ficha. */
export type EntradaPagina = {
  r: string; // ruta real
  t: string; // título que la página declara de sí misma (o ruta legible)
  d: string | null; // descripción declarada
  g: "pagina" | "plantilla";
  k: number; // cuántas puertas de la casa llevan aquí — importancia MEDIDA
  n: string[]; // módulos que viven en esta ruta
  x: boolean; // ¿la página declara su título? (si no, se dice)
};

/** Un módulo del Núcleo: la unidad que la gente busca con sus propias palabras. */
export type EntradaModulo = {
  r: string;
  t: string;
  d: string | null;
  g: "modulo";
  c: Categoria;
  e: EstadoModulo;
  p: "publico" | "cuenta" | "dueno";
  a: string; // alias: los términos con los que la casa lo llama por dentro
  id: string;
};

export type EntradaIndice = EntradaPagina | EntradaModulo;

export type Indice = {
  version: number;
  formato: string;
  fuente: { censo: { fecha: string; rutas: number }; modulos: number; titulosDeclarados: number };
  paginas: EntradaPagina[];
  modulos: EntradaModulo[];
};

/** Lo que devuelve el buscador. */
export type Resultado = {
  ruta: string;
  titulo: string;
  detalle: string;
  grupo: Grupo;
  categoria: Categoria | null;
  estado: EstadoModulo | null;
  puntos: number;
  /** por qué salió: «título», «alias», «ruta», «descripción», «parecido» */
  motivo: "exacto" | "empieza" | "titulo" | "alias" | "ruta" | "descripcion" | "parecido";
  /** Los módulos que viven en esa ruta (para agrupar y no repetir). */
  enRuta: string[];
};

export type RespuestaBusqueda = {
  resultados: Resultado[];
  /** Cuando no hay nada: la corrección más honesta que se encontró. */
  sugerencia: string | null;
  /** Cuántas entradas se miraron (para no fingir «miles de resultados»). */
  miradas: number;
};
