// ═══════════════════════════════════════════════════════════════════════════
// v473.2 · MISIÓN 003 — EL MODO SEGURO (menores y privacidad)
//
// El punto 4 del mandato pide «controles de privacidad, moderación y seguridad
// para usuarios jóvenes». Esto es lo que la casa puede hacer HOY sin mentir:
//
//   · LO QUE YA ES VERDAD (y se comprueba, no se promete): publicar y comentar
//     pasa por `moderateUgc()` en el servidor (`/api/creadores/obras` y
//     `/obras/[id]`): no hay ningún camino que escriba sin moderar.
//   · LO QUE HACE ESTE FICHERO: que quien se declara menor (o quien quiera)
//     tenga un modo en el que la casa NO le ofrece las puertas de publicar,
//     ni las de comentar, ni enlaces a fuera, ni su perfil sale del aparato.
//
// LO QUE NO HACE, Y SE DICE: no verifica la edad de nadie (no hay cuenta que
// verificar), no bloquea a un adulto que mienta y no sustituye a la
// moderación del servidor. Un «modo» que se declara a sí mismo no es una
// barrera de seguridad: es una decisión de diseño para la persona que lo
// elige. Llamarlo de otra forma sería vender humo.
// ═══════════════════════════════════════════════════════════════════════════

export const CLAVE_SEGURIDAD = "vg:mision003:seguridad:v1";

export type Seguridad = {
  v: 1;
  /** se declaró menor: la casa oculta las puertas de publicar y comentar */
  menor: boolean;
  /** oculta enlaces a dominios de fuera de la casa */
  sinSalidas: boolean;
  /** el perfil no se comparte ni se exporta */
  perfilPrivado: boolean;
  /** cuándo lo eligió (para poder decirle desde cuándo) */
  desde: number;
};

export function seguridadVacia(ahora = 0): Seguridad {
  return { v: 1, menor: false, sinSalidas: false, perfilPrivado: false, desde: ahora };
}

function hayAlmacen(): boolean {
  try {
    return typeof window !== "undefined" && !!window.localStorage;
  } catch {
    return false;
  }
}

export function sanearSeguridad(datos: unknown, ahora = 0): Seguridad {
  const base = seguridadVacia(ahora);
  if (!datos || typeof datos !== "object") return base;
  const d = datos as Partial<Seguridad>;
  if (d.v !== 1) return base;
  return {
    v: 1,
    menor: d.menor === true,
    sinSalidas: d.sinSalidas === true,
    perfilPrivado: d.perfilPrivado === true,
    desde: typeof d.desde === "number" && Number.isFinite(d.desde) ? d.desde : ahora,
  };
}

export function leerSeguridad(ahora = Date.now()): Seguridad {
  if (!hayAlmacen()) return seguridadVacia(ahora);
  try {
    const bruto = window.localStorage.getItem(CLAVE_SEGURIDAD);
    return bruto ? sanearSeguridad(JSON.parse(bruto), ahora) : seguridadVacia(ahora);
  } catch {
    return seguridadVacia(ahora);
  }
}

export function guardarSeguridad(s: Seguridad): Seguridad {
  if (hayAlmacen()) {
    try {
      window.localStorage.setItem(CLAVE_SEGURIDAD, JSON.stringify(s));
    } catch {
      /* sin almacenamiento */
    }
  }
  return s;
}

/** Marcar «soy menor» enciende también las otras dos protecciones. */
export function conMenor(s: Seguridad, menor: boolean): Seguridad {
  if (!menor) return { ...s, menor: false };
  return { ...s, menor: true, sinSalidas: true, perfilPrivado: true, desde: s.desde || Date.now() };
}

export type Puerta = { nombre: string; href: string; porque: string; soloAdultos: boolean };

/**
 * Las puertas de la comunidad, con la etiqueta de cuáles se ocultan en modo
 * seguro. No se inventan rutas: son las que existen en la casa.
 */
export const PUERTAS_COMUNIDAD: Puerta[] = [
  { nombre: "La Forja (creadores)", href: "/creadores", porque: "ver y valorar lo que publica la gente", soloAdultos: false },
  { nombre: "Publicar una obra", href: "/creadores/publicar", porque: "firmar lo tuyo con tu nombre", soloAdultos: true },
  { nombre: "El Estudio", href: "/estudio", porque: "los proyectos grandes, por dentro", soloAdultos: false },
  { nombre: "Galería del Estudio", href: "/estudio/galeria", porque: "lo que otros han montado", soloAdultos: false },
  { nombre: "Moderación", href: "/creadores/moderacion", porque: "las reglas y la cola de revisión", soloAdultos: true },
  { nombre: "La votación del mundo", href: "/votacion", porque: "votos abiertos de la comunidad", soloAdultos: false },
];

export function puertasVisibles(s: Seguridad): Puerta[] {
  return s.menor ? PUERTAS_COMUNIDAD.filter((p) => !p.soloAdultos) : PUERTAS_COMUNIDAD;
}

/** Lo que el modo hace, en palabras que se pueden leer en voz alta. */
export function efectosDe(s: Seguridad): string[] {
  const out: string[] = [];
  if (s.menor) out.push("No se te ofrecen las puertas de publicar ni la de moderación.");
  if (s.sinSalidas) out.push("No se pintan enlaces a webs de fuera de la casa.");
  if (s.perfilPrivado) out.push("Tu perfil y tus guardados no salen de este aparato.");
  if (!out.length) out.push("Nada activado: la casa se comporta como siempre.");
  return out;
}
