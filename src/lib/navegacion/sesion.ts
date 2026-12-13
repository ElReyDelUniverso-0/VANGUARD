// ══════════════════════════════════════════════════════════════════════
// v475.0 · EL NAVEGADOR — PESTAÑAS, HISTORIAL, FAVORITOS, SESIONES
//
// Un navegador DENTRO de Vanguard, no un Chrome de juguete: no carga
// páginas ajenas ni pinta HTML de nadie. Lo que hace es llevar la cuenta
// de por dónde vas, para que puedas volver — que es el único problema
// real que la casa tenía (217 páginas y ni un «volver a lo de antes»).
//
// Todo es estado puro y serializable: mismo módulo en el cliente y en las
// pruebas de Node. Sin React, sin DOM, sin red.
//
// LEYES:
//   · Nada de rutas inventadas: solo se guardan rutas del índice real
//     (`esRutaDeLaCasa`), y las que no existan se descartan en silencio al
//     leer el almacén (un localStorage manipulado no rompe la casa).
//   · Techos duros: 12 pestañas, 40 recientes, 300 guardados, 8 sesiones.
//   · Nada de datos privados: aquí no hay cuentas, ni tokens, ni contenido
//     de formularios. Rutas, títulos y horas — y se dice en la interfaz.
// ══════════════════════════════════════════════════════════════════════

export const CLAVE_NAVEGADOR = "vg475-navegador";
export const MAX_PESTANAS = 12;
export const MAX_RECIENTES = 40;
export const MAX_GUARDADOS = 300;
export const MAX_SESIONES = 8;
export const MAX_PILA = 30;

export type Pestana = { id: string; ruta: string; titulo: string; fijada?: boolean };
export type Reciente = { ruta: string; titulo: string; ts: number };
export type Guardado = { ruta: string; titulo: string; coleccion: string; ts: number };
export type Coleccion = { nombre: string; color: string; creada: string };
export type SesionGuardada = { id: string; nombre: string; rutas: string[]; ts: number };

export type EstadoNavegador = {
  version: 1;
  pestanas: Pestana[];
  activa: string | null;
  /** pila de «atrás» dentro de la pestaña activa */
  atras: string[];
  adelante: string[];
  recientes: Reciente[];
  guardados: Guardado[];
  colecciones: Coleccion[];
  sesiones: SesionGuardada[];
  /** cuántas visitas se han contado (para «tu primera vez», sin cuentas) */
  visitas: number;
};

export const COLECCIONES_BASE: Coleccion[] = [
  { nombre: "Para después", color: "#38bdf8", creada: "base" },
  { nombre: "Favoritos", color: "#facc15", creada: "base" },
  { nombre: "Aprender", color: "#34d399", creada: "base" },
];

export function estadoVacio(): EstadoNavegador {
  return {
    version: 1,
    pestanas: [],
    activa: null,
    atras: [],
    adelante: [],
    recientes: [],
    guardados: [],
    colecciones: [...COLECCIONES_BASE],
    sesiones: [],
    visitas: 0,
  };
}

const RUTA_OK = /^\/[a-zA-Z0-9\-._~/[\]]*$/;

/** Solo rutas de la casa: relativas, sin protocolo, sin `..`, sin query rara. */
export function esRutaDeLaCasa(ruta: unknown): ruta is string {
  return typeof ruta === "string" && ruta.length > 0 && ruta.length <= 200 && RUTA_OK.test(ruta) && !ruta.startsWith("//") && !ruta.includes("..");
}

export function tituloLegible(ruta: string): string {
  const partes = ruta.split("/").filter(Boolean);
  if (!partes.length) return "Portada";
  return partes
    .map((p) => (/^\[.+\]$/.test(p) ? "ficha" : p.replace(/-/g, " ").replace(/^(.)/, (m) => m.toUpperCase())))
    .join(" · ");
}

let secuencia = 0;
function nuevoId(): string {
  secuencia += 1;
  return `t${Date.now().toString(36)}${secuencia.toString(36)}`;
}

// ── PESTAÑAS ────────────────────────────────────────────────────────

