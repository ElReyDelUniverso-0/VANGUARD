// ═══════════════════════════════════════════════════════════════════
// v459.8 · LA CRÍTICA — EL DESTRUCTOR Y EL CONSTRUCTOR.
//
// Mandato del Dueño: algo crítico, honesto, que DESTRUIYA y
// CONSTRUYA de verdad. Dos herramientas, calculadas en el navegador
// (cero red, cero base, sin modelo de lenguaje):
//
//   ① EL VERIFICADOR DE AFIRMACIONES — destruye: toma una afirmación
//      y la desmenuza con método: falencias, absolutismos, carga
//      emocional y lo que le falta para sostenerse.
//   ② EL ARGUMENTERO — construye: arma el esquema de un argumento
//      (premisas → conclusión) y dice, con honestidad, qué le falta.
//
// HONESTIDAD DEL SISTEMA: no hay web ni base de datos. El veredicto
// no decide si una afirmación es verdadera en el mundo: decide, con
// método, si SU ESTRUCTURA se sostiene y qué le falta para ser
// verificable. Lo que no se puede saber, se declara.
// ═══════════════════════════════════════════════════════════════════

/* ── Palabras y patrones del método ────────────────────────────── */

/** Palabras absolutas: señal de generalización sin matiz. */
export const ABSOLUTISMOS = [
  "todo", "toda", "todos", "todas", "nunca", "siempre", "ninguno",
  "ninguna", "nadie", "absoluto", "absoluta", "completo", "completa",
  "entero", "entera", "universal", "infalible", "garantizado",
];

/** Palabras de carga emocional: el argumento apela, no prueba. */
export const EMOCIONAL = [
  "miedo", "horror", "terror", "odio", "ira", "traidor", "traidores",
  "criminal", "asesino", "sanguinario", "monstruo", "apocalipsis",
  "cataclismo", "destrucción", "destruir", "catastrófico", "catastrófica", "catástrofe", "catástrofes",
  "holocausto", "verdad injusta", "atrocidad", "esclavitud",
];

/** Marcas de lo verificable: números, fechas, porcentajes, fuentes. */
export const MARCAS_VERIFICABLES = {
  numeros: /\d/,
  porcentaje: /\d+(?:[.,]\d+)?\s*%|por ciento/i,
  fechas: /(?:1[6-9]\d{2}|20\d{2})\s*(?:-|–|\/)\s*\d{1,2}|\b(?:1[6-9]\d{2}|20\d{2})\b/,
  fuente: /(?:según|dice|dijo|asegura|afirma|publica|publicó|según el|según la)\s+[^.,]{2,40}/i,
};

/** Falencias: patrón (regex) y qué es, con un ejemplo propio. */
export type Falencia = { nombre: string; queEs: string; ejemplo: string };

export const FALENCIAS: Falencia[] = [
  { nombre: "Generalización absoluta", queEs: "Hacer una regla universal de unos pocos casos.", ejemplo: "Una vez falló, luego siempre falla." },
  { nombre: "Falso dilema", queEs: "Presentar solo dos opciones como si fueran las únicas.", ejemplo: "O lo haces así o todo se acaba." },
  { nombre: "Apelación a la autoridad", queEs: "Citarel cargo o el nombre en vez de las razones.", ejemplo: "El ministro lo dijo, así que es verdad." },
  { nombre: "Apelación al miedo", queEs: "Impresionar con el miedo en lugar de provar.", ejemplo: "Si no lo crees, verás la destrucción que viene." },
  { nombre: "Apelación a la ira", queEs: "Deslindar a alguien para que la rabia reemplace la prova.", ejemplo: "Es un monstruo, ¿qué más se puede probar?" },
  { nombre: "Petición de principio", queEs: "Concluir lo que ya se asumió al empezar.", ejemplo: "Es así porque siempre fue así." },
  { nombre: "Falsa causa", queEs: "Atribuir causalidad por mera coincidencia temporal.", ejemplo: "Pasó después de la otra cosa, así que fue por eso." },
  { nombre: "Distorsión de cifras", queEs: "Exagerar o simplificar números hasta el absurdo.", ejemplo: "Un 99 % de todos los casos lo confirman." },
  { nombre: "Silenciamiento", queEs: "Ocultar que la evidencia no existe o fue omitida.", ejemplo: "Nadie ha mostrado nunca lo contrario." },
  { nombre: "Hombre de paja", queEs: "Reducir la postura a una versión extrema para atacarla.", ejemplo: "Dicen que quieres acabártelo todo, así que eso es lo que defiendes." },
];

