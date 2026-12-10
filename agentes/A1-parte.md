# A1 · EL PARTE — «esto pasó anoche, en 60 segundos»

**Dueño de archivos:** `src/app/parte/, src/lib/parte/, .github/workflows/parte.yml`
**Reglas generales:** ver [`README.md`](README.md) y `PLAN-AGENTES.md`.

## Qué hay que hacer

1. **Snapshot y diferencia**: guardar el estado de cada corrida (`src/lib/parte/estado.ts`) y publicar
   sólo lo que cambió: «3 cables nuevos en Gaza, 1 en Sudán». Sin esto, el parte es una lista.
2. **Hora fija**: el workflow reconstruye a las 06:00 (America/Santo_Domingo) y deja la pieza fechada.
   Si no hay red, el parte anterior sigue en pie y lo declara.
3. **Serie de siete días** por frente, en tabla (no gráfico).

## Criterio de aceptación

7 días seguidos con parte · cada parte dice qué cambió respecto al anterior · **0 KB de JavaScript nuevo** · si la red falla: 200 y vacío honesto, nunca 500.

## Antes de empujar

```bash
npx tsc --noEmit                 # 0 errores
npx opennextjs-cloudflare build  # compila
GH_TOKEN=... tools/publicar.sh "v471.0 · A1 · EL PARTE — <resumen>" agente/a1-parte
```
