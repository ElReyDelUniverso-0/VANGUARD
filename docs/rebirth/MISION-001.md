# MISIÓN 001 — Vanguard Rebirth

## Alcance y evidencia
Base inicial revisada: `5ce6a5cc4a3ebc970296b3b164b903a8e91d2297`. Cambios concurrentes integrados de forma no destructiva hasta `c1618e7c47f71c32ae70051cce754bcd7bf5243d` de `ElReyDelUniverso-0/VANGUARD`.
Esta entrega implementa la **capa de entrada e integración del universo**, no certifica ni reconstruye internamente los cientos de sistemas anteriores. No se han borrado módulos, datos ni APIs. No se han añadido servicios de pago, dependencias ni credenciales.

## 1. Auditoría reproducible
- `inventario.json`: todas las páginas y archivos de endpoint, sus imports y los hosts referenciados en `src`. Regenerar: `node tools/rebirth/auditar.mjs`.
- El censo normalizado de arquitectura, regenerado con sus herramientas, al cierre registra **219 páginas**, mantiene **148 rutas API** (incluye rutas especiales) y no encuentra páginas huérfanas. Los 149 archivos `route.*` del inventario no equivalen a 149 API únicas: incluye endpoints especiales y variantes de archivo. Las cifras no son intercambiables.
- Catálogo de experiencia: **152 entradas** desde `src/lib/mi-universo/catalogo.ts`, deduplicadas por ruta por el registro existente; todas coinciden con rutas del censo, incluidas rutas dinámicas. La entrada `/` no se muestra como destino dentro de sí misma.
- El inventario registra **386 hosts citados**, no 383 servicios activos. Incluye fuentes, enlaces y proveedores. No se enviaron consultas de pago ni se probaron credenciales de cada integración.

### Tecnologías y servicios
- Next.js 16.4.6, React 19, TypeScript, Tailwind y componentes Radix/shadcn.
- Three.js 0.185.1, Globe.gl 2.x, MapLibre 6.x, d3-geo/topojson y world-atlas. Existe agrupación webpack de la familia Three para reducir duplicación de chunks.
- Prisma 6.x: SQLite en Node; adaptador D1 para Cloudflare. Socket.io y un mini-servicio requieren entorno apropiado; presencia de código no certifica soporte de sockets persistentes en Workers.
- Producción real: Cloudflare Workers + OpenNext; construcción/publicación desde GitHub Actions. No se ha migrado a Vercel.
- Fuentes referenciadas: GDELT, RSS internacionales, USGS, NASA EONET, NOAA, Open-Meteo, World Bank, Wikimedia, ADS-B, mercados. Disponibilidad, caché, cuotas, frescura y secretos se deben verificar por proveedor.
- IA/voz: referencias a varios proveedores; la prueba existente de plataforma falla en la coherencia proveedor/cliente. No se anuncia una IA funcional por tener una referencia en el código.

### Sistemas existentes conservados
| Capacidad | Sistemas reales reutilizados | Límite de esta entrega |
|---|---|---|
| Explore | `/descubrir`, `/mundos`, `/conocimiento`, `/academia`, `/ciencia` | No se revisó cada artículo ni fuente |
| Creator | `/taller`, `/cuaderno`, `/creadores/publicar` | Taller ya declara exportación de HTML, juegos de preguntas y piezas; no se anuncia un editor universal de mundos |
| Studio | `/estudio`, `/motores`, `/escenarios`, `/teatro-3d`, salas de `/cuartel` | Estudio concurrente integrado: tablero, objetos, bloques y publicación como datos validados; no se certifica publicación en producción |
| Maps | `/mapas`, `/mapas/taller`, `/mundo`, `/atlas` | Mapas anteriores conservados; no se midió FPS en dispositivos físicos |
| Community | `/creadores`, perfiles, comentarios, votación | No se ejecutaron publicaciones ni acciones de moderación en producción |
| Intelligence | `/investigacion`, `/inteligencia`, `/en-vivo`, fuentes y datos | No se certifica disponibilidad ni frescura de cada proveedor |
| Assets | `/galeria`, `/armeria`, `/colecciones`, herramientas | Galerías y referencias, no una biblioteca nueva de assets 3D con licencias universales |
| Exchange | `/estudio/galeria`, `/mercado`, obras y colecciones de creadores | Descubrir/compartir; no se ha creado compraventa, pagos ni promesas de transacciones |

