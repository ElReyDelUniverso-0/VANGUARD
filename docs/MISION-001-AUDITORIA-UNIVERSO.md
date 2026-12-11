# VANGUARD — MISIÓN 001: AUDITORÍA E INTEGRACIÓN DEL UNIVERSO

*Inventario verificable y plan de integración · 2026-12-11 · sobre producción v471.0 «EL TALLER Y LAS FUENTES»*
*Método: solo lectura del repositorio `ElReyDelUniverso-0/VANGUARD` (main, commit `f9deae4`) + sondeos HTTP a la casa viva. Cero código modificado para esta auditoría.*

---

## 0 · Resumen ejecutivo

| Pregunta de la misión | Respuesta |
|---|---|
| ¿Existe ya una arquitectura central? | **SÍ.** `src/lib/nucleo/registro.ts` (censo de 110 módulos) + `src/lib/arquitectura/` (censo, grafo, 22 departamentos, nexos) + `src/lib/sistema/` (contrato, caché, permisos, extensiones, diagnóstico) + catálogos de API y datos. El «universo común» no hay que inventarlo: **hay que completar su cobertura**. |
| ¿Cuánta casa hay? | **210 páginas**, **138 rutas API**, **640 componentes**, **531 módulos `lib`**, ~424.930 líneas en `src/`, 42 modelos Prisma, 8 idiomas, motor 3D propio (three 0.185). |
| ¿Está sana? | **Sí en producción**: `/api/health` → `{ok, db:"up", version:"v471.0"}`, portada 200 en 1,4 s, `/nucleo`, `/ecosistema`, `/mundo` → 200. Deuda real identificada en §5 (documentación desactualizada, 3 motores 3D sin converger, dualidad D1/SQLite, 236 TODO, CSP pendiente). |
| ¿Qué se reutiliza? | **Todo el Núcleo y el Sistema** (§6). Cero necesidad de plataforma nueva. |
| ¿Qué se moderniza? | Convergencia 3D, contrato de API completo, sincronización documental, herramientas D1/SQLite, CSP. Todo aditivo y por fases (§7). |

---

## 1 · Qué es Vanguard hoy (verificado, no desde documentos)

- **Producto**: plataforma global de noticias y simulación en tiempo real, en español (8 idiomas), gratis, sin registro para leer. Estética «año 2100», todo el visual generado por código.
- **Versión viva**: `v471.0 · EL TALLER Y LAS FUENTES` (`src/lib/version.ts:7796`), confirmada por `GET /api/health` en producción.
- **Casa oficial**: `https://vanguard.vanguard-casa.workers.dev` (Cloudflare Workers). Vercel está **retirado** (cuenta pausada por CPU) — así lo declara `LEEME-CLOUDFLARE.md`. ⚠️ `README.md` todavía enlaza Vercel (ver §5.1).
- **Publicación**: push a `main` → GitHub Actions (`.github/workflows/cloudflare.yml`) → `opennextjs-cloudflare build` + `deploy` → Worker `vanguard` + D1. 5–8 min. Crons diarios vía `cloudflare-cron.yml` (`/api/news` 12:00 UTC, `/api/agent-ping` 13:30 UTC).
- **Límite operativo**: plan gratis Cloudflare = **10 ms de CPU por visita** (503 intermitentes en páginas `force-dynamic` pesadas). ISR vive en D1 (tabla `occache`) desde v443.3.

---

## 2 · Inventario verificable de módulos

### 2.1 El censo oficial (fuente única: `src/lib/nucleo/registro.ts`)

**110 módulos registrados** con id `mod:*`, categoría, ruta real, permiso (`publico|cuenta|dueno`), estado honesto y dependencias `mod:`/`fnt:`. Lo verifican `scripts/pruebas-nucleo.mjs` (si un módulo miente sobre su ruta, la prueba falla).

| Categoría | Módulos | Contenido típico |
|---|---|---|
| MUNDO | 51 | atlas, países, historia, ciencia, gobierno, finanzas, morbo, aliens, traductor… |
| SISTEMA | 29 | núcleo, mapa, ecosistema, estado, escudo, privacidad, calidad, modo… |
| REDACCION | 13 | cables, en vivo, guerra-hoy, crónica, frentes, verdad cruda… |
| SIMULACION | 9 | cuartel, misiones, duelos, teatro 3D, escenarios… |
| COMUNIDAD | 8 | cuentas, contribuciones, memes, denuncias, embajadores… |

