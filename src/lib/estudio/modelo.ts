// ============================================================
// v474.0 EL ESTUDIO — EL FORMATO DE UN MUNDO (fuente única)
//
// Un mundo del Estudio es DATOS, nunca código. Aquí se define su forma
// exacta, sus techos y su validador. Todo lo demás —el lienzo, la lógica
// visual, el reproductor, la publicación— lee de este fichero: si algo no
// pasa por `validarMundo`, no entra en la casa.
//
// LEYES QUE CUMPLE (AGENTS.md):
//   · Cero imágenes: el mundo se PINTA con colores y formas de CSS/SVG.
//   · Cero enlaces externos: los mundos viven dentro de Vanguard.
//   · Cero ejecución de código del creador: la lógica son bloques con un
//     intérprete cerrado (motor.ts). No hay eval, ni Function, ni iframe
//     con HTML ajeno, ni acceso a red desde una creación.
//   · Determinista: mismo mundo ⇒ mismo resultado, en cada visita.
//
// Módulo PURO: sin DOM, sin red, sin base de datos. Se importa también
// desde el servidor (la API valida con él antes de guardar).
// ============================================================

/** Marca del formato. Cambiarla obliga a migrar; el validador la exige. */
export const FORMATO = "vanguard.estudio/1" as const;

/** El tablero es cuadrado: LADO × LADO casillas. */
export const LADO = 20;

export const MAX_OBJETOS = 160;
export const MAX_PERSONAJES = 12;
export const MAX_REGLAS = 60;
export const MAX_VARIABLES = 12;
export const MAX_ACCIONES_POR_REGLA = 8;
export const MAX_CONDICIONES_POR_REGLA = 4;
export const MAX_TEXTO_ACCION = 120;
export const MAX_NOMBRE = 40;
/** Techo del paquete publicable (JSON en claro). Cabe de sobra en UgcItem.specs. */
export const MAX_BYTES = 20_000;

export const TERRENOS = ["pradera", "arena", "roca", "nieve", "selva", "ciudad", "agua"] as const;
export type Terreno = (typeof TERRENOS)[number];

export const TIPOS_OBJETO = [
  "bloque",
  "arbol",
  "torre",
  "puerta",
  "cofre",
  "antorcha",
  "bandera",
  "agua",
  "meta",
] as const;
export type TipoObjeto = (typeof TIPOS_OBJETO)[number];

/** Qué dispara una regla de la lógica visual. */
export const EVENTOS = ["iniciar", "tocar", "entrar"] as const;
export type Evento = (typeof EVENTOS)[number];

/** Qué puede hacer una acción. Cerrado a propósito: cada una tiene su efecto real. */
export const ACCIONES = [
  "texto",
  "color",
  "mover",
  "ocultar",
  "variable",
  "teletransportar",
  "ganar",
] as const;
export type TipoAccion = (typeof ACCIONES)[number];

export const OPERADORES = [">=", ">", "==", "<", "<="] as const;
export type Operador = (typeof OPERADORES)[number];

export type Objeto = {
  id: string;
  tipo: TipoObjeto;
  x: number;
  y: number;
  color: string;
  escala: number;
  solido: boolean;
  nombre: string;
};

export type Personaje = {
  id: string;
  nombre: string;
  x: number;
  y: number;
  color: string;
};

export type Accion =
  | { tipo: "texto"; valor: string }
  | { tipo: "color"; objetoId: string; valor: string }
  | { tipo: "mover"; objetoId: string; x: number; y: number }
  | { tipo: "ocultar"; objetoId: string }
  | { tipo: "variable"; variable: string; valor: number }
  | { tipo: "teletransportar"; x: number; y: number }
  | { tipo: "ganar" };

export type Condicion = { variable: string; op: Operador; valor: number };

export type Regla = {
  id: string;
  nombre: string;
  al: Evento;
  /** objeto que dispara la regla; vacío para `iniciar` */
  objetoId: string;
  condiciones: Condicion[];
  acciones: Accion[];
};

export type Tema = {
  terreno: Terreno;
  /** hora del día 0–23: decide el cielo y la luz (determinista) */
  hora: number;
  /** densidad de niebla 0–100 */
  niebla: number;
  /** acento de la casa en este mundo (seis dígitos, sin almohadilla) */
  acento: string;
};

