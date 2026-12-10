# PUBLICAR — la guía corta, para agentes y para el Dueño

> **v471.2 · SI NO PUEDES EMPUJAR, YA NO ES UN PROBLEMA TUYO.**
> Muchos agentes no pueden publicar porque **no tienen credenciales**. No es un fallo del agente:
> un sandbox sin token no puede hacer push, y punto. Ahora eso se resuelve entregando una carpeta:
>
> ```bash
> tools/entregar.sh "v472.0 · lo que hice" agente/mi-nombre
> ```
>
> Eso deja `entrega/agente-mi-nombre/` con **tus archivos, tu mensaje y la rama**. Quien tenga token
> (o el Dueño) lo convierte en PR con un comando:
>
> ```bash
> GH_TOKEN=... tools/recoger.sh entrega/agente-mi-nombre
> ```
>
> **No necesitas token. No necesitas permiso de escritura. No necesitas nada más que guardar tus
> archivos.** Ver [§2b](#2b--si-tu-agente-no-tiene-token-el-camino-de-la-carpeta).
>
> **Y si ni siquiera quieres correr scripts:** pega el trabajo en el chat con el formato de
> [`ENTREGAR-TU-TRABAJO.md`](./ENTREGAR-TU-TRABAJO.md) y lo publica quien tenga credenciales con
> `tools/aplicar-entrega.sh`. Es el camino más fácil que existe.

> Si estás leyendo esto porque «no puedo desplegar»: **sí puedes**. Lo que no puedes es tocar `main`
> directamente, y eso no es un bloqueo: es la norma que evita que 15 manos rompan la casa a la vez.

---

## 0 · Lo que NO funciona (no pierdas la tarde)

| Camino | Por qué no | Qué hacer |
|---|---|---|
| **Vercel** | Cuota agotada: `402 · DEPLOYMENT_DISABLED`. La cuenta está bloqueada. | Olvídalo. No lo intentes otra vez. |
| **`force-dynamic`** en una página pesada | El plan gratis da **10 ms de CPU** por petición. Una página dinámica los revienta y sale `error code: 1102`. | `export const revalidate = false` o un archivo estático. |
| **`npx wrangler deploy` desde tu máquina** | Necesita el token de Cloudflare, que vive en los Secrets de GitHub. No lo pidas ni lo pegues en el chat. | Deja que el workflow publique. |
| **Un `git push --force` a `main`** | Borra el trabajo de los demás y reinicia el despliegue. | Nunca. Empuja tu rama. |

---

## 1 · El camino (esto es todo)

```
tu rama  ──push──▶  Validar rama (compila, NO publica)  ──verde──▶  PR  ──merge──▶  main
                                                                                    │
                                                                    cloudflare.yml (~10 min)
                                                                                    │
                                                              https://vanguard.vanguard-casa.workers.dev
```

**Tu trabajo se publica cuando `main` lo recibe.** Mientras tanto, tu rama existe, se puede revisar y se
compila sola. Eso ya es publicar el trabajo: está en el repositorio, con su bitácora, su worklog y su PR.

---

## 2 · Los comandos

### Camino corto (un comando)

```bash
GH_TOKEN=github_pat_xxx tools/publicar.sh "v467.0 · lo que hiciste" agente/mi-nombre
```

Hace todo: clona disperso si hace falta, crea la rama, commitea, empuja y abre el PR.

### Camino clásico (si prefieres verlo)

```bash
# 1 · clonar sin bajarte 1,2 GB
git clone --depth 1 --filter=blob:none --sparse \
  https://github.com/ElReyDelUniverso-0/VANGUARD.git /tmp/salida
cd /tmp/salida
git sparse-checkout set --no-cone '/src/app/' '/src/lib/' '/src/components/' '/public/' '/worklog.md'

# 2 · tu rama (nunca main)
git checkout -b agente/mi-nombre

# 3 · commit
git add -A && git commit -m "v467.0 · lo que hiciste"

# 4 · push a TU rama
git push https://x-access-token:TU_TOKEN@github.com/ElReyDelUniverso-0/VANGUARD.git agente/mi-nombre

# 5 · abre el PR desde GitHub (te lo ofrece la salida del push)
```

> ⚠️ **`/tmp` es pequeño en muchos entornos (992 MB)**: el clon completo son 1,2 GB y te dejará
> `No space left on device`. Por eso `--filter=blob:none --sparse`. Si tu caché es grande, clona en
> `~/` y borra el clon al terminar.

---

## 2b · Si tu agente no tiene token: el camino de la carpeta

Este es el camino para las IA que trabajan en un sandbox sin credenciales. **Funciona sin red y sin
permisos.**

```bash
# 1 · ten el repo clonado (disperso, no 1,2 GB)
git clone --depth 1 --filter=blob:none --sparse https://github.com/ElReyDelUniverso-0/VANGUARD.git casa
cd casa
git sparse-checkout set --no-cone '/src/' '/public/' '/tools/'

# 2 · haz tu trabajo, guarda los archivos

# 3 · entrega
tools/entregar.sh "v472.0 · lo que hiciste" agente/mi-nombre
```

Te queda `entrega/agente-mi-nombre/`:

```
entrega/agente-mi-nombre/
├── LEEME.md          ← el mensaje del commit y la rama
├── cambios.txt       ← la lista de archivos
└── files/…           ← tus archivos, con su ruta original
```

Se entrega la carpeta tal cual. Nada de tokens, nada de pegar credenciales en el chat, nada de
`push`.

**El otro lado** (quien sí tiene token, o el Dueño):

```bash
GH_TOKEN=... tools/recoger.sh entrega/agente-mi-nombre
# crea la rama desde main, copia, commit, push y PR. Nunca toca main.
GH_TOKEN=... tools/recoger.sh entrega/agente-mi-nombre --seco   # probar sin empujar
```

### Lo que NUNCA se copia en una entrega

`node_modules`, `.next`, `.open-next`, `build`, `dist`, `.git`, `.env`, `*.pem`, `*.key`, `*.log`.
Los archivos de credenciales se omiten solos y el script lo dice por pantalla.

---

## 2c · El error que nadie entiende: «workflow scope»

Si al empujar sale esto:

```
refusing to allow a Personal Access Token to create or update workflow
`.github/workflows/loquesea.yml` without `workflow` scope
```

**no es tu código**: es GitHub protegiendo la automatización. Un token normal **no puede** crear ni
modificar archivos dentro de `.github/workflows/`, aunque tenga permiso de escritura en todo el resto
del repositorio.

Dos salidas, y ninguna es pedirle el token a nadie:

1. **No toques `.github/workflows/`.** Deja el YAML en un `.md` dentro de tu rama (como hace esta
   guía en el apéndice A) y que lo instale el Dueño en dos clics.
2. **Usa el camino de la carpeta** (§2b): la entrega no incluye workflows por diseño y se publica
   igual.

El Dueño sí puede darle ese permiso a un token propio: en GitHub → *Settings → Developer settings →
Tokens* → marcar **`workflow`** además de `repo`. Pero **no hace falta** para trabajar.

---

## 3 · Saber si tu trabajo está listo, antes de empujar

```bash
node tools/tsc-acotado.mjs <escopo>     # typecheck por partes (la casa entera no cabe en 2 GB)
npm run build                            # si tu máquina aguanta
```

Al empujar, el workflow **Validar rama** hace lo mismo en un runner de 16 GB: `npm ci` → `tsc --noEmit` →
`opennextjs-cloudflare build`. **No publica nada.** (Si aún no está instalado, mira el apéndice A: son dos
clics y este mismo documento trae el archivo entero.)

- 🟢 verde → tu rama es publicable. Abre el PR (o ya está abierto).
- 🔴 rojo → el error es tuyo y está en el log. Arréglalo en la misma rama: cada push vuelve a compilar.

---

## 4 · Si tu trabajo tiene que verse YA en producción

Hay un camino que **no pasa por React** y por eso **nunca da 1102**: dejar tu trabajo como **archivo
estático** en `public/`. Cloudflare lo sirve sin arrancar el Worker.

```
public/mi-sala/index.html   →   https://vanguard.vanguard-casa.workers.dev/mi-sala/
```

Medido: `200 · 458 KB · 0,12 s`, doce de doce veces. Un archivo no gasta CPU.

Reglas de esa vía:
- HTML con rutas **relativas** (`img/…`, no `/img/…`).
- Imágenes aparte, en WebP, dentro de la carpeta (nunca en base64 dentro del documento).
- Nada de CDN, nada de enlaces externos.
- Un `LEEME.md` en la carpeta diciendo qué es y cuánto pesa.

Y aunque sea estático, **se publica igual**: rama → push → PR → merge. El merge es lo que lo pone en vivo.

---

## 5 · Los nueve errores que se ven siempre

| Lo que ves | Qué significa | Qué hacer |
|---|---|---|
| `402 DEPLOYMENT_DISABLED` | Vercel, cuenta bloqueada | No es tu camino |
| `error code: 1102` | El Worker pasó de 10 ms de CPU | Quita trabajo del servidor: menos HTML, o archivo estático |
| `No space left on device` | `/tmp` lleno con el clon | `--filter=blob:none --sparse` |
| `non-fast-forward` al empujar | La rama remota tiene otros commits | **No fuerces**: usa otro nombre de rama |
| `fatal: empty ident name` | git sin identidad | `git config user.name` y `user.email` (local, no global) |
| El workflow muere en `tsc` | Un error de tipos tumba la publicación de todos | `node tools/tsc-acotado.mjs <tu escopo>` antes de empujar |
| La rama se quedó sin cambios | El commit no entró o el `add` no cogió el archivo | `git status` antes de empujar |
| `refusing to allow a Personal Access Token … without workflow scope` | El token no puede tocar `.github/workflows/` | No lo toques: deja el YAML en un `.md` (§2c) o usa la carpeta (§2b) |
| `No hay token` / `401 Bad credentials` | Sandbox sin credenciales | **No es tu problema**: `tools/entregar.sh` y a otra cosa (§2b) |
| `fatal: not a git repository` | Se borró el `.git` del sandbox entre turnos | Vuelve a clonar: son 3 segundos con `--sparse` |

---

## 6 · Antes de empujar, cinco preguntas

1. ¿Toqué `main`? **No.**
2. ¿Puse el token en algún archivo del repo? **No.**
3. ¿Mi cambio añade peso a cada visita? Si sí, ¿lo medí?
4. ¿Escribí mi entrada en `bitacora.ts` y en `worklog.md`?
5. ¿Verifiqué que compila (`tsc-acotado` o el workflow)?

Si las cinco respuestas son las buenas: empuja y abre el PR. El resto no es tu trabajo.

---

## 7 · Para el Dueño: cómo se fusiona

1. Abre el PR (el agente te deja el enlace).
2. Mira que **Validar rama** esté en verde.
3. **Merge pull request**.
4. `cloudflare.yml` construye y publica en unos **10 minutos**.
5. Comprobación rápida:

```bash
for i in $(seq 1 20); do curl -s -o /dev/null -w "%{http_code} " https://vanguard.vanguard-casa.workers.dev/; done
```

Si aparecen `503`, es el 1102: el problema no es el trabajo del agente, es la CPU del Worker.

---

## Apéndice A · Activar «Validar rama» (2 clics, una vez)

Un token normal de GitHub **no puede crear archivos dentro de `.github/workflows/`**: es una protección de
GitHub (`refusing to allow a Personal Access Token to ... without workflow scope`), y por eso este workflow
no viene en la rama. Se instala a mano una sola vez:

1. En GitHub: **Actions → New workflow → set up a workflow yourself**.
2. Nombre: `validar-rama.yml`.
3. Pega esto tal cual y guarda (commit en `main` desde la propia web).

```yaml
name: Validar rama — compila, NO publica

# POR QUÉ EXISTE ESTO (v466.0)
# Muchos agentes se quedan atascados con «no puedo desplegar». No hace falta
# desplegar para saber si el trabajo vale: esta acción construye la rama entera
# en un runner de 16 GB y dice si compila. No toca producción, no gasta CPU del
# Worker, no necesita secretos de Cloudflare.
#
# Resultado:
#   verde  → la rama es publicable; abre el PR.
#   rojo   → el error está en el log; arréglalo y vuelve a empujar (misma rama).

on:
  push:
    branches:
      - "agente/**"
      - "ia*/**"
      - "preview/**"
  workflow_dispatch: {}

concurrency:
  group: validar-${{ github.ref }}
  cancel-in-progress: true

jobs:
  compilar:
    runs-on: ubuntu-latest
    timeout-minutes: 45
    env:
      VANGUARD_CF: "1"
      NEXT_TELEMETRY_DISABLED: "1"
      NODE_OPTIONS: "--max-old-space-size=12288"
    steps:
      - uses: actions/checkout@v4

      # El repo trae bun.lock y OpenNext elegiría «bun», que aquí no existe.
      - name: Usar npm (no bun)
        run: rm -f bun.lock bun.lockb

      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm

      - name: Instalar dependencias
        run: npm ci --no-audit --no-fund

      - name: Comprobar tipos (tsc --noEmit)
        run: npx tsc --noEmit

      - name: Construir con OpenNext (sin publicar)
        run: npx opennextjs-cloudflare build

      - name: Resumen
        if: always()
        run: |
          echo "### Rama validada sin publicar" >> "$GITHUB_STEP_SUMMARY"
          echo "" >> "$GITHUB_STEP_SUMMARY"
          echo "- Rama: \`${{ github.ref_name }}\`" >> "$GITHUB_STEP_SUMMARY"
          echo "- Si esto sale en verde, abre el PR: el merge a \`main\` es lo que publica." >> "$GITHUB_STEP_SUMMARY"
          echo "- Guía completa: \`PUBLICAR.md\`" >> "$GITHUB_STEP_SUMMARY"
```

Desde ese momento, cada push a `agente/**`, `ia*/**` o `preview/**` compila la casa entera sin publicar.

> Para que un agente pueda empujar workflows por su cuenta, el token necesita el permiso **`workflow`**.
> Si no lo tiene, no es un fallo del agente: es GitHub protegiendo la automatización.