Estados: **105 VIVO · 5 BETA** (sin «PLAN» registrados: el censo no publica humo).

### 2.2 Las capas de navegación (todas leen la misma fuente)

| Capa | Archivo | Nota |
|---|---|---|
| 9 módulos de portada | `src/components/portada/modulos.ts` | conflictos · mapa · conocimiento · secretos · arsenal · datos · medios · juego · estado |
| Carcasa global | `src/components/portada/carcasa.tsx` | cabecera + pestañas + teletipo + barra móvil en todas las rutas salvo `SIN_CARCASA` |
| Censo Núcleo | `src/lib/nucleo/registro.ts` | 110 `mod:*` (el índice fino) |
| Mapa de la casa | `/mapa`, `/directorio`, `/ecosistema` | índices derivados del censo — nada a mano |
| 22 departamentos | `src/lib/arquitectura/departamentos.ts` | el plan maestro de integración (v414) |
| Búsqueda universal | `/buscar` + `src/lib/nucleo/consulta.ts` | consulta estructurada determinista («¿qué pasa en Ucrania?» → país/tipo/teatro) |

> **Tres taxonomías conviven a propósito**: 9 familias de portada (marketing) → 110 módulos del censo (producto) → 22 departamentos (organización de trabajo). El grafo `src/lib/arquitectura/grafo.json` y los `nexos.ts` son la costura entre ellas.

### 2.3 Superficie total medida en el árbol

| Pieza | Cantidad | Dónde se comprueba |
|---|---|---|
| Páginas `page.tsx` | 210 | `find src/app -name page.tsx` |
| Rutas API `route.ts` | 138 | `find src/app/api -name route.ts` |
| Componentes | 640 ficheros | `src/components/` |
| Módulos de lógica | 531 ficheros | `src/lib/` |
| Modelos de datos | 42 | `prisma/schema.prisma` |
| Idiomas | 8 (es + en/pt/fr/de/it/ru/zh) | `src/lib/i18n/` |
| Endpoints con contrato revisado | 50 | `ENDPOINTS_DOCUMENTADOS` en `src/lib/api/catalogo.ts` |
| Scripts de prueba/QA | 19 `pruebas-*.mjs` + `auditoria.mjs` (10 agentes) + `qa-navegador.py` (40 puertas × 3 vistas) | `scripts/` |
| Fuentes de datos externas | ≥20 dominios (RSS es, USGS, GDACS, NASA EONET, Banco Mundial, Wikimedia, LOC, Internet Archive, ONU, FAO…) | `src/lib/` |

---

## 3 · Arquitectura del proyecto (medida)

```
                        ┌─────────────────────────────────────────┐
                        │  GitHub Actions → OpenNext → CF Worker   │  (cloudflare.yml)
                        └─────────────────────────────────────────┘
src/
  app/          210 páginas + 138 APIs + SEO (sitemap, feed.xml, manifest, og)
  components/   640 ficheros · carcasa, portada, 3D, paneles, cine, radio…
  lib/
    sistema/    EL SISTEMA: contrato {ok,api,version,datos|error,meta} · caché TTL
                anti-estampida · anillo de actividad · permisos · extensiones · diagnóstico
    nucleo/     EL NÚCLEO: registro.ts (censo 110 mod) · consulta.ts · recomendaciones.ts
    arquitectura/ LA COSTURA: censo.json · grafo.json · departamentos.ts · nexos.ts · integracion.ts
    api/        catálogo de endpoints (documentados + inventariados) — la prueba lo cierra
    datos/      catálogo de datos: 12 modelos `dato:*` con procedencia, licencia y límites
    portada/    noticias: notas.ts (10 RSS es, ventana 72h, /lectura/<clave>) · clasificar.ts · frentes.ts
    i18n/       8 idiomas, carga diferida
    ia/         proveedor.ts: sin cliente LLM — «configurado pero no implementado» se dice
    …           ~500 módulos más de contenido (academia, aliens, dark-history, teatro…)
prisma/         42 modelos · SQLite local db/custom.db (5,5 MB) + D1 «vanguard» (binding DB)
cloudflare/     cache-d1.ts (ISR en tabla occache)
```

**Piezas del «contrato de integración» que YA existen y se prueban** (docs/CORE.md, `scripts/pruebas-plataforma.mjs`):

