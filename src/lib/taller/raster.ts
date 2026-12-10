// Cabeceras raster acotadas. Nunca se aceptan SVG, URL remota o HTML como imagen.
export type DimensionesRaster = { ancho: number; alto: number; tipo: "image/png" | "image/jpeg" | "image/webp" };
export const MAX_IMAGEN_DATOS = 90_000;
function be(b: Uint8Array, i: number): number { return ((b[i] * 0x1000000) + (b[i + 1] << 16) + (b[i + 2] << 8) + b[i + 3]); }
function le24(b: Uint8Array, i: number): number { return b[i] + (b[i + 1] << 8) + (b[i + 2] << 16); }
export function dimensionesRaster(b: Uint8Array): DimensionesRaster | null {
  if (b.length >= 24 && [137, 80, 78, 71, 13, 10, 26, 10].every((v, i) => b[i] === v) && String.fromCharCode(...b.slice(12, 16)) === "IHDR") {
    return { ancho: be(b, 16), alto: be(b, 20), tipo: "image/png" };
  }
  if (b.length > 12 && b[0] === 255 && b[1] === 216) {
    let i = 2;
    while (i + 4 < b.length) {
      if (b[i++] !== 255) return null;
      while (i < b.length && b[i] === 255) i++;
      const marcador = b[i++];
      if (marcador === 217 || marcador === 218 || marcador === 0) return null;
      if (marcador === 1 || (marcador >= 208 && marcador <= 215)) continue;
      const largo = (b[i] << 8) + b[i + 1];
      if (largo < 2 || i + largo > b.length) return null;
      if ([192, 193, 194, 195, 197, 198, 199, 201, 202, 203, 205, 206, 207].includes(marcador)) {
        if (largo < 8) return null;
        return { ancho: (b[i + 5] << 8) + b[i + 6], alto: (b[i + 3] << 8) + b[i + 4], tipo: "image/jpeg" };
      }
      i += largo;
    }
  }
  if (b.length >= 30 && String.fromCharCode(...b.slice(0, 4)) === "RIFF" && String.fromCharCode(...b.slice(8, 12)) === "WEBP") {
    const formato = String.fromCharCode(...b.slice(12, 16));
    if (formato === "VP8X") {
      if (b[20] & 2) return null; // No animaciones: se importa una imagen fija.
      return { ancho: le24(b, 24) + 1, alto: le24(b, 27) + 1, tipo: "image/webp" };
    }
    if (formato === "VP8 " && b[23] === 157 && b[24] === 1 && b[25] === 42) return { ancho: (b[26] + (b[27] << 8)) & 16383, alto: (b[28] + (b[29] << 8)) & 16383, tipo: "image/webp" };
    if (formato === "VP8L" && b[20] === 47) return { ancho: 1 + (b[21] + ((b[22] & 63) << 8)), alto: 1 + ((b[22] >> 6) + (b[23] << 2) + ((b[24] & 15) << 10)), tipo: "image/webp" };
  }
  return null;
}
export function dimensionesPermitidas(d: DimensionesRaster | null, maxLado: number, maxArea: number): boolean {
  return !!d && d.ancho > 0 && d.alto > 0 && d.ancho <= maxLado && d.alto <= maxLado && d.ancho * d.alto <= maxArea;
}
/** El formato portable solo guarda JPEG normalizado, máximo 960 × 540. */
export function imagenPortableValida(x: unknown): x is string {
  if (typeof x !== "string" || x.length > MAX_IMAGEN_DATOS || !/^data:image\/jpeg;base64,[A-Za-z0-9+/]+={0,2}$/.test(x)) return false;
  const base64 = x.slice("data:image/jpeg;base64,".length);
  if (base64.length % 4 !== 0) return false;
  try {
    const bin = atob(base64); const b = Uint8Array.from(bin, (c) => c.charCodeAt(0));
    const d = dimensionesRaster(b);
    return !!d && d.tipo === "image/jpeg" && d.ancho <= 960 && d.alto <= 540 && dimensionesPermitidas(d, 960, 960 * 540);
  } catch { return false; }
}
