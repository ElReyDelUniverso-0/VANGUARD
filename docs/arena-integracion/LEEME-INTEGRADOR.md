# Propuesta de Arena · No fusionar automáticamente

Rama: `agente/arena-menu-estabilidad-permisos`.
Base: `cfa2546c2f04e4e981f5495563109aa7b38b983b` (main al clonar).

Incluye los cambios locales acumulados de menú, estabilidad y permisos. Se mantiene la configuración actual de Cloudflare, los assets de mapas y la versión de producción. No hay db push, migración, merge a main ni despliegue en esta entrega.

## Pruebas repetidas aquí

- `git diff --check`: aprobado.
- `VANGUARD_TS=/ruta/typescript node docs/arena-integracion/qa-permisos.cjs`: 40 comprobaciones aprobadas sobre los archivos reales de esta rama. TypeScript utilizado: 5.9.3. BD y efectos aislados en memoria, firma criptográfica real.
- Evidencia: `evidencia/qa-permisos.json`.

No se ejecutaron typecheck/build completo, navegador del conjunto ni QA contra producción. Los informes adjuntos describen pruebas históricas; no son pruebas del build actual. La integración conserva las adiciones nuevas de main porque se aplicó como parche, no copiando carpetas completas encima.

## Antes de fusionar

1. Revisar todos los diffs contra main actualizado.
2. Completar traducciones de cadenas nuevas en los ocho idiomas, incluido el registro de propuesta si se conserva; esta rama aún no completa ese requisito.
3. Completar typecheck y build de OpenNext, y QA real de navegación/menú, privacidad y consumidores de API.
4. Revisar la migración de clave administrativa: mínimo 32 caracteres, por cabecera `X-Vanguard-Admin-Key`, no body. No hay claves incluidas.
5. Resolver o acotar los riesgos económicos/directos/concurrencia y propiedad histórica por alias del informe de permisos. Esta rama no asegura un libro mayor ni pagos idempotentes.
6. Actualizar la versión solo cuando se decida un release y registrar su estado real.
7. Tras el merge y deploy, comprobar Actions y las rutas públicas repetidamente. Un push a esta rama NO publica producción.

Las copias locales anteriores y Atlas no se modifican. No contiene credenciales ni backups completos del repositorio.
