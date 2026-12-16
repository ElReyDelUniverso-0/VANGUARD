#!/usr/bin/env node
// ═══════════════════════════════════════════════════════════════════════
// tools/casa/frescura.mjs · LA FRESCURA DECLARADA — que la hornada no se
// quede rancia en silencio.
//
// POR QUÉ EXISTE: los hornos (`tools/radio/hornear.mjs`, `tools/espia/hornear.mjs`)
// corren en CI con `continue-on-error: true`. Eso es a propósito: si los medios o
// la base no responden, la casa publica igual y la sala DECLARA la hora de su
// hornada. Pero ese mismo «publica igual» tiene un modo de fallo feo: si el horno
// empieza a fallar todos los días, la casa seguiría sirviendo una radio y una sala
// de espía viejas, con su hora a la vista, y nadie lo notaría hasta que alguien
// mirase la hora.
//
// QUÉ HACE: mide la edad de cada artefacto horneado y la declara. Si alguna pasa
// del tope, sale con 1 y el CI no publica. No exige hornadas recién hechas (los
// fines de semana y los días sin noticias existen): exige que no estén PODRIDAS.
//
//   node tools/casa/frescura.mjs                    # tope 7 días
//   node tools/casa/frescura.mjs --max-dias 3
//   node tools/casa/frescura.mjs --json /tmp/frescura.json
// ═══════════════════════════════════════════════════════════════════════
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const args = process.argv.slice(2);
const opt = (nombre, defecto) => {
  const i = args.indexOf(`--${nombre}`);
  return i >= 0 && args[i + 1] ? args[i + 1] : defecto;
};
const MAX_DIAS = Math.max(1, Number(opt("max-dias", "7")));
const SALIDA = opt("json", "");
const RAIZ = process.cwd();
const DIA = 24 * 60 * 60 * 1000;

// Cada hornada se declara a sí misma aquí: si mañana aparece otra, se añade su
// fila y queda medida igual que las demás. Sin nombres mágicos repartidos.
const ARTEFACTOS = [
  {
    nombre: "la radio (programa del día)",
    archivo: join(RAIZ, "src", "lib", "radio", "programa-horneado.json"),
    horno: "tools/radio/hornear.mjs",
    tope: MAX_DIAS,
  },
  {
    // v476.28 · la edición de /hoy: se hornea en CI (workflow, paso «edición de
    // hoy») y el Worker solo la lee. Quedaba fuera de la puerta de frescura: si
    // el horno dejaba de correr, /hoy servía la edición de la semana pasada sin
    // que nadie se enterara. Tope corto: es noticia del día.
    nombre: "la edición de hoy (/hoy)",
    archivo: join(RAIZ, "src", "lib", "hoy", "edicion-horneada.json"),
    horno: "el paso «edición de hoy» de .github/workflows/cloudflare.yml",
    tope: MAX_DIAS,
  },
  {
    // La historia solo cambia cuando alguien publica; 30 días es de sobra, y
    // equivocarse aquí significa servir una bitácora que no menciona el release
    // que el visitante está viendo.
    nombre: "la historia de la casa (bitácora)",
    archivo: join(RAIZ, "public", "bitacora.json"),
    horno: "tools/bitacora/hornear.mjs",
    tope: 30,
  },
  {
    nombre: "la sala de espía (radar OSINT)",
    archivo: join(RAIZ, "src", "lib", "espia", "horneada.json"),
    horno: "tools/espia/hornear.mjs",
    tope: MAX_DIAS,
  },
];

const ahora = Date.now();
const filas = [];
let fallos = 0;

for (const a of ARTEFACTOS) {
  let generado = 0;
  let error = "";
  try {
    const j = JSON.parse(readFileSync(a.archivo, "utf8"));
    generado = Number(j.generado ?? 0);
    if (!generado) error = "el artefacto no declara su hora (`generado`)";
  } catch (e) {
    error = `no se pudo leer: ${String(e?.message ?? e).slice(0, 80)}`;
  }
  const horas = generado ? (ahora - generado) / (60 * 60 * 1000) : Infinity;
  const dias = horas / 24;
  const estado = error ? "roto" : dias > a.tope ? "rancio" : "fresco";
  if (estado !== "fresco") fallos++;
  filas.push({
    nombre: a.nombre,
    archivo: a.archivo.replace(RAIZ + "/", ""),
    horno: a.horno,
    generado: generado ? new Date(generado).toISOString() : null,
    horas: Number.isFinite(horas) ? Number(horas.toFixed(1)) : null,
    topeDias: a.tope,
    estado,
    error,
  });
}

console.log(`\n  LA FRESCURA DE LO HORNEADO · tope ${MAX_DIAS} día(s) · ${new Date(ahora).toISOString()}`);
for (const f of filas) {
  const edad = f.horas === null ? "sin hora" : f.horas < 48 ? `${f.horas.toFixed(1)} h` : `${(f.horas / 24).toFixed(1)} días`;
  console.log(`   ${f.estado.toUpperCase().padEnd(7)} ${f.nombre.padEnd(32)} ${edad.padStart(9)}  ${f.generado ?? ""}${f.error ? "  ← " + f.error : ""}`);
}

if (fallos) {
  console.log(`\n  ${fallos} hornada(s) no sirven para publicar. Se arregla con:`);
  for (const f of filas.filter((x) => x.estado !== "fresco")) console.log(`   node ${f.horno}`);
  console.log("  (o se acepta publicar lo viejo declarándolo: eso lo decide una persona, no este script)");
} else {
  console.log("\n  todas las hornadas están frescas: la casa puede publicar lo que va a servir");
}

if (SALIDA) {
  writeFileSync(SALIDA, JSON.stringify({ topeDias: MAX_DIAS, cuando: new Date(ahora).toISOString(), filas }, null, 1));
  console.log(`\n  informe → ${SALIDA}`);
}

process.exit(fallos ? 1 : 0);
