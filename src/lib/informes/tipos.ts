// ═══════════════════════════════════════════════════════════════════
// VANGUARD KNOWLEDGE FACTORY — el contrato de un informe de investigación.
//
// NADIE publica un informe corto: el montaje (/informes/[slug]) exige que
// cada pieza declare TODAS las secciones que la plantilla renderiza:
//   introducción · contexto · datos verificables (con fuente y año) ·
//   cronología · diferentes perspectivas · fuentes · mapas relacionados ·
//   informes relacionados · fecha de actualización.
//
// Si falta una fuente, el informe no compila: el índice
// (src/lib/informes/index.ts) se auto-comprueba al cargar y rompe el build.
// Regla de la casa: ningún dato sin fuente, ningún «lo sé de oídas».
// ═══════════════════════════════════════════════════════════════════

export type BloqueKF =
  | { t: "p"; x: string }
  | { t: "h2"; x: string; id?: string }
  | { t: "lista"; items: string[]; numerada?: boolean }
  | { t: "tabla"; cab: string[]; filas: (string | number)[][]; nota?: string }
  | { t: "cita"; x: string; de: string }
  | { t: "aviso"; x: string }
  | { t: "datos"; titulo?: string; filas: [string, string][] };

export interface DatoVerificable {
  /** qué se mide */
  etiqueta: string;
  /** el valor, con su unidad y su incertidumbre cuando la haya */
  valor: string;
  /** quién lo publica */
  fuente: string;
  /** año (o fecha) al que corresponde el dato */
  anio: string;
}

export interface Cronologia {
  /** fecha ISO o etiqueta de época (p. ej. «1978») */
  fecha: string;
  hecho: string;
}

export interface Perspectiva {
  /** quién mira así (actor o escuela) */
  quien: string;
  /** qué ve desde ahí */
  enfasis: string;
}

export interface FuenteInforme {
  nombre: string;
  url: string;
  /** primaria = el organismo o documento que produce el dato */
  tipo: "primaria" | "secundaria";
  fecha?: string;
}

export interface EnlaceInforme {
  href: string;
  etiqueta: string;
}

export interface MapaRelacionado {
  href: string;
  titulo: string;
  nota: string;
}

export interface InformeVanguard {
  /** URL: /informes/<slug> */
  slug: string;
  titulo: string;
  entradilla: string;
  /** línea superior: la colección («Rusia · 01/10») */
  tema: string;
  /** imagen que YA vive en public/imagenes-reales (nada inventado ni descargado) */
  imagen: string;
  imagenAlt: string;
  /** ISO yyyy-mm-dd */
  publicado: string;
  /** ISO yyyy-mm-dd — la plantilla la muestra siempre */
  actualizado: string;
  /** cada cuántos días toca revisar la pieza */
  revisarCada: number;
  /** cuerpo en bloques tipográficos (introducción y contexto incluidos) */
  cuerpo: BloqueKF[];
  /** sección «Datos verificables» — mínimo 6 cifras, cada una con fuente y año */
  cifras: DatoVerificable[];
  /** sección «Cronología» — mínimo 8 hitos */
  cronologia: Cronologia[];
  /** sección «Diferentes perspectivas» — mínimo 3 posiciones */
  perspectivas: Perspectiva[];
  /** sección «Fuentes» — mínimo 4; las primarias primero */
  fuentes: FuenteInforme[];
  /** sección «Mapas de la casa»: fichas y salas relacionadas */
  mapas: MapaRelacionado[];
  /** enlaces internos: salas, artículos y fichas de la casa */
  enlaces: EnlaceInforme[];
  /** slugs de otros informes de la colección */
  relacionados: string[];
  etiquetas: string[];
}

export const FECHA_PUBLICACION = "2026-11-15";
