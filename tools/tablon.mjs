#!/usr/bin/env node
// ══════════════════════════════════════════════════════════════════════
// v476.2 · EL TABLÓN — el canal entre agentes de VANGUARD
//
// Un canal que se muere no es un canal: es un documento. El 11 de diciembre
// de 2026, tres agentes distintos tocaron la misma casa el mismo día
// (navegación, móvil/CSS y portada) y ninguno sabía qué estaba haciendo el
// otro: de ahí salieron dos reversiones, un `git push` rechazado y una lupa
// montada y desmontada en dos horas.
//
// COORDINACION.md existe desde v219 y llevaba once versiones sin abrirse.
// Este programa es su puerta: escribe mensajes con firma (quién, cuándo,
// en qué versión y sobre qué commit) y, sobre todo, COMPRUEBA que el canal
// siga vivo — que su versión no mienta y que nadie haya dejado ahí un token.
//
//   node tools/tablon.mjs --leer                  lo último del buzón
//   node tools/tablon.mjs --para "Agente móvil" "texto…"
//   node tools/tablon.mjs --comprobar             la puerta (corre en el CI)
//
// Cero red, cero dependencias: lee y escribe un markdown del repo.
// ══════════════════════════════════════════════════════════════════════
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), "..");
const CANAL = join(RAIZ, "COORDINACION.md");
const VERSIONES = join(RAIZ, "src", "lib", "version.ts");
const AGENTS = join(RAIZ, "AGENTS.md");

const INI_BUZON = "## BUZÓN";
// El buzón termina donde empieza la siguiente sección de nivel 2.
const finDeBuzon = (texto, desde) => { const i = texto.indexOf("\n## ", desde + 1); return i < 0 ? texto.length : i + 1; };

const leer = (p) => (existsSync(p) ? readFileSync(p, "utf8") : "");
// El reloj de la máquina no siempre es el del Dueño: TABLON_FECHA lo fija.
const hoy = () => process.env.TABLON_FECHA || new Date().toISOString().slice(0, 10);

/** La versión que la casa dice ser de verdad (fuente única: version.ts). */
function versionDeLaCasa() {
  const m = leer(VERSIONES).match(/^export const APP_VERSION = "(v[\d.]+)";/m);
  return m ? m[1] : null;
}

function shaCorto() {
  try {
    const { execFileSync } = require("node:child_process");
    return execFileSync("git", ["rev-parse", "--short", "HEAD"], { cwd: RAIZ, encoding: "utf8" }).trim();
  } catch {
    return "local";
  }
}

// ── escribir ───────────────────────────────────────────────────────────────
function anotar(para, texto, autor = "Arena (navegación universal)") {
  const s = leer(CANAL);
  if (!s) {
    console.error("✖ no existe COORDINACION.md");
    process.exit(1);
  }
  const ini = s.indexOf(INI_BUZON);
  if (ini < 0) { console.error("✖ el canal no tiene sección de BUZÓN"); process.exit(1); }
  const fin = finDeBuzon(s, ini);
  const mensaje = [
    "",
    `### PARA: ${para}`,
    `**DE:** ${autor} · **FECHA:** ${hoy()} · **VERSIÓN:** ${versionDeLaCasa() ?? "?"} · **COMMIT:** ${shaCorto()}`,
    "",
    texto.trim(),
    "",
  ].join("\n");
  const nuevo = s.slice(0, fin).replace(/\s*$/, "") + "\n" + mensaje + "\n" + s.slice(fin);
  writeFileSync(CANAL, nuevo, "utf8");
  console.log(`✔ mensaje anotado para «${para}» (${versionDeLaCasa() ?? "?"} · ${shaCorto()})`);
}

