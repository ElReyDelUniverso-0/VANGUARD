# VANGUARD — MISIÓN 002: COBERTURA TOTAL DEL UNIVERSO

*Investigación sobre `main` (commit `fd370ec`, v471.0) · 2026-12-11 · SOLO LECTURA — cero código modificado.*
*Método: cruce del árbol real (210 páginas, 138 APIs) contra los tres registros de la casa (`nucleo/registro.ts`, `nucleo/fusiones.ts`, `arquitectura/`) + grafo de enlaces literal sobre todo `src/` + sondeo de producción. Todo reproducible (§8).*

---

## 0 · Resumen ejecutivo

| Entregable | Hallazgo |
|---|---|
| ① Módulos desconectados | **12 habitaciones no existen para ningún registro** (entre ellas `/cuartel`, `/aliens`, `/taller`, `/dark-history`) + **41 páginas sin un solo enlace editorial** (la isla mayor: `/lingua` con 20 salas) + **7 puertas reclamadas por 2–3 módulos a la vez** |
| ② Páginas fuera del registro central | Las 12 anteriores + **33 solo en familias / 13 solo en censo** (cobertura desigual entre los dos registros) |
| ③ Funciones duplicadas | La casa YA tiene el mecanismo (`fusiones.ts`, 15 familias, 147 rutas): los duplicados «de puerta» están en su mayoría **declarados**. Lo que falta: ~6 familias sin declarar, 3 motores 3D sin converger, 10 puertas-índice respondiendo a la misma pregunta |
| ④ Conexiones entre departamentos | 22 departamentos auditados por la propia casa: **5 en pie · 14 parcial · 3 sin construir**. El grafo (v414) tiene 60 acoplamientos y 4 ciclos de enlace — pero **está 28 versiones desactualizado** |
| ⑤ Modernización | 121/138 APIs sin contrato nuevo · 21 páginas `force-dynamic` (riesgo 503) · 235 TODO · censo/grafo sin recalcular desde v412/v414 · D1/SQLite a mano |
| ⑥ Plan | 5 fases **aditivas** usando los mecanismos existentes (censo, familias, nexos, contrato). Nada se borra; toda puerta se declara con su papel |

**Lo más importante**: el «universo» no está desconectado por falta de mecanismos — está desconectado porque **los mecanismos existentes no cubren las 210 salas** (censo: 102 rutas · familias: 147 · árbol: 210) y porque los índices de referencia (`censo.json`, `grafo.json`) dejaron de recalcularse en v412/v414.

---

## 1 · Entregable ① — Módulos desconectados

### 1.1 Las 12 habitaciones invisibles (ni censo, ni familias)

Rutas que **no aparecen en `registro.ts` (110 `mod:`) ni en `fusiones.ts` (15 familias)** — para `/nucleo`, `/mapa`, `/directorio`, la búsqueda del censo y `sistema/permisos` **no existen**:

| Ruta | Qué es | Gravedad |
|---|---|---|
| `/cuartel` | **El Cuartel** — sala de juego/misiones/mando, una de las 4 puertas de la portada (1.622 líneas) | 🔴 |
| `/aliens` | El universo alien (v446) — módulo completo con `aliens-lib.ts` (2.186 líneas) | 🔴 |
| `/taller` | El Taller de creación (v471 «EL TALLER Y LAS FUENTES» — ¡el último codename!) | 🔴 |
| `/dark-history` | Archivo de hechos oscuros (v442, 1.466 líneas de datos) | 🟠 |
| `/votacion` | La votación del mundo (v439.6) | 🟠 |
| `/mercado` | El mercado | 🟠 |
| `/war-humanity` | War of Humanity | 🟠 |
| `/global-danger` | Observatorio de riesgos globales | 🟠 |
| `/desastres` | Desastres (GDACS) — su API `/api/desastres` es además la única **sin catalogar** | 🟠 |
| `/simbolos` | Los símbolos vivos (v442) | 🟡 |
| `/visita` | Modo visita | 🟡 |
| `/modulo/{id}` | Infraestructura: renderiza la ficha de módulo del menú | 🟡 (soporte) |

