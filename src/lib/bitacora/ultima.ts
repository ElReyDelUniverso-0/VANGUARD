// v476.25 · LA ÚLTIMA ENTREGA, sin arrastrar el archivo.
//
// `bitacoraViva()` devuelve la historia con la entrega en curso ARRIBA: si la
// versión viva no tiene entrada escrita a mano, la genera con `APP_VERSION` y
// `APP_CODENAME`; si la tiene, su versión y su nombre son esos mismos (así se
// escribe la bitácora de esta casa desde la v111). Es decir: `bitacoraViva()[0]`
// siempre dice lo que dice `version.ts`. Eso es lo que el Archivista necesita
// —dos cadenas— y por eso puede leerlo de aquí en vez de importar 535 KB.
import { APP_CODENAME, APP_VERSION } from "@/lib/version";

export type UltimaEntrega = { version: string; nombre: string };

export const ULTIMA_ENTREGA: UltimaEntrega = { version: APP_VERSION, nombre: APP_CODENAME };
