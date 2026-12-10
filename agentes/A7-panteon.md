# A7 · EL PANTEÓN — status visible

**Dueño de archivos:** `src/lib/creadores/, src/app/creadores/`
**Reglas generales:** ver [`README.md`](README.md) y `PLAN-AGENTES.md`.

## Qué hay que hacer

Publicar, moderar y reconocer ya existe. Falta lo que hace famoso a un creador: **vistas y votos
públicos** por obra, perfil con historial y «Panteón»: el top 100 de creadores de la casa.

## Criterio de aceptación

Una obra publicada muestra vistas reales · top 100 calculado con datos, no escrito a mano · nadie puede inflar sus vistas desde el mismo aparato.

## Antes de empujar

```bash
npx tsc --noEmit                 # 0 errores
npx opennextjs-cloudflare build  # compila
GH_TOKEN=... tools/publicar.sh "v471.0 · A7 · EL PANTEÓN — <resumen>" agente/a7-panteon
```
