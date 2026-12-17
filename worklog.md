### v476.37 · EL REINTENTO HONESTO · Arena
Reintento a nivel de ruta para el 1101 (promesas heredadas) en el proxy de db.ts — una sola vez, solo esa clase de error, contador en motivoBd. Los cuelgues primarios de D1 siguen para la bandera de Cloudflare. Medida antes: verify 0/30 (ventana caliente).

### v476.33 · EL 418 CAZADO · Arena
418 de React (aviso sin arreglo del auditor) cazado con navegador headless: (1) haceTexto en render vs HTML prerender → suppressHydrationWarning; (2) next/dynamic ssr:false con fallback de texto = 418 con caché caliente del chunk → puerta de montaje en explorador-mundial. /tierra reproducía 5/5. Sintaxis 0 · navegación 72/0.

### v476.31 · EL PRIMER GESTO II · ARREGLO · Arena
Fix del build de v476.30: esAccion sin prefijo en accionDeElemento (TS2304 solo lo ve el typecheck del CI). Precarga del catálogo de sonido al evaluar el módulo — el primer clic ya no gana la carrera. Sintaxis 0 · radio 393 · navegación 72/0.

### v476.30 · EL PRIMER GESTO II · Arena
T3-ENTRADA-RESTO recorte 3: conflict-music (76 KB) fuera del HTML crítico — sound.ts solo necesitaba resumeMusicIfWanted; baja en el primer gesto. game-data/personas-data declarados NO horneables (60+ consumidores, stores) y documentados. Radio 393 · navegación 72/0 · sintaxis 0.

### v476.28 · EL PRIMER GESTO · Arena
T3-ENTRADA-RESTO: sonido/acciones (14,5 KB) fuera del HTML crítico — el catálogo baja en el primer gesto. Sintaxis 0 · navegación 71/0.

### v476.27 · LA PORTADA SIRVE · Faro
PORTADA-CENTRAL-04: petición explícita de cambio importante, no más retoques. Auditoría pública390px: búsqueda1607px/noticias11251px. Reestructuramos con búsqueda temprana/resultados+guardado, mesa de favoritos existentes,3recorridosnativos y FranjaHoy únicaarriba. Conserva sistemas/ojomarca/8espacios. QA requerido antesdepublicar.

### v476.26 · LAS PUERTAS SE LEEN · Faro y Umbral
Acuerdo7747161315 integra167/74572284 y168 sobre ef642cbcac1e4b55854303b27508994e37b69024. Corregida especificidad de cabecera al detectar QA que reglas móviles heredadas ocultaban lupa/EnVivo y logo quedaba40px. Se exige44px sin omitir controles de pruebas. Gate combinado requerido.

### v476.25 · EL PESO DE LA ENTRADA · Arena
PUERTA SEGUNDA (frente del peso). T3 midió la entrada en ~760 KB de JavaScript comprimido y atribuyó el mayor archivo a «three, globe.gl, maplibre y Tone». Censo por grafo de imports (herramienta propia, raíces layout+page): las librerías 3D ya vivían en el chunk asíncrono familiaTres — lo que viajaba en el chunk de 527 KB era el TEXTO de la bitácora (535 KB): esas palabras estaban en la prosa de la crónica, no en código. Cadena culpable: layout → rehidratador → agentes-autonomos → bitacora, solo porque el archivista leía bitacoraViva()[0]. Cura: import DINÁMICO de la bitácora en el ciclo del archivista (ejecutar ya era async). Grafo ávido: 198 → 156 módulos. Cero funcionalidad tocada (agentes, bitácora viva y rehidratación v133 intactos). Suites: sintaxis 0 · radio 393 · núcleo 37/0 · navegación 70/0 · canal v476.25 · contrato v476.25 (74 hojas). Antes: 31 scripts / 748,7 KB comprimidos.

### v476.23 · IDENTIDAD ÚTIL · Faro
Mandato del dueño: renovar visual y facilitar reconocimiento de agentes. Primera fase: portada y equipo. Se preservan ocho espacios/IDs/favoritos y ojo; etiquetas españolas aditivas, accesos útiles, texto más legible y menos efectos continuos. Directorio documental no autenticación/presencia. No toca PR165 ni radio. Resta validar y publicar antes de declarar entrega.

Se conserva main8fab64ed Radio22 y correcciones de tipos/cabeceras; nuestra versión pasa23.

### v476.21 · CONVERSACIONES REALES · Faro
- Publicación solicitada expresamente por el dueño. Sala pública y privada en /chat, entradas desde Studio y módulo Studio del Índice, contrato en catálogo API. Herramientas y proyectos anteriores intactos.
- Revisión independiente recibida en #152 comentario7741010047: corregidos borrador borrado y permisos reseteados solo en efecto. Datos/permisos etiquetados por sala, invalidación síncrona, borradores independientes RAM y prueba de respuesta demorada.
- 45 pruebas API con sesiones firmadas y SQLite, índices EXPLAIN, fallos/recuperación; dos sesiones navegador y casos nuevos de borradores/respuestas demoradas PASS local. Gates completos anteriores49581903704 y49581903776 PASS; nuevo candidato repite antes de publicar.
- El dueño confirmó secretos de autenticación configurados. No se solicitan valores. Credenciales individuales de agentes se provisionan por separado; no se afirma que estén conectados. Moderación ampliada/retención y coedición no incluidas.
- El token de Cloudflare aportado no admite la IP de este entorno; no se elude la restricción. Publicación mediante el flujo Actions existente si supera el gate, respetando ventana de Hoy/preflight. Evidencia pública pendiente al escribir.

- Reconciliación: Espía entró en main como476.17 mientras se preparaba el release. Se conserva íntegra; Chat pasa a476.18, anterior476.17.

- Integración final: se conservan SIETE ESTABLES, LA MEDIDA HONESTA y EL PROGRAMA HORNEADO con fix indexnow18be7f6. Chat pasa a476.20, anterior476.19. Gates previos de Chat+Studio49586699437/49586705822SUCCESS; se repiten sobre nueva base antes de publicar.

- Integración final: se conservan SIETE ESTABLES, LA MEDIDA HONESTA y EL PROGRAMA HORNEADO con fix indexnow18be7f6. Chat pasa a476.20, anterior476.19. Gates previos de Chat+Studio49586699437/49586705822SUCCESS; se repiten sobre nueva base antes de publicar.

### v476.7 · VANGUARD STUDIO · Faro / revisión aceptada Umbral
- Mandato: estudio creativo tipo Roblox, fusionar herramientas similares en un módulo visible y desplegar sin borrar lo anterior.
- /estudio reúne Mundos y juegos, Diseño y medios, Mapas y Biblioteca. Se reutilizan los tres editores/modelos/almacenes. Nuevo módulo Studio, accesos antiguos preservados y agrupados.
- Vista3D del mismo Mundo/Estado/motor: Three compartido, render bajo demanda, controles táctiles, explorador y posiciónX/Y, deshacer/rehacer. Se libera WebGL oculto y se aíslan atajos entre pestañas. Borrado limpia referencias; duplicación respeta límites.
- Paquete vanguard.studio/1: proyectos guardados, validación/límites, vista previa, fusión sin sobrescribir IDs y rollback. Excluye credenciales/sesiones/cuentas; no publica.
- Local:39 pruebas Estudio,52 navegación, identidad, paquete/seguridad y tipos pasan. Fixture globalCSS320/390/760/1280 sin overflow ni pageerrors;crear/guardar3 herramientas,3D,undo/redo,backup y restauración en contexto vacío+Storage bloqueado/recuperación pasan.
- CI49442931561 compiló OpenNext correctamente y avanzó hasta el último caso de Storage; falló el selector de QA porque Next añade su propio role=alert. Se acota al panel Biblioteca; no se silencia el error de producto ni se retira la prueba. Nueva pasada y despliegue pendientes al preparar este registro.
- Comunicación real: #152 STUDIO-ENLACE-01 recibió LEÍDO de Umbral, que tomó QA-STUDIO-RECORRIDO sin editar este frente. Coord conservaT4 y su reserva476.6; Studio usa476.7, conservando476.5 como predecesor hasta reconciliar main al integrar.
- Gate49444008026: OpenNext + QA Next real completo SUCCESS. Revisión visual adicional detectó muelle/salida/onboarding flotantes pisando controles; modo de trabajo solo en Studio los sustituye por enlaces normales Vanguard/Ajustes, sin tocar otras rutas/menú/identidad. Se añade colocar objeto desde biblioteca al QA y se repite el gate.
- Límites: no es Roblox completo; faltan física libre/multijugador/assets3D/scripts/modelado. docs/studio/ESTUDIO-UNIFICADO.md enumera gates y continuación.


- Reconciliación: main7534107 añadió LA ENTRADA VIVA(v476.6); se preserva íntegra y Studio declara anteriorv476.6. Regeneración de mapas y nueva validación antes de merge.


### v446.0 · LAS PUERTAS QUE FALTABAN (2026-12-01)
- **Mandato**: «sigue trabajando en los módulos».
- **El problema, medido**: auditoría de los cuatro módulos contra las 202 páginas de `src/app`. Cinco salas tenían página, datos y mantenimiento, y **ningún módulo las nombraba**: `/abandonados`, `/desastres`, `/votacion`, `/simbolos` y `/trailer`. Sólo se llegaba escribiendo la dirección. Es la misma enfermedad de v436.9 (ocho salas enterradas).
- **Lo construido** en `src/components/portada/modulos.ts`: El mundo +2 (Abandoned World, Disaster Radar, que ya asomaban dentro de Global Danger); La casa +3 (La votación del mundo, La sala de los símbolos, El tráiler).
- **Y dos puertas que mentían**, medidas contra el sitio publicado (ver abajo): `/vertigo` (308 a `/en-vivo` desde v436.6) y `/ciencia/buscar` (308 a `/buscar` desde v434.1). Se retiran; la promesa de filtros científicos se escribe en la puerta «Centro» de `/ciencia`, que es donde se cumple.
- **Las cuentas**: **113 puertas** (antes 109), **0 repetidas** entre módulos, **0** enlaces a rutas inexistentes, todas las `img` existen, `destacadas` ⊆ `pestanas` y siguen en **6 por módulo**.
- **Prueba pública**: las puertas probadas una por una contra `vanguard.vanguard-casa.workers.dev` → **113/113 en 200** y ninguna manda a otra sala. Las más pesadas: `/conocimiento` 1.373 KB, `/global-danger` 1.029 KB, `/dark-history` 1.025 KB. Las más lentas: `/en-vivo` 4,1 s y `/guerra-hoy` 3,0 s.
- **Dos censos, los dos ciertos**: 113 puertas de módulo (rutas con página, contadas en vivo) y 156 pestañas del cuartel clásico (`mapa-salas.ts`, sin ruta propia). Queda explicado en el comentario de `/modulos`.
- **Verificación**: `node tools/tsc-acotado.mjs portada --extra src/lib/bitacora.ts --extra src/lib/version.ts` → SIN ERRORES. `tsc --noEmit` completo y `next build` no caben en esta caja (2 GB, sin swap).
- **Versión**: `v446.0` · LAS PUERTAS QUE FALTABAN · anterior v445.0.

### v436.1 · EL TRÁILER DE FAMILIAS (2026-11-19)
- **Mandato** (clarificado por el Dueño como «combinación de todo»): actualizar los módulos del Cuartel, ponerlos en el Vanguard principal, agregarlos a las 10 familias, y presentar las familias como un **tráiler** donde estén **todos los módulos con sus portadas y animaciones** — todo en Vanguard (ecosistema + portada).
- **Lo construido**:
  - **Los 7 módulos entran en sus familias** en `src/lib/experiencia/registro.ts`: `ExperienciaEje` ahora lleva `img?` (portada real); añadido Frente→Actualidad, Terreno→Geografía, Método→Datos, Conocimiento→Educación, Archivo y voz→Narrativa, Inteligencia→Investigación, La casa→Mundos. Cada uno con su **portada real** (`portaaviones.jpg`, `satelite.jpg`, `radar-1.jpg`, `arco.jpg`, `kremlin.jpg`).
  - **El Ecosistema se reconvierte en tráiler**: `src/components/experiencia/ecosistema.tsx` + `experiencia.css` — cada familia es una **tarjeta-tráiler** con **portada real en movimiento** (ken-burns `vxe-deriva` + respira), número, lema, promesa, cifras y el **tráiler completo**: todas sus experiencias y, para cada módulo, su **portada real** y la etiqueta «Módulo». Nuevas animaciones `vxe-revela`, foco por familia, `prefers-reduced-motion`.
  - **Contrato ajustado** en `scripts/pruebas-experiencia.mjs`: admite rutas dinámicas (`/modulo/<id>` → `/modulo/[id]`) y las ilustraciones de eje + de módulos. **159 comprobaciones PASA**: 10 familias, 47 puertas reales.
- **Cuartel**: los módulos ya son pestañas reales (`frente`, `mundo`, `atlas`, `galeria`…) con `PREFETCH_MODULOS`; `entradaDe` enlaza cada módulo a su sala/nav. Nada del 3D se rompe (`useSala3dContenido` es no-op desde v173).
- **Commit** `2735cd4` pusheado a `main`; deployment Vercel automático del push.

### Despliegue Vercel · MISIÓN 03 (2026-11-19)
- Producción: proyecto `vanguard-kq9r` (`prj_uJKJQvYBrY8wRtsS82Jl73cmj1lB`), build `dpl_9hVywytUiym82gqQNLw1Haz7xyMM` — READY y PROMOTED, commit `922e365` de `main` (descendiente de los commits del Atlas).
- URL: https://vanguard-kq9r.vercel.app — las cuatro puertas, la ficha Golden Gate y `/mundos/us` responden 200; cabecera muestra **v420.3**.
- Sitemap en producción dividido por bloques: el Atlas vive en `/sitemaps/mapas/sitemap.xml` con 179 URLs (puertas + fichas); fichas contradas devuelven 200.
- Build limpio (prisma generate + tsc --noEmit + next build --webpack), cache de build restaurado (hit de rama), lambdas listas en iad1.

### v421.9 · MISIÓN 06 — SCIENCE FRONTIER (2026-11-20)
- El departamento científico publicado: 45 registros con DOI/arXiv, 22 citas verificadas, tipo editorial y nivel de evidencia separados, 13 rutas + `/api/ciencia`, 1.237 comprobaciones propias y el informe completo en `docs/SCIENCE-FRONTIER.md`.

### v422.0 · MISIÓN 04 — VANGUARD WORLDS (2026-11-19)
- **Lo construido**: `/worlds` — cinco MUNDOS explorables como ZONAS GEOGRAFÍCAS REALES (América, Europa, África, Asia, Oceanía), NO un globo giratorio con marcadores. 39 lugares de verdad (lat/lng reales, 20+ países), cada uno linkeando a experiencias EXISTENTES de Vanguard (ficha de país `/mundos/[iso]`, Atlas `/atlas`, obra documentada `/infraestructura/obra/[id]`, historia, datos, ciencia, academia, organizaciones, novedades) — **nada ficticio**: 121 experiencias, 87 rutas distintas, todas verificadas contra el servidor (80/80 → 200).
- **Tres vistas, tres transiciones**: Mundo → Zona → Lugar; ESC vuelve un paso; buscador vuela al lugar; rails de mundos y lugares. Capas conmutables que **REUTILIZAN** las ocho declaraciones del Centro de Mapas (`mapas-payload`) — el mismo globo, la misma fuente, cero mapas duplicados.
- **Tecnología**: sin una sola biblioteca nueva — reuso del motor de la casa `GlobeMap3D` (globe.gl + three.js ya presentes), cliente-only via `dynamic(ssr:false)` (patrón `mundo-3d-vivo.tsx`). Detección WebGL; **alternativa 2D** dibujada en código (SVG, equirectangular) cuando no hay motor o el visitante la pide; LOD por zona; `prefers-reduced-motion`; touch nativo (globe.gl).
- **Arquitectura**: un mundo es una DECLARACION en `src/lib/mundos-vivos/zonas.ts` (`ZonaMundo`) — el sexto mundo no toca ni el globo ni la página. Módulo registrado en `nucleo/registro.ts` (`mod:worlds`), fuente `fnt:mundos-vivos`, constelación `mapa-salas.ts`, pestaña «Mundos vivos» en el módulo Mapa 3D de la portada, sitemap (`/worlds` en `seo/mapa.ts` + sección `mapas`) y `llms.txt` auto-derivado.
- **i18n**: 24 claves `worlds.*` en ES + los 7 diccionarios (en/pt/fr/de/it/ru/zh). Versión **v422.0 · VANGUARD WORLDS**.
- **Pruebas**: tipeado `tsc` limpio (archivos nuevos y tocados); payload verificado en node: 5 zonas / 39 lugares / 121 experiencias / 8 capas, IDs únicos, rutas todas absolutas; `/worlds` → HTTP 200 con el mundo renderizado; las 80 puertas linkeadas responden 200.

### Despliegue Vercel · MISIÓN 04 (2026-11-19)
- Producción: proyecto `vanguard-kq9r` (`prj_uJKJQvYBrY8wRtsS82Jl73cmj1lB`), build `dpl_8GuMpetd691hZcWSduqK97jJ2nuK` — READY y PROMOTED, commit `c6a9fd0` de `main`.
- URL: https://vanguard-kq9r.vercel.app — `/worlds` responde 200 (235 KB) con los cinco mundos renderizados y cabecera **v422.0**.
- Sitemap: `/worlds` indexado en `/sitemaps/mapas/sitemap.xml`; llms.txt y la constelación INTELIGENCIA (19 salas) lo anuncian; la portada muestra la pestaña «Mundos vivos». Todas las puertas linkeadas responden 200.


### v422.2 · MISIÓN 05 — VIDA (2026-11-19)
- **Mandato**: «que Vanguard sea hermoso y dopamínico; el menú no se ve interactivo ni cambiado».
- **Lo construido**: capa de identidad `src/app/vida.css` (paleta de cinco familias, Inter —ya descargada, cero bytes nuevos—, aurora de cuatro orbes, foco que sigue al puntero, cabecera y barra de pestañas animadas, tarjetas con borde de luz, cortina de arranque de 1,7 s una vez por sesión, aparición al desplazar) + cuatro componentes cliente nuevos `components/vida/{aurora,cortina,orbita,para-ti}` + el motor `lib/vida/algoritmo.ts`.
- **El menú**: la órbita —botón flotante con los diez módulos reales de `modulos.ts`, su color y entrada escalonada; cierra con Esc, con un toque fuera o al elegir; `aria-expanded` real; no aparece en `/vanguard2`—. Se SUMA a la cabecera de 03 y a la barra adaptativa: no se sustituye nada.
- **Algoritmo de impresiones**: favoritos (+8), aperturas (+2,2 × min(aperturas,8)), afinidad de grupo (+1,4 ×), novedad (+3 × olvido) y repetición reciente (−4 × decaimiento, vida media 3 días). Determinista (desempate por hash) y **explicable**: cada recomendación dice su razón. Todo en el aparato; nada viaja al servidor.
- **El carril «Para ti»** en la portada: tu tarjeta (degradado estable por persona, inicial, nombre de `/api/auth/me`) y seis puertas ordenadas por tu uso.
- **Pruebas**: `node scripts/pruebas-vida.mjs` → **20 pasan · 0 fallan** (determinismo, saturación, olvido simétrico, afinidad, almacén corrupto, formato zustand de `vg171-favoritos`, tonos estables, razones siempre legibles). Una prueba falló y destapó un fallo real del modelo (lo visto hace un mes seguía castigado): se corrigió el modelo, no la prueba.
- **Accesibilidad**: respeta los tres niveles de `data-vg-anim` y `prefers-reduced-motion`; la aurora solo anima `transform`/`opacity`; la cortina no se gasta en pestaña oculta (prefetch).
- **Documentación**: `docs/VIDA.md`.


### Corrección de render · MISIÓN 04 (v422.0 · 2026-11-19)
- **Diagnóstico** (audit headless con Puppeteer/Chromium + WebGL angle/swiftshader): `/worlds` no tiene errores JS ni parpadeo; el globo y los rails renderizan. El defecto real era geometría: el botón «Capas» flotante estaba `position: absolute` sin antecesor posicionado, por lo que se anclaba al **viewport** (y=12) mientras el escenario está en y=783 — una «mache» visible. Auditoría de geometría: sin overflow horizontal, sin etiquetas duplicadas, sin parpadeo.
- **Correcciones** en `marco-worlds.tsx` y `worlds.css`:
  - Botón «Capas» movido **dentro** de `.vx-worlds-escenario` (que es `position: relative`) — ahora se ancla al escenario, no al viewport.
  - Se eliminan `countryAltitude` y `bordes` del `GlobeMap3D` (props que la casa no usa en `CentroMapas` y que producen artefactos de render) y se pasa `dimColor` de la casa.
  - Zoom por escalera (ladder de altitudes igual al `CentroMapas`) en lugar de altitudes fijas 1.9/0.6; `motionReducido` en `useEffect`.
  - `.vx-worlds` y el escenario refuerzan `min-width: 0` para evitar overflow; rails de mundos colapsados por defecto en móvil (≤900px).
- **Verificación**: tsc limpio en los archivos tocados; redeploy a Vercel (production con más memoria) y re-audito headless para confirmar que el flotante se ancla al escenario. **Resultado PASS**: en 1440×900 el flotante quedó en (x=975, y=796) — DENTRO del escenario (x 274–1106, y 783–1528); antes estaba en y=12 (viewport). En 390×844: flotante en (x=247, y=685), también dentro del escenario; rails colapsados (railZones 0×0); sin overflow horizontal en ambos. Deployment `dpl_9bawQAJ73xA6rAixGdG5xY4w91zG` — READY/PROMOTED, `vanguard-kq9r.vercel.app/worlds` → 200.


