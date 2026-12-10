import { ErrorTaller, type Proyecto } from "./modelo";
import { dimensionesPermitidas, dimensionesRaster, imagenPortableValida, MAX_IMAGEN_DATOS } from "./raster";

export function cargarImagen(src: string, signal?: AbortSignal): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image(); let terminado = false;
    const limpiar = () => { clearTimeout(limite); signal?.removeEventListener("abort", cancelar); img.onload = null; img.onerror = null; };
    const fallo = () => { if (terminado) return; terminado = true; limpiar(); img.src = ""; reject(new ErrorTaller("invalidImage")); };
    const cancelar = () => fallo();
    const limite = window.setTimeout(fallo, 8000);
    if (signal?.aborted) { fallo(); return; }
    signal?.addEventListener("abort", cancelar, { once: true });
    img.onload = () => { if (terminado) return; terminado = true; limpiar(); resolve(img); };
    img.onerror = fallo;
    img.src = src;
  });
}
/** Archivo del usuario: se comprueba antes de decodificar, se reduce y se rasteriza. */
export async function normalizarImagen(archivo: File): Promise<string> {
  if (!archivo.size || archivo.size > 5_000_000) throw new ErrorTaller("invalidImage");
  const bytes = new Uint8Array(await archivo.arrayBuffer());
  const dimensiones = dimensionesRaster(bytes);
  if (!dimensionesPermitidas(dimensiones, 8192, 16_000_000)) throw new ErrorTaller("invalidImage");
  const url = URL.createObjectURL(new Blob([bytes], { type: dimensiones!.tipo }));
  try {
    const img = await cargarImagen(url);
    if (img.naturalWidth * img.naturalHeight > 16_000_000) throw new ErrorTaller("invalidImage");
    let escala = Math.min(1, 960 / img.naturalWidth, 540 / img.naturalHeight);
    const canvas = document.createElement("canvas"); const ctx = canvas.getContext("2d");
    if (!ctx) throw new ErrorTaller("invalidImage");
    for (let intento = 0; intento < 4; intento++) {
      canvas.width = Math.max(1, Math.floor(img.naturalWidth * escala)); canvas.height = Math.max(1, Math.floor(img.naturalHeight * escala));
      ctx.fillStyle = "#0b0d10"; ctx.fillRect(0, 0, canvas.width, canvas.height); ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      for (const calidad of [0.86, 0.7, 0.5, 0.34]) {
        const datos = canvas.toDataURL("image/jpeg", calidad);
        if (datos.length <= MAX_IMAGEN_DATOS && imagenPortableValida(datos)) return datos;
      }
      escala *= 0.7;
    }
    throw new ErrorTaller("invalidImage");
  } finally { URL.revokeObjectURL(url); }
}
export async function cargarImagenesProyecto(p: Proyecto, signal?: AbortSignal): Promise<Map<string, HTMLImageElement>> {
  const imagenes = new Map<string, HTMLImageElement>();
  // Secuencial: no decodificar hasta 24 imágenes simultáneamente.
  for (const v of p.piezas) if (v.imagen) {
    if (!imagenPortableValida(v.imagen)) throw new ErrorTaller("invalidImage");
    const img = await cargarImagen(v.imagen, signal); imagenes.set(v.id, img);
  }
  return imagenes;
}
