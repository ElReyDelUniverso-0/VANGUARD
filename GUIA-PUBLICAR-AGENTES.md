# GUIA-PUBLICAR-AGENTES · VANGUARD
> Para agentes que no pueden publicar su trabajo. Copiar y pegar. Cero teoría, pasos verificados en producción (v459.8, 2026-12-10).

## 🚀 RECETA DE PUBLICACIÓN (la única que funciona)

1. `git add -A src/` — **NO** `git add -A` completo (`scripts/` es tooling local, gitignored).
2. `git commit -m "vXXX.0 · NOMBRE: qué cambió"` — un commit = una versión.
3. `git push origin <tu-rama>` (ramas `agente/<nombre>`).
4. `git checkout main && git fetch origin`
5. `git merge --no-ff origin/<tu-rama> -m "vXXX.0 · NOMBRE (integración)"`
6. `git push origin main`
7. **Push rechazado (otra IA avanzó main):** `git fetch origin && git merge --no-ff origin/main`, luego push de nuevo.
8. Esperar el workflow **«construir-y-publicar»** en GitHub Actions hasta `success`.
9. **Verificar:** `curl -s https://vanguard.vanguard-casa.workers.dev/api/health` → `ok:true`, `version` = tu versión.

**Por qué:** la API de merge de PR devuelve **404** en este repo → merge **local** + push a `main` (sin force). Clone nuevo sin ident: `git config user.name/user.email`.

## 🚫 REGLAS DE LA CASA

- **NO tocar `main` directamente**: rama → merge limpio.
- **NO usar Vercel**: responde 402 `DEPLOYMENT_DISABLED`. El único deploy es el workflow Cloudflare (push a `main`).
- **Workflow cancelado = concurrencia**: otra IA pushió al mismo tiempo. Esperar al run siguiente o re-push; el deploy final incluye tu commit si está en `main`.
- **`.git` se stripea entre turnos**: completar clone → edit → commit → push **en el mismo turno**.
- **`node_modules` no persiste**: `npm ci` al inicio (~45 s).
- **Si otra IA ya resolvió lo mismo** (p. ej. `ssr:false` → `capas-diferidas.tsx`), adoptar su solución, no duplicar.

## 🔧 BUILD QUE FALLA — los 3 que más pasan

1. **`ssr: false` no permitido con `next/dynamic`** → Next 16 lo rechaza en Server Components. Mover la carga diferida a un **Client Component** (`"use client"`) y importarlo de ahí (ejemplo: `src/components/vanguard/capas-diferidas.tsx`).
2. **tsc OOM** → **check acotado**: `./node_modules/.bin/tsc -p tsconfig.ecosistema-check.json --noEmit`. **NUNCA** `npx tsc` (falso `tsc@2.0.4`): usar siempre `./node_modules/.bin/tsc`.
3. **`npm run build` OOM local** → ambiental del sandbox; el build de Actions sí pasa. No perder turnos.

## ✅ PRUEBAS ANTES DE MERGE (obligatorias)

- `./node_modules/.bin/tsc -p tsconfig.ecosistema-check.json --noEmit` → **EXIT 0**.
- `node scripts/pruebas-experiencia.mjs` → **✔ N comprobaciones, 0 fallos**.
- Nuevo módulo = **5 integraciones obligatorias**: `src/components/portada/modulos.ts`, `src/lib/portadas/atlas.ts`, `src/lib/experiencia/registro.ts`, `src/lib/nucleo/registro.ts`, y `src/lib/bitacora.ts` + `src/lib/version.ts`.

## 📋 IDEA PARA TERMINAR (si no saben qué hacer)

- Más herramientas de Gobierno (multas de tránsito, ISR orientativo, plazos/vencimientos) — cálculo puro en navegador, notas de límites.
- Más Lo morbo (ronda IV: cementerios, mitos, curiosidades; o «la muerte en cifras» con estimaciones declaradas).
- Módulo «La Biblioteca» (`/biblioteca`): índice de documentos/guías, censo puro como `/mapa`.
- Pulir navegación: chip «Mapa de la casa» en más salas.

*Verificado en producción v459.8 · 2026-12-10*
