# A5 · EL ESCUADRÓN — la tribu (la última)

**Dueño de archivos:** `src/app/escuadron/, src/app/api/escuadron/, migración D1`
**Reglas generales:** ver [`README.md`](README.md) y `PLAN-AGENTES.md`.

## Qué hay que hacer

Grupos de 4 con chat, presencia y rival semanal. **Sin WebSockets**: D1 + sondeo cada 20 s mientras
la pantalla está abierta, y nada cuando se cierra.

## Criterio de aceptación

4 personas sin perder mensajes · 0 coste cuando nadie mira · bloquear y reportar · ninguna notificación fuera de la pantalla. **No se empieza hasta que A1–A4 estén cerradas.**

## Antes de empujar

```bash
npx tsc --noEmit                 # 0 errores
npx opennextjs-cloudflare build  # compila
GH_TOKEN=... tools/publicar.sh "v471.0 · A5 · EL ESCUADRÓN — <resumen>" agente/a5-escuadron
```