export type Variable = { nombre: string; valor: number };

export type Mundo = {
  formato: typeof FORMATO;
  id: string;
  nombre: string;
  autor: string;
  actualizado: string;
  tema: Tema;
  objetos: Objeto[];
  personajes: Personaje[];
  variables: Variable[];
  reglas: Regla[];
};

export type CodigoError =
  | "invalid"
  | "tooLarge"
  | "tooMany"
  | "outOfBounds"
  | "duplicateId"
  | "unknownRef"
  | "corrupt";

export class ErrorEstudio extends Error {
  constructor(public codigo: CodigoError) {
    super(codigo);
    this.name = "ErrorEstudio";
  }
}

// ── utilidades internas ──────────────────────────────────────
const COLOR = /^#[0-9a-f]{6}$/i;
const ID = /^[A-Za-z0-9_-]{1,40}$/;

function esObjeto(x: unknown): x is Record<string, unknown> {
  return !!x && typeof x === "object" && !Array.isArray(x);
}

function texto(x: unknown, max: number, min = 0): string {
  if (typeof x !== "string") throw new ErrorEstudio("invalid");
  const t = x.trim();
  if (t.length < min || t.length > max) throw new ErrorEstudio("invalid");
  // sin caracteres de control: nada de basura invisible en un mundo
  if (/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/.test(t)) throw new ErrorEstudio("invalid");
  return t;
}

function entero(x: unknown, min: number, max: number): number {
  const n = typeof x === "number" ? x : Number(x);
  if (!Number.isInteger(n) || n < min || n > max) throw new ErrorEstudio("invalid");
  return n;
}

function color(x: unknown): string {
  if (typeof x !== "string" || !COLOR.test(x)) throw new ErrorEstudio("invalid");
  return x.toLowerCase();
}

function identificador(x: unknown): string {
  if (typeof x !== "string" || !ID.test(x)) throw new ErrorEstudio("invalid");
  return x;
}

function casilla(x: unknown, y: unknown): { x: number; y: number } {
  const nx = entero(x, 0, LADO - 1);
  const ny = entero(y, 0, LADO - 1);
  return { x: nx, y: ny };
}

export function idNuevo(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID().replace(/[^A-Za-z0-9]/g, "").slice(0, 20);
  }
  return `o${Date.now().toString(36)}${Math.floor(Math.random() * 1e6).toString(36)}`.slice(0, 20);
}

export function contarBytes(mundo: Mundo): number {
  return new TextEncoder().encode(JSON.stringify(mundo)).length;
}

// ── validación ───────────────────────────────────────────────

/** Valida una acción y la devuelve normalizada. */
function validarAccion(x: unknown): Accion {
  if (!esObjeto(x)) throw new ErrorEstudio("invalid");
  const tipo = String(x.tipo) as TipoAccion;
  if (!ACCIONES.includes(tipo)) throw new ErrorEstudio("invalid");
  switch (tipo) {
    case "texto":
      return { tipo, valor: texto(x.valor, MAX_TEXTO_ACCION, 1) };
    case "color":
      return { tipo, objetoId: identificador(x.objetoId), valor: color(x.valor) };
    case "mover": {
      const p = casilla(x.x, x.y);
      return { tipo, objetoId: identificador(x.objetoId), x: p.x, y: p.y };
    }
    case "ocultar":
      return { tipo, objetoId: identificador(x.objetoId) };
    case "variable":
      return { tipo, variable: texto(x.variable, MAX_NOMBRE, 1), valor: entero(x.valor, -999, 999) };
    case "teletransportar": {
      const p = casilla(x.x, x.y);
      return { tipo, x: p.x, y: p.y };
    }
    case "ganar":
      return { tipo };
  }
}

