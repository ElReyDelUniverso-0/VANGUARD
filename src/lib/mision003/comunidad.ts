// ═══════════════════════════════════════════════════════════════════════════
// v473.2 · MISIÓN 003 — LA COMUNIDAD: SEGUIR, GUARDAR Y TENER GALERÍA
//
// Lo que faltaba de verdad del punto 4 del mandato: seguir a un creador,
// guardar lo que te gusta y tener tus cosas en un sitio.
//
// POR QUÉ VIVE AQUÍ Y NO EN UNA TABLA NUEVA: la casa no puede crear tablas en
// D1 desde este entorno (el token de Cloudflare está atado a una IP y las
// migraciones se aplican a mano). Inventar un endpoint que escriba en una
// tabla que no existe sería romper producción el día del despliegue. Así que
// se hace como TODO lo tuyo en esta casa: en tu aparato, sin cuenta, sin
// cookies de terceros, exportable y borrable.
//
// LO QUE NO ES: no es un contador público de seguidores (no se inventa fama
// que nadie ha ganado). Es tu lista. La fama real de la casa se mide con lo
// que ya mide `/api/creadores/fama`.
// ═══════════════════════════════════════════════════════════════════════════

export const CLAVE_COMUNIDAD = "vg:mision003:comunidad:v1";

export type ObraGuardada = {
  id: string;
  titulo: string;
  autor: string;
  resumen: string;
  cuando: number;
};

export type Comunidad = {
  v: 1;
  /** alias de creadores que sigues (en minúsculas, tal cual los da la casa) */
  sigue: string[];
  /** obras guardadas, con su título ya resuelto para poder pintarlas sin red */
  guardadas: ObraGuardada[];
  /** salas marcadas como favoritas (ruta limpia) */
  salas: string[];
};

export function comunidadVacia(): Comunidad {
  return { v: 1, sigue: [], guardadas: [], salas: [] };
}

function hayAlmacen(): boolean {
  try {
    return typeof window !== "undefined" && !!window.localStorage;
  } catch {
    return false;
  }
}

export function sanearComunidad(datos: unknown): Comunidad {
  const base = comunidadVacia();
  if (!datos || typeof datos !== "object") return base;
  const d = datos as Partial<Comunidad>;
  if (d.v !== 1) return base;
  const textos = (x: unknown) =>
    Array.isArray(x) ? x.filter((s): s is string => typeof s === "string").slice(0, 500) : [];
  const guardadas = Array.isArray(d.guardadas)
    ? d.guardadas
        .filter((g): g is ObraGuardada => !!g && typeof (g as ObraGuardada).id === "string")
        .slice(0, 300)
    : [];
  return { v: 1, sigue: textos(d.sigue), guardadas, salas: textos(d.salas) };
}

export function leerComunidad(): Comunidad {
  if (!hayAlmacen()) return comunidadVacia();
  try {
    const bruto = window.localStorage.getItem(CLAVE_COMUNIDAD);
    return bruto ? sanearComunidad(JSON.parse(bruto)) : comunidadVacia();
  } catch {
    return comunidadVacia();
  }
}

export function guardarComunidad(c: Comunidad): Comunidad {
  const limpia: Comunidad = {
    v: 1,
    sigue: [...new Set(c.sigue.map((s) => s.trim().toLowerCase()).filter(Boolean))].slice(0, 500),
    guardadas: c.guardadas.slice(0, 300),
    salas: [...new Set(c.salas)].slice(0, 500),
  };
  if (hayAlmacen()) {
    try {
      window.localStorage.setItem(CLAVE_COMUNIDAD, JSON.stringify(limpia));
    } catch {
      /* sin almacenamiento: la casa sigue, solo no recuerda */
    }
  }
  return limpia;
}

export function alternarSigue(alias: string): Comunidad {
  const c = leerComunidad();
  const a = alias.trim().toLowerCase();
  if (!a) return c;
  c.sigue = c.sigue.includes(a) ? c.sigue.filter((s) => s !== a) : [...c.sigue, a];
  return guardarComunidad(c);
}

export function sigueA(alias: string): boolean {
  return leerComunidad().sigue.includes(alias.trim().toLowerCase());
}

export function guardarObra(o: Omit<ObraGuardada, "cuando">): Comunidad {
  const c = leerComunidad();
  if (!c.guardadas.some((g) => g.id === o.id)) {
    c.guardadas = [{ ...o, cuando: Date.now() }, ...c.guardadas].slice(0, 300);
  }
  return guardarComunidad(c);
}

export function soltarObra(id: string): Comunidad {
  const c = leerComunidad();
  c.guardadas = c.guardadas.filter((g) => g.id !== id);
  return guardarComunidad(c);
}

export function alternarSalaFavorita(ruta: string): Comunidad {
  const c = leerComunidad();
  const r = ruta.split("#")[0].split("?")[0];
  c.salas = c.salas.includes(r) ? c.salas.filter((s) => s !== r) : [...c.salas, r];
  return guardarComunidad(c);
}

/** Cuántas cosas tienes ya guardadas (para las cifras de la pantalla). */
export function cuentaComunidad(c: Comunidad): { sigue: number; guardadas: number; salas: number } {
  return { sigue: c.sigue.length, guardadas: c.guardadas.length, salas: c.salas.length };
}

// ───────────────────────────────────────────────────────────────────────────
// LA RED, SOLO PARA LO PÚBLICO
// Se leen obras aprobadas de la casa (`/api/creadores/obras`, que solo devuelve
// estado APROBADO). Todo fallo se trata como «no hay nada que enseñar», nunca
// como error de pantalla.
// ───────────────────────────────────────────────────────────────────────────

export type ObraLite = {
  id: string;
  titulo: string;
  autor: string;
  resumen: string;
  clase: string;
  etiquetas: string[];
  destacada: boolean;
  valoracion: { suma: number; n: number };
  creada: number;
};

export async function obrasPublicas(opciones: { autor?: string; texto?: string; limite?: number } = {}): Promise<ObraLite[]> {
  const p = new URLSearchParams();
  if (opciones.autor) p.set("texto", opciones.autor);
  else if (opciones.texto) p.set("texto", opciones.texto);
  p.set("limite", String(opciones.limite ?? 24));
  try {
    const r = await fetch(`/api/creadores/obras?${p.toString()}`, { headers: { accept: "application/json" } });
    if (!r.ok) return [];
    const d = (await r.json()) as { obras?: ObraLite[] };
    const lista = Array.isArray(d.obras) ? d.obras : [];
    // si se pidió un autor, se filtra en cliente: el buscador de la casa casa
    // texto libre y podría traer obras que solo lo mencionan
    if (opciones.autor) {
      const a = opciones.autor.toLowerCase();
      return lista.filter((o) => (o.autor ?? "").toLowerCase() === a);
    }
    return lista;
  } catch {
    return [];
  }
}

export function valoracionMedia(o: Pick<ObraLite, "valoracion">): number | null {
  if (!o.valoracion || !o.valoracion.n) return null;
  return o.valoracion.suma / o.valoracion.n;
}
