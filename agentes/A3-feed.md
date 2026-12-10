# A3 · EL FEED — el TikTok de los datos

**Dueño de archivos:** `src/app/hoy/, src/lib/feed/`
**Reglas generales:** ver [`README.md`](README.md) y `PLAN-AGENTES.md`.

## Qué hay que hacer

/vertigo ya existe (noticias en deslizamiento) — **no se toca**: esto es otra cosa.
Tarjetas verticales de **dato**: una cifra, un mapa, un país, un arma, un récord. 40 tarjetas
locales, sin red, carga en un segundo, `prefers-reduced-motion` respetado.

## Criterio de aceptación

Primera tarjeta en <1 s en 4G · **0 peticiones de red durante el scroll** · ≤40 KB de JS para toda la pantalla · funciona con teclado.

## Antes de empujar

```bash
npx tsc --noEmit                 # 0 errores
npx opennextjs-cloudflare build  # compila
GH_TOKEN=... tools/publicar.sh "v471.0 · A3 · EL FEED — <resumen>" agente/a3-feed
```
