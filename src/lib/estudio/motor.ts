// ============================================================
// v474.0 EL ESTUDIO — EL MOTOR DE LA LÓGICA VISUAL
//
// Las reglas de un mundo son DATOS y este intérprete es CERRADO: siete
// acciones y cinco operadores, nada más. Un creador no puede ejecutar
// código arbitrario, ni tocar red, ni leer el navegador, ni salirse de su
// tablero. Es la garantía de que UNA creación nunca compromete la casa.
//
// Determinista y puro: mismos datos ⇒ mismo resultado, sin `Date.now`, sin
// `Math.random`, sin efectos externos. Por eso se puede probar entero.
// ============================================================

import type { Accion, Condicion, Evento, Mundo, Objeto, Regla } from "./modelo";
import { LADO } from "./modelo";

export type EstadoObjeto = { color: string; x: number; y: number; oculto: boolean };

export type Estado = {
  variables: Record<string, number>;
  objetos: Record<string, EstadoObjeto>;
  jugador: { id: string; x: number; y: number };
  mensajes: string[];
  ganado: boolean;
  pasos: number;
};

export const MAX_MENSAJES = 4;
/** techo de pasos por sesión de juego: ninguna partida puede colgar la casa */
export const MAX_PASOS = 600;

export function estadoInicial(mundo: Mundo): Estado {
  const variables: Record<string, number> = {};
  for (const v of mundo.variables) variables[v.nombre] = v.valor;
  const objetos: Record<string, EstadoObjeto> = {};
  for (const o of mundo.objetos) {
    objetos[o.id] = { color: o.color, x: o.x, y: o.y, oculto: false };
  }
  const primero = mundo.personajes[0];
  return {
    variables,
    objetos,
    jugador: { id: primero?.id ?? "jugador", x: primero?.x ?? 0, y: primero?.y ?? 0 },
    mensajes: [],
    ganado: false,
    pasos: 0,
  };
}

/** Formatea un valor para los mensajes: 3 y no 3.0000000001 */
export function cifra(n: number): string {
  return Number.isInteger(n) ? String(n) : n.toFixed(2).replace(/0+$/, "").replace(/\.$/, "");
}

export function cumple(c: Condicion, estado: Estado): boolean {
  const v = estado.variables[c.variable] ?? 0;
  switch (c.op) {
    case ">=":
      return v >= c.valor;
    case ">":
      return v > c.valor;
    case "==":
      return v === c.valor;
    case "<":
      return v < c.valor;
    case "<=":
      return v <= c.valor;
    default:
      return false;
  }
}

export function condicionesCumplidas(regla: Regla, estado: Estado): boolean {
  return regla.condiciones.every((c) => cumple(c, estado));
}

/** Reglas que se disparan con este evento (en su orden de declaración). */
export function reglasDisparadas(
  mundo: Mundo,
  evento: Evento,
  objetoId: string | undefined,
  estado: Estado
): Regla[] {
  return mundo.reglas.filter((r) => {
    if (r.al !== evento) return false;
    if (evento !== "iniciar" && r.objetoId !== objetoId) return false;
    return condicionesCumplidas(r, estado);
  });
}

function conMensaje(estado: Estado, texto: string): Estado {
  const mensajes = [...estado.mensajes, texto].slice(-MAX_MENSAJES);
  return { ...estado, mensajes };
}

/** Aplica UNA acción. Inmutable: devuelve un estado nuevo. */
export function aplicarAccion(estado: Estado, accion: Accion, mundo: Mundo): Estado {
  switch (accion.tipo) {
    case "texto":
      return conMensaje(estado, accion.valor);
    case "color": {
      const obj = estado.objetos[accion.objetoId];
      if (!obj) return estado;
      return { ...estado, objetos: { ...estado.objetos, [accion.objetoId]: { ...obj, color: accion.valor } } };
    }
    case "mover": {
      const obj = estado.objetos[accion.objetoId];
      if (!obj) return estado;
      return {
        ...estado,
        objetos: { ...estado.objetos, [accion.objetoId]: { ...obj, x: accion.x, y: accion.y } },
      };
    }
    case "ocultar": {
      const obj = estado.objetos[accion.objetoId];
      if (!obj) return estado;
      return {
        ...estado,
        objetos: { ...estado.objetos, [accion.objetoId]: { ...obj, oculto: !obj.oculto } },
      };
    }
    case "variable": {
      const antes = estado.variables[accion.variable] ?? 0;
      const valor = Math.max(-999, Math.min(999, antes + accion.valor));
      const nombreObjeto = mundo.objetos.find((o) => o.nombre === accion.variable)?.nombre;
      const mensaje = nombreObjeto
        ? `${accion.variable}: ${cifra(valor)}`
        : `${accion.variable} ${accion.valor >= 0 ? "+" : ""}${cifra(accion.valor)} → ${cifra(valor)}`;
      return conMensaje(
        { ...estado, variables: { ...estado.variables, [accion.variable]: valor } },
        mensaje
      );
    }
    case "teletransportar":
      return {
        ...estado,
        jugador: { ...estado.jugador, x: accion.x, y: accion.y },
        mensajes: [...estado.mensajes, `Te moviste a ${accion.x + 1}·${accion.y + 1}`].slice(-MAX_MENSAJES),
      };
    case "ganar":
      return conMensaje({ ...estado, ganado: true }, "¡Misión cumplida!");
    default:
      return estado;
  }
}

