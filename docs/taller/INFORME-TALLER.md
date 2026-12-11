# El Taller · creación dentro de VANGUARD

## Qué se entrega

Una **sección de creación en `/taller`**, no un quinto módulo principal. Vive dentro de **La casa**, con acceso destacado, y tiene una entrada desde La Forja. Conserva los editores anteriores.

No es un catálogo de botones: incluye un editor funcional de proyectos mixtos. Un proyecto admite hasta **24 piezas** de distintos tipos, con edición, prueba y exportación en el navegador. La biblioteca permite hasta **12 proyectos locales**. No se incluyen proyectos ficticios preguardados; los textos iniciales son indicaciones editables, no contenido supuestamente creado por IA.

### Capacidades reales

| Creación | Qué produce ahora | Límite declarado en la interfaz |
|---|---|---|
| Portada | Composición tipográfica con título, texto, color e imagen propia opcional; SVG y PNG 1280 × 720 | No generación fotográfica por IA ni editor vectorial libre |
| Personaje | Ficha con descripción y avatar vectorial o retrato propio, editable en color y texto | No modelo 3D, rig ni personaje con inteligencia autónoma |
| Módulo / experiencia | Proyecto multipieza navegable en HTML, con vínculos internos definidos por el autor | No instala rutas o código en producción; valida sintaxis de rutas, no su existencia |
| Herramienta | Calculadora de dos entradas: suma, media o producto; funciona en la vista de prueba y HTML exportado | No ejecuta fórmulas o código arbitrario |
| Videojuego | Preguntas de cuatro opciones con verificación de respuesta, combinables en un proyecto | No editor de videojuegos 3D ni motor de física; no sustituye otros motores existentes |
| Vídeo | Secuencia de piezas con duración por escena, grabada realmente como WebM 1280 × 720 | Diapositivas animadas sin audio, máximo 60 s, grabación en tiempo real; no película generativa |

Las piezas se pueden añadir, duplicar, quitar y reordenar. Hay deshacer/rehacer de hasta 30 estados y vistas sencilla/completa. La exportación JSON conserva el proyecto editable; el HTML contiene una experiencia interactiva autónoma. Los enlaces internos del HTML requieren servirse en un sitio que tenga esas rutas; abrir el archivo fuera de Vanguard no crea esas páginas.

## Auditoría y conservación de lo existente

Inspección de fuente sobre la base `c333b5d9a7c7d93903602bc619d180c6a44c39c1`:

| Herramienta existente | Fuente revisada | Decisión |
|---|---|---|
| Taller de juegos | `panels/taller-juegos-panel.tsx`, `lib/juegos.ts` | Conservar sus tres motores. Añadir un puente real de entrada y una vuelta al Taller. |
| Estudio de vídeo | `panels/estudio-panel.tsx` | Conservar edición, recorte y audio existentes. Acceso explícito, sin prometer transferencia automática ni publicación comprobada. |
| Creador comunitario | `panels/creador-panel.tsx` | Mantener sus categorías y sus envíos; no modificar permisos o recompensas en esta entrega. |
| La Forja | `app/creadores/page.tsx`, `components/creadores/vitrina.tsx`, `lib/creadores/tipos.ts` | Mantener su vitrina y publicación; añadir puerta al Taller. |
| Mapas | `lib/mapas/taller.ts`, `app/mapas/taller` | Conservar documento, exportación y editor geográfico. Acceso desde la sección común. |
| Arquitecto | `lib/arquitecto.ts`, su panel y registro de salas | Mantener acceso. No se presenta su texto generado como construcción, instalación o publicación realizada por el nuevo Taller. |

Esto es una revisión de los flujos necesarios para integrar la sección, **no una certificación completa de esos editores, sus servidores o su publicación**.

### Integración real de juegos, no solo enlace

1. Crear entre 4 y 12 piezas de juego con preguntas de al menos 6 caracteres y cuatro respuestas completas de hasta 90 caracteres.
2. Guardar el proyecto original.
3. Pulsar **Continuar este juego en el Taller de juegos**.
4. El adaptador reutiliza `validarJuego`, el validador nativo. Escribe un paquete acotado en `sessionStorage`.
5. El editor existente consume y valida el paquete una vez, abre su modo crear y recibe título, resumen y preguntas. No añade la palabra REMIX ni inventa un autor.
6. Las demás piezas permanecen en el proyecto. Publicar requiere la cuenta y el flujo de revisión del editor existente; el puente no publica ni concede recompensas.

**Vídeo, mapas, Arquitecto y Forja son accesos al editor correspondiente, no transferencias automáticas de proyecto.** No se afirma una integración universal que todavía no existe.

## Mejora: imágenes propias locales

