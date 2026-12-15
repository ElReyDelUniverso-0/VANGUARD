import { buildSync } from 'esbuild';
import { createRequire } from 'node:module';
import os from 'node:os';
import path from 'node:path';
import fs from 'node:fs';
import assert from 'node:assert/strict';
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'vg-fuentes-'));
try {
  const out = path.join(dir, 'estados.cjs');
  buildSync({ entryPoints: ['src/lib/nucleo/estado-fuentes.ts'], bundle: true, platform: 'node', format: 'cjs', outfile: out });
  const { resumirFuentes } = createRequire(import.meta.url)(out);
  const fuentes = ['sin', 'vacia', 'datos', 'rota'].map(id => ({ id, nombre: id }));
  const registros = new Set(['vacia', 'datos', 'rota', 'privada']);
  const respuestas = new Map([['vacia', []], ['datos', [{ id: 1 }]], ['privada', [{ secreto: true }]]]);
  const r = resumirFuentes(fuentes, registros, respuestas);
  assert.deepEqual(r.map(x => x.estado), ['no_indexada', 'consultada', 'consultada', 'fallo']);
  assert.deepEqual(r.map(x => x.n), [0, 0, 1, 0]);
  assert.equal(r[0].fallo, undefined);
  assert.equal(r[1].fallo, undefined);
  assert.equal(r[3].fallo, true);
  assert.equal(r.some(x => x.id === 'privada'), false);
  assert.equal(respuestas.size, 3);
  assert.equal(registros.size, 4);
  assert.deepEqual(resumirFuentes([], registros, respuestas), []);
  console.log('PASS fuentes: no indexada, respuesta vacía, resultados, rechazo real, frontera pública y sin mutaciones.');
} finally { fs.rmSync(dir, { recursive: true, force: true }); }