1. Contrato único de respuesta y 6 códigos de error cerrados (`sistema/contrato.ts`).
2. Catálogo de endpoints con doble nivel (documentado/inventariado) — **toda ruta nueva sin registrar rompe la prueba a propósito**.
3. Catálogo de datos con procedencia y licencia («sin dato» > número inventado).
4. Caché con TTL obligatorio + anti-estampida (por proceso; declarado).
5. Permisos por módulo (publico/cuenta/dueno) decididos en servidor.
6. Extensiones con 6 puntos de anclaje (`censo, enlaces, búsqueda, datos, permisos, diagnóstico`) y validador.
7. Diagnóstico ejecutable (`/api/sistema/diagnostico`) que nunca tumba la casa.
8. Prueba arquitectónica de las 8 piezas (`docs/INTEGRACION-22-DEPARTAMENTOS.md` + `scripts/pruebas-arquitectura.mjs`).

---

## 4 · Inventario por sistemas

### 4.1 Noticias y sistemas de actualización — **VIVO, maduro**
- 10 RSS en español (BBC Mundo, France 24, El País, El Mundo, ABC, 20minutos, La Vanguardia, Europa Press, DW, ONU), ventana 72 h, `revalidate 300` (`src/lib/portada/notas.ts`).
- Clave de nota = `base64url(URL)` → `/lectura/<clave>` (lectura interna con ficha OpenGraph del medio como respaldo, lista cerrada `MEDIOS_ARTICULO`).
- Clasificación por región/conflicto (`clasificar.ts`), frentes (`frentes.ts`), descubrimiento (`descubre.ts`).
- Tiempo real auxiliar: sismos USGS (`/api/earthquakes`), GDACS desastres (`/api/desastres`), NASA EONET (`/api/planeta`), meteo, divisas, mercado.
- Cables crudos: GDELT (`/gdelt`), en vivo (`/en-vivo`), cronología (`/cronica`).
- Refresco diario vía `cloudflare-cron.yml` → `/api/news` + `/api/agent-ping`.

### 4.2 Mapas y herramientas — **VIVO, disperso en 3 familias (ver §5.2)**
- Globo/mundo 3D: `globe-3d.tsx`, `globe-map-3d.tsx`, `terra-3d.tsx`, `mundo/`, `mundos/`, `worlds/`.
- Cartografía: `/mapa`, `/mapas` (`src/lib/mapas/indice.ts`, `taller.ts`), `/atlas`, `/regiones`, `/demografia`, `/tierra`, `/geo` API.
- OSINT: `/espia`, geoint (`geoint-data.ts`), cielos (`cielos-data.ts`), unidades militares (`military-units.ts`), activos (`lib/3d/activos-militares.ts`).
- Simulación táctica: `/ver-guerra`, `/escenarios`, `/zona-cero` (`zona-cero-sim.tsx` 1.568 líneas), teatro 3D (GLB).

### 4.3 Animaciones y recursos 3D — **VIVO, con deuda de convergencia**
- **three 0.185** importado en 19 ficheros; **GSAP ya no se usa** (0 imports — el HANDOFF v167 que lo cita está obsoleto).
- Motor reutilizable: `zc3d-engine.ts` (2.336 líneas: WebGLRenderer+CSS3DRenderer sincronizados, `acotar()`, `limpiar()` dispose, calidad adaptativa, `CtxSala3D {fuente, calidadBaja, movil, animarP}`).
- Escenas: teatro3d/ (GLB engine, frentes-globo, terreno, uniformes), cine (`cine-escena.tsx` 1.746), letras-3d, ciudades-3d, hangar, drone-strike, ecosistema-3d, mundo-muerto.
- CSS: 14 hojas propias (`animaciones.css`, `movil.css`, `piel.css`, `portada.css`…), animaciones transform/opacity (regla 60 FPS viva).
- Leyes del dueño vigentes en código: paridad 2D↔3D, `limpiar()` obligatorio, texto helvetiker con `acotar()`, escala móvil ≥1,3×.

