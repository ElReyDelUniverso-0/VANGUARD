'use strict';
const assert = require('node:assert/strict');
const path = require('node:path');
const { buildSync } = require('esbuild');
const raiz = path.resolve(__dirname, '../..');
const { outputFiles } = buildSync({
  stdin: {
    resolveDir: raiz,
    contents: 'export * from "./src/lib/hoy/edicion"; export * from "./src/lib/hoy/horneada";',
  },
  bundle: true, platform: 'node', format: 'cjs', write: false,
});
const modulo = { exports: {} };
new Function('module', 'exports', 'require', outputFiles[0].text)(modulo, modulo.exports, require);
const { agruparAsuntos, fichasHorneadas, HORNEADO } = modulo.exports;
const id = 'YWFhYWFhYWFhYWFhYWFhYQ';
const base = { id, titulo: 'Lluvia torrencial cambia rutas locales', resumen: '', fuente: 'Medio principal', fecha: '2026-12-15T10:32:00Z', url: 'https://example.org/a' };
const secundaria = { ...base, id: 'YmJiYmJiYmJiYmJiYmJiYg', fecha: '2026-12-15T09:25:00Z', fuente: 'Otro medio', resumen: 'Este texto pertenece al segundo medio y es lo bastante largo para resumir el asunto.' };
const [pieza] = agruparAsuntos([secundaria, base], '2026-12-15');
assert.equal(pieza.id, id);
assert.equal(pieza.resumen, secundaria.resumen);
assert.equal(pieza.resumenOriginal, undefined);
const hornada = piezas => ({ ...HORNEADO, dias: [{ fecha: '2026-12-15', piezas }] });
const ficha = fichasHorneadas(hornada([pieza])).get(id);
assert.equal(ficha.url, base.url);
assert.equal(ficha.source, base.fuente);
assert.equal(ficha.summary, null, 'no atribuir el resumen de otro medio al principal');
assert.equal(ficha.publishedAt.toISOString(), '2026-12-15T10:32:00.000Z');
for (const patch of [{ urlOriginal: '#sin-fuente' }, { urlOriginal: 'https://example:secret@example.org' }, { fecha: 'no es una fecha' }, { id: '../otra-ruta' }, { id: 'a'.repeat(241) }]) {
  assert.equal(fichasHorneadas(hornada([{ ...pieza, ...patch }])).size, 0);
}
const dias = Array.from({ length: 7 }, (_, d) => ({
  piezas: Array.from({ length: 10 }, (_, i) => ({ ...pieza, id: id + d + i, resumenOriginal: 'Resumen del original' })),
}));
const tope = fichasHorneadas({ ...HORNEADO, dias });
assert.equal(tope.size, 32);
assert.equal(tope.get(id + '00').summary, 'Resumen del original');
assert(!tope.has(id + '08'));
assert(!tope.has(id + '40'));
assert.equal(fichasHorneadas(hornada([pieza, { ...pieza, titulo: 'duplicada' }])).get(id).title, pieza.titulo);
console.log(`PASS fichas de Hoy: fuente y fecha originales, resumen atribuible, límite 32, deduplicación y no candidatas inválidas (${fichasHorneadas().size} del archivo versionado).`);
