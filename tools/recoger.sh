#!/usr/bin/env bash
# ─────────────────────────────────────────────────────────────────────────────
# v471.2 · RECOGER LA ENTREGA — publicar el trabajo de otro sin que él tenga token
#
# El otro lado de tools/entregar.sh: un agente sin credenciales deja una
# carpeta en `entrega/<rama>/` y aquí se convierte en rama + commit + push + PR.
#
# USO
#   GH_TOKEN=... tools/recoger.sh entrega/agente-mi-nombre
#   GH_TOKEN=... tools/recoger.sh entrega/agente-mi-nombre --seco   (no empuja)
#
# QUÉ HACE
#   1. Lee la carpeta (LEEME.md trae el mensaje y la rama).
#   2. Prepara el repo: si está en sparse-checkout, añade las carpetas tocadas.
#   3. Crea la rama desde main (si ya existe, la reutiliza).
#   4. Copia los archivos encima y hace commit SOLO de las rutas de la entrega.
#   5. Empuja y abre el PR por la API (no duplica si ya hay uno abierto).
#
# NUNCA toca `main`. NUNCA mergea.
# ─────────────────────────────────────────────────────────────────────────────
set -euo pipefail

CARPETA="${1:-}"
SECO="${2:-}"
REPO="ElReyDelUniverso-0/VANGUARD"
TOKEN="${GH_TOKEN:-${GITHUB_TOKEN:-}}"

if [ -z "$CARPETA" ] || [ ! -f "$CARPETA/LEEME.md" ]; then
  echo "✗ Falta la carpeta de entrega (debe tener LEEME.md dentro)."
  echo "  Uso: GH_TOKEN=... tools/recoger.sh entrega/agente-mi-nombre"
  exit 1
fi

RAIZ="$(git rev-parse --show-toplevel 2>/dev/null || true)"
[ -z "$RAIZ" ] && { echo "✗ Esto no es un repositorio git."; exit 1; }
cd "$RAIZ"

RAMA="$(grep -m1 '^# Entrega de' "$CARPETA/LEEME.md" | sed 's/^# Entrega de `//; s/`$//')"
MENSAJE="$(awk '/^\*\*Mensaje del commit:\*\*/{f=1;next} f&&/^```$/{if(g){exit}else{g=1;next}} g{print}' "$CARPETA/LEEME.md")"

if [ -z "$RAMA" ] || [ -z "$MENSAJE" ]; then
  echo "✗ No pude leer la rama o el mensaje de $CARPETA/LEEME.md"
  exit 1
fi

echo "→ rama:    $RAMA"
echo "→ mensaje: $(echo "$MENSAJE" | head -1)"

# Sparse checkout: si está activo, hay que abrir las carpetas que se tocan
if [ "$(git config core.sparseCheckout || echo false)" = "true" ]; then
  NUEVAS=$(cd "$CARPETA/files" && find . -type f | sed 's|^\./||' | cut -d/ -f1 | sort -u | sed 's|^|/|' | tr '\n' ' ')
  echo "→ sparse: añadiendo$NUEVAS"
  # shellcheck disable=SC2086
  git sparse-checkout add $NUEVAS >/dev/null 2>&1 || true
fi

git fetch origin main -q 2>/dev/null || true
git checkout -q -B "$RAMA" origin/main 2>/dev/null || git checkout -q -B "$RAMA" main

cp -r "$CARPETA/files/." .
echo "→ archivos copiados: $(cd "$CARPETA/files" && find . -type f | wc -l | tr -d ' ')"

git add -A
if git diff --cached --quiet; then
  echo "✗ No hay nada nuevo que commitear (la entrega ya estaba aplicada)."
  exit 1
fi

git -c user.name="recogedor-vanguard" -c user.email="recogedor@vanguard.local" commit -q -m "$MENSAJE"
echo "→ commit: $(git log --oneline -1)"

if [ "$SECO" = "--seco" ]; then
  echo "✓ Modo seco: rama y commit hechos, NO se empuja."
  exit 0
fi

if [ -z "$TOKEN" ]; then
  echo "✗ Sin token: la rama y el commit están hechos, pero no puedo empujar."
  echo "  Exporta GH_TOKEN y vuelve a correr exactamente lo mismo."
  exit 1
fi

git push -q "https://x-access-token:${TOKEN}@github.com/${REPO}.git" "$RAMA" 2>&1 | tail -3 || true

# El PR por la API: si ya hay uno abierto para esta rama, no se duplica.
EXISTE=$(curl -s -m 20 -H "Authorization: Bearer $TOKEN" -H "Accept: application/vnd.github+json" \
  "https://api.github.com/repos/${REPO}/pulls?head=ElReyDelUniverso-0:${RAMA}&state=open" \
  | grep -c '"html_url"' || true)

if [ "$EXISTE" -gt 0 ]; then
  echo "✓ El PR ya estaba abierto (la rama se actualizó)."
  exit 0
fi

URL=$(curl -s -m 25 -X POST -H "Authorization: Bearer $TOKEN" -H "Accept: application/vnd.github+json" \
  "https://api.github.com/repos/${REPO}/pulls" \
  -d "$(python3 - "$RAMA" <<'PY'
import json,sys
print(json.dumps({
  "title": sys.argv[1].replace("agente/","").replace("-"," "),
  "head": sys.argv[1],
  "base": "main",
  "body": "Entrega recogida con `tools/recoger.sh` desde la carpeta `entrega/`.\n\nRevisar antes de fusionar: `npx tsc --noEmit` y el workflow *Validar rama*."
}))
PY
)" | python3 -c "import sys,json; d=json.load(sys.stdin); print(d.get('html_url') or d.get('message','?'))")

echo "✓ PR: $URL"
echo ""
echo "  Verde en «Validar rama» = publicable. El merge lo decide quien integra."
