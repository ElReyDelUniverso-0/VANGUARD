// ═══════════════════════════════════════════════════════════════════
// VANGUARD ALIENS · ALMACÉN LOCAL (almacen.ts)
//
// Guardado del universo en el navegador (localStorage). Sin servidores.
// ═══════════════════════════════════════════════════════════════════

export const ALMACEN_KEY = "vg-aliens-universo-v1";

/** guarda el universo en localStorage */
export function guardarUniverso(universo: unknown): { ok: boolean; error?: string } {
  try {
    localStorage.setItem(ALMACEN_KEY, JSON.stringify(universo));
    return { ok: true };
  } catch {
    return { ok: false, error: "No se pudo guardar" };
  }
}

/** carga el universo desde localStorage */
export function cargarUniverso<T>(): T | null {
  try {
    const raw = localStorage.getItem(ALMACEN_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

/** borra el guardado local */
export function borrarUniverso(): { ok: boolean } {
  try {
    localStorage.removeItem(ALMACEN_KEY);
    return { ok: true };
  } catch {
    return { ok: false };
  }
}