/** Patrones detectables (regex sobre el texto). */
const PATRONES: { falencia: string; re: RegExp }[] = [
  { falencia: "Generalización absoluta", re: /(nunca|siempre|todos|todas|ninguno|ninguna|nadie|cualquiera|en todo|para todo)/i },
  { falencia: "Falso dilema", re: /\b(o bien|o entonces|si no|o muere|o acaba\w*|o sí|o no|o lo (?:crees|hace|ganas))\b/i },
  { falencia: "Apelación a la autoridad", re: /(el|la|un|una)\s+(doctor|profesor|experto|jefe|gobierno|ministerio|autoridad)[^.]{0,30}(dice|dijo|asegura|afirma|declara)/i },
  { falencia: "Apelación al miedo", re: /(miedo|apocalipsis|cataclismo|destrucción|peligro mortal|desastre total)/i },
  { falencia: "Apelación a la ira", re: /(traidor|criminal|asesino|sanguinario|monstruo|odio)/i },
  { falencia: "Petición de principio", re: /(porque (?:es así|siempre fue así|se hace así|es la costumbre|lo de siempre|así se hace))/i },
  { falencia: "Falsa causa", re: /(después(?: de (?:que|lo)| de eso| de allí)?[^.]{0,50}(ocurrió|pasó|fue))/i },
  { falencia: "Distorsión de cifras", re: /(un\s*(?:9[5-9]|100)\s*%|todos los (?:casos|datos|estudios) (?:muestran|dicen|proban|confirman))/i },
  { falencia: "Silenciamiento", re: /(nadie (?:ha (?:procurado|mostrado|dicho|encontrado)|pregunta|lo ha (?:dicho|probado))|no se (?:dice|cuenta|habla) de)/i },
  { falencia: "Hombre de paja", re: /(dicen que|se (?:dice|afirma|pretende) que)[^.]{0,60}(todo|siempre|nunca|nadie)/i },
];

/* ── ① El verificador: destruye ────────────────────────────────── */

export type ResultadoVerificacion = {
  palabras: number;
  falencias: string[];
  emocionales: number;
  absolutismos: number;
  marcas: { numeros: boolean; porcentaje: boolean; fechas: boolean; fuente: boolean };
  nivel: "construible" | "destructible" | "no-verificable";
  destruccion: string[];
  construccion: string[];
  nota: string;
};

/**
 * Analiza una afirmación con método. No decide la verdad del mundo:
 * decide si la estructura se sostiene y qué le falta.
 */
export function verificarAfirmacion(texto: string): ResultadoVerificacion | null {
  const t = (texto || "").trim();
  if (!t) return null;
  const palabras = t.split(/\s+/).filter(Boolean);
  if (palabras.length < 5) {
    return {
      palabras: palabras.length,
      falencias: [],
      emocionales: 0,
      absolutismos: 0,
      marcas: { numeros: false, porcentaje: false, fechas: false, fuente: false },
      nivel: "no-verificable",
      destruccion: ["La afirmación es demasiado breve para analizarla: no hay estructura que destruir ni construir."],
      construccion: ["Escríbela completa: hecho, número, fecha o fuente, y el juicio que se hace sobre ellos."],
      nota: "Honestidad: con menos de cinco palabras no hay método que aplicar.",
    };
  }

  const falencias = PATRONES.filter((p) => p.re.test(t)).map((p) => p.falencia);
  const emocionales = EMOCIONAL.filter((w) => new RegExp(`\\b${w}\\b`, "i").test(t)).length;
  const absolutismos = ABSOLUTISMOS.filter((w) => new RegExp(`\\b${w}\\b`, "i").test(t)).length;
  const marcas = {
    numeros: MARCAS_VERIFICABLES.numeros.test(t),
    porcentaje: MARCAS_VERIFICABLES.porcentaje.test(t),
    fechas: MARCAS_VERIFICABLES.fechas.test(t),
    fuente: MARCAS_VERIFICABLES.fuente.test(t),
  };
  const verificable = marcas.numeros || marcas.porcentaje || marcas.fechas || marcas.fuente;

  const destruccion: string[] = [];
  if (falencias.length) destruccion.push(`Falencias detectadas: ${falencias.join(", ")}. No es la verdad lo que sostiene la frase, es el recurso.`);
  if (absolutismos >= 2) destruccion.push(`Absolutismos: ${absolutismos} palabra(s) de rango total (todo/nunca/siempre…). El mundo no se expresa en absolutos.`);
  if (emocionales >= 2) destruccion.push(`Carga emocional: ${emocionales} palabra(s) de impacto (miedo/ira/traidor…). Cuanto más emotiva, menos se prueba.`);
  if (!verificable) destruccion.push("Sin marcas verificables: no hay número, fecha, porcentaje ni fuente en la frase. No hay nada que contrastar.");
  if (!destruccion.length) destruccion.push("Sin fallos estructurales detectados: la frase no usa recursos retóricos evidentes ni absolutismos. Eso no la hace verdadera, solo más limpia.");

  const construccion: string[] = [];
  if (!marcas.numeros) construccion.push("Añade la cifra exacta (no «muchos» ni «casi todos»).");
  if (!marcas.fechas) construccion.push("Pon la fecha o el periodo del hecho.");
  if (!marcas.fuente) construccion.push("Declara la fuente: quién lo publicó, con qué método.");
  construccion.push("Di qué quedaría por verificar y qué evidence la confirmaría o la contradiría.");
  construccion.push("Elimina lo que no se puede probar: el juicio final debe derivarse de lo anterior, no llegar por fuera.");

  const nivel: ResultadoVerificacion["nivel"] = !verificable
    ? "no-verificable"
    : falencias.length >= 2 || emocionales >= 3 || absolutismos >= 2
      ? "destructible"
      : "construible";

  const nota =
    nivel === "no-verificable"
      ? "Honestidad: la frase no trae nada que se pueda contrastar. El método no puede construir sobre el vacío."
      : nivel === "destructible"
        ? "Honestidad: la estructura de la afirmación se cae por sus propios recursos. Se puede destruir; la verdad del hecho queda por verificar fuera de ella."
        : "Honestidad: la frase tiene marcas verificables y pocos recursos retóricos. Ya es construible: falta contrastarla con la evidencia primaria.";

  return { palabras: palabras.length, falencias, emocionales, absolutismos, marcas, nivel, destruccion, construccion, nota };
}

