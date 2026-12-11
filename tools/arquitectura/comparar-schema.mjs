#!/usr/bin/env node
// ============================================================
// v473.0 · MISIÓN 002 · FASE 4 — comparar-schema.mjs
// La dualidad D1/SQLite exige que cada tabla nueva se cree A MANO en D1
// (auditoría M001 §5.3): una migración olvidada = 500 en producción solo.
// Esta herramienta compara lo que Prisma EXIGE (prisma/schema.prisma) con lo
// que la base REAL tiene (D1 remota o SQLite local) y publica la deriva.
//
// Uso:
//   node tools/arquitectura/comparar-schema.mjs <dump.sql | dump.json>
//     dump.json = salida de:
//       npx wrangler d1 execute vanguard --remote --json \
//         --command "SELECT name, sql FROM sqlite_master WHERE type='table'"
//     dump.sql  = .schema de SQLite o volcado D1 (sentencias CREATE TABLE).
//   node tools/arquitectura/comparar-schema.mjs --orden-d1
//     imprime el comando wrangler para que CI obtenga el dump.
//   node tools/arquitectura/comparar-schema.mjs --self-test
//     prueba interna (sin ficheros) que valida el comparador.
//
// Salida: 0 = sin deriva · 1 = deriva (tabla/columna que Prisma exige y la
// base no tiene) · 2 = error de uso. Las columnas EXTRA en la base son
// informativas (nada se borra: la casa no elimina funcionalidades).
// ============================================================

import { readFileSync } from "node:fs";

const ESCALARES = new Set([
  "String", "Int", "Float", "Boolean", "DateTime", "Decimal", "Json", "BigInt", "Bytes",
]);