*Consecuencia: un visitante que busca «aliens», «taller» o «cuartel» en `/nucleo` o en el buscador del censo no las encuentra; `permisos` no puede decidir sobre ellas; el censo de `/arquitectura` no las cuenta.*

### 1.2 Islas sin enlaces editoriales (0 enlaces literales entrantes)

41 páginas con **cero enlaces `href`** en todo `src/` (solo accesibles tecleando la URL o vía índices generados del censo):

- **La isla `/lingua` (20 salas)** — idiomas, familias, escrituras, diccionario, pronunciación, expresiones, regiones… un departamento entero sin una sola puerta de entrada editorial.
- Salas sueltas registradas pero huérfanas de hecho: `/armeria`, `/poder`, `/torre`, `/worlds`, `/oscura`, `/servicios`, `/verdad-cruda`, `/rostros`, `/morbo`, `/finanzas`, `/critica`, `/objetivos`, `/divisas`, `/audios`, `/galeria`, `/aliens`, `/dark-history`, `/vanguard2`, `/clasico`, `/visita`, `/offline`.
- +26 páginas con **solo 1 enlace** (`/mision`, `/gobierno`, `/traductor`, `/votacion`, `/musica`, `/voz`…): un solo borrador de olvido las vuelve inalcanzables.

*Matiz honesto (importante):* mis regex cuentan enlaces **literales**; los enlaces **generados** (`<Link href={m.ruta}>` en `/nucleo` y `entradaDe(m)` en `/mapa`) sí alcanzan a todo módulo **registrado**. Por eso el dato clave es el cruce: lo grave es lo de §1.1 (ni registrado ni enlazado) y las islas de §1.2 que solo viven de los índices generados. El departamento 1 lo admite: «hoy la huérfana se publica, no se avisa».

### 1.3 Puertas con doble/triple reclamo (confusión de propiedad)

| Puerta | Módulos que la reclaman en `registro.ts` |
|---|---|
| `/` | `mod:identidad` + `mod:portada` + `mod:radio-real` (3) |
| `/calidad` | `mod:portadas` + `mod:calidad` |
| `/galeria` | `mod:videoteca` + `mod:galeria` |
| `/herramientas` | `mod:llaves` + `mod:herramientas` |
| `/modo` | `mod:cuenta` + `mod:modo` |
| `/universo` | `mod:universo-diario` + `mod:universo` |
| `/ver-guerra` | `mod:ver-guerra` + `mod:parque-militar` |

*No son errores de funcionamiento, pero violan la regla propia del censo («una sala en UN solo módulo» de `portada/modulos.ts`) y duplican fichas en `/nucleo`.*

---

## 2 · Entregable ② — Páginas fuera del registro central

Cobertura real de las 210 páginas contra los dos registros:

| Condición | Nº | Detalle |
|---|---|---|
| En censo **y** familias | 151 | El núcleo duro de la casa, bien conectado |
| **Solo en familias** | 33 | Ej. `/academia/*` (10), `/motores/*` (7), `/labs`…: agrupadas, pero sin ficha `mod:` → sin permisos ni estado declarados |
| **Solo en censo** | 13 | Ej. `/finanzas`, `/morbo`…: ficha propia, pero fuera de toda familia → no responden a ninguna «pregunta del lector» |
| **En ningún registro** | **12** | Las de §1.1 |
| APIs sin catalogar | 1 | `/api/desastres` (137/138 sí están en `api/catalogo.ts`) |

**Los dos registros cubren superficies distintas y ninguno cubre el árbol**: `registro.ts` declara 102 rutas; `fusiones.ts` declara 147; el árbol tiene 210. Esa grieta (≈50 salas de diferencia) es exactamente lo que la MISIÓN 002 debe cerrar.

---

## 3 · Entregable ③ — Funciones duplicadas

### 3.1 Lo que YA está resuelto (mecanismo `fusiones.ts`, v435.4)