### 4.4 Juego, comunidad y economía — **VIVO**
- `game-store.ts` (2.689 líneas): coins/gemas/XP/inventario; `game-data.ts`, misiones, quizzes, predicciones, ELO/duelos (`/api/duelo`), rankings.
- Multiplayer: perfiles `MpProfile`, streams en vivo + chat + donaciones + replays (5 rutas `/api/live/*`).
- UGC: contribuciones con votos, verificación de noticias (real/fake + credibilidad), memes, denuncias con votos, embajadores, moneda comunitaria (`CommunityCurrency`, `CurrencyTrade`), reclutamiento VGD-XXXXXX.
- Gobierno: `/gobierno` (Ley 200-04, directorio RD), `/votacion`, `/organizaciones`.
- TODO en localStorage para progreso de jugador (ley v27) y Prisma para lo compartido.

### 4.5 Audio, medios y narrativa — **VIVO**
- Radio: `src/lib/radio/usa-emision.ts` (encadenado único casa-wide, v431.5), `/api/radio/programa`, emisora global en layout, `/voz`, `/audios`, `/musica` (SomaFM), audio-comandante, conflicto-música (1.970 líneas, generada por código).
- Cine/tráiler: `components/cine/`, `/trailer`, `/teatro-3d`.
- Narrativa: dark-history (1.466), cronica, aliens (2.186), morbo, mundo-muerto, memoria/archivo documental (LOC, Internet Archive, Wikimedia Commons).

### 4.6 Conocimiento y academia — **VIVO/BETA**
- `/ciencia` (Science Frontier: DOI/arXiv/Crossref/PubMed), explorador, biblioteca; `/historia`, `/atlas`, `/archivo-mundial`, `/conocimiento`, `/academia` (cursos, glosario, tarjetas, certificados) — academia-conocimiento en **BETA** honesta.
- `/critica` (destructor/constructor de argumentos, sin LLM), `/investigacion`, `/traductor`, `/lingua`.

### 4.7 Seguridad y fortaleza — **VIVO, 9/10 curas aplicadas**
- Auditoría v204 (2026-10-30): clave admin pública, IDOR, DB con hashes en GitHub, secretos quemados, webhook Telegram, flood en votos, XSS JSON-LD, dependencias, cookies → **todos corregidos**. Único pendiente documentado: **CSP**.
- `src/lib/fortaleza.ts`: muro anti-flood por IP (`muro()`) en denuncias, memes, embajadores, escudo, etc.
- `npm run escudo` (buscador de API keys, 10 familias) + `npm run escudo-env` (inventario de variables) + sala pública `/escudo`.
- ⚠️ Pendiente de cierre (§5.6): reservas de `AUTH_SECRET`/`OWNER_PASSWORD` en `auth-server.ts` y rotación de credenciales.

### 4.8 Rendimiento, QA y observabilidad — **VIVO, herramienta propia**
- `/estado` + `/api/health` (versión, db, latencia) · `/api/sistema/diagnostico` (10 comprobaciones) · anillo de actividad.
- QA de navegador real: `scripts/qa-navegador.py` (40 puertas × móvil/tableta/escritorio: desbordes, CLS, touch targets WCAG 2.2, textos <12 px…). QA-INTEGRIDAD v418 documenta la metodología «medir → arreglar → medir».
- Auditoría de código: `scripts/auditoria.mjs` (rutas, enlaces, idioma, recursos, botones, cabeceras, contrato, claves).
- Inspector externo de solo lectura: `tools/ecosistema/ejecutar.mjs` + `tests/ecosistema/` (8 comprobaciones, alcance declarado).
- **Estado medido en producción hoy**: health OK, db up, 0 errores en las 4 puertas sondeadas, 1,4 s portada.

---

## 5 · Problemas reales (verificados — ninguno inventado)

### 5.1 🔴 Documentación desactualizada que miente sobre la casa
| Documento | Dice | Realidad |
|---|---|---|
| `README.md` | URLs en `vanguard-kq9r.vercel.app` | Vercel está retirado (`LEEME-CLOUDFLARE.md`: «no volver a usar») |
| `HANDOFF-VANGUARD.md` (v167) | Corazón 3D en `mundo-webgl.tsx` (6.400 l.), `salas-3d.ts` (3.600 l.), GSAP | **Esos archivos ya no existen**; GSAP: 0 imports |
| `AGENTS.md` (v127) | «Cero imágenes, cero enlaces externos», gestor «SOLO bun» | La casa tiene fotos/ilustraciones y enlaces a fuentes (así lo admite `docs/VANGUARD_ARCHITECTURE.md`); el build de producción usa npm |
| `docs/VANGUARD_ARCHITECTURE.md` | 55 páginas / 92 APIs / despliegue Vercel | 210 / 138 / Cloudflare Workers |

