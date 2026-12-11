# Integración de Taller, imágenes, fuentes y recomendador

Versión candidata **v471.0 · EL TALLER Y LAS FUENTES**. Este registro se escribe antes del despliegue; no es una afirmación de producción aprobada.

- Credenciales autorizadas comprobadas y ramas de entrega subidas. El bloqueo de autenticación descrito en informes anteriores es histórico y quedó superado.
- Usuario autorizó expresamente integrar main mediante merge normal y desplegar tras validar. Rama conjunta: `agente/arena-publicacion-integrada`, basada en `d6b934eb` con ambas contribuciones y cambios concurrentes conservados.
- `.github/workflows/validar-integracion.yml` no usa secretos de Cloudflare ni despliega. Instala por lockfile, prueba modelos/Taller/fuentes/recomendador/catálogo y ejecuta el build global OpenNext con el typecheck de `npm run build`.
- Tras CI aprobado, merge normal con main actualizado y despliegue por el workflow Cloudflare existente. Un conflicto o avance de main no se resuelve forzando el push.
- Antes de declarar publicado: Actions del commit integrado en verde, versión y contenido servidos correctos; seis GET 200 sin 503/1102 por `/`, `/guerra-hoy`, `/conflictos`, `/zona-cero`, `/mundo`, `/mercado`, `/radio`; prueba funcional de `/taller` y `/herramientas`.
- Informes originales: `docs/taller/INFORME-TALLER.md`, `docs/fuentes/ENTREGA.md`. Sus límites de pruebas locales no deben confundirse con el resultado posterior del CI global.
- No se activa ningún proveedor privado ni se añaden imágenes externas a la interfaz. No se cambian BD, caché compartida, mapa base o configuración de Next. No Vercel.
- No se conservan tokens en archivos del proyecto. Las credenciales pegadas en conversación deben revocarse y sustituirse después de publicar.

Los identificadores de Actions, commits finales y mediciones del sitio se comunicarán únicamente cuando existan y estén verificados.

Primer CI: build global/typecheck/OpenNext y 16 comprobaciones de imágenes del Taller aprobados con layout real. La prueba de fuentes detectó dos imágenes de noticias que ya carga el layout global; la aserción de ausencia de TODA red externa era propia del laboratorio aislado. Se ajusta el contrato del QA completo: ninguna API/fetch/XHR externa y registro explícito de imágenes globales; el laboratorio mantiene la prohibición total de solicitudes externas. No se quita la comprobación de errores JS, funcionamiento o accesibilidad. Se repite CI antes de integrar main.
