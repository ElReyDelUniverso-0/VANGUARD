# MULTIAGENTE · VANGUARD

Siete tareas, con dueño de archivos, para que varios agentes trabajen sin pisarse.
El plan completo —qué existe ya, qué falta, criterios de aceptación— está en `PLAN-AGENTES.md`.

## Reglas de la casa (valen para los siete)

1. **Una rama, un PR.** `agente/<nombre>-<tema>`. **Nunca `main`.**
2. **Medir antes y después**: peso de la página y peticiones. Si engorda, se cambia la tarea.
3. **Nada de JavaScript nuevo en el layout** sin justificarlo por escrito.
4. **`localStorage` primero, red después.** Sin red: el último dato, nunca pantalla en blanco.
5. **Vacíos honestos**: sin datos se dice, no se rellena.
6. **No tocar archivos que no son tuyos.** Si los necesitas, espera al merge del otro.

## Las tareas

| # | brief | dueño de archivos | depende de |
|---|---|---|---|
| A1 | [El Parte](A1-parte.md) | `src/app/parte`, `src/lib/parte`, `.github/workflows/parte.yml` | — |
| A2 | [El Pulso](A2-pulso.md) | `public/sw.js`, `src/app/api/push`, `registro-sw.tsx` | — |
| A3 | [El Feed](A3-feed.md) | `src/app/hoy`, `src/lib/feed` | — |
| A4 | [La Racha](A4-racha.md) | `src/lib/retention.ts`, `src/components/retorno` | — |
| A5 | [El Escuadrón](A5-escuadron.md) | `src/app/escuadron`, `src/app/api/escuadron` | A1–A4 cerradas |
| A6 | [El Wrapped](A6-wrapped.md) | `src/app/wrapped`, `src/app/api/og/wrapped` | A1, A4 |
| A7 | [El Panteón](A7-panteon.md) | `src/lib/creadores`, `src/app/creadores` | A3 |

## Cómo se publica

```bash
GH_TOKEN=... tools/publicar.sh "v471.0 · A1 El Parte — la diferencia" agente/a1-parte
```

Verde en *Validar rama* = publicable. Rojo = el error está en el log.
