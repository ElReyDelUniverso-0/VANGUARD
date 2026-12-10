#!/usr/bin/env bash
# ─────────────────────────────────────────────────────────────────────────────
# v466.0 · PUBLICAR SIN PELEARSE CON NADIE
#
# Un solo comando para que el trabajo de un agente llegue al repositorio:
# rama propia, commit, push y pull request. No toca `main` nunca.
#
# USO
#   GH_TOKEN=github_pat_xxx tools/publicar.sh "v467.0 · lo que hiciste" agente/mi-nombre
#
#   El primer argumento es el mensaje del commit (obligatorio).
#   El segundo es el nombre de la rama (opcional; por defecto agente/<usuario>).
#   Si ya estás dentro del repositorio, se usa el de aquí; si no, se clona en
#   /tmp/vanguard-publicar con sparse checkout (no se baja 1,2 GB).
#
# QUÉ HACE
#   1. Comprueba que hay token (GH_TOKEN o GITHUB_TOKEN). Sin token no hay push.
#   2. Prepara el repositorio (clon disperso si hace falta).
#   3. Crea la rama desde main si no existe.
#   4. Añade todo, hace commit y empuja.
#   5. Abre el pull request por la API y te da la URL.
#
# LO QUE NO HACE: mergear. Eso lo decide quien integra (o el Dueño).
# ─────────────────────────────────────────────────────────────────────────────
set -euo pipefail

MENSAJE="${1:-}"
RAMA="${2:-agente/$(git config user.name 2>/dev/null | tr ' ' '-' || echo agente)}"
REPO="ElReyDelUniverso-0/VANGUARD"
TOKEN="${GH_TOKEN:-${GITHUB_TOKEN:-}}"
DESTINO="${VANGUARD_DIR:-/tmp/vanguard-publicar}"

if [ -z "$MENSAJE" ]; then
  echo "✗ Falta el mensaje del commit."
  echo "  Uso: GH_TOKEN=... tools/publicar.sh \"v467.0 · lo que hiciste\" agente/mi-nombre"
  exit 1
fi
if [ -z "$TOKEN" ]; then
  echo "✗ No hay token. Exporta GH_TOKEN (permiso de escritura en el repo)."
  echo "  Nunca lo escribas en un archivo del repositorio."
  exit 1
fi

# ── 1 · ¿estamos dentro del repo? ────────────────────────────────────────────
if git rev-parse --is-inside-work-tree >/dev/null 2>&1; then
  RAIZ="$(git rev-parse --show-toplevel)"
else
  if [ -d "$DESTINO/.git" ]; then
    RAIZ="$DESTINO"
  else
    echo "· Clonando (disperso) en $DESTINO…"
    git clone --depth 1 --filter=blob:none --sparse \
      "https://x-access-token:${TOKEN}@github.com/${REPO}.git" "$DESTINO" >/dev/null 2>&1
    RAIZ="$DESTINO"
  fi
fi
cd "$RAIZ"

git config user.name  "${GIT_AUTOR:-agente-vanguard}"
git config user.email "${GIT_CORREO:-agente-vanguard@users.noreply.github.com}"

# ── 2 · la rama ──────────────────────────────────────────────────────────────
ACTUAL="$(git rev-parse --abbrev-ref HEAD)"
if [ "$ACTUAL" != "$RAMA" ]; then
  if git show-ref --quiet "refs/heads/$RAMA"; then
    git checkout "$RAMA"
  else
    git checkout -b "$RAMA"
  fi
fi

# ── 3 · commit y push ────────────────────────────────────────────────────────
git add -A
if git diff --cached --quiet; then
  echo "· No hay nada nuevo que commitear: se empuja la rama tal cual."
else
  git commit -q -m "$MENSAJE"
  echo "✓ Commit hecho: $(git log --oneline -1)"
fi

git push -q "https://x-access-token:${TOKEN}@github.com/${REPO}.git" "$RAMA"
echo "✓ Rama empujada: $RAMA"

# ── 4 · el pull request ──────────────────────────────────────────────────────
API="https://api.github.com/repos/${REPO}/pulls"
EXISTE="$(curl -s -H "Authorization: Bearer ${TOKEN}" \
  "${API}?head=ElReyDelUniverso-0:${RAMA}&state=open" | grep -c '"html_url"' || true)"

if [ "${EXISTE:-0}" -gt 0 ]; then
  echo "· Ya había un PR abierto para esta rama."
else
  TITULO="$(printf '%s' "$MENSAJE" | head -1)"
  curl -s -X POST -H "Authorization: Bearer ${TOKEN}" \
    -H "Accept: application/vnd.github+json" "$API" \
    -d "$(python3 - "$TITULO" "$RAMA" <<'PY'
import json, sys
titulo, rama = sys.argv[1], sys.argv[2]
print(json.dumps({
  "title": titulo[:200],
  "head": rama,
  "base": "main",
  "body": "Rama publicada con `tools/publicar.sh`.\n\n"
          "El workflow **Validar rama** compila esta rama sin tocar producción.\n"
          "Si sale verde, quien integra puede fusionar: `main` dispara "
          "`cloudflare.yml` y publica en unos 10 minutos.\n\n"
          "Recuerda el checklist de `PUBLICAR.md`."
}))
PY
)" >/dev/null
  echo "✓ Pull request abierto."
fi

echo ""
echo "  PR:        https://github.com/${REPO}/pulls?q=is%3Apr+head%3A${RAMA}"
echo "  Validación: https://github.com/${REPO}/actions"
echo "  Producción (sólo tras el merge): https://vanguard.vanguard-casa.workers.dev"
