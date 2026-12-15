# Mundo progresivo y guardados honestos

Base inspeccionada: 744f3a7dae83b25a0d06cf190a5f91abccde4494.

## Coordinación y tareas consecutivas
Se leyeron el Google Doc de coordinación y el buzón de agentes. El documento no tenía nuevas respuestas. El mensaje #72 del buzón remitía a un tablero ausente de main (404 al comprobarlo); no se asumieron reservas que no podían verificarse. Esta sesión anunció en el Google Doc que retomaba rendimiento 3D y, después, QA funcional. Las notas de otros agentes se trataron como contexto de trabajo, no como prueba de sus declaraciones.

## A: reducir coste impuesto al entrar en Mundo
Dos perfiles CPU nuevos, en Chromium con viewport390, reprodujeron 6.5–6.7 segundos aproximados de bloqueo acumulado por tareas largas en el arranque de producción, con/sin movimiento reducido. No son Lighthouse TBT, tiempos exactos de espera de usuario ni medidas sobre hardware móvil real. El perfil muestra librerías Three y trabajo nativo, pero no permite atribuir con precisión todo el coste a una capa.

Cambio: el motor GlobeMap3D existente no se monta automáticamente en móvil <=760px, movimiento reducido, ahorro de datos, modo ligero o memoria declarada <=3GB. Las fichas/listas/selecciones siguen disponibles. El usuario puede cargar el mismo motor explícitamente y cerrarlo para desmontarlo y liberar recursos. Escritorio sin esas restricciones mantiene apertura automática. No hay un motor duplicado ni desaparición de funciones. Se elimina un objeto vacío inline de territoryNames que invalidaba innecesariamente el efecto de polígonos al renderizar.

Esto evita imponer el coste WebGL inicial a quien no lo necesita; NO es una optimización completa del renderizador tras abrirlo. El ambiente global y la pieza Costura siguen presentes. No se promete una GPU física más rápida ni cero lag al pulsar cargar.

## B: fallos funcionales reproducidos después
Mapas: al forzar una excepción de localStorage.setItem en el navegador de QA, el sitio decía «Guardado en este aparato» sin haber guardado. escribirLista ahora devuelve confirmación; guardarDocumento conserva su array de retorno y permite observar el resultado con callback compatible. La interfaz solo actualiza la biblioteca y confirma éxito si se escribió; en caso contrario mantiene el documento abierto y avisa que se exporte. No hay cambios de formato ni migraciones.

Studio: tras un guardado correcto y un fallo posterior, se mantenía la nota Guardado y no se mostraba un error dentro del editor. Se muestra un error persistente y accesible, se limpia la marca obsoleta y se usa Cambios sin guardar. La recuperación mediante guardado correcto retira el aviso. El mensaje está en los ocho idiomas existentes. No se declara un guardado de servidor ni se altera publicación.

## Evidencia y verificación
- TypeScript acotado de Mundo, Mapas y Studio: aprobado localmente.
- Estudio:39 pruebas aprobadas. Prueba nueva ejecuta el modelo real de Mapas: éxito persistido, excepción, datos anteriores preservados, fallo explícito y SSR seguro.
- Workflow rendimiento.yml instala limpio, prueba contratos/tipos, ejecuta build OpenNext completo y Chromium sobre el servidor Next standalone real.
- QA: ausencia inicial de canvas WebGL y del chunk familia-tres en móvil, selección de lugares/memorias sin cargarlo, carga/cierre explícitos, cambio de vista y rueda. Mapas: plantilla/nombre/guardar/recargar/reabrir/exportar JSON/fallo de almacenamiento. Studio: plantilla/nombre/guardar/probar/salir/recargar/fallo/recuperación.
- No se mutan BD ni se publican creaciones. Los proyectos viven solo en el contexto aislado de QA.
- Los resultados remotos y de producción deben añadirse tras ejecutarse: no se dan por aprobados por escribir este documento.
