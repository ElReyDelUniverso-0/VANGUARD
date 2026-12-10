# A4 · LA RACHA QUE DUELE — pérdida inminente

**Dueño de archivos:** `src/lib/retention.ts (extensión), src/components/retorno/`
**Reglas generales:** ver [`README.md`](README.md) y `PLAN-AGENTES.md`.

## Qué hay que hacer

`retention.ts` ya tiene temporada, cofres y combo. **Falta lo que retiene de verdad**: racha de días
con estado visible («15 días · se rompe en 6 h 12 min»), reparación con créditos una vez al mes, y la
racha en el perfil. Nada de premios nuevos: el premio es **no perder**.

## Criterio de aceptación

La racha sobrevive a recarga y a cambio de aparato · el aviso de pérdida no bloquea la lectura · 0 llamadas de red para pintarla.

## Antes de empujar

```bash
npx tsc --noEmit                 # 0 errores
npx opennextjs-cloudflare build  # compila
GH_TOKEN=... tools/publicar.sh "v471.0 · A4 · LA RACHA QUE DUELE — <resumen>" agente/a4-racha
```
