import { imagenPortableValida } from "./raster";
// Formato portable del Taller. Datos, nunca código ejecutable importado.
export const TIPOS = ["portada", "personaje", "modulo", "herramienta", "juego", "video"] as const;
export type TipoPieza = typeof TIPOS[number];
export type Pieza = {
  imagen?: string;
  id: string; tipo: TipoPieza; titulo: string; texto: string; color: string;
  segundos: number; opciones: string[]; correcta: number;
  operacion: "suma" | "media" | "producto"; campoA: string; campoB: string;
  enlaces: { etiqueta: string; ruta: string }[];
};
export type Proyecto = { formato: "vanguard.taller/1"; id: string; nombre: string; actualizado: string; piezas: Pieza[] };
export const MAX_PIEZAS = 24;
export const MAX_PROYECTOS = 12;
export const MAX_BYTES = 300_000;
export const CLAVE = "vanguard:taller:proyectos:1";
export type CodigoError = "invalid" | "tooLarge" | "pieceLimit" | "projectLimit" | "storageError" | "corrupt" | "conflict" | "invalidGame" | "invalidImage";
export class ErrorTaller extends Error { constructor(public codigo: CodigoError) { super(codigo); } }
export function idNuevo(): string { return typeof crypto !== "undefined" && crypto.randomUUID ? crypto.randomUUID() : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`; }
export function rutaInterna(ruta: string): boolean {
  return /^\/[a-z0-9/_-]*$/.test(ruta) && !ruta.startsWith("//") && !ruta.includes("..");
}
function objeto(x: unknown): x is Record<string, unknown> { return !!x && typeof x === "object" && !Array.isArray(x); }
function texto(x: unknown, max: number, minimo = 0): string {
  if (typeof x !== "string" || x.length > max || x.length < minimo || /[\u0000-\u0008\u000b\u000c\u000e-\u001f]/.test(x)) throw new ErrorTaller("invalid");
  return x;
}
function identificador(x: unknown): string { const s = texto(x, 80, 1); if (!/^[A-Za-z0-9_-]+$/.test(s)) throw new ErrorTaller("invalid"); return s; }
export function validarProyecto(x: unknown): Proyecto {
  if (!objeto(x) || x.formato !== "vanguard.taller/1" || !Array.isArray(x.piezas) || x.piezas.length < 1 || x.piezas.length > MAX_PIEZAS) throw new ErrorTaller("invalid");
  const fecha = texto(x.actualizado, 40, 1);
  if (!Number.isFinite(Date.parse(fecha))) throw new ErrorTaller("invalid");
  const ids = new Set<string>();
  const piezas: Pieza[] = x.piezas.map((v: unknown) => {
    if (!objeto(v) || !TIPOS.includes(v.tipo as TipoPieza) || !Number.isInteger(v.segundos) || Number(v.segundos) < 1 || Number(v.segundos) > 15 || !Array.isArray(v.opciones) || v.opciones.length !== 4 || !Number.isInteger(v.correcta) || Number(v.correcta) < 0 || Number(v.correcta) > 3 || !["suma", "media", "producto"].includes(String(v.operacion)) || !Array.isArray(v.enlaces) || v.enlaces.length > 6) throw new ErrorTaller("invalid");
    const id = identificador(v.id); if (ids.has(id)) throw new ErrorTaller("invalid"); ids.add(id);
    const color = texto(v.color, 7); if (!/^#[0-9a-f]{6}$/i.test(color)) throw new ErrorTaller("invalid");
    if (v.imagen !== undefined && !imagenPortableValida(v.imagen)) throw new ErrorTaller("invalidImage");
    return { ...(typeof v.imagen === "string" ? { imagen: v.imagen } : {}), id, tipo: v.tipo as TipoPieza, titulo: texto(v.titulo, 100), texto: texto(v.texto, 2000), color, segundos: Number(v.segundos), opciones: v.opciones.map((o) => texto(o, 100)), correcta: Number(v.correcta), operacion: v.operacion as Pieza["operacion"], campoA: texto(v.campoA, 60), campoB: texto(v.campoB, 60), enlaces: v.enlaces.map((e: unknown) => {
      if (!objeto(e) || !rutaInterna(String(e.ruta))) throw new ErrorTaller("invalid");
      return { etiqueta: texto(e.etiqueta, 60), ruta: texto(e.ruta, 160) };
    }) };
  });
  const proyecto: Proyecto = { formato: "vanguard.taller/1", id: identificador(x.id), nombre: texto(x.nombre, 100, 1), actualizado: fecha, piezas };
  // El JSON descargado (indentado) también debe poder importarse sin pérdida.
  if (new TextEncoder().encode(JSON.stringify(proyecto, null, 2)).length > MAX_BYTES) throw new ErrorTaller("tooLarge");
  return proyecto;
}
export function importarProyecto(raw: string): Proyecto {
  if (new TextEncoder().encode(raw).length > MAX_BYTES) throw new ErrorTaller("tooLarge");
  try { return validarProyecto(JSON.parse(raw)); } catch (e) { if (e instanceof ErrorTaller) throw e; throw new ErrorTaller("invalid"); }
}
export function piezaNueva(tipo: TipoPieza, titulo: string, textoInicial: string, opciones: string[]): Pieza {
  return { id: idNuevo(), tipo, titulo, texto: textoInicial, color: "#f6c453", segundos: 4, opciones: opciones.slice(0, 4), correcta: 0, operacion: "suma", campoA: "A", campoB: "B", enlaces: [] };
}
export function proyectoNuevo(nombre: string, pieza: Pieza): Proyecto { return { formato: "vanguard.taller/1", id: idNuevo(), nombre, actualizado: new Date().toISOString(), piezas: [pieza] }; }
export function calcular(a: number, b: number, op: Pieza["operacion"]): number | null {
  if (!Number.isFinite(a) || !Number.isFinite(b)) return null;
  const r = op === "suma" ? a + b : op === "media" ? (a + b) / 2 : a * b;
  return Number.isFinite(r) ? r : null;
}
export function duracion(p: Proyecto): number { return p.piezas.reduce((s, pieza) => s + pieza.segundos, 0); }
export function piezaEnTiempo(p: Proyecto, segundos: number): Pieza {
  let acumulado = 0;
  for (const pieza of p.piezas) { acumulado += pieza.segundos; if (segundos < acumulado) return pieza; }
  return p.piezas[p.piezas.length - 1];
}
export type Almacen = Pick<Storage, "getItem" | "setItem" | "removeItem">;
export function leerBiblioteca(almacen: Almacen): Proyecto[] {
  let raw: string | null;
  try { raw = almacen.getItem(CLAVE); } catch { throw new ErrorTaller("storageError"); }
  if (raw === null) return [];
  try {
    if (new TextEncoder().encode(raw).length > MAX_BYTES * MAX_PROYECTOS) throw new Error();
    const datos: unknown = JSON.parse(raw);
    if (!Array.isArray(datos) || datos.length > MAX_PROYECTOS) throw new Error();
    const proyectos = datos.map(validarProyecto);
    if (new Set(proyectos.map((p) => p.id)).size !== proyectos.length) throw new Error();
    return proyectos;
  } catch { throw new ErrorTaller("corrupt"); }
}
export function guardarProyecto(almacen: Almacen, proyecto: Proyecto, versionEsperada: string | null): Proyecto[] {
  const p = validarProyecto(proyecto);
  const proyectos = leerBiblioteca(almacen);
  const anterior = proyectos.find((v) => v.id === p.id);
  if ((anterior?.actualizado ?? null) !== versionEsperada) throw new ErrorTaller("conflict");
  if (!anterior && proyectos.length >= MAX_PROYECTOS) throw new ErrorTaller("projectLimit");
  // Revision única incluso si dos guardados suceden en el mismo milisegundo.
  p.actualizado = new Date(Math.max(Date.now(), Date.parse(anterior?.actualizado ?? "1970-01-01") + 1)).toISOString();
  const nuevos = [p, ...proyectos.filter((v) => v.id !== p.id)];
  try { almacen.setItem(CLAVE, JSON.stringify(nuevos)); } catch { throw new ErrorTaller("storageError"); }
  return nuevos;
}
export function borrarProyecto(almacen: Almacen, id: string, versionEsperada: string): Proyecto[] {
  const proyectos = leerBiblioteca(almacen);
  const actual = proyectos.find((p) => p.id === id);
  if (!actual || actual.actualizado !== versionEsperada) throw new ErrorTaller("conflict");
  const nuevos = proyectos.filter((p) => p.id !== id);
  try { almacen.setItem(CLAVE, JSON.stringify(nuevos)); } catch { throw new ErrorTaller("storageError"); }
  return nuevos;
}
