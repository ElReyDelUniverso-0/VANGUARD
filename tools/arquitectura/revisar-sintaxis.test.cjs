'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { revisarArchivo, revisarArbol } = require('./revisar-sintaxis.cjs');

const mezcla = 'import {\nimport "./ruta.css";\n  algo,\n} from "./lib";';

test('detecta un import CSS intercalado en otro import', () => {
  const fallos = revisarArchivo('src/pagina.tsx', mezcla);
  assert(fallos.some(f => /^src\/pagina\.tsx:2:\d+ TS1003 /.test(f)));
});

test('admite la misma hoja y un import multilínea válido en TSX', () => {
  assert.deepEqual(revisarArchivo('src/pagina.tsx', '"use client";\nimport "./ruta.css";\nimport {\n algo,\n} from "./lib";\nexport default () => <main>{algo}</main>;'), []);
});

test('solo mira archivos versionados, reconoce nombres con espacios y no hace typecheck', t => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'vg-sintaxis-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  const git = (...args) => execFileSync('git', args, { cwd: dir, stdio: 'pipe' });
  git('init', '-q');
  assert.throws(() => revisarArbol(dir), /ningún archivo/);
  fs.mkdirSync(path.join(dir, 'src'));
  const ficha = path.join(dir, 'src/archivo con espacios.tsx');
  fs.writeFileSync(ficha, 'import "./no-existe.css"; export const x: number = "texto";');
  fs.writeFileSync(path.join(dir, 'src/ignorado.ts'), mezcla);
  git('add', '--', 'src/archivo con espacios.tsx');
  assert.deepEqual(revisarArbol(dir), { total: 1, fallos: [] });
  fs.writeFileSync(ficha, mezcla);
  assert(revisarArbol(dir).fallos.length > 0);
  fs.unlinkSync(ficha);
  assert.throws(() => revisarArbol(dir), /ENOENT/);
});
