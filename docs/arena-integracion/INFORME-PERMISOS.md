# VANGUARD · Permisos: incremento local

**Revisión: 2026-11-18 · Sin publicación ni cambios de configuración de producción.**

## Resultado

Se corrigieron dos accesos basados en identidad elegida por el navegador: la bandeja de notificaciones y la autorización de moderación de contribuciones. Se ajustó su cliente para no interpretar errores como operaciones completadas.

**5 archivos de producto modificados o añadidos; 40 comprobaciones aisladas aprobadas.** Esto no certifica toda la aplicación ni cierra todos los hallazgos de seguridad.

## Qué cambió y por qué

| Área | Hallazgo en la fuente anterior | Cambio local |
|---|---|---|
| Bandeja privada | GET aceptaba alias elegido por URL. POST permitía marcar por alias y actualizar una notificación por id sin filtrar propietario. | Sesión firmada y cuenta existente obligatorias. Alias ajeno devuelve 403; escritura individual filtra id **y** alias de sesión. Respuestas privadas sin caché. |
| Moderación | El cuerpo podía elegir un alias con 500 aprobaciones y obtener poderes de Editor Senior; ese mismo cuerpo decidía el nombre de auditoría. | Solo dueño autenticado, rol `moderador` asignado en `CreadorRol` o clave administrativa privada robusta. La identidad de auditoría procede del servidor. La reputación ya no concede permisos automáticamente. |
| Bonus y badges | Un senior podía enviar bonus en una aprobación. | Bonus y badges reservados a administración. |
| Cliente | Fallos de red del panel admin terminaban en un mensaje de éxito; las alertas podían presentar fallos como bandeja vacía. | Comprobación de HTTP/JSON/error, aviso visible de bandeja no disponible y lectura masiva confirmada antes de refrescar. No se envían alias como credenciales. |
| Entradas sensibles | Sin controles homogéneos en estas dos rutas. | Rechazo de escrituras de origen cruzado, JSON limitado por bytes, objeto obligatorio, tipos de contenido y acciones comprobados. |

### Identidad y compatibilidad

- `AUTH_SECRET` debe tener al menos 32 caracteres. La firma real se comprueba con el módulo de autenticación ya endurecido en la entrega anterior.
- Se rechazan cookies duplicadas o mal codificadas y sesiones sin cuenta. Se compara la creación de la cuenta con la emisión inferida del token de duración fija para impedir reutilizar tokens anteriores a una cuenta recreada; tolerancia de un segundo. **No sustituye un sistema general de revocación de sesiones ni verifica todas las rutas de autenticación.**
- Cambiar el alias local del juego no cambia la cuenta autenticada. No se migran ni adjudican mensajes históricos de alias anónimos a cuentas nuevas mediante este incremento. La autoría histórica basada en alias sigue necesitando una revisión propia.
- La consulta de roles usa el mismo almacén `CreadorRol` de La Forja, con parámetro SQL separado. Si no se puede comprobar un rol, no se concede moderación; el dueño mantiene la vía de su sesión.
- **Cambio incompatible intencional:** la clave administrativa deja de aceptarse en `adminKey` del cuerpo. Se exige `X-Vanguard-Admin-Key` y `VANGUARD_ADMIN_KEY` de al menos 32 caracteres. Se consulta en cada petición. No se creó ni rotó ninguna clave real. Los clientes externos deben migrarse antes de una publicación futura.
- El panel conserva la clave introducida solamente en su estado React y la envía por cabecera. No la guarda en almacenamiento local. Una cabecera no reemplaza HTTPS ni una política de redacción de logs.
- Una acción con clave administrativa se registra como `@ADMIN_API`, no como una persona indicada por el solicitante.

## Archivos de producto

1. `src/app/api/notifications/route.ts`
2. `src/app/api/contrib/[id]/route.ts`
3. `src/components/vanguard/panels/contribuidores-panel.tsx`
4. `src/lib/servidor/acceso.ts` — nuevo
5. `src/lib/respuesta-json.ts` — nuevo

