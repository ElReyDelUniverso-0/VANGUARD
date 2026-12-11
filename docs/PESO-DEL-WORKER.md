# EL PESO DEL WORKER — auditoría medida (v472.0, 2026-12-11)

> Documento de medida, no de opinión: todos los números salen del despliegue real
> de producción y de dos builds de auditoría ejecutados en GitHub Actions.
> Reproducible con el workflow **«Peso — auditoría del bundle (NO publica)»**
> (`.github/workflows/peso.yml`, botón *Run workflow*).

## 1. Cuál es el límite, hoy

Durante años el techo fue **3 MB comprimidos (Free) / 10 MB (Paid)**. Cloudflare lo
**eliminó el 2026-09-04**: ahora solo cuenta el bundle **sin comprimir**, y el techo es
**64 MiB en todos los planes**. El gzip se sigue imprimiendo, pero ya no es una puerta.

| Regla | Antes del 2026-09-04 | Desde el 2026-09-04 |
|---|---|---|
| Tamaño del Worker | 3 MB gzip (Free) / 10 MB (Paid) | **64 MiB sin comprimir**, igual en Free y Paid |
| Estáticos por versión | 20.000 archivos | 20.000 (Free) / 100.000 (Paid) |
| Archivo estático suelto | 25 MiB | 25 MiB |
| Arranque | 1 s | 1 s |

## 2. Dónde está la casa ahora mismo

Despliegue de producción del **2026-12-11 02:29 UTC**, commit `b961709` (v472.0):

| Medida | Valor | Límite | Uso | Margen |
|---|---|---|---|---|
| **Bundle sin comprimir** | **51.003,89 KiB = 49,81 MiB** | 65.536 KiB (64 MiB) | **77,8 %** | **14.530 KiB = 14,19 MiB** |
| Bundle comprimido (referencia) | 11.081,69 KiB = 10,82 MiB | ya no aplica | — | — |
| Arranque del Worker | 37 ms | 1.000 ms | 3,7 % | 963 ms |
| Estáticos: archivos | 3.724 | 20.000 | 18,6 % | 16.276 archivos |
| Estáticos: peso | 139 MB | sin tope propio | — | — |
| Estático más pesado | 5,7 MB (`videos/trailer-vanguard.mp4`) | 25 MiB | 23 % | 19,3 MiB |

**Respuesta corta: le faltan 14,19 MiB para el límite de tamaño.**

Y el dato que explica la angustia: **comprimido pesa 10,82 MiB**, o sea que bajo la
regla vieja habría sido rechazado **también en el plan de pago** (10 MB). Ese
despliegue no habría existido antes del 4 de septiembre. No es que la casa esté al
borde: es que el listón que se recordaba ya no existe.

## 3. Qué se sube de verdad (medido, no supuesto)

El paquete que recibe Cloudflare son **5 ficheros** (el `worker.js.map` de 61,86 MB se
genera en el runner y **no se sube**):

| Fichero | Tamaño |
|---|---|
| `worker.js` | **46,24 MB** |
| `…-query_engine_bg.wasm` (Prisma) | 2,07 MB |
| `…-resvg.wasm` (imágenes OG) | 1,31 MB |
| `…-Geist-Regular.ttf.bin` (next/font) | 0,12 MB |
| `…-yoga.wasm` | 0,07 MB |
| **Total (lo que cuenta)** | **49,81 MB** |

El `worker.js` es un solo bloque sin partir: ahí van las cuatro variantes del runtime
de Next (`app-page`, `app-page-turbo`, y sus experimentales), `capsize-font-metrics.json`
(4,3 MB), `@vercel/og`, `fontkit`, las **110 rutas** compiladas y los JSON de datos de
`src/lib` (~4,8 MB). **No hay grasa evidente**: es maquinaria en uso.

## 4. Experimentos medidos (para que nadie los repita)

| Experimento | Antes | Después | Veredicto |
|---|---|---|---|
| Quitar `./db/**/*` del `outputFileTracingIncludes` | 51.005,71 KiB | 51.005,56 KiB | **−0,15 KiB. Nada.** La SQLite (5,5 MB) se copia a la carpeta traceada pero **esbuild no la mete en el paquete**: no viaja al Worker. La hipótesis era falsa; se mide y se descarta. |

## 5. Limpieza hecha (peso del repo, no del límite)

Borrado por estar muerto de verdad — cero referencias en `src/`, `scripts/`, CI o
config, y fuera de `public/` (que es lo único que se sirve):

| Carpeta | Peso | Qué era |
|---|---|---|
| `video/` | 156 MB | `frames/` renderizados (152 MB), `audio.wav`, `video.html` |
| `media/` | 79 MB | demo v182, `rescate-db-v218/v219`, `video-vanguard` |
| `knowledge-preview/` | 1 MB | salida regenerable de `scripts/conocimiento/exportar-preview.ts` |
| **Total** | **236 MB** | de 952 MB de repo a ~716 MB |

**Esto no baja ni un byte el límite del Worker** (nada de eso se construye ni se sirve).
Baja el clon, el `npm ci` del CI y la factura de almacenamiento. Que nadie lo confunda
con una optimización del bundle.

## 6. Si algún día hay que bajar de verdad los 49,81 MiB

Por orden de relación ahorro/riesgo, y todos con medida previa obligatoria:

1. **`/api/og` fuera** (−3 MB aprox.: `resvg.wasm` 1,31 + `@vercel/og`). Se pierde la
   tarjeta social generada al vuelo; se puede servir un `og.jpg` estático.
2. **Datos de `src/lib` a estáticos** (−4,8 MB): `mapa-detalle.json` (1,14 MB),
   `indicadores.json` (0,9), `lenguas.json` (0,73), `dialectos.json` (0,65),
   `redes/catalogo.json` (0,42)… pasan a `public/datos/` y se leen con `fetch`.
   Exige volver asíncronas las funciones que hoy los importan.
3. **Podar módulos** (el ahorro depende de cuántas rutas compartan chunk). Con 110
   módulos y 49,81 MiB, cada módulo pesa de media ~0,4 MB en el paquete.
4. **Partir en dos Workers** con un service binding si algún día se cruza el techo.

## 7. Lo que sí puede tumbar la casa antes que el tamaño

- **10 ms de CPU por petición** en Workers Free (Vercel ya pausó la cuenta por CPU,
  no por tamaño). Es el techo real de este proyecto.
- **100.000 peticiones/día** en Free, compartidas con todo el Worker.
- **1 s de arranque**: hoy 37 ms, holgado — pero crece con el bundle. Si se cruza, el
  error es `10021`, no `10027`.
