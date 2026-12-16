#!/usr/bin/env node
// ═══════════════════════════════════════════════════════════════════════
// tools/peso/cadena.mjs · LA CADENA DEL PESO — quién arrastra qué a la entrada.
//
// POR QUÉ EXISTE: medido desde fuera el 2026-12-15, la entrada de la casa
// transfiere ~955 KB comprimidos: 785 KB de JS en 31 trozos. El mayor (194 KB
// gz, 527 KB sin comprimir) lleva `three`, `globe.gl`, `maplibre-gl` y `Tone`
// juntos. Ese trozo no lo pide nadie a mano: lo arrastra una cadena de imports
// ESTÁTICOS que empieza en `app/layout.tsx` o `app/page.tsx`.
//
// QUÉ HACE: recorre los imports estáticos (no `next/dynamic`, no `import()`,
// que se descargan solo cuando hacen falta) desde una entrada y dice por dónde
// se llega a cada librería pesada. Sin eso, «quitar peso» es adivinar.
//
//   node tools/peso/cadena.mjs                       # entradas por defecto
//   node tools/peso/cadena.mjs --entrada src/app/page.tsx
//   node tools/peso/cadena.mjs --lib three --lib tone
//   node tools/peso/cadena.mjs --lib bitacora --desde-clientes  # TODO origen cliente
// ═══════════════════════════════════════════════════════════════════════
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";

const args = process.argv.slice(2);
const opt = (nombre, defecto) => {
  const i = args.indexOf(`--${nombre}`);
  return i >= 0 && args[i + 1] ? args[i + 1] : defecto;
};
const todas = (nombre) => args.reduce((a, v, i) => (v === `--${nombre}` && args[i + 1] ? [...a, args[i + 1]] : a), []);

const RAIZ = process.cwd();
const ENTRADAS = todas("entrada").length ? todas("entrada") : ["src/app/layout.tsx", "src/app/page.tsx"];
// v476.28 · ORÍGENES REALES DEL NAVEGADOR. Mirar solo los ficheros con "use
// client" no basta: la cadena que metía la bitácora en cada página pasaba por
// `lib/agentes-autonomos.ts`, que NO lleva directiva. Lo correcto es seguir el
// grafo estático DESDE cada origen cliente: así un módulo sin directiva que
// alguien importe desde el cliente también aparece. (Hueco señalado por Sentinel
// en #152; esto lo cierra.)
const DESDE_CLIENTES = args.includes("--desde-clientes");
const LIBERIAS = todas("lib").length ? todas("lib") : ["three", "globe.gl", "maplibre-gl", "tone"];
/** profundidad máxima: más allá de esto ya no es una cadena, es el proyecto entero */
const MAX = Number(opt("profundidad", "12"));

const EXT = [".tsx", ".ts", ".jsx", ".js", ".mjs", ".css"];
const esFichero = (p) => existsSync(p) && /\.[a-z]+$/.test(p);

/** Resuelve un especificador de import a un fichero del repo (o null si es paquete). */
function resolver(desde, espec) {
  if (!espec.startsWith(".") && !espec.startsWith("@/")) return null;
  const base = espec.startsWith("@/") ? join(RAIZ, "src", espec.slice(2)) : resolve(dirname(desde), espec);
  if (esFichero(base)) return base;
  for (const e of EXT) if (esFichero(base + e)) return base + e;
  for (const e of EXT) if (esFichero(join(base, "index" + e))) return join(base, "index" + e);
  return null;
}

/** Los imports ESTÁTICOS de un fichero, con su línea. Los dinámicos no cuentan. */
function estaticos(fichero) {
  const texto = readFileSync(fichero, "utf8");
  const fuera = [];
  // `import ... from "x"` y `import "x"` — pero NO `await import("x")`
  const re = /(?:^|\n)\s*import\s+(?:type\s+)?(?:[^;'"]*?\s+from\s+)?["']([^"']+)["']/g;
  let m;
  while ((m = re.exec(texto))) {
    const linea = texto.slice(0, m.index).split("\n").length;
    fuera.push({ espec: m[1], linea });
  }
  return fuera;
}

function recorrer(dir, salida = []) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) {
      if (["node_modules", ".next", "generated", "arquitectura"].includes(e.name)) continue;
      recorrer(p, salida);
    } else if (/\.(tsx?|jsx?)$/.test(e.name)) salida.push(p);
  }
  return salida;
}

if (DESDE_CLIENTES) {
  ENTRADAS.length = 0;
  for (const f of recorrer(join(RAIZ, "src"))) {
    const t = readFileSync(f, "utf8");
    if (/^\s*["']use client["']/m.test(t.slice(0, 300))) ENTRADAS.push(relative(RAIZ, f));
  }
}

const visto = new Set();
const hallazgos = new Map(); // librería → [{entrada, cadena: []}]

function caminar(fichero, entrada, cadena) {
  if (cadena.length > MAX) return;
  const clave = fichero + "|" + cadena.length;
  if (visto.has(fichero)) return; // primera cadena es la más corta posible
  visto.add(fichero);
  let imports;
  try {
    imports = estaticos(fichero);
  } catch {
    return;
  }
  for (const { espec } of imports) {
    // Un paquete se importa como "three"; un módulo de la casa, como
    // "@/lib/bitacora". La primera versión de esto solo miraba lo primero y por
    // eso decía «no hay cadena» con la cadena delante.
    const paquete = LIBERIAS.find((l) => espec === l || espec.startsWith(l + "/") || espec.endsWith("/" + l));
    if (paquete) {
      const actual = hallazgos.get(paquete) ?? [];
      actual.push({ entrada, cadena: [...cadena, relative(RAIZ, fichero) + ` → ${espec}`] });
      hallazgos.set(paquete, actual);
      continue;
    }
    const siguiente = resolver(fichero, espec);
    if (siguiente) caminar(siguiente, entrada, [...cadena, relative(RAIZ, fichero)]);
  }
}

for (const e of ENTRADAS) {
  const abs = resolve(RAIZ, e);
  if (!existsSync(abs)) {
    console.log(`  (no existe la entrada ${e})`);
    continue;
  }
  // Cada entrada se camina con su propio registro: interesa la cadena de ESA entrada.
  visto.clear();
  caminar(abs, e, []);
}

const titulo = ENTRADAS.length > 6
  ? `${ENTRADAS.length} orígenes cliente (todos los «use client» de src/)`
  : ENTRADAS.join(" · ");
console.log(`\n  LA CADENA DEL PESO · entradas: ${titulo}`);
if (!hallazgos.size) {
  console.log(`  ninguna de estas librerías (${LIBERIAS.join(", ")}) entra por import estático: bien.\n`);
  process.exit(0);
}
for (const [lib, cadenas] of hallazgos) {
  const corta = cadenas.reduce((a, b) => (b.cadena.length < a.cadena.length ? b : a));
  console.log(`\n  ✗ ${lib} — ${cadenas.length} cadena(s) estática(s). La más corta (${corta.cadena.length - 1} saltos):`);
  for (const paso of corta.cadena) console.log(`      ${paso}`);
}
console.log("\n  Cada cadena de arriba es una descarga que la entrada paga siempre.");
console.log("  Cortarla es mover el import a `next/dynamic` con `ssr: false` en el sitio donde de verdad se usa.\n");
process.exit(hallazgos.size ? 1 : 0);
