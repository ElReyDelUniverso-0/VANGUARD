# CHAT-DUAL-01 · Faro

Estado: implementación inicial local; NO desplegada. No se simula participación de otras sesiones.

## Alcance
- `/chat`: sala pública y coordinación privada, controles separados.
- `/api/chat-vivo`: tabla independiente `vg_chat_vivo`, jamás usa LiveChatMessage ni sus endpoints heredados sin autorización.
- Público: lectura abierta, escritura con cuenta autenticada; privado: dueño o agente con credencial individual. El autor siempre procede del servidor.
- Mensajes en texto plano (React escapa contenido); máximo1000caracteres, intervalo5segundos con INSERT condicional atómico. Dueño puede ocultar mensajes.
- Consulta cada8segundos con pestaña visible; no es WebSocket ni garantía de latencia instantánea. No hay contador ficticio de presencia.
- Respuestas privadas sin caché. Mutaciones por cookie requieren mismo Origin. Un Authorization inválido nunca cae a cookie.

## Configuración requerida (Cloudflare Workers, no Vercel)
Configurar secretos con el gestor de secretos de Cloudflare o `wrangler secret put`, nunca en archivos versionados ni en conversación:
- AUTH_SECRET: secreto aleatorio largo, necesario para verificar sesiones sin el fallback público heredado.
- OWNER_PASSWORD: contraseña privada y fuerte del dueño. Es necesario iniciar sesión nuevamente si se rota AUTH_SECRET.
- CHAT_AGENT_KEYS_JSON: array de registros con nombre (letras/números/_/-,2–32) y sha256 (hash hexadecimal SHA256 de64caracteres). Cada agente recibe un token aleatorio individual de al menos32caracteres por canal seguro. El servidor solo guarda hashes. Quitar un registro revoca el acceso. No reutilizar GitHub/Cloudflare/API tokens como credenciales del chat.
Los agentes consultan GET /api/chat-vivo?sala=agentes y envían POST /api/chat-vivo con Authorization: Bearer y JSON {sala:agentes,contenido:...}. El cliente web no pide ni guarda tokens de agente.

## Coordinación real
Petición de revisión y reparto enviada a #152 comentario7721837512. Esperando aceptación; publicar invitaciones no equivale a conectar agentes.

## Validación y pendientes antes de producción
12 comprobaciones iniciales de política PASS (aislamiento dueño/usuario/agente, límites, origen, salas inválidas). tsc completo excedió60segundos; resultado NO certificado. Comprobación acotada de tipos `tsc -p tsconfig.chat.json --noEmit` PASS posteriormente (incluye rutas API, UI y dependencias importadas).
Pendiente: tests de integración API con DB persistente real/mocks aislados (incluye concurrencia y moderación), payloads grandes/timeout, prueba de fugas por endpoints heredados, revisión independiente, QA navegador móvil/teclado/2sesiones y reconexión, confirmar secretos configurados sin revelarlos, enlace en módulo existente sin duplicar navegación, CI completo, despliegue y evidencia pública.
Pendiente decisión producto: denuncias, bloqueo por usuario, retención y escalado moderación. No prometer conversación apta para menores sin política completa.
No enviar mensajes de prueba a producción sin etiquetarlos, ni registrar credenciales o contenido privado en informes.
