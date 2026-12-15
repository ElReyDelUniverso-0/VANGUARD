#!/usr/bin/env node
// ═══════════════════════════════════════════════════════════════════
// v476.14 · EL CENSO DEL ÁRBOL — recreado tras la pérdida (ARCHIVO.md §4)
//
// Recorre src/app y produce src/lib/arquitectura/censo.json: cada página y
// cada manejador de ruta, con sus CITAS (quién lo enlaza).
//
// HEURÍSTICA DE CITAS (su cota está declarada en docs/ARCHIVO.md §2):
//   · ruta estática  → se cuenta el fichero que contiene la ruta literal
//     con frontera de segmento («/abandonados» no cuenta «/abandonados/x»).
//   · ruta dinámica  → cada [segmento] se sustituye por "${" (inicio de
//     interpolación): «/ciencia/idea/[id]» → «/ciencia/idea/${». Así se
//     cuentan los href={`/ciencia/idea/${id}`} pero NO las URLs montadas por
//     funciones troceadas (rutaIdea = `${BASE}/idea/${id}`) ni las de
//     segmentos variables («…/${sala}-chat») — es la cota conocida.
//   · una página NO se cita a sí misma.
// El veredicto honesto de lo que la heurística no ve vive en ARCHIVO.md.
// ═══════════════════════════════════════════════════════════════════
import { readFileSync, writeFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";

export const RAIZ = join(fileURLToPath(import.meta.url), "..", "..");
const APP = join(RAIZ, "src", "app");
const SRC = join(RAIZ, "src");

const posix = (p) => p.split(sep).join("/");

/** Todas las páginas y manejadores de ruta del árbol, como rutas públicas.
 *  Misma semántica que pruebas-arquitectura.mjs: sin limpiar grupos. */
export function rutasDelArbol() {
  const paginas = [];
  const rutas = [];
  const andar = (dir) => {
    for (const nombre of readdirSync(dir)) {
      const p = join(dir, nombre);
      if (statSync(p).isDirectory()) andar(p);
      else {
        const rel = "/" + posix(relative(APP, dir));
        const limpia = rel === "/" ? "/" : rel;
        if (nombre === "page.tsx" || nombre === "page.ts") paginas.push(limpia);
        else if (nombre === "route.ts" || nombre === "route.tsx") rutas.push(limpia);
      }
    }
  };
  if (existsSync(APP)) andar(APP);
  return { paginas: [...new Set(paginas)].sort(), rutas: [...new Set(rutas)].sort() };
}

/** Todos los ficheros de código con su texto, rutas relativas a src/. */
export function fuentes() {
  const salida = [];
  const andar = (dir) => {
    for (const nombre of readdirSync(dir)) {
      const p = join(dir, nombre);
      const st = statSync(p);
      if (st.isDirectory()) {
        if (nombre === "node_modules" || nombre.startsWith(".")) continue;
        andar(p);
      } else if (/\.(ts|tsx|mjs)$/.test(nombre)) {
        salida.push({ rel: posix(relative(SRC, p)), texto: readFileSync(p, "utf8") });
      }
    }
  };
  andar(SRC);
  return salida;
}

const escapar = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** RegExp que detecta la ruta citada en una CADENA ENTRE COMILLAS
 *  (href="/x", fetch('/x'), ruta: "/x", plantillas `…/x/${…}`).
 *  Ver heurística en la cabecera del fichero. */
export function patronDeRuta(ruta) {
  const comillas = "[\"'\\u0060]"; // " ' `
  if (ruta === "/") return new RegExp(comillas + "/(?![^\"'\\u0060])" + comillas);
  const dinamica = ruta.indexOf("[");
  if (dinamica >= 0) {
    const prefijo = ruta.slice(0, dinamica); // termina en «/»
    return new RegExp(comillas + escapar(prefijo) + "\\$\\{");
  }
  return new RegExp(comillas + escapar(ruta) + "([?#][^\"'\\u0060]*)?" + comillas);
}

/** Citas de cada ruta: {ruta, tipo, referencias, desde:[…]} */
export function construirCenso(fecha = new Date().toISOString().slice(0, 10)) {
  const arbol = rutasDelArbol();
  const fts = fuentes();
  const rutas = [];
  for (const [tipo, lista] of [["pagina", arbol.paginas], ["api", arbol.rutas]]) {
    for (const ruta of lista) {
      const patron = patronDeRuta(ruta);
      const desde = [];
      for (const f of fts) {
        // una página no se cita a sí misma (su propio fichero)
        const carpeta = ruta === "/" ? "" : ruta;
        const yo = ["page.tsx", "page.ts", "route.tsx", "route.ts"].map((n) => `app${carpeta}/${n}`);
        if (yo.includes(f.rel)) continue;
        if (patron.test(f.texto)) desde.push(f.rel);
      }
      rutas.push({ ruta, tipo, referencias: desde.length, desde: desde.sort() });
    }
  }
  const paginas = rutas.filter((r) => r.tipo === "pagina");
  const api = rutas.filter((r) => r.tipo === "api");
  const media = paginas.length ? paginas.reduce((t, r) => t + r.referencias, 0) / paginas.length : 0;
  return {
    version: "v412.0",
    fecha,
    paginas: paginas.length,
    rutasApi: api.length,
    total: rutas.length,
    bienConectadas: rutas.filter((r) => r.referencias >= 2).length,
    huerfanas: paginas.filter((r) => r.referencias === 0).map((r) => r.ruta),
    paginasConReferencias: paginas.filter((r) => r.referencias >= 1).length,
    mediaReferencias: Math.round(media * 100) / 100,
    rutas,
  };
}

if (process.argv[1] && process.argv[1].endsWith("censar.mjs")) {
  const censo = construirCenso();
  writeFileSync(join(RAIZ, "src/lib/arquitectura/censo.json"), JSON.stringify(censo, null, 2) + "\n");
  console.log(`CENSO ✓ ${censo.paginas} páginas · ${censo.rutasApi} rutas de API · media ${censo.mediaReferencias} citas · huérfanas ${censo.huerfanas.length}`);
}
