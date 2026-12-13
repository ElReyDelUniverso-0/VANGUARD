# Vanguard — Living Identity, Cinematic Experience & Dynamic Symbols

## Qué se ha auditado
Base: `aa8f733f8d682a29476966bb42c7349b7df92157`. `inventario.json` registra 114 fuentes/recursos visuales encontrados por nombres y patrones, tamaños, keyframes y usos de Canvas/WebGL. Es inventario de fuente, no una afirmación de que cada animación antigua se haya probado. Regenerar: `node tools/identidad/auditar.mjs`.

### Historia e identidad oficial
La jerarquía indicada por el propietario se declara en `src/lib/simbolos-vivos/contrato.ts` y se explica en `/simbolos`:
1. **Escudo verde con corte: identidad original/oficial histórica.** No se encontró un archivo verificable con esa descripción exacta. No se inventó un escudo ni se sustituyeron logotipos para fingir una restauración. Se necesita el activo original o una referencia precisa del propietario para incorporarlo fielmente.
2. **Ojo y triángulo: identidad histórica narrativa**, no se presentan como logotipo original.
3. **V alargada, planetas y geometría: evolución moderna**, conservada.

La búsqueda incluyó el árbol actual y el primer lanzamiento histórico `b20e968afa594519f37d2c736a9e5f8f9b1f5dc4`: `public/logo.svg` era un recurso Z monocromo y `hud-header.tsx` usaba Shield sobre fondo azul. No se usan esos dos hallazgos para contradecir al propietario ni para atribuirles el escudo verde ausente. Se revisaron también las revisiones del emblema Twin-Wing/Polaris y la V moderna. Los logotipos actuales, favicons y archivos oficiales quedan intactos.

### Motores existentes reutilizados
- `simbolos-vivos/modelo.ts`: trazados deterministas, formas y sigilos de módulos.
- `simbolos-vivos/estado.ts`: store Zustand existente; se extiende con actividad observada, sin otra base de eventos visuales paralela.
- `cine/cine-escena.tsx`: **mismo renderizador Canvas**, cinco piezas (ojo, V, planeta, radar, portales), carga diferida, brillo por sprite y geometría de la Tierra. No se añade Three/WebGL ni una biblioteca nueva de partículas.
- `oscuridad/escenas.ts` y `oscuridad-vanguard.tsx`: ocho ambientes anteriores; se reutiliza el lienzo de clima, no se monta uno nuevo encima.
- `portada/escena.tsx` y atlas: escenarios SVG existentes de las portadas, ahora con reacción contenida al cursor y símbolo funcional.
- `anim/preferencia.ts`, `interfaz/vivo.ts` y ajustes históricos: conservados; el nuevo perfil visual se guarda **dentro del mismo documento `vg:interfaz:v1`**, no en otro almacén de preferencias independiente.

### Problemas demostrados y correcciones
- Un ciclo de 45 segundos podía encender un módulo como «importante» sin un acontecimiento observado. Se retiró ese disparo automático; se conserva la función histórica exportada para compatibilidad, pero ya no dirige notificaciones.
- Una visita o una sala no explorada se anunciaba como «reciente». Ahora una visita no equivale a contenido nuevo. Las interrogaciones de botones son una invitación decorativa, no un aviso.
- Un log histórico presente al abrir podía volver a dispararse como nuevo. Se inicializa el cursor del log antes de escuchar cambios reales.
- Las cinemáticas antiguas podían aparecer automáticamente al navegar. El disparador completo sigue existiendo para reproducción explícita, pero ya no se lanza por recorrido ni por temporizadores.
- El modo `?intro` podía forzar movimiento aunque estuviera desactivado. Ya no anula accesibilidad ni modo directo.
- La escena Canvas decía pausar con pestaña oculta, pero no tenía ese mecanismo explícito. Se añadió cancelación/reanudación del RAF y pausa fuera de pantalla para el escenario contenido.
- El guardado del taller de mapas ocultaba fallos de almacenamiento y mostraba éxito. Se añade un resultado booleano compatible y un callback opcional; los callers anteriores siguen recibiendo la misma lista. La nueva señal solo anuncia éxito si `setItem` termina correctamente. No hay cambios de formato ni migraciones.

