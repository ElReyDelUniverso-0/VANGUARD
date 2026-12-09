# Vanguard · segunda ronda: estabilidad, seguridad y señales honestas

**Fecha de revisión: 18 de noviembre de 2026. Estado: corregido y probado en local dentro del alcance descrito. No publicado.**

Base Git: `a81327ce6b4fb2bcf119a7ca6242aaedf9254aff`, v445.0. Se comprobó al iniciar esta ronda que main seguía en esa revisión. La ronda anterior del menú se conserva en su ZIP original.

## Resumen para el dueño

Se han intervenido **20 archivos de producto en esta ronda**. El parche acumulado contiene **25 archivos** respecto de main e incluye el menú anterior.

1. **Una visita ya no puede lanzar un despliegue a través de la consulta de versión.**
2. **El cron de promociones exige autorización**, también cuando recibe `force=1`.
3. **Se eliminaron las credenciales de reserva del módulo de autenticación.** Sin configuración segura no se emiten sesiones; no se crea un propietario con contraseña pública.
4. **Un cambio en Git ya no se anuncia como una versión lista para recargar.** Se compara la versión del navegador con la que sirve el servidor.
5. **Los sondeos se suspenden en pestañas ocultas**, no se solapan y reciben cancelación al desmontar o superar el plazo.
6. **Se retiraron los pulsos y la tensión simulada de las capas globales.** La simulación sigue accesible en La Mente, identificada como tal.
7. **Los símbolos ya no inventan importancia cada 45 segundos.** Responden a visitas y entradas recientes de la bitácora; un evento antiguo no se vuelve nuevo al abrir la página.
8. **El catálogo conserva sus 286 destinos.** Las subpáginas y herramientas distintas dejan de ocultarse bajo una misma identidad genérica.
9. **Los botones de navegación heredados tienen salida real** cuando ningún panel escucha el evento: `/sala/<clave>`. Si el cuartel atiende el evento, mantiene su navegación interna sin recargar.
10. El menú principal conserva sus **109 destinos**, cuatro módulos y archivo histórico; las pruebas de la entrega anterior vuelven a pasar.

**Esto NO significa que toda Vanguard esté arreglada ni certificada.** La aplicación tiene muchas más páginas, backends y motores que los ejecutados en este laboratorio. Los límites y próximos bloqueos aparecen al final.

## 1. Versiones y despliegue: separación real

### Antes

`GET /api/system` consultaba el repositorio y podía hacer POST a un hook de redespliegue. El mismo camino se usaba desde visitas públicas y desde el cron. Su guarda era de memoria por instancia.

### Ahora

- `src/app/api/system/route.ts` devuelve solamente **la versión de la instancia que atiende la petición**. No importa BD ni consulta la red externa.
- `?cliente=v445.0` permite determinar si esa instancia ya sirve una versión superior a la del navegador.
- Una entrada malformada obtiene 400. Un consumidor antiguo sin `cliente` recibe estado, pero no una afirmación de novedad basada en Git.
- `AutoActualizacion` exige `origen: "despliegue-actual"`, una versión válida y una comparación superior antes de mostrar el aviso.
- `auto-despliegue.ts` conserva una consulta **de solo lectura** del repositorio. Su nombre anterior se mantiene como alias compatible, pero **no hace POST ni dispara hooks**, aunque exista una variable de hook en el entorno.
- Esa consulta tiene caché positiva, caché de fallos, una promesa compartida para concurrencia y conservación de la última respuesta válida con fecha y etiqueta de dato anterior.

**Consecuencia operativa deliberada:** esta intervención desactiva el redespliegue implícito por visitas/consulta de versión. No lo sustituye por una automatización ficticia. La publicación debe quedar en un pipeline autorizado del proveedor, cuya configuración real aún no se ha verificado en esta ronda.

La caché sigue siendo **por instancia**, no una garantía global entre todas las réplicas.

## 2. Cron protegido

`src/lib/servidor/autorizar-cron.ts` exige `Authorization: Bearer …` y un `CRON_SECRET` de al menos 32 caracteres. La comparación utiliza hashes y tiempo constante.

- Sin configuración segura: 503, antes de tocar BD o red.
- Sin autorización o con token incorrecto: 401.
- Un secreto en la URL no se acepta.
- `force=1` no evita autenticación ni el plazo entre ejecuciones.
- La ruta autorizada conserva sus seis canales existentes; se verificó con respuestas simuladas, **sin enviar promociones reales**.
- El cron tampoco activa hooks de despliegue.

Se mantiene GET para compatibilidad con el programador existente, pero ahora autenticado. El programador debe enviar la cabecera. No se modificó su configuración real ni se confirmó una ejecución programada en producción.

**Límite pendiente:** la cadencia de promociones aún usa una guarda por instancia. Si el programador puede disparar varias réplicas simultáneas, conviene añadir exclusión/idempotencia en almacenamiento persistente. No se presenta el control local como un bloqueo distribuido.

## 3. Autenticación sin puertas de reserva

En `src/lib/auth-server.ts` se eliminaron la clave de firma y la contraseña propietaria predeterminadas del código funcional. No se reproducen sus valores en este informe.