/* ── ② El argumientero: construye ─────────────────────────────── */

export type ResultadoArgumento = {
  premisas: string[];
  conclusion: string;
  esquema: string;
  falta: string[];
  nota: string;
};

/**
 * Construye el esquema de un argumento: premises → conclusión, y
 * dice con honestidad qué le falta para ser de verdad.
 */
export function construirArgumento(
  premisas: string[],
  conclusion: string
): ResultadoArgumento | null {
  const p = premisas.map((x) => (x || "").trim()).filter(Boolean);
  const c = (conclusion || "").trim();
  if (!p.length && !c) return null;

  const esquema = [
    ...p.map((pre, i) => `P${i + 1}: ${pre}`),
    c ? `C: ${c}` : "C: (conclusión vacía)",
  ].join("\n");

  const falta: string[] = [];
  if (!p.length) falta.push("Sin premises: un argumento sin base no sostiene nada.");
  if (!c) falta.push("Sin conclusión: no hay juicio que se defienda.");
  if (p.length && c) {
    const temasPremisa = p.map((x) => x.replace(/[^a-záéíóúüñ0-9]/gi, " ").split(/\s+/).filter((w) => w.length > 4));
    const palabrasC = c.replace(/[^a-záéíóúüñ0-9]/gi, " ").split(/\s+/).filter((w) => w.length > 4);
    const solapamiento = palabrasC.filter((w) => temasPremisa.some((tl) => tl.includes(w))).length;
    if (solapamiento === 0) falta.push("Conexión suelta: la conclusión no comparte término concreto con ninguna premisa. Falta un puente que una lo que se prueba con lo que se concluye.");
    if (p.length < 2) falta.push("Una sola premisa: un argumento sólido suele necesitar más de un sostén. Añade otra que aporte evidencia distinta.");
  }
  if (!falta.length) falta.push("Nada estructural: el esquema está completo. Ahora falta lo que el método no puede hacer — probar que las premises son verdaderas y que el puente es correcto.");

  return {
    premisas: p,
    conclusion: c,
    esquema,
    falta,
    nota:
      "Honestidad: el argumientero arma el TRÁFICO del razonamiento (premisas → conclusión), no declara que las premises sean verdaderas. Lo que no se puede construir aquí, se dice: cada premisa debe ganarse con evidencia fuera de esta herramienta.",
  };
}

/* ── Contenido honesto del módulo ─────────────────────────────── */

export const PASOS_METODO: { paso: string; queHace: string }[] = [
  { paso: "Desmenuzar", queHace: "Separar la afirmación en sus partes: qué se dice, qué se afirma, quién lo dice." },
  { paso: "Dudar", queHace: "Buscar los recursos que no son prueba: falencias, absolutismos, carga emocional." },
  { paso: "Contrastar", queHace: "Pedir lo verificable: número, fecha, porcentaje, fuente. Lo que no tiene, se declara." },
  { paso: "Reconstruir", queHace: "Construir la versión que podría sostenerse: evidencia, puente lógico, conclusiones derivadas." },
];

export const PREGUNTAS_CRITICO: string[] = [
  "¿Quién lo dice, y con qué interesa hacerlo?",
  "¿Qué se afirma exactamente (el hecho y el juicio)?",
  "¿Qué evidence lo sostiene (número, fecha, fuente)?",
  "¿Qué se omite o se calla?",
  "¿Qué otras explicaciones caben?",
  "¿Qué cambiaría mi juicio si la evidencia fuera la contraria?",
];