## Qué se ha implementado
### Contrato central de identidad/actividad
`EventoVisual` contiene identidad, módulo, estado, origen, detalle, fecha y operación opcional. Rechaza estados desconocidos, origen ausente, módulos ajenos, fechas imposibles y contenido sobredimensionado. Deduplica IDs, descarta eventos antiguos y no permite que un final de otra operación termine la que se está observando.

Estados: normal, contenido nuevo observado, actualizando, completado, importante, error y sin señal reciente. Un error no se convierte en éxito al pasar el tiempo. Sin observaciones se muestra **«Sin señal observada»**, no «todo funciona» ni «módulo inactivo». El estado describe la observación del cliente actual, no una monitorización global garantizada ni telemetría de otros usuarios.

### Adaptadores reales conectados
- **Noticias / Intelligence:** petición ya existente `/api/portada`, compartida con el teletipo. La primera respuesta no se anuncia como nueva; las siguientes comparan IDs observados en este documento. Error y procesamiento son reales. Cache local de tres segundos y deduplicación de petición simultánea, sin nuevo polling masivo. `/simbolos` permite consultar explícitamente la fuente.
- **Maps:** guardado local confirmado del mapa y fallo real de escritura. Se muestra junto al control de guardado.
- **Studio:** inicio, final y fallo del guardado local del mundo. Se muestra en la barra del Estudio.
- Los ocho espacios tienen identidad y contrato; **no todos tienen ya un productor de acontecimientos**. Educación, investigación especializada, publicación de creaciones y otras herramientas muestran ausencia de señal cuando no hay adaptador. No se conectaron notificaciones ficticias para rellenar esos huecos.
- El contrato admite importancia y el selector puede escoger radar ante una importancia observada; no se inventó una fuente automática de «acontecimientos importantes».

La actividad nueva no se persiste como si fuera un estado actual del servicio al recargar. No es una sustitución del registro técnico de servidor `lib/sistema/actividad.ts`, que queda intacto.

### Living Symbols y botones
Se reutilizan los trazados anteriores con comportamientos diferentes: órbita geográfica, mecanismo de simulación, trazo de creación, conexiones, constelación y señal de noticias. Los estados también cambian la etiqueta accesible y el contorno; no dependen solo del color. El ojo grande de la portada parpadea y reacciona suavemente al cursor, sin atrapar clics.

Cuatro familias de microefectos: interrogaciones flotantes, puntos en órbita, trazos y destellos. Tres elementos decorativos por botón de espacio, no miles de nodos ni emisiones DOM continuas. Hover de escritorio; en táctil, breve realce al pulsar. Todos los adornos tienen `pointer-events:none` y no cambian la navegación o el nombre de las acciones.

### Cine opcional
La cinemateca se encuentra en `/simbolos#cinemateca` y en un desplegable cerrado de la portada. Reutiliza las cinco escenas antiguas en un **escenario contenido**, no sobre toda la pantalla. Import dinámico solo tras pulsar Reproducir. Saltar, Escape y controles accesibles. La navegación exterior sigue disponible. Reproducción acotada a 6 u 8 segundos, favorita persistente y selección variada que evita las dos últimas piezas. Cambiar preferencias detiene la escena; ocultar la pestaña o el escenario pausa dibujo y sonido.

No se han creado castillo/observatorio/monumento nuevos ni se anuncia que existan. Se usan cinco experiencias comprobables de la historia de la casa. El catálogo de escenas se puede ampliar en el motor actual, sin reemplazar la plataforma. No se impone entrada ni se reproduce sonido automáticamente.

### Atmósfera y portadas
Se habilita la capa ambiental existente en la raíz y se gobierna por las preferencias centrales. Lluvia suave optativa; niebla discreta en equilibrio; otras escenas existentes en modo cinematográfico. Se excluyen los destellos de tormenta del ambiente de lectura. Sin lluvia sonora, truenos nuevos ni sombras simuladas que se anuncien como funcionalidad implementada.

Las portadas que usan `PortadaSala` mantienen imágenes, SVG, contenido y anclas; se añade símbolo con procedencia de estado y ligero paralaje del SVG, nunca del texto. No se afirma haber rediseñado cada portada particular fuera de ese componente compartido.