- `AUTH_SECRET` debe estar configurado y tener al menos 32 caracteres. No hay sustituto público ni secreto generado de forma opaca en cada arranque.
- Login y registro responden 503 **antes de escribir en la BD** cuando no existe configuración segura.
- Sin `OWNER_PASSWORD`, no se aprovisiona el propietario y sus sesiones no se aceptan. Las cuentas normales pueden funcionar si tienen una clave de firma segura.
- Si falla la actualización de la contraseña propietaria en BD, el error se propaga: ya no se devuelve silenciosamente la contraseña anterior como si la rotación hubiera ocurrido.
- Contraseñas con hashes malformados se rechazan sin lanzar una excepción de criptografía.
- Una sesión alterada o caducada se rechaza. Se mantiene la comparación de firma en tiempo constante.

### Obligatorio antes de integrar en producción

Configurar en el gestor privado del servidor:

| Variable | Requisito |
|---|---|
| `AUTH_SECRET` | Valor aleatorio, privado y suficientemente largo; mínimo aceptado: 32 caracteres. |
| `OWNER_PASSWORD` | Contraseña propietaria nueva, larga y única si se necesita esa cuenta. |
| `CRON_SECRET` | Valor privado aleatorio de 32+ caracteres; el programador debe enviarlo como Bearer. |

No enviar esos valores por chat ni guardarlos en el repositorio. No se crearon secretos de sustitución en archivos de esta entrega. Si se usaron credenciales públicas antiguas en un despliegue, **rotarlas y revisar sesiones/actividad**; un parche local no corrige retrospectivamente una configuración desplegada.

**Impacto esperado:** sin esas variables, las funciones sensibles permanecerán cerradas. Es intencional, no un login supuestamente funcional ocultando una reserva insegura. No se han probado las rutas con la BD real ni se ha certificado todo el sistema de permisos.

## 4. Menos trabajo oculto y avisos más honestos

Nuevo helper: `src/lib/actualizaciones/sondeo-visible.ts`.

- Solo programa trabajo si el documento es visible.
- Conserva la cadencia al cambiar de pestaña, en vez de reiniciar el límite temporal.
- Impide tareas simultáneas.
- Señal de cancelación al ocultar/desmontar y límite de doce segundos por trabajo.
- Retira el temporizador de sondeo mientras la pestaña está oculta.

Se aplica a la consulta de versión, al reloj de símbolos y al reloj del pulso en su panel. En La Mente, la cuenta atrás solo trabaja mientras se selecciona la pestaña Pulso.

`AutoActualizacion` tolera que `localStorage` esté bloqueado: «Después» sigue funcionando con silencio en memoria. No hay reproducción ni recarga automáticas.

**No hay estimación de dinero ahorrado.** Se verificó el número de llamadas y la suspensión en escenarios controlados, no CPU, batería, facturación o carga de la aplicación completa.

## 5. Simulación, juego y noticias no son lo mismo

- `CapasGlobales` deja de montar `PulsoAuto` y `MotorNexus` en todas las páginas. El juego conserva sus módulos y funciones de tensión, pero su azar no debe vestir de crisis una página informativa.
- `PulsoAuto`, si algún consumidor lo usa, es ahora un ejercicio explícitamente opt-in. Dice que no son noticias, alertas verificadas ni mediciones reales.
- La pestaña Pulso de `MentePanel` lleva una etiqueta visible de simulación determinista; ya no promete «eventos nuevos garantizados» como si fueran sucesos confirmados.
- `VidaGlobal` deja de seleccionar un módulo importante por reloj. Solo señala actividad reciente de la bitácora y respeta su timestamp, sin rejuvenecer entradas antiguas.

**Límite:** esto no valida los datos ni todas las afirmaciones de los demás paneles de agentes, retención o IA. Sigue pendiente una revisión sistemática de las demás capas que mezclen juego, inferencia y hechos.

## 6. Navegación sin pérdidas

En el catálogo adaptativo:

- Se preservan **286 destinos e IDs únicos**; no se borra ningún módulo.
- Las subpáginas usan su ruta completa para determinar identidad: cursos, ejercicios y exploradores no son automáticamente el mismo destino.
- Torre, Estado, Calidad, Núcleo y Escudo dejan de compartir una familia que los presentaba como el mismo sitio. Mercado y Divisas tampoco se fusionan por defecto.
- La entrada recomendada del mapa es explícitamente `/mapas`, tanto en las agrupaciones como en la selección por espacio cuando está disponible.
- Las 156 salas del catálogo histórico enlazan con `/sala/<clave>`.
- La pantalla de navegación habla de **accesos relacionados**, no de archivos redundantes que se puedan eliminar.

En el puente programático:

- El evento de cambio de sala es cancelable. El cuartel lo reconoce únicamente para claves válidas y confirma que lo atiende.
- Sin consumidor, se navega a la ruta real de la sala. Las claves con segmentos de ruta o caracteres extraños se rechazan.
- Los controles antiguos intentan abrir el mismo menú de la cabecera; se conserva el mecanismo heredado de respaldo si no hay cabecera montada.

