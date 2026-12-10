# A2 · EL PULSO — la notificación que llega antes

**Dueño de archivos:** `public/sw.js, src/app/api/push/, src/components/vanguard/registro-sw.tsx`
**Reglas generales:** ver [`README.md`](README.md) y `PLAN-AGENTES.md`.

## Qué hay que hacer

1. **Suscripción push (VAPID)** con permiso explícito tras un gesto, y **botón para desactivarla**.
2. **Cola en D1**: quién está suscrito, qué se le avisó y cuándo (para no repetir).
3. **Regla dura: máximo 1 alerta al día**, y sólo si el evento está verificado en dos fuentes.

## Criterio de aceptación

Permiso sólo tras gesto · desactivar funciona y borra la suscripción · máx. 1 push/día · qué se avisa y qué no, escrito en `/metodo`.

## Antes de empujar

```bash
npx tsc --noEmit                 # 0 errores
npx opennextjs-cloudflare build  # compila
GH_TOKEN=... tools/publicar.sh "v471.0 · A2 · EL PULSO — <resumen>" agente/a2-pulso
```
