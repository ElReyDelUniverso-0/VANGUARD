# La sala abierta · `/sala-abierta/`

Página **estática**. No hay `page.tsx`, no hay renderizado en el Worker, no hay cronómetro de CPU:
Cloudflare sirve estos archivos como assets. No puede devolver `error code: 1102`.

## Qué es

La sala completa en un solo documento: 22 secciones con sus cifras fechadas y firmadas, el atlas anatómico
real (4 capas × 30 vistas, modelos libres de Z-Anatomy / BodyParts3D, CC BY-SA 4.0), los 11 estados de herida
y enfermedad, la cinemática de apertura de 16 s con audio sintetizado en el navegador, las cinco portadas y
el índice general que se construye solo.

## Peso

| archivo | tamaño |
|---|---|
| `index.html` | 447 KB |
| `img/` (29 WebP) | 1,27 MB |
| **total** | **1,7 MB** |

El HTML no lleva imágenes dentro (antes pesaba 4,03 MB con todo incrustado). Las imágenes viajan aparte y se
cachean en el navegador.

## Reglas que cumple

- Nada de `force-dynamic`: es un archivo, se construye una vez.
- Nada de SVG gigante en el árbol de React: aquí no hay React.
- Cero enlaces externos, cero imágenes de fuera, cero CDN.
- El audio (trueno, clic, zumbido) se sintetiza con WebAudio: no hay archivos de sonido.

## Cómo se ve

`https://vanguard.vanguard-casa.workers.dev/sala-abierta/index.html` una vez que `main` reconstruya
(con la barra final `/sala-abierta/` algunos servidores no resuelven el índice; con el nombre exacto, siempre).
En local: abrir `index.html` con doble clic o `python3 -m http.server`.
