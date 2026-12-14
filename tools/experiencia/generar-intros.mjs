#!/usr/bin/env node
// Genera la sala estática, desde las fuentes y el CSS de las ocho escenas.
// Uso: node tools/experiencia/generar-intros.mjs [archivo-de-salida]
import { readFileSync, writeFileSync, existsSync } from "node:fs";

import { fileURLToPath } from "node:url";

const R = fileURLToPath(new URL("../../", import.meta.url));
const leer = (p) => readFileSync(`${R}/${p}`, "utf8");

// ── 1 · la tabla real de países ──
const geo = leer("src/lib/geo-paises.ts");
const paises = [...geo.matchAll(/nombre: "([^"]+)",[^}]*?lat: (-?[\d.]+), lng: (-?[\d.]+)/g)].map((m) => ({
  n: m[1],
  lat: Number(m[2]),
  lng: Number(m[3]),
}));

// ── 2 · los teatros reales (nombre en teatros.ts, coordenada en mundo.ts) ──
const teatroSrc = leer("src/lib/teatros.ts");
const mundoSrc = leer("src/lib/mundo.ts");
const nombresTeatro = Object.fromEntries(
  [...teatroSrc.matchAll(/^  ([a-z]+): \{\n    nombre: "([^"]+)"/gm)].map((m) => [m[1], m[2]]),
);
const i3d = mundoSrc.indexOf("TEATRO_3D");
const bloque3d = mundoSrc.slice(i3d, mundoSrc.indexOf("\n};", i3d));
const coordsTeatro = Object.fromEntries(
  [...bloque3d.matchAll(/([a-z]+): \{ lat: (-?[\d.]+), lng: (-?[\d.]+) \}/g)].map((m) => [
    m[1],
    { lat: Number(m[2]), lng: Number(m[3]) },
  ]),
);
const teatros = Object.keys(nombresTeatro)
  .filter((k) => coordsTeatro[k])
  .map((k) => ({ slug: k, nombre: nombresTeatro[k], ...coordsTeatro[k] }));

// ── 3 · los ocho idiomas reales ──
const idiomasSrc = leer("src/lib/navegacion/idiomas.ts");
const nativos = { es: "Español", en: "English", pt: "Português", fr: "Français", de: "Deutsch", it: "Italiano", ru: "Русский", zh: "中文" };
const lenguas = Object.keys(nativos).map((id) => {
  const i = idiomasSrc.indexOf(`  ${id}: {`);
  const bloque = idiomasSrc.slice(i, idiomasSrc.indexOf("\n  },", i));
  const menu = /menu: "([^"]+)"/.exec(bloque)?.[1] ?? "";
  const search = /search: "([^"]+)"/.exec(bloque)?.[1] ?? "";
  return { id, nativo: nativos[id], palabra: menu, buscar: search };
});