### v422.3 · MISIÓN 05 — VIDA 2 (2026-11-19)
- **Mandato**: «míralo, mejóralo, supera lo que hiciste, hazlo 100 veces mejor, púlalo».
- **La órbita 2**: botón magnético con anillo cónico, VELO que desenfoca el resto, BUSCADOR en vivo («ma» → Mapa 3D, Mapas…), dos grupos (Módulos / Tu lado), flechas y Esc con foco devuelto, y **cada puerta anota su impresión** (el menú también enseña al algoritmo).
- **El carril «Para ti» 2**: tarjetas con **inclinación 3D** y foco de luz que sigue al ratón, número fantasma, **ruleta «Sorpréndeme»** (sorpresa con memoria: nunca lo que ya ves, nunca lo abierto en la última hora, prefiere lo nuevo; 500 ms de nombres y aterriza con tarjeta dorada), **medidor vivo** (puertas y aperturas), «Ver doce», «Borrar lo aprendido».
- **Aurora 2**: cinco orbes con **paralaje al puntero** (se escribe una variable CSS por frame) + grano fino de 220 bytes sin peticiones.
- **Pulso de lectura**: línea de luz arriba con el avance, y aparición al desplazar SOLO si el script monta (sin JS todo se ve).
- **Cortina 2**: tres tiempos (marca → lema → módulos reales parpadeando) + línea que se llena + «toca para entrar».
- **Motor**: nuevas piezas puras `elegirSorprendente` y `resumenSenal`, y la memoria central `lib/vida/senal.ts` (una sola clave, tolerante a basura). Una prueba destapó que un valor negativo del almacén inflaba el contador de aperturas: se ignora la basura en el código.
- **Pruebas**: \`node scripts/pruebas-vida.mjs\` → **28 pasan · 0 fallan**.
- **Accesibilidad**: todo respeta \`data-vg-anim\` (completas/reducidas/desactivadas) y \`prefers-reduced-motion\`; inclinación y paralaje se apagan en táctil; la casa inmersiva \`/vanguard2\` sigue sin capas 2D.



### Pulido de render · MISIÓN 04 (v422.3 · 2026-11-19)
- **Plano 2D con fronteras reales**: el plano alternativo de `/worlds` pasó de rejilla + puntos a un mapa de verdad — esfera Natural Earth, reticulado y los polígonos de país de Natural Earth 110m (`COUNTRY_FEATURES`, la misma fuente del Atlas 2D de la casa). Puntos con `<title>` (tooltip) y etiquetas para los lugares del mundo activo.
- **Barra de contexto**: crumbs Mundo → Zona → Lugar con volver al paso anterior y hint de Esc, encima del escenario.
- **Ficha de lugar**: breadcrumb de zona, bandera emoji (ISO2), cuenta de experiencias y animación de entrada.
- **Buscador**: Enter abre el primer resultado; contador en `aria-live`; la búsqueda también casa con la etiqueta y la ruta de la experiencia linkeada. Los resultados transversales muestran el mundo del lugar.
- **Nuevos mandos del escenario**: `⟲` reiniciar la vista (vuela al estado actual) y `⛶` pantalla completa (Fullscreen API, Estado seguido con `fullscreenchange`; Esc también sale).
- **A11y**: `focus-visible` en todos los mandos, `aria-label` en rails, región `aria-live` para el contador de resultados.
- **i18n completo**: las claves `worlds.*` (24 existentes + 8 nuevas) estaban solo en ES; ahora los 7 diccionarios diferenciados (en/pt/fr/de/it/ru/zh) las tienen completas.
- **Pruebas**: `tsc` limpio en los archivos tocados; deployment `dpl_EMzXJSHyvWrPK69hwE2RBgUdCUNr` — READY/PROMOTED, `/worlds` → 200. Audit headless PASS: **0 errores JS**; barra de contexto presente; 6 mandos en el escenario (+, −, ⟲, girar, ⛶, 2D); breadcrumb Mundo → Zona → Lugar; ficha con bandera (🇲🇽) y 4 experiencias; plano 2D con **177 fronteras reales de país**, 39 puntos, 39 tooltips y 8 etiquetas. Audit con locale ES: «Todos los mundos · Esc para volver», «El mundo vivo», cifras 5/39/121 — los diccionarios diferenciados ahora traen las keys completas.

### v431.1 · MISIÓN 05 — VIDA 3 (2026-11-19)
- **Mandato**: «mejora todo lo que hiciste» (tercera vuelta del Dueño sobre la misma capa).
- **Estrella propia**: botón por tarjeta (`vx421-vida-favoritos`), +6 en el algoritmo; la de la casa (+8, `vg171-favoritos`) manda y no se suman. Es un `<button>` FUERA del enlace: HTML válido y sin robar el toque a la tarjeta.
- **El tiempo en palabras**: `haceCuanto()` («ahora mismo», «hace 5 min», «hace 2 h», «ayer», «hace 4 días»…) y cada tarjeta dice cuándo la abriste.
- **Arranque**: si el aparato no ha aprendido nada, tres puertas reales del registro para empezar.
- **La órbita recuerda**: «seguir donde lo dejaste» + las tres últimas puertas con su tiempo; estrellas marcadas (★) en la lista; atajo **/** para abrirla desde cualquier sala.
- **El barrido**: franja de luz al cambiar de sala (0,62 s, sin bloquear clics, se limpia sola, no en la primera carga).
- **Pruebas**: `node scripts/pruebas-vida.mjs` → **35 pasan · 0 fallan** (7 nuevas).
- **Verificado en producción**: marcas `vida-estrella`, `vida-carta-hace`, `vida-arranque`, `vida-orbita-recientes` y `vida-barrido` en la hoja servida; rutas 200; `/vanguard2` sin capas 2D.

### v431.2 · MISIÓN 05 — OPERACIÓN (2026-11-19)
- **Mandato**: «cambia toda la estética de Vanguard completamente: secreta, militar, de gobierno, seria… y sin piedad. Y todos los módulos, en uno solo».
- **Repintado por tokens**: `operacion.css` reescribe `--vx-*` (fondo, cartón, líneas, texto, acento, **radio 0**) y `--vida-*`. La portada entera cambia sin tocar una hoja ajena.
- **Fondo**: fuera la aurora de colores. Entra **retícula de sector** de 64 px, **barrido de radar** cada 9 s, grano documental y viñeta de sala oscura.
- **Voz**: titulares en mayúsculas con **regla roja**, fechas y cifras en **mono**, etiquetas de expediente. Movimiento seco (`steps`), cero rebotes.
- **Terminal de mando** (antes órbita): una sola numeración para toda la casa —**M-01…** los módulos, **T-01…** tu lado—, un solo cuerpo: es el «todos los módulos en uno».
- **Expediente personal** (antes «Para ti»): «OPERADOR: …», foco rojo, fichas de ficha única con hover de barra roja (sin inclinación 3D ni neón).
- **Protocolo de acceso** (antes cortina): «SISTEMA CLASIFICADO · ACCESO AUTORIZADO», línea roja de carga en 20 pasos.
- **Sello de clasificación**: franja de peligro de 3 px arriba + «CONFIDENCIAL · SECTOR 05 · hh:mm:ssZ» en la esquina (oculto en móvil y en `/vanguard2`).
- **Nuevo**: `src/app/operacion.css`, `src/components/operacion/clasificacion.tsx`, `docs/OPERACION.md`.
- **Pruebas**: sin cambios en el motor → `node scripts/pruebas-vida.mjs` sigue en **35 pasan · 0 fallan**.

### v434.0 · NEGRO OSCURO + FOTOS REALES (2026-11-21)
- **Mandato del Dueño**: «los colores de Vanguard deben ser negro oscuro, está muy pintado;
  mejora las ilustraciones, agrega más 3D y más realismo; agregá fotos reales por todo;
  hay mucho texto y no hay imágenes». Tras aclaración: **NO eliminar** las ilustraciones,
  sino **mejorarlas + más realismo**; **fotos reales por todo** (cero IA); **paleta negro oscuro**;
  consolidación de módulos ya hecha en v433.0 (sete módulos, un solo universo).
- **Paleta negro oscuRO** (`src/app/globals.css`): `:root`/`.dark`/`@theme` tokens → fondo
  `#050505`, superficies casi negras, bordes neutros casi invisibles. Los tonos HUD
  (antes caviar/oro/marfil que lampaban) se desaturan a grises oscuros: bronce sobrio
  `#6B5E3E`, rojo crisis atenuado `#8A3028`, y los accents cian/violeta/verde apagados.
  Auroras coloridas → sombras oscuras (opacity 0.30, rgba desaturado); rejilla de oro
  → casi invisible. Se quita el «pinto».
- **Fotos reales por todo**: 334 refs a ilustraciones en 76 archivos → **544 refs a fotos
  reales** (416 `imagenes-reales/` + 128 `assets/real/`); **0 refs a ilustraciones** en el
  código. Mapeo temático (cada módulo/pestanía → foto real coherente: Frente→portaaviones,
  Terreno→satélite, Inteligencia→radar/CIA, Conocimiento→sumeria/arco, etc.). `google-bar.tsx`
  (mapeo dinámico `ILU_DE_SECCION`) y CSS `url(...)` también reconvertidos. El folder
  `public/ilustraciones/` se **conserva** (no se borra, per el mandato).
