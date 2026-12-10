# Fuentes conectables y métricas honestas · entrega de rama

**Fecha de la tarea: 2026-11-18.**
**Rama:** `agente/arena-fuentes-convergencia`
**Base revisada:** `d11f8a53` (`main` al iniciar esta implementación).
**Estado:** código y QA locales; publicación no confirmada. El integrador conserva la responsabilidad de revisar, fusionar y desplegar a Cloudflare.

## Cambios que sí están implementados

### 1. Explorador dentro de `/herramientas`

Sustituye el bloque estático de seis fuentes pendientes, sin añadir un módulo principal ni crear una lista paralela de APIs:

- Reutiliza identidad y endpoint de `ESPERAN_LLAVE` del catálogo existente.
- Búsqueda literal, sin distinción de tildes o mayúsculas, y filtros combinables por tema y modalidad de acceso. Cuenta y estado vacío reales; restablecimiento de filtros.
- Fichas de UCDP, ReliefWeb, ACLED, NASA FIRMS, Cloudflare Radar y OpenSky con límites y requisitos desplegables.
- Todas se identifican como **documentadas, sin conector activo en esta sección**. No se comprueban cuentas ni variables de entorno en el navegador, no se consultan esas seis APIs y no se solicitan secretos.
- Rutas relacionadas internas, con advertencia de que abrir una sala no prueba integración de esa fuente.
- **33 claves en los ocho idiomas**, conectadas al `useT` y al store de idioma reales de Vanguard. La traducción del contenido anterior del resto de `/herramientas` no se completa en esta tarea.
- Navegación por teclado y CSS acotado al explorador, sin animaciones continuas ni imágenes nuevas.
- Los endpoints de las diez fuentes abiertas se pueden inspeccionar en desplegables sin abandonar Vanguard; se retiran esos enlaces externos de salida, no los proveedores.

### 2. Catálogo corregido, sin activar proveedores

- ACLED: endpoint documentado `https://acleddata.com/api/acled/read`; configuración propuesta `ACLED_ACCESS_TOKEN` para el acceso programático OAuth. Se elimina la descripción de acceso gratuito académico como si fuera universal y se remite al EULA.
- UCDP: versión explícita 26.1 en la ficha; conserva el nombre de configuración local `UCDP_ACCESS_TOKEN`. El proveedor documenta cabecera `x-ucdp-access-token`. CC BY 4.0 se refiere al dataset; el acceso API requiere token.
- OpenSky: se documentan **client ID y client secret**, no una sola variable incompleta. Se declara cobertura parcial y revisión de condiciones.
- ReliefWeb: `appname` aprobado, no una clave inventada. NASA FIRMS y Radar: permisos/condiciones pendientes, sin números simulados.

Estos cambios son de catálogo e interfaz de requisitos. **No hay adaptadores autenticados nuevos, intercambio OAuth, sincronización ni ampliación automática de cobertura.** Una variable de entorno no activa una integración.

### 3. Corrección del recomendador existente

`algoritmo-feed.ts` ya no fabrica `vistas × 9000` milisegundos cuando falta la estancia. Tampoco reemplaza ceros explícitos por un alias positivo mediante `||`.

- Ausente e inválido → `undefined` para las métricas opcionales.
- Cero observado → cero, preservado mediante `??`.
- Valores negativos, booleanos, vacíos y no finitos → no se aceptan como medidas.
- Estancia desconocida → el motor usa su prior existente de 0,35, declarado como estimación; no la convierte en cero observado.
- Estancia auténtica → sigue influyendo en el cálculo.

Se mantiene el motor de preferencias, exploración, diversidad y memoria local existente. **No se afirma superioridad sobre TikTok ni hay un nuevo agregador universal de noticias.** El prior y la duración de respaldo son estimaciones explícitas del modelo, no mediciones de usuarios.

### 4. Frescura de la página sin promesas falsas

Se añade la hora de generación de la página en UTC y se distingue de la fecha de observación de cada dato. Se retiran afirmaciones de «fuentes vivas ahora» y de reconstrucción garantizada cada dos horas.

Se conserva `revalidate = false` en la página y **no se modifica la caché compartida**. El build aislado evidencia un matiz importante: los fetch existentes con `revalidate: 900` hacen que Next anote la ruta estática con revalidación de 15 minutos. No equivale a un cron garantizado ni a CPU cero en el Worker. No se cambian `next.config`, el workflow, el mapa, almacenamiento o BD.

## Pruebas ejecutadas

| Suite | Resultado | Alcance |
|---|---:|---|
| `tools/fuentes/probar.cjs` | 34 comprobaciones aprobadas | Catálogo, consistencia, rutas internas existentes, ocho diccionarios, filtros y métricas reales/ausentes/cero. Sin red. |
| `tools/para-ti/probar.mts` existente | 47 comprobaciones, 0 fallos | Regresión del motor real: aprendizaje, orden, exploración, diversidad, memoria y adaptador. |
| `tools/fuentes/qa-navegador.cjs` | 18 comprobaciones aprobadas | Componentes y store reales en Chromium, ocho idiomas, teclado, filtros, detalles, vacíos, móvil/escritorio y errores de JS/red. |
| Misma suite sobre página compilada | 17 comprobaciones aprobadas | Página real de `/herramientas` bajo envoltorio Next aislado, hidratación sin errores, flujo funcional y seis GET 200. No repite el selector de idiomas del laboratorio. |
| Typecheck acotado | Aprobado | Catálogo, idiomas, componente, página, adaptador y motor, con sus imports reales. |
| Build Next aislado | Aprobado | Next 16.4.6, webpack, compilación optimizada y tipos. Layout mínimo, no aplicación global. |

