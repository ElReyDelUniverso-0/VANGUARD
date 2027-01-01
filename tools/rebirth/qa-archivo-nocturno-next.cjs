const assert = require('node:assert/strict');
const {spawn} = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');
const {chromium} = require(process.env.PLAYWRIGHT_PATH || 'playwright');
const out = process.env.QA_OUT || '/tmp/archivo-nocturno';
const base = 'http://127.0.0.1:3041';
const puertas = ['/guerra-hoy','/mundos','/conocimiento','/mi-universo','/aliens','/gobierno','/morbo','/finanzas','/mapa','/critica','/estudio'];
(async()=>{
  fs.mkdirSync(out,{recursive:true});
  // Next standalone no incluye public de forma predeterminada. Primero se comprueba
  // que OpenNext realmente empaquetó los WebP; para probar HTTP con el servidor Next
  // se montan las mismas copias de los artefactos que servirá Cloudflare.
  const arteCF=path.resolve('.open-next/assets/arte');
  assert(fs.existsSync(path.join(arteCF,'vanguard-grabado.webp')),'el arte debe viajar en el paquete estático de Cloudflare');
  fs.cpSync(arteCF,path.resolve('.next/standalone/public/arte'),{recursive:true});
  const server=spawn(process.execPath,['server.js'],{cwd:path.resolve('.next/standalone'),env:{...process.env,HOSTNAME:'127.0.0.1',PORT:'3041'},stdio:['ignore','pipe','pipe']});
  let b;
  try {
    await new Promise((resolve,reject)=>{
      const t=setTimeout(()=>reject(Error('Next no arrancó en 90 s')),90000);
      for (const stream of [server.stdout,server.stderr]) stream.on('data',chunk=>{if (/Ready in/.test(chunk.toString())){clearTimeout(t);resolve();}});
      server.once('exit',code=>{clearTimeout(t);reject(Error('Next salió: '+code));});
    });
    b=await chromium.launch({args:['--no-sandbox']});
    const c=await b.newContext({reducedMotion:'reduce',serviceWorkers:'block'});
    // Banco sin autenticación, escrituras ni dependencias del navegador fuera de Next.
    await c.route('**/*',r=>r.request().url().startsWith(base+'/')&&['GET','HEAD'].includes(r.request().method())?r.continue():r.abort());
    const p=await c.newPage(), errors=[];p.setDefaultTimeout(10000);p.on('pageerror',e=>errors.push(e.message));
    const medidas=[];
    for(const width of [320,390,760,1440]) {
      await p.setViewportSize({width,height:900});
      assert.equal((await p.goto(base+'/',{waitUntil:'domcontentloaded'})).status(),200);
      assert.equal(await p.locator('dialog[open]#vg-indice-clasico').count(),0,'no interrumpir la primera visita');
      assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'portada sin desborde');
      const trigger=p.getByRole('button',{name:'Menú',exact:true});
      await trigger.click();
      const d=p.locator('dialog#vg-indice-clasico');await d.waitFor({state:'visible'});
      assert.equal(await d.locator('[data-modulo]').count(),11);
      assert.deepEqual((await d.locator('.vg-atlas-door').evaluateAll(nodes=>nodes.map(n=>n.getAttribute('href')))).sort(),[...puertas].sort());
      assert(await d.evaluate(el=>el.scrollWidth<=el.clientWidth&&el.getBoundingClientRect().right<=innerWidth));
      for(const control of [d.getByRole('button',{name:'Cerrar índice'}),d.getByRole('button',{name:'Ver 11 módulos'}),d.locator('a[href="/hoy"]').first()]) {
        const r=await control.boundingBox();assert(r.width>=44&&r.height>=44,`${width}px: control ${r.width}×${r.height}`);
      }
      assert.equal(await d.locator('.vg-archivo-arte').evaluate(el=>getComputedStyle(el).animationName),'none');
      if(width===390||width===1440)await p.screenshot({path:path.join(out,`menu-${width}.png`)});
      await d.getByRole('button',{name:'Ver 11 módulos'}).click();
      assert.equal(await p.evaluate(()=>document.activeElement.textContent),'Todo Vanguard');
      await d.getByRole('button',{name:'Mundo y datos',exact:true}).click();
      assert.equal(await d.locator('[data-modulo]').count(),3);
      await d.getByRole('button',{name:'Volver a buscar'}).click();
      const buscador=d.getByRole('searchbox');
      for(const [texto,href] of [['¿qué pasó hoy?','/hoy'],['republcia dominicana','/atlas'],['ver mis favoritos','/#pc-guardados-titulo'],['historias de extraterrestres','/aliens'],['documentos del Estado','/gobierno'],['cementerios','/morbo'],['convertir monedas','/divisas'],['todas las salas','/mapa'],['verificar si una noticia es falsa','/critica'],['crear un jeugo','/estudio'],['cursos','/academia/cursos']]) {
        await buscador.fill(texto);
        const resultado=d.getByRole('region',{name:'Resultados'}).getByRole('link').first();await resultado.waitFor();
        assert.equal(await resultado.getAttribute('href'),href,`${width}px: ${texto}`);
      }
      await buscador.press('ArrowDown');assert.equal(await p.evaluate(()=>document.activeElement.tagName),'A');
      await p.keyboard.press('Escape');await d.waitFor({state:'hidden'});
      await p.waitForFunction(()=>document.activeElement.classList.contains('vg-atlas-trigger'));
      medidas.push({width,modulos:11,teclado:true});
    }
    await p.goto(base+'/equipo',{waitUntil:'domcontentloaded'});
    await p.getByRole('button',{name:'Índice',exact:true}).click();
    await p.locator('dialog#vg-indice-clasico').waitFor({state:'visible'});
    const destinos={};
    for(const href of [...puertas,'/hoy','/empezar','/atlas','/academia','/buscar']) {
      const r=await c.request.get(base+href,{timeout:30000});destinos[href]=r.status();assert.equal(r.status(),200,href);
    }
    const imagenes={};
    for(const nombre of ['grabado','noticias','atlas','academia','studio','archivo','cartografia']) {
      const ruta=`/arte/vanguard-${nombre}.webp`;const r=await c.request.get(base+ruta);assert.equal(r.status(),200,ruta);imagenes[nombre]=(await r.body()).length;
    }
    assert(Object.values(imagenes).reduce((s,n)=>s+n,0)<135*1024,'presupuesto de arte original del menú');
    let estampas=0;
    for (const nombre of ['redaccion','mundo','saber','casa','aliens','gobierno','morbo','finanzas','mapa-casa','critica','studio']) {
      const ruta=`/arte/vanguard-${["critica","gobierno"].includes(nombre) ? "" : "sala-"}${nombre}.webp`;
      const r=await c.request.get(base+ruta);assert.equal(r.status(),200,ruta);
      assert.match(r.headers()['content-type'], /^image\/webp/);
      imagenes[nombre]=(await r.body()).length;estampas+=imagenes[nombre];
      const estampa=p.locator(`[data-modulo=${nombre}] img.vg-atlas-estampa`);
      assert.equal(await estampa.getAttribute('src'),ruta);
      assert.equal(await estampa.getAttribute('alt'),'');
      assert.equal(await estampa.getAttribute('loading'),'lazy');
    }
    assert(estampas<135*1024,'presupuesto de las once estampas decorativas');
    const nj=await b.newContext({javaScriptEnabled:false,viewport:{width:390,height:900}});
    const n=await nj.newPage();await n.goto(base+'/',{waitUntil:'domcontentloaded'});
    assert(await n.getByRole('link',{name:'Mapa de Vanguard',exact:true}).isVisible(),'entrada alternativa SSR');await nj.close();
    assert.deepEqual(errors,[]);
    const report={medidas,destinos,imagenes,errors,soloLectura:true};
    fs.writeFileSync(path.join(out,'resultado.json'),JSON.stringify(report,null,2));console.log('ARCHIVO NOCTURNO PASS',JSON.stringify(report));
  } finally {if(b)await b.close(); server.kill('SIGTERM');}
})().catch(e=>{console.error(e);process.exitCode=1;});