function validarRegla(x: unknown, idsObjeto: Set<string>): Regla {
  if (!esObjeto(x)) throw new ErrorEstudio("invalid");
  const al = String(x.al) as Evento;
  if (!EVENTOS.includes(al)) throw new ErrorEstudio("invalid");
  const objetoId = al === "iniciar" ? "" : identificador(x.objetoId);
  if (objetoId && !idsObjeto.has(objetoId)) throw new ErrorEstudio("unknownRef");
  const condicionesRaw = Array.isArray(x.condiciones) ? x.condiciones : [];
  if (condicionesRaw.length > MAX_CONDICIONES_POR_REGLA) throw new ErrorEstudio("tooMany");
  const condiciones: Condicion[] = condicionesRaw.map((c: unknown) => {
    if (!esObjeto(c)) throw new ErrorEstudio("invalid");
    const op = String(c.op) as Operador;
    if (!OPERADORES.includes(op)) throw new ErrorEstudio("invalid");
    return { variable: texto(c.variable, MAX_NOMBRE, 1), op, valor: entero(c.valor, -999, 999) };
  });
  const accionesRaw = Array.isArray(x.acciones) ? x.acciones : [];
  if (accionesRaw.length < 1 || accionesRaw.length > MAX_ACCIONES_POR_REGLA) throw new ErrorEstudio("invalid");
  const acciones = accionesRaw.map(validarAccion);
  // toda acción que nombra un objeto debe nombrar uno que existe
  for (const a of acciones) {
    if ("objetoId" in a && !idsObjeto.has(a.objetoId)) throw new ErrorEstudio("unknownRef");
  }
  return {
    id: identificador(x.id),
    nombre: texto(x.nombre, MAX_NOMBRE, 1),
    al,
    objetoId,
    condiciones,
    acciones,
  };
}

/**
 * El único guardián. Acepta lo que llegue (JSON de localStorage, del servidor,
 * de un remix ajeno) y devuelve un Mundo íntegro o lanza ErrorEstudio.
 * Nada entra en la casa sin pasar por aquí.
 */
export function validarMundo(x: unknown): Mundo {
  if (!esObjeto(x)) throw new ErrorEstudio("invalid");
  if (x.formato !== FORMATO) throw new ErrorEstudio("corrupt");

  const temaRaw = x.tema;
  if (!esObjeto(temaRaw)) throw new ErrorEstudio("invalid");
  const terreno = String(temaRaw.terreno) as Terreno;
  if (!TERRENOS.includes(terreno)) throw new ErrorEstudio("invalid");
  const tema: Tema = {
    terreno,
    hora: entero(temaRaw.hora, 0, 23),
    niebla: entero(temaRaw.niebla, 0, 100),
    acento: color(`#${String(temaRaw.acento).replace(/^#/, "").slice(0, 6)}`).slice(1),
  };

  const objetosRaw = Array.isArray(x.objetos) ? x.objetos : null;
  if (!objetosRaw) throw new ErrorEstudio("invalid");
  if (objetosRaw.length > MAX_OBJETOS) throw new ErrorEstudio("tooMany");
  const ids = new Set<string>();
  const objetos: Objeto[] = objetosRaw.map((o: unknown) => {
    if (!esObjeto(o)) throw new ErrorEstudio("invalid");
    const id = identificador(o.id);
    if (ids.has(id)) throw new ErrorEstudio("duplicateId");
    ids.add(id);
    const tipo = String(o.tipo) as TipoObjeto;
    if (!TIPOS_OBJETO.includes(tipo)) throw new ErrorEstudio("invalid");
    const p = casilla(o.x, o.y);
    return {
      id,
      tipo,
      x: p.x,
      y: p.y,
      color: color(o.color),
      escala: entero(o.escala, 1, 3),
      solido: o.solido === true,
      nombre: texto(o.nombre, MAX_NOMBRE, 1),
    };
  });

  const personajesRaw = Array.isArray(x.personajes) ? x.personajes : null;
  if (!personajesRaw) throw new ErrorEstudio("invalid");
  if (personajesRaw.length > MAX_PERSONAJES) throw new ErrorEstudio("tooMany");
  const idsPersonaje = new Set<string>();
  const personajes: Personaje[] = personajesRaw.map((p: unknown) => {
    if (!esObjeto(p)) throw new ErrorEstudio("invalid");
    const id = identificador(p.id);
    if (idsPersonaje.has(id)) throw new ErrorEstudio("duplicateId");
    idsPersonaje.add(id);
    const c = casilla(p.x, p.y);
    return { id, nombre: texto(p.nombre, MAX_NOMBRE, 1), x: c.x, y: c.y, color: color(p.color) };
  });

  const variablesRaw = Array.isArray(x.variables) ? x.variables : [];
  if (variablesRaw.length > MAX_VARIABLES) throw new ErrorEstudio("tooMany");
  const variables: Variable[] = variablesRaw.map((v: unknown) => {
    if (!esObjeto(v)) throw new ErrorEstudio("invalid");
    return { nombre: texto(v.nombre, MAX_NOMBRE, 1), valor: entero(v.valor, -999, 999) };
  });

  const reglasRaw = Array.isArray(x.reglas) ? x.reglas : [];
  if (reglasRaw.length > MAX_REGLAS) throw new ErrorEstudio("tooMany");
  const idsRegla = new Set<string>();
  const reglas = reglasRaw.map((r: unknown) => {
    const regla = validarRegla(r, ids);
    if (idsRegla.has(regla.id)) throw new ErrorEstudio("duplicateId");
    idsRegla.add(regla.id);
    return regla;
  });

  const fecha = texto(x.actualizado, 40, 1);
  if (!Number.isFinite(Date.parse(fecha))) throw new ErrorEstudio("invalid");

  const mundo: Mundo = {
    formato: FORMATO,
    id: identificador(x.id),
    nombre: texto(x.nombre, MAX_NOMBRE, 2),
    autor: typeof x.autor === "string" ? texto(x.autor, MAX_NOMBRE, 0) : "",
    actualizado: fecha,
    tema,
    objetos,
    personajes,
    variables,
    reglas,
  };

  if (contarBytes(mundo) > MAX_BYTES) throw new ErrorEstudio("tooLarge");
  return mundo;
}