*Impacto: cualquier IA o humano que entre por esos documentos toma decisiones sobre un Vanguard que ya no existe. Es la primera fuente de errores de integración.*

### 5.2 🟠 Tres motores 3D en paralelo (deuda de convergencia, no bug)
`zc3d-engine.ts` + `vanguard/motores/` · `teatro3d/glb-engine.ts` · `vanguard2/motor.ts` · `mundo-muerto/escena.ts` comparten three.js sin compartir pipeline de dispose/calidad. El protocolo Casa⇄Mundo (`vg:sala3d*`) existe solo en `use-sala3d-contenido.ts`.

### 5.3 🟠 Dualidad D1/SQLite con schema a mano
`prisma/schema.prisma` (42 modelos) gobierna SQLite local, pero cada tabla nueva debe crearse a mano en D1 (`npx wrangler d1 execute …`). **Sin verificación de deriva schema** entre ambos. Riesgo: una migración olvidada = 500 en producción solo.

### 5.4 🟠 Plan gratis: 10 ms de CPU → 503 intermitentes
Declarado en `LEEME-CLOUDFLARE.md`. Mitigación parcial (ISR en D1), pero quedan páginas `force-dynamic` pesadas.

### 5.5 🟡 Deuda menor acumulada
- **236 TODO/FIXME en 157 ficheros** de `src/` (dispersos; sin priorizar).
- `version.ts`: 9.037 líneas (7.800 de comentarios-histórico). No rompe nada, pero cada merge lo toca.
- ~70 scripts `qa-visual-vNNN.sh` versionados uno por versión (deberían colapsar en `qa-navegador.py`, que ya los supera).
- Ramas con entregas locales sin push (worklog: «el commit es local; no está en GitHub») — colas de integración dormidas (`agente/arena-taller-*`).

### 5.6 🔴 Seguridad pendiente de cierre (los propios documentos lo piden)
1. `src/lib/auth-server.ts`: reservas hardcodeadas de `AUTH_SECRET`/`OWNER_PASSWORD` (señaladas por `escudo-env` y `docs/ECOSISTEMA-VIVO-SUPERVISION.md`).
2. CSP sin aplicar (decisión documentada en la auditoría v204 — riesgo de romper la casa).
3. **Credenciales compartidas en chat deben ROTARSE tras la operación** (así lo exige el último worklog: «Credenciales expuestas en conversación deben rotarse tras la operación»). Los tokens usados para esta auditoría (GitHub `ghp_*` y Cloudflare `cfut_*`) están en esta conversación: **revocar/rotar al terminar**. El de Cloudflare además viene con restricción de IP que lo bloquea desde este entorno.

---

## 6 · Arquitectura central propuesta: «EL UNIVERSO» — conectar sin reconstruir

**Principio: el universo común YA existe como esqueleto. La misión es completar su cobertura, no crear otro centro.**

```
                    ┌────────────── EL UNIVERSO (capa de contrato, ya construida) ──────────────┐
                    │  sistema/contrato · sistema/cache · sistema/permisos · sistema/extensiones │
                    │  nucleo/registro (110 mod:) · arquitectura/{censo,grafo,nexos} (fnt:)       │
                    │  api/catalogo (50 doc + inventario) · datos/catalogo (12 dato:)             │
                    └───────────────┬────────────────────────────────────────────────────────────┘
                                    │  todo módulo cuelga con: puerta + registro + origen del dato
                                    │  + contrato de máquina + ida y vuelta + prueba + constancia
        ┌───────────────┬───────────┼────────────┬──────────────┬───────────────┐
        │               │           │            │              │               │
   REDACCIÓN         MUNDO     SIMULACIÓN    COMUNIDAD      SISTEMA        3D/EXPERIENCIA
   13 mod:          51 mod:      9 mod:        8 mod:        29 mod:      (capa visual,
   RSS·GDELT·       atlas·geo    cuartel·      UGC·votos·    núcleo·       paridad 2D↔3D,
   frentes·         ciencia·     teatro·       streams·      estado·       protocolo vg:sala3d)
   lectura          historia     duelos        economía      escudo
        │               │           │            │              │               │
        └───────────────┴───────────┴─────┬──────┴──────────────┴───────────────┘
                                          │
                          /buscar · consulta.ts · recomendaciones.ts · LA MENTE
                          (pegamento semántico: una pregunta → todos los módulos)
```

