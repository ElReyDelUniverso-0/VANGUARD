#!/usr/bin/env bash
# ─────────────────────────────────────────────────────────────────────────────
# v471.3 · APLICAR UNA ENTREGA PEGADA — el camino de verdad más fácil
#
# El Dueño no tiene que aprender nada: copia lo que le dé la otra IA y lo pega
# en el chat. El agente con credenciales (Arena) corre esto y publica.
#
# FORMATO QUE TIENE QUE TRAER LA OTRA IA (texto plano, nada más):
#
#   === MENSAJE: v472.0 · lo que hice ===
#   === RAMA: agente/mi-nombre ===
#   === ARCHIVO: src/app/loquesea/page.tsx ===
#   <contenido COMPLETO del archivo, tal cual>
#   === ARCHIVO: src/lib/otra-cosa.ts ===
#   <contenido COMPLETO>
#   === FIN ===
#
# USO
#   GH_TOKEN=... tools/aplicar-entrega.sh entrega.txt
#   GH_TOKEN=... tools/aplicar-entrega.sh entrega.txt --seco
#
# QUÉ HACE
#   1. Lee el texto pegado y separa los archivos.
#   2. Comprueba que ninguna ruta sea peligrosa (nada de `..`, /absolutas,
#      node_modules, .git, .env, .github/workflows).
#   3. Crea la rama desde main, escribe los archivos, commit, push y PR.
#
# NUNCA toca `main`. NUNCA mergea. NUNCA guarda credenciales.
# ─────────────────────────────────────────────────────────────────────────────
set -euo pipefail

ENTRADA="${1:-}"
SECO="${2:-}"
REPO="ElReyDelUniverso-0/VANGUARD"
TOKEN="${GH_TOKEN:-${GITHUB_TOKEN:-}}"

[ -z "$ENTRADA" ] || [ ! -f "$ENTRADA" ] && {
  echo "✗ Uso: GH_TOKEN=... tools/aplicar-entrega.sh entrega.txt [--seco]"
  exit 1
}

RAIZ="$(git rev-parse --show-toplevel 2>/dev/null || true)"
[ -z "$RAIZ" ] && { echo "✗ Esto no es un repositorio git."; exit 1; }
cd "$RAIZ"

# `find`/`mkdir` en sistemas sin bash 4
python3 - "$ENTRADA" <<'PY' > /tmp/_entrega_plan.tsv
import re, sys, pathlib
texto = pathlib.Path(sys.argv[1]).read_text(encoding="utf-8", errors="replace")
mensaje = ""
rama = ""
m = re.search(r"^===\s*MENSAJE:\s*(.+?)\s*===\s*$", texto, re.M)
if m: mensaje = m.group(1).strip()
m = re.search(r"^===\s*RAMA:\s*(.+?)\s*===\s*$", texto, re.M)
if m: rama = m.group(1).strip()

partes = re.split(r"^===\s*ARCHIVO:\s*(.+?)\s*===\s*$", texto, flags=re.M)
# partes = [antes, ruta1, cuerpo1, ruta2, cuerpo2, ...]
archivos = []
for i in range(1, len(partes) - 1, 2):
    ruta = partes[i].strip()
    cuerpo = partes[i + 1]
    cuerpo = re.sub(r"^===\s*FIN\s*===\s*$", "", cuerpo, flags=re.M)
    cuerpo = re.sub(r"\n=== ARCHIVO:.*$", "", cuerpo, flags=re.S)
    if cuerpo.startswith("\n"): cuerpo = cuerpo[1:]
    # tolerancia: si la IA envolvió el archivo en ``` ... ```, se quita
    lineas = cuerpo.split("\n")
    while lineas and lineas[0].strip().startswith("```"): lineas.pop(0)
    while lineas and lineas[-1].strip() == "": lineas.pop()
    while lineas and lineas[-1].strip().startswith("```"): lineas.pop()
    while lineas and lineas[-1].strip() == "": lineas.pop()
    cuerpo = "\n".join(lineas)
    if not cuerpo.endswith("\n"): cuerpo += "\n"
    archivos.append((ruta, cuerpo))

malas = []
for ruta, _ in archivos:
    if (ruta.startswith("/") or ".." in pathlib.PurePosixPath(ruta).parts
        or ruta.startswith(("node_modules", ".git", ".next", ".open-next"))
        or ruta.endswith((".env", ".pem", ".key"))
        or ruta.startswith(".github/workflows/")):
        malas.append(ruta)

print(f"MSG\t{mensaje}")
print(f"RAMA\t{rama}")
for ruta, cuerpo in archivos:
    print(f"OK\t{ruta}\t{len(cuerpo)}")
for ruta in malas:
    print(f"MALA\t{ruta}")
PY