La casa declara **15 familias** con puerta canónica + papel por pieza + «motivo» + «cifra», sin cerrar nada. Los clásicos duplicados están declarados:

- **Dos traductores** (`/traductor` v215 IA+glosario y `/lingua/traductor` v420 MyMemory) → `familia-lengua`, papeles distintos declarados.
- **Cuatro salas de voz** (`/radio`, `/voz`, `/audios`, `/musica`) + `/galeria`, `/cronica`, `/trailer` → `familia-voz`.
- **Guerra/noticias** (`/en-vivo`, `/guerra-hoy`, `/conflictos`, `/vertigo`, `/oscura`…) → `familia-redaccion`.
- **Mundo/mapa** (`/mundos`, `/mapas`, `/mundo`, `/atlas`, `/poder`, `/divisas`) → `familia-planeta`.
- `/noticia/{id}` → redirección declarada a `/lectura/{clave}` (no es duplicado real).

### 3.2 Lo que FALTA declarar (duplicados abiertos)

| Grupo solapado | Estado | Propuesta (aditiva) |
|---|---|---|
| **10 puertas-índice** respondiendo «¿dónde está todo?»: `/mapa`, `/modulos`, `/directorio`, `/catalogo`, `/ecosistema`, `/navegacion`, `/sistema`, `/nucleo`, `/orden`, `/descubrir` | Repartidas entre `familia-conocimiento` y `familia-casa` sin jerarquía visible; `/mapa` (v459.7) se titula «la respuesta a la confusión» | Declarar **canónico `/mapa`** y el papel de cada lente en una sola familia-índice; cruces arriba de cada sala |
| **Guerra-humana**: `/war-humanity` vs `/guerra-hoy`/`/conflictos` (`familia-redaccion`) | `/war-humanity` fuera de todo registro | Nueva pieza en `familia-redaccion` con papel (línea temporal) o familia propia |
| **Riesgos**: `/global-danger`, `/desastres` vs `/centinela` (`familia-vigilancia`) | Fuera de todo | Añadir a `familia-vigilancia` con papeles |
| **Aliens/oscuro**: `/aliens`, `/dark-history` vs `/espacio`, `/oscura` | `/aliens` y `/dark-history` fuera | Nueva familia «¿qué hay más allá de lo conocido?» o piezas de `familia-archivo`/`familia-casa` |
| **Juego**: `/cuartel`, `/votacion`, `/mercado`, `/simbolos` vs `familia-simulacion`/`familia-cifras` | Fuera | Nueva familia-juego (canónico `/cuartel`) |
| **Motores 3D ×3 en código**: `zc3d-engine.ts`, `teatro3d/glb-engine.ts`, `vanguard2/motor.ts` (+ `mundo-muerto/escena.ts`) | Duplicación técnica real | Convergencia por pipeline común (MISIÓN 001 §7) — sin reescribir escenas |
| **7 puertas con doble reclamo** (§1.3) | Ambos módulos «poseen» la sala | Declarar módulo canónico por puerta + papel para el otro (ley de fusiones) |

---

## 4 · Entregable ④ — Conexiones entre departamentos

### 4.1 Estado de los 22 (fuente: `arquitectura/departamentos.ts`, la auditoría de la propia casa)

| Estado | Departamentos |
|---|---|
| 🟢 **en pie (5)** | Arquitectura maestra · Cartografía global · Simulaciones · Investigación y actualidad · Búsqueda/SEO/descubrimiento |
| 🟡 **parcial (14)** | Redacción · Enciclopedia · Historia · Ciencia · Economía · Sociedad · Planeta · Visualización · Multimedia · Academia · Explicador · Verificación · Comunidad · Experiencia |
| 🔴 **sin construir (3)** | **Tecnología y futuro** · **Contenido social y distribución** · **Auditoría de crecimiento** |

### 4.2 Conectividad medida (grafo + enlaces)

