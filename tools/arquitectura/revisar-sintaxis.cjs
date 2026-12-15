#!/usr/bin/env node
'use strict';

// Preflight de sintaxis únicamente: no resuelve imports, no evalúa código,
// usa el TypeScript del lockfile y no sustituye el typecheck de Next.
const { execFileSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');

function revisarArchivo(nombre, texto) {
  const fuente = ts.createSourceFile(nombre, texto, ts.ScriptTarget.Latest);
  return fuente.parseDiagnostics.map(diagnostico => {
    const { line, character } = fuente.getLineAndCharacterOfPosition(diagnostico.start ?? 0);
    const mensaje = ts.flattenDiagnosticMessageText(diagnostico.messageText, ' ');
    return `${nombre}:${line + 1}:${character + 1} TS${diagnostico.code} ${mensaje}`;
  });
}

function archivosVersionados(raiz) {
  const listado = execFileSync('git', ['ls-files', '-z', '--deduplicate', '--', 'src', 'scripts', 'tools'], {
    cwd: raiz, encoding: 'utf8', maxBuffer: 16 * 1024 * 1024,
  });
  return listado.split('\0').filter(nombre => /\.(?:ts|tsx|mts|cts)$/.test(nombre));
}

function revisarArbol(raiz) {
  const archivos = archivosVersionados(raiz);
  if (!archivos.length) throw new Error('Git no devolvió ningún archivo TypeScript versionado.');
  const fallos = [];
  for (const nombre of archivos) {
    const texto = fs.readFileSync(path.join(raiz, nombre), 'utf8');
    fallos.push(...revisarArchivo(nombre, texto));
  }
  return { total: archivos.length, fallos };
}

if (require.main === module) {
  try {
    const raiz = execFileSync('git', ['rev-parse', '--show-toplevel'], { encoding: 'utf8' }).trim();
    const { total, fallos } = revisarArbol(raiz);
    for (const fallo of fallos) console.error(fallo);
    console.log(`Sintaxis TypeScript: ${total} archivos versionados, ${fallos.length} diagnósticos de sintaxis.`);
    if (fallos.length) process.exitCode = 1;
  } catch (error) {
    console.error(`No se completó el preflight de sintaxis: ${error.message}`);
    process.exitCode = 1;
  }
}

module.exports = { revisarArchivo, revisarArbol };
