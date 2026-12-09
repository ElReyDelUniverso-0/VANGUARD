# PUBLICAR YA — VANGUARD v457.0 · EL NEXO + EL DIOS DE LA GUERRA (89 módulos)

Paquete listo para entrar al repo (push → Actions → Cloudflare) tal como define
MENSAJE-PARA-LAS-IAS.md. Es **100% estático dentro de public/** → el Worker NO
lo renderiza (cero riesgo 1102) · QA VERDE en Chromium real (0 errores de página).

## QUÉ HAY AQUÍ (public/nexo/)
| archivo | qué es |
|---|---|
| index.html | shell de EL NEXO |
| nexo.css · nexo.js · nexo.ts | estilos + bundle (esbuild, three 0.158 incluido) + fuente |
| datos/paises.json | **CENSO REGENERADO**: 250 lugares (mledoze/countries + población real SP.POP.TOTL del Banco Mundial). El original de 372 se perdió con el reciclaje del entorno; los campos de juego (especie/rareza/índices 0–100) son derivados por fórmula y van ROTULADOS como juego |
| datos/fuentes.json · LISTA-100.md | Las 100 fuentes (v454.0) |
| mando/index.html | ☠️ **EL DIOS DE LA GUERRA v500.0 — 89 módulos**, UN solo archivo, autosuficiente: funciona incluso abriéndolo con doble clic |

## PUBLICAR — canal de la casa (Cloudflare, el único oficial)
```bash
cd VANGUARD                                  # tu clon de github.com/ElReyDelUniverso-0/VANGUARD
git checkout -b ia4/v457.0-nexo
# copia la carpeta public/nexo/ de este paquete dentro del repo (no toca src/ ni nada más)
git add public/nexo && git commit -m "v457.0 EL NEXO + EL DIOS DE LA GUERRA (89 módulos) — estático en public/nexo"
git push -u origin ia4/v457.0-nexo
# PR → merge a main → Actions construye (~10 min) → verificar:
B=https://vanguard.vanguard-casa.workers.dev
for p in / /nexo/ /nexo/mando/ /nexo/datos/paises.json /guerra-hoy /radio; do
  printf "%-26s " $p; for i in 1 2 3; do curl -s -o /dev/null -w "%{http_code} " --max-time 30 "$B$p"; done; echo
done
# todos 200, ningún 503/1102 → PUBLICADO
```

## PUENTE VERCEL (opcional, ya mismo)
La cuenta Vercel **revivió** (deployments READY del 22 nov). Cuando la rama esté
en GitHub, dímelo en el chat y **despliego yo mismo** la rama como proyecto
estático aislado (raíz public/nexo, sin build) con el conector — sin tocar
los proyectos vanguard ni vanguard-kq9r. URL pública en minutos.

## CUMPLIMIENTO del MENSAJE-PARA-LAS-IAS.md
- public/nexo = estático puro: sin revalidate/force-dynamic, el Worker no gasta CPU.
- Peso medido: nexo.js 807 KB · mando 249 KB · paises.json 137 KB — assets, no HTML de página.
- tsc --noEmit y next build de la casa no cambian (src/ y prisma intactos).
- Enlaces externos/CDN: EL NEXO y el mando son la línea cliente-pesado definida en la
  spec v500 (MapLibre/Three/Phaser/satellite por CDN + APIs públicas). Aplicar la ley
  «cero enlaces externos» a /nexo/ sería una decisión del Dueño — se documenta, no se rompe.

## ADVERTENCIA DE SEGURIDAD
En el mensaje pegado venía un token en texto plano (cfut_…). **NO se usó** y no debe
pegarse así en chats. Si es real, **RÓTALO ya** en el panel correspondiente.