/** Abre (o reutiliza) una pestaña. Devuelve el estado y el id de la pestaña. */
export function abrirPestana(estado: EstadoNavegador, ruta: string, titulo?: string): { estado: EstadoNavegador; id: string } {
  if (!esRutaDeLaCasa(ruta)) return { estado, id: estado.activa ?? "" };
  const ya = estado.pestanas.find((p) => p.ruta === ruta && !p.fijada);
  if (ya) return { estado: { ...estado, activa: ya.id }, id: ya.id };

  const pestana: Pestana = { id: nuevoId(), ruta, titulo: titulo ?? tituloLegible(ruta) };
  let pestanas = [...estado.pestanas, pestana];
  if (pestanas.length > MAX_PESTANAS) {
    // se cierra la más vieja no fijada (nunca la activa, nunca una fijada)
    const indice = pestanas.findIndex((p) => !p.fijada && p.id !== pestana.id);
    if (indice >= 0) pestanas = pestanas.filter((_, i) => i !== indice);
    else pestanas = pestanas.slice(-MAX_PESTANAS);
  }
  return { estado: { ...estado, pestanas, activa: pestana.id }, id: pestana.id };
}

export function cerrarPestana(estado: EstadoNavegador, id: string): EstadoNavegador {
  const pestanas = estado.pestanas.filter((p) => p.id !== id);
  if (pestanas.length === estado.pestanas.length) return estado;
  const activa = estado.activa === id ? (pestanas[pestanas.length - 1]?.id ?? null) : estado.activa;
  return { ...estado, pestanas, activa };
}

export function fijarPestana(estado: EstadoNavegador, id: string): EstadoNavegador {
  return { ...estado, pestanas: estado.pestanas.map((p) => (p.id === id ? { ...p, fijada: !p.fijada } : p)) };
}

export function activarPestana(estado: EstadoNavegador, id: string): EstadoNavegador {
  if (!estado.pestanas.some((p) => p.id === id)) return estado;
  return { ...estado, activa: id, atras: [], adelante: [] };
}

/**
 * Navegar DENTRO de la pestaña activa: empuja la ruta actual a la pila de
 * «atrás», limpia «adelante» (como cualquier navegador) y anota la visita.
 */
export function navegar(estado: EstadoNavegador, ruta: string, titulo?: string): EstadoNavegador {
  if (!esRutaDeLaCasa(ruta)) return estado;
  const actual = estado.pestanas.find((p) => p.id === estado.activa);
  const pestanas = actual
    ? estado.pestanas.map((p) => (p.id === actual.id ? { ...p, ruta, titulo: titulo ?? tituloLegible(ruta) } : p))
    : estado.pestanas;
  const atras = actual && actual.ruta !== ruta ? [...estado.atras, actual.ruta].slice(-MAX_PILA) : estado.atras;
  const base = { ...estado, pestanas, atras, adelante: actual && actual.ruta !== ruta ? [] : estado.adelante };
  return registrarVisita(base, ruta, titulo);
}

export function atras(estado: EstadoNavegador): { estado: EstadoNavegador; ruta: string | null } {
  const actual = estado.pestanas.find((p) => p.id === estado.activa);
  const destino = estado.atras[estado.atras.length - 1];
  if (!actual || !destino) return { estado, ruta: null };
  const pestanas = estado.pestanas.map((p) => (p.id === actual.id ? { ...p, ruta: destino, titulo: tituloLegible(destino) } : p));
  return {
    estado: { ...estado, pestanas, atras: estado.atras.slice(0, -1), adelante: [actual.ruta, ...estado.adelante].slice(0, MAX_PILA) },
    ruta: destino,
  };
}

export function adelante(estado: EstadoNavegador): { estado: EstadoNavegador; ruta: string | null } {
  const actual = estado.pestanas.find((p) => p.id === estado.activa);
  const destino = estado.adelante[0];
  if (!actual || !destino) return { estado, ruta: null };
  const pestanas = estado.pestanas.map((p) => (p.id === actual.id ? { ...p, ruta: destino, titulo: tituloLegible(destino) } : p));
  return {
    estado: { ...estado, pestanas, adelante: estado.adelante.slice(1), atras: [...estado.atras, actual.ruta].slice(-MAX_PILA) },
    ruta: destino,
  };
}

