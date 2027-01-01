// VG_QA_COMPONENTE=1: componente real en aislamiento, con sólo next/link adaptado.
// Sin esa bandera usa la aplicación Next construida por el workflow.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const { spawn } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
const base = process.env.VG_QA_URL || 'http://127.0.0.1:3134';
const isolated = process.env.VG_QA_COMPONENTE === '1';

async function fixture(page) {
  const { build } = require('esbuild');
  const result = await build({
    stdin: { contents: `import {createRoot} from 'react-dom/client';import {BotonMenuAdictivo} from './src/components/portada/menu-adictivo';createRoot(document.getElementById('root')).render(<BotonMenuAdictivo/>);`, loader: 'tsx', resolveDir: process.cwd() },
    plugins: [{ name: 'link-fixture', setup(builder) {
      builder.onResolve({ filter: /^next\/link$/ }, () => ({ path: 'link', namespace: 'fixture' }));
      builder.onLoad({ filter: /.*/, namespace: 'fixture' }, () => ({ contents: 'import React from "react"; export default function Link(p){ return React.createElement("a",p); }', resolveDir: process.cwd() }));
    } }],
    bundle: true, external: ['/arte/*'], jsx: 'automatic', write: false, outfile: '/tmp/vg-atlas.js',
  });
  await page.setContent('<!DOCTYPE html><html lang="es"><style>body{background:#0b1118;color:#f8f0df;padding:16px}</style><div class="vx-cab"><div class="vx-cab-der" id="root"></div></div></html>');
  await page.addStyleTag({ content: result.outputFiles.find(f => f.path.endsWith('.css')).text });
  for (const file of ['src/app/movil.css', 'src/app/movil-legible.css']) {
    await page.addStyleTag({ content: fs.readFileSync(file, 'utf8') });
  }
  await page.addScriptTag({ content: result.outputFiles.find(f => f.path.endsWith('.js')).text });
}

