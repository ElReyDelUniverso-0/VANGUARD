#!/usr/bin/env node
// ══════════════════════════════════════════════════════════════════════
// v475.0 · VANGUARD UNIVERSAL NAVIGATION — EL ÍNDICE, GENERADO
//
// La casa no inventa rutas ni módulos: este script LEE lo que ya existe y
// escribe el índice único que usan la paleta (⌘K), el menú universal, el
// navegador y /navegador. Tres fuentes, ninguna inventada:
//
//   ① `src/lib/arquitectura/censo.json` — las rutas REALES del árbol
//      (lo genera tools/arquitectura/censar.mjs y lo vigila el CI).
//   ② el `metadata.title` / `metadata.description` que cada página declara
//      de sí misma (leídos del propio page.tsx — 160 de 173 lo declaran).
//   ③ `src/lib/nucleo/registro.ts` — los 124 módulos del Núcleo con su
//      nombre, lema, categoría, estado y sus ALIAS de búsqueda.
//
// Lo que no se puede saber, no se escribe: una página sin título declarado
// se indexa con su ruta legible y se marca `tituloDeclarado: false`, y el
// informe final lo dice en voz alta.
//
// Uso:  node tools/navegacion/indice.mjs [--comprobar]
//       --comprobar  no escribe; falla si el índice del repo está viejo
//                    (es la puerta del CI).
// ══════════════════════════════════════════════════════════════════════
import { readdirSync, readFileSync, writeFileSync, existsSync, mkdirSync, statSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const APP = join(RAIZ, "src", "app");
const CENSO = join(RAIZ, "src", "lib", "arquitectura", "censo.json");
const REGISTRO = join(RAIZ, "src", "lib", "nucleo", "registro.ts");
const SALIDA = join(RAIZ, "src", "lib", "navegacion", "indice.json");
const COMPROBAR = process.argv.includes("--comprobar");

// ── ① las rutas reales del censo ───────────────────────────────────
const censo = JSON.parse(readFileSync(CENSO, "utf8"));
const rutasCenso = censo.rutas.filter((r) => r.tipo === "pagina");

// ── ② títulos que cada página declara de sí misma ──────────────────
function* paginas(dir) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) yield* paginas(p);
    else if (e.name === "page.tsx") yield p;
  }
}
const ficheroARuta = (f) =>
  "/" +
  f
    .replace(APP, "")
    .replace(/\/page\.tsx$/, "")
    .replace(/^\//, "");

const declarado = new Map(); // ruta → { t, d }
for (const f of paginas(APP)) {
  const src = readFileSync(f, "utf8");
  const ruta = ficheroARuta(f);
  const t =
    src.match(/title:\s*"([^"]{2,160})"/)?.[1] ??
    src.match(/title:\s*`([^`]{2,160})`/)?.[1] ??
    null;
  const d =
    src.match(/description:\s*"([^"]{2,300})"/)?.[1] ??
    src.match(/description:\s*`([^`]{2,300})`/)?.[1] ??
    null;
  if (t) declarado.set(ruta, { t: limpiarTitulo(t), d: d ? limpiar(d) : null });
}

// «Abandoned World: atlas de… | VANGUARD» → «Abandoned World: atlas de…»
function limpiarTitulo(t) {
  return limpiar(t.split("|")[0].trim());
}
function limpiar(t) {
  return t.replace(/\s+/g, " ").replace(/&amp;/g, "&").trim();
}

/** Ruta legible cuando la página no declara título: /academia/cursos → «Academia · Cursos». */
function legible(ruta) {
  const partes = ruta.split("/").filter(Boolean);
  if (!partes.length) return "Portada";
  return partes
    .map((p) =>
      /^\[.+\]$/.test(p)
        ? "(ficha)"
        : p.replace(/-/g, " ").replace(/^(.)/, (m) => m.toUpperCase()),
    )
    .join(" · ");
}