El autor puede añadir o quitar una imagen por pieza (incluidos retratos y escenas), con deshacer/rehacer. Se acepta PNG, JPEG y WebP estático de hasta **5 MB**, **8.192 px por lado** y **16 megapíxeles**; se comprueba la cabecera antes de decodificar. Se normaliza en el navegador a JPEG opaco de hasta **960 × 540**, con fondo oscuro para transparencia y un máximo de **90.000 caracteres** por imagen. No es almacenamiento de originales: exporta el original aparte si quieres conservar toda su calidad o transparencia. No se añaden imágenes externas a la interfaz ni se suben archivos al servidor.

El proyecto completo, incluido su JSON indentado, tiene un presupuesto de **300.000 bytes UTF-8**. Hay contador visible y rechazo antes de sustituir una imagen o duplicar una pieza que exceda ese presupuesto. El número efectivo de imágenes depende de su compresión; no se prometen 24 imágenes máximas simultáneas. Una importación con imagen corrupta o no decodificable no reemplaza el proyecto abierto. Los proyectos antiguos sin imágenes siguen siendo válidos.

JSON, HTML autónomo, SVG, PNG y WebM conservan las imágenes. El WebM precarga y decodifica las imágenes antes de empezar; cancelar también interrumpe esa preparación. Los ocho diccionarios contienen **109 claves**. No hay generación fotográfica por IA ni publicación automática de imágenes del usuario.

## Protección del trabajo y seguridad

- Guardado explícito: éxito solo después de que el navegador confirme la escritura. Datos locales: no se sincronizan entre dispositivos ni quedan protegidos por una cuenta.
- Aviso al abandonar un proyecto con cambios sin guardar; exportación JSON como copia portable.
- Almacenamiento bloqueado o lleno: error visible, no mensaje de éxito.
- Datos corruptos: no se sobrescriben silenciosamente; hay descarga de los originales y restablecimiento confirmado que afecta solo a la clave del Taller.
- Revisión de documento para detectar escritores obsoletos; `navigator.locks` coordina guardados/borrados donde está disponible. Sin Web Locks no se garantiza exclusión mutua simultánea entre pestañas: se mantiene la comprobación de revisión.
- Importación de máximo 300 KB por bytes UTF-8, esquema y límites estrictos. Se normalizan campos conocidos, no se importa HTML ni JavaScript ejecutable. Una importación recibe identidad nueva para no sobrescribir el proyecto original.
- Vista de prueba en iframe `sandbox="allow-scripts"`, sin permiso de formularios, mismo origen, ventanas nuevas o navegación superior. CSP del contenido sin red, recursos externos, base ni envío de formularios.
- Textos escapados en SVG/HTML y colores validados; calculadoras sin `eval`.
- WebM con comprobación de capacidad del navegador, cancelación, liberación de pistas/recursos y cancelación al ocultar la pestaña. No se entrega un vídeo parcial como si estuviera terminado.
- Sin APIs nuevas, claves, servicios externos, dependencias nuevas del producto, cambios de BD, `db push`, despliegue directo ni cambios del workflow.

## Idiomas y navegación

La interfaz del Taller incorpora **101 claves completas en ocho idiomas** y respeta el selector global de Vanguard. No se traduce ni altera el contenido escrito por el autor. Los nombres de sección del catálogo y metadatos SEO siguen el registro español existente.

Los cuatro módulos principales siguen siendo cuatro. La Forja permanece en el listado completo y en el acceso del Taller; `/taller` ocupa una de las seis puertas destacadas de La casa. Ninguna sala anterior se elimina. El sitemap ya deriva las rutas del catálogo de módulos y recoge la nueva puerta sin un segundo listado manual.

La nueva página usa `revalidate = false`. Los proyectos se leen únicamente en el cliente: no hay render privado por visita ni consultas de BD desde la nueva página.

## Pruebas ejecutadas