MENSAJE=$(awk -F'\t' '$1=="MSG"{print $2; exit}' /tmp/_entrega_plan.tsv | sed 's/^[[:space:]]*//; s/[[:space:]]*$//')
RAMA=$(awk -F'\t' '$1=="RAMA"{print $2; exit}' /tmp/_entrega_plan.tsv | sed 's/^[[:space:]]*//; s/[[:space:]]*$//')
[ -z "$MENSAJE" ] && MENSAJE="Entrega sin mensaje — revisar antes de fusionar"
[ -z "$RAMA" ] && RAMA="agente/entrega-$(date -u +%Y%m%d-%H%M)"

MALAS=$(awk -F'\t' '$1=="MALA"{print $2}' /tmp/_entrega_plan.tsv)
if [ -n "$MALAS" ]; then
  echo "✗ La entrega trae rutas que no se aceptan:"
  echo "$MALAS" | sed 's/^/    /'
  echo "  (rutas absolutas, .., node_modules, .env, *.pem, *.key o .github/workflows/)"
  exit 1
fi

TOTAL=$(awk -F'\t' '$1=="OK"' /tmp/_entrega_plan.tsv | wc -l | tr -d ' ')
[ "$TOTAL" -eq 0 ] && { echo "✗ No encontré ningún bloque «=== ARCHIVO: ruta ===»."; exit 1; }

echo "→ rama:    $RAMA"
echo "→ mensaje: $MENSAJE"
echo "→ archivos: $TOTAL"
awk -F'\t' '$1=="OK"{printf "    %-58s %s B\n", $2, $3}' /tmp/_entrega_plan.tsv

git fetch origin main -q 2>/dev/null || true
git checkout -q -B "$RAMA" origin/main 2>/dev/null || git checkout -q -B "$RAMA" main

python3 - "$ENTRADA" <<'PY'
import re, sys, pathlib
texto = pathlib.Path(sys.argv[1]).read_text(encoding="utf-8", errors="replace")
partes = re.split(r"^===\s*ARCHIVO:\s*(.+?)\s*===\s*$", texto, flags=re.M)
for i in range(1, len(partes) - 1, 2):
    ruta = partes[i].strip()
    cuerpo = partes[i + 1]
    cuerpo = re.sub(r"^===\s*FIN\s*===\s*$", "", cuerpo, flags=re.M)
    cuerpo = re.sub(r"\n=== ARCHIVO:.*$", "", cuerpo, flags=re.S)
    if cuerpo.startswith("\n"): cuerpo = cuerpo[1:]
    lineas = cuerpo.split("\n")
    while lineas and lineas[0].strip().startswith("```"): lineas.pop(0)
    while lineas and lineas[-1].strip() == "": lineas.pop()
    while lineas and lineas[-1].strip().startswith("```"): lineas.pop()
    while lineas and lineas[-1].strip() == "": lineas.pop()
    cuerpo = "\n".join(lineas)
    if not cuerpo.endswith("\n"): cuerpo += "\n"
    destino = pathlib.Path(ruta)
    destino.parent.mkdir(parents=True, exist_ok=True)
    destino.write_text(cuerpo, encoding="utf-8")
    print(f"  escrito {ruta}")
PY

git add -A
if git diff --cached --quiet; then
  echo "✗ Nada cambió respecto a main: la entrega es idéntica a lo que ya hay."
  exit 1
fi
git -c user.name="recogedor-vanguard" -c user.email="recogedor@vanguard.local" commit -q -m "$MENSAJE"
echo "→ commit: $(git log --oneline -1)"

if [ "$SECO" = "--seco" ]; then
  echo "✓ Modo seco: aplicado y commiteado, NO se empuja."
  exit 0
fi
[ -z "$TOKEN" ] && { echo "✗ Sin token: commit hecho, no puedo empujar. Exporta GH_TOKEN."; exit 1; }

git push -q "https://x-access-token:${TOKEN}@github.com/${REPO}.git" "$RAMA" 2>&1 | tail -3 || true

URL=$(curl -s -m 25 -X POST -H "Authorization: Bearer $TOKEN" -H "Accept: application/vnd.github+json" \
  "https://api.github.com/repos/${REPO}/pulls" \
  -d "$(python3 - "$RAMA" "$MENSAJE" <<'PY'
import json,sys
print(json.dumps({
  "title": sys.argv[2][:120],
  "head": sys.argv[1],
  "base": "main",
  "body": "Entrega **pegada** y aplicada con `tools/aplicar-entrega.sh`.\n\nRevisar antes de fusionar: *Validar rama* en verde y `npx tsc --noEmit`.\n\nEl merge lo decide quien integra."
}))
PY
)" | python3 -c "import sys,json; d=json.load(sys.stdin); print(d.get('html_url') or d.get('message','?'))")

echo "✓ PR: $URL"