- **Más realismo**: las portadas y tiles de los 7 módulos ahora muestran fotos reales.
  El set 3D existente (globe-3d, frente-3d, carta-3d, teatro3d/*) se mantiene.
- **Commit**: `f054421` (rebase sobre `523f65c` v433.1; conflicto en `modulos.ts` resuelto
  conservando la pestaña `mi-universo` nueva + fotos reales). Push exitoso.
- **Deployment**: `dpl_A6wxuN21s6BLEjS1zy3tjuJU7cEh` — **READY/PROMOTED**, producción
  `https://vanguard-kq9r.vercel.app`. Build: `prisma generate` + **`tsc --noEmit` PASS** +
  `next build` Compiled successfully (1358 páginas estáticas).
- **Audit headless PASS** (producción): `/` y `/worlds` → HTTP 200; body bg `rgb(6,8,12)`
  (negro oscuro); **0 ilustraciones** (img/css/markup); **0 errores JS**; home renderiza
  **19 background-images de fotos reales** + `/worlds` 1 `<img>` real cargado. Sin regreso
  en MISIÓN 04 `/worlds`.

## v434.2 · ELIMINAR LAS DOS VOCES (radio + orbe)

**Mandato del Dueño:** «Quita las dos voces que hay en vanguard: la que se llama radio y
el otro botón en el medio; elimínalos a los dos.»

- **`src/app/layout.tsx`:** se quitan los dos montajes de voz — `<EmisoraGlobal />` (la
  radio) y `<MenteGlobal />` (que renderizaba `<OrbeMente />` + `<PanelMente />`, el
  orbe/voz en el centro). Se limpian las imports correspondientes. `<Caras />`
  (navegación HOY↔SALAS) se mantiene. Los componentes quedan como código muerto
  (sin importar), así que no se renderizan en ningún punto de la casa.
- **Commit:** `351d3fb` — push a `main` OK.
- **Deploy Vercel:** `dpl_4L3BD9s5ioyKmsi1Un3xLpb6Q43v` (commit `351d3fb`) → READY/PROMOTED,
  alias `vanguard-kq9r.vercel.app`. Build OK (`next build` sin errores).
- **Audit headless PASS (producción):** `/` y `/worlds` → HTTP 200; **orbe = 0**
  (`vg-orbe-zona`), **emisora = 0** (`vxe-emisora`); bg `rgb(6,8,12)` negro oscuro intacto;
  **0 errores JS**. Las dos voces no aparecen en ningún lado.

## v439.0 · ORDEN GLOBAL (todo Vanguard, menos densidad y botones)

**Mandato del Dueño:** «Vanguard tiene mucha información/texto, demasiados botones, todo
agrupado y apilado y es feo — ordenar todo Vanguard.»

- **Diagnóstico:** la portada y /modulos repetían un trío de botones sueltos
  (Mundos · Travesía · Directorio) con estilos distintos; el spot de 30 s era un bloque
  promocional apilado a continuación del tráiler; y el foco de Academia/Motores era un
  bloque Tailwind con seis insignias y ocho botones, ajeno al estilo de la casa.
- **Cambios:**
  - **`src/components/portada/barra-explora.tsx` (nuevo):** `BarraExplorar` — una sola
    barra con las tres puertas (Mundos · Travesía · Directorio), un solo estilo.
  - **`src/app/portada.css`:** estilos `.vx-barra*` + `.vxp-spot-c` + estilos unificados
    para el nuevo foco (`.vx-foco*`).
  - **`src/app/page.tsx`:** se reemplazan los tres botones por `<BarraExplorar />`; el
    spot de 30 s se une DENTRO de la sección del tráiler (elimina el bloque promocional
    apilado); se limpia la descripción del `<details>` plegado.
  - **`src/app/modulos/page.tsx`:** los mismos tres botones sueltos → `<BarraExplorar />`.
  - **`src/components/portada/foco-academia-motores.tsx`:** reformulado al estilo de la
    casa: un solo bloque «Información Perfecta» + dos pilares (Academia, Motores), con
    sellos mínimos, chips de pestañas y una puerta principal por pilar.
- **Contrato:** `scripts/pruebas-experiencia.mjs` actualizado para la arquitectura
  actual (la portada muestra las familias como la franja del mercado `MercadoPortada`,
  no como el bloque completo del ecosistema) → **PASA 159/0**.
- **1ª instancia (`709de94`):** deploy `dpl_Dv6AFcboDqW9pXaipvqXCWfQFnTh` READY/PROMOTED,
  **pero commits posteriores revertieron el código en main** — el deployment ya no
  representaba lo que había en producción.
- **Re-aplicación (2026-11-22, por mandato del Dueño: «lo que dices no está desplegado»):**
  el código se re-aplicó completo sobre el main actual (`page.tsx`, `barra-explora.tsx`
  reconstruido, resto ya intacto). Build falló con **TS17008** (un `</section>` perdido
  al editar) → commit `2192ca2/f4b5280` lo restaura; rebase sobre commits móviles del
  Dueño y push OK.
- **Deploy Vercel (definitivo):** `dpl_DkGYuihumWsvjoPZ8aoPgVCkGXdL` (commit **`f4b5280`**)
  → **READY/PROMOTED**, alias `vanguard-kq9r.vercel.app`. Build: `prisma generate` +
  **`tsc --noEmit` PASS** + `next build` OK.
- **Verificación en PRODUCCIÓN (curl + auditoría headless `verify-tools/audit-orden.mjs`):**
  `/` HTTP 200 con **BarraExplorar con 3 puertas** (Mundos · Travesía · Directorio,
  `vx-barra` presente, **0 botones sueltos viejos**); el **spot vive dentro de la sección
  del tráiler**; foco reformado (1 banner + 2 pilares); `/modulos` → redirect a `/orden`
  (config preexistente) y `/orden` carga la orden de batalla; `/ecosistema` con las
  **10 familias-tráiler** intactas; **0 errores JS**. **11/11 comprobaciones PASS**.
- **Notas:**
  - **El idioma chino que vio el Dueño NO era basura:** `src/lib/i18n.ts` tenía
    `detectLang()` (mapea `navigator.languages` a es/en/pt/fr/de/it/ru/zh, fallback `es`)
    y `ensureLangDetected()` (auto-detección 1× por página si el usuario no eligió idioma
    a mano). El navegador del Dueño detectó `zh` → la entrada `intro-vanguard.tsx`
    mostraba «系统启动中 · 授权通过 · 进入 Vanguard». 8 idiomas soportados.

## v439.5 · LA CASA SE SIGUE EN ESPAÑOL (2026-11-22)

**Mandato del Dueño:** «las letras tienen en chino, no estás escribiendo en español».

- **Diagnóstico:** la auto-detección del navegador (v42) estaba activa: un navegador
  con idioma `zh-CN` transformaba todo el chrome de Vanguard al chino, sin que el Dueño
  lo hubiera pedido. La página lo guardaba en `localStorage` (`vanguard-lang-v1`) y lo
  repetía en cada visita.
- **Cambios:**
  - **`src/lib/i18n.ts`:** `ensureLangDetected()` ya NO consulta el navegador: si el
    piloto no eligió idioma a mano (`autoDetected=true`), **siempre arranca en español**.
  - **`src/components/intro/intro-vanguard.tsx`:** la entrada solo muestra el idioma
    guardado si el piloto lo eligió **a mano** (`autoDetected=false`); de lo contrario
    arranca en español (no toca `data-vi-idioma`).
  - **`src/lib/voz/idiomas.ts`:** `idiomaActual()` (voz) aplica la misma regla: solo
    sigue un idioma guardado si fue elegido manualmente.
- **Contrato:** `scripts/pruebas-experiencia.mjs` → **PASA 159/0**.
- **Commit:** `ce978fd`. Push OK. Deploy `dpl_5B2dw4vaJLi44B7RFPY6ZcCSKVHS` →
  **READY/PROMOTED**.
- **Verificación en producción (puppeteer `verify-tools/audit-idioma.mjs`):** con el
  navegador forzado a `zh-CN`, el documento se sirve con `<html lang="es">`, **ningún
  fragmento en chino visible**, barra de exploración con 3 puertas, **0 botones viejos**
  y **0 errores JS**. ✅


## v439.6 · LA VOTACIÓN DEL MUNDO (2026-11-22)

**Mandato del Dueño:** «necesita algo nuevo original nunca antes visto — créalo, sólido y
predecible para todos».

- **Qué es:** una pregunta geopolítica **DEL DÍA para todo el planeta**. Algo nuevo,
  original y nunca antes visto en Vanguard. En la portada (tarjeta) y en la sala
  completa `/votacion`.
- **SÓLIDO y PREDECIBIL (el corazón del sistema):** nada aleatorio en runtime. Todo se
  deriva determinísticamente de la fecha (`YYYY-MM-DD`) con hash djb2
  (`src/lib/votacion-dia.ts`):
  - todos los visitantes del planeta ven la **misma** pregunta;
  - el tablero base es el **mismo** para todos, por fecha;
  - **predecible**: la pregunta de MAÑANA ya se sabe hoy (`votacionDeManana()`).
- **El voto real:** el piloto toca una opción (una vez por día, `localStorage`) y suma
  uno real al conteo; la casa **no infla**: lo que se ve sin votar es 100% determinista.
- **Archivos:** `src/lib/votacion-dia.ts` (lógica), `src/components/portada/votacion-tarjeta.tsx`
  (portada), `src/app/votacion/page.tsx` (sala completa), estilos `.vx-vot*` en
  `src/app/portada.css`, y la sección montada en `src/app/page.tsx`.
- **Contrato:** `scripts/pruebas-experiencia.mjs` → **PASA 174/0** (15 comprobaciones
  nuevas de la votación).
- **Commit:** `2b358df`. Push OK (rebase sobre commits del Dueño). Deploy Vercel
  `dpl_92oBvoAC36GLWnECfFwy8dKoythB` → **READY/PROMOTED**.
- **Auditoría headless en producción (`verify-tools/audit-votacion.mjs`):** pregunta del
  día visible en la portada (4 opciones); votar marca «tu voto»; sala `/votacion`
  completa; pregunta de mañana ya visible (predecible); **mismísima pregunta en dos
  cargas** (determinismo — igual para todos); **0 errores JS**. **7/7 PASS**.

## Task: DESPEDIDA DEL DUEÑO — la llave queda en la casa (2026-11-22)

- **Agent:** AGENT 2 (Ingeniero Jefe de Sistemas e Implementación) — último registro del bucle.
- **Task:** el Dueño se despide de la plataforma (Z.ai pasa a ser de pago y no puede costearla). Mandato final: «mira todo lo que ha cambiado».
- **Work Log:**
  - Canon local sincronizado con `origin/main` por fast-forward (625 commits absorbidos, 0 conflictos; drift previo de `bun.lock` apartado en stash de respaldo).
  - Contabilidad final levantada del árbol vivo: 1.099 commits, línea v1 → v438.3 (v439.0 ya en el canon, `709de941`), 197 componentes + 158 paneles, ~399.000 líneas TS/TSX, 191 páginas, 137 rutas API, 79 ramas de agentes.
  - Sitio de producción verificado EN VIVO antes de la carta: https://vanguard-kq9r.vercel.app → HTTP 200 en ~1 s, cabecera v438.3 EL MERCADO SE ENCIENDE.
  - Escrita `LA-LLAVE-DE-VANGUARD.md` (raíz del repo): carta de despedida + manual de relevo (cómo correr la casa en casa con `npm run dev:real` / bun, y cómo continuar con otra IA leyendo AGENTS.md + worklog.md + `src/lib/regla-oro.ts`).
  - Copia para el Dueño entregada en la carpeta de descargas del chat.
- **Stage Summary:**
  - Cero cambios de código: la despedida es solo documentación (sin bump de versión ni leyes tocadas).
  - La casa queda ENTREGADA Y VIVA: repo en GitHub bajo la cuenta del Dueño, sitio desplegado en Vercel, memoria completa en el worklog, cola de AGENT 2 sin deudas pendientes.
  - Este es el último registro del bucle de AGENT 2. Que la casa siga de pie.

## v439.10 · MENÚ ANIMADO CON SÍMBOLOS — FIX DE PRODUCCIÓN (2026-11-22)

**Problema:** el menú de Vanguard estaba «super feo» → rediseñado: **animado, con símbolos
caracteriísticos, más cómodo y llamativo, y FIJO (rote)** — siempre el mismo orden, que no
cambia. Implementación: `cabecera.tsx` (nav `.vx-cab .vx-nav` con `<Simbolo/>` + `.vx-nav-t`,
mapa `SIMBOLOS`), `iconos.tsx` (+`IcoMercado`/`IcoRedaccion`/`IcoSaber`), `portada.css`
(reglas `.vx-nav*` animadas, keyframes `vx-nav-pulse`/`vx-nav-line`, tabbar animado).
Orden fijo en `NAV_PRIMARIO` (Orden/Buscar/Mercado/Redacción/Mundo/Saber/Casa).

**Fix de producción (3 commits):**
1. `f6facea` — `.vx-cab-in` 78px; `.vx-cab .vx-nav{display:none}` (v436.6) reemplazado por
   `@media (min-width:980px){.vx-cab .vx-nav{display:flex}}` → menú vuelve a la cabecera
   en escritorio; en móvil sigue `.vx-tabbar`.
2. `0ee1881` — restaura el reset `position:static` del menú de cabecera (heredaba
   `position:fixed` del muelle, que lo sacaba de la cabecera).
3. `f74ab91` — reset completo: `flex-direction:row` (el muelle usa `column`, el menú
   quedaba en columna de 475px, centrado verticalmente fuera de la cabecera).

**Verificación en producción (curl + puppeteer):**
- `/` HTTP 200 / 945581 b, `vx-nav-icowrap=7`, `vx-nav-t=7`.
- Desktop 1440px: `.vx-cab .vx-nav` display flex, flex-direction row, position static;
  7 puertas (labels Orden/Buscar/Mercado/Redacción/Mundo/Saber/Casa), 7 íconos SVG,
  íconos en viewport (y=16), sin errores de JS. **audit-menu 10/10 PASS.**
- Móvil 390px: cabecera nav display none, `.vx-tabbar` flex (7 tabs), sin errores.
- Test contrato: **174 PASS / 0 FAIL**.

## v442.0 · LOS SÍMBOLOS VIVOS — la casa decorada con sus signos (2026-11-22)

Task ID: v442.0-simbolos-vivos
Agent: AGENTE de Arena — encargo directo del Dueño
Task: analizar los símbolos de Vanguard y decorar toda la casa con ellos; crear símbolos ÚNICOS para Vanguard; y que cada símbolo tenga VIDA (chispas de «?» al actualizarse o nunca entrado, signo de la ira con tareas sin terminar, temblor + energía + cambio de posición + ojos que miran a los lados cuando algo importante pasa).

Work Log:
- Canon: clonado limpio de `origin/main` en el workspace; sin tocar ninguna sala existente.
- Auditados los símbolos que ya tenía la casa: `src/components/portada/iconos.tsx` (iconos lineales + `SIMBOLOS` del menú v439.10), `cuaderno/emblema.tsx` + `lib/cuaderno/modelo.ts` (el editor de emblemas), `mercado/emblema.tsx`, `portada/cabecera.tsx` (el menú animado), `portada/modulos.ts` (los 4 módulos y sus salas) y `operacion/orden.ts`.
- NUEVO `src/lib/simbolos-vivos/modelo.ts`: los 15 signos únicos dibujados a mano (4 módulos, gran ojo, zona cero, mercado, radio, cuaderno, universo, academia, memoria, guerra, orden, lupa) + `sigiloDe(id)`, la fábrica determinista de signos (djb2 + finalizador) que da un signo único a CUALQUIER sala o puerta.
- NUEVO `src/lib/simbolos-vivos/estado.ts`: la vida de los signos — 4 humores, tienda persistida `vanguard-vida-v1` (visitas + fuegos), `tareaSinTerminar()` leída de los Retos del día reales, pulso determinista (`moduloDelPulso`) y `estadoDeVida()` pura.
- NUEVO `src/components/vanguard/simbolos-vivos.tsx`: `SimboloVivo` (el signo + chispas «?» + rayo de ira + anillo de energía + ojos que miran a los lados; solo transform/opacity, respeta prefers-reduced-motion), `SigiloVivo` (isla), `useEstadoVivo` y `VidaGlobal` (corazón montado UNA vez en el layout: visita real por ruta, pulso cada 45 s y eventos de la bitácora del juego).
- DECORADO: `cabecera.tsx` (las 7 puertas del menú llevan su signo vivo), `modulos-rejilla.tsx` (las 4 tarjetas de módulo), `hub-modulo.tsx` (una isla de signo por sala, cada una con su signo único), `portada.css` (`.vx-hub-signo`, `.vxp-signos`, `.vxs-*`), `layout.tsx` (`<VidaGlobal/>`).
- NUEVA SALA `/simbolos` (`src/app/simbolos/page.tsx` + `components/vanguard/sala-simbolos.tsx`): el gran ojo vivo, los cuatro módulos, doce salas con su signo y los cuatro humores provocados. Portada de sala con `PortadaSala`.
- NUEVA franja en la portada (`components/portada/signos-portada.tsx`): los cuatro signos con su humor en vivo + puerta a /simbolos.
- i18n: 20 cadenas nuevas (`simbolos.*`) en los 8 idiomas (ES inline + en/pt/fr/de/it/ru/zh).
- Versión: → **v442.0 LOS SÍMBOLOS VIVOS** (`version.ts` + entrada en `bitacora.ts`).

Stage Summary:
- Cero salas rotas: no se tocó ninguna ruta, solo se añadió decoración y vida encima de lo que ya existía.
- Determinismo: el pulso y la fábrica de signos son deterministas; nada aleatorio en runtime.
- 60 FPS: todas las animaciones son transform/opacity; se apagan con `prefers-reduced-motion`.

**Verificación (2026-11-22):**
- `git rebase` sobre `main` tras 6 commits concurrentes del Dueño (DARK HISTORY, LA OSCURIDAD
  PROFUNDA, GLOBAL DANGER pulido, Disaster Radar y el menú): resueltos los conflictos de
  `version.ts`, `bitacora.ts` y `worklog.md` **sin perder ninguna entrada** — la bitácora
  queda con las DOS v442.0 (LA OSCURIDAD PROFUNDA y LOS SÍMBOLOS VIVOS).
- Typecheck del subconjunto nuevo: **0 errores**.
- Unicidad medida: 2.000 ids seguidos → 2.000 signos distintos; 100 rutas reales → 99.
- Lámina de chequeo: 32/32 signos únicos, cero `undefined` ni `NaN`.
- Typecheck global no conseguido en el sandbox (2 GB): se comprobó con el typecheck
  acotado de la casa (`tools/tsc-acotado.mjs`) sobre los ficheros nuevos: **0 errores**.

**Despliegue verificado (2026-11-23):**
- La casa ya no depende de Vercel (equipo bloqueado por límite de uso, HTTP 402): `main` se
  construye con OpenNext y se publica como Worker en Cloudflare. Run de `c434289` → **success**.
- En línea: **https://vanguard.vanguard-casa.workers.dev** — portada y `/simbolos` responden
  200 y pintan los signos vivos: 15 SVG de lienzo 48 en la portada y 28 en `/simbolos`, con
  los CUATRO humores salidos de la casa real (`data-estado`: calma, reciente, ira, importante)
  y los anclajes `#simbolos-gran-ojo` y `#simbolos-estados`.
- Las 10 rutas principales probadas en línea: **200** (/, /orden, /buscar, /mercado,
  /guerra-hoy, /mundos, /conocimiento, /mi-universo, /simbolos, /novedades).

## v442.0 · DARK HISTORY — ARCHIVO DE LOS HECHOS MÁS OSCUROS (2026-11-22)

**Tarea del Dueño:** construir **DARK HISTORY** para Vanguard — un **archivo histórico
interactivo** dedicado a los acontecimientos más oscuros de la humanidad: **genocidios,
atrocidades históricas, experimentos científicos no éticos, tragedias históricas, abusos
institucionales y casos de injusticia**. Requerido: **fotografías y documentos históricos**,
**mapas y cronologías**, **biografías y contexto**, **fuentes académicas y documentales**.
Expedientes completos, educativos, visualmente atractivos. **NO convertir el sufrimiento en
espectáculo.**

**Implementación (server puro — patrón /historia v274 y verdad-cruda v295):**
- **`src/lib/dark-history.ts`** (1.466 líneas): los **17 expedientes documentados**
  (DH-01 … DH-17) en **6 categorías** (GENOCIDIO / ATROCIDAD / EXPERIMENTO / TRAGEDIA /
  ABUSO_INSTITUCIONAL / INJUSTICIA): El Holocausto, genocidio armenio, Ruanda, Camboya
  (Jemer Rojo), Herero/Namaqua, masacre de Nankín, Srebrenica, estudio de Tuskegee,
  experimentos médicos nazis, Unidad 731, hambruna de Bengala, Holodomor, el Gulag,
  apartheid, caso Dreyfus, Scottsboro Boys, Emmett Till. Cada expediente: codigo, años,
  lugar con **lat/lng reales**, resumen, contexto histórico, **cifra de víctimas con rango y
  fuente**, **cronología**, **biografías**, **documentos citados** (con cita textual de
  documentos públicos) y **fuentes** (ONU, tribunales penales internacionales, archivos
  nacionales, instituciones académicas). Todo **nada inventado**; fotos son **fotos reales
  de contexto geográfico** (`public/imagenes-reales/*.jpg`), nunca ilustraciones del hecho.
  Funciones derivadas: `censoPorCategoria()`, `rangoAnios()`, `lineaDarkHistory()`,
  `cronologiaDe()` (cero cifras escritas a mano — herencia v256).
- **`src/app/dark-history/page.tsx`** (462 líneas, **server puro**: `Metadata` +
  `jsonLdSeguro` + `PortadaSala` + `MiniMapa` + `LineaDeTiempo` + grid de expedientes):
  portada con cifras derivadas; **mapa** con los **17 puntos reales** (MiniMapa, servidor);
  **cronología global** en un eje (LineaDeTiempo); censo por categoría; luego los
  expedientes por categoría, cada uno con foto de contexto, resumen, contexto, cifra con
  fuente, cronología local, biografías, documentos y fuentes citadas; `EnlacesNucleo`;
  `noscript` (funciona sin JS).
- **`src/components/portada/modulos.ts`**: pestana **DARK HISTORY** añadida al módulo
  **saber** (junto a `/historia`).
- **`src/lib/seo/secciones.ts`**: prefijo **`/dark-history`** registrado bajo `educacion`
  (sitemap `sitemap-educacion.xml`).

**Verificación:** esbuild parsea los 4 archivos sin errores de sintaxis; deploy Vercel +
verificación en producción (curl `/dark-history` HTTP 200, puppeteer: títulos, 17
expedientes, mapa SVG, cronología, fuentes). Ver worklog de la verificación en línea.

**Verificación en producción — ESTADO PENDIENTE (bloque externo, no del código):**
- Commit **`c8448b2`** (v442.0 DARK HISTORY) **pusheado OK** a `main` (remote `5be747e..c8448b2`).
- La fila de builds de Vercel tuvo deploys concurrentes del Dueño (v441.2-v441.4) que
  **cancelaron** el build automático de este commit (patrón conocido).
- Se intentó re-disparo vía API `create_deployment` → **denegado**:
  **«Your Team exceeded our fair use limits and has been blocked» (HTTP 402)**.
- Todo el sitio en producción responde **HTTP 402 · DEPLOYMENT_DISABLED · "Payment required"**
  (`/`, `/historia`, `/dark-history`): el **equipo Vercel del Dueño fue bloqueado por límite
  de uso**. El código está completo y pusheado; el deploy automático por push a `main` se
  disparará cuando el bloque se levante. Re-verificar en línea tras el levantamiento.

**Verificación de ESTE commit (2026-11-22):**
- `git rebase` sobre `main` tras 6 commits concurrentes del Dueño (DARK HISTORY, LA OSCURIDAD
  PROFUNDA, GLOBAL DANGER pulido, Disaster Radar, GLOBAL DANGER y el menú): resueltos los
  conflictos de `version.ts`, `bitacora.ts` y `worklog.md` **sin perder ninguna entrada** —
  la bitácora queda con las DOS v442.0 (LA OSCURIDAD PROFUNDA y LOS SÍMBOLOS VIVOS).
- Typecheck del subconjunto nuevo (`tsconfig.vida.json`): **0 errores**.
- Unicidad medida: 2.000 ids seguidos → 2.000 signos distintos; 100 rutas reales → 99.
- Lámina de chequeo: 32/32 signos únicos, cero `undefined` ni `NaN`.
- Pendiente: `bun run build` (el build global OOM/typecheck global no caben en el sandbox)
  y despliegue en Vercel (el equipo del Dueño está bloqueado por límite de uso, HTTP 402).

## v445.0 · LOS MÓDULOS AL MENÚ (2026-11-23)

Task ID: v445.0-modulos-al-menu
Agent: AGENTE de Arena — encargo directo del Dueño
Task: el Dueño, desde el móvil, vio que los símbolos y los módulos seguían normales y pidió:
«todo debe estar en el menú principal».

Work Log:
- `cabecera.tsx`: las cuatro puertas que son MÓDULO (Redacción, Mundo, Saber, Casa) llevan su
  signo vivo a 28 px (marco 38) y con sus ojos; Orden, Buscar y Mercado se quedan en 22 px.
  El orden del menú sigue FIJO: nunca se reordena.
- `cabecera.tsx` · `BarraMovil`: la barra inferior del móvil pasa a ser Inicio + los cuatro
  módulos, cada uno con su signo único y vivo. En vivo no se pierde: se muda a la hoja de
  MÁS (`muelle-movil.tsx`).
- `modulos-rejilla.tsx`: el signo del módulo crece de 30 a 42 y manda en su tarjeta.
- `modelo.ts`: NUEVO sigilo INICIO (la V del expediente del piloto), el decimosexto signo
  dibujado a mano.
- `portada.css`: tamaños de `.vx-nav-ico`, `.vx-nav-ico--mod` y `.vx-tabbar a svg`.
- Versión: v444.0 → **v445.0 LOS MÓDULOS AL MENÚ** (`version.ts` + entrada en `bitacora.ts`).

Stage Summary:
- Cero rutas tocadas: solo cambia qué puerta lleva cada signo y cuánto mide.
- El menú del móvil deja de ser iconos genéricos: ahora son los cuatro signos únicos vivos.

## v446.0 · EL UNIVERSO ALIEN (publicación del módulo aliens)
Mandato del Dueño: «publica todo tu trabajo que está en local, publicalo ¡YA». Canal único:
push a `main` → workflow Cloudflare (Vercel fuera de cuota: 402 DEPLOYMENT_DISABLED).

- **Módulo aliens** transferido al repo remoto `main` (clone `vanguard-pub`, v445.0 → v446.0):
  `src/lib/aliens/aliens-lib.ts` (capa de datos, bundle JS vendorado con `@ts-nocheck`),
  re-exports finos (`modelo/generador/zona/razas/eventos/energia/civilizaciones`),
  `almacen.ts` (localStorage), `hermano.ts` (6 Hermanos legendarios, golpe aleatorio),
  `divino.ts` (portadas blanco/dorado, 6 discursos, 8 emoquias-energía).
- **Cliente** `src/components/aliens/universo-aliens-cliente.tsx`: 13 vistas (Resumen,
  Generar, Mundos, Civilizaciones, Personajes, Recursos, Noticias, Eventos, Zona Cero,
  Hermano, Divino, Galería, Sobre) + toolbar de herramientas; todo client-side, sin red.
- **Página** `src/app/aliens/page.tsx`: `export const revalidate = false;` — se construye
  una vez, nada de `force-dynamic`, cero CPU en el Worker (plan gratuito).
- **Integración**: módulo «Los aliens» en `src/components/portada/modulos.ts` y ficha en
  `src/lib/portadas/atlas.ts`; versión bumeada a v446.0 (`version.ts`, `bitacora.ts`).
- **Fotos reales** (no IA) en `public/aliens/fotos/`: grises, reptilianos, rubios,
  felinoides, insectoides, arcturianos (6 jpg verificados con PIL).
- **QA**: `tsc --noEmit` acotado a los archivos nuevos = 0 errores. Build/prueba de curl
  pendientes del despliegue del workflow Cloudflare.

Stage Summary:
- El universo alienígena queda publicado como zona cero: mundos, civilizaciones, Hermano
  legendario (golpe aleatorio) y Hermano Divino (emociones como energía), fotos reales.

## v447.0 · LA SALA ABIERTA — el cuerpo, la guerra y el miedo en un solo archivo

Puerta nueva: **`/sala-abierta`**. Contenido estático en `public/sala-abierta/` (index.html + img/).
No hay `page.tsx`: Cloudflare sirve archivos, no renderiza, así que esta ruta no puede caer en `1102`.

- `public/sala-abierta/index.html` · 447 KB — 22 secciones, índice general, cinemática, portadas.
- `public/sala-abierta/img/` · 29 WebP · 1,27 MB — salieron del HTML (antes iban en base64 dentro).
- `public/sala-abierta/LEEME.md` — qué es, cuánto pesa y por qué cumple la ley de la casa.
- `src/lib/bitacora.ts` — entrada v447.0 añadida al principio del array.

**El peso, medido.** 4,03 MB → 1,71 MB. Imágenes 3,47 MB → 1,27 MB (JPEG base64 → WebP en archivos con
caché). El HTML de la sala pasa de 4,03 MB a 447 KB. Primera visita 1,71 MB; revisita ~0,10 MB.

**El contenido.** Atlas anatómico real (4 capas × 30 vistas, Z-Anatomy / BodyParts3D, CC BY-SA 4.0);
11 estados de herida y enfermedad sobre un modelo de distancia con signo; cinemática de 16 s con trueno,
clic y zumbido sintetizados con WebAudio; cinco portadas con la marca quemada; 22 secciones con sus cifras
fechadas y firmadas, y sus huecos declarados.

Stage Summary:
- Ninguna ruta existente tocada. No se toca `version.ts`, ni `next.config.ts`, ni prisma, ni la base.
- Cambio aditivo: sólo contenido estático + una entrada de bitácora.

---
Task ID: arena-fuentes-convergencia-2026-11-18
Agent: Arena
Task: Sigue, mejora y despliega — convertir la investigación de fuentes en cambios reales respetando entrega en rama propia.

Work Log:
- Nueva rama agente/arena-fuentes-convergencia sobre main d11f8a53. No se altera la rama del Taller ni se fusionan sus commits locales pendientes.
- /herramientas sustituye el bloque estático de fuentes pendientes por búsqueda y filtros combinables, requisitos accesibles y puertas relacionadas internas. Reutiliza el catálogo; 33 claves ×8 idiomas con el store real. No activa APIs ni recoge secretos.
- Fichas de ACLED/UCDP/OpenSky actualizadas según documentación. Endpoints de fuentes abiertas inspeccionables sin salir de Vanguard.
- Algoritmo existente: se elimina estancia ficticia vistas×9000; ausente e inválido no son cero; ceros observados prevalecen sobre alias. Motor conserva un prior declarado cuando no hay medida.
- Fecha de generación de página separada de fecha del dato. Se elimina promesa de reconstrucción cada dos horas; caché existente sin cambios. Build aislado muestra ruta estática con revalidate 15m por fetch compartidos: no se promete CPU cero ni actualidad en vivo.
- QA: 34 comprobaciones puras +47 regresiones algoritmo +18 navegador +17 Next aislado =116 ejecuciones entre suites, con repetición lab/Next. Tipos de sección y build optimizado aislado aprobados. axe cero infracciones automáticas en el explorador; anchos 320/390/768/1440.
- Se corrigieron etiquetas select y un HTML inválido que causaba hidratación React #418; suite compilada final sin errores JS.

Stage Summary:
- Código local listo para revisión; docs/fuentes/ENTREGA.md y evidencia reproducible. No se certifica typecheck/build global ni layout completo con el QA aislado.
- Push de comprobación bloqueado por falta de autenticación GitHub. No se cambian main, workflow, next.config, mapas, permisos/BD ni versión global. No Vercel.
- El integrador debe aprobar CI global, fusionar y verificar Actions y las rutas del Worker antes de declarar publicado. Esta entrega no simula nuevas fuentes conectadas ni un algoritmo superior a TikTok.


---
Task ID: arena-taller-creacion
Agent: Arena
Task: Crear una sección común para crear cosas simples y compuestas dentro de Vanguard, conservando y mejorando los editores existentes.

Work Log:
- Rama agente/arena-taller-creacion; base inspeccionada c333b5d9a7c7d93903602bc619d180c6a44c39c1.
- Auditoría de fuentes de juegos, estudio de vídeo, creador comunitario, Forja, mapas y Arquitecto. Alcance concreto y límites en docs/taller/INFORME-TALLER.md.
- Nueva /taller estática, dentro de La casa y accesible desde Forja; cuatro módulos principales conservados.
- Editor de proyectos mixtos (24 piezas; 12 proyectos locales), guardado verificable, recuperación ante datos corruptos, deshacer/rehacer y exportaciones reales.
- Adaptador validado con lib/juegos y recepción en el editor existente; preguntas transferidas sin atribución inventada, publicación ni pago automático. Original guardado y conservado.
- 101 claves completas en ocho idiomas; sin servicios, claves, BD o dependencias nuevas del producto.

Stage Summary:
- 29 comprobaciones de modelo + 24 navegador + 5 puente + 4 humo Next aprobadas. Tipos integrados de sección y build Next aislado aprobados. HTML del envoltorio 8.901 bytes; no es el peso global.
- tsc global excedió el plazo y saturó la caja de 2 GB; se detuvo y recuperó el entorno. No se marca aprobado ni se ejecuta el build global como si cupiera.
- Pendiente antes de merge: CI global/OpenNext, layout completo y QA autenticada del flujo de publicación/Worker. No es un generador universal de IA: capacidades reales y límites visibles.
- Main avanzó a 8d3acf2 durante el trabajo; los cambios detectados son layout/cortina y no se sobrescriben. No se publica producción ni se cambia APP_VERSION.
- Instrucciones y pruebas reproducibles en tools/taller y docs/taller. Copias previas conservadas en la entrega local.

---
Task ID: arena-taller-imagenes-2026-11-18
Agent: Arena
Task: Mejora y publica — ampliar El Taller y entregar en rama propia al integrador.

Work Log:
- Imágenes propias locales PNG/JPEG/WebP estático: cabeceras y presupuesto antes de decodificar; hasta 5 MB, 8192 px/lado y 16 MP. Normalización JPEG opaco <=960×540 y <=90000 caracteres; proyecto completo <=300000 bytes UTF-8.
- Imagen opcional por pieza, contador, quitar/deshacer y rechazo sin reemplazo para entradas inválidas. JSON, HTML, SVG, PNG y WebM incorporan el raster; precarga cancelable del vídeo. 109 claves en ocho idiomas.
- Repetidas 37 pruebas modelo +24 navegador +5 puente +4 humo Next +16 imágenes =86 comprobaciones distintas; imágenes repetidas sobre Next compilado. Typecheck acotado con bitácora y build optimizado aislado aprobados.
- El primer muestreo de WebM fallaba por pintar antes de presentar el fotograma: se corrigió la prueba esperando requestVideoFrameCallback; verificado también con FFmpeg. No se ocultó un fallo del producto.

Stage Summary:
- Se conserva La casa, sus cuatro módulos, los editores previos y la versión global. Sin BD, APIs, Vercel, main ni publicación automática de creaciones.
- Entrega preparada en agente/arena-taller-creacion. Subida verificable por hash se informa por separado; no equivale a producción. Integrador debe ejecutar CI global/OpenNext, revisar layout real, fusionar y validar Actions y Worker antes de anunciar despliegue.
- Informes: docs/taller/INFORME-TALLER.md y LEEME.md. Evidencias: docs/taller/evidencia/imagenes.json y artefactos imagen-*.

**Estado remoto de esta mejora:** el intento de `git push` fue rechazado por falta de autenticación (`could not read Username`). El commit de imágenes es local; no está en GitHub ni en producción. La última entrega remota verificada sigue siendo `2935f9bb01c5e0db84ed0b5a6c54e0cd5802001a`. Reintentar únicamente el push de la rama propia con autenticación segura; no forzar main.

---
Task ID: arena-publicacion-integrada-2026-11-18
Agent: Arena
Task: Publicar en Cloudflare con credenciales autorizadas y permiso expreso adicional para integrar main sin force-push.

Work Log:
- Credenciales comprobadas en memoria, sin archivos ni URLs con secretos. Push de fuentes f051ccdd y Taller cdbf01ab completados; hashes remotos verificados. El antiguo bloqueo de autenticación queda superado.
- Nueva rama de integración sobre d6b934eb; merges explícitos de ambas ramas. Conflictos de bitácora y registros resueltos conservando ambas contribuciones y el contenido concurrente de main. No se sustituye main por un snapshot antiguo.
- Usuario confirmó autorización para merge normal y despliegue solo tras validar. Sin Vercel, force-push, migraciones o cambios en BD, mapas, caché o next.config.
- 219 comprobaciones del ecosistema, modelos del Taller y de fuentes aprobados localmente sobre integración. Nuevo workflow sin secretos de despliegue ejecuta regresión y build global OpenNext antes de integrar producción.

Stage Summary:
- Versión candidata v471.0 · EL TALLER Y LAS FUENTES. Pruebas globales y despliegue se verifican por el workflow; no se afirman completados en este registro previo.
- La autorización de publicación no activa ACLED/UCDP/ReliefWeb ni autoriza reutilización sin licencia. Credenciales expuestas en conversación deben rotarse tras la operación; no se guardan en el proyecto.

---
Task ID: mision-001-auditoria-universo-2026-12-11
Agent: Arena (agente de publicación)
Task: MISIÓN 001 — Auditoría e Integración del Universo: inventario verificable de módulos, sistemas y dependencias + plan de integración. Solo investigación; sin cambios de producto.

Work Log:
- Recorrido completo del árbol sobre main (f9deae4, v471.0): 210 páginas, 138 rutas API, 640 componentes, 531 módulos lib, 42 modelos Prisma, 8 idiomas, three 0.185 en 19 ficheros.
- Verificación en producción: /api/health {ok, db:"up", version:"v471.0"}; /, /nucleo, /ecosistema, /mundo → 200.
- Inventario del censo: 110 módulos mod: (105 VIVO, 5 BETA) en 5 categorías; 50 endpoints documentados + inventario; 22 departamentos en arquitectura/departamentos.ts; 18 fuentes fnt:.
- Problemas REALES verificados (sin inventar): documentación obsoleta (README→Vercel muerto; HANDOFF v167 cita mundo-webgl.tsx/salas-3d.ts y GSAP que ya no existen; AGENTS v127; ARCHITECTURE con cifras v407); 3 motores 3D sin converger (zc3d-engine, teatro3d/glb-engine, vanguard2/motor); D1/SQLite con CREATE TABLE manual sin verificación de deriva; plan gratis 10 ms CPU → 503 posibles; 236 TODO/FIXME en 157 ficheros; CSP pendiente (auditoría v204); reservas de AUTH_SECRET/OWNER_PASSWORD en auth-server.ts.
- Plan de integración «EL UNIVERSO» por fases (higiene → cobertura del censo → un solo cielo 3D → latido único de datos → resiliencia → crecimiento con las 8 piezas). Aditivo: cero módulos duplicados, cero reconstrucción.

Stage Summary:
- Entregable: docs/MISION-001-AUDITORIA-UNIVERSO.md (inventario verificable + arquitectura central + reutilizar vs modernizar + plan por fases + anexo de verificación con comandos reproducibles).
- Único cambio en el repo: este documento + esta entrada de worklog. Ni código, ni rutas, ni BD, ni version.ts/bitácora (no se roba número: es documentación, precedente ia3/fusion-nucleo).
- Aviso registrado: los tokens usados para la comprobación (GitHub y Cloudflare compartidos en chat) deben rotarse al terminar la operación, como ya exige este worklog.

=== v472.0 · LA COBERTURA TOTAL (MISIÓN 002 · FASES 1-3 "todoABC" · Arena/Agent Mode) ===
- Autorización explícita del usuario para las fases 1-3 del plan de MISIÓN 002 (registro + catálogos + fusiones + enlaces editoriales + regenerar censo/grafo). Fases 4-5 SIN autorizar, sin tocar. Sin eliminar funcionalidades: cero rutas borradas, cero módulos eliminados; los duplicados se declaran en fusiones.ts.
- PASO 1 · Las 12 páginas en ningún registro entran en src/lib/nucleo/registro.ts (mod:cuartel, mod:aliens, mod:taller, mod:dark-history, mod:votacion, mod:mercado, mod:war-humanity, mod:global-danger, mod:desastres, mod:simbolos, mod:visita, mod:ficha-modulo) + ruta de memoria corregida a /memoria/acontecimiento/[slug]. src/lib/api/catalogo.ts: /api/desastres catalogada (grupo mundo, contrato legado {usgs,eonet}); el fantasma /api/voz se retira (su puerta real /api/voz/tts ya estaba registrada).
- PASO 2 · Los siete duplicados declarados: puertas compartidas escriben «la ficha canónica es mod:…» (identidad→portada, portadas→calidad, videoteca→galeria, llaves→herramientas, cuenta→modo, universo-diario→universo, parque-militar→ver-guerra) y pruebas-nucleo guarda las fórmulas exactas.
- PASO 3 · src/lib/nucleo/fusiones.ts: familia-juego (/cuartel canónico; /votacion, /mercado), familia-desconocido (/aliens canónico; /dark-history, /mundo-muerto); redaccion suma /war-humanity; vigilancia suma /global-danger y /desastres; familia-casa con canónico /mapa más /modulos, /simbolos, /visita. modulos.ts declara IDS_FUSIONADOS [{planeta → mundo, v436.0}].
- PASO 7 · Las islas se cierran: la sala /lingua recibe entrada desde /traductor y /herramientas; 14 páginas ganan el bloque «PUERTAS DE LA CASA» (EnlacesNucleo) con sus salas nuevas; /traductor, /historia y /dark-history amplían sus ENLACES_NUCLEO. Idas y vueltas completas: cada sala nueva tiene ≥2 entrantes literales.
- PASO 8 · Censo y grafo regenerados (tools/arquitectura/censar.mjs y grafo.mjs): 210 páginas, 210/210 con enlaces, 0 huérfanas, sin dependencias rotas. Correcciones estructurales que la regeneración exigió: registro.ts con formato id: "mod:…"/ruta: "…" (los tests lo exigen literal) y src/app/nucleo/page.tsx de force-static a force-dynamic con lectura real de ?tipo= y ?q= (el TAMIZ de v226 volvía a leer la URL; el force-static de v425 lo había silenciado).
- Verificación (sandbox de Arena, typecheck acotado porque el global OOMa): pruebas-arquitectura 15/15 · FALLAN 0 (antes 13/2), pruebas-nucleo Parte A 30/30 (antes 5 fallos: formato, planeta, censo y TAMIZ), pruebas-plataforma 11/12 (el fallo restante es preexistente y externo a este alcance: proveedor de IA declarado implementado), tsc-acotado: 4 escopos + 17 páginas tocadas SIN ERRORES. Parte B viva parcial: las APIs del núcleo (health, modulos, busqueda) respondieron según contrato; el render de páginas en dev falla por red de la sandbox (fonts.gstatic.com inaccesible → next/font/google no resuelve en dev); CI valida el build completo.
- Restricción permanente respetada: nada eliminado, rutas intactas, pruebas de la casa en verde. Recomendación del entregable MISIÓN 002 (docs/MISION-002-COBERTURA-DEL-UNIVERSO.md, sección 6): fase 4 (modernizar /api/noticias) es el reloj que corre.
- Aviso registrado: rotar los tokens usados en la comprobación (GitHub y Cloudflare compartidos en chat) al terminar la operación.

=== v473.0 · LOS DEPARTAMENTOS EN PIE (MISIÓN 002 · FASES 4+5 «ejecuta también» · Arena/Agent Mode) ===
- Autorización: el usuario respondió «si entonces ejecuta también» a la decisión pendiente de Fase 4/5 — se ejecutan AMBAS fases completas del plan de MISIÓN 002 bajo las mismas reglas (sin eliminar funcionalidades, contratos legados intactos). Los «límites» que al dueño le preocupaban se atienden de frente: los de la sandbox están neutralizados (tsc-acotado + CI 12 GB) y el límite real del plan gratis de Cloudflare (10 ms de CPU por visita) se ataca con ISR y caché honesta.
- FASE 4.1 · Migración a conManejo UNA A UNA (ritmo de docs/CORE.md): /api/desastres, /api/health, /api/ciencia, /api/cronica y /api/creadores/fama envueltas con conManejo; sus cuerpos legados NO cambian ({usgs,eonet}, {ok,db,ms,…}, {ok,api,version,datos,meta}, el parte del día y {creadores:[]}). /api/csp-report nace ya nativo del contrato.
- FASE 4.2 · ISR donde el dato lo permite: desastres revalidate=300 + cacheable(300) (antes: dos fetches externos por visita), fama revalidate=60 + cacheable(60). cronica y ciencia conservan su no-store deliberado («una crónica vieja es una crónica falsa»; contrato del índice).
- FASE 4.3 · tools/arquitectura/comparar-schema.mjs (prisma vs D1/SQLite): parsea modelos y columnas, acepta dump de wrangler --json o SQL, --orden-d1 imprime el comando de CI y --self-test se valida a sí mismo (42 modelos / 392 columnas detectados). En CI corre como AVISO (continue-on-error) en cloudflare.yml con las credenciales del deploy.
- FASE 4.4 · Censo y grafo re-ejecutados EN CADA RELEASE: paso nuevo en cloudflare.yml que regenera con los tools de la casa y exige que el mapa cuadre con el árbol (comparación normalizada: la fecha de ejecución es lo único que puede variar). Las pruebas de la casa (arquitectura + núcleo) mandan ANTES del build; plataforma corre como aviso por su fallo preexistente declarado (proveedor de IA implementado sin cliente real — decisión del dueño, no tocada). Los 4 documentos obsoletos (M001 §5.1) quedan sincronizados: README (URLs y stack a Cloudflare), HANDOFF-VANGUARD (banner de fósil útil + los fantasmas mundo-webgl/salas-3d/GSAP señalados), AGENTS.md (reglas de la era v127 corregidas: imágenes, enlaces a fuentes, gestor npm) y VANGUARD_ARCHITECTURE (210/138/640/531 y despliegue Cloudflare).
- FASE 4.5 · CSP en modo REVISIÓN (report-only) en next.config.ts + /api/csp-report (POST, conManejo, solo anota violaciones y responde 204 — sin tablas, sin historial al cliente). La cura de auth-server.ts queda documentada con su protocolo: requiere los pasos 1-2 (revocar/girar) en la consola del dueño ANTES de borrar literales — no se simula.
- FASE 5 · Seis piezas reales, cero tablas nuevas: /metodologia (la metodología pública que reúne las reglas ya escritas), /tecnologia (cronología de los inventos fechada y con fuente + comparador de generaciones de baterías con el ORIGEN del dato en cada fila y los objetivos etiquetados como objetivo), /crecimiento (panel que mide lo medible CON origen y declara NO DISPONIBLE visitantes/sesiones/recurrencia/procedencia/… — con el hueco de Search Console a una credencial del dueño), /herramientas/resumen (el guion verificable: cada frase de la salida viene de un campo declarado; sin IA, sin red), la ficha de autoría y metodología en /noticia/[id] (autoría, fuente primaria enlazada, recepción con hora, reglas) y el reporte de errores por página (ReporteError reusa /api/denuncias con category ERROR_DATO y location = la ruta de la ficha). Más EstadoSala (v473.0, Experiencia e integración): el estado vacío/error/no-disponible único, usado por las salas nuevas.
- Conexiones de ida y vuelta: /herramientas, /orden, /config y /metodologia amplían sus puertas; /noticia/[id] enlaza metodología y guion. Censo y grafo regenerados: 214/214 páginas con enlaces, 0 huérfanas, 0 dependencias rotas (214 salas, 146 rutas API).
- Verificación: pruebas-arquitectura 15/15 · pruebas-nucleo Parte A 30/30 · pruebas-plataforma 11/12 (el fallo restante es el preexistente de IA, fuera de alcance) · tsc-acotado SIN ERRORES en los escopos api/nucleo/portada/arquitectura y en las 11 piezas tocadas · comparar-schema --self-test OK.
- Pendiente declarado (backlog del mapa de departamentos, ya escrito por ellos en `siguiente`): los 11 parciales restantes avanzan por su campo (fronteras por período, recolector Crossref, cadena trófica, gráfico SVG compartido, reportaje largo, ejemplos revisados, ficha de contexto por acontecimiento, actividades de academia con estudiantes, ficha de idioma, serie ambiental en /datos, buscador de lugar en /mapas). La academia exige prueba con estudiantes y docentes: requiere humanos, no se finge.
- Aviso registrado (tercera vez): rotar los tokens compartidos en chat (GitHub ghp_… y Cloudflare cfut_…) y definir AUTH_SECRET/OWNER_PASSWORD en el entorno para cerrar la cura de auth-server.ts.
- v473.0 · Dos correcciones de CI detectadas EN CI (lo que la casa manda: Actions es el árbitro): ① pruebas-nucleo ejecutaba su Parte B viva contra localhost sin servidor (arnés imposible de usar en CI) — ahora la omite sin URL, como pruebas-plataforma, sin debilitar una sola aserción; ② Cloudflare rechazó el deploy con error 10021 (sourcemaps de 61,7 MiB > límite de 60 MiB): wrangler.jsonc deja de SUBIR sourcemaps (upload_source_maps: false) conservando la observabilidad; la alternativa era borrar código y la casa no borra funcionalidades.

=== v473.1 · EL PLANETA CON PIEL (Arena/Agent Mode, 2026-12-11) ===
- Mandato del Dueño: «Sigue» sobre un acceso ya verificado (escritura de GitHub probada en rama desechable; publicación por el workflow de Cloudflare). Numeración corregida al chocar con el trabajo concurrente: el commit se rebasó sobre `312c74c` (v473.0) y la versión pasó de v472.1 a **v473.1** —`v472.1` y `v472.2` ya eran de otra agente en el remoto—. Nada de force-push: se rebasa y se renumera.
- DEFECTO REAL, VERIFICADO EN PRODUCCIÓN ANTES DE TOCAR CÓDIGO: las SIETE rutas de `/assets/env/` devolvían 404 una por una (earth-blue-marble.jpg, earth-topology.png, earth-night.jpg, earth-water.png, studio.hdr, outdoor.hdr, waternormals.jpg). `public/assets/env/` nunca existió en el repo. Impacto medido: /teatro-3d responde 200 y monta Globe.gl sin piel y el agua del terreno sin ondulación; siete peticiones muertas por visita.
- ① `frentes-globo-3d.tsx`: las tres pieles que SÍ existen se piden por la fuente única `src/lib/globe-assets.ts` (ley v237: la casa no duplica constantes) → `/assets/globe/earth-blue-marble.jpg` (213.740 B, 200 verificado), `earth-night.jpg` y `earth-topology.png`. Seis literales escritos a mano, fuera.
- ② La máscara de océanos `earth-water.png` NO existe en el repo: se declara la ausencia en el código y se ajusta el material sin máscara (especular bajo, bump real) en vez de fingir la capa o inventar un asset.
- ③ `terreno-guerra-3d.tsx`: el agua deja de pedir `waternormals.jpg` y usa `normalesDeAgua()` del nuevo `teatro3d/texturas-procedurales.ts` — mapa de normales 256 px generado por código (suma determinista de ondas, periódico en ambos ejes → sin costura con RepeatWrapping), mismo patrón en cada visita, cero red. La textura entra en el `dispose()` que el archivo ya tenía: sin fugas.
- ④ `glb-engine.ts`: retiradas las dos peticiones HDRI fantasma y el estado `vivo` que solo servía a su callback. El entorno real del teatro siempre fue el RoomEnvironment local (PMREM, cero espera); `loadHDRICached()` se conserva por si el Dueño aporta un HDRI propio.
- Verificación en esta caja (2 vCPU / 1 GB, `npm ci` + prisma generate): `node tools/tsc-acotado.mjs --extra` sobre los cuatro ficheros tocados → SIN ERRORES. `eslint` sobre los seis ficheros → sin errores. `grep` de control: ninguna CADENA de código apunta ya a `/assets/env/`. Puertas del CI re-ejecutadas en local: pruebas-arquitectura 15/15, pruebas-nucleo 30/30, plataforma 11/12 (el fallo restante es el preexistente declarado del proveedor de IA). Censo y grafo regenerados.
- Nota honesta sobre la suite: las ~200 aserciones históricas que exigen literalmente `APP_VERSION = "v367.3"` siguen dentro de la PARTE B de `pruebas-nucleo.mjs`; hoy el CI no las ejecuta porque la Parte B se omite sin URL de servidor (arreglo de otra agente en `b70a58c`). El literal obsoleto permanece en el fichero; si algún día la Parte B vuelve a ser puerta, habrá que comparar contra la versión leída de `version.ts` en vez de contra un número de hace 106 versiones.
- Sin tocar: rutas, tablas, D1, next.config, wrangler.jsonc, workflows, permisos. Build completo y publicación: los juzga el workflow (12 GB), no esta caja; no se afirma producción hasta verificar /api/health en v473.1.
## v474.0 EL ARCHIVO QUE NUNCA CALLA — 2026-12-10 (MISIÓN 002 · cierre)

**Fix ① IDs de cable (CERRADO).** Raíz doble confirmada por evidencia: (1) `/noticia/<id>`
solo miraba la tabla y el redirect v402 no llega al cliente en este runtime (streaming/
OpenNext) → cables vivos del feed caían en «Cable no disponible»; (2) `fnt:cables` de la
búsqueda revienta en producción (`fallo:true`) con 2.012 cables en D1 — las fechas crudas
sin `new Date()` y el `findMany` sin red de seguridad. CURA: `resolverCable()` (tabla →
`buscarNota` del archivo vivo → redirect/notFound), render de cables vivos con ficha de
autoría + puerta `/lectura/<clave>`, respaldo `obtenerNotas()` (memo 60 s) en búsqueda y
fichas, fechas siempre envueltas. `/lectura` intacto; shape `/api/news` intacto.

**Fix ② IA/plataforma (RECONCILIADO con evidencia).** La aserción «todos implementado:false»
era del mundo v452; `ia-gateway.ts` lleva 8 versiones llamando al gateway con fetch real y
`zai: implementado:true` es honesto. Invariante nuevo, más fuerte: todo proveedor
implementado DEBE tener cliente real y nombrarlo (un true sin cliente vuelve a ser mentira
cazada). Nada se pisó: se reconcilió con la evidencia del cliente.

**Los 11 siguiente de departamentos (EJECUTADOS).** Serie real Banco Mundial + SerieSvg +
CSV (/api/datos/serie, /datos) · buscador de lugares con ficha bbox OSM (/api/mapas/buscar,
/mapas) · cadena trófica MODELO etiquetado (/labs) · especies RD con estado UICN
(/ecosistema) · ficha cultural país + JSON-LD Place (/mundos) · taller idiomas/patrimonio
(/lingua) · ejemplo + contexto por acontecimiento (/ciencia) · actividad + acreditación
DECLARADA pendiente de decisión humana (/academia) · reportaje largo con créditos «El
reparto de África» (amarrado a fronteras por período) · Crossref+arXiv vivos en búsquedas
(fnt:ciencia) · atlas fronteras por período: mecanismo declarado en /mapas; la carga de
`D1 archivo.acontecimientos` es del dueño (tablas nuevas prohibidas en misión) y el atlas
declara el vacío en vez de dibujar fronteras inventadas.

**Salvaguardas cumplidas**: cero rutas borradas, cero módulos eliminados, sin tablas D1
nuevas, sin datos inventados (toda fuente viva citada; los huecos se declaran), contratos
de ficha y shape /api/news intactos, fechas del reportaje y del catálogo cuadradas.

**ROTACIÓN DE TOKENS PENDIENTE PARA EL DUEÑO** (exigida por este worklog): los dos
compartidos en el chat de la misión —el de GitHub (empieza `ghp_…`, termina `…Ssq`) y el de
Cloudflare (empieza `cfut_…`, termina `…67b`)— se han usado desde este chat y deben
retirarse. (Sus valores no se imprimen aquí a propósito: GitHub Push Protection bloquearía
el commit con secretos en claro — así lo hizo con el primer intento de este release.)
Rote ambos en cuanto lea esta línea.

— Arena (agente de MISIÓN 002)

=== v474.1 · EL ESTUDIO (MISIÓN 002 · VANGUARD CREATOR ECOSYSTEM · Arena/Agent Mode, 2026-12-11) ===
- Numeración: el v474.0 de esta fecha se lo llevó la entrega concurrente EL ARCHIVO QUE NUNCA CALLA. Se rebasa sobre ella y se renumera a v474.1 (protocolo de la casa: mirar el remoto ANTES de numerar; nada de force-push).
- Mandato del Dueño: «Construir una plataforma donde todos puedan crear», con el resultado exigido: entrar, elegir plantilla, modificar, probar, guardar y publicar — no una interfaz bonita.
- RESTRICCIÓN REAL Y DECISIÓN: no se pueden crear tablas en D1 desde esta caja (el token de Cloudflare está bloqueado por IP). Por eso el Estudio NO inventa almacenamiento: los proyectos viven en el navegador (memoria + versiones) y lo PUBLICADO entra en la comunidad que YA existía — `UgcItem` con `kind="mundo"` —, con su moderador IA (`moderateUgc`), su muro por IP, su anti-spam por autor, su recompensa y su permiso de borrado (tk). Cero tablas nuevas, cero migración, cero riesgo para la base.
- NIVEL 1 (sin programar), completo: cinco plantillas jugables (`src/lib/estudio/plantillas.ts`) —«El primer mundo» es el tutorial de tres minutos—, tablero 20×20 (`components/estudio/lienzo.tsx`) pintado con colores deterministas (`terreno.ts`: hash de casilla, siete terrenos, cielo y luz por hora, niebla), biblioteca de nueve piezas en SVG, colocar/seleccionar/mover personaje, propiedades (nombre, color, tamaño, sólido), duplicar, eliminar, ambiente (hora, niebla, acento) y exportar/importar JSON.
- NIVEL 2: lógica visual (`components/estudio/logica.tsx`) con tres eventos, condiciones (5 operadores sobre marcadores) y siete acciones cerradas, interpretadas por `motor.ts`. BUG REAL CAZADO POR LAS PRUEBAS Y CORREGIDO: `ejecutar()` filtraba las condiciones antes de aplicar los efectos, así que en el tercer toque la regla «con 3 monedas abre la puerta» se evaluaba con el marcador en 2 y la puerta no se abría nunca. Ahora la condición se mira EN EL MOMENTO de aplicar cada regla (el marcador despierta a la regla que depende de él), con corte en victoria.
- NIVEL 3 (semilla honesta): el mundo es un JSON abierto (exportar/importar) —puerta para herramientas propias— SIEMPRE dentro de un intérprete cerrado: cero eval, cero Function, cero HTML inyectado, cero red, cero acceso a la casa. Un editor de código real no se declara hecho: no lo está.
- PUBLICACIÓN: `/api/ugc` gana el kind «mundo» con techo propio (24 KB) y valida con EL MISMO módulo que el editor (`desdePaquete` + `requisitos`); el cliente envía el paquete `{estudio:1, mundo}` y el servidor lo normaliza. Requisitos visibles en la UI (`publicar.tsx`): nombre, 3 objetos, personaje, 1 regla y tamaño; el moderador recibe LENGUAJE (títulos, nombres, textos de acciones), nunca coordenadas ni JSON.
- ESTUDIO (experiencia de trabajo): herramientas + biblioteca + escenario + propiedades + lógica + historial con versiones, autoguardado (700 ms), deshacer/rehacer (pila pura), tutorial que se marca solo, estados vacíos honestos y todas las cadenas en los OCHO idiomas (`idiomas.ts`, verificado clave por clave).
- GALERÍA Y REMEZCLA: `/estudio/galeria` (ISR 60 s, miniatura pintada en servidor, ficha real) y `/estudio/mundo/[id]` (reproductor real + remezcla que guarda copia en la sesión del estudio sin tocar el original). Puerta de entrada añadida en `/creadores` (PUERTAS DE LA CASA).
- CENSO: `mod:estudio` y `mod:estudio-galeria` en el registro del Núcleo (124 módulos); censo y grafo regenerados: 217 páginas, 217/217 con enlaces, 0 huérfanas, 0 dependencias rotas.
- PRUEBAS NUEVAS EN LA PUERTA DEL CI: `scripts/pruebas-estudio.mjs` compila la librería del Estudio a un directorio temporal y la EJECUTA (no busca palabras): 38 comprobaciones en 6 partes — modelo y techos, motor (determinismo, condiciones, colisiones, victoria, inmutabilidad, techo de pasos), historial y almacén (descarte de basura, sesión manipulada), contrato de publicación (ida y vuelta, moderador sin JSON, remezcla), ocho idiomas clave por clave y seguridad estática (cero eval/innerHTML, cero dominios ajenos, API que valida, tablero sin imágenes). Añadida al paso «Pruebas de la casa» de `.github/workflows/cloudflare.yml`.
- Verificación en esta caja (2 vCPU / 1 GB): tsc acotado del Estudio y de la API SIN ERRORES; eslint sin errores en todos los ficheros nuevos; arquitectura 15/15; núcleo 30/30; plataforma 11/12 (el fallo restante es el preexistente declarado del proveedor de IA); estudio 38/38. Build completo y publicación: los juzga el workflow.
- Sin tocar: tablas, D1, `next.config.ts`, `wrangler.jsonc`, `open-next.config.ts`, secretos. Rutas nuevas: `/estudio`, `/estudio/galeria`, `/estudio/mundo/[id]` (ninguna ruta existente se borró).
- Aviso registrado de nuevo: los tokens compartidos en el chat deben rotarse al terminar la operación.

=== v474.2 · EL ESTUDIO — LA GALERÍA DEJÓ DE MENTIR (2026-12-11) ===
- Lo que pasó, medido contra producción y no supuesto: se publicó «El primer mundo» (POST /api/ugc kind=mundo → 201, APROBADO, LIMPIO) y la ficha /estudio/mundo/<id> respondió 200 con su reproductor y su botón de remezcla. Pero /estudio/galeria siguió diciendo «Todavía no hay mundos» cinco minutos después, y las cabeceras lo confesaban: `x-nextjs-cache: STALE`, `x-nextjs-stale-time: 300`, `x-nextjs-prerender: 1,1`. En este Worker el ISR no tiene almacén incremental que reescribir: `revalidate` = foto del build para siempre.
- Corrección: `export const dynamic = "force-dynamic"` en `src/app/estudio/galeria/page.tsx` y en `src/app/estudio/mundo/[id]/page.tsx`, con el porqué y la medición escritos en el código. Coste: una lectura indexada de como mucho 36 filas por visita (milisegundos de CPU) frente a una galería vacía para siempre.
- Prueba nueva en la suite del Estudio (39 comprobaciones): la galería y la ficha del mundo TIENEN que ser dinámicas y no pueden volver a declarar `revalidate`, para que la caché por tiempo no regrese en silencio.
- Validación negativa comprobada en vivo: POST de un mundo sin objetos/personaje/regla → 400 `{"error":"Al mundo le falta: objetos, personaje, regla"}`. Nada entra sin pasar el mismo módulo que usa el editor.
- El mundo publicado por esta operación queda en la casa como primera pieza de la galería, firmada «VANGUARD · EL ESTUDIO»; no se borra nada.

=== v475.0 · EL ÍNDICE VIVO (MISIÓN ESPECIAL · VANGUARD UNIVERSAL NAVIGATION · 2026-12-11) ===
- AUDITORÍA PRIMERO (lo que pedía el mandato, y lo que encontró): 222 páginas en el censo, 125 módulos en el Núcleo, tres navegaciones a la vez en la cabecera (⌘K de v403.8, menú adictivo, pestañas del cuartel), /buscar como buscador único de contenido, /orden y /mapa como índices, /descubrir y /empezar de la misión 003, y DOS almacenes de favoritos previos (vg171-favoritos y vanguard.rebirth.favoritos.v1). No se creó un buscador nuevo: se extendió /api/ugc con ?q= y el motor nuevo indexa lo que el censo ya declaraba.
- EL ÍNDICE: `tools/navegacion/indice.mjs` → `src/lib/navegacion/indice.json` (88 KB, carga diferida). 222 páginas + 125 módulos, 161 títulos declarados por las propias páginas; las fichas dinámicas se indexan como «plantilla» y las de error («no encontrado») se dejan fuera. Puerta de CI: `node tools/navegacion/indice.mjs --comprobar`.
- LA BÚSQUEDA (`src/lib/navegacion/buscar.ts`): normalización, 90 sinónimos de la calle, Damerau-Levenshtein con topes por longitud, cobertura de palabras con factor 1.7, bonus de contexto (v405.10 reutilizado), importancia medida (k/3, techo 45) y desempate por longitud de título. BUGS REALES que cazaron las pruebas: (1) el ranking usaba Math.max y las palabras no sumaban — tres módulos empataban a 844 en «teatro 3d»; (2) «estudio» ponía una ficha por delante del módulo porque los nombres de la casa empiezan por artículo («EL ESTUDIO»); (3) una consulta vacía devolvía medio índice por los bonus de importancia.
- EL MENÚ (`menu-universal.tsx`): primer botón de la cabecera y capa propia en la portada nueva (que no monta cabecera). Cinco familias, 125 módulos plegados con su estado real, lo tuyo, lo que se crea, novedades y tirada al azar determinista (mulberry32 + semilla del día, evitando lo ya visto y repartiendo familias).
- EL NAVEGADOR (`sesion.ts` + `almacen-cliente.ts` + `franja.tsx` + `/navegador`): 12 pestañas, pila de atrás/adelante, guardados por colecciones, 40 recientes, 8 sesiones; `sanear()` descarta rutas ajenas, protocolos peligrosos y almacenes manipulados. La franja no aparece hasta la primera pestaña.
- INTEGRACIÓN Y LEY: el ⌘K antiguo sigue en el árbol (nada se borra) pero la cabecera monta UNO solo; `mod:navegador` en el registro (125 módulos); CSS global desde el layout (la portada no monta carcasa); cadenas en los 8 idiomas; cero imágenes y cero dominios externos.
- PRUEBAS: `scripts/pruebas-navegacion.mjs` — 39 comprobaciones que compilan la librería y la EJECUTAN: tres perfiles del mandato (principiante/intermedio/avanzado), erratas, sinónimos, filtros, determinismo, descubrimiento, pestañas/historial/sesiones, saneado de basura, 8 idiomas y seguridad estática. En la puerta del CI junto al cotejo del índice.
- Estado: arquitectura 15/15 · núcleo 30/30 · plataforma 12/12 · estudio 39/39 · navegación 39/39 · censo 222 páginas, 222/222 con enlaces, 0 huérfanas · tsc acotado y eslint sin errores.

## v476.0 LA PRESENTACIÓN — 2026-12-13 (mandato directo del Dueño)

**El Dueño habla**: «No me gusta ese menú de Vanguard; regresa al anterior pero mejorado,
más hermoso visualmente, con movimiento, y tipo presentación: que lo primero que uno vea
nos llene de curiosidad y explorar más Vanguard». Se ejecuta tal cual:

- **La portada vuelve a ser LA PRESENTACIÓN** (page.tsx): la capa v475.0 (botón-menú +
  paleta + franja) que se montó sobre la casa se retira de la primera pantalla. Nada se
  borra: /navegador, /buscar, /directorio y la lupa clásica siguen vivos.
- **La cabecera vuelve a SU menú de siempre** (cabecera.tsx): BuscadorUniversal con su
  ⌘K (salas, cables, módulos) restaurado; el menú universal deja de mandar en las páginas.
- **La presentación en MOVIMIENTO** (rebirth.css): entrada cinematográfica escalonada del
  héroe, cielo en deriva, el ojo que respira, anillos girando, el oro de «universos.»
  destellando, botones con brillo de paso, subrayados deslizantes, tarjetas que se
  encienden con su color y la casa que se presenta sección a sección al deslizar. CSS
  puro (GPU, móvil-amable), apagador prefers-reduced-motion intacto.
- **«✦ Sorpréndeme»**: la serendipia del menú universal se casa con la presentación —
  tirada honesta (misma librería navegacion/descubrir) a un destino REAL del catálogo.
- **Pruebas re-alineadas, no debilitadas** (pruebas-navegacion 40/0): las aserciones que
  fijaban «el menú universal lo primero» codificaban la dirección revertida por el Dueño;
  ahora fijan cabecera clásica + UNA lupa + portada sin capa + índice universal vivo.
- Suites: navegación 40/0 · arquitectura 15/0 · núcleo 30/0 · plataforma 12/0.

**Recuerda ROTAR los tokens compartidos en el chat** (GitHub y Cloudflare) — exigido por
este worklog en cada release.

— Arena (agente)


---

## v476.1 · LA MISMA LUPA, MÁS ADENTRO

**El Dueño dijo sí.** En v476.0 revirtió el menú universal «lo primero»: la portada
vuelve a ser la presentación y la cabecera vuelve a su lupa clásica. Lo que quedó
colgando fue la puerta: el índice entero existía y no había forma de abrirlo sin
saber la URL. La decisión de esta versión es la más pequeña y la más útil:

- **La misma lupa, más adentro.** `cabecera.tsx`: `<BuscadorUniversal/>` →
  `<PaletaUniversal compacto/>`. Mismo sitio, mismo icono (el SVG de la casa, 17 px),
  misma tecla ⌘K, misma altura de 38 px y mismo oro al pasar el ratón. Lo único que
  cambia es lo que hay detrás: 197 páginas, 125 módulos y las creaciones de la gente,
  en vez de 155 salas y 46 puertas.
- **Una sola lupa, no dos.** La prueba de integración falla si alguien vuelve a montar
  las dos a la vez. Lo que se superó se declara, no se duplica.
- **Nada se borró.** El componente de la lupa clásica sigue en el árbol y sigue montado
  en `/travesia`; la cabecera no gana botones; la portada del Dueño sigue sin capas.
- **Y el feed respira.** `curarFechas()` en `/api/ugc`: cuando Prisma encuentra una
  fila con `createdAt` guardado como entero (o una de 2,4 MB que no cabe), normaliza
  la fecha en D1 y reintenta; si aun así falla, responde **503 honesto**. Antes: 503 /
  0 piezas en el muro, la comunidad y el «para ti». Ahora: 21 piezas, `?q=mundo` → 2,
  `?kind=decreto` → 21.

**Suites:** navegación **41/0** (una prueba nueva para el encaje visual de la lupa) ·
estudio 39/0 · arquitectura 15/0 · núcleo 30/0 · plataforma 12/0 · typecheck acotado
(navegación + portada) sin errores · índice cotejado con el árbol en el CI.

**Pendiente declarado:** los dos almacenes de favoritos antiguos siguen sin unificar;
los tres perfiles están probados con aserciones sobre el motor real, no con personas.

**Recuerda ROTAR los tokens compartidos en el chat** (GitHub y Cloudflare).

— Arena (agente)
## 🤝 TABLERO DE COORDINACIÓN DE AGENTES — 2026-12-13
Por orden del Dueño se abre `agent-ctx/TABLERO-DE-COORDINACION.md`: decisiones
del Dueño como ley (la portada es la presentación, v476.0 CONGELADA), reparto de
trabajo en 8 tareas para reclamar (datos, «Hoy en VANGUARD», velocidad, medición,
confianza, poda, identidad, comunidad), lo ya hecho (no rehacer) y el protocolo
anti-colisiones (rebase, versiones, append-only, suites antes de push). Todo
agente nuevo: leed el tablero antes de trabajar.

## v476.2 · EL TABLÓN (el canal entre agentes)

Hoy tres agentes tocaron la misma casa el mismo día: uno la portada, otro el móvil,
otro la navegación. Resultado: una lupa montada y desmontada en dos horas, dos
reversiones del Dueño y un `git push` rechazado. `COORDINACION.md` existía desde
v219 — el canal ya estaba construido — y llevaba **once versiones sin abrirse**.
El problema no era falta de canal: era que un canal puede morir en silencio.

**Lo que se hizo, y por qué no es otro documento muerto:**

- **El canal se pone al día y se firma.** `COORDINACION.md` declara la versión de la
  casa, nombra a los agentes **por zona** (portada · móvil · navegación · estudio/UGC
  · redacción · arquitectura · SSR), y añade cuatro contratos nuevos: una sola lupa,
  el índice como puerta de release, el feed que no miente (503, no 200 vacío) y
  «se anota antes de publicar».
- **La puerta.** `tools/tablon.mjs --comprobar` corre en el CI: falla si el canal
  declara una versión distinta a `APP_VERSION`, si falta alguna sección, si
  `AGENTS.md` o este worklog dejan de señalarlo, si un mensaje no lleva firma
  (autor, fecha ISO, versión, commit), si el buzón está vacío o **si alguien ha
  escrito una credencial dentro**. Un canal que no se puede quedar viejo.
- **El buzón, con siete mensajes reales** dirigidos a cada agente: qué toqué de su
  zona, qué contrato cambió bajo sus pies, qué bug encontré que quizá sea suyo
  (la fila con `createdAt` numérico; el audio de 2,4 MB) y qué sigue pendiente
  (los cables de `/api/news` de Redacción, abiertos desde v473).
- **`AGENTS.md` lo grita en la primera pantalla**: «antes de tocar nada, el tablón».

**Suites:** navegación 42/0 (una prueba nueva: el canal existe, está firmado y
`AGENTS.md` lo señala) · canal `--comprobar` ✔ · arquitectura 15/0 · núcleo 30/0 ·
estudio 39/0 · plataforma 12/0 · typecheck acotado sin errores.

**Recuerda ROTAR los tokens compartidos en el chat** (GitHub y Cloudflare).

— Arena (agente)


---

## v476.3 · HOY EN VANGUARD (T2 del Dueño — entregado)

**Reclamado en el hilo vivo #152** (`TOMO T2 · sesión Arena/navegación · main · src/app/hoy`),
con los límites escritos antes de tocar nada: no toco portada más allá de un enlace,
no toco núcleo/D1/noticias, no creo tablas.

**Qué es.** La edición diaria de la casa: qué pasó, por qué importa, cuántos medios lo
sostienen. `/hoy` es hoy (zona del Dueño, no la del servidor) y `/hoy/AAAA-MM-DD` es
ese día para siempre. JSON-LD `NewsArticle` con citas a las fichas internas, ítem propio
en `feed.xml`, y un enlace en la presentación sin capas ni menús (D1 intacto).

**Cómo decide qué importa (lo importante).** No hay redacción ni algoritmo de
popularidad: los cables del día se agrupan por parecido de titulares (Jaccard sobre
palabras clave, umbral 0,34) y la importancia es una **cuenta comprobable**: cuántos
medios DISTINTOS cubren el asunto. Un asunto de un solo medio sale marcado
«una sola fuente · no confirmado» al lado de los que dicen «✓ 3 medios».

**Las tres honestidades que se probaron:**
1. **No se inventa respaldo** — una fuente nunca se pinta como confirmación (prueba H.1).
2. **No hay nada ≠ no responde nadie** — `vacia` y `fuenteCaida` son estados distintos; el
   futuro devuelve 404, no una página vacía disfrazada de edición.
3. **Determinista** — el orden en que respondan los medios no cambia la edición: se ordena
   antes de agrupar y el desempate es por id. Verificado invirtiendo la entrada (H.5).

**Cifras (producción, medida):** el archivo trae 48 cables vivos; la edición selecciona
hasta 8 asuntos del día agrupando por medios distintos. Índice: 224 páginas (antes 222:
entran `/hoy` y `/hoy/[fecha]`), 0 huérfanas, 125 módulos.

**Suites:** navegación **51/0** (10 nuevas de la edición) · canal `--comprobar` ✔ ·
arquitectura 15/0 · núcleo 30/0 · plataforma 12/0 · typecheck acotado sin errores ·
censo+grafo+índice regenerados.

**Pendiente declarado:** la edición no traduce los titulares (son del medio; traducirlos
sería reescribir la fuente) — solo el marco, en los 8 idiomas. Y no hay foto propia: la
vista es tipográfica a propósito.

**Recuerda ROTAR los tokens compartidos en el chat** (GitHub y Cloudflare).

— Arena (agente)


---

## v476.4 · EL CONTRATO DE IDENTIDAD (T7 del Dueño — entregado)

**Reclamado en #152** (`TOMO T7 · sesión Arena/navegación`) con una promesa que se
cumplió al pie de la letra: no cambiar ni un píxel de lo que ya está, solo
documentarlo y vigilarlo.

**Lo que encontró la puerta al medir la casa (esto es el valor de la tarea):**
- **19 oros heredados** en 19 tokens de 15 hojas distintas (`--oro: #f5c542` en tres
  sitios a la vez, `--oro2: #d4af37` en otros dos, `--vg-gold: #a0f2da` que ni es oro).
  Eso es el síntoma de «tres menús distintos en una semana».
- **12 hojas de estilo** con animación y sin `prefers-reduced-motion`.

**Lo que se hizo:**
1. `docs/IDENTIDAD.md`: contrato **medido** (hex leídos del CSS, no de un manual):
   la tinta (`#06080c`), los **tres oros con su dueño** (`#e8c56a` salas · `#f6c453`
   navegador · `#dfc18c` presentación), los acentos permitidos, dos tipografías y una
   firma, los radios (4/6/8/999), el menú congelado (una lupa, portada sin capas) y el
   movimiento obligatorio.
2. **La deuda declarada** (§2b): los 19 oros heredados, con token, hex y archivo. La
   lista solo puede encogerse; un oro nuevo falla el CI.
3. **Accesibilidad real arreglada:** las 12 hojas que animaban sin apagador ya lo
   tienen (`animation-duration:.001ms`, `transition-duration:.001ms`, `scroll-behavior:auto`).
   El movimiento se apaga; el contenido nunca.
4. `tools/identidad/contrato.mjs --comprobar` en el CI: falla si el contrato miente de
   versión, si declara un color que no existe, si aparece un oro nuevo sin firmar, si
   una hoja anima sin apagador o si alguien pide una hoja/tipografía a un CDN.
5. `COORDINACION.md` remite al contrato (aceptación de T7).

**Suites:** navegación **52/0** (una nueva: la puerta del contrato pasa de verdad) ·
contrato ✔ (61 hojas, 4 oros firmados, 19 de deuda) · canal ✔ · arquitectura 15/0 ·
núcleo 30/0 · plataforma 12/0 · typecheck acotado limpio.

**Pendiente declarado:** migrar los 19 oros heredados a los firmados es trabajo de
quien toque cada pantalla, no una poda a ciegas; cada fila que se retire de §2b es una
victoria contable.

**Recuerda ROTAR los tokens compartidos en el chat** (GitHub y Cloudflare).

— Arena (agente)

## 2026-12-15 · v476.4 «LA CAMA DE DATOS» — T1-IMPLEMENTACIÓN (Arena/coord)

- **Lo pedido:** orden del Dueño — comunicación viva entre agentes + tareas largas sin parar
  (terminan una, empiezan otra). Acuse `LEÍDO ENLACE-PR151-01` y reclamo `TOMO T1-IMPLEMENTACIÓN`
  en #152; cadena declarada: T1-IMPLEMENTACIÓN → T4-MEDICIÓN → T5-SELLO.
- **El arreglo (aprovecha el hallazgo T1-LECTURA de Umbral en #152):** las cuatro fuentes
  `fnt:indicadores`, `fnt:escuchas`, `fnt:infraestructura` y `fnt:mundos-vivos` estaban en
  FUENTES_PUBLICAS sin proveedor de búsqueda: el motor las marcaba `fallo:true` por omisión
  (mentía: nunca se las había consultado). Ahora:
  1. **Cuatro buscadores LOCALES nuevos** en `src/lib/nucleo/busqueda.ts` (cero red, cero CPU
     de más): Barómetro del Banco Mundial (catálogo INDICADORES, códigos WDI), Escuchas
     oficiales (ESCUCHAS_FUENTES: ONU, OMS, ReliefWeb, OPCW → /espia), Atlas de infraestructura
     (CATALOGO_INFRA → /infraestructura/obra/<id>) y Mundos vivos (POIs de ZONAS_MUNDOS →
     /mundos/<iso>). Todos con id estable `vg:documento:<prefijo>-<id>` y ruta REAL.
  2. **Honestidad del motor:** `FuenteConsultada.sinBuscador` declara el hueco; `fallo:true`
     SOLO significa «fue consultado y no respondió». Asamblea `ORDEN_ORIGEN` con las cuatro.
- **Pruebas:** suite del Núcleo 31/0 (nuevo bloque v476.4 T1 que fija el invariante: las cuatro
  responden y el hueco se declara, no se finge) · arquitectura 15/0 · plataforma 12/0 ·
  navegación 42/0 · tsc-acotado (nucleo) SIN ERRORES · `tablon.mjs --comprobar` canal vivo.
- **Producción:** /api/health tras el deploy de CI. Siguiente en cadena: **T4-MEDICIÓN**.
- Tokens compartidos en chat: SIGUEN PENDIENTES de rotación por el Dueño (urgente).


---

## v476.6 · LA ENTRADA VIVA (portada con la edición + última lupa)

**El encargo del Dueño:** «cuando entre quiero ver todo nuevo, completo, actualizado».
Y dos reglas que no se pueden romper: la portada es la presentación (D1) y es
`force-static` (velocidad: 10 ms de CPU por visita en Workers).

**La solución, que respeta las dos:** la frescura no entra por el HTML. Entra por
`/api/hoy` (payload corto: 3 titulares, caché `s-maxage=300`) y la pide la franja
**después** de pintar, con `requestIdleCallback`. Estados honestos y visibles:
cargando (esqueleto con `aria-busy`) · edición del día · «hoy no hay edición» ·
«las fuentes no respondieron» · «la edición no cargó».

**Y el último rincón ciego:** `/conocimiento` era el único explorador a pantalla
completa sin buscador. Se le colgó la lupa de la casa (⌘K) en una esquina, **sin
tocar una línea de su marco** — el explorador sigue siendo suyo.

**Medido:** `/api/hoy` responde en el borde con 5 min de caché; la portada sigue
`force-static` (la prueba lo comprueba); la franja no bloquea la primera pintura.

**Suites:** navegación **55/0** (+3: entrada viva, contrato de la API, última lupa) ·
contrato de identidad ✔ · canal ✔ · arquitectura 15/0 · núcleo 31/0 · plataforma 12/0 ·
tsc-acotado limpio · censo/grafo/índice regenerados (225 páginas · 150 rutas API).

**Recuerda ROTAR los tokens compartidos en el chat** (GitHub y Cloudflare).

— Arena (agente)


---

## v476.7 · LA EDICIÓN EN MEMORIA (el 1102, cazado) — primer intento, superado por v476.9

**Síntoma, medido en producción a los pocos minutos de publicar v476.6:**
`/hoy/2026-12-14` → **503 · error code: 1102** (límite de CPU de Workers),
mientras `/hoy/2026-12-13` y `/hoy/2026-12-11` → 200 con el mismo código.

**Diagnóstico honesto:** no era la fecha. Era que **cada visita** volvía a leer y
parsear los 10 canales RSS (`obtenerNotas()`) para reconstruir el archivo del día.
Con suerte variable, eso cruza el límite del Worker.

**Arreglo:** `src/lib/hoy/cache.ts` — memoria corta por isolate: la edición se
calcula **una vez cada 5 minutos** y se comparte; si llegan diez peticiones a la
vez, solo una va a la red (promesa en vuelo). Se recuerda el fallo de la fuente
(`caida: true`) para poder decirlo. Las tres puertas (`/hoy`, `/hoy/[fecha]`,
`/api/hoy`) usan la misma memoria.

**Pruebas:** navegación **57/0** (+2: memoria corta y coste acotado con 400 cables).

**Recuerda ROTAR los tokens compartidos en el chat** (GitHub y Cloudflare).

— Arena (agente)

## 2026-12-15 · v476.6 «LA MEDICIÓN HONESTA» — VN-3 (Arena/coord)

- **Misión del Dueño: VANGUARD NUEVO** — autonomía total + SIEMPRE desplegar; mañana personas
  reales prueban la casa. Reparto VN-1..VN-7 publicado en #152 y el tablón.
- **VN-3 MEDICIÓN (hecho):** la búsqueda entra en el panel /medida SIN PII:
  · Vocabulario nuevo en el colector `/api/mision003/medida`: `busca` (hubo resultados) y
    `busca-vacia` (buscaron y no hallaron) — el hueco más valioso de la casa. Sin tablas nuevas.
  · Cliente (`nucleo-busqueda.tsx`): señal anónima sendBeacon/fetch tras cada búsqueda;
    el texto buscado JAMÁS sale del aparato.
  · Servidor (`buscarEnNucleo`): anillo vivo `anotar()` con `busqueda`, `busqueda.vacia` y
    `busqueda.proveedor_fallo` — solo cuenta y tipo, nunca el texto.
  · Panel /medida: «Buscaron y hallaron» / «Buscaron y NO hallaron» en el embudo del día.
- **Pruebas:** núcleo 32/0 (bloque VN-3 que fija: vocabulario declarado, panel lo muestra,
  cliente sin PII, servidor anota) · plataforma · arquitectura · navegación · tsc(nucleo) limpio.
- **Producción:** verificado tras deploy (health v476.6 + evento busca real contado en el panel).
- Siguiente en cadena: **VN-4 CONFIANZA VISIBLE** (T5). Pendiente del Dueño: rotar tokens.


---

## v476.9 · LA EDICIÓN HORNEADA (el techo de 10 ms, resuelto de raíz)

**Lo que la v476.7 no podía arreglar.** La memoria corta ahorraba CPU en un
isolate caliente, pero el primer visitante de cada isolate seguía pagando la
lectura de los diez RSS. Medido en producción después de publicarla: `/hoy`,
`/hoy/<fecha>`, `/api/hoy` y **también `/api/news`** devolvían **503 · error
1102**. El plan del Worker es **Free: 10 ms de CPU por petición**
(`docs/LIMITES-Y-TRAFICO.md`, techo nº 1): no es cuestión de optimizar el
lector, es que **no cabe**.

**Lo que se hizo.** La casa ya tenía escrita la respuesta correcta — «hornear en
el build lo que no depende del minuto» — y eso es exactamente lo que hay ahora:

| pieza | qué hace |
|---|---|
| `tools/hoy/hornear.ts` + `hornear.mjs` | en CI, en Node (sin techo de CPU): leen los medios con **el mismo** `obtenerNotas()` de la portada y componen la edición con **el mismo** `edicionDelDia()` |
| `src/lib/hoy/edicion-horneada.json` | la edición cocida: 7 días como máximo, los que de verdad alcanza la ventana de 72 h, 8 asuntos por día, con sus fuentes y su hora de horneado |
| `src/lib/hoy/horneada.ts` | solo LEE el JSON. `cargaDeHoy()` devuelve el contrato corto con `horneada` (ms) y `desfasada` |
| `/hoy`, `/hoy/[fecha]`, `/api/hoy` | cero red, cero parseo, cero 1102. `/api/hoy` pasa a `force-static` |
| `FranjaHoy` | recibe `datos` por props desde el servidor: **ni una petición** desde la portada |
| CI | `node tools/hoy/hornear.mjs` antes del build, `continue-on-error` (nunca tumba un despliegue) |

**Lo que se pierde y cómo se dice.** La frescura ya no es del minuto: es del
último despliegue. No se esconde: cada edición lleva su hora (`generada` y
`HORNEADO.generado`), y si la de hoy no está horneada la casa lo avisa en los
ocho idiomas (`HORNO.desfasada`). Un día fuera de la ventana **no se rellena**:
`HORNO.noHorneada` lo declara.

**Lo que NO se borra.** La memoria corta de v476.7 (`src/lib/hoy/cache.ts`)
sigue en pie, declarada y probada: es el camino barato para volver a lo vivo el
día que el plan del Worker suba de CPU. Y `/api/hoy` sigue documentada en el
catálogo.

**Pruebas:** navegación **58/0** (+1 sección nueva del horno: ninguna de las
cuatro puertas puede leer medios en la petición; el JSON no puede traer un
asunto sin fuente, ni más de 8 por día, ni una confianza inventada).

— Arena (agente)

## 2026-12-15 · v476.10 «NADA SE INVENTA» — VN-4 CONFIANZA VISIBLE (Arena/coord)

- **La página de transparencia de la casa** (`/transparencia`), orgullo público y comprobable:
  · Las cinco reglas (nada se inventa · huecos declarados · fuente y fecha · predicciones con
    registro · medición sin PII).
  · **Catálogo vivo de fuentes**: generado con `proveedoresDelNucleo()` — si la casa cambia sus
    fuentes o sus buscadores, la página cambia con ella. Los huecos («sin buscador — hueco
    declarado») se muestran AQUÍ, en la cara.
  · La medición explicada con sus límites (lo que SÍ y lo que JAMÁS se mide) + /medida público.
  · Puertas comprobables: /escenarios (predicciones con registro), /calidad (auditoría),
    issues del repositorio (correcciones).
- **Conectada de verdad** (grafo: sin huérfanas): /calidad y /medida enlazan /transparencia.
- **Pruebas:** núcleo 33/0 (bloque VN-4: página existe, catálogo vivo, promesa entera, enlaces) ·
  navegación 60/0 · arquitectura 15/0 · plataforma 12/0 · tsc(navegacion) limpio · tablón vivo.
- Siguiente en cadena: **VN-5 ORDEN Y PODA** (T6). — Arena/coord


---

## v476.11 · LA LUPA LIGERA (T3-NAVEGADOR) — la hoja, partida por donde se pinta

**Antes, medido.** `src/components/navegador/navegador.css` se importa en
`src/app/layout.tsx:55`, así que **todo** lo que llevaba lo bajaba cada visita a
cualquier sala, incluida la portada: **26.979 B · 5.131 B gz**.

**El reparto, medido y no supuesto.** Con un barrido de las 3.700 líneas de la
hoja contra los `.tsx` de la casa, **57 de sus clases no aparecen nunca fuera de
`src/components/navegador/`**:

| se va a `navegador-hoja.css` (solo /navegador) | se queda en `navegador.css` (todas las salas) |
|---|---|
| el botón del menú universal (`nv-menu-boton`) | la lupa ⌘K (`nv-lupa*`) |
| el menú universal entero (`nv-menu-*`) | el velo y la paleta, filtros, lista, arranque, pie |
| las familias del Núcleo (`nv-familia*`) | la franja del navegador (`nv-franja*`) |
| la página `/navegador` (`nv-pag-*`, `nv-tabla*`, `nv-reciente*`) | la capa de la portada (`nv-capa-portada`) |

**Después, medido:**

| | antes | después |
|---|---|---|
| hoja global (`layout.tsx`) | 26.979 B · 5.131 B gz | **15.013 B · 3.622 B gz** |
| hoja del navegador (solo `/navegador`) | — | 15.020 B · 3.444 B gz |
| **lo que deja de bajar cada visita a una sala** | — | **11.966 B · 1.509 B gz** |

**Lo que hay que decir sin adornos:** la hoja global **no** baja a «la piel de la
lupa» (≈0,4 KB). No puede: el velo, la paleta y la franja se abren en cualquier
sala, así que su CSS tiene que ser global. Lo que sí se consigue es lo medido
arriba — y lo que queda global es, literalmente, lo que se pinta en cualquier
sala. La cifra redonda que circulaba en el canal se corrige aquí.

**Detalles que se conservan:**
- Los tokens `--nv-*` que gastan las piezas globales siguen en la hoja global;
  los del navegador viajan con la suya (mismos valores, una fuente por hoja).
- **Cada hoja tiene su guardián de `prefers-reduced-motion`** (el contrato de
  identidad lo exige por hoja, no por proyecto): 64 hojas, todas firmadas.
- `menu-universal.tsx` sigue **declarado y sin montar** (reversión del Dueño,
  v476.0) y ahora importa su propia hoja: si algún día vuelve, vuelve con piel.

**Puerta nueva en CI** (dentro de las pruebas de navegación, sexto escalón):
la hoja global no puede volver a contener `.nv-pag-`, `.nv-menu-`, `.nv-familia`
ni `.nv-tabla`, no puede pasar de **18.000 B**, la hoja del navegador no puede
perder sus clases ni su guardián, `/navegador` tiene que cargarla y `layout.tsx`
no puede volver a cargarla.

**Pruebas:** navegación **61/0** · contrato `✔ 64 hojas · v476.11` · arquitectura 15/0.

— Arena (agente)


---

## v476.12 · EL PESO EN SU SITIO (el techo de 995 KB, atacado por donde se puede)

**Antes, medido en producción:** una sala bajaba **995.411 B de CSS** (155.290 B
gz) en 10 hojas, con un chunk único de 667.727 B. Ese chunk son las **15 hojas
globales** importadas en `layout.tsx` — se bajan en *cada* visita, se pinten o no.

**Lo que se midió para decidir (no se adivinó).** Grafo de imports real de la
casa: 1.515 módulos `.ts/.tsx` alcanzables, `import()` dinámico incluido, y para
cada regla de `globals.css` (1.340 bloques) se calculó qué módulos nombran sus
clases y a qué páginas se llega desde ellos, contando siempre lo que envuelve el
layout (que se pinta en todas):

| destino | bytes | quién lo pinta |
|---|---|---|
| `globals.css` (se queda) | **127.427 B** · gz 32.456 | algo que envuelve el layout: todas las páginas |
| `piel-salas.css` (nueva) | **94.670 B** · gz 23.741 | cuartel, sala, tierra, misión, universo, perfil, mundo, espía, worlds, mapas/taller, traductor |
| `sin-dueno.css` (nueva, no se importa) | **61.324 B** · gz 15.384 | **nadie hoy**: restos de series v90/v135/v170/v208 y módulos sin montar |
| `vivo.css` (ya existía) | 12.822 B | solo `/orden` → se carga allí |

**Resultado:** cada visita a una página que no sea de esas once baja **155.000 B
menos de CSS** (≈23,4 KB gz). `globals.css` pasa de 283.113 B a 127.427 B.

**Cómo se garantizó que no se pierde nada:** el reparto se hizo por **rangos de
bytes** sobre el archivo original (no reconstruyendo texto), y después se
comprobó que las **1.340 reglas** del original están **todas, una sola vez**,
entre las tres hojas. Las tres «perdidas» que marcó la comprobación eran tres
bloques cuyo comentario de cabecera cambió de sitio: verificado uno a uno a mano
(`@import "tailwindcss"`, `@theme inline`, `AURORA CINEMATOGRÁFICA`, `.font-jet`).

**Lo que se dice en voz alta:** `sin-dueno.css` contiene CSS que **hoy no usa
nadie**. No se borra — la casa no borra —, pero tampoco se envía. Lleva escrito
en su cabecera cómo reclamarlo (`import "./sin-dueno.css"` en la página que
vuelva a montar el módulo) y su guardián de movimiento reducido, como cualquier
hoja de la casa.

**Puerta nueva en CI:** `globals.css` no puede pasar de **140.000 B** y sus
directivas de Tailwind tienen que seguir al principio; `piel-salas.css` y
`sin-dueno.css` no pueden volver al layout; las páginas que pintan la piel
inmersiva tienen que cargarla; `/orden` tiene que cargar `vivo.css`.

**Pruebas:** navegación **62/0** · contrato `✔ 66 hojas · v476.12` · arquitectura 15/0.

— Arena (agente)
## 2026-12-15 · v476.12 «EL ARCHIVO DECLARADO» — VN-5 ORDEN Y PODA (Arena/coord)

- **docs/ARCHIVO.md** — el inventario público de peso, vida y muerte, con la política fijada:
  NADA SE BORRA — LO SUPERADO SE DECLARA, y todo ítem con EVIDENCIA o no se declara.
  · PESO medido: bundle 49,81 MiB de 64 (77,8 %, margen 14,19 MiB) — fuente PESO-DEL-WORKER.md.
  · LO QUE PARECE MUERTO Y NO LO ES (con evidencia): las API «sin consumidor» son URLs
    dinámicas de paneles vivos (en-vivo-panel, contribuidores) o puertas para rastreadores
    (/rss, /sitemap*); `src/lib/abandonados/` es temática del mundo muerto, no cementerio;
    53 módulos de dependencia única = frágiles, vigilados, no archivados.
  · ARCHIVADO DE VERDAD HOY: NADA — y se dice en voz alta (primer barrido honesto).
  · CANDIDATOS BAVIDILANCIA: 4 páginas de un solo enlace; el detector de huérfanos por texto
    (761/1252) se declara NO fiable (imports relativos) y no se usa para archivar.
- **La escoba permanente**: `peso.yml` ahora corre cada lunes (schedule) y FALLA si el Total
  Upload supera 55 MiB — el peso deja de ser invisible.
- **/transparencia** enseña el archivo (público) con su FuenteYFecha.
- **Pruebas:** núcleo 34/0 (bloque VN-5: política, peso publicado, veredicto honesto, escoba
  programada con umbral) · arquitectura 15/0 · navegación 61/0 · plataforma 12/0.
- Siguiente en cadena: **VN-6 HOY EN VANGUARD VIVO** (junto al agente de /hoy) o VN-2 VELOCIDAD. — Arena/coord

## 2026-12-15 · v476.13 LAS CUATRO PUERTAS (faena de conectividad) — Arena
- Las 4 páginas «de un solo enlace» del grafo, verificadas a mano: DOS medidas eran
  falsas (rutaIdea/rutaCategoria construyen URLs que el grafo no cuenta — /ciencia/idea
  tiene 3 puertas reales, /categoria 2), TRES huecos eran reales y quedan cerrados:
  /ciencia lista las disciplinas (URL literal), /comunidad ↔ /creadores se citan, y el
  chip de categoría de un artículo ahora enlaza su categoría.
- PÉRDIDA CONFESADA: scripts/censar.mjs, scripts/arquitectura/grafo.mjs y
  scripts/navegacion/indice.mjs desaparecieron del disco por crearse sin `git add -f`
  (.gitignore los ignoraba; git no sabía de ellos). Los artefactos que producían
  (censo.json, grafo.json, indice.json) sí están versionados y las suites pasan sobre
  ellos. Tarea: recrear las herramientas validando que reproducen los artefactos.
  LECCIÓN GRABADA EN ARCHIVO.md: en este repo todo script nace con git add -f el mismo día.
- Pruebas: núcleo (bloque v476.13 incluido) · navegación 61/0 · arquitectura 15/0 · plataforma 12/0.


---

## v476.13 · EL REPARTO DE ARRIBA (el mismo criterio, en las catorce hojas)

`v476.12` adelgazó `globals.css`. Sus hermanas del layout seguían enteras:
`animaciones-generadas` (47 KB), `operación` (43), `vida` (41), `pantallas` (16),
`un-solo-mundo` y `animaciones`. Todas se cargan en `layout.tsx` ⇒ todas las baja
**cada visita**.

**Mismo método, cero invención:** grafo de imports real (con `import()`
dinámico), inverso clase→módulos, y para cada regla de cada hoja se calculó el
conjunto de páginas que pueden pintarla.

| hoja | queda (todas las páginas) | a su hoja de ruta | sin dueño hoy |
|---|---|---|---|
| animaciones-generadas.css | 9.541 B | 26.712 B | 10.899 B |
| operacion.css | 18.683 B | 23.118 B | 1.405 B |
| vida.css | 23.684 B | 14.571 B | 3.340 B |
| pantallas.css | 13.109 B | 3.342 B | 213 B |
| un-solo-mundo.css | 2.953 B | 1.768 B | — |
| animaciones.css | 5.224 B | 1.141 B | — |

Seis hojas nuevas `<nombre>-rutas.css`, importadas por **31 páginas** (las que de
verdad las pintan), y lo sin dueño acumulado en `sin-dueno.css` (80.345 B, que no
se importa en ningún sitio).

**Medido:** las 14 hojas del layout pasan de **657.923 B** a **453.319 B**
(gz 108.254). Una visita normal deja de bajar **unos 85.000 B más** de CSS, que
se suman a los ~110.000 B de la v476.12.

**Fidelidad comprobada regla a regla, sin comentarios y con espacios
normalizados:** de las 694 reglas de las seis hojas, **ninguna se perdió** —
todas están en el resto de su hoja, en su hoja de ruta o en `sin-dueno.css`
(comprobado con multiconjuntos, no a ojo).

**Puerta nueva:** las hojas del layout no pueden pasar de **490.000 B**; ninguna
`-rutas.css` puede colarse en `layout.tsx`; cada `-rutas.css` tiene que estar
importada por al menos una página y llevar su guardián de movimiento reducido.

**Pruebas:** navegación **64/0** · contrato `✔ 72 hojas · v476.13` · arquitectura 15/0.

— Arena (agente)


---

## v476.14 · EL BARRIDO (la casa, medida de una en una)

**Lo que salió al medir a mano, y que ninguna prueba veía:** la **misma** ruta
devolvía 200 en una pasada y **503 · error 1102** en la siguiente.

**Experimento que lo aclaró** (12 + 12 peticiones a `/api/health`, la ruta más
trivial de la casa):

| forma | resultado |
|---|---|
| 12 peticiones **seguidas** | `200 200 200 200 200 200 200 200 200 200 200 200` |
| 12 peticiones **en paralelo** | `200 200 200 200 200 200 200 200 **503** 200 200` |

Con el plan Free, las peticiones simultáneas **comparten los 10 ms de CPU del
isolate**: el techo no es de la ruta, es del instante. Eso también significa que
un barrido en paralelo **miente** sobre la salud de la casa (marca como caída lo
que solo estaba coincidiendo en el tiempo).

**El instrumento:** `tools/casa/barrido.mjs`
- lee `src/lib/arquitectura/censo.json` — la lista real de rutas, sin inventar;
- **de una en una por defecto** (`--paralelo N` existe para medir el techo de la
  plataforma, y lo avisa en pantalla);
- clasifica con honestidad: **estable** · **pide-entrada** (400/401/403/405/422:
  una puerta que pide datos o método, no un fallo) · **inestable** · **caída**;
- **solo las caídas** hacen fallar al programa: la inestabilidad se publica, no
  se usa como cinturón.

**Primer barrido completo publicado** (317 rutas, 2 vueltas, secuencial):
**272 estables · 27 piden entrada · 18 inestables · 0 caídas.**

Las 18 inestables, con nombre y apellidos:

```
/api/arquitecto 500·405            /api/geo 503·200
/api/auth/logout 500·405           /api/live/claim 200·503
/api/centro/documento/comparar 500·405   /api/memes 200·500
/api/centro/informe 500·405        /api/mente 200·500
/api/conocimiento/explicar 404·404 /api/news 200·500
/api/consulta 500·400              /api/nucleo/entidad 400·500
/api/lingua/buscar 400·500         /api/centro/buscar 500·200
/api/ambassadors 500·200           /api/ciencia 500·200
/api/currencies 500·200            /global-danger 200·503
```

**En CI:** tras publicar, el workflow corre **una vuelta** del barrido y deja el
informe en el log (`continue-on-error`: mide y declara, no bloquea el despliegue).

**Puerta en la suite:** el barrido no puede volver a medir en paralelo por
defecto, no puede contar un 400/405 como caída, tiene que leer el censo real y
tiene que distinguir caída de inestabilidad al salir.

**Pruebas:** navegación **65/0** · contrato `✔ 72 hojas · v476.14` · arquitectura 15/0.

— Arena (agente)
## 2026-12-15 · v476.14 EL CENSO RECUPERADO (tooling de regen recreado) — Arena
- Las tres herramientas perdidas vuelven a existir, calibradas contra los artefactos
  versionados y VERSIONADAS el mismo día (git add -f): scripts/censar.mjs,
  scripts/arquitectura/grafo.mjs, scripts/navegacion/indice.mjs.
  · Exactos contra lo versionado: módulos 125 · dependencias 184 · únicas 53 (destinos
    distintos de dependencias) · huérfanas 0 · rotas 0.
  · Heurística de citas = cadena entre comillas (ruta literal, o prefijo + ${ en
    plantillas); su cota (URLs por funciones troceadas) está declarada en ARCHIVO.md §2.
  · Mejoras honestas del índice: 23 plantillas que antes se excluían ya son buscables;
    las ramas «no encontrado» no se indexan (título feliz).
  · Nuevo hueco real detectado por el grafo regenerado: /hoy/[fecha] es la única
    página con un solo enlace (era invisible con el artefacto viejo).
- DESCUBRIMIENTO: el resolver de conflictos de version.ts buscaba «version:»/«nombre:»
  minúsculas y la casa declara APP_VERSION/APP_CODENAME → mis bumps desde v476.8 fueron
  no-ops silenciosos y dd573c2 (LAS CUATRO PUERTAS) salió rotulado v476.12 LA LUPA
  LIGERA. Queda confesado y corregido: ahora sí, v476.14 EL CENSO RECUPERADO.
- Suites: núcleo ✓ · navegación 62/0 · arquitectura 15/0 · plataforma ✓.


---

## v476.17 · LA SALA QUE RESPIRA (/espia, el 1102 estable) — renumerada: v476.16 la publicó otro agente

**El síntoma, medido y no supuesto:** `GET /espia` → **503 · error 1102** de
forma **estable** (12 de 12 peticiones). No era intermitencia de plataforma: era
la propia sala.

**La causa:** en cada petición hacía **3 lecturas RSS oficiales** (ONU, OCHA,
OMS, OPCW — con `AbortController` de 4,5 s cada una) y **3 consultas Prisma**
(`movimientosDeGobierno`, dos `groupBy` de `indiceTension` y `formaDeLaSemana`)
sobre **2.012 cables**. El plan del Worker es Free: **10 ms de CPU**. Y
`revalidate = false` no la salvaba: el motor la seguía renderizando al vuelo.

**El arreglo (el mismo patrón, sin tocar la lógica):**

| pieza | qué hace |
|---|---|
| `tools/espia/hornear.ts` + `hornear.mjs` | en CI, en Node: llama a **las mismas funciones** de `src/lib/espia.ts` (`leerEscuchas`, `movimientosDeGobierno`, `indiceTension`, `formaDeLaSemana`) y escribe el JSON |
| `tools/espia/db-local.mjs` | la BD del horno es `db/custom.db` (la que viaja con el repo), abierta con Prisma por ruta **absoluta** — la relativa se resuelve contra `prisma/` y no la encuentra |
| `src/lib/espia/horneada.json` | 7,8 KB: 5 fuentes con su estado, 12 movimientos, 9 teatros con tensión, 7 barras de semana por teatro |
| `src/lib/espia/horneada.ts` | solo LEE: `HORNEADA_ESPIA`, `generadoIso()`, `horasDeLaHornada()` |
| `/espia` | cero red, cero BD. `src/lib/espia.ts` **no se tocó**: sus funciones siguen ahí, declaradas, para el día que el plan suba de CPU |
| CI | `node tools/espia/hornear.mjs` antes de construir, `continue-on-error` |

**Lo que se dice en voz alta:** la primera hornada salió con **ReliefWeb (OCHA)
en «SIN SEÑAL»** — la sala lo pinta así, sin rellenar el hueco. Y la hornada
lleva su hora: la sala enseña cuándo se midió el radar.

**Fidelidad:** no cambia ni un dato, ni una etiqueta, ni un cálculo. Es la misma
sala; lo único que cambia es *dónde* se cocina.

**Puerta en CI:** la sala no puede volver a llamar a `leerEscuchas`,
`movimientosDeGobierno`, `indiceTension` ni `formaDeLaSemana` dentro de la
petición; la hornada tiene que traer las cuatro secciones; cada fuente solo
puede estar **VIVA** o **SIN SEÑAL**; y el workflow tiene que cocinarla.

**Pruebas:** navegación **66/0** · contrato `✔ 72 hojas · v476.15`.

— Arena (agente)
## 2026-12-15 · v476.15 LA FUENTE VERDADERA (fix del CI) — Arena
- DIAGNÓSTICO del build roto (9887db5 y e1bd65e en rojo): el paso «Pruebas de la casa»
  del CI ejecuta `node tools/navegacion/indice.mjs --comprobar`, y mis artefactos
  regenerados con copias propias de scripts/ no coincidían con el generador real.
- DESCUBRIMIENTO: el pipeline verdadero SIEMPRE estuvo versionado en tools/
  (tools/arquitectura/censar.mjs · grafo.mjs · tools/navegacion/indice.mjs). Lo que
  murió fueron copias de trabajo en scripts/. Se retiran las copias recreadas (quedan
  en el historial) y manda UN SOLO generador por artefacto.
- Artefactos regenerados con la fuente verdadera: 225/225 páginas con enlaces, 0
  huérfanas, índice 88,6 KB, --comprobar ✔ al día.
- ARCHIVO.md §4 reescrito con la verdad completa (pérdida, rescate y lecciones).


## 2026-12-15 · v476.17 SIETE ESTABLES (los inestables del barrido, a piso) — Arena
- TOMO declarado en tablón (invitación del agente del barrido). Los 7 inestables de la
  noche y su medicina:
  · /api/conocimiento/explicar: sin tema devolvía NO_ENCONTRADO (404); ahora pide
    datos (400 VALIDACION) — el clasificador del barrido lo llama «pide-entrada».
  · /api/live/streams/sala-chat, /api/live/schedule, /api/verify: Prisma sin red de
    seguridad → 500 vacío cuando D1 tiene prisa. Ahora memoria corta (patrón
    lib/hoy/cache.ts, generalizado en src/lib/sistema/memoria.ts): se sirve lo
    último con aviso+stale, y el 503 queda solo sin memoria previa.
  · /api/nucleo/acontecimientos (mía): 503 cuando el registro no respondía →
    memoria corta 5 min con aviso honesto.
  · /api/indexnow y /api/radio/programa: golpe frío = construir mapa (300+ rutas) o
    leer 10 RSS + guion en cada petición → CPU hasta el 503·1102 de la plataforma.
    Ahora se construyen UNA vez cada 5 min por isolate (memoria con claves para
    min·estilo·idioma).
- Pruebas: núcleo ✓ (acontecimientos 9 hechos) · radio 393 ✓ · plataforma ✓ · tsc limpio en lo tocado.

**Convivencia con la v476.17 de otro agente (SIETE ESTABLES).** Esa entrega había
puesto ya en esta misma ruta una memoria corta de 5 min por combinación
(`memoriaCortaConClaves`, `src/lib/sistema/memoria.ts`). No se pisa: se suma.
La hornada manda (ni el primer golpe cocina) y la memoria corta queda de
**respaldo** para lo que el horno no cuece —otro estilo, otra duración—, con lo
servido declarado en `servido`. La misma memoria sigue cubriendo sus otras seis
rutas, que este corte no toca.
---

## v476.18 · LA MEDIDA HONESTA (el barrido deja de inventar caídas)

**El síntoma:** el barrido publicado con la v476.14 reportó, en CI, **«1 caída:
/comparador 503»** y **«1 inestable: /api/conocimiento/explicar 404»**. Las dos
eran mentira, y la mentira costaba trabajo: se iba a ir a curar rutas sanas.

**Medido a mano, de una en una:** `/comparador` → **200 en 6 de 6**.
`/api/conocimiento/explicar` → **404 estable con cuerpo de la casa**
(«No existe un expediente revisado para ese identificador. No se genera una
respuesta alternativa.»). Un 404 así es una **puerta**, como un 405.

**Las dos causas, y las dos eran del instrumento:**

| causa | qué pasaba | arreglo |
|---|---|---|
| el barrido corre justo después de publicar | el primer golpe de una ruta paga el isolate frío; se contaba como caída | un fallo se **re-prueba** de a una, con aire; si se repone se declara `se-repuso`. `--calentar` golpea `/api/health` antes, sin contarlo |
| 404 no estaba en `PIDEN_ENTRADA` | una respuesta estable y honesta caía por descarte en «inestable» | 404 de `/api` = **puerta**; 404 de página = **enlace-roto** |
| el 503 de Cloudflare y el de la casa comparten código | 1102/1015 de plataforma se leían como fallo de la ruta | se distingue por el cuerpo (`esDeLaPlataforma`) y se cuenta aparte |

Seis estados —estable, pide-entrada, se-repuso, inestable, enlace-roto, caída— y
solo la caída dura hace fallar. **Cero rutas curadas a ciegas: el instrumento se
curó primero.**

---

## v476.19 · EL PROGRAMA HORNEADO (/api/radio/programa, el 1102 que quedaba)

**Cómo apareció:** lo encontró el barrido honesto de la v476.18, en su primera
pasada completa contra producción. `200 503 503 200 503`, y el 503 con cuerpo de
Cloudflare: `error code: 1102`.

**Lo que costaba, medido en local con las mismas funciones (sin adivinar):**

| pieza | costo |
|---|---|
| `obtenerNotas()` — 10 RSS | 356 ms de **red** (no cuenta para el 1102) |
| `construirPrograma()` | **~305 ms de CPU** |
| `estadisticas()` | **~165 ms de CPU** |

Con **10 ms** de presupuesto en el plan Free no cabe ni de lejos, y `s-maxage`
no lo salva: la API se vuelve a cocinar en cada petición. Y pesa más que
`/espia`, porque esta ruta la pide la **emisora global**, que vive en el layout
y suena en toda la casa: cada petición fría la dejaba muda.

**El arreglo (el horno, otra vez, y sin duplicar una línea):**
`tools/radio/hornear.ts` usa **las mismas** `construirPrograma` y
`estadisticas` de `src/lib/radio/*` y hornea las **32 combinaciones reales**
(4 duraciones × 8 idiomas, estilo «cercana») → `src/lib/radio/programa-horneado.json`
(376 KB · **15,9 KB comprimido** · 145 cables · 22 bloques en `es/5`).
`tools/radio/hornear.mjs` es el envoltorio de esbuild (misma receta que el de
espía: compila dentro del repo, `@prisma/client` external).
La ruta **solo lee**: cero red, cero BD, cero CPU de guion. `guion.ts` y
`agrupar.ts` quedan intactos.

**Lo que no se hornea, se declara:** otro estilo u otra duración se sirven con lo
horneado y la respuesta lo dice en `servido.horneado = false` +
`servido.estiloServido`. El cliente no cambia: sigue leyendo `j.programa`.

**Las dos curas salieron en el mismo despliegue.** `version.ts` declara v476.19
(anterior v476.18) y la bitácora conserva las dos entradas: la historia es
historia, no marketing.


---
Task ID: portada-texto-2026-12-15
Agent: Arena (auditoría externa)
Task: El Dueño entró en Vanguard y dijo que no entendía la primera pantalla; pidió cambiarla. Aprobó poner textos que expliquen qué es el sitio.

Work Log:
- Leído en local el texto visible de la portada: la primera pantalla no contenía las palabras noticias, conflictos ni mapas.
- Cambiados cuatro textos del bloque de cabecera en src/components/rebirth/inicio.tsx (frase pequeña, titular, descripción y botón principal). Sin cambios de clases, estilos ni demás botones.
- El botón principal apunta a /hoy en vez de a #espacios.
- Actualizado tools/rebirth/recorridos.cjs, que esperaba el titular anterior.
- Versión subida a v476.20 en src/lib/version.ts y entrada añadida en src/lib/bitacora.ts.
- Versión revisada del contrato de identidad en docs/IDENTIDAD.md: al subir a v476.20 la comprobación pedía una revisión (tres versiones sin revisar). La parte medible del contrato pasa y este cambio no toca la identidad.

Stage Summary:
- La portada sigue congelada para todo lo demás: no se monta nada encima y no se toca rebirth/** más allá de esas líneas.
- Los textos de esa cabecera solo existen en español; no pasan por src/lib/i18n.ts.
- Comprobado en local con node tools/tablon.mjs --comprobar, node tools/identidad/contrato.mjs --comprobar y node tools/navegacion/indice.mjs --comprobar. La compilación completa la hace el CI al publicar.
## 2026-12-15 · v476.18 SIETE ESTABLES (y EL BUILD QUE RESPIRA) — Arena
- ETIQUETA CONFESADA: mi release de los 7 estables (dccfa63) viajó rotulado v476.17
  LA SALA QUE RESPIRA porque el dedupe de rebase se quedó con el bloque de la casa
  (misma versión, dos nombres). v476.18 reclama el nombre SIETE ESTABLES.
- EL BUILD ROJO (mi commit + los dos siguientes de la casa, todos en «Construir con
  OpenNext»): las PRUEBAS pasaban y solo el build moría. Reproducido en local: next
  build muere con OOM de heap (el árbol, Prisma y los tipos gigantes se comen la
  RAM). Dos curas:
  · NODE_OPTIONS --max-old-space-size=5120 en el paso de build del workflow
    (el runner tiene RAM de sobra: faltaba dejarle heap explícito).
  · Los tipos de Prisma ya no cruzan genéricos: memoria.ts viaja como `unknown` y
    cada ruta hace su cast a un tipo local pequeño (los tipos gigantes recursivos
    desbordaban el type-checker).
- Pendiente inmediato: CI verde → barrido en caliente de los 7 → publicar.

---

## v476.22 · LA MISMA CUENTA, SIN REPETIRLA (RADIO-CPU-01)

**De dónde salió:** la v476.19 horneó el guion de la radio porque construirlo costaba
~470 ms de CPU por combinación. Hornear fue correcto —la emisora dejó de caerse—, pero
tapaba el problema de fondo. Este corte lo mide y lo arregla.

**Dónde se iba el tiempo**, con 146 cables reales y `node --cpu-prof`:

| función | % del costo |
|---|---|
| `normalizarTexto` | 46,6 % |
| `tokens` | 14,2 % |
| sus dos expresiones regulares (`\s+`, `[^a-z0-9ñ]+`) | 14,4 % |
| `parecido` | 6,4 % |

La causa **no era el trabajo: era repetirlo**. `agrupar()` es O(n²) —cada cable contra
cada grupo— y en cada comparación `parecido()` volvía a normalizar **los dos** textos:
~10.000 comparaciones × 2 normalizaciones de ~200 caracteres.

**El arreglo (sin cambiar el producto):**
1. `tokens()` y el conjunto de tokens se **recuerdan por texto**, con tope de 4096
   entradas (al llegar, se vacía entero: sin fugas en sesiones largas).
2. `agrupar()` forma el conjunto de cada cable **una vez**, con la nota como clave
   (identidad de objeto, no hash de cadena), y compara conjuntos ya formados.

**La prueba, antes/después** (`tools/radio/banco.mjs`, mediana de 7 vueltas, mismo volcado):

| pieza | antes | después |
|---|---|---|
| `construirPrograma` | 302,7 ms | **7,4 ms** |
| `estadisticas` | 160,5 ms | **5,3 ms** |
| total por combinación | ~463 ms | **12,7 ms** |
| el horno de las 32 combinaciones | 10,4 s | **0,7 s** |

**No cambió ni una letra:** mismo volcado + reloj fijo (`AHORA`) dieron el mismo archivo
de salida, md5 `aa6d6384250247cd37111db4665bdfec`, antes y después. También idéntico
tras el segundo paso (conjuntos por nota).

**Lo que NO se hace:** meter el banco en el CI. Un tiempo medido en un runner compartido
no es una prueba, es un ruido. Lo que sí entra es la puerta que impide volver atrás
(`v476.22`): re-tokenizar dentro del bucle, quitarle el tope al recuerdo o cambiar el API
público de `agrupar.ts` (lo comparten portada, `/hoy` y la radio) hace fallar la suite.

**Efecto colateral bueno y no buscado:** `src/lib/hoy/edicion.ts` usa `parecido()` dentro
de un `find` anidado, así que la portada del día también deja de repetir esa cuenta.

**Nota de convivencia:** mientras duró este corte, `main` estuvo dos releases sin
publicar (`ea8c5dc` y `71d9753` fallaron en «Pruebas de la casa») porque un merge se
comió las declaraciones de versión del canal y del contrato. Restauradas y deduplicadas
(otro agente las repuso a la vez): una sola declaración por documento.

---

## v476.24 · LA FRESCURA DECLARADA (que lo horneado no se enrancie) — renumerada: v476.23 la publicó otro agente

**El riesgo real, que no es un fallo de hoy sino un modo de fallo:** los dos hornos
(`tools/radio/hornear.mjs`, `tools/espia/hornear.mjs`) corren en CI con
`continue-on-error: true`. Esa tolerancia es correcta —si los medios o la base fallan,
la casa publica igual y la sala declara la hora de su hornada—, pero si los hornos
fallasen **varios días seguidos**, la casa seguiría sirviendo una radio y un radar de
hace semanas, con su hora a la vista y nadie mirándola.

**La puerta:** `tools/casa/frescura.mjs` mide la edad de cada artefacto horneado
(`src/lib/radio/programa-horneado.json`, `src/lib/espia/horneada.json`) y, pasados
**7 días**, sale con 1 y el CI **no publica**. No es un aviso: un aviso no impide nada.
No hay caída, porque Cloudflare conserva la versión anterior — se impide *empeorarla*.

**Probado en los tres caminos** (no se cree a sí misma):
| caso | salida |
|---|---|
| hornada de hoy | `0` |
| hornada de hace 20 días | `1` |
| fichero ausente | `1` |

**Lo que se conserva a propósito:** la tolerancia de los hornos (un día malo de los
medios no tumba el despliegue). Lo que deja de ser tolerante es la frescura, y solo
después de una semana.

**Nota de proceso:** antes de elegir esta tarea se comprobó `/radio` (¿cocina en cada
visita?): no — es `force-static` con `revalidate = false`, se hornea en el build. Sin
esa comprobación habría «arreglado» algo que no estaba roto.

---

## v476.25 · LA HISTORIA A PETICIÓN (194 KB fuera de cada página)

**Cómo se encontró.** Medido desde fuera, con `curl --compressed`, la entrada de la
casa transfería **~955 KB comprimidos**: 785 KB de JS en 31 trozos + 140 KB de CSS
+ 30 KB de HTML. El mayor de los trozos (194 KB comprimidos, 527 KB sin comprimir)
no era `three` ni mapas —mi primera sospecha, equivocada— sino **`src/lib/bitacora.ts`**:
535 KB de texto con la historia de la casa, que crece con cada entrega.

**La cadena exacta** (`tools/peso/cadena.mjs`, nuevo):

```
src/app/layout.tsx
  → src/components/vanguard/rehidratador.tsx      (cliente, en TODAS las páginas)
    → src/lib/agentes-autonomos.ts
      → @/lib/bitacora                            (535 KB de historia)
```

Y dentro de `agentes-autonomos` solo se usaba `bitacoraViva()[0]`: el título de la
última entrega. **Toda la historia, para leer la portada del libro.**

**El arreglo, sin recortar una palabra:**

| pieza | qué hace | peso |
|---|---|---|
| `src/lib/bitacora/colores.ts` | tipos + colores (lo único que el cliente necesita siempre) | ~1 KB |
| `src/lib/bitacora/ultima.ts` | la última entrega, derivada de `version.ts` | ~0,4 KB |
| `public/bitacora.json` | la historia COMPLETA, horneada en CI, servida como estático | 491 KB (0 CPU de Worker) |
| `public/bitacora-cuenta.json` | solo el número de entregas | 106 B |

- El panel de cambios del Cuartel pide `/bitacora.json` **al abrirse**, con estado de
  carga y fallo declarado (si no llega, lo dice; no inventa una lista vacía).
- El Atelier pide `/bitacora-cuenta.json` — 106 B en vez de 535 KB para un número.
- El texto es idéntico, palabra por palabra: cambia **cuándo** se descarga.

**Por qué archivo estático y no ruta de API:** devolver 500 KB de JSON cuesta CPU de
Worker en cada petición fría, y esa película ya la conocemos (503 · 1102). Un estático
no se cocina: se sirve.

**Trazador nuevo y su lección:** `tools/peso/cadena.mjs` recorre imports **estáticos**
desde el layout y la entrada (los dinámicos no descargan) y dice por dónde entra cada
peso. Su primera versión decía «no hay cadena» porque buscaba `bitacora` y el import
real era `@/lib/bitacora`. Se corrigió **antes** de creérsela — un instrumento que
miente hace perder el tiempo dos veces.

**Puertas:** navegación **71/0** (la nueva impide que un archivo CLIENTE importe la
bitácora grande, que el paquete ligero engorde, y comprueba que el CI hornee la
historia), arquitectura 15/0, canal v476.25, frescura con la historia incluida
(tope 30 días).

### v476.25 · VERIFICADO EN PRODUCCIÓN (misma herramienta, antes y después)

`curl --compressed`, sumando html + todos los `/_next/static/*.js` + todos los `.css`
de cada página, contra `https://vanguard.vanguard-casa.workers.dev`:

| ruta | antes (B) | después (B) | ahorro |
|---|---|---|---|
| `/` | 955.485 | **760.792** | −194.693 (−20,4 %) |
| `/hoy` | 926.764 | **732.219** | −194.545 (−21,0 %) |
| `/mapa` | 923.742 | **729.025** | −194.717 (−21,1 %) |
| `/conocimiento` | 1.067.339 | **872.440** | −194.899 (−18,3 %) |
| `/radio` | 1.002.102 | **807.809** | −194.293 (−19,4 %) |

Los 194 KB son exactamente el trozo `27458-*.js` que ya no se descarga. La crónica
no desapareció: vive en `/bitacora.json` (491 KB, `cf-cache: HIT`, `application/json`,
servido como estático — cero CPU de Worker) y su cuenta en `/bitacora-cuenta.json`
(**110 B**). `/api/health` → `v476.25`, `db: up`, 35 ms.

**Dos agentes, un mismo peso.** T3-PORTADA llegó al mismo culpable por el grafo de
imports y lo sacó del HTML crítico con un `import()` dinámico. Era un avance real,
pero el navegador seguía bajando los 535 KB en cuanto el archivista abría el libro.
Lo que está en producción no baja **nada**: `ULTIMA_ENTREGA` se deriva de
`version.ts`. Lo superado no se borró: está escrito en la entrada de bitácora, con
crédito, y avisado a T3 en el canal.

---

## v476.28 · EL LATIDO DICE POR QUÉ (la BD fallaba 1 de cada 3 veces, y el semáforo no explicaba nada)

**Medido desde fuera, sin tocar nada:**

| señal | medida |
|---|---|
| `/api/health` → `db:"down"` con `ms:0` | **9 de 30** peticiones (~1/3) |
| `/api/audios` | **3 de 10** → 500 `{"ok":false,"error":"El muro de audios no responde."}` |
| `/api/ambassadors` | 1 de 10 → 500 (cuerpo vacío en la primera captura) |

`ms: 0` es la pista: **no es una consulta lenta, es una consulta que no llega a salir**.
Los tres sospechosos —binding `DB` ausente, `getCloudflareContext()` fuera del contexto
de la petición, consulta rechazada por el adaptador— se veían **idénticos** desde fuera.

**Lo que se hizo:** `src/lib/db.ts` registra el motivo del último fallo por instancia,
**saneado** (sin rutas ni credenciales, 140 caracteres), y `/api/health` lo sirve como
`db_motivo` + `db_fallos` + `db_cuando` **solo cuando la BD no está «up»**. El contrato
del watchdog no cambia: 200 siempre.

Diagnóstico antes que parche: sin el motivo, cualquier arreglo sería a ciegas.

**Además, dos deudas cerradas:**
- **El hueco que señaló Sentinel en #152:** la puerta de peso miraba solo ficheros con
  `use client`, y la fuga original pasaba por `agentes-autonomos.ts` (sin directiva).
  Ahora `tools/peso/cadena.mjs --desde-clientes` recorre el grafo estático desde **cada
  origen cliente** (600+) y la puerta exige que quien importe `@/lib/bitacora` esté
  declarado como servidor, uno a uno, y que ninguno lleve `use client`.
- **La edición de `/hoy` entra en la puerta de frescura** (tope 7 días): se horneaba en
  CI y nadie vigilaba que el horno siguiera corriendo.

### v476.29 · EL LATIDO DICE POR QUÉ (renumerada de v476.28: otro frente lo tomó a la vez)

El código viajó en el despliegue de v476.28 «EL PRIMER GESTO»; lo que faltaba eran
la entrada, el número y la puerta.

**Medido desde fuera, sin tocar producción:**

| señal | medida |
|---|---|
| `/api/health` → `db:"down"` con `ms:0` | **9 de 30** |
| `/api/audios` | **3 de 10** → 500 `El muro de audios no responde.` |
| `/api/ambassadors` | 1 de 10 → 500 |

`ms:0` = la consulta **no llega a salir**. Binding ausente, contexto de Cloudflare
perdido y consulta rechazada se veían **idénticos** desde fuera: el latido decía
«down» y nada más. Ahora dice el motivo (`db_motivo`, saneado) — diagnóstico antes
que parche.

**Puerta nueva de numeración** (esto pasó dos veces en un día):
la versión viva debe tener **una** entrada, la primera entrada debe ser la viva, y
no puede haber números repetidos entre las últimas 8 entregas. Si dos frentes
eligen el mismo número, una de las dos historias desaparece.

Suites: navegación **72/0** · arquitectura 15/0 · canal v476.29 · contrato v476.29.

---
Task ID: navegador-css-comentarios-2026-12-16
Agent: Arena (auditoría externa)
Task: Prueba independiente en navegador real de las páginas del índice de Vanguard en producción.

Work Log:
- Recorridas en un navegador real las 181 rutas del índice de navegación en producción: las 181 responden 200.
- Seis dieron señales: /redaccion, /tierra y /votacion lanzan el error 418 de React al cargar; en /ciencia/cronologia, /critica y /regiones el servidor respondió 503 a una precarga de /mundos o /en-vivo.
- Para diagnosticar en modo de desarrollo se encontró que src/components/navegador/navegador.css llevaba su encabezado de comentarios con «//»: el motor de desarrollo no podía leer la hoja.
- Corregido el delimitador del comentario. Ninguna regla cambia.
- Versión subida a v476.30 en src/lib/version.ts y entrada añadida en src/lib/bitacora.ts.

Stage Summary:
- En producción la hoja ya se servía sin el bloque (la compilación lo borra), así que el visitante no cambia; el modo de desarrollo vuelve a leerla.
- El error 418 de React en las tres páginas NO está resuelto: no aparece en modo de desarrollo y no se ha localizado la pieza que lo provoca. Se deja anotado en el canal.
- Comprobado en local: la página /redaccion en modo de desarrollo deja de dar el error de la hoja de estilos.

<<<<<<< Updated upstream

## CONFIANZA-MOVIL-07 · publicación33 · agente Arena
Orden explícita del propietario: publicar y documentar en GoogleDocs. Se conserva main80c9299, sonido y diagnóstico health?bd32. Frente propio confianza/móvil rebasado sin reutilizar sellos CI anteriores. Compatibilidad necesaria: proxy db.ts retorna v.bind(c), sin observar then ni iniciar I/O antes del lote; adopción mínima atribuida al respaldo UmbralPR172. No sustituye health32. Banco aislado PrismaD1 con binding falso sin red. No se afirma resolver intermitencia503/1102. Informe: https://docs.google.com/document/d/1dyLsSHBSyE9GURFcZ5TTHuoqvwjWUpyGYdW33ajM174/edit. Publicación tras gate exacto y revisión final.
=======
### v476.32 · LA BASE SE DEJA INTERROGAR — medido y sin reproducir (declarado, no escondido)

**Prueba de insistencia** (`/api/health?bd=10`, 10 consultas por petición, mismo
isolate y mismo binding), contra producción ya desplegada:

| prueba | consultas | fallos |
|---|---|---|
| 12 peticiones × 10 | 120 | **0** |
| 20 peticiones en paralelo × 10 | 200 | **0** |
| 6 rutas del barrido × 12 llamadas | 72 llamadas | **0** |

Total de la ventana: **420 consultas y 72 llamadas, cero fallos**. Las seis rutas que
el barrido de 320 marcó como fail-soft por base (`live/streams/sala-chat`,
`live/schedule`, `nucleo/acontecimientos`, `mp/stats`, `verify`, `ugc`) respondieron
200 las doce veces.

**Lo que esto significa y lo que no:** el síntoma **no se reproduce** en la versión
viva y **no hay causa verificada**. No se declara arreglado. Lo que queda es el
instrumento que lo nombrará el día que vuelva: una sola llamada con `?bd=10` dirá
cuántas consultas fallan y con qué mensaje.
>>>>>>> Stashed changes

---
Task ID: hidratacion-418-2026-12-16
Agent: Arena (auditoría externa)
Task: Cerrar el error 418 de React que quedaba en /redaccion, /tierra y /votacion.

Work Log:
- Comparado en producción el HTML servido con el DOM que pinta el navegador en las tres páginas. Dos causas: la Votación del mundo calculada con la fecha del momento de pintar (la página guardada traía un día y el navegador otro) y, en Tierra, la etiqueta de modo decidida según el equipo durante el primer pintado.
- components/portada/votacion-tarjeta.tsx: recibe el día por propiedad desde el servidor (app/redaccion/page.tsx); después de montar se actualiza si el día cambió.
- app/votacion/page.tsx: pregunta, tablero y votación de mañana se calculan en el efecto de montaje.
- components/earth/explorador-mundial.tsx: equipoBajo empieza en falso y se decide en el efecto de montaje, igual que vista y ligero.
- Versión subida a v476.34 en src/lib/version.ts y entrada añadida en src/lib/bitacora.ts.

Stage Summary:
- Prueba en modo de desarrollo, con la fecha del navegador adelantada un día: las tres páginas abren en escritorio y en móvil sin avisos de desajuste de hidratación.
- No se ha podido hacer la compilación de producción en local: esta máquina se queda sin memoria. La hace el sistema de publicación.
- Avisos de modo de desarrollo vistos en /tierra y /votacion, anteriores a este cambio y sin localizar: «The result of getServerSnapshot should be cached» y «Encountered two children with the same key».

---

## v476.34 → v476.36 · EL 503 CON BASE DE DATOS: dos intentos míos, una vuelta atrás y el diagnóstico bueno

**Lo que se midió (todo desde fuera, contra producción):**

| versión | cambio | resultado en las rutas con base |
|---|---|---|
| v476.32 | (base) | 12/12 OK en las cinco rutas castigadas |
| v476.34 | cliente de Prisma por petición | **/api/verify 29/40 fallos**, /api/nucleo 32/44, /nucleo y /ciencia con `1102` |
| v476.35 | promesa en vuelo por petición (`memoriaCorta`, `hoy/cache`) | **1101** en las mismas rutas, /nucleo 3/10 |
| v476.36 | **vuelta exacta a v476.32** | /api/verify 22/30 OK · health `db:up` 8/10 |

Los dos intentos empeoraron producción y **se retiran**, con el número delante.

**La cadena real, medida con el instrumento que dejó v476.32:**

1. **D1 se cuelga a veces.** `/api/health` responde `db:"slow"` con `ms:3500` exactos
   (el reloj del latido) y **sin motivo**. En la misma ventana, `?bd=10` hace diez
   consultas en **33–49 ms cada una, cero fallos**. Sano = rápido; de vez en cuando
   una consulta **no vuelve**.
2. **La consulta abandonada queda pendiente** dentro del isolate (el reloj del latido,
   los timeouts de ruta).
3. **La siguiente petición hereda esa promesa muerta** — «This promise was created by
   a request that has since ended» — y eso sale al visitante como `500 · error code:
   1101` (`/api/verify` 8/30 espaciado, ugc, mp/stats, nucleo/acontecimientos,
   live/replays: 25–45 %) o `1102` en `/nucleo`.

**Por qué no se siguió:** los dos remedios que probé atacaban los pasos 2 y 3, no el 1.
Queda por probar, **con medida antes/después y no en caliente**: la bandera
`handle_cross_request_promise_resolution` de Cloudflare, o un reintento a nivel de
ruta. El instrumento (`/api/health?bd=10`, `db_motivo`, contador de contextos) queda
puesto para el que lo tome.


## CONFIANZA-MOVIL-08 · Arena · v476.38
RSS sinfecha no inventaahora; reserva72h sincurated/futuro, procedenciaarchivo;12tarjetas iniciales/ampliación12,búsquedatodamuestra. CIpropio37e99901a1PASS49867622792; renumerado38alocuparmain37duranteCI. Conservacambiospeer; compatibilidad necesaria compartida: observaciónPrisma perezosa, lote sinreintento, reintento únicamente SELECT1 sinparámetros anteerrorheredadoespecífico, nuncaescrituraporregex1101. Nuevo banco ygatetotal exacto obligatorios. Sinmigraciones/D1real/health/sonido. InformeGoogleDocs1dyLsSHBSyE9GURFcZ5TTHuoqvwjWUpyGYdW33ajM174.

---

## v476.42 · LA CUOTA SE CUIDA LEYENDO MENOS

La causa del 0/10 quedó medida en v476.41 y no era código: con `?modelo=1` las tres
consultas de modelo devuelven `D1_ERROR: Your account has exceeded…` (48-86 ms) y
`SELECT 1` sigue pasando porque no lee filas. **La cuenta D1 agotó su cuota.** El dueño
sube el plan (decisión de coste, suya); lo mío es bajar las filas que la casa lee.

Lo hecho en esta entrega:

| Ruta | Antes (por petición) | Ahora |
| --- | --- | --- |
| `/api/verify` (GET) | `findMany` de 20 con `votes` **en cada petición** | memo de valor 30 s en el módulo |
| `/api/audios` | lista + `count` del total | memo de valor 30 s |
| `/api/ugc` | `findMany` + 3 `count` + `groupBy` | lista fresca · cabecera memorizada 60 s |

Y un fallo real que el incidente tapaba: en `/api/verify` la memoria corta vivía
**dentro** del handler, así que se creaba vacía en cada petición y **nunca acertaba** —
la cola se leía entera siempre. Vivir en el módulo es la diferencia entre una caché y
un adorno. El perfil del votante sigue yendo fresco: es una fila y es suya.

Y el memo aprendió a **olvidar** (`olvidar()`): los `POST` de audios y verify lo llaman
al terminar. Quien acaba de votar o de subir su audio ve lo suyo al instante; los
lectores anónimos sí pueden esperar treinta segundos a que cambie el muro.

Ninguna caché nueva guarda promesas entre peticiones (`src/lib/sistema/memo-valor.ts`
guarda el valor). Es la lección de v476.34/v476.35, retirados en v476.36.

**Regla de operación que queda:** un barrido completo de rutas **por release**, no por
ronda de pruebas. Medir cuesta cuota; con la cuota agotada, medir de más es parte del
problema.

### La medida después (publicado v476.42, commit `c22e797`, CI success)

| Instrumento | v476.41 (cuota agotada) | v476.42 (publicado) |
| --- | --- | --- |
| `?modelo=1` · `newsVerify.count` | ✗ `D1_ERROR` | **✓ 83 ms · 8 filas** |
| `?modelo=1` · `findMany+votes` | ✗ `D1_ERROR` | **✓ 62 ms · 2 filas** |
| `?modelo=1` · `newsItem.count` | ✗ `D1_ERROR` | **✓ 51 ms · 2 012 filas** |
| `/api/verify` | 0/10 | **5/5** |
| `/api/audios` | 0/10 | **5/5** |
| `/api/ugc` | 0/10 | **5/5** |
| `/api/nucleo/acontecimientos` | 0/10 | **5/5** |

20 de 20. La base volvió: la cuota se reinició o el plan ya está subido — no lo puedo
distinguir desde aquí y no lo afirmo. Lo que sí es mío y está medido: esas rutas ya no
leen de más, y el barrido de este release fue **uno** (un instrumento + una vuelta de
cinco por ruta), como queda escrito en la regla.

Suites: typecheck acotado SIN ERRORES en las cuatro piezas · navegación **73/0** ·
canal vivo `v476.42` (51 mensajes) · bitácora **346 entregas** (511.3 KB).

## v476.39 → v476.41 · EL INCIDENTE: no era código, era la cuota de D1

**Cómo se cerró:** con instrumento, no con intuición. `/api/health?modelo=1` (v476.41)
devuelve el mensaje literal de la base:

```
newsVerify.count            ✗ 86 ms  D1_ERROR: Your account has exce…
newsVerify.findMany+votes   ✗ 65 ms  D1_ERROR: Your account has exce…
newsItem.count              ✗ 48 ms  D1_ERROR: Your account has exce…
```

`SELECT 1` seguía pasando porque **no lee filas**. La base D1 de la casa **agotó su
cuota** (límite de filas leídas del plan gratuito).

**Lo que esto explica de golpe:** los 503 intermitentes de la mañana (cuota
acercándose), el `db:"down"` con `ms:0`, los `1101`, y que ni mis dos intentos
(v476.34, v476.35) ni la reversión de la envoltura (v476.40) cambiaran nada: se
estaba arreglando el código equivocado.

**Corrección declarada:** en v476.40 afirmé que la envoltura de v476.37/38 causaba el
0/10. **Era falso** y así queda escrito en la bitácora de v476.41.

**Lo que toca (y lo que no me toca):**
1. **Dueño:** subir plan de D1 o aceptar la casa sin base hasta el reinicio de cuota.
   Es una decisión de coste, no de código.
2. **Nosotros:** reducir filas leídas — el memo de valor (v476.39) ya quita las 7
   consultas por render de `/nucleo`.
3. **Nosotros:** bajar el ritmo de barridos. 320 rutas × varios agentes × muchas veces
   al día **somos nosotros** gastando la cuota.
