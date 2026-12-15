#!/usr/bin/env node
// ═══════════════════════════════════════════════════════════════════════
// tools/casa/barrido.mjs · EL BARRIDO — ¿responde la casa, o responde a ratos?
//
// POR QUÉ EXISTE: el plan del Worker es Free (10 ms de CPU por petición). Al
// medir la casa a mano salió lo peor de todo: la MISMA ruta devolvía 200 en una
// pasada y 503 · error 1102 en la siguiente. Un fallo intermitente no se ve en
// una captura: se ve repitiendo. Esto repite.
//
// QUÉ HACE: lee `src/lib/arquitectura/censo.json` (la lista real de rutas de la
// casa, sin inventar ninguna), pide cada ruta N veces con concurrencia baja y
// cuenta. Al final dice, por ruta:
//   · si siempre responde (estable)
//   · si responde a ratos (inestable) ← esto es lo que ninguna prueba veía
//   · si nunca responde (caída)
//
// CÓMO SE USA:
//   node tools/casa/barrido.mjs                       # 2 vueltas, de una en una
//   node tools/casa/barrido.mjs --vueltas 5           # más repeticiones
//   node tools/casa/barrido.mjs --paralelo 12         # MEDIR EL TECHO, no la ruta
//   node tools/casa/barrido.mjs --solo api            # solo /api
//   node tools/casa/barrido.mjs --solo paginas --vueltas 3
//   node tools/casa/barrido.mjs --json /tmp/barrido.json
//   node tools/casa/barrido.mjs --calentar            # una petición antes, para el isolate frío
//   node tools/casa/barrido.mjs --reintento 8000      # espera antes de re-probar un fallo
//
// v476.18 · LA MEDIDA HONESTA: el 2026-12-15 el barrido de CI publicó «1 caída:
// /comparador 503» y «1 inestable: /api/conocimiento/explicar 404». Las dos eran
// mentira. /comparador respondió 200 en 6 de 6 al medirlo a mano: el barrido corre
// JUSTO después de publicar y le cobró a la ruta el arranque del isolate. Y
// /api/conocimiento/explicar devuelve 404 a propósito, con cuerpo de la casa
// («No existe un expediente revisado para ese identificador»): es una PUERTA,
// igual que un 405, no una caída. Un instrumento que miente es peor que ninguno,
// porque el trabajo se va en curar rutas sanas. Por eso ahora: un fallo se
// re-prueba ANTES de llamarse caída, un 404 de la API es puerta, un 404 de una
// página es enlace roto, y un 503 con cuerpo de Cloudflare se declara plataforma.
//   node tools/casa/barrido.mjs --url http://localhost:3000   # en local
//
// SALE 1 si alguna ruta nunca responde. Las inestables NO hacen fallar: son
// un dato que se publica, no un cinturón que se aprieta (si algún día la casa
// pasa a plan de pago, el umbral se sube y entonces sí).
// ═══════════════════════════════════════════════════════════════════════
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const args = process.argv.slice(2);
const opt = (nombre, defecto) => {
  const i = args.indexOf(`--${nombre}`);
  return i >= 0 && args[i + 1] ? args[i + 1] : defecto;
};
const URL_BASE = (opt("url", "https://vanguard.vanguard-casa.workers.dev")).replace(/\/$/, "");
const VUELTAS = Math.max(1, Number(opt("vueltas", "2")));
const SOLO = opt("solo", "todo");
const SALIDA = opt("json", "");
// MEDIDO EL 2026-12-15: con el plan Free, dos peticiones simultáneas ya comparten
// los 10 ms de CPU del isolate. Con 12 en paralelo, hasta `/api/health` (una
// consulta trivial) devuelve 503 · error 1102. Por eso el barrido va DE UNA EN
// UNA por defecto: mide la salud de la casa, no el aguante de la plataforma.
// `--paralelo N` existe para lo segundo, y se interpreta sabiendo esto.
const PARALELO = Math.max(1, Number(opt("paralelo", "1")));
// Un fallo aislado no es una caída: se re-prueba. El barrido de CI mide la casa
// recién publicada, y el primer golpe de una ruta paga el isolate frío.
const REINTENTO = Math.max(0, Number(opt("reintento", "4000")));
const CALENTAR = args.includes("--calentar");
const ESPERA = Math.max(0, Number(opt("espera", "0")));
const RAIZ = process.cwd();