/** Prisma (model/@@map) → { tabla → { modelo, columnas: Map(campo → tipo) } }. */
export function parsearPrisma(texto) {
  const modelos = new Map();
  const reModel = /^model\s+(\w+)\s*\{/gm;
  let m;
  while ((m = reModel.exec(texto))) {
    const nombre = m[1];
    let i = reModel.lastIndex;
    let depth = 1;
    while (i < texto.length && depth > 0) {
      if (texto[i] === "{") depth += 1;
      else if (texto[i] === "}") depth -= 1;
      i += 1;
    }
    const cuerpo = texto.slice(reModel.lastIndex, i - 1);
    const columnas = new Map();
    for (const lineaRaw of cuerpo.split("\n")) {
      const linea = lineaRaw.split("//")[0].trim();
      if (!linea || linea.startsWith("@@")) continue;
      const partes = linea.split(/\s+/);
      if (partes.length < 2) continue;
      const [campo, tipo] = partes;
      const base = tipo.replace(/[?[][\]]*$/, "");
      if (ESCALARES.has(base)) columnas.set(campo, base);
      // los tipos de modelo (relaciones) no son columnas: se ignoran
    }
    const mapa = cuerpo.match(/@@map\(\s*"([^"]+)"\s*\)/);
    modelos.set(mapa ? mapa[1] : nombre, { modelo: nombre, columnas });
  }
  return modelos;
}

/** Extrae { tabla → [columnas] } de sentencias CREATE TABLE (SQL o filas sqlite_master). */
export function parsearSql(texto) {
  const tablas = new Map();
  const reCreate = /CREATE\s+TABLE\s+(?:IF\s+NOT\s+EXISTS\s+)?["'`]?\w+["'`]?\s*\(([\s\S]*?)\);/gi;
  let m;
  while ((m = reCreate.exec(texto))) {
    const completa = m[0];
    const cabecera = completa.match(/CREATE\s+TABLE\s+(?:IF\s+NOT\s+EXISTS\s+)?["'`]?(\w+)["'`]?/i);
    if (!cabecera) continue;
    const nombre = cabecera[1];
    const cuerpo = m[1];
    // trozos por comas de nivel superior (los DEFAULT (expr) llevan paréntesis)
    const trozos = [];
    let actual = "";
    let depth = 0;
    for (const ch of cuerpo) {
      if (ch === "(") depth += 1;
      else if (ch === ")") depth -= 1;
      if (ch === "," && depth === 0) {
        trozos.push(actual);
        actual = "";
      } else actual += ch;
    }
    trozos.push(actual);
    const columnas = [];
    for (const trozoRaw of trozos) {
      const linea = trozoRaw.trim();
      if (!linea) continue;
      const arriba = linea.toUpperCase();
      if (/^(PRIMARY KEY|UNIQUE|CONSTRAINT|FOREIGN KEY|CHECK)/.test(arriba)) continue;
      const col = linea.split(/\s+/)[0].replace(/["'`]/g, "");
      if (col && /^[A-Za-z_]\w*$/.test(col)) columnas.push(col);
    }
    tablas.set(nombre.toLowerCase(), columnas);
  }
  return tablas;
}

/** Acepta dump JSON de wrangler (filas [{name, sql}]) o SQL directo. */
export function parsearDump(contenido) {
  const texto = contenido.trim();
  if (texto.startsWith("[") || texto.startsWith("{")) {
    const j = JSON.parse(texto);
    const filas = Array.isArray(j) ? j.flatMap((x) => (Array.isArray(x) ? x : [x])) : [j];
    const sql = filas.map((f) => f.sql ?? "").join("\n");
    return parsearSql(sql);
  }
  return parsearSql(texto);
}

export function comparar(prisma, base) {
  const faltanTablas = [];
  const faltanColumnas = [];
  for (const [tabla, info] of prisma) {
    const cols = base.get(tabla.toLowerCase());
    if (!cols) {
      faltanTablas.push(`${tabla} (modelo ${info.modelo})`);
      continue;
    }
    const set = new Set(cols.map((c) => c.toLowerCase()));
    for (const [col, tipo] of info.columnas) {
      if (!set.has(col.toLowerCase())) faltanColumnas.push(`${tabla}.${col} (${tipo})`);
    }
  }
  return { faltanTablas, faltanColumnas };
}

function main() {
  const arg = process.argv[2];
  if (!arg || arg === "--help") {
    console.log("Uso: comparar-schema.mjs <dump.sql|dump.json> | --orden-d1 | --self-test");
    process.exit(2);
  }
  if (arg === "--orden-d1") {
    console.log(
      'npx wrangler d1 execute vanguard --remote --json --command "SELECT name, sql FROM sqlite_master WHERE type=\'table\'" > /tmp/d1-schema.json && node tools/arquitectura/comparar-schema.mjs /tmp/d1-schema.json'
    );
    return;
  }
  if (arg === "--self-test") {
    const prisma = parsearPrisma(`
model Usuario {
  id        Int      @id @default(autoincrement())
  nombre    String
  email     String?
  creado    DateTime @default(now())
  posts     Post[]
  @@map("usuarios")
}
model Post {
  id     Int    @id
  titulo String
}
`);
    const baseBien = parsearSql(
      'CREATE TABLE "usuarios" ("id" INTEGER PRIMARY KEY, "nombre" TEXT, "email" TEXT, "creado" TEXT);' +
        'CREATE TABLE "Post" ("id" INTEGER PRIMARY KEY, "titulo" TEXT, "extra" TEXT);'
    );
    const baseMala = parsearSql('CREATE TABLE "usuarios" ("id" INTEGER PRIMARY KEY, "nombre" TEXT);');
    const bien = comparar(prisma, baseBien);
    const mal = comparar(prisma, baseMala);
    const ok =
      bien.faltanTablas.length === 0 &&
      bien.faltanColumnas.length === 0 &&
      mal.faltanTablas.length === 1 && // falta Post
      mal.faltanColumnas.length === 2; // usuarios.email + usuarios.creado
    console.log(ok ? "self-test OK" : `self-test FALLÓ: ${JSON.stringify({ bien, mal })}`);
    process.exit(ok ? 0 : 1);
  }

  const contenido = readFileSync(arg, "utf8");
  const prisma = parsearPrisma(readFileSync(new URL("../../prisma/schema.prisma", import.meta.url), "utf8"));
  const base = parsearDump(contenido);
  const { faltanTablas, faltanColumnas } = comparar(prisma, base);

  console.log(`comparar-schema · Prisma exige ${prisma.size} tablas · la base declara ${base.size}`);
  if (faltanTablas.length === 0 && faltanColumnas.length === 0) {
    console.log("SIN DERIVA: cada tabla y columna de Prisma existe en la base ✓");
    process.exit(0);
  }
  if (faltanTablas.length) {
    console.log(`\nTABLAS que Prisma exige y la base NO tiene (${faltanTablas.length}):`);
    for (const t of faltanTablas) console.log(`  · ${t}`);
  }
  if (faltanColumnas.length) {
    console.log(`\nCOLUMNAS que Prisma exige y la base NO tiene (${faltanColumnas.length}):`);
    for (const c of faltanColumnas) console.log(`  · ${c}`);
  }
  console.log("\nDERIVA DETECTADA: crea las tablas/columnas en D1 a mano (npx wrangler d1 execute …) y vuelve a comparar.");
  process.exit(1);
}

if (import.meta.url === `file://${process.argv[1]}`) main();