// ── ③ los módulos del Núcleo (parser tolerante, con control de daños) ──
const registroSrc = readFileSync(REGISTRO, "utf8");
const trozos = [];
const reId = /id:\s*"(mod:[a-z0-9-]+)"/g;
let m;
const posiciones = [];
while ((m = reId.exec(registroSrc))) posiciones.push({ id: m[1], desde: m.index });
posiciones.forEach((p, i) => {
  trozos.push({
    id: p.id,
    texto: registroSrc.slice(p.desde, i + 1 < posiciones.length ? posiciones[i + 1].desde : registroSrc.length),
  });
});
const campo = (texto, nombre) =>
  texto.match(new RegExp(`${nombre}:\\s*"((?:[^"\\\\]|\\\\.)*)"`))?.[1]?.replace(/\\"/g, '"') ?? null;

const modulos = [];
const sinParsear = [];
for (const t of trozos) {
  const nombre = campo(t.texto, "nombre");
  const ruta = campo(t.texto, "ruta");
  const categoria = campo(t.texto, "categoria");
  if (!nombre || !ruta || !categoria) {
    sinParsear.push(t.id);
    continue;
  }
  modulos.push({
    id: t.id,
    nombre,
    lema: campo(t.texto, "lema") ?? "",
    descripcion: campo(t.texto, "descripcion") ?? "",
    categoria, // REDACCION | MUNDO | SIMULACION | COMUNIDAD | SISTEMA
    ruta,
    estado: campo(t.texto, "estado") ?? "VIVO",
    permiso: campo(t.texto, "permiso") ?? "publico",
    alias: campo(t.texto, "alias") ?? "",
  });
}

// Una ruta de módulo que no exista en el censo es un módulo roto: se declara.
const rutasReales = new Set(rutasCenso.map((r) => r.ruta));
const modulosRotos = modulos.filter((mod) => !rutasReales.has(mod.ruta));

// ── el índice ──────────────────────────────────────────────────────
const porRuta = new Map();
for (const mod of modulos) {
  if (!porRuta.has(mod.ruta)) porRuta.set(mod.ruta, []);
  porRuta.get(mod.ruta).push(mod.nombre);
}

// Una ficha dinámica ([id]) declara el título de su caso de error
// («Lugar no encontrado») o el de su plantilla: eso NO es el nombre de la
// página y buscarlo envenenaría el índice. Las plantillas se indexan con su
// ruta legible, marcadas `g:"plantilla"`, y las de error se retiran.
const TITULO_DE_ERROR = /(no encontrad|no existe|error|404|sin resultado)/i;

const paginasIndice = rutasCenso
  .filter((r) => !(r.ruta.includes("[") && TITULO_DE_ERROR.test(declarado.get(r.ruta)?.t ?? "")))
  .map((r) => {
    const d = declarado.get(r.ruta);
    const esPlantilla = r.ruta.includes("[");
    const titulo = esPlantilla
      ? legible(r.ruta)
      : d?.t ?? porRuta.get(r.ruta)?.[0] ?? legible(r.ruta);
    return {
      r: r.ruta,
      t: titulo,
      d: esPlantilla ? (porRuta.get(r.ruta)?.length ? `Ficha de ${legible(r.ruta).toLowerCase()}` : null) : d?.d ?? null,
      g: esPlantilla ? "plantilla" : "pagina",
      k: r.referencias, // cuántas puertas de la casa llevan aquí (importancia REAL, no inventada)
      n: porRuta.get(r.ruta) ?? [], // módulos que viven en esta ruta
      x: !esPlantilla && Boolean(d?.t), // título declarado por la propia página
    };
  });

const modulosIndice = modulos.map((mod) => ({
  r: mod.ruta,
  t: mod.nombre,
  d: mod.lema || mod.descripcion.slice(0, 160),
  g: "modulo",
  c: mod.categoria,
  e: mod.estado,
  p: mod.permiso,
  a: mod.alias,
  id: mod.id,
}));

const indice = {
  version: 1,
  formato: "vanguard.navegacion/1",
  fuente: {
    censo: { fecha: censo.fecha, rutas: rutasCenso.length },
    modulos: modulos.length,
    titulosDeclarados: paginasIndice.filter((p) => p.x).length,
  },
  paginas: paginasIndice.sort((a, b) => a.r.localeCompare(b.r)),
  modulos: modulosIndice.sort((a, b) => a.t.localeCompare(b.t)),
};

const json = JSON.stringify(indice, null, 0) + "\n";

// ── informe ────────────────────────────────────────────────────────
console.log("── ÍNDICE UNIVERSAL DE NAVEGACIÓN ─────────────────────");
console.log(`  páginas reales del censo   ${paginasIndice.length}`);
console.log(`    con título declarado     ${paginasIndice.filter((p) => p.x).length}`);
console.log(`    sin título (ruta legible)${String(paginasIndice.length - paginasIndice.filter((p) => p.x).length).padStart(4)}`);
console.log(`  módulos del Núcleo         ${modulosIndice.length}`);
console.log(`    VIVO ${modulosIndice.filter((m) => m.e === "VIVO").length} · BETA ${modulosIndice.filter((m) => m.e === "BETA").length} · PLAN ${modulosIndice.filter((m) => m.e === "PLAN").length}`);
console.log(`  peso del índice            ${(Buffer.byteLength(json) / 1024).toFixed(1)} KB`);
if (sinParsear.length) {
  console.log(`  ⚠ módulos que el parser no pudo leer: ${sinParsear.join(", ")}`);
}
if (modulosRotos.length) {
  console.log(`  ⚠ módulos cuya ruta NO está en el censo (se declaran, no se esconden):`);
  modulosRotos.forEach((mod) => console.log(`      ${mod.id} → ${mod.ruta}`));
}

if (COMPROBAR) {
  const actual = existsSync(SALIDA) ? readFileSync(SALIDA, "utf8") : "";
  // v475.1 · LA IMPORTANCIA NO ES DIFERENCIA (la lección de v472.2, aplicada):
  // cada entrada lleva `k` = puertas del censo que llevan a esa ruta. Ese
  // número cambia cada vez que alguien enlaza algo en cualquier página, y NO
  // es estructura: es un contador. La puerta compara RUTAS, TÍTULOS, GRUPOS y
  // MÓDULOS; el contador se refresca al regenerar y su desfase no bloquea un
  // release (un contador viejo solo ordena un poco distinto, no miente sobre
  // lo que existe).
  const normal = (s) =>
    s
      .replace(/"generado":"[^"]*",?/g, "")
      .replace(/"fecha":"[^"]*",?/g, "")
      .replace(/"k":\d+,?/g, "")
      .replace(/"mediaReferencias":[\d.]+,?/g, "");
  if (normal(actual) === normal(json)) {
    console.log("  ✔ el índice del repo está al día");
    process.exit(0);
  }
  console.log("  ✗ EL ÍNDICE DEL REPO ESTÁ VIEJO — corre: node tools/navegacion/indice.mjs");
  process.exit(1);
}

if (!sinParsear.length) {
  mkdirSync(dirname(SALIDA), { recursive: true });
  writeFileSync(SALIDA, json);
  console.log(`  escrito → ${SALIDA.replace(RAIZ + "/", "")}`);
}