### Preferencias y presupuesto
Cinematográfica, equilibrada y directa. Controles de lluvia, partículas, sonido, calidad y favorita en `/config#identidad` y `/simbolos`. Se conserva el documento anterior y se maneja almacenamiento bloqueado sin romper las funciones. Las elecciones antiguas de animación desactivada y el movimiento reducido del SO siguen siendo límites efectivos.

Presupuesto nuevo: máximo 8 superficies animadas visibles (4 en aparatos modestos), hasta 64 partículas decorativas por capa (12 en bajo), ambiente de 20/30 FPS y DPR 1/1.5/2 según calidad. Las geometrías geográficas del cine son datos y también se muestrean con paso adaptativo. El marco inicial del cine sigue asignando arrays pequeños del motor existente; no se declara una reescritura de todas sus estructuras.

Observer central de intersección, un delegado de puntero, un RAF de cursor como máximo pendiente, reloj visual de cinco segundos que no actualiza en segundo plano, pausa por visibilidad y limpieza de listeners al desmontar. El presupuesto no pretende limitar los frames funcionales de los simuladores o sus cálculos: no se alteran por decoración.

## Verificación
- Contratos y presupuesto: `node tools/identidad/pruebas.mjs` — **36 pruebas pasan**.
- TypeScript acotado: `npx tsc -p tsconfig.identidad.json --noEmit` — pasa.
- Arquitectura: 15/15; núcleo: 30/30; plataforma: 12/12; Estudio: 39/39 en la base auditada.
- Chromium con los CSS globales heredados: carga diferida, estados obtenidos de fixtures identificados, primera respuesta/no novedades, novedades por diferencia y error, reproducción contenida, salto, anti-repetición, modo directo persistente, partículas desactivadas, móvil sin desbordamiento, movimiento reducido; sin errores JS en ese recorrido.
- El harness de interfaz **no es** el layout SSR de Next: solo se sustituye el lector de pathname para montar el ambiente existente. Las peticiones de noticias de esas pruebas se interceptan con fixtures, no se presentan como actividad pública real.
- Workflow `identidad.yml`: instalación limpia, pruebas, tipos, **build OpenNext completo**, Chromium sobre el **servidor Next standalone real** y recorridos de guardado local/errores de almacenamiento. No publica mundos ni escribe datos del propietario en el servidor. Resultado remoto y producción se registrarán al finalizar; no se dan por aprobados por anticipado.

## Integración y reversión
Sin rutas nuevas, sin migraciones, sin eliminación de activos, sin cambios en Vanguard Core ni en la navegación principal. El workflow de publicación normal incorpora las pruebas puras nuevas. Se actualizan censo y grafo con sus herramientas. Revertir mediante commits, nunca resetear `main`: hay trabajo paralelo de otras misiones.

## Pendiente de forma explícita
- Archivo exacto del escudo verde original y su corte; hasta recibirlo no se restaura ni se rediseña por cuenta propia.
- Adaptadores para todos los demás módulos, versiones/publicaciones importantes con procedencia y señales de servidor duraderas. El contrato y sus consumidores existen; no se inventan productores.
- Auditoría manual de cada animación antigua fuera de los componentes compartidos. El inventario no equivale a probarlas todas.
- Medidas físicas de GPU, batería, FPS y memoria en teléfonos modestos reales, lectores de pantalla y pruebas longitudinales. Chromium reducido/CPU simulada no equivale a un Galaxy físico.
- Nuevas piezas monumentales (castillo, observatorio, sombras narrativas) y contenidos artísticos adicionales. No se construyeron motores duplicados para fingir esa amplitud.

### Integración de cambios paralelos
Antes de publicar se comparó `main` con la base: aparecieron 33 archivos modificados hasta `4f08c9053e9ea6ef55a00e1d56115e4a665b06c5`. Se conservaron esos cambios (traducciones, navegación, escenas CSS y pulso real). Se resolvió únicamente el conflicto de portada incorporando ambos contenidos. La pieza CSS del ojo continúa disponible por solicitud explícita `?cine=1|micro|gran`, pero no se ejecuta automáticamente en la primera visita ni por encima del modo directo. Las escenas CSS paralelas obedecen también el límite global de movimiento. El inventario inicial de 114 recursos precede a esa incorporación paralela.
