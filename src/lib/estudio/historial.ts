// ============================================================
// v474.0 EL ESTUDIO — HISTORIAL Y MEMORIA (deshacer sin perder nada)
//
// Dos ideas, una ley: el trabajo del creador NUNCA se pierde por un clic.
//   ① La PILA de deshacer/rehacer (funciones puras, probadas sin navegador).
//   ② La MEMORIA del navegador: proyectos guardados + sesión con sus
//      versiones (autoguardado). Un mundo guardado se valida al LEERLO: si
//      alguien manipuló el localStorage, no entra.
// ============================================================

import { MAX_BYTES, importarMundo, validarMundo, type Mundo } from "./modelo";

export const CLAVE_MUNDOS = "vanguard:estudio:mundos:1";
export const CLAVE_SESION = "vanguard:estudio:sesion:1";
export const MAX_MUNDOS = 12;
export const MAX_VERSIONES = 8;
export const MAX_PILA = 40;

export type Pila = { antes: Mundo[]; despues: Mundo[] };

export function pilaNueva(): Pila {
  return { antes: [], despues: [] };
}

/** Guarda el estado actual como punto al que volver. */
export function empujar(pila: Pila, mundo: Mundo): Pila {
  return { antes: [...pila.antes, mundo].slice(-MAX_PILA), despues: [] };
}

export function deshacer(pila: Pila, actual: Mundo): { mundo: Mundo; pila: Pila } | null {
  if (pila.antes.length === 0) return null;
  const antes = [...pila.antes];
  const mundo = antes.pop() as Mundo;
  return { mundo, pila: { antes, despues: [actual, ...pila.despues].slice(0, MAX_PILA) } };
}

export function rehacer(pila: Pila, actual: Mundo): { mundo: Mundo; pila: Pila } | null {
  if (pila.despues.length === 0) return null;
  const despues = [...pila.despues];
  const mundo = despues.shift() as Mundo;
  return { mundo, pila: { antes: [...pila.antes, actual].slice(-MAX_PILA), despues } };
}

export type Version = { fecha: string; nombre: string; mundo: string };

/** Una versión es una foto serializada: se puede volver a ella tal cual. */
export function versionDe(mundo: Mundo): Version {
  return { fecha: new Date().toISOString(), nombre: mundo.nombre, mundo: JSON.stringify(mundo) };
}

export function anadirVersion(versiones: Version[], mundo: Mundo): Version[] {
  const nueva = versionDe(mundo);
  const ultima = versiones[0];
  // si nada cambió desde la última foto, no se duplica (el historial no miente)
  if (ultima && ultima.mundo === nueva.mundo) return versiones;
  return [nueva, ...versiones].slice(0, MAX_VERSIONES);
}

export function mundoDeVersion(v: Version): Mundo | null {
  try {
    return importarMundo(v.mundo);
  } catch {
    return null;
  }
}

// ── almacenamiento (inyectable: se prueba con un doble) ──────
type Lector = { getItem(clave: string): string | null };
type Escritor = Lector & { setItem(clave: string, valor: string): void; removeItem?(clave: string): void };

export function leerMundos(almacen: Lector): Mundo[] {
  const crudo = almacen.getItem(CLAVE_MUNDOS);
  if (!crudo) return [];
  if (crudo.length > MAX_BYTES * MAX_MUNDOS) return [];
  try {
    const lista = JSON.parse(crudo) as unknown;
    if (!Array.isArray(lista)) return [];
    const mundos: Mundo[] = [];
    for (const m of lista) {
      try {
        mundos.push(validarMundo(m));
      } catch {
        // un proyecto corrupto se descarta solo; los demás siguen vivos
      }
    }
    return mundos.slice(0, MAX_MUNDOS);
  } catch {
    return [];
  }
}

export function guardarMundo(almacen: Escritor, mundo: Mundo): Mundo[] {
  const actuales = leerMundos(almacen).filter((m) => m.id !== mundo.id);
  const lista = [mundo, ...actuales].slice(0, MAX_MUNDOS);
  almacen.setItem(CLAVE_MUNDOS, JSON.stringify(lista));
  return lista;
}

export function borrarMundo(almacen: Escritor, id: string): Mundo[] {
  const lista = leerMundos(almacen).filter((m) => m.id !== id);
  almacen.setItem(CLAVE_MUNDOS, JSON.stringify(lista));
  return lista;
}

export type Sesion = { mundo: Mundo; versiones: Version[] };

export function leerSesion(almacen: Lector): Sesion | null {
  const crudo = almacen.getItem(CLAVE_SESION);
  if (!crudo) return null;
  try {
    const datos = JSON.parse(crudo) as { mundo?: unknown; versiones?: unknown };
    const mundo = validarMundo(datos.mundo);
    const versiones: Version[] = Array.isArray(datos.versiones)
      ? (datos.versiones as Version[])
          .filter((v) => v && typeof v.fecha === "string" && typeof v.mundo === "string")
          .slice(0, MAX_VERSIONES)
      : [];
    return { mundo, versiones };
  } catch {
    return null;
  }
}

export function guardarSesion(almacen: Escritor, mundo: Mundo, versiones: Version[]): void {
  almacen.setItem(CLAVE_SESION, JSON.stringify({ mundo, versiones: versiones.slice(0, MAX_VERSIONES) }));
}

export function borrarSesion(almacen: Escritor): void {
  almacen.removeItem?.(CLAVE_SESION);
}