Se probaron las funciones y el puente del menú en el navegador. **No se ejecutó el motor completo del cuartel ni todos sus paneles.**

## 7. Pruebas y evidencia

| Grupo | Resultado | Alcance |
|---|---:|---|
| Servidor, seguridad, contratos y catálogo | **32 comprobaciones correctas** | Código real transpileado; BD, red, reloj y entorno controlados. |
| Ciclo de vida del sondeo | **7 pruebas correctas** | Visibilidad, concurrencia, cancelación, timeout y limpieza con reloj controlado. |
| Navegador: estabilización | **24 comprobaciones correctas** | Componentes reales en laboratorio; respuesta de versión/visibilidad controladas y una lectura del endpoint local real. |
| Regresión del menú | **26 comprobaciones correctas** | Búsqueda, 109 destinos, 156 salas históricas, teclado, móvil y accesibilidad del diálogo. |
| Modelo del menú | **14 pruebas correctas** | Orden, filtros, rutas y pertenencia de pestañas. |
| Portapapeles heredado | **4 escenarios correctos** | Función real extraída del AST, APIs controladas. |
| Sintaxis de los archivos de esta ronda | **0 errores en 20 archivos** | Transpilación; no sustituye typecheck completo. |
| TypeScript y compilación optimizada | **Correctos en el laboratorio** | No en la aplicación completa; perfil del repositorio con `noImplicitAny: false`. |
| axe automático | **0 infracciones en las vistas probadas** | Laboratorio de estabilidad a 390 px; menú a 390 y 1440 px. No es certificación integral de accesibilidad. |
| Aplicación de parches | **Ambos pasan `git apply --check`** | Acumulado contra v445.0 e incremental contra el respaldo de la ronda del menú. |

El reloj simulado de Playwright permitió comprobar diez minutos de pestaña oculta sin llamadas de versión ni avance del reloj de símbolos. Los datos de «versión nueva» de esa prueba son fixtures identificados: **no se publicaron ni se presentaron como versiones reales de Vanguard**.

Cero errores JavaScript de página en las pasadas finales. Durante el desarrollo se corrigió el vaciado de microtareas del reloj falso del test del sondeo; el fallo pertenecía al arnés y no se contó como prueba correcta. La evidencia incluida corresponde a la pasada final.

CRIME ATLAS se dejó separado y siguió respondiendo HTTP 200 en el puerto 3000. No se cambió su fuente ni su paquete de cierre.

## 8. Qué falta para decir «todo Vanguard resuelto»

1. **Integración y compilación completas:** ejecutar la aplicación íntegra con sus dependencias, datos, capas globales y trabajo concurrente. El laboratorio usa 37 archivos fuente reales más su envoltorio; no es un build de las 202 páginas.
2. **Configuración privada y migración:** confirmar secretos, rotación propietaria, política de sesiones, cron autorizado y pipeline de publicación. Ninguno se modificó en la cuenta del proveedor.
3. **Persistencia y concurrencia reales:** verificar BD de producción, almacenamiento efímero, límites e idempotencia entre instancias. La guarda del cron y la caché de consulta siguen siendo locales a una instancia.
4. **Motores y navegación completa:** cuartel, 3D, radio, barra móvil y conflictos entre todos los overlays. No se certifica un juego completo por probar su puente de eventos.
5. **Seguridad restante:** permisos por endpoint, otras rutas administrativas, carga de archivos, políticas de contraseñas, dependencias y límites distribuidos. No se afirma haber eliminado todas las vulnerabilidades.
6. **Revisión editorial por módulo:** actualidad y fecha de fuentes, datos históricos, licencias, avisos de estimación/simulación y estados de error. El Mundo Muerto, Infraestructura, Vértigo y Verdad Cruda siguen pendientes de validación funcional/editorial completa.
7. **Publicación y dominio:** comprobar posteriormente el despliegue real, sus rutas y cron. Esta ronda se mantiene local conforme a la instrucción vigente.

## Archivos de entrega

- `VANGUARD-ACUMULADO.patch`: para main v445.0 sin la entrega previa; 25 archivos de producto.
- `ESTABILIDAD-SOBRE-MENU.patch`: solo esta ronda, para un árbol que ya tenga el menú anterior; 20 archivos.
- `codigo/`: archivos modificados y dependencias puras necesarias para las pruebas; **no es un clon completo**.
- `laboratorio/`: laboratorio reproducible, componentes reales, API local de versión de solo lectura y envoltorios explícitos de prueba.
- `evidencia/`: JSON de pruebas, capturas y accesibilidad.
- `antes/archivos/`: respaldo selectivo de los archivos existentes afectados; solo para revisión/reversión controlada, no para volver a publicar reservas inseguras.
- `manifest.json`: lista y huellas SHA-256 de los 20 archivos de esta ronda.

El respaldo íntegro previo permanece en el workspace como `antes/antes-estabilizacion.zip`; el ZIP de entrega incluye respaldo selectivo y parches reversibles para no duplicar todo el repositorio.