const censo = JSON.parse(readFileSync(join(RAIZ, "src", "lib", "arquitectura", "censo.json"), "utf8"));
const esApi = (r) => r.startsWith("/api");
const rutas = [...new Set(censo.rutas.map((r) => r.ruta))]
  .filter((r) => r && r.startsWith("/") && !r.includes("[") && !r.includes("<") && !r.includes(":"))
  .filter((r) => (SOLO === "api" ? esApi(r) : SOLO === "paginas" ? !esApi(r) : true))
  .sort();

// El 503 que devuelve CLOUDFLARE (1102 · CPU agotada, 1015 · límite) no es la
// casa diciendo que no: es la plataforma cortando. Se distingue por el cuerpo,
// porque el código es el mismo 503 que puede poner un `catch` de la casa.
function esDeLaPlataforma(codigo, cuerpo) {
  if (codigo !== 503) return false;
  return /error\s*1102|error\s*1015|Error\s*code\s*1102|cloudflare/i.test(cuerpo) || /^<(!DOCTYPE|html)/i.test(cuerpo.trim());
}

/** Una petición, sin lanzar: devuelve {codigo, ms, cuerpo, plataforma}. */
async function pedir(ruta) {
  const t0 = Date.now();
  try {
    const r = await fetch(URL_BASE + ruta, { redirect: "follow", headers: { "user-agent": "vanguard-barrido/1" } });
    const cuerpo = (await r.text()).slice(0, 200);
    return { codigo: r.status, ms: Date.now() - t0, cuerpo, plataforma: esDeLaPlataforma(r.status, cuerpo) };
  } catch (e) {
    return { codigo: 0, ms: Date.now() - t0, cuerpo: String(e?.message ?? e) };
  }
}

async function enParalelo(tareas, tope) {
  const salida = new Array(tareas.length);
  let i = 0;
  const obreros = Array.from({ length: Math.min(tope, tareas.length) }, async () => {
    while (i < tareas.length) {
      const mio = i++;
      salida[mio] = await tareas[mio]();
    }
  });
  await Promise.all(obreros);
  return salida;
}

const cuenta = new Map();
const dormir = (ms) => new Promise((r) => setTimeout(r, ms));

if (ESPERA) {
  console.log(`  esperando ${ESPERA} ms a que la casa se asiente`);
  await dormir(ESPERA);
}
if (CALENTAR) {
  // El isolate frío paga compilación y arranque. Golpearlo primero, sin contarlo,
  // es lo que evita cobrarle ese arranque a la primera ruta de la lista.
  const r = await pedir("/api/health");
  console.log(`  calentando · /api/health ${r.codigo} · ${r.ms} ms (no cuenta)`);
  await dormir(1500);
}

for (let v = 1; v <= VUELTAS; v++) {
  const res = await enParalelo(rutas.map((ruta) => () => pedir(ruta)), PARALELO);
  res.forEach((r, k) => {
    const ruta = rutas[k];
    const e = cuenta.get(ruta) ?? { ruta, codigos: [], muestras: [], plataforma: 0 };
    e.codigos.push(String(r.codigo));
    if (r.plataforma) e.plataforma++;
    if (r.codigo >= 500 && e.muestras.length < 2) e.muestras.push(r.cuerpo.slice(0, 60).replace(/\s+/g, " "));
    cuenta.set(ruta, e);
  });
  console.log(`  vuelta ${v}/${VUELTAS} · ${rutas.length} rutas`);
}

// Un 400 o un 405 no es un fallo: es una puerta que pide datos o método. Se
// separa a propósito para no convertir en «caída» lo que solo es una ruta
// POST o una que necesita parámetros (declararlo es la regla de la casa).
const PIDEN_ENTRADA = new Set(["400", "401", "403", "405", "422"]);

// v476.18: un 404 de la API también es una puerta —la casa diciendo «no existe
// ese expediente» con su propio cuerpo—, pero un 404 de una PÁGINA es un enlace
// roto y se declara aparte. La misma cifra significa dos cosas según dónde caiga.
const esPuerta = (ruta, codigo) => PIDEN_ENTRADA.has(codigo) || (codigo === "404" && esApi(ruta));