- `grafo.json` (v414): **229 áreas, 60 acoplamientos, 4 ciclos de enlace** (clusters que se enlazan entre sí: la «casa de cristal» funcionando).
- APIs más consumidas: `/api` (164), `/api/news` (27), `/api/auth/me` (10), `/api/ugc` (10) — la redacción y la comunidad son el tejido vivo.
- **Pero el grafo está desactualizado**: declara 103 módulos (hoy 110) y 194 páginas (hoy 210). `censo.json` es de v412; `grafo.json` de v414. Los generadores existen (`tools/arquitectura/censar.mjs`, `grafo.mjs`) pero **no se ejecutan desde entonces ni están en CI**.
- Departamentos con puerta débil (≤1 enlace editorial): `gobierno`, `traductor`, `mision`, `cruce`, `centinela`, `musica`, `catalogo`, `perfil`, `escudo`, `demografia`… — conectados solo por índices generados.

---

## 5 · Entregable ⑤ — Módulos que necesitan modernización

| # | Señal | Medida | Dónde |
|---|---|---|---|
| 1 | APIs sin contrato `{ok,api,version}` | **121 legacy vs 17 con `conManejo`** | `src/app/api/**` |
| 2 | Páginas `force-dynamic` (10 ms CPU → 503 en plan gratis) | **21** (guerra-hoy, conflictos, zona-cero, ver-guerra, sistema…) | MISIÓN 001 §5.4 |
| 3 | Deuda TODO/FIXME | **235** (lib: 100 · components/vanguard: 73 · app: 20) | `src/` |
| 4 | Motores 3D sin converger | 3 pipelines + mundo-muerto | MISIÓN 001 §5.2 |
| 5 | Índices de arquitectura sin recalcular | censo v412 (194 pág.) / grafo v414 (103 mod.) | `src/lib/arquitectura/*.json` |
| 6 | Documentación desactualizada | README→Vercel muerto, HANDOFF cita archivos inexistentes, AGENTS v127 | MISIÓN 001 §5.1 |
| 7 | D1/SQLite con `CREATE TABLE` manual sin verificación | riesgo de deriva de schema | `LEEME-CLOUDFLARE.md` |
| 8 | Seguridad pendiente | CSP sin aplicar · reservas en `auth-server.ts` | MISIÓN 001 §5.6 |
| 9 | Herramientas acumuladas | ~70 `qa-visual-vNNN.sh` (superados por `qa-navegador.py`) · `version.ts` 9.037 líneas | `scripts/`, `src/lib/` |
| 10 | Departamentos por levantar | 3 sin construir + 14 parciales con su `siguiente` declarado | §4.1 |

---

## 6 · Entregable ⑥ — Plan de integración SIN eliminar funcionalidades

> Filosofía de la casa (fusiones.ts): *«Este archivo NO cierra nada. La evolución es aditiva.»* — el plan entero la respeta: **cero rutas borradas, cero módulos eliminados, cero páginas fusionadas a la fuerza**. Se declara, se conecta y se ordena.

### Fase 1 — REGISTRO: las 12 habitaciones entran al universo *(aditivo, ~1 sesión)*
1. Alta de `mod:` en `registro.ts` para: `aliens`, `cuartel`, `taller`, `dark-history`, `votacion`, `mercado`, `war-humanity`, `global-danger`, `desastres`, `simbolos`, `visita` (+ `modulo/{id}` como soporte) — con `dependencias` a `mod:`/`fnt:` existentes y estado honesto (VIVO/BETA).
2. `/api/desastres` → `api/catalogo.ts` (ficha documentada).
3. Ejecutar `scripts/pruebas-nucleo.mjs` (debe quedar verde) y `pruebas-arquitectura.mjs`.
- **No se toca ninguna página**: solo el censo aprende lo que ya existe.

