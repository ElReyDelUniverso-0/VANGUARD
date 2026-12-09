#!/usr/bin/env node
// ═══════════════════════════════════════════════════════════════════
// medir-peso.mjs — ¿por qué la casa da 1102?
//
// Uso:
//   node tools/medir-peso.mjs                    (mide producción)
//   node tools/medir-peso.mjs https://mi-url     (mide otra casa)
//   node tools/medir-peso.mjs --intentos 20      (más muestras)
//
// QUÉ HACE, y por qué importa:
//   Un Worker gratis da 10 ms de CPU por petición. Si el HTML pesa
//   demasiado, el isolate se pasa y Cloudflare devuelve 1102. Pero el
//   peso NO se ve en el HTML solo: Next mete el árbol RSC completo en
//   <script>self.__next_f.push(...)</script>, así que cada página
//   arrastra el árbol de toda la app. Este script separa las cuentas:
//
//     · el HTML visible
//     · el payload RSC (lo que Next manda para hidratar)
//     · los SVG inline
//     · el CSS inline
//     · el JS externo al que apunta la página
//
//   Y mide la tasa de fallos real (no una muestra de 3 intentos: 12 por
//   ruta, que es lo mínimo para ver un fallo del 50 %).
//
// SALIDA: tabla por ruta + veredicto de si el peso justifica el 1102.
// Sale con código 1 si alguna ruta falla. Sirve en CI.
// ═══════════════════════════════════════════════════════════════════
import { gzipSync } from "node:zlib";

const BASE = process.argv.find((a) => a.startsWith("http")) || "https://vanguard.vanguard-casa.workers.dev";
const IDX = process.argv.indexOf("--intentos");
const INTENTOS = IDX > -1 ? Number(process.argv[IDX + 1]) || 12 : 12;

const RUTAS = ["/", "/guerra-hoy", "/conflictos", "/zona-cero", "/mundo", "/mercado", "/radio", "/casa"];

const kb = (n) => `${(n / 1024).toFixed(1)} KB`.padStart(10);
const pct = (n, t) => `${((n / t) * 100).toFixed(0)}%`.padStart(4);

async function pedir(url, ms = 30000) {
  const ac = new AbortController();
  const t = setTimeout(() => ac.abort(), ms);
  const t0 = performance.now();
  try {
    const r = await fetch(url, { signal: ac.signal, redirect: "follow" });
    const txt = await r.text();
    return { code: r.status, txt, ms: Math.round(performance.now() - t0), cab: r.headers };
  } catch {
    return { code: 0, txt: "", ms: Math.round(performance.now() - t0), cab: new Headers() };
  } finally {
    clearTimeout(t);
  }
}

function desglose(html) {
  const total = Buffer.byteLength(html);
  const bloquesRSC = [...html.matchAll(/<script>self\.__next_f[\s\S]*?<\/script>/g)].map((m) => m[0]);
  const rsc = bloquesRSC.reduce((s, x) => s + Buffer.byteLength(x), 0);
  const svgs = [...html.matchAll(/<svg[\s\S]*?<\/svg>/g)].map((m) => m[0]);
  const svg = svgs.reduce((s, x) => s + Buffer.byteLength(x), 0);
  const estilos = [...html.matchAll(/<style[\s\S]*?<\/style>/g)].map((m) => m[0]);
  const css = estilos.reduce((s, x) => s + Buffer.byteLength(x), 0);
  const js = [...new Set([...html.matchAll(/\/_next\/static\/[^"']+\.js/g)].map((m) => m[0]))];
  return { total, rsc, rscGzip: gzipSync(Buffer.from(bloquesRSC.join(""))).length, svg, css, jsTotal: js.length, js, bloques: bloquesRSC.length };
}

console.log(`\n═══ MEDIDOR DE PESO Y FALLOS · ${BASE} ═══`);
console.log(`    ${INTENTOS} intentos por ruta (mínimo fiable: 12)\n`);
console.log("ruta".padEnd(16), "OK/fallos".padStart(12), "HTML".padStart(11), "RSC".padStart(11), "svgs".padStart(6), "ms".padStart(6));

let fallosTotales = 0;
const muestras = [];

for (const ruta of RUTAS) {
  let ok = 0, fallos = 0, ultimo = null;
  for (let i = 0; i < INTENTOS; i++) {
    const r = await pedir(BASE + ruta);
    if (r.code === 200) { ok++; ultimo = ultimo || r; } else fallos++;
  }
  fallosTotales += fallos;
  const d = ultimo ? desglose(ultimo.txt) : null;
  if (d) muestras.push({ ruta, ...d });
  console.log(
    ruta.padEnd(16),
    `${ok}/${fallos}`.padStart(12),
    d ? kb(d.total) : "—".padStart(11),
    d ? kb(d.rsc) : "—".padStart(11),
    d ? String(d.svg / 1024 | 0).padStart(6) : "—".padStart(6),
    d ? String(ultimo.ms).padStart(6) : "—".padStart(6),
  );
}

if (muestras.length) {
  const m = muestras.sort((a, b) => b.total - a.total)[0];
  console.log(`\n── la página más pesada: ${m.ruta} ──`);
  console.log(`   total      ${kb(m.total)}`);
  console.log(`   RSC        ${kb(m.rsc)}  ${pct(m.rsc, m.total)}  (gzip ${kb(m.rscGzip)} — es lo que vuela)`);
  console.log(`   SVG inline ${kb(m.svg)}  ${pct(m.svg, m.total)}  (${(m.svg / 1024 / 18).toFixed(0)} gráficos medios)`);
  console.log(`   <style>    ${kb(m.css)}  ${pct(m.css, m.total)}`);
  console.log(`   JS aparte  ${String(m.jsTotal).padStart(3)} archivos`);
}

console.log(`\n═══ VEREDICTO ═══`);
if (fallosTotales === 0) {
  console.log("   0 fallos. La casa está sirviendo todo.");
} else {
  console.log(`   ${fallosTotales} fallos de ${RUTAS.length * INTENTOS} peticiones.`);
  console.log("   Un 503 con cuerpo «error code: 1102» = el Worker agotó sus 10 ms de CPU.");
  console.log("   Si las rutas pesadas fallan y /casa (archivo puro) no falla nunca,");
  console.log("   el problema es el ARRANQUE del Worker, no el código de la página.");
}
console.log("");
process.exit(fallosTotales > 0 ? 1 : 0);
