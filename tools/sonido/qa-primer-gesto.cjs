// Catálogo y lógica de sonido reales. Salida de audio y DOM simulados, sin red.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const ts = require('typescript');
function cargar(archivo, imports, globals) {
  const module = { exports: {} };
  const { outputText } = ts.transpileModule(fs.readFileSync(archivo, 'utf8'), {
    compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS, esModuleInterop: true },
  });
  vm.runInNewContext(outputText, { module, exports: module.exports, require: id => imports[id](), ...globals }, { filename: archivo });
  return module.exports;
}
(async () => {
  const archivo = 'src/lib/sonido/tocar.ts';
  const texto = fs.readFileSync(archivo, 'utf8');
  assert(!/^import(?!\s+type\b).*from ["']@\/lib\/sonido\/acciones["']/m.test(texto), 'el catálogo no es una dependencia estática');
  const catalogo = cargar('src/lib/sonido/acciones.ts', {}, {});
  const ventana = new EventTarget();
  const doc = { visibilityState: 'visible' };
  let descargas = 0, notas = 0, inicializaciones = 0, mudo = false, calma = false;
  const mod = cargar(archivo, {
    '@/lib/sound': () => ({ initSound(){ inicializaciones++; }, isMuted: () => mudo, setMuted: valor => { mudo = valor; }, tocar: () => { notas++; } }),
    '@/lib/calma': () => ({ calmaActiva: () => calma }),
    '@/lib/sonido/acciones': () => { if (++descargas === 1) throw Error('QA: catálogo temporalmente no disponible'); return catalogo; },
    '@/lib/interfaz/vivo': () => ({ leer: () => ({ sonido: true }), guardar: p => p }),
  }, { window: ventana, document: doc });
  const el = valor => ({ closest: () => ({ getAttribute: () => valor }) });
  const esperar = () => new Promise(r => setImmediate(r));
  mod.desbloquearSonido();
  assert.equal(mod.accionDeElemento(el('panel-abrir')), null);
  assert.equal(mod.suena('panel-abrir'), false);
  await esperar(); assert.equal(descargas, 0); assert.equal(notas, 0);
  ventana.dispatchEvent(new Event('pointerdown'));
  assert.equal(mod.accionDeElemento(el('panel-abrir')), null);
  assert.equal(mod.suena('panel-abrir'), false);
  await esperar(); assert.equal(descargas, 1); assert.equal(notas, 0);
  assert.equal(mod.accionDeElemento(el('panel-abrir')), null);
  assert.equal(mod.accionDeElemento(el('panel-abrir')), null);
  await esperar(); assert.equal(descargas, 2); assert.equal(inicializaciones, 1); assert.equal(notas, 0);
  assert.equal(mod.accionDeElemento(el('no-existe')), null);
  assert.equal(mod.accionDeElemento(el('panel-abrir')), 'panel-abrir');
  mudo = true; assert.equal(mod.suena('panel-abrir'), false); mudo = false;
  calma = true; assert.equal(mod.suena('panel-abrir'), false); calma = false;
  doc.visibilityState = 'hidden'; assert.equal(mod.suena('panel-abrir'), false); doc.visibilityState = 'visible';
  assert.equal(mod.suena('panel-abrir'), true);
  assert.equal(mod.suena('panel-abrir'), false);
  assert.equal(notas, 1);
  console.log('PASS sonido: catálogo diferido al gesto; fallo recuperable y carga única concurrente; nada suena por descarga; respeto de calma/silencio/visibilidad y cadencia.');
})().catch(e => { console.error(e); process.exitCode = 1; });
