"use client";

// v475.0 · EL ALMACÉN DEL NAVEGADOR EN EL CLIENTE
// Envuelve la lógica pura de `src/lib/navegacion/sesion.ts` en un almacén
// pequeño con useSyncExternalStore: sin dependencias nuevas, sin renders en
// cascada y sin desajustes de hidratación (el servidor siempre ve el estado
// vacío y la primera lectura del navegador llega después de montar).
//
// Todo vive en el navegador de la persona: no hay cuentas, no hay servidor
// guardando por dónde anduvo. Se dice en /navegador, no se esconde.
import { useSyncExternalStore } from "react";
import {
  CLAVE_NAVEGADOR,
  abrirPestana,
  activarPestana,
  adelante as adelantePuro,
  atras as atrasPuro,
  borrarSesion,
  cerrarPestana,
  deserializar,
  estadoVacio,
  estaGuardado,
  fijarPestana,
  guardar as guardarPuro,
  guardarSesion as guardarSesionPuro,
  navegar as navegarPuro,
  registrarVisita,
  restaurarSesion as restaurarSesionPuro,
  serializar,
  soltar as soltarPuro,
  type EstadoNavegador,
} from "@/lib/navegacion/sesion";

let estado: EstadoNavegador = estadoVacio();
let hidratado = false;
const oyentes = new Set<() => void>();

function emitir() {
  oyentes.forEach((f) => f());
}

function cargar() {
  if (typeof window === "undefined") return;
  try {
    estado = deserializar(window.localStorage.getItem(CLAVE_NAVEGADOR));
  } catch {
    estado = estadoVacio();
  }
  hidratado = true;
}

let guardadoPendiente: ReturnType<typeof setTimeout> | null = null;
function persistir() {
  if (typeof window === "undefined") return;
  if (guardadoPendiente) clearTimeout(guardadoPendiente);
  guardadoPendiente = setTimeout(() => {
    try {
      window.localStorage.setItem(CLAVE_NAVEGADOR, serializar(estado));
    } catch {
      /* almacén lleno o bloqueado: la sesión sigue viva en memoria */
    }
  }, 120);
}

function fijar(nuevo: EstadoNavegador) {
  if (nuevo === estado) return;
  estado = nuevo;
  persistir();
  emitir();
}

function suscribir(f: () => void) {
  oyentes.add(f);
  if (!hidratado) cargar();
  return () => oyentes.delete(f);
}

function instantanea(): EstadoNavegador {
  return estado;
}

function instantaneaServidor(): EstadoNavegador {
  return estadoVacio();
}

export function useNavegador(): EstadoNavegador {
  return useSyncExternalStore(suscribir, instantanea, instantaneaServidor);
}

export const navegador = {
  /** Abre una ruta en la pestaña activa (empujando el historial de la casa). */
  abrir(ruta: string, titulo?: string) {
    fijar(navegarPuro(estado, ruta, titulo));
  },
  abrirEnPestana(ruta: string, titulo?: string) {
    const { estado: e } = abrirPestana(estado, ruta, titulo);
    fijar(registrarVisita(e, ruta, titulo));
  },
  cerrar(id: string) {
    fijar(cerrarPestana(estado, id));
  },
  activar(id: string) {
    fijar(activarPestana(estado, id));
  },
  fijar(id: string) {
    fijar(fijarPestana(estado, id));
  },
  atras(): string | null {
    const { estado: e, ruta } = atrasPuro(estado);
    fijar(e);
    return ruta;
  },
  adelante(): string | null {
    const { estado: e, ruta } = adelantePuro(estado);
    fijar(e);
    return ruta;
  },
  visitar(ruta: string, titulo?: string) {
    fijar(registrarVisita(estado, ruta, titulo));
  },
  guardar(ruta: string, coleccion?: string, titulo?: string) {
    fijar(guardarPuro(estado, ruta, coleccion, titulo));
  },
  soltar(ruta: string, coleccion?: string) {
    fijar(soltarPuro(estado, ruta, coleccion));
  },
  guardarSesion(nombre?: string) {
    fijar(guardarSesionPuro(estado, nombre));
  },
  restaurarSesion(id: string) {
    fijar(restaurarSesionPuro(estado, id));
  },
  borrarSesion(id: string) {
    fijar(borrarSesion(estado, id));
  },
  estado(): EstadoNavegador {
    return estado;
  },
  estaGuardado(ruta: string): boolean {
    return estaGuardado(estado, ruta);
  },
};

export { estadoVacio };
