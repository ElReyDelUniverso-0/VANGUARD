const assert = require('node:assert/strict');
const { build } = require('esbuild');
const { chromium } = require('playwright');
const { readFileSync } = require('node:fs');
const { createRequire } = require('node:module');

(async () => {
  const bundle = await build({
    stdin: { contents: 'import { renderToStaticMarkup } from "react-dom/server"; import { PrimeraMision } from "./src/app/mision/primera-mision"; export const html=renderToStaticMarkup(<PrimeraMision/>);', loader: 'tsx', resolveDir: process.cwd() },
    platform: 'node', format: 'cjs', packages: 'external', jsx: 'automatic', bundle: true, write: false, outfile: '/tmp/vg-primera-mision.js',
  });
  const text = bundle.outputFiles.find(x => x.path.endsWith('.js')).text;
  const css = bundle.outputFiles.find(x => x.path.endsWith('.css')).text;
  const m = { exports: {} };
  new Function('module', 'exports', 'require', text)(m, m.exports, createRequire(process.cwd() + '/package.json'));
  const pageSource = readFileSync('src/app/mision/page.tsx', 'utf8');
  assert(pageSource.indexOf('<PrimeraMision />') < pageSource.indexOf('<Mission100 standalone'));
  assert(pageSource.includes('id="campana-mision-100"'));
  assert(pageSource.includes('nivel="p"'), 'La campaña no añade otro h1 de portada');
  const b = await chromium.launch({ args: ['--no-sandbox'], ...(process.env.VG_CHROMIUM ? { executablePath: process.env.VG_CHROMIUM } : {}) });
  try {
    const p = await b.newPage({ javaScriptEnabled: false, viewport: { width: 320, height: 820 } });
    await p.setContent(`<!doctype html><html lang="es"><meta name="viewport" content="width=device-width, initial-scale=1"><style>body{margin:0;background:#0b1118}*{box-sizing:border-box}${css}</style>${m.exports.html}<div id="campana-mision-100">Campaña</div></html>`);
    const h1 = p.getByRole('heading', { level: 1, name: 'Ubica un país en el mapa' });
    assert(await h1.isVisible());
    assert.equal(await p.getByRole('list', { name: 'Pasos de la misión' }).locator('li').count(), 3);
    assert.equal(await p.getByRole('link', { name: 'Empezar en el Atlas' }).getAttribute('href'), '/atlas');
    for (const width of [320,390,760,1280]) {
      await p.setViewportSize({ width, height: 820 });
      const boxes = await p.getByRole('link').evaluateAll(xs => xs.map(x => x.getBoundingClientRect().toJSON()));
      assert(boxes.every(x => x.width >= 44 && x.height >= 44 && x.right <= width));
    }
    await p.getByRole('link', { name: 'Ir a la campaña de enlaces' }).focus();
    await p.keyboard.press('Enter');
    assert.match(p.url(), /#campana-mision-100$/);
    console.log('PASS primera misión · contenido y 3 pasos sin JS · 320/390/760/1280 · controles 44 px · ancla de campaña por teclado.');
  } finally { await b.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });
