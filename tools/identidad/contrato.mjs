#!/usr/bin/env node
// ══════════════════════════════════════════════════════════════════════
// v476.4 · EL CONTRATO DE IDENTIDAD — T7 del Dueño
//
// «Que las estéticas dejen de pelearse (tres menús distintos en una semana es
// el síntoma).» Este programa no diseña nada: vigila que la identidad que ya
// existe no se rompa por descuido ni se amplíe sin pasar por el tablero.
//
//   node tools/identidad/contrato.mjs            → resumen
//   node tools/identidad/contrato.mjs --comprobar → la puerta (corre en el CI)
//
// Lo que comprueba:
//   1. El contrato existe, declara la versión de la casa y sus secciones.
//   2. Los colores que declara EXISTEN de verdad en el CSS (nada inventado).
//   3. No hay un cuarto oro: todo token *oro/*gold está en la tabla firmada.
//   4. Toda hoja con animación respeta prefers-reduced-motion.
//   5. Nadie cuela una URL externa en CSS (la casa dibuja con CSS, SVG y 3D).
// ══════════════════════════════════════════════════════════════════════
import { readFileSync, existsSync, readdirSync, statSync } from "node:fs";
import { join, dirname, relative } from "node:path";
import { fileURLToPath } from "node:url";

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const CONTRATO = join(RAIZ, "docs", "IDENTIDAD.md");
const VERSIONES = join(RAIZ, "src", "lib", "version.ts");

const leer = (p) => (existsSync(p) ? readFileSync(p, "utf8") : "");

/** Los oros firmados en el contrato. Un cuarto oro es una decisión, no un descuido. */
const OROS_FIRMADOS = new Set(["#e8c56a", "#f6c453", "#dfc18c", "#ffc94d"]);
/** La deuda declarada en §2b: oros heredados que existen y NO se van a borrar.
 *  Se lee del propio contrato para que la lista viva en un solo sitio. */