`codigo/` incluye también `auth-server.ts` y `rewards.ts`, sin cambios en esta ronda, para ejecutar las pruebas sobre dependencias reales. No es una copia completa de Vanguard.

## Evidencia ejecutada

| Verificación | Resultado | Límite |
|---|---|---|
| `node qa-permisos.cjs` | **40 comprobaciones aprobadas** | Fuente real transpilada; criptografía real; BD, roles, notificaciones de recompensa y control de frecuencia aislados. Sin peticiones externas. |
| Sintaxis TS/TSX | **5 archivos, cero errores** | Transpilación no equivale a compilación completa. |
| Tipos de servidor | **Aprobado** | Subconjunto de ocho archivos reales; contrato de BD simulado, tipos de Next instalados. No valida Prisma/D1 ni el componente React completo. |
| Parche incremental | **`git apply --check` aprobado** | Contra copia exacta de los tres archivos existentes previos a esta ronda; dos archivos nuevos. |
| Integridad | SHA-256 en manifiesto; CRC del ZIP comprobado | Integridad del paquete, no certificación de seguridad. |

Las pruebas cubren rechazo de suplantación de alias, cookies incorrectas, ausencia de sesión/configuración, cuenta inexistente/recreada, errores de BD, lectura por propietario, origen cruzado, tamaño/tipo de JSON, rol suspendido/no comprobable, autoridad administrativa y errores interpretados por el cliente.

**No se ejecutaron** navegador sobre el panel completo, build completo de Vanguard, integración con la BD real, despliegue, promociones ni cron. La previsualización histórica del laboratorio no se reconstruyó con este nuevo panel: no debe usarse como prueba visual de estos cambios.

## Auditoría pendiente: no confundir inventario con cierre

Se respaldaron e inventariaron **138 rutas API**. El inventario es heurístico y se acompañó con lectura manual de un subconjunto; no es una revisión completa de las 138. La autorización delegada se revisó antes de atribuir fallos.

Los siguientes hallazgos de fuente **no están corregidos en este paquete**:

- **Directos y ganancias:** identidad elegida por cliente en varias acciones; comprobaciones de propietario insuficientes al finalizar directos o crear encuestas; reclamación de ganancias y finalización con riesgo de carreras y efectos duplicados.
- **Donaciones:** no existe un débito de saldo autoritativo del servidor en la ruta revisada. Autenticar al remitente, por sí solo, no legitimaría pagos basados en monedas locales. Requiere libro mayor verificable o cierre explícito de la operación y ajuste del cliente.
- **Chats y programación:** autor/host elegidos por cuerpo y posibilidad de fabricar tipos de mensajes de sistema o donación en una ruta de chat.
- **Moderación y votos con recompensas:** este cambio cierra la suplantación de moderador, **no** hace transaccionales aprobación, contadores, notificaciones ni pagos. La ruta de votos comunitarios conserva identidad elegida por cliente y efectos económicos pendientes de asegurar. No se garantiza un único pago ante concurrencia ni rollback completo ante fallos parciales.
- **Contenido histórico:** propiedad basada en alias, colas públicas y creación/votación de contribuciones necesitan una decisión y migración coherente; no se cerró indiscriminadamente la participación anónima.
- Escudo web, honestidad de resultados del Arquitecto y otros agentes: observaciones pendientes de una ronda propia.

**No recomiendo publicar el conjunto como “seguridad resuelta”.** Antes de una publicación se requieren cierre de los flujos económicos, pruebas contra el adaptador real, revisión de consumidores de la API y pruebas de navegador del panel.

## Conservación y alcance

- Originales de las 138 rutas: `antes/api-antes.zip`.
- Cliente anterior: `antes/cliente-antes.zip`, capturado antes de modificarlo.
- Parche: `PERMISOS-SOBRE-ESTABILIDAD.patch`; aplicar sobre el estado local de estabilización anterior, no directamente sobre `main` sin sus cambios previos.
- Entregas históricas de menú, estabilización y Atlas sin sobrescribir. Atlas no fue modificado.
- Sin publicación ni uso de conectores, credenciales reales, datos privados o operaciones de producción en esta ronda.
