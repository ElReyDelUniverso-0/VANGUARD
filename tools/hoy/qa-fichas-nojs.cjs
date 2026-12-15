'use strict';
// Tras next build: node tools/hoy/qa-fichas-nojs.cjs [raíz-del-build]
// Playwright instalado por separado (o VG_PLAYWRIGHT apunta a su módulo).
// No navega a producción ni a medios: abre el HTML final con red y JS apagados.
const fs = require('node:fs');
const path = require('node:path');
const zlib = require('node:zlib');
const assert = require('node:assert/strict');
const { chromium } = require(process.env.VG_PLAYWRIGHT || 'playwright');

async function main() {
  const raiz = path.resolve(process.argv[2] || '.');
  const read = name => JSON.parse(fs.readFileSync(path.join(raiz, name), 'utf8'));
  const manifiesto = read('.next/prerender-manifest.json');
  const edicion = read('src/lib/hoy/edicion-horneada.json');
  const piezas = new Map();
  for (const dia of edicion.dias.slice(0, 4)) {
    for (const pieza of dia.piezas.slice(0, 8)) {
      if (/^[A-Za-z0-9_-]{16,240}$/.test(pieza.id) && pieza.urlOriginal && !piezas.has(pieza.id)) piezas.set(pieza.id, pieza);
    }
  }
  const rutas = Object.keys(manifiesto.routes).filter(ruta => ruta.startsWith('/noticia/'));
  assert(rutas.length > 0, 'La prueba necesita una hornada con fichas.');
  assert.equal(rutas.length, piezas.size);
  assert.notEqual(manifiesto.dynamicRoutes['/noticia/[id]'].fallback, false, 'Se conservan las URLs no horneadas.');
  const browser = await chromium.launch({
    ...(process.env.VG_CHROMIUM ? { executablePath: process.env.VG_CHROMIUM } : {}),
    args: ['--no-sandbox'],
  });
  try {
    const pagina = await browser.newPage({ javaScriptEnabled: false, offline: true, viewport: { width: 320, height: 850 } });
    await pagina.route('**/*', ruta => ruta.abort());
    let bytes = 0, gzip = 0;
    const ocultas = [];
    for (const ruta of rutas) {
      const pieza = piezas.get(ruta.slice('/noticia/'.length));
      assert(pieza, `No hay pieza de Hoy para ${ruta}`);
      const html = fs.readFileSync(path.join(raiz, '.next/server/app', `${ruta.slice(1)}.html`));
      await pagina.setContent(html.toString('utf8'), { waitUntil: 'domcontentloaded' });
      const h1 = pagina.locator('main article h1');
      assert.equal(await h1.textContent({ timeout: 2000 }), pieza.titulo);
      const original = pagina.locator('main article a').filter({ hasText: 'el cable original' }).first();
      assert.equal(await original.getAttribute('href', { timeout: 2000 }), new URL(pieza.urlOriginal).href);
      if (!await h1.isVisible() || await h1.locator('xpath=ancestor::*[@hidden]').count() || !await original.isVisible()) ocultas.push(pieza.id);
      bytes += html.length;
      gzip += zlib.gzipSync(html).length;
    }
    assert.equal(ocultas.length, 0, `${ocultas.length}/${rutas.length} fichas no son legibles sin JavaScript.`);
    console.log(JSON.stringify({ fichasVisiblesSinJS: rutas.length, htmlBytes: bytes, htmlGzipBytes: gzip, fallbackNoHorneadas: true }));
  } finally {
    await browser.close();
  }
}

main().catch(error => { console.error(error); process.exitCode = 1; });