**Las 4 decisiones de integración (todas aditivas):**

1. **Declarar constitución lo que ya es ley**: las 8 piezas de `docs/INTEGRACION-22-DEPARTAMENTOS.md` + el contrato de `docs/CORE.md` son el «universo común». Ningún módulo nuevo sin las 8 piezas. (Ya está escrito y probado; solo hay que hacerlo cumplir a 210 páginas.)
2. **Cobertura total del grafo**: hoy el censo registra 110 módulos y hay 210 páginas. El censo de `tools/arquitectura/censar.mjs` publica huérfanas. Fase 1: que **cada sala viva cuelgue de un `mod:`** y de al menos un nexo de entrada/salida (el mecanismo «ida y vuelta» ya existe).
3. **Un solo cielo 3D**: converger los motores (§5.2) en `zc3d-engine` + protocolo `vg:sala3d*` + `limpiar()`. No se reescribe ninguna escena: se les da el mismo pipeline (calidad adaptativa, dispose, raycast-acción).
4. **Un solo latido de datos**: `datos/catalogo` como única puerta de procedencia; las fuentes externas (20+ dominios) se declaran `fnt:*` en `arquitectura/nexos.ts` (18 ya lo son) — mismos datos, misma licencia, misma caché.

**Lo que NO se hace** (por mandato de la misión y por las 5 formas de romper la casa): plataforma nueva, módulos duplicados, rutas nuevas que compitan con puertas existentes, reconstrucción del 3D, reescritura de endpoints vivos.

---

## 7 · Reutilizar vs modernizar

### ✅ Se reutiliza tal cual (es la columna vertebral)
| Sistema | Por qué ya vale |
|---|---|
| `sistema/` (contrato, caché, permisos, extensiones, diagnóstico) | Contrato probado en producción; 6 códigos de error cerrados |
| `nucleo/registro.ts` + `pruebas-nucleo.mjs` | Censo honesto de 110 módulos con prueba que falle si miente |
| `arquitectura/` (censo, grafo, nexos, departamentos) | El «universo común» ya modelado |
| `api/catalogo.ts` + `datos/catalogo.ts` + sus pruebas | Procedencia y contrato con trampa anti-omisión |
| Flujo de noticias (`portada/notas.ts`, `/lectura`) | 10 fuentes, respaldo OG, 72h — funciona y se vigila |
| `zc3d-engine.ts` | Motor 3D propio con dispose y calidad adaptativa |
| `fortaleza.ts` + escudo + auditoría v204 | Seguridad curada con historia verificable |
| `qa-navegador.py` + `auditoria.mjs` + `pruebas-*.mjs` | QA real de navegador con actas comparables |
| i18n 8 idiomas | Carga diferida y completo |
| D1 + `occache` + OpenNext + Actions | Publicación funcional y documentada |

### 🔧 Se moderniza (aditivo, por fases, sin romper)
| Deuda | Cómo | Riesgo |
|---|---|---|
| Documentos que mienten (§5.1) | Actualizar README/HANDOFF/AGENTS/ARCHITECTURE a la realidad v471 | Nulo (solo docs) |
| 3 motores 3D (§5.2) | Pipeline común sobre `zc3d-engine`; escena a escena | Medio — con QA por escena |
| D1/SQLite a mano (§5.3) | Script `comparar-schema.mjs` (prisma vs `wrangler d1 info`) en CI | Bajo |
| 503 por CPU (§5.4) | Migrar `force-dynamic` restantes a `revalidate=N` + occache | Bajo-medio |
| 236 TODO (§5.5) | Triage en `improvement-inbox.md` (ya es la bandeja de la casa) | Bajo |
| CSP pendiente (§5.6) | Report-only primero (`Content-Security-Policy-Report-Only`) | Bajo |
| Reservas en auth-server (§5.6) | Rotar + fail-closed si falta env (protocolo ya escrito en SECURITY.md) | Bajo |
| `version.ts` colosal (§5.5) | Pasar históricos a `docs/historial-versiones.md` (aditivo) | Bajo |

---

## 8 · Plan de integración por fases (cada fase deja la casa igual o mejor)

