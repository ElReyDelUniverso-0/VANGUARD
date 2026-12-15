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
const RAIZ = process.cwd();

const censo = JSON.parse(readFileSync(join(RAIZ, "src", "lib", "arquitectura", "censo.json"), "utf8"));
const esApi = (r) => r.startsWith("/api");
const rutas = [...new Set(censo.rutas.map((r) => r.ruta))]
  .filter((r) => r && r.startsWith("/") && !r.includes("[") && !r.includes("<") && !r.includes(":"))
  .filter((r) => (SOLO === "api" ? esApi(r) : SOLO === "paginas" ? !esApi(r) : true))
  .sort();

/** Una petición, sin lanzar: devuelve {codigo, ms, cuerpo}. */
async function pedir(ruta) {
  const t0 = Date.now();
  try {
    const r = await fetch(URL_BASE + ruta, { redirect: "follow", headers: { "user-agent": "vanguard-barrido/1" } });
    const cuerpo = (await r.text()).slice(0, 200);
    return { codigo: r.status, ms: Date.now() - t0, cuerpo };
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
for (let v = 1; v <= VUELTAS; v++) {
  const res = await enParalelo(rutas.map((ruta) => () => pedir(ruta)), PARALELO);
  res.forEach((r, k) => {
    const ruta = rutas[k];
    const e = cuenta.get(ruta) ?? { ruta, codigos: [], muestras: [] };
    e.codigos.push(String(r.codigo));
    if (r.codigo >= 500 && e.muestras.length < 2) e.muestras.push(r.cuerpo.slice(0, 60).replace(/\s+/g, " "));
    cuenta.set(ruta, e);
  });
  console.log(`  vuelta ${v}/${VUELTAS} · ${rutas.length} rutas`);
}

// Un 400 o un 405 no es un fallo: es una puerta que pide datos o método. Se
// separa a propósito para no convertir en «caída» lo que solo es una ruta
// POST o una que necesita parámetros (declararlo es la regla de la casa).
const PIDEN_ENTRADA = new Set(["400", "401", "403", "405", "422"]);
const filas = [...cuenta.values()].map((e) => {
  const ok = e.codigos.filter((c) => Number(c) >= 200 && Number(c) < 400).length;
  const entrada = e.codigos.filter((c) => PIDEN_ENTRADA.has(c)).length;
  const cero = e.codigos.filter((c) => c === "0").length;
  const cincos = e.codigos.filter((c) => c.startsWith("5")).length;
  const estado =
    ok + entrada === e.codigos.length ? (entrada === e.codigos.length ? "pide-entrada" : "estable")
    : ok + entrada === 0 && cincos + cero > 0 ? "caída"
    : "inestable";
  return { ...e, ok, entrada, cincos, cero, estado };
});

const cuenta_por_estado = filas.reduce((a, f) => ((a[f.estado] = (a[f.estado] ?? 0) + 1), a), {});
console.log(`\n  ${filas.length} rutas · ${VUELTAS} vuelta(s) · ${PARALELO} en paralelo · ${URL_BASE}`);
if (PARALELO > 1) console.log("  aviso: con paralelo > 1 se mide el techo de la plataforma, no la salud de cada ruta");
for (const [estado, n] of Object.entries(cuenta_por_estado)) console.log(`   ${estado.padEnd(10)} ${n}`);

const orden = { "caída": 0, inestable: 1, estable: 2, "pide-entrada": 3 };
filas.sort((a, b) => (orden[a.estado] - orden[b.estado]) || (a.ok / VUELTAS - b.ok / VUELTAS));

const malas = filas.filter((f) => f.estado === "caída" || f.estado === "inestable");
if (malas.length) {
  console.log("\n  RUTAS QUE NO SIEMPRE RESPONDEN");
  for (const f of malas) {
    console.log(`   ${f.estado.toUpperCase().padEnd(9)} ${f.ruta.padEnd(42)} ${f.codigos.join("·")}  ${f.muestras[0] ?? ""}`);
  }
} else {
  console.log("\n  todas las rutas respondieron en todas las vueltas");
}

if (SALIDA) {
  writeFileSync(SALIDA, JSON.stringify({ url: URL_BASE, vueltas: VUELTAS, total: filas.length, estados: cuenta_por_estado, filas }, null, 1));
  console.log(`\n  informe → ${SALIDA}`);
}

// Solo las caídas duras hacen fallar. La inestabilidad se declara, no se esconde.
process.exit(cuenta_por_estado["caída"] ? 1 : 0);