/**
 * Ejecuta las reglas que casa el evento, EN ORDEN, y mira la condición de
 * cada una EN EL MOMENTO de aplicarla (no al repartirlas).
 *
 * POR QUÉ ASÍ (bug real, cazado por las pruebas del v474.0): la plantilla del
 * tutorial tiene dos reglas sobre el mismo cofre —una suma la moneda y otra
 * abre la puerta «con 3 monedas»—. Si las condiciones se filtraban de golpe,
 * en el tercer toque la puerta se evaluaba con el marcador todavía en 2 y no
 * se abría nunca. Encadenar las condiciones con el estado vivo es lo que
 * cualquiera espera de un motor: subir el marcador puede despertar la regla
 * que depende de él.
 */
export function ejecutar(
  mundo: Mundo,
  evento: Evento,
  objetoId: string | undefined,
  estado: Estado
): Estado {
  if (estado.ganado && evento !== "iniciar") return estado;
  const candidatas = mundo.reglas.filter(
    (r) => r.al === evento && (evento === "iniciar" || r.objetoId === objetoId)
  );
  let siguiente = estado;
  for (const regla of candidatas) {
    if (!condicionesCumplidas(regla, siguiente)) continue;
    for (const accion of regla.acciones) {
      siguiente = aplicarAccion(siguiente, accion, mundo);
    }
    if (siguiente.ganado) break;
  }
  return siguiente;
}

/** El objeto (vivo) que ocupa una casilla, si lo hay. */
export function objetoEn(mundo: Mundo, estado: Estado, x: number, y: number): Objeto | null {
  for (const o of mundo.objetos) {
    const e = estado.objetos[o.id];
    if (!e || e.oculto) continue;
    if (e.x === x && e.y === y) return o;
  }
  return null;
}

export function dentro(x: number, y: number): boolean {
  return Number.isInteger(x) && Number.isInteger(y) && x >= 0 && x < LADO && y >= 0 && y < LADO;
}

/** ¿la casilla está bloqueada? (objeto sólido vivo, o fuera del tablero) */
export function bloqueada(mundo: Mundo, estado: Estado, x: number, y: number): boolean {
  if (!dentro(x, y)) return true;
  const o = objetoEn(mundo, estado, x, y);
  return !!o && o.solido;
}

/**
 * Intenta mover al jugador una casilla. Si entra en una casilla con objeto,
 * dispara las reglas `entrar` de ESE objeto (una sola vez por paso).
 */
export function moverJugador(mundo: Mundo, estado: Estado, dx: number, dy: number): Estado {
  if (estado.ganado || estado.pasos >= MAX_PASOS) return estado;
  const x = estado.jugador.x + dx;
  const y = estado.jugador.y + dy;
  if (bloqueada(mundo, estado, x, y)) {
    return { ...estado, mensajes: [...estado.mensajes, "Hay algo en el camino."].slice(-MAX_MENSAJES) };
  }
  let siguiente: Estado = { ...estado, jugador: { ...estado.jugador, x, y }, pasos: estado.pasos + 1 };
  const objeto = objetoEn(mundo, siguiente, x, y);
  if (objeto) siguiente = ejecutar(mundo, "entrar", objeto.id, siguiente);
  return siguiente;
}

/** Arranca la partida: estado inicial + reglas `iniciar`. */
export function iniciarPartida(mundo: Mundo): Estado {
  return ejecutar(mundo, "iniciar", undefined, estadoInicial(mundo));
}

/** Tocar (clic) un objeto dispara sus reglas `tocar`. */
export function tocarObjeto(mundo: Mundo, estado: Estado, objetoId: string): Estado {
  if (estado.ganado) return estado;
  return ejecutar(mundo, "tocar", objetoId, estado);
}

/** Cuántas veces puede repetirse una acción `variable` antes de aburrir: no aplica. */
export function resumenEstado(mundo: Mundo, estado: Estado): { puntos: number; objetosVivos: number } {
  const puntos = Object.values(estado.variables).reduce((a, b) => a + b, 0);
  const objetosVivos = mundo.objetos.filter((o) => !estado.objetos[o.id]?.oculto).length;
  return { puntos, objetosVivos };
}
