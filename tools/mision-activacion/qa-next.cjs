const a = require('node:assert/strict');
const { spawn } = require('node:child_process');
const { chromium } = require(process.env.PLAYWRIGHT_PATH || 'playwright');
const base = 'http://127.0.0.1:3147';
const wait = ms => new Promise(resolve => setTimeout(resolve, ms));

(async () => {
  const server = spawn(process.execPath, ['.next/standalone/server.js'], { stdio: 'inherit', env: { ...process.env, HOSTNAME: '127.0.0.1', PORT: '3147' } });
  let b;
  try {
    let ready = false;
    for (let i = 0; i < 70 && !ready; i++) {
      if (server.exitCode !== null) throw Error(`Next terminó: ${server.exitCode}`);
      try { ready = (await fetch(base + '/icon.svg', { signal: AbortSignal.timeout(1000) })).ok; } catch {}
      if (!ready) await wait(500);
    }
    a(ready, 'Next construido está escuchando');
    b = await chromium.launch({ args: ['--no-sandbox'] });
    const soloLectura = p => p.route('**/*', r => r.request().url().startsWith(base + '/') && ['GET','HEAD','OPTIONS'].includes(r.request().method()) ? r.continue() : r.abort());
    const p = await b.newPage({ javaScriptEnabled:false, viewport:{width:320,height:820} });
    await soloLectura(p);
    a.equal((await p.goto(base + '/mision', { waitUntil:'domcontentloaded' })).status(),200);
    a(await p.getByRole('heading',{level:1,name:'Ubica un país en el mapa'}).isVisible());
    a.equal(await p.getByRole('heading',{level:1}).count(),1);
    a.equal(await p.getByRole('list',{name:'Pasos de la misión'}).locator('li').count(),3);
    const campana=p.getByRole('link',{name:'Ir a la campaña de enlaces'});
    await campana.focus(); await p.keyboard.press('Enter');
    a.match(p.url(),/#campana-mision-100$/);
    const contenido=p.locator('#campana-mision-100');
    const legacy = await contenido.textContent();
    for (const texto of ['Aún no repartes ninguno','contador global en vivo']) a(legacy.includes(texto),texto);
    a(await contenido.getByRole('heading',{name:/QR de reclutamiento/i}).isVisible(), 'Se conserva la sección QR sin exigir canvas dibujado cuando JS está desactivado');
    const link=p.getByRole('link',{name:'Empezar en el Atlas'});
    await link.focus();
    await Promise.all([p.waitForURL('**/atlas'),p.keyboard.press('Enter')]);
    a(await p.locator('[data-atlas-ficha]').filter({hasText:'República Dominicana'}).count()>=1, 'Ficha disponible sin JS');
    const js=await b.newPage({viewport:{width:390,height:820}}); await soloLectura(js);
    a.equal((await js.goto(base+'/atlas',{waitUntil:'domcontentloaded'})).status(),200);
    // Hidratar antes de escribir; el buscador solo se muestra con JS listo.
    await js.locator('#atlas-consulta').fill('Republica Dominicana');
    const fichas=js.locator('[data-atlas-ficha]:visible');
    await js.waitForFunction(()=>document.querySelectorAll('[data-atlas-ficha]:not([hidden])').length===1);
    a.equal(await fichas.count(),1);
    a(await js.locator('#pais-do a[href*="pais=214"]').isVisible(), 'El filtro ofrece el enlace de República Dominicana a Tierra');
    console.log('PASS Next real · Misión SSR y campaña intacta · Atlas sin JS y filtro con navegación a Tierra · sin escrituras');
  } finally { await b?.close(); server.kill('SIGTERM'); }
})().catch(e=>{console.error(e);process.exitCode=1});