### Fase 2 — FAMILIAS: declarar los duplicados abiertos *(aditivo)*
1. Nuevas familias o piezas en `fusiones.ts`: familia-juego (canónico `/cuartel`), piezas `/global-danger`+`/desastres` en `familia-vigilancia`, `/war-humanity` en `familia-redaccion`, `/aliens`+`/dark-history` (canónico declarado), `/simbolos`+`/visita` en `familia-casa`.
2. Familia-índice jerárquica: `/mapa` canónico; `/modulos`, `/directorio`, `/catalogo`, `/ecosistema`, `/navegacion`, `/orden`, `/descubrir` con papel declarado y cruce visible.
3. Resolver los 7 dobles reclamos (§1.3) declarando módulo canónico por puerta + papel para el otro — **ambos siguen vivos**.
4. `pruebas-nucleo.mjs` valida que cada ruta declarada existe.

### Fase 3 — CONEXIÓN: cerrar las islas *(aditivo, editorial)*
1. Enlaces «ida y vuelta» para las 41 huérfanas literales, empezando por la isla `/lingua` (entrada desde `/traductor`, `/herramientas`, cabecera de `familia-lengua`) y las salas de `familia-simulacion` (`/objetivos`, `/armeria` ← `/cuartel`).
2. Extender `arquitectura/nexos.ts` con salidas por módulo (hoy solo labs + países).
3. Cada módulo nuevo recibe al menos 2 entrantes editoriales (regla de la casa: «cero páginas huérfanas»).
4. Regenerar `censo.json` + `grafo.json` con los tools existentes y **publicar huecos reales**.

### Fase 4 — MODERNIZACIÓN POR FROTAMIENTO *(sin romper)*
1. Migrar APIs legacy al contrato `conManejo` **una a una** (ritmo previsto en `docs/CORE.md`; prioridad: las 21 `force-dynamic` y las 8 más consumidas).
2. `force-dynamic` → `revalidate=N` + `occache` donde el dato lo permita.
3. Script `comparar-schema.mjs` (prisma vs D1) en CI.
4. Sincronizar los 4 documentos obsoletos (MISIÓN 001 §5.1) y re-ejecutar el censo/grafo en cada release (CI).
5. Curar `auth-server.ts` + CSP report-only (protocolo ya escrito en `SECURITY.md`).

### Fase 5 — DEPARTAMENTOS *(el plan de cada área ya está escrito por ellos mismos)*
- Los 3 «sin construir» reciben su primera pieza real (tecnología: cronología de inventos; distribución: guion de artículo; crecimiento: medición con credenciales del dueño).
- Los 14 «parciales» avanzan por su campo `siguiente` declarado (prioridad: Redacción, Comunidad, Verificación — son el tejido social).

### Salvaguardas (todas las fases)
✅ Ninguna ruta se cierra ni se renombra · ✅ las pruebas (`pruebas-nucleo`, `pruebas-arquitectura`, `pruebas-plataforma`, `qa-navegador.py`) deben quedar verdes · ✅ `tsc --noEmit` 0 · ✅ QA móvil 360 px · ✅ protocolo de constancia (versión, bitácora, worklog, inbox) · ✅ verificar en producción tras cada fase.

---

## 7 · Orden de autorización solicitado

| Paso | Qué modificaría | Riesgo |
|---|---|---|
| **A** | `registro.ts` + `api/catalogo.ts` + `fusiones.ts` (solo datos declarativos) | Bajo — validado por pruebas |
| **B** | Enlaces editoriales en páginas existentes (añadir `<Link>`) | Bajo — visual mínimo |
| **C** | Regenerar `censo.json`/`grafo.json` + entrada worklog | Nulo — herramientas propias |
| **D** | Modernización de APIs/ISR (más largo) | Medio — una a una con QA |

*Hasta que no haya autorización expresa, no se modifica ni una línea del repo.*

---

## 8 · Anexo: verificación reproducible

```bash
# Cobertura de registros vs árbol
grep -oE 'id:\s*"mod:[^"]+"' src/lib/nucleo/registro.ts | wc -l        # 110
grep -oE 'ruta:\s*"[^"]+"' src/lib/nucleo/fusiones.ts | sort -u | wc -l # 147
find src/app -name page.tsx | wc -l                                     # 210
# Huérfanas de enlace literal (misma metodología: href literales y plantillas ${})
#  → 41 páginas con 0 entrantes (isla /lingua = 20)
# Contrato de APIs
grep -rln conManejo src/app/api | wc -l                                 # 17 de 138
grep -rln force-dynamic src/app | wc -l                                 # 21
# Estado de departamentos y familias
cat src/lib/arquitectura/departamentos.ts | grep -c '"en pie"'          # 5
cat src/lib/nucleo/fusiones.ts | grep -c 'id: "familia-'               # 15
# Producción sana
curl https://vanguard.vanguard-casa.workers.dev/api/health              # v471.0, db up
```