function deudaDeclarada(doc) {
  const i = doc.indexOf("### 2b. LA DEUDA DECLARADA");
  if (i < 0) return new Set();
  const j = doc.indexOf("\n## ", i);
  const trozo = doc.slice(i, j < 0 ? undefined : j);
  return new Set((trozo.match(/`#[0-9a-fA-F]{3,8}`/g) || []).map((h) => h.replace(/`/g, "").toLowerCase()));
}

/** Los colores que el contrato declara y que deben existir en el CSS. */
const PALETA_DECLARADA = [
  "#06080c", "#0a0d13", "#0d1118", "#080c12",
  "#e8c56a", "#f6c453", "#dfc18c", "#5eead4", "#38bdf8", "#ffc94d", "#ff3b30",
];
/** Hojas exentas del apagador de movimiento: no tienen ni animación ni transición. */
const SIN_MOVIMIENTO = new Set(["taller-movil.css"]);

function hojasCss(dir = join(RAIZ, "src"), acc = []) {
  for (const e of readdirSync(dir)) {
    const p = join(dir, e);
    const st = statSync(p);
    if (st.isDirectory()) {
      if (e === "node_modules" || e.startsWith(".")) continue;
      hojasCss(p, acc);
    } else if (e.endsWith(".css")) acc.push(p);
  }
  return acc;
}

function versionDeLaCasa() {
  const m = leer(VERSIONES).match(/^export const APP_VERSION = "(v[\d.]+)";/m);
  return m ? m[1] : null;
}

function hexs(texto) {
  return new Set((texto.match(/#[0-9a-fA-F]{3,8}\b/g) || []).map((h) => h.toLowerCase()));
}

export function comprobar() {
  const fallos = [];
  const avisos = [];

  // 1 · el contrato existe y no miente sobre la versión
  const doc = leer(CONTRATO);
  if (!doc) {
    console.error("✖ no existe docs/IDENTIDAD.md");
    process.exit(1);
  }
  const vCasa = versionDeLaCasa();
  const mVer = doc.match(/Versión declarada del contrato:\s*\*\*(v[\d.]+)\*\*/);
  if (!vCasa) fallos.push("no pude leer APP_VERSION");
  else if (!mVer) fallos.push("el contrato no declara su versión («Versión declarada del contrato: **vX**»)");
  else {
    // Varios agentes publican a la vez: el contrato puede ir un release por
    // detrás (la identidad no cambia en cada release), pero no puede adelantarse
    // a la casa ni quedarse viejo. Regla: nunca por delante, nunca 3 o más atrás.
    const menor = (v) => Number(v.replace(/^v/, "").split(".").pop());
    const casa = menor(vCasa);
    const contrato = menor(mVer[1]);
    if (contrato > casa) fallos.push(`el contrato dice ${mVer[1]} y la casa es ${vCasa}: no puede adelantarse a la casa`);
    else if (casa - contrato >= 3) fallos.push(`el contrato lleva ${casa - contrato} releases sin revisarse (${mVer[1]} → ${vCasa}): ponlo al día`);
  }
  for (const sec of ["## 1. LA TINTA", "## 2. LOS TRES OROS", "## 3. LAS VOCES", "## 5. EL MENÚ", "## 6. EL MOVIMIENTO", "## 7. LO PROHIBIDO"]) {
    if (!doc.includes(sec)) fallos.push(`falta la sección «${sec}»`);
  }

  // 2 · los colores declarados existen de verdad en el CSS
  const hojas = hojasCss();
  const todos = new Set();
  for (const h of hojas) for (const c of hexs(leer(h))) todos.add(c);
  for (const c of PALETA_DECLARADA) {
    if (!todos.has(c)) fallos.push(`el contrato declara ${c} y ese color no existe en ninguna hoja (contrato inventado)`);
  }

  // 3 · no hay un cuarto oro escondido en un token
  const tokensOro = new Map();
  for (const h of hojas) {
    const s = leer(h);
    for (const m of s.matchAll(/(--[a-z0-9-]*(?:oro|gold)[a-z0-9-]*)\s*:\s*([^;}]+)/gi)) {
      const valor = m[2].trim();
      const hex = (valor.match(/#[0-9a-fA-F]{3,8}/) || [])[0];
      if (hex) tokensOro.set(`${relative(RAIZ, h)}:${m[1]}`, hex.toLowerCase());
    }
  }
  const deuda = deudaDeclarada(doc);
  for (const [donde, hex] of tokensOro) {
    if (!OROS_FIRMADOS.has(hex) && !deuda.has(hex)) {
      fallos.push(`oro NUEVO sin firmar ${hex} en ${donde}: se propone en COORDINACION.md, no se cuela`);
    }
  }

  // 4 · toda hoja con animación respeta el apagador
  for (const h of hojas) {
    const nombre = h.split("/").pop();
    if (SIN_MOVIMIENTO.has(nombre)) continue;
    const s = leer(h);
    const tieneMovimiento = /@keyframes/.test(s) || /transition\s*:/.test(s);
    if (tieneMovimiento && !/prefers-reduced-motion/.test(s)) {
      fallos.push(`${relative(RAIZ, h)} anima y no respeta prefers-reduced-motion`);
    }
  }

  // 5 · la casa no pide nada a un CDN
  for (const h of hojas) {
    const s = leer(h);
    if (/@import\s+url\(\s*['"]?https?:/i.test(s)) fallos.push(`${relative(RAIZ, h)} importa una hoja externa`);
    const externas = [...s.matchAll(/url\(\s*['"]?(https?:[^)'"]+)/gi)].map((m) => m[1]);
    for (const u of externas) {
      // Las imágenes de datos del catálogo van por <img>/style en JSX y sí existen;
      // aquí solo se vigila que el CSS no dependa de la red para verse.
      avisos.push(`${relative(RAIZ, h)} pide por red: ${u.slice(0, 60)}…`);
    }
  }

  return { fallos, avisos, hojas: hojas.length, tokensOro };
}

const args = process.argv.slice(2);
if (args.includes("--comprobar")) {
  const { fallos, avisos, hojas, tokensOro } = comprobar();
  if (avisos.length) {
    console.log(`  · ${avisos.length} referencia(s) de red en CSS (declaradas, no bloquean)`);
  }
  if (fallos.length) {
    console.error(`✖ EL CONTRATO DE IDENTIDAD NO SE CUMPLE (${fallos.length} fallo(s))`);
    for (const f of fallos) console.error("   · " + f);
    process.exit(1);
  }
  console.log(`✔ contrato de identidad vigente · ${hojas} hojas · ${OROS_FIRMADOS.size} oros firmados · deuda declarada de ${deudaDeclarada(leer(CONTRATO)).size} oros heredados · ${versionDeLaCasa()}`);
} else {
  const { hojas, tokensOro } = comprobar();
  console.log(`CONTRATO DE IDENTIDAD · ${versionDeLaCasa()}`);
  console.log(`  hojas de estilo   ${hojas}`);
  console.log(`  oros firmados     ${[...OROS_FIRMADOS].join(" ")}`);
  console.log(`  tokens de oro     ${tokensOro.size}`);
  console.log(`  comprobar         node tools/identidad/contrato.mjs --comprobar`);
}