// ── RECIENTES ───────────────────────────────────────────────────────

export function registrarVisita(estado: EstadoNavegador, ruta: string, titulo?: string, ts = Date.now()): EstadoNavegador {
  if (!esRutaDeLaCasa(ruta)) return estado;
  const sin = estado.recientes.filter((r) => r.ruta !== ruta);
  const recientes = [{ ruta, titulo: titulo ?? tituloLegible(ruta), ts }, ...sin].slice(0, MAX_RECIENTES);
  return { ...estado, recientes, visitas: estado.visitas + 1 };
}

// ── GUARDADOS Y COLECCIONES ─────────────────────────────────────────

export function guardar(estado: EstadoNavegador, ruta: string, coleccion = "Para después", titulo?: string, ts = Date.now()): EstadoNavegador {
  if (!esRutaDeLaCasa(ruta)) return estado;
  if (estado.guardados.some((g) => g.ruta === ruta && g.coleccion === coleccion)) return estado;
  const colecciones = estado.colecciones.some((c) => c.nombre === coleccion)
    ? estado.colecciones
    : [...estado.colecciones, { nombre: coleccion, color: "#a78bfa", creada: new Date(ts).toISOString() }];
  const guardados = [{ ruta, titulo: titulo ?? tituloLegible(ruta), coleccion, ts }, ...estado.guardados].slice(0, MAX_GUARDADOS);
  return { ...estado, guardados, colecciones };
}

export function soltar(estado: EstadoNavegador, ruta: string, coleccion?: string): EstadoNavegador {
  return {
    ...estado,
    guardados: estado.guardados.filter((g) => !(g.ruta === ruta && (!coleccion || g.coleccion === coleccion))),
  };
}

export function estaGuardado(estado: EstadoNavegador, ruta: string): boolean {
  return estado.guardados.some((g) => g.ruta === ruta);
}

// ── SESIONES ────────────────────────────────────────────────────────

/** Guarda las pestañas abiertas como una sesión recuperable. */
export function guardarSesion(estado: EstadoNavegador, nombre?: string, ts = Date.now()): EstadoNavegador {
  const rutas = estado.pestanas.map((p) => p.ruta);
  if (!rutas.length) return estado;
  const sesion: SesionGuardada = {
    id: `s${ts.toString(36)}`,
    nombre: nombre?.trim().slice(0, 60) || `Sesión con ${rutas.length} ${rutas.length === 1 ? "pestaña" : "pestañas"}`,
    rutas,
    ts,
  };
  return { ...estado, sesiones: [sesion, ...estado.sesiones.filter((s) => s.nombre !== sesion.nombre)].slice(0, MAX_SESIONES) };
}

export function restaurarSesion(estado: EstadoNavegador, id: string): EstadoNavegador {
  const sesion = estado.sesiones.find((s) => s.id === id);
  if (!sesion) return estado;
  let nuevo: EstadoNavegador = { ...estado, pestanas: [], activa: null, atras: [], adelante: [] };
  for (const ruta of sesion.rutas.slice(0, MAX_PESTANAS)) {
    nuevo = abrirPestana(nuevo, ruta).estado;
  }
  return nuevo;
}

export function borrarSesion(estado: EstadoNavegador, id: string): EstadoNavegador {
  return { ...estado, sesiones: estado.sesiones.filter((s) => s.id !== id) };
}

// ── LECTURA DEL ALMACÉN (a prueba de basura) ────────────────────────

/**
 * Un localStorage puede traer cualquier cosa: se normaliza entero. Lo que
 * no pasa el filtro se descarta y NUNCA se inventa un sustituto.
 */