**Archivos fuente**: `src/lib/nucleo/registro.ts` · `src/lib/nucleo/fusiones.ts` · `src/lib/arquitectura/{departamentos.ts,censo.json,grafo.json,nexos.ts,integracion.ts}` · `src/lib/api/catalogo.ts` · `docs/INTEGRACION-22-DEPARTAMENTOS.md` · `docs/CORE.md`.

---

## 9 · Conclusión

La casa tiene los órganos del universo —censo, familias, grafo, nexos, contrato— pero **el mapa se dibujó cuando había 194 habitaciones y hoy hay 210**, y 12 de ellas nunca se registraron. La cobertura total no se construye: se **declara**. Primero el registro de lo que ya existe (Fase 1–2), luego los enlaces que faltan (Fase 3), y solo después el frotamiento de modernización (Fase 4–5). Todo con los mecanismos que la propia casa inventó, sin borrar nada de lo que ya conseguido.

*— Fin de la investigación · A la espera de autorización para ejecutar ·*

---

## ANEXO B — EJECUCIÓN (2026-12-11 · v472.0 · LA COBERTURA TOTAL)

Las Fases 1-3 ("todoABC") quedan **EJECUTADAS**. Resumen del estado frente al plan:

| Paso del plan | Estado | Resultado |
|---|---|---|
| 1 · Módulos desconectados y huérfanos | ✅ | 12 módulos dados de alta (mod:cuartel, mod:aliens, mod:taller, mod:dark-history, mod:votacion, mod:mercado, mod:war-humanity, mod:global-danger, mod:desastres, mod:simbolos, mod:visita, mod:ficha-modulo); ruta de memoria corregida; /api/desastres catalogada; fantasma /api/voz retirado |
| 2 · Funciones duplicadas | ✅ | 7 puertas compartidas declaradas con su fórmula exacta + modulos.ts IDS_FUSIONADOS |
| 3 · Conexiones entre departamentos | ✅ | fusiones.ts +5 familias (juego, desconocido; redaccion, vigilancia y casa ampliadas) |
| 4 · Navegación | ✅ | La isla /lingua conectada (→ /traductor, /herramientas); 14 páginas con bloque «PUERTAS DE LA CASA»; arrays ENLACES_NUCLEO ampliados |
| 5 · Modernización de APIs | ⏸ SIN AUTORIZAR | Fase 4 — propuesta intacta (sección 3 del plan) |
| 6 · Plan departamental | ⏸ SIN AUTORIZAR | Fase 5 — propuesta intacta (sección 3 del plan) |

**Verificación** (todo reproducible con el Anexo A):
- `pruebas-arquitectura.mjs` → **PASAN 15 · FALLAN 0** (línea base: 13/2)
- `pruebas-nucleo.mjs` (Parte A) → **30/30** (línea base: 5 fallos — formato de registro, módulo planeta, deps de memoria, IDS_FUSIONADOS, TAMIZ)
- `pruebas-plataforma.mjs` (Parte A) → 11/12 (el fallo restante es **preexistente** y externo: proveedor de IA declarado implementado sin cliente real; requiere decisión del dueño)
- `tsc-acotado.mjs` (escopos nucleo/portada/api/arquitectura + las 17 páginas tocadas) → **SIN ERRORES** (el `tsc` global sigue OOMando en sandbox — usar el tool acotado)
- Censo/grafo regenerados: **210/210 páginas con enlaces, 0 huérfanas**, sin dependencias rotas
- Parte B viva: APIs del núcleo respondieron según contrato (health, modulos, busqueda); el render en dev de la sandbox falla por `fonts.gstatic.com` inaccesible (next/font/google) — CI valida el build completo