### Duplicación y deuda detectadas
1. Capas de entrada simultáneas: intro, cortina, puerta de mundos y navegación contextual. Se retiran del montaje **solo en la nueva raíz**, mediante un guard explícito; se conservan en las demás rutas.
2. Varias taxonomías: módulos históricos, once espacios de trabajo, constelaciones y catálogos. Rebirth agrega una taxonomía de experiencia sobre el catálogo existente, sin crear una segunda base de herramientas.
3. Hay cabeceras propias de algunas páginas (por ejemplo `/motores`) además de la carcasa global. No se quitaron sin probar cada módulo. La nueva raíz sí tiene una única cabecera.
4. Dos archivos de configuración OpenNext (`open-next.config.ts` y `opennext.config.ts`) declaran estrategias distintas de caché. Se documenta la divergencia; no se cambia almacenamiento durante un rediseño visual.
5. El build global ya desactiva validación TypeScript interna de Next; `npm run build` ejecuta `tsc` antes. La compilación completa y su éxito remoto son compuerta de integración, no se sustituyen por el chequeo acotado.
6. Durante la intervención avanzó `main` con tres commits de otra línea de trabajo: novedades de fuentes/IA y El Estudio. Se detuvo el primer intento de publicar, se incorporaron esos archivos y se regeneró el censo. Estudio y galería se añadieron al registro de navegación existente para que entren automáticamente al catálogo. No se sobrescribieron esos trabajos.
7. Instrumentación: webpack intentaba resolver `fs` en Edge. Se cambió el guard a una rama positiva `NEXT_RUNTIME === 'nodejs'`, permitiendo eliminar imports Node en compilación Edge. Es un ajuste técnico puntual y reversible.

## 2. Arquitectura implementada
- `/`: nueva portada estática Next, con ojo vectorial de bajo coste y profundidad visual CSS. No carga un motor WebGL en la entrada. Los motores 3D reales se abren bajo demanda en sus rutas originales.
- `/redaccion`: portada periodística anterior conservada completa, con canonical propio. Es la única ruta nueva.
- `src/lib/rebirth/espacios.ts`: ocho espacios, metadatos y clasificación por prefijo más largo; solo referencias a rutas existentes. Las rutas no clasificadas quedan accesibles en Explore, no se ocultan.
- `RebirthHome` recibe el catálogo serializable del servidor. No copia herramientas ni consulta APIs en el render inicial.
- Filtros compartibles `/?espacio=maps#descubrir`, recarga y botón Atrás. Catálogo progresivo en bloques de doce, selección inicial de destinos representativos.
- Buscador: filtro inmediato del catálogo + formulario GET al **buscador único existente** `/buscar?q=…`. Se añadió lectura de `q` a ese buscador; no se creó otro servicio de búsqueda.
- Favoritos: `localStorage`, clave versionada `vanguard.rebirth.favoritos.v1`, validación contra el catálogo, lectura/escritura protegida, respuesta visible a errores. No finge sincronización de cuenta. Mi universo mantiene su almacenamiento/exportación anterior.
- Navegación de ocho espacios integrada en la carcasa de los módulos; volver al universo es un enlace normal, sin bloqueo cinematográfico.
- Perfil, herramientas, novedades, comunidad, publicación y mundos conectados a sus implementaciones anteriores.

## 3. Diseño y accesibilidad
Identidad obsidiana/ámbar, ojo clásico visible y no modal, tarjetas con nombres y descripciones, destinos reales y estados vacíos. Diseño 4/2 columnas para espacios y 3/2/1 para destinos. Interacciones nativas con teclado, `aria-pressed`, etiquetas de búsqueda, mensajes de estado y foco visible. `prefers-reduced-motion` desactiva transiciones. No hay autoplay de sonido, números de usuarios ficticios ni distintivos «nuevo» sin evidencia.