- **37 comprobaciones de modelo/exportadores**: validación, límites, importación, cálculo, secuencias, almacenamiento y recuperación, conflicto de revisión, escape de código, ocho diccionarios y puente nativo.
- **24 comprobaciones de navegador** sobre el componente real: creación, juego correcto/incorrecto, cálculo, edición, deshacer/rehacer, piezas mixtas, guardado/recarga, importación, JSON/SVG/PNG/HTML y WebM reales, cancelación, almacenamiento corrupto/lleno y ocho idiomas.
- **16 comprobaciones nuevas de imágenes**, ejecutadas tanto en el laboratorio como sobre el build aislado de Next: PNG/JPEG/WebP reales, guardado/recarga, JSON de ida y vuelta, HTML, SVG, píxeles reales de PNG y WebM, deshacer, archivos activos/sobredimensionados y JSON con JPEG no decodificable. El muestreo de vídeo espera un fotograma decodificado; FFmpeg confirmó además la imagen en el WebM.
- **5 comprobaciones de integración del puente**: ambos editores reales; recepción de cuatro preguntas, consumo único y conservación del original. Solo el listado de juegos se simula vacío en el laboratorio; no se publica ni toca BD.
- **4 comprobaciones de humo del build aislado de Next**: seis GET 200; hidratación de componentes/idioma reales sin errores JS; calculadora y guardado funcionales.
- **Typecheck acotado integrado aprobado**, incluyendo página, componentes, modelo, exportadores, adaptador, editor de juegos existente, catálogo y entrada de Forja: `node tools/tsc-acotado.mjs taller`.
- **Build optimizado aislado aprobado** con Next 16.4.6 y la página/componentes reales. Resultado estático. No equivale al build de todo Vanguard ni incluye el layout global de producción.
- **axe: cero infracciones automáticas A/AA** en el editor examinado; no equivale a certificación manual completa de accesibilidad.
- Sin desbordamiento horizontal en las vistas comprobadas a **320, 390, 768 y 1440 px**.
- El WebM se descargó realmente y se decodificó un fotograma mediante FFmpeg: **VP9, 1280 × 720**. No contiene audio.

### Fallos encontrados y corregidos durante QA

- El CSS hacía visible el selector de archivo oculto: corregido con una regla explícita para `hidden`.
- El envío HTML de una calculadora no funcionaba dentro del sandbox sin formularios: se cambió a un control de cálculo local, sin ampliar permisos.
- Al quitar una pieza duplicada la selección saltaba al principio: ahora conserva una pieza vecina.
- En el laboratorio aparecieron dos copias de React tras instalar las dependencias del repo: se fijó una sola resolución de React/ReactDOM para ambos componentes del laboratorio; no se añadió un parche al producto para ocultar el problema.

## Lo que no se ha probado o terminado globalmente

El `tsc --noEmit` de **todo Vanguard** no terminó en el plazo disponible y saturó esta caja de 2 GB; se interrumpió y se recuperó el entorno. **No tiene resultado aprobado.** No se intentó el build global de OpenNext después de ese límite; no se sustituye por el build de sección aislada.

Faltan antes de un merge de producción: CI con recursos suficientes para typecheck/build globales, revisión del layout real completo y del bundle de entrada, comprobación del flujo autenticado de publicación y QA en el Worker. Safari/Firefox y grabación móvil no se certifican con Chromium de escritorio.

No se resuelven aquí los pendientes económicos/de permisos de los editores anteriores. No hay generación de IA de imágenes, vídeo, modelos 3D, cualquier código o cualquier herramienta imaginable. Son seis capacidades acotadas, funcionales y ampliables, con sus límites visibles.

## Validación de esta mejora

Se repitieron **86 comprobaciones distintas**: 37 modelo + 24 navegador + 5 puente + 4 humo Next + 16 imágenes. La suite de imágenes se repitió además sobre el Next compilado (no se cuenta dos veces). Typecheck acotado incluyendo bitácora y build aislado optimizado aprobados. Evidencias y scripts quedan en esta rama; los límites globales del siguiente apartado siguen vigentes. No se afirma Actions verde ni despliegue en Cloudflare.

## Entrega al integrador

Rama de trabajo: `agente/arena-taller-creacion`. Reaplicada sobre `8d3acf22e1f915ef74221940b34dc30f1a7f3903` (v458.4) al finalizar; sus cambios de layout/cortina no se sobrescribieron y no había solapamiento con los archivos del Taller. Las pruebas de sección no certifican ese layout global. `main` y producción no se modifican desde esta entrega. La subida de rama, cuando se confirme por hash remoto, no equivale a un despliegue.

La versión global no se incrementa para fingir que el Taller ya está publicado. Se añade un registro de propuesta en bitácora, worklog e inbox. Los informes y pruebas son parte del cambio para que el integrador pueda revisarlo, no solo una captura en esta caja.

Al preparar esta mejora se observó `main` en `bc236ff60690f9a2b06fc6fadd2335b9e14ddcac`, posterior a la base de esta rama. No se reescribe una rama ya entregada ni se sobrescriben sus cambios de catálogo/bitácora. El integrador deberá conservar ambos conjuntos al fusionar; esta entrega no afirma estar validada sobre ese main más reciente.

**Estado remoto de esta mejora:** el intento de `git push` fue rechazado por falta de autenticación (`could not read Username`). El commit de imágenes es local; no está en GitHub ni en producción. La última entrega remota verificada sigue siendo `2935f9bb01c5e0db84ed0b5a6c54e0cd5802001a`. Reintentar únicamente el push de la rama propia con autenticación segura; no forzar main.
