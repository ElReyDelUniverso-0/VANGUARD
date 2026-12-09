// ═══════════════════════════════════════════════════════════════════
// VANGUARD ECOSISTEMA · CAPA DE DATOS (ecosistema-lib.ts)
//
// El ecosistema 3D: un círculo donde orbitan las diez familias de la casa.
// Cada familia es un NODO orbital; el visitante SACA nodos al círculo y los
// lleva a su MESA PERSONAL (modulos, mapas, archivos), puede EXPLORAR
// archivos, CREAR archivos y RELACIONARlos. Todo se guarda en el navegador
// (localStorage), sin red: la página se construye una vez y el 3D corre
// en el cliente.
// ═══════════════════════════════════════════════════════════════════

import { EJES, type Eje } from "@/lib/experiencia/registro";

/** Los tipos de cosa que puede sacar el visitante al círculo. */
export type ItemTipo = "modulo" | "mapa" | "archivo";

/** Una cosa sacada al círculo y arrastrada a la mesa personal. */
export type ItemEco = {
  id: string;
  tipo: ItemTipo;
  titulo: string;
  descripcion: string;
  /** ruta real de la casa, si la cosa viene de una experiencia existente */
  href?: string;
  /** color de la familia origen */
  color: string;
  /** familia origen (ClaveEje) */
  familia?: string;
  /** texto libre, cuando el visitante CREA un archivo */
  nota?: string;
  creado: number;
};

/** Una relación entre dos cosas de la mesa. */
export type RelacionEco = {
  id: string;
  desde: string;
  hasta: string;
  motivo: string;
};

/** Mesa personal completa. */
export type MesaEco = {
  items: ItemEco[];
  relaciones: RelacionEco[];
};

export const MESA_KEY = "vg-ecosistema-mesa-v1";

/* ── Nodos orbitales: las diez familias ─────────────────────────── */

export type NodoFamilia = {
  id: string;
  numero: string;
  nombre: string;
  lema: string;
  promesa: string;
  puerta: string;
  color: string;
  img: string;
  experiencias: { nombre: string; href: string; detalle: string; img?: string }[];
};

/** Las diez familias como nodos del círculo 3D. */
export function nodosFamilias(): NodoFamilia[] {
  return EJES.map((e: Eje) => ({
    id: e.id,
    numero: e.numero,
    nombre: e.nombre,
    lema: e.lema,
    promesa: e.promesa,
    puerta: e.puerta,
    color: e.color,
    img: e.img,
    experiencias: e.experiencias,
  }));
}

/* ── Clasificación de experiencias: módulo / mapa / archivo ─────── */

/** ¿La experiencia es un módulo (tiene portada de módulo)? */
export function esModulo(exp: { img?: string; href: string }): boolean {
  return Boolean(exp.img) || exp.href.startsWith("/modulo/");
}

/** ¿La experiencia es un mapa o exploración geográfica? */
export function esMapa(exp: { href: string }): boolean {
  return /mapas|tierra|mundo|atlas|globo|geo/i.test(exp.href);
}

/** ¿La experiencia es un archivo / expediente / memoria? */
export function esArchivo(exp: { href: string }): boolean {
  return /memoria|archivo|documento|expediente|catalogo|biblioteca/i.test(exp.href);
}

/**
 * Lo que se puede SACAR de una familia: sus módulos, sus mapas y sus
 * archivos. Si no hay de un tipo, se omite (no se inventa).
 */
export function sacarDeFamilia(familia: NodoFamilia): { tipo: ItemTipo; titulo: string; href: string; detalle: string; img?: string }[] {
  const salida: { tipo: ItemTipo; titulo: string; href: string; detalle: string; img?: string }[] = [];
  for (const exp of familia.experiencias) {
    let tipo: ItemTipo | null = null;
    if (esModulo(exp)) tipo = "modulo";
    else if (esMapa(exp)) tipo = "mapa";
    else if (esArchivo(exp)) tipo = "archivo";
    if (tipo) {
      salida.push({ tipo, titulo: exp.nombre, href: exp.href, detalle: exp.detalle, img: exp.img });
    }
  }
  return salida;
}

/* ── Helpers de la mesa personal ─────────────────────────────────── */

function nuevoId(prefijo: string): string {
  return `${prefijo}-${Date.now().toString(36)}-${Math.floor(Math.random() * 1e6).toString(36)}`;
}

/** Crea un item a partir de una experiencia sacada del círculo. */
export function itemDeExperiencia(
  familia: NodoFamilia,
  exp: { tipo: ItemTipo; titulo: string; href: string; detalle: string }
): ItemEco {
  return {
    id: nuevoId("ECO"),
    tipo: exp.tipo,
    titulo: exp.titulo,
    descripcion: exp.detalle,
    href: exp.href,
    color: familia.color,
    familia: familia.id,
    creado: Date.now(),
  };
}

/** Crea un archivo nuevo (nota del visitante). */
export function crearArchivo(titulo: string, nota: string): ItemEco {
  return {
    id: nuevoId("ARC"),
    tipo: "archivo",
    titulo: titulo.trim() || "Archivo nuevo",
    descripcion: nota.trim() || "Sin nota.",
    color: "#a78bfa",
    nota: nota.trim(),
    creado: Date.now(),
  };
}

/** Relaciona dos items de la mesa. */
export function crearRelacion(desde: string, hasta: string, motivo: string): RelacionEco {
  return {
    id: nuevoId("REL"),
    desde,
    hasta,
    motivo: motivo.trim() || "relacionado",
  };
}

/** Guardar la mesa en localStorage. */
export function guardarMesa(mesa: MesaEco): { ok: boolean } {
  try {
    localStorage.setItem(MESA_KEY, JSON.stringify(mesa));
    return { ok: true };
  } catch {
    return { ok: false };
  }
}

/** Cargar la mesa desde localStorage. */
export function cargarMesa(): MesaEco | null {
  try {
    const raw = localStorage.getItem(MESA_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as MesaEco;
    if (!Array.isArray(parsed.items)) return null;
    return { items: parsed.items, relaciones: Array.isArray(parsed.relaciones) ? parsed.relaciones : [] };
  } catch {
    return null;
  }
}

/** Borrar la mesa local. */
export function borrarMesa(): { ok: boolean } {
  try {
    localStorage.removeItem(MESA_KEY);
    return { ok: true };
  } catch {
    return { ok: false };
  }
}

/** Ícono por tipo para la mesa. */
export const ICONO_TIPO: Record<ItemTipo, string> = {
  modulo: "◆",
  mapa: "🗺",
  archivo: "📁",
};