## 4. Pruebas ejecutadas localmente
- Arquitectura: **15 pasan / 0 fallan**, censo y grafo regenerados.
- Núcleo: **30 pasan / 0 fallan**.
- TypeScript acotado (`tsconfig.rebirth.json`): pasa.
- Estudio concurrente: **38 pasan / 0 fallan** (suite existente, no creada por esta misión).
- Plataforma: inicialmente **11 pasan / 1 falla**. Tras integrar el arreglo concurrente de `main`, **12 pasan / 0 fallan**. El arreglo no es obra de esta misión y no se presenta como tal.
- Navegador Chromium, **harness aislado del componente real**, 1440×1000 y 390×844: carga, ocho espacios, doce destinos iniciales, filtro Maps, filtro persistente al recargar, favorito persistente, vista de guardados, búsqueda sin resultados, contrato GET `/buscar`, sin desbordamiento horizontal móvil ni errores JS. Este harness no valida SSR/hidratación del layout global Next ni servicios de producción.
- Se intentó ejecutar Next completo: la compilación local agotó los recursos del contenedor de 2 GB. El chequeo global de tipos también agotó memoria. **No se declara build local completo aprobado.**
- Workflow `rebirth.yml`: instalación limpia, pruebas existentes, tipos Rebirth y compilación OpenNext completa en runner GitHub. No publica ni recibe secretos. La portada Redacción queda excluida de la carcasa duplicada y recibe el mismo acceso a los ocho espacios.
- El workflow normal de `main` sigue siendo la vía de publicación.

## 5. Integración, despliegue y reversión
1. Revisar rama `rebirth/mission-001` y resultado del workflow Rebirth.
2. No integrar si build o pruebas fallan. Resolver fallos demostrados; no omitir validaciones.
3. Integrar PR a `main` solo tras validación. `cloudflare.yml` construye y despliega con secretos ya configurados, conservando D1 y configuración de Worker.
4. Comprobar en producción `/`, `/redaccion`, `/buscar?q=mapa`, `/taller`, `/mapas`, `/creadores`, `/perfil`, flujo de favoritos y vuelta desde módulos. 200 HTTP no equivale a que todas sus funciones estén sanas.
5. Reversión: revertir el commit/merge de la misión y volver a ejecutar el despliegue normal. No hay migraciones de datos ni cambios destructivos. Favoritos locales nuevos pueden permanecer sin afectar las herramientas previas.

## 6. Siguiente fase necesaria
- Validación real SSR, WebGL, teclado/lector de pantalla, Android/iOS y rendimiento con conexión lenta.
- Pruebas autenticadas de crear → guardar → publicar → descubrir → reutilizar, con usuario de prueba y datos reversibles.
- Verificación de esquema Prisma/D1 y persistencia por cuenta antes de sincronizar favoritos.
- Unificación progresiva de cabeceras internas, cachés OpenNext y clasificación de las rutas que hoy caen en Explore.
- Definir contrato de proyecto/asset compartido entre Taller, mapas y creadores. Esta entrega conecta entradas; no inventa interoperabilidad de formatos que aún no se haya implementado.

### Deuda explícita: favoritos históricos
La casa ya tiene almacenes anteriores (`vg171-favoritos`, `vx421-vida-favoritos`) con identidades de módulos/salas. La biblioteca Rebirth guarda rutas del catálogo en su clave versionada; todavía no migra ni sincroniza aquellas estrellas. No se borraron esos datos. Unificar identidades y migrar de forma reversible es trabajo pendiente, no una capacidad declarada de esta entrega.

### Verificación de integración visual
Al probar la interfaz con las 13 hojas CSS globales de producción se detectó que el suelo tipográfico anterior reducía los énfasis del título a 12 px y forzaba mayúsculas. Los estilos nuevos se aíslan bajo `#vanguard-rebirth` y el énfasis hereda el tamaño del titular. Repetidos recorridos de escritorio/móvil con CSS heredado: pasan, sin desbordamiento. Compilación OpenNext completa aprobada en runs 49143895995 y 49144590064. PR #149 integrado; publicación por workflow de main.