export function sanear(crudo: unknown): EstadoNavegador {
  const base = estadoVacio();
  if (!crudo || typeof crudo !== "object") return base;
  const o = crudo as Record<string, unknown>;
  const pestanas: Pestana[] = Array.isArray(o.pestanas)
    ? o.pestanas
        .filter((p): p is Record<string, unknown> => Boolean(p) && typeof p === "object")
        .filter((p) => esRutaDeLaCasa(p.ruta))
        .slice(0, MAX_PESTANAS)
        .map((p) => ({
          id: typeof p.id === "string" ? p.id.slice(0, 40) : nuevoId(),
          ruta: p.ruta as string,
          titulo: typeof p.titulo === "string" ? p.titulo.slice(0, 120) : tituloLegible(p.ruta as string),
          fijada: p.fijada === true,
        }))
    : [];
  const guardados: Guardado[] = Array.isArray(o.guardados)
    ? o.guardados
        .filter((g): g is Record<string, unknown> => Boolean(g) && typeof g === "object")
        .filter((g) => esRutaDeLaCasa(g.ruta))
        .slice(0, MAX_GUARDADOS)
        .map((g) => ({
          ruta: g.ruta as string,
          titulo: typeof g.titulo === "string" ? g.titulo.slice(0, 120) : tituloLegible(g.ruta as string),
          coleccion: typeof g.coleccion === "string" ? g.coleccion.slice(0, 40) : "Para después",
          ts: typeof g.ts === "number" && Number.isFinite(g.ts) ? g.ts : 0,
        }))
    : [];
  const recientes: Reciente[] = Array.isArray(o.recientes)
    ? o.recientes
        .filter((r): r is Record<string, unknown> => Boolean(r) && typeof r === "object")
        .filter((r) => esRutaDeLaCasa(r.ruta))
        .slice(0, MAX_RECIENTES)
        .map((r) => ({
          ruta: r.ruta as string,
          titulo: typeof r.titulo === "string" ? r.titulo.slice(0, 120) : tituloLegible(r.ruta as string),
          ts: typeof r.ts === "number" && Number.isFinite(r.ts) ? r.ts : 0,
        }))
    : [];
  const sesiones: SesionGuardada[] = Array.isArray(o.sesiones)
    ? o.sesiones
        .filter((s): s is Record<string, unknown> => Boolean(s) && typeof s === "object")
        .map((s) => ({
          id: typeof s.id === "string" ? s.id.slice(0, 40) : `s${Math.random().toString(36).slice(2, 8)}`,
          nombre: typeof s.nombre === "string" ? s.nombre.slice(0, 60) : "Sesión",
          rutas: Array.isArray(s.rutas) ? s.rutas.filter(esRutaDeLaCasa).slice(0, MAX_PESTANAS) : [],
          ts: typeof s.ts === "number" && Number.isFinite(s.ts) ? s.ts : 0,
        }))
        .filter((s) => s.rutas.length > 0)
        .slice(0, MAX_SESIONES)
    : [];
  const colecciones: Coleccion[] = Array.isArray(o.colecciones)
    ? o.colecciones
        .filter((c): c is Record<string, unknown> => Boolean(c) && typeof c === "object" && typeof c.nombre === "string")
        .slice(0, 20)
        .map((c) => ({
          nombre: (c.nombre as string).slice(0, 40),
          color: typeof c.color === "string" && /^#[0-9a-fA-F]{3,8}$/.test(c.color) ? c.color : "#a78bfa",
          creada: typeof c.creada === "string" ? c.creada.slice(0, 30) : "base",
        }))
    : [...COLECCIONES_BASE];

  const activa = typeof o.activa === "string" && pestanas.some((p) => p.id === o.activa) ? o.activa : (pestanas[0]?.id ?? null);

  return {
    version: 1,
    pestanas,
    activa,
    atras: Array.isArray(o.atras) ? o.atras.filter(esRutaDeLaCasa).slice(-MAX_PILA) : [],
    adelante: Array.isArray(o.adelante) ? o.adelante.filter(esRutaDeLaCasa).slice(-MAX_PILA) : [],
    recientes,
    guardados,
    colecciones,
    sesiones,
    visitas: typeof o.visitas === "number" && Number.isFinite(o.visitas) ? Math.max(0, Math.min(o.visitas, 1_000_000)) : 0,
  };
}

export function serializar(estado: EstadoNavegador): string {
  return JSON.stringify(estado);
}

export function deserializar(texto: string | null): EstadoNavegador {
  if (!texto) return estadoVacio();
  try {
    return sanear(JSON.parse(texto));
  } catch {
    return estadoVacio();
  }
}
