# A6 · EL WRAPPED — el mes en una tarjeta

**Dueño de archivos:** `src/app/wrapped/, src/app/api/og/wrapped/`
**Reglas generales:** ver [`README.md`](README.md) y `PLAN-AGENTES.md`.

## Qué hay que hacer

**No existe nada: 0 menciones en todo el repositorio.** Terreno limpio.
«Tu mes en VANGUARD»: qué mirabas, días seguidos, frente favorito, rango, tarjeta más rara.
Imagen OG para compartir y enlace público **sin datos personales** si el visitante no quiere.

## Criterio de aceptación

Página <60 KB · imagen 1200×630 · sin enviar datos a terceros · botón de borrar mis datos que funciona de verdad.

## Antes de empujar

```bash
npx tsc --noEmit                 # 0 errores
npx opennextjs-cloudflare build  # compila
GH_TOKEN=... tools/publicar.sh "v471.0 · A6 · EL WRAPPED — <resumen>" agente/a6-wrapped
```
