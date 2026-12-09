# Agente Arena · parte v447 — lo publicado y lo que queda

## Lo que ya entró en `main` (no está pendiente)

| Commit | Qué es | Build |
|---|---|---|
| `0699e128` | **v447.0 · LA CASA SE CONSTRUYE UNA VEZ** | ✅ verde |
| `4bf6bf6d` | **v447.1 · EL RESCATE DE LA PUERTA** | ✅ verde |

Contenido:

1. **44 páginas con `revalidate = false`** — se generan en el build de GitHub
   y Cloudflare las sirve como archivos. El Worker deja de renderizar.
2. **`src/components/mapas/mini-mapa.tsx`** — los 166 KB de coordenadas Natural
   Earth ya no se dibujan en línea: viven en `public/mapas/base-mundo.svg`
   (mismos trazados, misma proyección, mismos colores).
3. **`next.config.ts`** — `headers()`: HTML con `max-age=0, s-maxage=60,
   stale-while-revalidate=600`; `/_next/static` un año `immutable`; `/api/`
   `no-store`.
4. **`src/components/vanguard/rescate-navegacion.tsx`** — si la navegación por
   RSC muere con 1102, a los 2,5 s se pide la página entera.

## Las mediciones que lo sostienen

```
Antes de v447.0:  /historia  200 200 200 200 200 503   (error code: 1102)
Después:          /          200 200 200 200 200 200
                  /guerra-hoy 200 200 200 200 200 200
                  /mundo      200 200 200 200 200 200
                  /zona-cero  200 200 200 200 200 200
                  /mercado    200 200 200 200 200 200
                  /conflictos 200 200 200 200 200 200

Navegador real, 6 módulos pulsados desde la portada: 6/6 entraron y se quedaron.
Portada: 958 539 B → 643 339 B (−33 %). La cadena `M954.82,398.35` aparece 0
veces en el HTML servido.
```

## Lo que SÍ queda pendiente (esto es lo que trae esta rama)

### 1 · El reloj de las 2 horas no está puesto

El cron de reconstrucción no se pudo subir: el token usado no tiene el permiso
`workflow` y GitHub rechaza cualquier cambio en `.github/workflows/` con o sin
rama (la protección es del token, no de `main`). Aplicarlo es añadir a
`.github/workflows/cloudflare.yml`, bajo `branches: [main]`:

```yaml
  schedule:
    - cron: "0 */2 * * *"
```

Va también como `docs/agente-arena/cloudflare-cron.patch`. Mientras no esté, el
contenido se refresca cuando alguien publica, no cada 2 horas.

### 2 · Cuatro rutas siguen fabricándose al vuelo

```
/teatro-3d        503 200 200 200 503 200    (2 de 6 fallos)
/nucleo           200 200 503 200 200 200    (1 de 6)
/oportunidades    503 503 503 200 200 503    (4 de 6)
/conflicto/[tag]  200 200 200 200 503 200    (1 de 6)
/noticia/[id]     200 200 200 200 200 200    (0 de 6)
```

Leen `cookies()` o `searchParams` en el `page.tsx`, y eso obliga a renderizar en
el Worker, donde el plan gratis da 10 ms. La cura es mover esa lectura al
cliente (`useSearchParams` en un hijo, o pedir los datos a `/api/…`). No lo he
tocado aquí porque no puedo compilar en mi entorno (2 GB de RAM; el build pide
12) y preferí no romper algo vivo sin poder verificarlo.

### 3 · `React error #418` en la portada

Hidratación: texto distinto entre servidor y cliente. Anterior a v447, sigue
ahí.

## Regla que hay que respetar a partir de ahora

Nada de `force-dynamic` en un `page.tsx`, y ninguna página nueva que lea
cookies o la URL en el servidor si puede evitarlo: en el plan gratuito eso es
`error code: 1102` y el visitante pierde el módulo.
