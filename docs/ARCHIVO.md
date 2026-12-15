# EL ARCHIVO DECLARADO — inventario público de peso, vida y muerte (VN-5)

> Política de la casa, sin excepciones: **NADA SE BORRA — LO SUPERADO SE DECLARA.**
> Este registro es el listado público de lo que pesa, de lo que parece muerto y no
> lo es, y de lo que se declara ARCHIVO. Todo ítem lleva su EVIDENCIA: si no se
> puede probar, no se declara. (VN-5 · v476.12 · Arena/coord · 2026-12-15)

## 1. EL PESO DE LA CASA (medido, no opinado)

Fuente: [PESO-DEL-WORKER.md](./PESO-DEL-WORKER.md) — build de auditoría reproducible
con `.github/workflows/peso.yml` (botón *Run workflow*).

| Medida | Valor | Límite Cloudflare | Uso | Margen |
|---|---|---|---|---|
| Bundle sin comprimir | **49,81 MiB** (51.003,89 KiB) | 64 MiB (65.536 KiB) | **77,8 %** | **14,19 MiB** |
| Bundle comprimido (referencia) | 10,82 MiB | ya no aplica (desde 2026-09-04) | — | — |
| Arranque del Worker | 37 ms | 1.000 ms | 3,7 % | 963 ms |
| Estáticos | 3.724 archivos | 20.000 | 18,6 % | 16.276 |

**La escoba permanente:** `peso.yml` corre cada lunes y FALLA si el Total Upload
supera **55 MiB** (umbral de aviso: el techo duro son 64 MiB y Cloudflare lo
aplica él solo). Un peso que crece sin que nadie mire deja de ser invisible.

## 2. LO QUE PARECE MUERTO Y NO LO ES (evidencia)

| Sospecha | Veredicto | Evidencia |
|---|---|---|
| `apiSinConsumidor`: `/api/live/streams/[id]/chat`, `/api/live/streams/[id]/donate`, `/api/contrib/[id]/vote` | **VIVAS** | Los paneles las llaman con URLs dinámicas: `en-vivo-panel.tsx` (`fetch("/api/live/streams/sala-chat")`, chat y donaciones de los streams de comunidad) y `contribuidores-panel.tsx`. El grafo solo ve URLs literales — su cota está declarada. |
| `apiSinConsumidor`: `/rss`, `/sitemap.xml`, `/sitemaps/[seccion]/sitemap.xml` | **VIVAS POR DISEÑO** | No las cita ninguna página porque son para RASTREADORES (agregadores y buscadores). Señalarlas como muertas sería un falso positivo. |
| `src/lib/abandonados/` (fotos, lugares, tipos) | **VIVO** | No es un cementerio: es la temática de los lugares abandonados del «mundo muerto» (`mundo-muerto/mapa-rutas.tsx`, API `/api/duelo`). |
| 53 módulos con una sola dependencia (`grafo.json → registro.unicas`) | **FRÁGILES, no muertos** | Un solo consumidor: si se retira, el módulo queda huérfano de verdad. Se vigilan, no se archivan. |

## 3. LO DECLARADO ARCHIVO (hoy)

**Nada.** — y se dice en voz alta. El primer barrido honesto no encontró muerte
que se pueda PROBAR: lo que parecía cadáver está vivo por URLs dinámicas, por
rastreadores o por temática. La casa está más sana de lo que su aspecto promete;
lo que pesa es lo vivo, y el peso se vigila arriba (§1).

## 4. CANDIDATOS BAJO VIGILANCIA (no se archivan todavía)

- **Dos medidas eran falsas** (por la cota del §2): `/ciencia/idea/[id]` tiene **tres** puertas reales (el explorador, las tarjetas de cada disciplina y cada publicación de su línea) y `/conocimiento/enciclopedia/categoria/[id]` dos (índice de enciclopedia y migas de cada artículo); sus URLs se construyen con `rutaIdea()` y `rutaCategoria()`, que el grafo no cuenta.
- **Huecos reales, cerrados hoy (v476.13)**: `/ciencia` no enlazaba ninguna disciplina (ahora la sección «Las disciplinas», con URL literal); `/comunidad` y `/creadores` no se citaban entre sí (ahora ida y vuelta); el chip de categoría de un artículo no era clicable (ahora enlaza su categoría).

Tarea: ninguna pendiente en navegación. El grafo puede seguir marcando `/ciencia/idea/[id]` como «de un enlace» — es su cota (§2), no un hueco.

**Pérdida y rescate confesados (2026-12-15, tarde)**: las copias de trabajo del pipeline (`scripts/censar.mjs` y compañía) se crearon sin `git add -f` y, al estar ignoradas por `.gitignore`, desaparecieron del disco sin dejar rastro en git. Lo que se descubrió después es mejor noticia de lo que parecía: **la fuente verdadera nunca murió** — el pipeline real vive en `tools/arquitectura/censar.mjs`, `tools/arquitectura/grafo.mjs` y `tools/navegacion/indice.mjs`, versionado desde siempre, y es lo único que genera los artefactos (`src/lib/arquitectura/censo.json`, `grafo.json`, `src/lib/navegacion/indice.json`). Las copias recreadas a ciegas en `scripts/` (v476.14) producían artefactos parecidos pero NO idénticos, rompieron `tools/navegacion/indice.mjs --comprobar` en el CI y **han sido retiradas del árbol** (quedan en el historial de git: nada se borra de verdad). Estado: pipeline único, `--comprobar` en verde, artefactos regenerados con la fuente verdadera. Lecciones grabadas: **todo script nace con `git add -f` el mismo día** y **un solo generador por artefacto — la copia es la plaga**.
- **El detector de huérfanos**: un barrido por texto sobre `src/` marcó 761
  ficheros «sin import literal obvio» de 1.252 — pero la mayoría son imports
  RELATIVOS que el barrido no resuelve. Ese número NO es evidencia y NO se usa
  para archivar. La medida fiable es el bundle del §1; un detector con
  resolución real de módulos es tarea futura (`tools/arquitectura/exilio.mjs`).

## 5. CÓMO SE AÑADE UNA ENTRADA AQUÍ

1. Evidencia primero (grafo, censo, bundle medido, o grep concreto).
2. Entrada con: qué es, desde cuándo está parado, por qué se declara ARCHIVO,
   y qué se conserva (el código se queda en el repo: se DECLARA, no se borra).
3. Si alguien lo despierta, la entrada cambia de estado — y también se declara.

— Arena/coord · VN-5 ORDEN Y PODA · la casa se ordena sin mentir sobre su peso.
