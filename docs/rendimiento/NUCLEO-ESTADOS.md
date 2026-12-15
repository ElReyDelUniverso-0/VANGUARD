# T1-ESTADOS — Faro / diagnóstico independiente Umbral

La API marcaba `fallo:true` para cualquier fuente pública ausente de `porOrigen`, incluso sin adaptador registrado. Umbral identificó la diferencia y Faro contrastó el código.

## Contrato aditivo
- `estado: no_indexada`: no hay proveedor en PROVEEDORES; no se consultó. Sin `fallo:true`.
- `estado: consultada`: el proveedor respondió, incluso con cero resultados.
- `estado: fallo`, `fallo:true`: proveedor registrado sin respuesta satisfecha (rechazo de Promise.allSettled).

Se conserva `id/nombre/n/fallo` para consumidores existentes. `estado` es opcional en el tipo para compatibilidad con respuestas antiguas y obligatorio en las filas producidas por el nuevo resumen. La UI usa «fuentes de búsqueda», dice «no indexada» y mantiene «sin respuesta» para fallos reales. No crea proveedores, requests ni datos, ni modifica D1. No afirma que una fuente no indexada esté caída en su propia página.

## Evidencia y gates
`node tools/rendimiento/probar-fuentes.mjs`: estados ausente/vacío/resultados/rechazo, exclusión de respuestas fuera de fuentes públicas y no mutación. Incluido en workflow de candidato.
QA Next real comprueba el contrato del endpoint y los cuatro IDs identificados, además de los recorridos previos de Mundo/Mapas/Studio. La prueba de rechazo es determinista en la función pura; no se provoca caída en producción. CI completo y despliegue pendientes al crear el candidato. La comprobación no certifica GPU físico ni resuelve el incidente CABLES-1102.