Son **116 ejecuciones de comprobaciones entre las cuatro suites**, con repetición deliberada entre laboratorio y Next. No se presentan como 116 casos independientes. Evidencias JSON y capturas en `docs/fuentes/evidencia/`.

axe no detectó infracciones automáticas WCAG A/AA en el explorador; no es una certificación manual completa. Se comprobó ausencia de desbordamiento del explorador a 320, 390, 768 y 1440 px. No se certifican aquí Safari, Firefox, todos los módulos ni los flujos autenticados de los proveedores.

### Fallos encontrados y corregidos

- Las etiquetas que envolvían un `<select>` incluían el texto de opciones en su nombre accesible para la prueba: se separaron etiquetas y controles, conservando su asociación explícita.
- La primera integración de desplegables de endpoints dentro de un `<p>` provocó un error de hidratación React #418. Se corrigió el contenedor a HTML de flujo válido y se repitió el build y toda la suite compilada, sin errores JS.

## Repetir el QA

Dependencias de producto instaladas según el lockfile del proyecto y herramientas opcionales `esbuild`, `playwright`, `@axe-core/playwright` disponibles mediante `NODE_PATH`. No se añaden al producto. En esta caja se reutilizaron dependencias ya instaladas del repo anterior, sin modificar manifests/lockfiles. CI debe reinstalar desde el lockfile vigente.

```sh
node tools/fuentes/probar.cjs
node tools/tsc-acotado.mjs fuentes \
  --extra src/lib/fuentes/idiomas.ts \
  --extra src/lib/fuentes/catalogo.ts \
  --extra src/components/fuentes/explorador.tsx \
  --extra src/app/herramientas/page.tsx \
  --extra src/lib/algoritmo-feed.ts \
  --extra src/lib/para-ti/motor.ts
node tools/fuentes/preparar-qa.cjs
python -m http.server 3004 --bind 0.0.0.0 --directory .cache/fuentes-lab
# Otra terminal, con el mismo NODE_PATH:
node tools/fuentes/qa-navegador.cjs
```

Build y prueba de página aislada:

```sh
(cd .cache/fuentes-next && NEXT_TELEMETRY_DISABLED=1 NODE_OPTIONS=--max-old-space-size=650 ../../node_modules/.bin/next build --webpack)
(cd .cache/fuentes-next && ../../node_modules/.bin/next start --hostname 0.0.0.0 --port 3005)
FUENTES_URL=http://127.0.0.1:3005 FUENTES_COMPILADO=1 node tools/fuentes/qa-navegador.cjs
```

La suite existente de algoritmo puede ejecutarse con `tsx tools/para-ti/probar.mts`. En esta caja se compiló el mismo archivo real con esbuild para Node y se ejecutó sin mocks ni red. No se cambia el script original para hacerlo pasar.

## Lo pendiente antes de producción

- No hay aprobación del typecheck global ni del build global OpenNext para este commit. El historial de esta caja de 2 GB ya documenta agotamiento de recursos al intentar verificaciones globales; el build de sección no las sustituye.
- Integración con los cambios que puedan haber entrado después de `d11f8a53`, revisión del layout global y medición del bundle completo.
- Reinstalación de dependencias desde el lockfile en CI, build global y pruebas de integración del flujo Para ti en la aplicación completa.
- Cuentas, aprobación y licencia de cada nueva integración real: siguen pendientes. No se piden ni se exponen claves privadas en UI.
- Subida remota autorizada de la rama propia, merge por integrador, Actions exitoso y despliegue Cloudflare. No Vercel, no force-push main.
- Para anunciar producción: seis GET 200 sin 503/1102 por cada ruta exigida (`/`, `/guerra-hoy`, `/conflictos`, `/zona-cero`, `/mundo`, `/mercado`, `/radio`), además de `/herramientas` y prueba del nuevo explorador en el Worker.

**Acceso comprobado durante la tarea:** el intento de push en modo comprobación fue rechazado por falta de autenticación (`unable to get password from user`). No se afirma que haya una rama remota nueva, Actions de esta entrega o un despliegue exitoso.

## Documentación primaria usada

- UCDP: https://ucdp.uu.se/apidocs/ y https://ucdp.uu.se/downloads/
- ReliefWeb: https://apidoc.reliefweb.int/
- ACLED: https://acleddata.com/api-documentation/getting-started
- NASA FIRMS: https://firms.modaps.eosdis.nasa.gov/api/
- Cloudflare Radar: https://developers.cloudflare.com/api/radar/annotations/outages/methods/list/
- OpenSky: https://openskynetwork.github.io/opensky-api/rest.html

Consultar documentación no prueba que una cuenta tenga acceso. El catálogo no reproduce código, diseño ni datasets de esos proveedores.

Al terminar el QA, main se observó en `27103f85129e538331eff43df713286469e5ef57`, posterior a la base. No se sobrescribieron sus cambios de cabecera, mapa, finanzas, catálogo o versión. Hay cambios compartidos de bitácora: el integrador debe conservar ambas entradas. La validación aislada no certifica ese main más reciente.
