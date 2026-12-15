import { cifrasDeLaCasa, lenguasDeLaCasa, nombresDelAtlas, mundoParaCostura } from "./cine";
import { IMAGENES_REALES } from "@/lib/imagenes-data";
import { ESPACIOS_REBIRTH } from "@/lib/rebirth/espacios";

export function datosDelUmbral() {
  return {
    atlas: nombresDelAtlas(),
    teatros: mundoParaCostura().teatros,
    lenguas: lenguasDeLaCasa(),
    fotos: IMAGENES_REALES.filter((foto) => foto.cat === "lugares").slice(0, 3)
      .map(({ id, src, label, fuente }) => ({ id, src, mini: src.replace("/imagenes-reales/", "/imagenes-reales/mini/"), label, fuente })),
    espacios: ESPACIOS_REBIRTH.map(({ id, nombre, icono, color }) => ({ id, nombre, icono, color })),
    cifras: cifrasDeLaCasa(),
  };
}
export type DatosUmbral = ReturnType<typeof datosDelUmbral>;