export function importarMundo(raw: string): Mundo {
  if (new TextEncoder().encode(raw).length > MAX_BYTES * 2) throw new ErrorEstudio("tooLarge");
  let datos: unknown;
  try {
    datos = JSON.parse(raw);
  } catch {
    throw new ErrorEstudio("corrupt");
  }
  return validarMundo(datos);
}

export function clonar(mundo: Mundo): Mundo {
  return JSON.parse(JSON.stringify(mundo)) as Mundo;
}

// ── constructores (los usan el estudio y las plantillas) ─────

export function objetoNuevo(tipo: TipoObjeto, x: number, y: number, nombre?: string): Objeto {
  const p = casilla(x, y);
  const porTipo: Record<TipoObjeto, { color: string; solido: boolean; nombre: string }> = {
    bloque: { color: "#64748b", solido: true, nombre: "Bloque" },
    arbol: { color: "#2f855a", solido: true, nombre: "Árbol" },
    torre: { color: "#94a3b8", solido: true, nombre: "Torre" },
    puerta: { color: "#b7791f", solido: false, nombre: "Puerta" },
    cofre: { color: "#d69e2e", solido: false, nombre: "Cofre" },
    antorcha: { color: "#f6ad55", solido: false, nombre: "Antorcha" },
    bandera: { color: "#e53e3e", solido: false, nombre: "Bandera" },
    agua: { color: "#2b6cb0", solido: true, nombre: "Agua" },
    meta: { color: "#38bdf8", solido: false, nombre: "Meta" },
  };
  const base = porTipo[tipo];
  return {
    id: idNuevo(),
    tipo,
    x: p.x,
    y: p.y,
    color: base.color,
    escala: 1,
    solido: base.solido,
    nombre: nombre?.slice(0, MAX_NOMBRE) || base.nombre,
  };
}

export function personajeNuevo(x: number, y: number, nombre = "Tú"): Personaje {
  const p = casilla(x, y);
  return { id: idNuevo(), nombre: nombre.slice(0, MAX_NOMBRE), x: p.x, y: p.y, color: "#f6c453" };
}

export function mundoNuevo(nombre: string, tema: Partial<Tema> = {}): Mundo {
  return {
    formato: FORMATO,
    id: idNuevo(),
    nombre: nombre.trim().slice(0, MAX_NOMBRE) || "Mi mundo",
    autor: "",
    actualizado: new Date().toISOString(),
    tema: {
      terreno: tema.terreno ?? "pradera",
      hora: tema.hora ?? 18,
      niebla: tema.niebla ?? 20,
      acento: tema.acento ?? "f6c453",
    },
    objetos: [],
    personajes: [personajeNuevo(2, 2)],
    variables: [],
    reglas: [],
  };
}

/** Toca el mundo (para autoguardado) sin validar: uso interno del editor. */
export function tocar(mundo: Mundo): Mundo {
  return { ...mundo, actualizado: new Date().toISOString() };
}