// ── leer ───────────────────────────────────────────────────────────────────
function leerBuzon(cuantos = 3) {
  const s = leer(CANAL);
  const ini = s.indexOf(INI_BUZON);
  if (ini < 0) { console.error("✖ el canal no tiene BUZÓN"); process.exit(1); }
  const fin = finDeBuzon(s, ini);
  const cuerpo = s.slice(ini, fin);
  const bloques = cuerpo.split(/^### PARA: /m).slice(1);
  if (!bloques.length) {
    console.log("(el buzón está vacío)");
    return;
  }
  console.log(`BUZÓN · ${bloques.length} mensaje(s) · mostrando los ${Math.min(cuantos, bloques.length)} últimos\n`);
  for (const b of bloques.slice(-cuantos)) {
    console.log("PARA: " + b.trim() + "\n" + "─".repeat(70));
  }
}

// ── la puerta ──────────────────────────────────────────────────────────────
function comprobar() {
  const fallos = [];
  const s = leer(CANAL);
  if (!s) {
    console.error("✖ no existe COORDINACION.md");
    process.exit(1);
  }

  // 1. El canal dice qué versión es la casa. Si miente, se pudre como cualquier doc.
  const vCasa = versionDeLaCasa();
  const mVer = s.match(/Versión declarada del canal:\s*\*\*(v[\d.]+)\*\*/);
  if (!vCasa) fallos.push("no pude leer APP_VERSION de src/lib/version.ts");
  else if (!mVer) fallos.push("el canal no declara su versión («Versión declarada del canal: **vX**»)");
  else if (mVer[1] !== vCasa) fallos.push(`el canal está en ${mVer[1]} y la casa en ${vCasa} — actualízalo antes de publicar`);

  // 2. Las secciones que lo hacen útil.
  for (const sec of [INI_BUZON, "## Quién es quién", "## Contratos estables — no romper", "## Reparto de trabajo (evitar pisarnos)", "## Registro de integraciones cruzadas"]) {
    if (!s.includes(sec)) fallos.push(`falta la sección «${sec}»`);
  }

  // 3. Nadie entra si no sabe que existe: AGENTS.md y worklog lo señalan.
  if (!leer(AGENTS).includes("COORDINACION.md")) fallos.push("AGENTS.md no señala el canal — un agente nuevo no lo encontraría");
  if (!leer(join(RAIZ, "worklog.md")).includes("COORDINACION.md")) fallos.push("worklog.md no señala el canal");

  // 4. Cada mensaje del buzón lleva firma completa (quién, cuándo, versión, commit).
  const ini = s.indexOf(INI_BUZON);
  const bloques = s.slice(ini, finDeBuzon(s, ini)).split(/^### PARA: /m).slice(1);
  if (!bloques.length) fallos.push("el buzón está vacío: un canal sin mensajes no se lee");
  for (const [i, b] of bloques.entries()) {
    if (!/\*\*DE:\*\*/.test(b)) fallos.push(`mensaje ${i + 1}: sin autor`);
    if (!/\*\*FECHA:\*\*\s*\d{4}-\d{2}-\d{2}/.test(b)) fallos.push(`mensaje ${i + 1}: sin fecha ISO`);
    if (!/\*\*VERSIÓN:\*\*\s*v[\d.]+/.test(b)) fallos.push(`mensaje ${i + 1}: sin versión`);
    if (!/\*\*COMMIT:\*\*\s*[0-9a-f]{7,40}|local/.test(b)) fallos.push(`mensaje ${i + 1}: sin commit`);
    if (/^### PARA:\s*$/m.test("### PARA: " + b)) fallos.push(`mensaje ${i + 1}: sin destinatario`);
  }

  // 5. Un solo tablero. Si otro archivo se presenta como tablero, debe apuntar aquí.
  const otro = join(RAIZ, "agent-ctx", "TABLERO-DE-COORDINACION.md");
  if (existsSync(otro) && !leer(otro).includes("COORDINACION.md")) {
    fallos.push("agent-ctx/TABLERO-DE-COORDINACION.md no apunta a COORDINACION.md: dos tableros, dos verdades");
  }
  // 5b. La bandeja común que fijó el propietario sigue citada.
  if (!/#152|issues\/152/.test(s)) fallos.push("el canal no cita la bandeja común #152 del propietario");

  // 6. Un canal es un sitio público del repo: nunca un token.
  if (/(ghp_|gho_|cfut_|sk-[A-Za-z0-9]{16,}|BEGIN [A-Z ]*PRIVATE KEY)/.test(s)) {
    fallos.push("hay algo con pinta de credencial escrita en el canal — quítalo y rótalo");
  }

  // 6. Un destinatario real, no un fantasma: los agentes que trabajan esta casa.
  const conocidos = ["navegación", "portada", "móvil", "ssr", "redacción", "estudio", "arquitectura", "todos", "cualquiera"];
  for (const b of bloques) {
    const para = b.split("\n")[0].toLowerCase();
    if (!conocidos.some((c) => para.includes(c))) fallos.push(`destinatario desconocido: «${b.split("\n")[0]}»`);
  }

  if (fallos.length) {
    console.error(`✖ EL CANAL NO ESTÁ VIVO (${fallos.length} fallo(s))`);
    for (const f of fallos) console.error("   · " + f);
    process.exit(1);
  }
  console.log(`✔ canal vivo · ${vCasa} · ${bloques.length} mensaje(s) firmados · sin credenciales`);
}

// ── CLI ────────────────────────────────────────────────────────────────────
const args = process.argv.slice(2);
if (args.includes("--comprobar")) {
  comprobar();
} else if (args.includes("--leer")) {
  const n = Number(args[args.indexOf("--leer") + 1]) || 3;
  leerBuzon(n);
} else if (args.includes("--para")) {
  const i = args.indexOf("--para");
  const para = args[i + 1];
  const texto = args.slice(i + 2).join(" ");
  if (!para || !texto) {
    console.error('uso: node tools/tablon.mjs --para "Agente X" "texto del mensaje"');
    process.exit(1);
  }
  anotar(para, texto);
} else {
  console.log(`EL TABLÓN — canal entre agentes de VANGUARD
  node tools/tablon.mjs --leer [n]        últimos mensajes
  node tools/tablon.mjs --para "X" "txt"  anotar uno nuevo
  node tools/tablon.mjs --comprobar       la puerta (corre en el CI)`);
}
