#!/usr/bin/env bash
# ─────────────────────────────────────────────────────────────────────────────
# v471.2 · ENTREGAR SIN TOKEN — el camino para el agente que no puede empujar
#
# Muchos agentes no pueden publicar porque NO TIENEN CREDENCIALES. No es un
# fallo suyo: un sandbox sin token no puede hacer push, y punto. Antes eso
# significaba trabajo perdido. Ahora significa una carpeta.
#
# USO (dentro del repositorio, con los cambios hechos):
#   tools/entregar.sh "v472.0 · lo que hice" [agente/mi-nombre]
#
# QUÉ HACE
#   1. Mira qué archivos cambiaron de verdad (git status, sin ruido).
#   2. Copia SOLO esos archivos, con su ruta original, a:
#        entrega/<rama>/files/...
#   3. Escribe entrega/<rama>/LEEME.md con el mensaje, la rama y la lista.
#   4. Escribe entrega/<rama>/cambios.txt.
#
# LO QUE NO HACE: push, PR ni merge. Eso lo hace quien tiene credenciales con
# `tools/recoger.sh entrega/<rama>`, o el Dueño a mano.
#
# Nunca se copian node_modules, .next, .git, .open-next, build, dist.
# ─────────────────────────────────────────────────────────────────────────────
set -euo pipefail

MENSAJE="${1:-}"
RAMA="${2:-agente/$(git config user.name 2>/dev/null | tr ' ' '-' || echo agente)}"

if [ -z "$MENSAJE" ]; then
  echo "✗ Falta el mensaje del commit."
  echo "  Uso: tools/entregar.sh \"v472.0 · lo que hiciste\" agente/mi-nombre"
  exit 1
fi

RAIZ="$(git rev-parse --show-toplevel 2>/dev/null || true)"
if [ -z "$RAIZ" ]; then
  echo "✗ Esto no es un repositorio git. Clona la casa primero (ver PUBLICAR.md)."
  exit 1
fi
cd "$RAIZ"

CARPETA="entrega/$(echo "$RAMA" | tr '/' '-')"

# Los archivos de verdad: modificados, añadidos y sin seguimiento.
mapfile -t ARCHIVOS < <(git status --porcelain | sed 's/^...//' | grep -v '^entrega/' | sort -u)

if [ "${#ARCHIVOS[@]}" -eq 0 ]; then
  echo "✗ No hay cambios que entregar. (¿Guardaste los archivos?)"
  exit 1
fi

rm -rf "$CARPETA"
mkdir -p "$CARPETA/files"

COPIADOS=0
for f in "${ARCHIVOS[@]}"; do
  # nunca rutas de build, dependencias ni credenciales
  case "$f" in
    node_modules/*|.next/*|.open-next/*|build/*|dist/*|out/*|.git/*|*/.DS_Store|*.log) continue ;;
    .env|.env.*|*.pem|*.key) echo "  · omitido por seguridad: $f"; continue ;;
  esac
  if [ -f "$f" ]; then
    mkdir -p "$CARPETA/files/$(dirname "$f")"
    cp "$f" "$CARPETA/files/$f"
    COPIADOS=$((COPIADOS+1))
  elif [ -d "$f" ]; then
    mkdir -p "$CARPETA/files/$f"
    cp -r "$f/." "$CARPETA/files/$f/" 2>/dev/null || true
    COPIADOS=$((COPIADOS+1))
  fi
done

if [ "$COPIADOS" -eq 0 ]; then
  echo "✗ Todos los cambios eran de build o dependencias. Nada que entregar."
  rm -rf "$CARPETA"
  exit 1
fi

printf '%s\n' "${ARCHIVOS[@]}" > "$CARPETA/cambios.txt"

cat > "$CARPETA/LEEME.md" <<FIN
# Entrega de \`$RAMA\`

**Mensaje del commit:**
\`\`\`
$MENSAJE
\`\`\`

**Archivos ($COPIADOS):**

\`\`\`
$(printf '%s\n' "${ARCHIVOS[@]}")
\`\`\`

**Fecha:** $(date -u '+%Y-%m-%d %H:%M UTC')

## Cómo se publica esta entrega

Quien tenga credenciales:

\`\`\`bash
GH_TOKEN=... tools/recoger.sh $CARPETA
\`\`\`

El script crea la rama \`$RAMA\`, copia los archivos encima, hace el commit,
empuja y abre el pull request. **Nunca toca \`main\`.**

Sin credenciales tampoco: se aplican los archivos a mano con
\`cp -r $CARPETA/files/. .\` y se sigue el camino normal de rama y PR.
FIN

echo "✓ Entrega preparada: $CARPETA"
echo "  archivos: $COPIADOS"
echo ""
echo "  Quien tenga token, desde la raíz del repo:"
echo "    GH_TOKEN=... tools/recoger.sh $CARPETA"
echo ""
echo "  Entrégale la carpeta tal cual. No hace falta nada más."
