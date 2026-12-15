// ══════════════════════════════════════════════════════════════════════
// v476.3 · HOY EN VANGUARD — la edición del día (T2 del Dueño)
//
// Una edición diaria que se pueda compartir sola: qué pasó, por qué importa,
// qué está verificado y con qué fuente. Y una regla por encima de todas:
// **si no está en los cables, no existe**. Aquí no se redacta ni se adivina
// nada: se agrupa lo que los medios publicaron, se cuenta cuántos medios
// distintos lo sostienen y se dice en voz alta cuando solo lo publica uno.
//
// Funciones PURAS (sin red, sin reloj, sin base de datos) para que las
// pruebas puedan mentirle al motor con material de mentira y comprobar que
// no se lo cree: la fecha entra como argumento, nunca se lee del sistema.
// ══════════════════════════════════════════════════════════════════════
/**
 * La forma MÍNIMA de un cable que la edición necesita. No importa el tipo de
 * la portada a propósito: esta librería es pura y las pruebas la compilan
 * sola, sin arrastrar la base de datos ni el clasificador de la casa.
 */
export type NotaHoy = {
  id: string;
  titulo: string;
  resumen?: string;
  url?: string;
  fuente: string;
  imagen?: string | null;
  fecha: string;
  region?: string;
  conflicto?: string | null;
};

export type Pieza = {
  /** id del cable que representa el asunto (base64url de su URL) */
  id: string;
  titulo: string;
  resumen: string;
  fuente: string;
  /** Artículo del cable principal; puede faltar en hornadas anteriores. */
  urlOriginal?: string;
  /** Solo del cable principal; no atribuir a un medio el resumen de otro. */
  resumenOriginal?: string;
  /** cuántos cables distintos cubren el mismo asunto */
  cobertura: number;
  /** medios distintos que lo publican */
  fuentes: string[];
  /** ISO del cable más reciente del asunto */
  fecha: string;
  /** región del cable principal (la que ya calcula la casa) */
  region: string;
  conflicto: string | null;
  /** «confirmado por N medios» o «una sola fuente» — nunca una promesa */
  confianza: "confirmado" | "una-fuente";
};

export type Edicion = {
  /** AAAA-MM-DD de la edición */
  fecha: string;
  /** total de cables leídos de ese día */
  cables: number;
  piezas: Pieza[];
  /** true cuando ese día no hay ningún cable: la edición lo dice, no lo relleno */
  vacia: boolean;
  /** true cuando ni siquiera se pudo leer la fuente (distinto de «no hay nada») */
  fuenteCaida: boolean;
  /** generado en milisegundos desde epoch (solo para mostrar la hora) */
  generada: number;
};

const PARADAS = new Set([
  "para", "como", "este", "esta", "esto", "estos", "estas", "con", "por", "desde", "hacia",
  "sobre", "entre", "hasta", "según", "segun", "tras", "ante", "bajo", "contra", "durante",
  "que", "los", "las", "una", "unos", "unas", "del", "sus", "son", "fue", "han", "hay",
  "más", "mas", "pero", "sino", "también", "tambien", "muy", "sin", "nos", "les", "otro",
  "otra", "otros", "otras", "todo", "t toda", "todos", "todas", "cuando", "donde", "quien",
  "the", "and", "for", "with", "from", "that", "this", "para", "tras", "año", "años", "dia",
  "día", "dias", "días", "hoy", "ayer", "tras", "luego", "antes", "ahora", "según",
]);

/** Las palabras que de verdad identifican un asunto. */
export function palabrasClave(texto: string): string[] {
  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((p) => p.length > 3 && !PARADAS.has(p));
}

/** Cuánto se parecen dos titulares (0..1) — Jaccard sobre palabras clave. */
export function parecido(a: string, b: string): number {
  const A = new Set(palabrasClave(a));
  const B = new Set(palabrasClave(b));
  if (!A.size || !B.size) return 0;
  let comunes = 0;
  for (const p of A) if (B.has(p)) comunes++;
  return comunes / (A.size + B.size - comunes);
}

/** Dos titulares son el mismo asunto si comparten lo suficiente. */
const MISMO_ASUNTO = 0.34;

export function fechaDe(iso: string): string {
  if (/^\d{4}-\d{2}-\d{2}$/.test(iso)) return fechaValida(iso) ? iso : "";
  const instante = Date.parse(iso);
  return Number.isFinite(instante) ? hoyEnSantoDomingo(instante) : "";
}

export function fechaValida(s: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) return false;
  const d = new Date(s + "T12:00:00Z");
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === s;
}