// ── 4 · una fotografía REAL, incrustada (la mini, que es la que ya tiene la casa) ──
const img = leer("src/lib/imagenes-data.ts");
const primeraLugares = /id: "([a-z0-9]+)", label: "([^"]+)", cat: "lugares", src: "\/imagenes-reales\/([^"]+)", fuente: "([^"]+)", nota: "([^"]+)"/.exec(img);
let fotoDataUri = "";
let foto = null;
if (primeraLugares) {
  foto = { label: primeraLugares[2], fuente: primeraLugares[4], nota: primeraLugares[5] };
  const mini = `${R}/public/imagenes-reales/mini/${primeraLugares[3]}`;
  const plena = `${R}/public/imagenes-reales/${primeraLugares[3]}`;
  const ruta = existsSync(mini) ? mini : plena;
  if (existsSync(ruta)) fotoDataUri = `data:image/jpeg;base64,${readFileSync(ruta).toString("base64")}`;
}
const totalFotos = (img.match(/cat: "lugares"/g) || []).length + (img.match(/cat: "poder"/g) || []).length +
  (img.match(/cat: "archivo"/g) || []).length + (img.match(/cat: "armas"/g) || []).length +
  (img.match(/cat: "civilizaciones"/g) || []).length;

// ── 5 · el CSS de la casa, tal cual ──
const css = leer("src/components/experiencia/cine/cine.css");

// ── 6 · el HTML ──
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const cifras = [
  [paises.length, "países y territorios"],
  [teatros.length, "teatros abiertos"],
  [totalFotos, "fotos reales"],
  [lenguas.length, "idiomas"],
];

const radios = Array.from({ length: 72 }, (_, i) => {
  const a = (i * 360) / 72;
  const largo = i % 6 === 0;
  return `<line class="${largo ? "vxc-ojo-rayo vxc-ojo-rayo--largo" : "vxc-ojo-rayo"}" x1="0" y1="-34" x2="0" y2="${largo ? -84 : -78}" transform="rotate(${a})"/>`;
}).join("");

const html = `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Las ocho intros de VANGUARD</title>
<style>
${css}
/* ── solo para esta vista previa: marco, rejilla y controles ── */
html,body{margin:0;background:#04060a;color:#eceef4;font-family:system-ui,-apple-system,"Segoe UI",sans-serif}
body{padding:0 0 60px}
.pv-cab{max-width:1040px;margin:0 auto;padding:34px 20px 18px}
.pv-cab h1{font:400 clamp(24px,4vw,40px)/1.15 Georgia,serif;margin:0 0 10px;letter-spacing:-.01em}
.pv-cab p{color:#98a4b6;font-size:13px;line-height:1.8;margin:0;max-width:74ch}
.pv-cab code{font:11px ui-monospace,monospace;color:#dfc18c}
.pv-barra{position:sticky;top:0;z-index:50;display:flex;gap:8px;flex-wrap:wrap;align-items:center;
  padding:10px 20px;background:#070b12ee;border-block:1px solid #ffffff14;backdrop-filter:blur(8px)}
.pv-barra button{background:#ffffff05;border:1px solid #dfc18c33;color:#d9cba9;border-radius:4px;
  padding:8px 12px;font:10px ui-monospace,monospace;letter-spacing:.12em;text-transform:uppercase;cursor:pointer}
.pv-barra button:hover{border-color:#dfc18c;color:#fff3da}
.pv-barra button[aria-pressed="true"]{background:#dfc18c1f;border-color:#dfc18c;color:#fff3da}
.pv-barra span{font:10px ui-monospace,monospace;color:#7d8899;letter-spacing:.06em}
.pv-escena{max-width:1040px;margin:0 auto;padding:26px 20px 8px}
.pv-rotulo{display:flex;align-items:baseline;gap:12px;flex-wrap:wrap;margin-bottom:10px}
.pv-rotulo b{font:10px ui-monospace,monospace;letter-spacing:.3em;text-transform:uppercase;color:#dfc18c}
.pv-rotulo i{font:11px ui-monospace,monospace;color:#6f7b8c;font-style:normal}
.pv-marco-ojo{position:relative;aspect-ratio:16/10;border:1px solid #dfc18c2e;border-radius:8px;overflow:hidden;background:#04060a}
.pv-marco-ojo .vxc-ojo{position:absolute}
.quieto *,.quieto *::before,.quieto *::after{animation-duration:.001s!important;animation-delay:0s!important;
  transition-duration:.001s!important;animation-iteration-count:1!important}
.pv-indice{display:flex;flex-wrap:wrap;gap:8px;margin-top:18px}
.pv-indice a,.pv-viva{padding:8px 11px;font:11px/1.3 ui-monospace,monospace;color:#e3cfa7;border:1px solid #dfc18c45;border-radius:4px;text-decoration:none}
.pv-indice a:hover,.pv-viva:hover{background:#dfc18c22}
.pv-viva{display:inline-block;margin:10px 0}
.pv-escena{scroll-margin-top:75px}
.pv-nota{font:10px/1.7 ui-monospace,monospace;color:#7d8899;margin:8px 0 0}
</style>
</head>
<body>
<header class="pv-cab">
  <p>VANGUARD · SALA DE PROYECCIÓN</p>
  <h1>Las ocho intros de VANGUARD</h1>
  <p>Elige una escena y vuelve a verla cuando quieras. Esta sala usa datos del atlas, los teatros de la agencia,
  los diccionarios y la fototeca. Los cables y las obras se consultan en sus páginas en vivo.</p>
  <nav class="pv-indice" aria-label="Elige una escena">
    <a href="#pv-ojo-escena" onclick="pvRepetir('pv-ojo-marco')">01 · El Ojo</a>
    <a href="#pv-costura-escena" onclick="pvRepetir('pv-costura-escena')">02 · La Costura</a>
    <a href="#pv-nombres-escena" onclick="pvRepetir('pv-nombres-escena')">03 · Los Nombres</a>
    <a href="#pv-pulso-escena">04 · El Pulso</a>
    <a href="#pv-camara-escena" onclick="pvRepetir('pv-camara-escena')">05 · Cámara Oscura</a>
    <a href="#pv-forja-escena" onclick="pvRepetir('pv-forja-escena')">06 · La Forja</a>
    <a href="#pv-telar-escena" onclick="pvRepetir('pv-telar-escena')">07 · El Telar</a>
    <a href="#pv-antorchas-escena" onclick="pvRepetir('pv-antorchas-escena')">08 · Antorchas</a>
  </nav>
</header>

<div class="pv-barra" role="toolbar" aria-label="Controles de la vista previa">
  <button id="pv-repetir" type="button">↺ Repetir todo</button>
  <button id="pv-quieto" type="button" aria-pressed="false">Sin animación</button>
  <span id="pv-estado">Elige una escena o repítelas todas.</span>
</div>

<!-- ① EL OJO -->
<section class="pv-escena" id="pv-ojo-escena">
  <div class="pv-rotulo"><b>① El ojo que nunca duerme</b><i>portada · primera visita · 4,2 s</i></div>
  <div class="pv-marco-ojo" id="pv-ojo-marco">
    <div class="vxc vxc-ojo" data-estado="corriendo" role="img" aria-label="La entrada de VANGUARD">
      <div class="vxc-ojo-velo"></div>
      <div class="vxc-ojo-punto"></div>
      <div class="vxc-ojo-escena">
        <svg class="vxc-ojo-iris" viewBox="-100 -100 200 200">
          <circle class="vxc-ojo-fondo" r="90"/>
          <circle class="vxc-ojo-anillo" r="90"/>
          <circle class="vxc-ojo-anillo-fino" r="80"/>
          <g>${radios}</g>
          <circle class="vxc-ojo-pupila" r="22"/>
          <circle class="vxc-ojo-brillo" cx="-14" cy="-16" r="5.5"/>
        </svg>
        <span class="vxc-ojo-destello"></span>
        <span class="vxc-ojo-tapa vxc-ojo-tapa--a"></span>
        <span class="vxc-ojo-tapa vxc-ojo-tapa--b"></span>
      </div>
      <ul class="vxc-ojo-cifras">
        ${cifras.map(([n, l], i) => `<li style="--d:${(1.35 + i * 0.2).toFixed(2)}s"><b>${n}</b><span>${l}</span></li>`).join("")}
      </ul>
      <div class="vxc-ojo-copy">
        <h2>El ojo que nunca duerme</h2>
        <p>censo del atlas (ISO 3166-1) · teatros de la agencia · diccionarios propios</p>
      </div>
      <button type="button" class="vxc-ojo-saltar" onclick="this.closest('.vxc-ojo').style.visibility='hidden';this.closest('.vxc-ojo').style.animation='none'">Saltar →</button>
    </div>
  </div>
  <button class="vxc-boton" type="button" onclick="pvRepetir('pv-ojo-marco')">↺ Repetir El Ojo</button>
</section>

<!-- ② LA COSTURA -->
<section class="pv-escena" id="pv-costura-escena">
  <div class="pv-rotulo"><b>② La costura del mundo</b><i>/mundo · ${paises.length} países · 4,8 s</i></div>
  <figure class="vxc vxc-costura" data-estado="corriendo">
    <div class="vxc-costura-cabeza">
      <div><p class="vxc-eyebrow">La costura del mundo</p><h2>El planeta, punto por punto</h2></div>
      <p class="vxc-nota">${paises.length} países · ${teatros.length} teatros</p>
    </div>
    <div class="vxc-costura-lienzo"><canvas id="pv-costura" role="img" aria-label="Mapa de ${paises.length} puntos"></canvas></div>
    <figcaption class="vxc-costura-pie">
      <div class="vxc-controles">
        <button class="vxc-boton" type="button" onclick="pvRepetir('pv-costura-escena')">Repetir ↺</button>
        <p class="vxc-nota">Cada punto es un país del censo; ninguno está puesto a ojo. Fuente: mledoze/countries · ISO 3166-1 · centro de cada país.</p>
      </div>
    </figcaption>
  </figure>
</section>

<!-- ③ LOS NOMBRES -->
<section class="pv-escena" id="pv-nombres-escena">
  <div class="pv-rotulo"><b>③ Los nombres</b><i>/atlas · ${paises.length} nombres · 3,6 s</i></div>
  <figure class="vxc vxc-nombres" data-estado="corriendo">
    <div class="vxc-nombres-cabeza">
      <div><p class="vxc-eyebrow">Los nombres</p><h2>${paises.length} nombres que son un mapa</h2></div>
      <p class="vxc-nota">Cada nombre, en su coordenada</p>
    </div>
    <div class="vxc-nombres-mapa" aria-hidden="true">
      ${paises
        .map((p, i) => {
          const x0 = (((i % 9) + 0.5) * (100 / 9)).toFixed(2);
          const ym = (8 + ((i * 17) % 58)).toFixed(1);
          const x1 = (((p.lng + 180) / 360) * 100).toFixed(2);
          const y1 = (((90 - p.lat) / 180) * 100).toFixed(2);
          const d = (0.08 + (i % 24) * 0.014).toFixed(3);
          return `<span style="--x0:${x0};--ym:${ym};--x1:${x1};--y1:${y1};--d:${d}s">${esc(p.n)}</span>`;
        })
        .join("")}
      <span class="vxc-nombres-brillo"></span>
      <p class="vxc-nombres-titulo"><strong>${paises.length} países, ni uno inventado</strong><small>censo del atlas · mledoze/countries · ISO 3166-1</small></p>
    </div>
    <figcaption class="vxc-nombres-pie">
      <div class="vxc-controles">
        <button class="vxc-boton" type="button" onclick="pvRepetir('pv-nombres-escena')">Repetir ↺</button>
        <p class="vxc-nota">Los nombres y las coordenadas salen de la tabla real del atlas; la forma del mapa es la consecuencia, no el dibujo.</p>
      </div>
    </figcaption>
  </figure>
</section>

<!-- ④ EL PULSO -->
<section class="pv-escena" id="pv-pulso-escena">
  <div class="pv-rotulo"><b>④ El pulso de la casa</b><i>portada · franja permanente · datos de /api/mundo</i></div>
  <section class="vxc vxc-pulso" aria-label="El pulso de la casa">
    <span class="vxc-pulso-lema"><i></i> El pulso de la casa</span>
    <svg class="vxc-pulso-linea" viewBox="0 0 600 60" preserveAspectRatio="none" aria-hidden="true">
      <path class="vxc-pulso-plano" d="M0 40 L600 40" vector-effect="non-scaling-stroke"></path>
    </svg>
    <p class="vxc-pulso-nota">Sin lectura en esta sala estática</p>
  </section>
  <p class="pv-nota">La línea muestra el trazado de reposo, no un recuento de cables.</p>
  <a class="pv-viva" href="/">Ver el Pulso en la portada ↗</a>
</section>

<!-- ⑤ LA CÁMARA OSCURA -->
<section class="pv-escena" id="pv-camara-escena">
  <div class="pv-rotulo"><b>⑤ La cámara oscura</b><i>/galeria · una foto real · 3,8 s</i></div>
  <figure class="vxc vxc-camara" data-estado="corriendo">
    <div class="vxc-camara-caja">
      <span class="vxc-camara-haz"></span>
      <span class="vxc-camara-agujero"></span>
      ${foto && fotoDataUri ? `<img class="vxc-camara-foto" src="${fotoDataUri}" alt="${esc(foto.label)} — fotografía real de la fototeca">` : ""}
    </div>
    <figcaption class="vxc-camara-pie">
      <p class="vxc-eyebrow">Cámara oscura</p>
      <h2>${foto ? esc(foto.label) : "La fototeca está vacía"}</h2>
      ${foto ? `<p>${esc(foto.nota)}</p>` : ""}
      <div class="vxc-controles">
        <button class="vxc-boton" type="button" onclick="pvRepetir('pv-camara-escena')">Repetir ↺</button>
        <p class="vxc-nota">Sin lente y sin espejo: el agujero de alfiler cruza los rayos y por eso el mundo entra invertido. Fotografía real de la casa (1 de ${totalFotos}), fuente declarada: ${foto ? esc(foto.fuente) : "—"}.</p>
      </div>
    </figcaption>
  </figure>
</section>

<!-- ⑥ LA FORJA -->
<section class="pv-escena" id="pv-forja-escena">
  <div class="pv-rotulo"><b>⑥ La forja</b><i>/creadores · obras reales · 3,2 s</i></div>
  <figure class="vxc vxc-forja" data-estado="corriendo">
    <div class="vxc-forja-escena">
      <span class="vxc-forja-resplandor"></span>
      <span class="vxc-forja-martillo"></span>
      ${Array.from({ length: 12 }, (_, i) => {
        const ang = (-150 + i * 25) * (Math.PI / 180);
        const dist = 26 + ((i * 37) % 42);
        return `<span class="vxc-forja-chispa" style="--cx:${Math.round(Math.cos(ang) * dist * 1.6)}px;--cy:${Math.round(Math.sin(ang) * dist)}px;animation-delay:${(0.95 + (i % 4) * 0.06).toFixed(2)}s"></span>`;
      }).join("")}
      <svg viewBox="0 0 300 150" aria-hidden="true">
        <defs><linearGradient id="pv-yunque" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3c4552"/><stop offset="1" stop-color="#151a21"/></linearGradient></defs>
        <path d="M40 92h112l-10 14h-92z" fill="url(#pv-yunque)"/>
        <path d="M52 106h88l-14 22h-60z" fill="url(#pv-yunque)"/>
        <path d="M74 128h44v10H74z" fill="#1b2129"/>
        <rect x="150" y="86" width="118" height="7" rx="3" fill="#262e38"/>
        <rect x="176" y="93" width="66" height="47" rx="4" fill="#10151b"/>
        <circle cx="209" cy="116" r="9" fill="#0a0e13" stroke="rgba(223,193,140,.35)"/>
      </svg>
    </div>
    <p class="vxc-forja-vacio">Esta sala no consulta el catálogo de obras.
    <a href="/creadores">Ver las obras aprobadas en La Forja ↗</a></p>
    <figcaption class="vxc-forja-pie">
      <div class="vxc-controles">
        <button class="vxc-boton" type="button" onclick="pvRepetir('pv-forja-escena')">Repetir ↺</button>
        <p class="vxc-nota">Fuente: /api/creadores/obras. Las obras pasan por moderación antes de encenderse aquí; si no hay, se dice.</p>
      </div>
    </figcaption>
  </figure>
</section>

<!-- ⑦ EL TELAR -->
<section class="pv-escena" id="pv-telar-escena">
  <div class="pv-rotulo"><b>⑦ El telar de las lenguas</b><i>/navegador · ${lenguas.length} diccionarios reales · 3,2 s</i></div>
  <figure class="vxc vxc-telar" data-estado="corriendo">
    <div class="vxc-telar-marco">
      <span class="vxc-telar-lanzadera"></span>
      <ul class="vxc-telar-hilos">
        ${lenguas
          .map(
            (l, i) =>
              `<li data-lang="${l.id}" lang="${l.id}" style="--d:${(0.2 + i * 0.17).toFixed(2)}s"><small>${esc(l.nativo)}</small><b>${esc(l.palabra)}</b><small>${esc(l.buscar)}</small></li>`,
          )
          .join("")}
      </ul>
    </div>
    <figcaption class="vxc-telar-pie">
      <p class="vxc-eyebrow">El telar de las lenguas</p>
      <h2>${lenguas.length} idiomas, la misma palabra</h2>
      <div class="vxc-controles">
        <button class="vxc-boton" type="button" onclick="pvRepetir('pv-telar-escena')">Repetir ↺</button>
        <p class="vxc-nota">Arriba el idioma en su lengua; en medio «${esc(lenguas[0]?.palabra ?? "")}» tal como lo dice cada diccionario; abajo su palabra para «buscar». Todas salen de src/lib/navegacion/idiomas.ts.</p>
      </div>
    </figcaption>
  </figure>
</section>

<!-- ⑧ EL SALÓN DE ANTORCHAS -->
<section class="pv-escena" id="pv-antorchas-escena">
  <div class="pv-rotulo"><b>⑧ El salón de antorchas</b><i>/zona-cero · ${teatros.length} teatros reales · 3,6 s</i></div>
  <figure class="vxc vxc-antorchas" data-estado="corriendo">
    <div class="vxc-antorchas-puerta">
      <div class="vxc-antorchas-umbral">
        <h2>El salón de antorchas</h2>
        <p class="vxc-antorchas-salas">${teatros.map((t) => `<a href="/mundo?teatro=${encodeURIComponent(t.slug)}">${esc(t.nombre)}</a>`).join(" ")}</p>
      </div>
      <span class="vxc-antorchas-antorcha vxc-antorchas-antorcha--a"><span class="vxc-antorchas-llama"></span></span>
      <span class="vxc-antorchas-antorcha vxc-antorchas-antorcha--b"><span class="vxc-antorchas-llama"></span></span>
      <span class="vxc-antorchas-hoja vxc-antorchas-hoja--izq"></span>
      <span class="vxc-antorchas-hoja vxc-antorchas-hoja--der"></span>
      <span class="vxc-antorchas-junta"></span>
    </div>
    <figcaption class="vxc-antorchas-pie">
      <div class="vxc-controles">
        <button class="vxc-boton" type="button" onclick="pvRepetir('pv-antorchas-escena')">Repetir ↺</button>
        <p class="vxc-nota">Detrás de la puerta están los ${teatros.length} teatros de la agencia, los mismos que cuentan cables en /api/mundo. Las dos llamas parpadean a ritmos distintos (2,3 s y 3,1 s) porque dos fuegos iguales no son dos fuegos.</p>
      </div>
    </figcaption>
  </figure>
</section>

<script>
const PAISES = ${JSON.stringify(paises.map((p) => [p.lat, p.lng]))};
const TEATROS = ${JSON.stringify(teatros.map((t) => ({ nombre: t.nombre, lat: t.lat, lng: t.lng })))};
const DURACION = 4800;

function suave(x){const t=Math.max(0,Math.min(1,x));return t*t*(3-2*t);}

function pintarCostura(t){
  const c = document.getElementById("pv-costura");
  if (!c || !c.isConnected) return;
  const ctx = c.getContext("2d"); if (!ctx) return;
  const W = c.clientWidth || 640, H = Math.round(W/2);
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  if (c.width !== Math.round(W*dpr)) { c.width = Math.round(W*dpr); c.height = Math.round(H*dpr); }
  ctx.setTransform(dpr,0,0,dpr,0,0);
  ctx.clearRect(0,0,W,H);
  const monta = suave(t/1400), cose = suave((t-1400)/1200), aplana = suave((t-2600)/1700);
  const giro = (t/1000)*0.34, cx = W/2, cy = H/2, R = Math.min(H*0.46, W*0.24), rad = Math.PI/180;
  const vivos = Math.floor(monta*PAISES.length);
  for (let i=0;i<vivos;i++){
    const [lat,lng] = PAISES[i];
    const la = lat*rad, lo = lng*rad + giro;
    const ox = Math.cos(la)*Math.sin(lo), oy = -Math.sin(la), oz = Math.cos(la)*Math.cos(lo);
    const xg = cx + ox*R, yg = cy + oy*R;
    const xf = W/2 + (lng/180)*(W/2-6), yf = H/2 + (-lat/90)*(H/2-8);
    const x = xg + (xf-xg)*aplana, y = yg + (yf-yg)*aplana;
    const delante = aplana > 0.6 ? 1 : (oz > 0 ? 1 : 0.16);
    ctx.globalAlpha = delante * Math.min(1, t/420);
    ctx.fillStyle = delante > 0.5 ? "#e8d6ae" : "#5f748a";
    const r = delante > 0.5 ? 1.5 + (1-aplana)*0.5*Math.max(0,oz) : 1.1;
    ctx.beginPath(); ctx.arc(x,y,r,0,Math.PI*2); ctx.fill();
  }
  if (cose > 0 && aplana < 0.55) {
    const total = 96, hechas = Math.floor(cose*total);
    ctx.strokeStyle = "rgba(255,233,190,0.85)"; ctx.lineWidth = 1.1; ctx.globalAlpha = 1;
    for (let k=0;k<hechas;k+=2){
      const lng = -180 + (k*360)/total, lo = lng*rad + giro;
      if (Math.cos(lo) <= 0) continue;
      const x1 = cx + Math.sin(lo)*R, y1 = cy, x2 = cx + Math.sin(lo+2.2*rad)*R, y2 = cy - Math.sin(1.6*rad)*R;
      ctx.beginPath(); ctx.moveTo(x1,y1); ctx.lineTo(x2,y2); ctx.stroke();
    }
  }
  if (aplana > 0.92) {
    ctx.globalAlpha = 1; ctx.font = "9px ui-monospace, monospace";
    for (const tea of TEATROS) {
      const x = W/2 + (tea.lng/180)*(W/2-6), y = H/2 + (-tea.lat/90)*(H/2-8);
      ctx.strokeStyle = "rgba(255,196,122,0.9)"; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.arc(x,y,3.2,0,Math.PI*2); ctx.stroke();
      ctx.fillStyle = "rgba(255,214,150,0.95)"; ctx.fillText(tea.nombre, x+6, y+3);
    }
  }
  ctx.globalAlpha = 1;
}

let rafCostura = 0;
function correrCostura(){
  cancelAnimationFrame(rafCostura);
  const quieto = document.body.classList.contains("quieto");
  if (quieto) { pintarCostura(DURACION); return; }
  const inicio = performance.now();
  const paso = (ahora) => {
    const t = ahora - inicio;
    pintarCostura(Math.min(t, DURACION));
    if (t < DURACION) rafCostura = requestAnimationFrame(paso);
  };
  rafCostura = requestAnimationFrame(paso);
}

/** Repetir = clonar la escena entera: las animaciones CSS vuelven a empezar. */
function pvRepetir(id){
  const nodo = document.getElementById(id);
  if (!nodo) return;
  const copia = nodo.cloneNode(true);
  nodo.replaceWith(copia);
  copia.querySelectorAll(".vxc-ojo").forEach((ojo) => { ojo.style.visibility = ""; ojo.style.animation = ""; });
  copia.querySelectorAll("canvas").forEach((c) => { c.id = "pv-costura"; });
  if (id === "pv-costura-escena") correrCostura();
}

document.getElementById("pv-repetir").addEventListener("click", () => {
  pvRepetir("pv-ojo-marco");
  pvRepetir("pv-costura-escena");
  pvRepetir("pv-nombres-escena");
  pvRepetir("pv-camara-escena");
  pvRepetir("pv-forja-escena");
  pvRepetir("pv-telar-escena");
  pvRepetir("pv-antorchas-escena");
});

const botonQuieto = document.getElementById("pv-quieto");
botonQuieto.addEventListener("click", () => {
  const quieto = document.body.classList.toggle("quieto");
  botonQuieto.setAttribute("aria-pressed", String(quieto));
  document.getElementById("pv-estado").textContent = quieto
    ? "modo sin animación: cada escena enseña su último fotograma, que es lo que ve quien pide menos movimiento"
    : "Elige una escena o repítelas todas.";
  if (quieto) { cancelAnimationFrame(rafCostura); pintarCostura(DURACION); }
  else { pvRepetir("pv-costura-escena"); }
});

correrCostura();
window.addEventListener("resize", () => pintarCostura(DURACION));

</script>
</body>
</html>`;

if (!paises.length || !teatros.length || lenguas.some((l) => !l.palabra || !l.buscar) || !fotoDataUri) {
  throw new Error("No se pudieron leer las fuentes de la sala de intros");
}
writeFileSync(process.argv[2] ?? new URL("../../public/intros/index.html", import.meta.url), html);
console.log("escrito · países", paises.length, "· teatros", teatros.length, "· idiomas", lenguas.length, "· fotos", totalFotos, "· foto incrustada", fotoDataUri.length, "bytes");
console.log("teatros:", teatros.map((t) => t.nombre).join(", "));
console.log("lenguas:", lenguas.map((l) => `${l.nativo}=${l.palabra}`).join(" | "));
