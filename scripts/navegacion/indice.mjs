#!/usr/bin/env node
// ═══════════════════════════════════════════════════════════════════
// v476.14 · EL ÍNDICE DE NAVEGACIÓN — recreado tras la pérdida (ARCHIVO.md §4)
//
// Produce src/lib/navegacion/indice.json (formato vanguard.navegacion/1):
//   · paginas[] = TODAS las páginas del censo (r,t,d,g,k,n,x). El índice
//     original excluía 23 plantillas sin regla aparente; se incluyen todas
//     y la búsqueda solo gana. g = «plantilla» si la ruta tiene [segmento].
//   · modulos[] = src/lib/nucleo/registro.ts tal cual (r,t,d,g,c,e,p,a,id).
//   · x = «tiene título declarado en metadata» (contable con titulosDeclarados).
// ═══════════════════════════════════════════════════════════════════
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { construirCenso, fuentes, RAIZ } from "../censar.mjs";
import { leerRegistro } from "../arquitectura/grafo.mjs";

const limpiar = (s) => s.replace(/\s+/g, " ").trim();

const RE_ERROR = /no encontrad|no existe|^error/i;

function metadatos(texto) {
  const titulos = [];
  const reT = /\btitle:\s*(?:"([^"]+)"|'([^']+)'|`([^`]+)`)/g;
  let m;
  while ((m = reT.exec(texto))) titulos.push(limpiar(m[1] ?? m[2] ?? m[3]));
  const desc = /\bdescription:\s*(?:"([^"]+)"|'([^']+)'|`([^`]+)`)/.exec(texto);
  return {
    // el título feliz de la página: las ramas «no encontrado» no indexan
    t: titulos.find((t) => !RE_ERROR.test(t)) ?? null,
    d: desc ? limpiar(desc[1] ?? desc[2] ?? desc[3]) : null,
  };
}

function etiquetasH1(texto) {
  const out = [];
  const re = /<h1[^>]*>([\s\S]*?)<\/h1>/g;
  let m;
  while ((m = re.exec(texto))) {
    const t = limpiar(m[1].replace(/<[^>]+>/g, ""));
    if (t && !out.includes(t)) out.push(t);
  }
  return out;
}

export function construirIndice(censo) {
  const fts = fuentes();
  const porRel = new Map(fts.map((f) => [f.rel, f.texto]));
  const paginas = [];
  let titulosDeclarados = 0;
  for (const r of censo.rutas.filter((x) => x.tipo === "pagina")) {
    const carpeta = r.ruta === "/" ? "" : r.ruta;
    const rel = ["page.tsx", "page.ts"].map((n) => `app${carpeta}/${n}`).find((p) => porRel.has(p));
    const texto = rel ? porRel.get(rel) : "";
    const meta = metadatos(texto);
    const h1 = etiquetasH1(texto);
    const plantilla = r.ruta.includes("[");
    if (meta.t) titulosDeclarados++;
    paginas.push({
      r: r.ruta,
      t: meta.t ?? h1[0] ?? r.ruta,
      d: meta.d,
      g: plantilla ? "plantilla" : "pagina",
      k: r.referencias,
      n: h1.length ? h1 : [meta.t ?? r.ruta],
      x: Boolean(meta.t),
    });
  }
  const mods = leerRegistro();
  return {
    version: 1,
    formato: "vanguard.navegacion/1",
    fuente: { censo: { fecha: censo.fecha, rutas: censo.paginas }, modulos: mods.length, titulosDeclarados },
    paginas,
    modulos: mods.map((m) => ({
      r: m.ruta,
      t: m.nombre,
      d: m.lema,
      g: "modulo",
      c: m.categoria,
      e: m.estado,
      p: m.permiso,
      a: m.alias,
      id: m.id,
    })),
  };
}

if (process.argv[1] && process.argv[1].endsWith("indice.mjs")) {
  const censo = construirCenso();
  const indice = construirIndice(censo);
  writeFileSync(join(RAIZ, "src/lib/navegacion/indice.json"), JSON.stringify(indice) + "\n");
  console.log(`ÍNDICE ✓ ${indice.paginas.length} páginas · ${indice.modulos.length} módulos · títulos declarados ${indice.fuente.titulosDeclarados}`);
}
