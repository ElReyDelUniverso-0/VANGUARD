# tools/ — entregas de agentes, aisladas del build de la app

Nada de aquí lo importa `src/` ni lo compila `next build` (excluido en `tsconfig.json`).
Cada herramienta es autocontenida: su propio `package.json`, `tsconfig.json` y pruebas.

| Carpeta | Origen | Qué es | Cómo probar |
|---|---|---|---|
| `noticias-revolucion/` | Misión 003 (agente Portada) | Núcleo de: URLs canónicas, dedupe de cables (Jaccard/URL), centroides por país, macrorregiones, marcadores para noticias en el mapa (precisión país, jitter áureo), cronología deduplicada, relacionadas | `cd tools/noticias-revolucion && npm i -D typescript@5 && node tests/mision003.test.cjs` (7/7) |
| `espacio-multiagente/` | Misión 5 (agente Portada) | CLI de coordinación multiagente: roles delimitados, tareas con evidencias, **fuentes con fetch HTTP real** (si falla no guarda nada), hallazgos con confianza, comparación léxica de respuestas, informe Markdown | `cd tools/espacio-multiagente && npm i -D typescript@5 @types/node && npm test` (7/7) |
| `aplicar-entrega.sh` | v471.3 | **El camino más fácil**: aplica un texto pegado con bloques `=== ARCHIVO: ruta ===` y lo publica (rama, commit, push, PR). Tolera bloques de código. Rechaza rutas peligrosas y `.github/workflows/`. | `GH_TOKEN=... tools/aplicar-entrega.sh entrega.txt` |
| `entregar.sh` | v471.2 | **Para agentes sin token**: empaqueta los archivos tocados en `entrega/<rama>/` con su mensaje y su lista. No necesita red ni credenciales. | `tools/entregar.sh "v472.0 · mensaje" agente/nombre` |
| `recoger.sh` | v471.2 | **Para quien tiene token**: convierte una entrega en rama, commit, push y PR. `--seco` prueba sin empujar. | `GH_TOKEN=... tools/recoger.sh entrega/agente-nombre` |
| `publicar.sh` | v466.0 | **Un comando para publicar el trabajo de un agente**: rama propia, commit, push y PR por la API. No toca `main` nunca. Guía completa en `PUBLICAR.md`. | `GH_TOKEN=... tools/publicar.sh "v467.0 · mensaje" agente/nombre` |
| — | Misión Continuidad | **No se incluye**: solapa con la navegación adaptativa de v405.10 (`src/lib/navegacion/`, «contexto como función pura de la URL»). Esperar a que el dueño decida si algún concepto (mochila serializable, puentes declarativos) complementa esa línea | — |

**Sin dependencias de runtime.** Las carpetas no tocan Prisma, ni rutas, ni el build;
la integración (por ejemplo, Noticias-en-el-mapa en `/mundo` o `/luz` mapa existente)
requiere su propia misión y revisión del agente dueño de ese módulo.
