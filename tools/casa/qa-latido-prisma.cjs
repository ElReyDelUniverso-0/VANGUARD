// Prueba defensiva: Prisma/D1 reales con binding en memoria, sin red ni D1.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const ts = require('typescript');

function cargar(fichero, imports, globals = {}) {
  const module = { exports: {} };
  const { outputText } = ts.transpileModule(fs.readFileSync(fichero, 'utf8'), {
    compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS, esModuleInterop: true },
  });
  vm.runInNewContext(outputText, { module, exports: module.exports, require: id => imports[id] ?? require(id), ...globals }, { filename: fichero });
  return module.exports;
}

(async () => {
  let consultas = 0;
  let modo = 'ok';
  const binding = { prepare() {
    consultas++;
    if (modo === 'rechazo') throw Error('QA: error interno que no debe salir en el latido');
    return { bind: () => ({ raw: async () => [['resultado'], [1]] }) };
  } };
  const dbMod = cargar('src/lib/db.ts', {
    '@opennextjs/cloudflare': { getCloudflareContext() {
      if (modo === 'sin contexto') throw Error('QA: detalle privado del entorno');
      return { env: modo === 'sin binding' ? {} : { DB: binding } };
    } },
  }, { navigator: { userAgent: 'Cloudflare-Workers' } });
  const pendiente = dbMod.db.$queryRaw`SELECT 1`;
  assert.equal(pendiente[Symbol.toStringTag], 'PrismaPromise');
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(consultas, 0, 'crear una operación de lote no inicia I/O');
  const lote = await dbMod.db.$transaction([pendiente]);
  assert.equal(lote[0][0].resultado, 1);
  assert.equal(consultas, 1);
  const latido = cargar('src/app/api/health/route.ts', {
    '@/lib/db': { sondearBd: () => modo === 'lento' ? new Promise(() => {}) : dbMod.sondearBd() },
    '@/lib/version': { APP_VERSION: 'QA' },
    '@/lib/sistema/contrato': { conManejo: (_path, fn) => () => fn(null, Date.now()) },
    'next/server': { NextResponse: { json: (data, opts) => ({ data, opts }) } },
  }, { process, setTimeout: fn => setTimeout(fn, 100), clearTimeout });
  for (const [estado, db, motivo] of [
    ['ok', 'up', undefined], ['sin binding', 'down', 'binding_ausente'],
    ['sin contexto', 'down', 'sin_contexto'], ['rechazo', 'down', 'consulta_rechazada'],
    ['lento', 'slow', 'consulta_lenta'], ['ok', 'up', undefined],
  ]) {
    modo = estado;
    const { data, opts } = await latido.GET();
    assert.equal(data.ok, true);
    assert.equal(data.db, db);
    assert.equal(data.db_motivo, motivo);
    assert.equal('db_cuando' in data, db !== 'up');
    assert.equal(opts.headers['Cache-Control'], 'no-store');
    assert(!JSON.stringify(data).includes('QA:'));
  }
  console.log('PASS PrismaPromise intacta, lote acepta operación perezosa; latido up/ausente/sin contexto/rechazo/lento y recuperación; solo códigos fijos. Sin red ni D1.');
})().catch(err => { console.error(err); process.exitCode = 1; });