| Fase | Qué | Criterio de «hecho» | ¿Rompe algo? |
|---|---|---|---|
| **0 · Higiene** (1 sesión) | Actualizar los 4 documentos obsoletos · rotar tokens compartidos · triage de TODO en bandeja | Docs = realidad; tokens rotados | No |
| **1 · Cobertura del universo** | Censar 210 páginas → mapearlas a 110 `mod:` · cerrar huérfanas con nexos de ida y vuelta · publicar huecos en `/arquitectura` | `censar.mjs` sin huérfanas; `pruebas-arquitectura.mjs` verde | No (aditivo) |
| **2 · Un solo cielo 3D** | Pipeline común de dispose/calidad sobre `zc3d-engine`; protocolo `vg:sala3d*` para las escenas sueltas (teatro3d, vanguard2, mundo-muerto) | QA navegador sin pageerror; memoria plana al salir de escena | Medio (visual) — QA por escena |
| **3 · Latido único de datos** | Script deriva D1/SQLite en CI · `fnt:*` para las 20 fuentes · migración 1-a-1 de endpoints legacy al contrato (ritmo lento, ya previsto en CORE.md) | CI verde; catálogos completos | No |
| **4 · Resiliencia** | `force-dynamic` → ISR · CSP report-only · curar auth-server | Sin 503 reproducibles; informe CSP limpio | Bajo |
| **5 · Crecer** | Nuevos módulos SOLO con las 8 piezas + extensión en los 6 puntos de anclaje | La prueba falla si se salta el contrato | No |

*Cada fase sigue el protocolo de la casa: rama → PR → squash → Actions → verificar en producción → worklog + bitácora + inbox + health.*

---

## 9 · Anexo: cómo verificar esta auditoría (todo reproducible)

```bash
# Superficie
find src/app -name page.tsx | wc -l                    # 210
find src/app/api -name route.ts | wc -l                # 138
grep -cE '^model ' prisma/schema.prisma                # 42
# Censo y catálogos
grep -oE 'id:\s*"mod:[^"]+"' src/lib/nucleo/registro.ts | wc -l   # 110
node scripts/pruebas-nucleo.mjs                        # la prueba del censo
node scripts/pruebas-arquitectura.mjs                  # las 8 piezas
node scripts/pruebas-plataforma.mjs                    # contrato + catálogos
# Producción
curl https://vanguard.vanguard-casa.workers.dev/api/health   # {ok, db:"up", version:"v471.0"}
curl "https://vanguard.vanguard-casa.workers.dev/api/sistema/arquitectura?seccion=huecos"
# Deuda
grep -rn "\bTODO\b\|\bFIXME\b" src | wc -l             # 236
grep -rln "from ['\"]three" src | wc -l                # 19 ficheros 3D
grep -rln gsap src | wc -l                             # 0 (GSAP ya no existe)
```

**Rutas de los archivos citados**: `src/lib/nucleo/registro.ts` · `src/lib/arquitectura/{censo.json,grafo.json,departamentos.ts,nexos.ts}` · `src/lib/sistema/*` · `src/lib/api/catalogo.ts` · `src/lib/datos/catalogo.ts` · `src/lib/portada/notas.ts` · `src/components/portada/modulos.ts` · `src/components/vanguard/zc3d-engine.ts` · `docs/CORE.md` · `docs/INTEGRACION-22-DEPARTAMENTOS.md` · `docs/QA-INTEGRIDAD.md` · `AUDITORIA-SEGURIDAD.md` · `LEEME-CLOUDFLARE.md` · `wrangler.jsonc` · `.github/workflows/cloudflare.yml`.

---

## 10 · Conclusión

Vanguard **ya tiene su universo**: un Núcleo con censo honesto, un Sistema con contrato y pruebas, una costura de arquitectura con grafo y 22 departamentos, y una casa viva de 210 páginas que respira en 8 idiomas. La transformación que viene no es una reconstrucción: es **cubrir con ese universo las 210 salas que ya existen, unificar los cielos 3D que ya vuelan y cerrar las deudas que los propios documentos de la casa ya señalaron**. Todo lo demás ya está construido, y lo que se haga debe pasar por las 8 piezas, las pruebas y el protocolo de constancia que la propia casa se dio.

*— Fin de la MISIÓN 001 · Sin una sola línea de código de producto modificada ·*
