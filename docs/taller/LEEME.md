# El Taller · guía rápida y QA

## Usarlo

1. Entrar en `/taller`, desde **La casa → El Taller** o desde La Forja.
2. Elegir la primera pieza. Todo el contenido inicial es editable.
3. Cambiar título, descripción, color y controles específicos.
4. Añadir otras piezas al mismo proyecto y probar el resultado en el panel.
5. Guardar en este navegador y exportar JSON como copia editable.
6. Exportar la pieza seleccionada a SVG/PNG o el proyecto a HTML/WebM.

Para transferir un juego al editor existente: crear 4–12 preguntas completas, guardar y pulsar **Continuar este juego en el Taller de juegos**. Solo se transfieren preguntas; el proyecto original queda en la biblioteca. No se publica nada automáticamente.

Vídeo: grabación de diapositivas animadas sin audio, hasta 60 segundos. Mantener visible la pestaña. Cancelar no descarga un archivo parcial. El estudio de vídeo anterior sigue accesible para su edición especializada, sin transferencia automática prometida.

Los proyectos son locales al navegador: no hay sincronización ni copia en servidor. Exporta JSON para conservarlos fuera del equipo.

## Qué revisar

Lee `INFORME-TALLER.md`: capacidades reales, fuentes inspeccionadas, pruebas y límites. La rama no equivale a publicación y el build global está pendiente.

## Repetir pruebas

Con las dependencias del repo instaladas y el cliente Prisma generado, sin cambiar la base:

```sh
node tools/taller/qa-modelo.cjs
node tools/tsc-acotado.mjs taller
```

Para el laboratorio de navegador, instala las herramientas opcionales **fuera del producto** y exporta su ruta. Ejemplo POSIX:

```sh
npm install --prefix /tmp/taller-qa --ignore-scripts --no-audit --no-fund esbuild playwright @axe-core/playwright
export NODE_PATH=/tmp/taller-qa/node_modules
/tmp/taller-qa/node_modules/.bin/playwright install chromium
# Si faltan bibliotecas del sistema: playwright install-deps chromium.
node tools/taller/preparar-laboratorio.cjs
python -m http.server 3002 --bind 0.0.0.0 --directory .cache/taller-lab
```

En otra terminal, manteniendo `NODE_PATH`:

```sh
node tools/taller/qa-navegador.cjs
node tools/taller/qa-puente.cjs
```

Esos laboratorios prueban componentes reales, no todo Vanguard. En la prueba del puente el listado de juegos se devuelve vacío mediante un mock identificado; no se ejecuta publicación ni se usa una cuenta real. Las pruebas escriben únicamente proyectos ficticios de QA en su navegador aislado y evidencias en esta carpeta.

### Build aislado de la sección

Después de preparar el laboratorio:

```sh
(cd .cache/taller-next && NEXT_TELEMETRY_DISABLED=1 NODE_OPTIONS=--max-old-space-size=650 ../../node_modules/.bin/next build --webpack)
(cd .cache/taller-next && ../../node_modules/.bin/next start -H 0.0.0.0 -p 3003)
```

En otra terminal con `NODE_PATH`:

```sh
node tools/taller/qa-next.cjs
```

La validación de producción pendiente sigue siendo **typecheck global + build global de OpenNext + QA del Worker**, no estos envoltorios aislados. No ejecutar `db push` para este cambio. No hay tokens ni claves necesarios para usar el Taller local.
