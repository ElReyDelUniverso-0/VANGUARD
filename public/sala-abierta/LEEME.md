# La sala abierta · `/sala-abierta/`

Página **estática**. No hay `page.tsx`, no hay renderizado en el Worker, no hay cronómetro de CPU:
Cloudflare sirve estos archivos como assets. Esta ruta no puede devolver `error code: 1102`.

## Medido en producción (19 nov 2026)

| petición | resultado |
|---|---|
| `GET /sala-abierta/` | **200 · 458.001 B · 0,12 s** |
| `GET /sala-abierta/index.html` | **307** → redirige a la barra final |
| `GET /` (la portada de la casa) | 200 · 655.700 B · 2,37 s |

La barra final **es** la buena (al revés de lo que se supone en otros servidores: aquí Next redirige
`index.html` a la carpeta). Enlace correcto: `https://vanguard.vanguard-casa.workers.dev/sala-abierta/`

## Qué es

La sala completa en un solo documento: 22 secciones con sus cifras fechadas y firmadas, el atlas anatómico
real (4 capas × 30 vistas, modelos libres de Z-Anatomy / BodyParts3D, CC BY-SA 4.0), los 11 estados de herida
y enfermedad, la cinemática de apertura de 16 s con audio sintetizado en el navegador, las cinco portadas y
el índice general que se construye solo.

## Peso

| archivo | tamaño |
|---|---|
| `index.html` | 458 KB |
| `img/` (29 WebP) | 1,27 MB |
| **total** | **1,7 MB** |

El HTML no lleva imágenes dentro (antes pesaba 4,03 MB con todo incrustado). Las imágenes viajan aparte y se
cachean en el navegador: primera visita 1,71 MB, revisita alrededor de 0,10 MB.

## Reglas que cumple

- Nada de `force-dynamic`: es un archivo, se construye una vez.
- Cero enlaces externos, cero imágenes de fuera, cero CDN.
- El audio (trueno, clic, zumbido) se sintetiza con WebAudio: no hay archivos de sonido.
