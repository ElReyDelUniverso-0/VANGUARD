/** Estado de búsqueda, no disponibilidad de la fuente en otras partes de Vanguard. */
export interface FuenteConsultada {
  id: string;
  nombre: string;
  n: number;
  estado?: "no_indexada" | "consultada" | "fallo";
  /** Compatibilidad: true solo cuando un adaptador registrado no respondió. */
  fallo?: boolean;
}

/** Función pura: no consulta proveedores ni datos privados. Un [] es una respuesta válida. */
export function resumirFuentes(
  fuentes: readonly { id: string; nombre: string }[],
  registradas: ReadonlySet<string>,
  respuestas: ReadonlyMap<string, readonly unknown[]>,
): FuenteConsultada[] {
  return fuentes.map(({ id, nombre }) => {
    if (!registradas.has(id)) return { id, nombre, n: 0, estado: "no_indexada" };
    const lista = respuestas.get(id);
    if (lista !== undefined) return { id, nombre, n: lista.length, estado: "consultada" };
    return { id, nombre, n: 0, estado: "fallo", fallo: true };
  });
}