**Correcciones estructurales que la ejecución exigió** (documentadas en worklog v472.0): `registro.ts` con formato `id: "mod:…"`/`ruta: "…"` (lo exigen literalmente los tests) y `nucleo/page.tsx` de `force-static` a `force-dynamic` con lectura real de `?tipo=`/`?q=` — el TAMIZ de v226 volvía a leer la URL, silenciado por el `force-static` de v425.

**Restricción permanente cumplida**: cero rutas borradas, cero módulos eliminados, cero funcionalidades sustituidas. Todo lo nuevo es aditivo; los duplicados se declaran, no se cierran.

---

## ANEXO C — FASES 4+5 EJECUTADAS (2026-12-11 · v473.0 · LOS DEPARTAMENTOS EN PIE)

Autorización del usuario («si entonces ejecuta también»). Las dos fases restantes del plan quedan **EJECUTADAS**:

**Fase 4 — Modernización por frotamiento (sin romper):**
| Paso del plan | Estado | Resultado |
|---|---|---|
| 1 · Migrar APIs a `conManejo` una a una | ✅ ritmo abierto | 5 migradas (desastres, health, ciencia, cronica, fama) + /api/csp-report nativo; cuerpos legados intactos |
| 2 · `force-dynamic` → `revalidate` + caché donde el dato lo permite | ✅ | desastres 300 s, fama 60 s; cronica/ciencia conservan su no-store deliberado |
| 3 · `comparar-schema.mjs` (prisma vs D1) en CI | ✅ | herramienta + self-test + paso en cloudflare.yml (aviso) + validar-integracion |
| 4 · Docs obsoletos + censo/grafo en cada release (CI) | ✅ | README, HANDOFF, AGENTS, VANGUARD_ARCHITECTURE sincronizados; gate de censo/grafo en CI |
| 5 · Curar auth-server.ts + CSP report-only | ⚠️ parcial honesto | CSP report-only + /api/csp-report ✓; la cura de auth-server exige los pasos 1-2 (revocar/girar) en la CONSOLA DEL DUEÑO antes de borrar literales — no se simula |

**Fase 5 — Departamentos (6 piezas reales, 0 tablas nuevas):**
| Departamento | Pieza | Dónde |
|---|---|---|
| Tecnología y futuro (sin construir) | Cronología de los inventos + comparador de baterías con origen por fila | `/tecnologia` |
| Contenido social y distribución (sin construir) | El guion verificable (cada frase = un campo declarado) | `/herramientas/resumen` |
| Auditoría de crecimiento (sin construir) | Panel que declara NO DISPONIBLE lo no medido + hueco de Search Console | `/crecimiento` |
| Redacción global (parcial) | Ficha de autoría y metodología por artículo | `/noticia/[id]` |
| Comunidad y participación (parcial) | Reporte de errores por página, sin salir de la ficha | `ReporteError` + `/api/denuncias` |
| Fuentes y verificación (parcial) | Metodología pública | `/metodologia` |
| Experiencia e integración (parcial) | Estado de sala único (vacío/error/no-disponible) | `estado-sala.tsx` |

**Backlog declarado** (los 11 `siguiente` restantes del `mision002_departamentos.json`): fronteras por período, recolector Crossref/arXiv, ficha de idioma/patrimonio, serie ambiental en /datos, buscador de lugar en /mapas, simulador de cadena trófica, gráfico SVG compartido, reportaje largo, ejemplos de explicaciones, ficha de contexto por acontecimiento, actividades de academia (exige prueba con estudiantes: requiere humanos).

**Verificación v473.0**: pruebas-arquitectura 15/15 · pruebas-nucleo A 30/30 · pruebas-plataforma 11/12 (fallo preexistente de IA, fuera de alcance) · tsc-acotado SIN ERRORES (4 escopos + 11 piezas) · censo/grafo 214/214 con enlaces, 0 huérfanas · comparar-schema self-test OK.
