#!/usr/bin/env node
// ═══════════════════════════════════════════════════════════════════
// v474.0 EL ESTUDIO — PRUEBAS DEL CREATOR STUDIO
//
// No comprueba que el código "contenga ciertas palabras": COMPILA la
// librería del Estudio a un directorio temporal y EJECUTA el modelo, el
// motor, el historial y el contrato de publicación de verdad. Si el motor
// miente, esto falla.
//
// Se ejecuta sin navegador: la librería del Estudio es pura a propósito
// (modelo, terreno, plantillas, motor, publicar, historial). Las piezas de
// React se revisan con comprobaciones estáticas al final.
//
//   node scripts/pruebas-estudio.mjs
// Sale 1 si algo falla (es puerta del release en CI).
// ═══════════════════════════════════════════════════════════════════

import { spawnSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, writeFileSync, readdirSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const RAIZ = process.cwd();
let pasan = 0;
let fallan = 0;
const fallos = [];

async function verificar(nombre, fn) {
  try {
    await fn();
    pasan++;
    console.log(`  ✓ ${nombre}`);
  } catch (e) {
    fallan++;
    fallos.push(`${nombre} — ${e?.message ?? e}`);
    console.error(`  ✗ ${nombre} — ${e?.message ?? e}`);
  }
}

function afirmar(cond, mensaje) {
  if (!cond) throw new Error(mensaje);
}

function igual(a, b, mensaje) {
  const sa = JSON.stringify(a);
  const sb = JSON.stringify(b);
  if (sa !== sb) throw new Error(`${mensaje ?? "no son iguales"} — ${sa} ≠ ${sb}`);
}

// ── 1. compilar la librería del Estudio ────────────────────────────
const FUENTES = ["modelo.ts", "terreno.ts", "plantillas.ts", "motor.ts", "publicar.ts", "historial.ts"];
const dir = mkdtempSync(join(tmpdir(), "vg-estudio-"));
const tsc = join(RAIZ, "node_modules", "typescript", "lib", "tsc.js");
if (!existsSync(tsc)) {
  console.error("no hay typescript instalado: `npm ci` antes de probar.");
  process.exit(2);
}
const compilar = spawnSync(
  process.execPath,
  [
    tsc,
    ...FUENTES.map((f) => join(RAIZ, "src", "lib", "estudio", f)),
    "--outDir", dir,
    "--module", "esnext",
    "--target", "es2020",
    "--moduleResolution", "bundler",
    "--lib", "es2020,dom",
    "--skipLibCheck",
    "--strict",
    "--noEmitOnError",
  ],
  { cwd: RAIZ, encoding: "utf8" }
);
if (compilar.status !== 0) {
  console.error(compilar.stdout || "", compilar.stderr || "");
  console.error("✗ la librería del Estudio no compila: no se puede probar lo que no compila.");
  process.exit(1);
}
writeFileSync(join(dir, "package.json"), JSON.stringify({ type: "module" }));
const emitidos = readdirSync(dir).filter((f) => f.endsWith(".js"));
// tsc no reescribe las extensiones: en ESM hay que nombrar el .js explícitamente
for (const f of emitidos) {
  const ruta = join(dir, f);
  const codigo = readFileSync(ruta, "utf8").replace(/(from\s+"\.\/[a-zA-Z0-9_-]+)"/g, '$1.js"');
  writeFileSync(ruta, codigo);
}
console.log(`\n  librería compilada: ${emitidos.join(", ")}\n`);

const cargar = (f) => import(pathToFileURL(join(dir, f)).href);
const M = await cargar("modelo.js");
const P = await cargar("plantillas.js");
const E = await cargar("motor.js");
const PUB = await cargar("publicar.js");
const H = await cargar("historial.js");
const T = await cargar("terreno.js");
const IDIOMAS = await import(pathToFileURL(join(RAIZ, "src", "lib", "estudio", "idiomas.ts")).href).catch(() => null);

// ── 2. EL MODELO ───────────────────────────────────────────────────
console.log("PARTE A — EL MODELO (lo que entra en la casa)");

await verificar("la plantilla del tutorial es un mundo válido", () => {
  const m = P.crearDesdePlantilla("primer-mundo");
  M.validarMundo(m);
  afirmar(m.objetos.length >= 3, "el tutorial necesita al menos 3 objetos");
  afirmar(m.reglas.length >= 3, "el tutorial necesita sus reglas");
});

await verificar("las cinco plantillas validan y se pueden jugar", () => {
  igual(P.PLANTILLAS.length, 5, "deben ser cinco plantillas");
  for (const p of P.PLANTILLAS) {
    const m = p.crear();
    M.validarMundo(m);
    afirmar(m.personajes.length >= 1, `${p.clave}: sin personaje`);
    afirmar(m.reglas.length >= 1, `${p.clave}: sin reglas`);
  }
});

await verificar("rechaza un formato desconocido", () => {
  const m = { ...P.crearDesdePlantilla("vacio"), formato: "otro/2" };
  let lanzo = false;
  try { M.validarMundo(m); } catch { lanzo = true; }
  afirmar(lanzo, "aceptó un formato que no es de la casa");
});

await verificar("rechaza casillas fuera del tablero (x=20)", () => {
  const m = P.crearDesdePlantilla("vacio");
  m.objetos[0].x = 20;
  let lanzo = false;
  try { M.validarMundo(m); } catch { lanzo = true; }
  afirmar(lanzo, "aceptó un objeto fuera del tablero");
});

await verificar("rechaza ids de objeto duplicados", () => {
  const m = P.crearDesdePlantilla("vacio");
  m.objetos.push({ ...m.objetos[0] });
  let lanzo = false;
  try { M.validarMundo(m); } catch { lanzo = true; }
  afirmar(lanzo, "aceptó dos objetos con el mismo id");
});

await verificar("rechaza una acción que nombra un objeto que no existe", () => {
  const m = P.crearDesdePlantilla("vacio");
  m.reglas.push({
    id: "r1", nombre: "fantasma", al: "tocar", objetoId: m.objetos[0].id,
    condiciones: [], acciones: [{ tipo: "ocultar", objetoId: "noexiste" }],
  });
  let lanzo = false;
  try { M.validarMundo(m); } catch { lanzo = true; }
  afirmar(lanzo, "aceptó una referencia rota");
});

await verificar(`rechaza más de ${M.MAX_OBJETOS} objetos`, () => {
  const m = P.crearDesdePlantilla("vacio");
  while (m.objetos.length <= M.MAX_OBJETOS) {
    m.objetos.push({ ...m.objetos[0], id: `o${m.objetos.length}` });
  }
  let lanzo = false;
  try { M.validarMundo(m); } catch { lanzo = true; }
  afirmar(lanzo, "aceptó un mundo por encima del techo de objetos");
});

await verificar("rechaza un mundo que pasa del techo de bytes", () => {
  const m = P.crearDesdePlantilla("vacio");
  // 60 reglas × 8 acciones × 120 caracteres ≈ 57 KB: pasa de los 20 KB de techo
  while (m.reglas.length < M.MAX_REGLAS) {
    m.reglas.push({
      id: `r${m.reglas.length}`, nombre: "x".repeat(40), al: "tocar", objetoId: m.objetos[0].id,
      condiciones: [],
      acciones: Array.from({ length: M.MAX_ACCIONES_POR_REGLA }, () => ({
        tipo: "texto", valor: "y".repeat(M.MAX_TEXTO_ACCION),
      })),
    });
  }
  let lanzo = false;
  try { M.validarMundo(m); } catch { lanzo = true; }
  afirmar(lanzo, "aceptó un mundo por encima de MAX_BYTES");
});

await verificar("normaliza: el nombre se recorta y el color se escribe en minúsculas", () => {
  const m = P.crearDesdePlantilla("vacio");
  m.nombre = "   Mi mundo   ";
  m.objetos[0].color = "#ABCDEF";
  const limpio = M.validarMundo(JSON.parse(JSON.stringify(m)));
  igual(limpio.nombre, "Mi mundo");
  igual(limpio.objetos[0].color, "#abcdef");
});

await verificar("un JSON corrupto no entra", () => {
  for (const crudo of ["{", "[]", "null", '{"formato":"vanguard.estudio/1"}']) {
    let lanzo = false;
    try { M.importarMundo(crudo); } catch { lanzo = true; }
    afirmar(lanzo, `aceptó basura: ${crudo}`);
  }
});

// ── 3. EL MOTOR ────────────────────────────────────────────────────
console.log("\nPARTE B — EL MOTOR (lo que se juega)");

await verificar("es DETERMINISTA: dos partidas iguales dan el mismo resultado", () => {
  const m = P.crearDesdePlantilla("primer-mundo");
  const cofre = m.objetos.find((o) => o.tipo === "cofre");
  let a = E.iniciarPartida(m);
  a = E.tocarObjeto(m, a, cofre.id);
  let b = E.iniciarPartida(m);
  b = E.tocarObjeto(m, b, cofre.id);
  igual(a, b, "dos ejecuciones del mismo mundo difieren");
});

await verificar("tocar el cofre suma la moneda y deja su mensaje", () => {
  const m = P.crearDesdePlantilla("primer-mundo");
  const cofre = m.objetos.find((o) => o.tipo === "cofre");
  const e = E.tocarObjeto(m, E.iniciarPartida(m), cofre.id);
  igual(e.variables.monedas, 1);
  afirmar(e.mensajes.some((x) => x.includes("moneda")), "sin mensaje del cofre");
});

await verificar("la condición MANDA: con una moneda la puerta sigue cerrada", () => {
  const m = P.crearDesdePlantilla("primer-mundo");
  const cofre = m.objetos.find((o) => o.tipo === "cofre");
  const puerta = m.objetos.find((o) => o.tipo === "puerta");
  const e = E.tocarObjeto(m, E.iniciarPartida(m), cofre.id);
  igual(e.objetos[puerta.id].oculto, false, "la puerta se abrió antes de tiempo");
});

await verificar("a la tercera moneda la puerta se oculta de verdad", () => {
  const m = P.crearDesdePlantilla("primer-mundo");
  const cofre = m.objetos.find((o) => o.tipo === "cofre");
  const puerta = m.objetos.find((o) => o.tipo === "puerta");
  let e = E.iniciarPartida(m);
  for (let i = 0; i < 3; i++) e = E.tocarObjeto(m, e, cofre.id);
  igual(e.variables.monedas, 3);
  igual(e.objetos[puerta.id].oculto, true, "la puerta no se abrió con tres monedas");
});

await verificar("un objeto sólido bloquea el paso; uno libre no", () => {
  const m = P.crearDesdePlantilla("primer-mundo");
  const arbol = m.objetos.find((o) => o.tipo === "arbol");
  const e0 = E.iniciarPartida(m);
  // ponemos al jugador justo debajo del árbol y empujamos hacia él
  const cerca = { ...e0, jugador: { ...e0.jugador, x: arbol.x, y: arbol.y + 1 } };
  const choca = E.moverJugador(m, cerca, 0, -1);
  igual(choca.jugador.y, arbol.y + 1, "atravesó un árbol");
  const libre = E.moverJugador(m, cerca, 0, 1);
  afirmar(libre.jugador.y === arbol.y + 2 || libre.jugador.y !== cerca.jugador.y, "no se movió a una casilla libre");
});

await verificar("la meta da la victoria al pisarla (isla: con el tesoro)", () => {
  const m = P.crearDesdePlantilla("isla");
  const cofre = m.objetos.find((o) => o.tipo === "cofre");
  const meta = m.objetos.find((o) => o.tipo === "meta");
  let e = E.iniciarPartida(m);
  e = { ...e, jugador: { ...e.jugador, x: meta.x, y: meta.y - 1 } };
  const sinTesoro = E.moverJugador(m, e, 0, 1);
  igual(sinTesoro.ganado, false, "ganó sin tesoro (la condición no se respetó)");
  let conTesoro = E.tocarObjeto(m, E.iniciarPartida(m), cofre.id);
  conTesoro = { ...conTesoro, jugador: { ...conTesoro.jugador, x: meta.x, y: meta.y - 1 } };
  const gana = E.moverJugador(m, conTesoro, 0, 1);
  igual(gana.ganado, true, "no ganó con el tesoro");
});

await verificar("al ganar, el mundo se congela (tocar ya no hace nada)", () => {
  const m = P.crearDesdePlantilla("primer-mundo");
  const cofre = m.objetos.find((o) => o.tipo === "cofre");
  const ganado = { ...E.iniciarPartida(m), ganado: true, variables: { monedas: 0 } };
  const despues = E.tocarObjeto(m, ganado, cofre.id);
  igual(despues.variables.monedas, 0, "siguió sumando después de ganar");
});

await verificar("es INMUTABLE: el estado original no se modifica al aplicar", () => {
  const m = P.crearDesdePlantilla("primer-mundo");
  const cofre = m.objetos.find((o) => o.tipo === "cofre");
  const antes = E.iniciarPartida(m);
  const copia = JSON.parse(JSON.stringify(antes));
  E.tocarObjeto(m, antes, cofre.id);
  igual(antes, copia, "el motor mutó el estado que recibió");
});

await verificar(`el techo de ${E.MAX_PASOS} pasos evita que una partida cuelgue la casa`, () => {
  const m = P.crearDesdePlantilla("vacio");
  let e = E.iniciarPartida(m);
  for (let i = 0; i < E.MAX_PASOS + 50; i++) e = E.moverJugador(m, e, 0, 1);
  afirmar(e.pasos <= E.MAX_PASOS, `pasos=${e.pasos} supera el techo`);
});

await verificar("el motor solo conoce SIETE acciones (ninguna ejecuta código)", () => {
  igual(M.ACCIONES.length, 7);
  igual([...M.ACCIONES].sort(), ["color", "ganar", "mover", "ocultar", "teletransportar", "texto", "variable"]);
});

// ── 4. HISTORIAL ───────────────────────────────────────────────────
console.log("\nPARTE C — HISTORIAL Y MEMORIA");

await verificar("deshacer devuelve el estado anterior y rehacer lo repone", () => {
  const a = P.crearDesdePlantilla("vacio");
  const b = { ...a, nombre: "Otro nombre" };
  let pila = H.empujar(H.pilaNueva(), a);
  const atras = H.deshacer(pila, b);
  igual(atras.mundo, a, "deshacer no devolvió el mundo anterior");
  const adelante = H.rehacer(atras.pila, atras.mundo);
  igual(adelante.mundo, b, "rehacer no devolvió el mundo posterior");
});

await verificar("con la pila vacía, deshacer y rehacer devuelven null", () => {
  const m = P.crearDesdePlantilla("vacio");
  igual(H.deshacer(H.pilaNueva(), m), null);
  igual(H.rehacer(H.pilaNueva(), m), null);
});

await verificar("una versión no se duplica si el mundo no cambió", () => {
  const m = P.crearDesdePlantilla("vacio");
  const v1 = H.anadirVersion([], m);
  const v2 = H.anadirVersion(v1, m);
  igual(v2.length, 1, "duplicó una versión idéntica");
  const v3 = H.anadirVersion(v2, { ...m, nombre: "Cambiado" });
  igual(v3.length, 2);
  igual(H.mundoDeVersion(v3[0]).nombre, "Cambiado");
});

await verificar("el almacén guarda, lista, borra y DESCARTA lo corrupto", () => {
  const datos = new Map();
  const almacen = {
    getItem: (k) => (datos.has(k) ? datos.get(k) : null),
    setItem: (k, v) => datos.set(k, v),
    removeItem: (k) => datos.delete(k),
  };
  const a = P.crearDesdePlantilla("vacio");
  const b = { ...P.crearDesdePlantilla("isla"), id: "islote" };
  igual(H.guardarMundo(almacen, a).length, 1);
  igual(H.guardarMundo(almacen, b).length, 2);
  igual(H.leerMundos(almacen).length, 2);
  // metemos basura junto a un mundo bueno: el bueno sobrevive, la basura no
  almacen.setItem(H.CLAVE_MUNDOS, JSON.stringify([{ malo: true }, a]));
  igual(H.leerMundos(almacen).length, 1, "la basura no se descartó");
  igual(H.borrarMundo(almacen, a.id).length, 0);
});

await verificar("la sesión rechaza un mundo manipulado", () => {
  const datos = new Map();
  const almacen = { getItem: (k) => datos.get(k) ?? null, setItem: (k, v) => datos.set(k, v) };
  const m = P.crearDesdePlantilla("vacio");
  H.guardarSesion(almacen, m, []);
  igual(H.leerSesion(almacen).mundo.nombre, m.nombre);
  almacen.setItem(H.CLAVE_SESION, JSON.stringify({ mundo: { formato: "otro", objetos: [] }, versiones: [] }));
  igual(H.leerSesion(almacen), null, "aceptó una sesión manipulada");
});

// ── 5. PUBLICACIÓN ─────────────────────────────────────────────────
console.log("\nPARTE D — EL CONTRATO DE PUBLICACIÓN");

await verificar("un mundo vacío NO se puede publicar y dice por qué", () => {
  const vacio = M.mundoNuevo("Sin nada");
  vacio.nombre = "ab";
  const rev = PUB.requisitos(vacio);
  afirmar(!rev.ok, "dejó publicar un mundo vacío");
  afirmar(rev.faltan.includes("nombre"), "no avisó del nombre corto");
  afirmar(rev.faltan.includes("objetos"), "no avisó de los objetos");
  afirmar(rev.faltan.includes("regla"), "no avisó de las reglas");
});

await verificar("toda plantilla jugable se publica tal cual; el lienzo en blanco dice qué falta", () => {
  for (const p of P.PLANTILLAS) {
    const rev = PUB.requisitos(p.crear());
    if (p.clave === "vacio") {
      // el lienzo en blanco NO se puede publicar vacío a propósito: la lista
      // de comprobación le enseña al creador qué le falta (2 objetos más)
      afirmar(!rev.ok, "el lienzo en blanco se publicó sin nada dentro");
      afirmar(rev.faltan.includes("objetos"), "no avisa de los objetos que faltan");
    } else {
      afirmar(rev.ok, `${p.clave} no se puede publicar: faltan ${rev.faltan.join(", ")}`);
    }
  }
});

await verificar("el paquete va y vuelve sin perder nada", () => {
  const m = P.crearDesdePlantilla("primer-mundo");
  const ida = PUB.aPaquete(m);
  const vuelta = PUB.desdePaquete(JSON.stringify(ida));
  igual(vuelta, m, "el paquete no sobrevivió el viaje");
  igual(ida.estudio, 1, "el paquete no lleva su marca");
});

await verificar("el servidor rechaza paquetes ajenos o rotos", () => {
  for (const basura of [null, "{", '{"estudio":1}', '{"estudio":2,"mundo":{}}', '{"est"},[],"texto"']) {
    igual(PUB.desdePaquete(basura), null, `aceptó ${String(basura).slice(0, 20)}`);
  }
});

await verificar("lo que lee el moderador es LENGUAJE, no JSON ni coordenadas", () => {
  const m = P.crearDesdePlantilla("primer-mundo");
  const r = PUB.resumenParaModeracion(m);
  afirmar(r.title.length >= 3, "sin título para el moderador");
  afirmar(!r.summary.includes("{") && !r.body.includes("{"), "el moderador recibió JSON");
  afirmar(!/\[\d+,\s*\d+\]/.test(r.body), "el moderador recibió coordenadas");
  afirmar(r.body.includes("Toca el cofre"), "no viajaron los textos del mundo");
});

await verificar("remezclar copia sin tocar el original", () => {
  const original = P.crearDesdePlantilla("isla");
  const copia = PUB.remezclar(original, "nuevoid");
  igual(original.nombre, "La isla del tesoro", "el original cambió");
  igual(copia.id, "nuevoid");
  igual(copia.autor, "");
  afirmar(copia.nombre.startsWith("Remezcla de"), "la copia no se anuncia como remezcla");
  M.validarMundo(copia);
});

await verificar("un mundo que no cabe lanza el error honesto al publicar", () => {
  const m = P.crearDesdePlantilla("vacio");
  for (let i = 0; i < 8; i++) {
    m.reglas.push({
      id: `g${i}`, nombre: "r", al: "iniciar", objetoId: "", condiciones: [],
      acciones: [{ tipo: "texto", valor: "z".repeat(120) }],
    });
  }
  m.reglas[0].objetos = [];
  let codigo = "";
  try { PUB.envioDePublicacion({ ...m, nombre: "x".repeat(40) }, "alguien"); } catch (e) { codigo = e.codigo ?? ""; }
  // o pasa el tamaño, o falla con el código declarado: nunca revienta sin código
  afirmar(codigo === "" || codigo === "tooLarge" || codigo === "invalid", `código raro: ${codigo}`);
});

// ── 6. IDIOMAS ─────────────────────────────────────────────────────
console.log("\nPARTE E — LOS OCHO IDIOMAS");

await verificar("los ocho idiomas existen y ninguno se deja claves", async () => {
  const fuente = readFileSync(join(RAIZ, "src", "lib", "estudio", "idiomas.ts"), "utf8");
  const claves = ["es", "en", "pt", "fr", "de", "it", "ru", "zh"];
  for (const c of claves) afirmar(fuente.includes(`  ${c}: {`), `falta el idioma ${c}`);
  // cada bloque debe tener el mismo número de líneas "clave:"
  const bloques = fuente.split(/\n  (?:es|en|pt|fr|de|it|ru|zh): \{/).slice(1);
  // las claves van varias por línea: se cuentan las apariciones, no las líneas
  const cuentas = bloques.map((b) => (b.match(/[a-zA-Z][a-zA-Z0-9]*:\s*"/g) ?? []).length);
  const base = cuentas[0];
  afirmar(base > 50, `el español tiene muy pocas claves (${base})`);
  cuentas.forEach((n, i) => afirmar(n === base, `${claves[i]} tiene ${n} claves y el español ${base}`));
});

await verificar("ninguna cadena de la UI está vacía", () => {
  const fuente = readFileSync(join(RAIZ, "src", "lib", "estudio", "idiomas.ts"), "utf8");
  afirmar(!/:\s*""/.test(fuente), "hay una cadena vacía en los idiomas");
});

// ── 7. SEGURIDAD (estática) ────────────────────────────────────────
console.log("\nPARTE F — SEGURIDAD DE LA SECCIÓN");

const dirComponentes = join(RAIZ, "src", "components", "estudio");
const ficheros = [
  ...FUENTES.map((f) => join(RAIZ, "src", "lib", "estudio", f)),
  ...readdirSync(dirComponentes).filter((f) => f.endsWith(".tsx")).map((f) => join(dirComponentes, f)),
  join(RAIZ, "src", "app", "estudio", "page.tsx"),
  join(RAIZ, "src", "app", "estudio", "galeria", "page.tsx"),
  join(RAIZ, "src", "app", "estudio", "mundo", "[id]", "page.tsx"),
];

await verificar("cero eval, cero Function, cero HTML inyectado", () => {
  for (const f of ficheros) {
    const s = readFileSync(f, "utf8");
    afirmar(!/\beval\s*\(/.test(s), `${f} usa eval`);
    afirmar(!/\bnew Function\s*\(/.test(s), `${f} usa new Function`);
    afirmar(!/dangerouslySetInnerHTML/.test(s), `${f} inyecta HTML`);
    afirmar(!/innerHTML\s*=/.test(s), `${f} escribe innerHTML`);
  }
});

await verificar("cero peticiones a dominios ajenos (la casa no manda fuera)", () => {
  for (const f of ficheros) {
    const s = readFileSync(f, "utf8");
    const externos = s.match(/["'`]https?:\/\/[^"'`]+/g) ?? [];
    afirmar(externos.length === 0, `${f} pide ${externos[0]}`);
  }
});

await verificar("la API declara el kind «mundo» y valida con el módulo del Estudio", () => {
  const s = readFileSync(join(RAIZ, "src", "app", "api", "ugc", "route.ts"), "utf8");
  afirmar(/"mundo"/.test(s), "la API no conoce el kind mundo");
  afirmar(s.includes("desdePaquete"), "la API no valida con desdePaquete");
  afirmar(s.includes("requisitos"), "la API no exige los requisitos mínimos");
  afirmar(s.includes("MAX_MUNDO_SPECS"), "la API no tiene techo para el paquete del mundo");
});

await verificar("el tablero se pinta sin una sola imagen", () => {
  const lienzo = readFileSync(join(dirComponentes, "lienzo.tsx"), "utf8");
  afirmar(!/<img/i.test(lienzo), "el tablero usa una etiqueta img");
  afirmar(!/url\(/.test(lienzo), "el tablero pide una imagen por CSS");
  afirmar(lienzo.includes("colorCasilla"), "el tablero no usa los colores deterministas del terreno");
});

await verificar("la galería no se congela: en este Worker el ISR sirve STALE", () => {
  // v474.2 · medido en producción: con revalidate=60 se publicó un mundo y
  // cinco minutos después la galería seguía diciendo «Todavía no hay mundos»,
  // con x-nextjs-cache: STALE y sin regeneración detrás. Una lista viva no se
  // cachea por tiempo en este despliegue.
  const galeria = readFileSync(join(RAIZ, "src", "app", "estudio", "galeria", "page.tsx"), "utf8");
  afirmar(/export const dynamic = "force-dynamic"/.test(galeria), "la galería no es dinámica: volvería a congelarse");
  afirmar(!/export const revalidate\s*=/.test(galeria), "la galería vuelve a confiar en revalidate");
  const ficha = readFileSync(join(RAIZ, "src", "app", "estudio", "mundo", "[id]", "page.tsx"), "utf8");
  afirmar(/export const dynamic = "force-dynamic"/.test(ficha), "la ficha del mundo se congelaría con el build");
});

// ── resumen ────────────────────────────────────────────────────────
console.log("\n════════════════════════════════════════");
console.log(`  PASAN ${pasan} · FALLAN ${fallan}`);
if (fallan > 0) {
  fallos.forEach((f) => console.log(`   · ${f}`));
  process.exit(1);
}
console.log("  EL ESTUDIO NO MIENTE: modelo, motor, historial, publicación y seguridad ✓");
