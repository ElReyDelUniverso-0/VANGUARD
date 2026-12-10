// ============================================================
// v467.0 · LA BITÁCORA QUE VIAJA AL NAVEGADOR ES UNA SOLA LÍNEA
//
// El problema medido: `src/lib/bitacora.ts` son 492 KB de fuente —
// el archivo de todas las entregas de la casa desde la v55.0. Un
// componente cliente del layout (el Rehidratador → agentes-autonomos)
// lo importaba para leer UNA cosa: la última entrega registrada.
// Resultado: el navegador descargaba el archivo entero en TODAS las
// salas — el chunk 27458, 484 KB crudos / 180 KB con brotli, el
// trozo más pesado de la casa y el que más tarda en un Android.
//
// La cura no es recortar el archivo (es historia y se queda entera,
// en el servidor y en /api/sistema/novedades). La cura es que el
// navegador no lo pida: lo único que necesita saber es cuál es la
// última entrega, y eso lo dice `version.ts`, que pesa nada.
//
// Regla que queda escrita: **una lib de datos históricos nunca se
// importa desde un componente cliente**. Si el cliente necesita un
// dato de ella, se le pasa por props o se le sirve por /api.
// ============================================================
import { APP_VERSION, APP_CODENAME } from "@/lib/version";

export const ULTIMA_ENTREGA = {
  version: APP_VERSION,
  nombre: APP_CODENAME,
} as const;