(async () => {
  let server, browser;
  try {
    if (!isolated && !process.env.VG_QA_URL) {
      server = spawn(process.execPath, ['.next/standalone/server.js'], { stdio: 'inherit', env: { ...process.env, HOSTNAME: '127.0.0.1', PORT: '3134' } });
      let ready = false;
      for (let i = 0; i < 60 && !ready; i++) {
        if (server.exitCode !== null) throw Error('Next terminó antes de iniciar');
        try { ready = (await fetch(base + '/icon.svg')).ok; } catch {}
        if (!ready) await sleep(500);
      }
      assert(ready, 'Next listo');
    }
    browser = await chromium.launch({ args: ['--no-sandbox'], ...(process.env.VG_CHROMIUM ? { executablePath: process.env.VG_CHROMIUM } : {}) });
    const p = await browser.newPage({ viewport: { width: 320, height: 820 } });
    if (process.env.VG_QA_URL) await p.route('**/*', r => ['GET','HEAD','OPTIONS'].includes(r.request().method()) ? r.continue() : r.abort());
    const errors = [];
    p.on('pageerror', err => errors.push(err.message));
    if (isolated) await fixture(p);
    else {
      const home = await p.goto(base + '/', { waitUntil: 'domcontentloaded' });
      assert.equal(home.status(), 200);
      assert.equal(await p.getByRole('button', { name: 'Menú', exact: true }).count(), 1, 'Portada monta una sola puerta');
      assert.equal(await p.locator('dialog[open]#vg-indice-clasico').count(), 0, 'No abre por sí solo');
      assert(await p.locator('link[rel="icon"][href*="marca=brujula-v1"]').count() > 0, 'Portada enlaza la marca nueva sin reutilizar la caché vieja');
      assert(await (await p.request.get(base + '/favicon.ico')).ok(), 'ICO de respaldo');
      assert(await (await p.request.get(base + '/icon.svg')).ok(), 'Icono SVG');
      await p.goto(base + '/mapas/taller', { waitUntil: 'domcontentloaded' });
    }
    const t = p.getByRole('button', { name: 'Índice', exact: true });
    const d = p.getByRole('dialog', { name: 'El índice de la casa' });
    await t.focus(); await p.keyboard.press('Enter'); await d.waitFor();
    assert.equal(await p.locator(':focus').getAttribute('aria-label'), 'Cerrar índice');
    const total = await d.locator('article').count();
    assert(total >= 10, 'No pierde puertas del catálogo actual');
    async function checkTargets(width) {
      const targets = await d.locator('button, a, summary').evaluateAll(elements => elements
        .filter(e => e.checkVisibility())
        .map(e => ({ title: e.getAttribute('aria-label') || e.textContent.trim(), w: e.getBoundingClientRect().width, h: e.getBoundingClientRect().height })));
      assert(targets.length > 10);
      for (const target of targets) assert(target.w >= 44 && target.h >= 44, JSON.stringify({ width, ...target }));
      if (width <= 540) {
        const box = await t.boundingBox();
        assert(box.width >= 44 && box.height >= 44, `Disparador a ${width}px: ${JSON.stringify(box)}`);
      }
    }
    for (const width of [320, 390, 760, 1280]) {
      await p.setViewportSize({ width, height: 850 });
      assert(await d.evaluate(e => e.scrollWidth <= e.clientWidth && e.getBoundingClientRect().width <= innerWidth), `Índice sin desborde a ${width}px`);
      if (width <= 760) await checkTargets(width);
    }
    const out = process.env.VG_QA_OUT || '/tmp/vanguard-menu-qa';
    fs.mkdirSync(out, { recursive: true });
    await p.screenshot({ path: path.join(out, 'vanguard-menu-clasico.png'), animations: 'disabled' });
    await p.setViewportSize({ width: 390, height: 850 });
    const caminos = d.getByRole('navigation', {name:'Caminos para empezar'});
    assert.deepEqual(await caminos.locator('a').evaluateAll(xs => xs.map(x => x.getAttribute('href'))), ['/hoy', '/atlas', '/academia', '/estudio']);
    assert.deepEqual(await caminos.locator('small').allTextContents(), ['Infórmate', 'Explorar', 'Aprender', 'Crear']);
    const buscador = d.getByRole('searchbox', {name:/Qué quieres encontrar/});
    const resultados = d.getByRole('region', {name:'Resultados',exact:true});
    for (const [consulta, href] of [['academía','/academia'],['capitales','/atlas'],['diseño studio','/estudio']]) {
      await buscador.fill(consulta);
      assert.equal(await resultados.locator(`a[href="${href}"]`).count(), 1, consulta);
      assert.equal(await d.locator('article').count(), 0, 'No mezcla resultados con el catálogo');
    }
    await buscador.fill('sin-resultado-vanguard');
    assert(await resultados.getByRole('heading', {name:'No encontramos ese destino'}).isVisible());
    await d.getByRole('button', {name:'Limpiar',exact:true}).click();
    assert.equal(await buscador.inputValue(), '');
    assert.equal(await p.locator(':focus').getAttribute('id'), 'vg-indice-busqueda');
    assert.equal(await d.locator('article').count(), total);
    await buscador.fill('studio');
    await p.keyboard.press('Escape'); await d.waitFor({ state: 'hidden' });
    await p.waitForFunction(() => document.activeElement?.classList.contains('vg-atlas-trigger'));
    await t.click(); assert.equal(await buscador.inputValue(), '');
    await p.screenshot({ path: path.join(out, 'vanguard-menu-movil.png'), animations: 'disabled' });
    await d.getByRole('button', { name: 'Creación y comunidad', exact: true }).click();
    assert.equal(await d.locator('a.vg-atlas-door[href="/estudio"]').count(), 1,
      'Studio sigue visible bajo el filtro de creación y comunidad');
    await d.getByRole('button', { name: 'Mundo y datos' }).click();
    assert.equal(await d.locator('article').count(), 3);
    await p.setViewportSize({ width: 320, height: 820 });
    await d.locator('summary').first().click();
    await checkTargets(320);
    assert.equal(await d.locator('details[open]').count(), 1);
    await p.keyboard.press('Escape'); await d.waitFor({ state: 'hidden' });
    await p.waitForFunction(() => document.activeElement?.classList.contains('vg-atlas-trigger'));
    await t.click(); assert.equal(await d.locator('article').count(), total);
    await p.mouse.click(3, 3); await d.waitFor({ state: 'hidden' });
    assert.deepEqual(errors, []);
    console.log(`PASS ${isolated ? 'COMPONENTE AISLADO' : 'NEXT REAL'} · ${total} módulos · 320/390/760/1280 · teclado, foco, filtros, salas, reapertura, fondo`);
  } finally { await browser?.close(); server?.kill('SIGTERM'); }
})().catch(err => { console.error(err); process.exitCode = 1; });
