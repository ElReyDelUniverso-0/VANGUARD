/** Un HTTP resuelto no significa que la operación haya tenido éxito. */
export async function respuestaJsonComprobada(respuesta: Response): Promise<Record<string, any>> {
  const datos = await respuesta.json().catch(() => null);
  if (!respuesta.ok || !datos || typeof datos !== "object" || Array.isArray(datos) || datos.error) {
    throw new Error(typeof datos?.error === "string" ? datos.error : "El servidor no confirmó la operación. Comprueba el estado antes de reintentar.");
  }
  return datos;
}