// Un fallo aislado no se llama caída sin re-probarlo. Se re-prueba de a uno y
// con aire entre peticiones: así lo que se mide es la ruta, no el despliegue.
const fallidas = [...cuenta.values()].filter((e) => e.codigos.some((c) => !(Number(c) >= 200 && Number(c) < 400) && !esPuerta(e.ruta, c)));
if (fallidas.length && REINTENTO >= 0) {
  console.log(`\n  ${fallidas.length} ruta(s) fallaron: se re-prueban de a una, con ${REINTENTO} ms de aire`);
  for (const e of fallidas) {
    await dormir(REINTENTO);
    const r = await pedir(e.ruta);
    e.reintento = { codigo: String(r.codigo), ms: r.ms, plataforma: r.plataforma };
    if (r.codigo >= 500 && e.muestras.length < 2) e.muestras.push(r.cuerpo.slice(0, 60).replace(/\s+/g, " "));
    console.log(`   ${e.ruta.padEnd(42)} ${e.codigos.join("·")} → ${r.codigo}`);
  }
}

const filas = [...cuenta.values()].map((e) => {
  const ok = e.codigos.filter((c) => Number(c) >= 200 && Number(c) < 400).length;
  const entrada = e.codigos.filter((c) => esPuerta(e.ruta, c)).length;
  const cero = e.codigos.filter((c) => c === "0").length;
  const cincos = e.codigos.filter((c) => c.startsWith("5")).length;
  const rotos = e.codigos.filter((c) => c === "404" && !esApi(e.ruta)).length;
  const reOk = e.reintento && Number(e.reintento.codigo) >= 200 && Number(e.reintento.codigo) < 400;
  const rePuerta = e.reintento && esPuerta(e.ruta, e.reintento.codigo);

  const estado =
    // respondió siempre, o solo pidió entrada: la casa está en pie
    ok + entrada === e.codigos.length ? (entrada === e.codigos.length && rotos === 0 ? "pide-entrada" : "estable")
    // falló en la vuelta pero se repuso al re-probarla de a una: fue el despliegue
    : reOk || rePuerta ? "se-repuso"
    // nunca respondió, ni en la vuelta ni al re-probarla
    : ok + entrada + rotos === 0 ? "caída"
    // 404 de página: el enlace existe en el censo pero la casa no tiene la hoja
    : rotos > 0 && ok + entrada === 0 ? "enlace-roto"
    : "inestable";
  return { ...e, ok, entrada, cincos, cero, rotos, estado };
});

const cuenta_por_estado = filas.reduce((a, f) => ((a[f.estado] = (a[f.estado] ?? 0) + 1), a), {});
const dePlataforma = filas.reduce((n, f) => n + f.plataforma + (f.reintento?.plataforma ? 1 : 0), 0);
console.log(`\n  ${filas.length} rutas · ${VUELTAS} vuelta(s) · ${PARALELO} en paralelo · ${URL_BASE}`);
if (PARALELO > 1) console.log("  aviso: con paralelo > 1 se mide el techo de la plataforma, no la salud de cada ruta");
for (const [estado, n] of Object.entries(cuenta_por_estado)) console.log(`   ${estado.padEnd(12)} ${n}`);
if (dePlataforma) console.log(`   ${"(de esas)".padEnd(12)} ${dePlataforma} respuesta(s) las puso Cloudflare (503 · 1102/1015), no la casa`);

const orden = { "caída": 0, "enlace-roto": 1, inestable: 2, "se-repuso": 3, estable: 4, "pide-entrada": 5 };
filas.sort((a, b) => (orden[a.estado] - orden[b.estado]) || (a.ok / VUELTAS - b.ok / VUELTAS));

const malas = filas.filter((f) => ["caída", "enlace-roto", "inestable", "se-repuso"].includes(f.estado));
if (malas.length) {
  console.log("\n  RUTAS QUE NO SIEMPRE RESPONDEN");
  for (const f of malas) {
    const re = f.reintento ? `  (re-prueba: ${f.reintento.codigo})` : "";
    console.log(`   ${f.estado.toUpperCase().padEnd(12)} ${f.ruta.padEnd(42)} ${f.codigos.join("·")}${re}  ${f.muestras[0] ?? ""}`);
  }
} else {
  console.log("\n  todas las rutas respondieron en todas las vueltas");
}

if (SALIDA) {
  writeFileSync(SALIDA, JSON.stringify({ url: URL_BASE, vueltas: VUELTAS, total: filas.length, estados: cuenta_por_estado, dePlataforma, filas }, null, 1));
  console.log(`\n  informe → ${SALIDA}`);
}

// Solo las caídas duras hacen fallar —y solo después de haberlas re-probado.
// La inestabilidad y el despliegue se declaran, no se esconden ni se dramatizan.
process.exit(cuenta_por_estado["caída"] ? 1 : 0);