/** La fecha de HOY en la zona del Dueño — la URL de la edición no depende del servidor. */
const FORMATO_DIA = new Intl.DateTimeFormat("en-CA", {
  timeZone: "America/Santo_Domingo",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

export function hoyEnSantoDomingo(instante = Date.now()): string {
  return FORMATO_DIA.format(instante); // en-CA ya da AAAA-MM-DD
}

/** Acepta únicamente un enlace absoluto de lectura, sin credenciales. */
export function enlaceOriginal(valor: unknown): string | undefined {
  if (typeof valor !== "string" || !/^https?:\/\//i.test(valor) || /[\s\u0000-\u001f\u007f\\]/.test(valor)) return;
  try {
    const url = new URL(valor);
    if (!url.hostname || url.username || url.password) return;
    return url.href;
  } catch {
    return;
  }
}

/**
 * Agrupa los cables de un día en asuntos. Determinista: el mismo material
 * produce siempre la misma edición (nada de Math.random, nada de reloj).
 */
export function agruparAsuntos(notas: NotaHoy[], fecha: string, tope = 8): Pieza[] {
  // El orden de llegada de los cables NO puede cambiar la edición: se ordena
  // primero (lo más reciente arriba y, a igualdad, por id) y así el resultado
  // es el mismo aunque los medios respondan en otro orden.
  const delDia = notas
    .filter((n) => fechaDe(n.fecha) === fecha)
    .sort((a, b) => {
      const fa = Date.parse(a.fecha) || 0;
      const fb = Date.parse(b.fecha) || 0;
      if (fb !== fa) return fb - fa;
      return a.id < b.id ? -1 : a.id > b.id ? 1 : 0;
    });
  const grupos: NotaHoy[][] = [];
  for (const n of delDia) {
    const g = grupos.find((grupo) => grupo.some((m) => parecido(m.titulo, n.titulo) >= MISMO_ASUNTO));
    if (g) g.push(n);
    else grupos.push([n]);
  }

  const piezas = grupos.map((grupo) => {
    // El cable que representa el asunto: el más reciente (y a igualdad, el que tiene resumen).
    const orden = [...grupo].sort((a, b) => {
      const fa = Date.parse(a.fecha) || 0;
      const fb = Date.parse(b.fecha) || 0;
      if (fb !== fa) return fb - fa;
      return a.id < b.id ? -1 : a.id > b.id ? 1 : 0;
    });
    const principal = orden[0];
    const fuentes = [...new Set(grupo.map((g) => g.fuente))];
    const conResumen = orden.find((g) => (g.resumen || "").trim().length > 40) ?? principal;
    return {
      id: principal.id,
      titulo: principal.titulo,
      resumen: (conResumen.resumen || "").trim(),
      fuente: principal.fuente,
      urlOriginal: enlaceOriginal(principal.url),
      resumenOriginal: (principal.resumen || "").trim() || undefined,
      cobertura: grupo.length,
      fuentes,
      fecha: principal.fecha,
      region: principal.region ?? "mundo",
      conflicto: principal.conflicto ?? null,
      confianza: (fuentes.length > 1 ? "confirmado" : "una-fuente") as Pieza["confianza"],
    };
  });

  // Importancia MEDIDA: cuántos medios distintos lo sostienen; a igualdad, lo más reciente.
  return piezas
    .sort((a, b) => {
      if (b.fuentes.length !== a.fuentes.length) return b.fuentes.length - a.fuentes.length;
      if (b.cobertura !== a.cobertura) return b.cobertura - a.cobertura;
      const ff = (Date.parse(b.fecha) || 0) - (Date.parse(a.fecha) || 0);
      if (ff !== 0) return ff;
      return a.id < b.id ? -1 : a.id > b.id ? 1 : 0;
    })
    .slice(0, tope);
}

/** La edición completa de un día. Si no hay cables, lo dice. */
export function edicionDelDia(
  notas: NotaHoy[],
  fecha: string,
  generada = 0,
  tope = 8,
  fuenteCaida = false,
): Edicion {
  const delDia = notas.filter((n) => fechaDe(n.fecha) === fecha);
  return {
    fecha,
    cables: delDia.length,
    piezas: delDia.length ? agruparAsuntos(notas, fecha, tope) : [],
    vacia: delDia.length === 0,
    fuenteCaida: fuenteCaida && delDia.length === 0,
    generada,
  };
}

/** Los últimos días que TIENEN cables, para el índice de ediciones anteriores. */
export function diasConEdicion(notas: NotaHoy[], cuantos = 7): string[] {
  const dias = [...new Set(notas.map((n) => fechaDe(n.fecha)).filter(fechaValida))];
  return dias.sort((a, b) => (a < b ? 1 : -1)).slice(0, cuantos);
}

/**
 * La frase que explica por qué importa, SIN inventar: cuenta lo que hay.
 * Si solo lo publica un medio, la edición lo dice en la misma línea.
 */
export function porQueImporta(p: Pieza): string {
  const medios = p.fuentes.length;
  if (medios > 1) {
    const lista = p.fuentes.slice(0, 3).join(", ");
    const resto = medios > 3 ? ` y ${medios - 3} más` : "";
    return `Lo sostienen ${medios} medios distintos (${lista}${resto}).`;
  }
  return `Solo lo publica ${p.fuente}: sin segunda fuente, trátalo como no confirmado.`;
}

/** JSON-LD NewsArticle — lo que un agregador necesita para citar la edición. */
export function jsonLdEdicion(e: Edicion, sitio: string) {
  return {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: `HOY EN VANGUARD — ${e.fecha}`,
    description: e.fuenteCaida
      ? `Edición de ${e.fecha}: las fuentes no respondieron en el momento de generar la página.`
      : e.vacia
      ? `Edición de ${e.fecha}: ese día no hay cables verificados en el archivo de VANGUARD.`
      : `Edición de ${e.fecha}: ${e.piezas.length} asuntos seguidos en ${e.cables} cables de medios en español, con sus fuentes.`,
    datePublished: `${e.fecha}T00:00:00Z`,
    dateModified: `${e.fecha}T00:00:00Z`,
    inLanguage: "es",
    isAccessibleForFree: true,
    mainEntityOfPage: { "@type": "WebPage", "@id": `${sitio}/hoy/${e.fecha}` },
    url: `${sitio}/hoy/${e.fecha}`,
    publisher: {
      "@type": "Organization",
      name: "VANGUARD",
      url: sitio,
    },
    ...(e.vacia
      ? {}
      : {
          articleBody: e.piezas
            .map((p, i) => `${i + 1}. ${p.titulo} — ${porQueImporta(p)}`)
            .join(" "),
          citation: e.piezas.map((p) => ({
            "@type": "CreativeWork",
            name: p.titulo,
            url: `${sitio}/noticia/${p.id}`,
            ...(p.fuente ? { publisher: { "@type": "Organization", name: p.fuente } } : {}),
          })),
        }),
  };
}
