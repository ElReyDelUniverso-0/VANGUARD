export const UMBRALES = ["constelacion", "negativo", "armonia", "meridiano", "plegado", "orbita", "prisma", "sello"] as const;
export type Umbral = (typeof UMBRALES)[number];

export type { DatosUmbral } from "./umbral";
