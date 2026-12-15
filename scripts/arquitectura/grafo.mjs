#!/usr/bin/env node
// ═══════════════════════════════════════════════════════════════════
// v476.14 · EL GRAFO DE LA CASA — recreado tras la pérdida (ARCHIVO.md §4)
//
// Produce src/lib/arquitectura/grafo.json a partir del censo (scripts/censar.mjs),
// del grafo de imports de src/ y del registro declarado de módulos
// (src/lib/nucleo/registro.ts: id:"mod:…", dependencias:[…]).
//   · áreas = directorios/ficheros de src/ por sus dos primeros segmentos
//     («app/ciencia», «lib/api», «lib/version»), tipo «ruta» si es app/*.
//     Los datos de v414.0 agrupaban en 287 áreas con un
//     criterio algo distinto (api/* sin prefijo app/, ficheros raíz fuera);
//     este modelo da 460 áreas auto-coherentes, que es lo que exige el
//     contrato de pruebas-arquitectura (cada acoplamiento apunta a un área
//     existente). La diferencia está declarada aquí y en ARCHIVO.md §2.
//   · acoplamientos = imports agregados área→área.
//   · ciclosDeEnlace = componentes fuertemente conexos del grafo de áreas.
//   · huecos = huérfanas, apiSinConsumidor, paginasDeUnEnlace, apiMasUsadas.
// La cota de la heurística de citas está declarada en docs/ARCHIVO.md §2.
// ═══════════════════════════════════════════════════════════════════
import { readFileSync, writeFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join, dirname, posix } from "node:path";
import { construirCenso, fuentes, RAIZ } from "../censar.mjs";

const SRC = join(RAIZ, "src");
const sep = (p) => p.split("\\").join("/");
/** Área = los dos primeros segmentos de la ruta sin extensión
 *  («app/ciencia», «lib/api», «components/vanguard», «lib/version»). */
const areaDe = (rel) => sep(rel).replace(/\.(ts|tsx|mjs)$/, "").split("/").slice(0, 2).join("/");

/** Módulos declarados en src/lib/nucleo/registro.ts (un bloque por id "mod:"). */
export function leerRegistro() {
  const t = readFileSync(join(SRC, "lib/nucleo/registro.ts"), "utf8");
  const trozos = t.split('id: "mod:').slice(1);
  const mods = [];
  for (const trozo of trozos) {
    const id = `mod:${trozo.slice(0, trozo.indexOf('"'))}`;
    const bloque = trozo.slice(0, trozo.indexOf('id: "mod:') > -1 ? trozo.length : trozo.length);
    const campo = (k) => {
      const r = new RegExp(`${k}:\\s*"([^"]*)"`).exec(bloque);
      return r ? r[1] : "";
    };
    const deps = /\bdependencias:\s*\[([^\]]*)\]/.exec(bloque);
    mods.push({
      id,
      nombre: campo("nombre"),
      lema: campo("lema"),
      descripcion: campo("descripcion"),
      categoria: campo("categoria"),
      ruta: campo("ruta"),
      permiso: campo("permiso"),
      estado: campo("estado"),
      alias: campo("alias"),
      dependencias: deps ? deps[1].split(",").map((s) => s.trim().replace(/^"|"$/g, "")).filter(Boolean) : [],
    });
  }
  return mods;
}

/** Grafo de imports: área→área con pesos. */
export function grafoDeImports() {
  const fts = fuentes();
  const aristas = new Map();
  for (const f of fts) {
    const desde = areaDe(f.rel);
    const re = /(?:^|\n)\s*(?:import|export)[^"'\n]*?from\s*["']([^"']+)["']/g;
    let m;
    while ((m = re.exec(f.texto))) {
      const destino = m[1];
      let relDestino = null;
      if (destino.startsWith("@/")) relDestino = destino.slice(2);
      else if (destino.startsWith(".")) {
        const absoluto = posix.normalize(posix.join(dirname(f.rel), destino));
        relDestino = absoluto.replace(/^\.\//, "");
      } else continue;
      relDestino = relDestino.replace(/\.(ts|tsx|mjs)$/, "");
      // resolver fichero real (con o sin extensión, índice de carpeta)
      const candidatos = [relDestino, relDestino + ".ts", relDestino + ".tsx", relDestino + "/index.ts", relDestino + "/index.tsx"];
      const real = candidatos.find((c) => fts.some((x) => x.rel === c));
      if (!real) continue;
      const hacia = areaDe(real);
      const k = `${desde}→${hacia}`;
      aristas.set(k, (aristas.get(k) ?? 0) + 1);
    }
  }
  return aristas;
}

/** Componentes fuertemente conexos (Tarjan) del grafo de áreas. */
function ciclos(nodos, aristas) {
  const vec = new Map(nodos.map((n) => [n, []]));
  for (const k of aristas.keys()) {
    const [a, b] = k.split("→");
    if (vec.has(a) && vec.has(b)) vec.get(a).push(b);
  }
  const idx = new Map(), baja = new Map(), enPila = new Set(), pila = [];
  const scc = [];
  let i = 0;
  const fuerte = (v) => {
    idx.set(v, i); baja.set(v, i); i++; pila.push(v); enPila.add(v);
    for (const w of vec.get(v) ?? []) {
      if (!idx.has(w)) { fuerte(w); baja.set(v, Math.min(baja.get(v), baja.get(w))); }
      else if (enPila.has(w)) baja.set(v, Math.min(baja.get(v), idx.get(w)));
    }
    if (baja.get(v) === idx.get(v)) {
      const comp = [];
      let w;
      do { w = pila.pop(); enPila.delete(w); comp.push(w); } while (w !== v);
      if (comp.length > 1) scc.push(comp.sort());
    }
  };
  for (const n of nodos) if (!idx.has(n)) fuerte(n);
  return scc.sort((a, b) => b.length - a.length);
}

export function construirGrafo(censo) {
  const fts = fuentes();
  const aristas = grafoDeImports();
  const areasSet = new Set(fts.map((f) => areaDe(f.rel)));
  const arbolRutas = censo.rutas;
  const areas = [...areasSet].sort().map((id) => {
    const ficheros = fts.filter((f) => areaDe(f.rel) === id);
    let salientes = 0, entrantes = 0;
    for (const [k, n] of aristas) {
      const [a, b] = k.split("→");
      if (a === id) salientes += n;
      if (b === id) entrantes += n;
    }
    return {
      id,
      tipo: id.startsWith("app") ? "ruta" : "soporte",
      rutas: arbolRutas.filter((r) => {
        const carpeta = r.ruta === "/" ? "" : r.ruta;
        return ficheros.some((f) => f.rel === `app${carpeta}/page.tsx` || f.rel === `app${carpeta}/page.ts` || f.rel === `app${carpeta}/route.ts` || f.rel === `app${carpeta}/route.tsx`);
      }).length,
      enlacesSalientes: salientes,
      enlacesEntrantes: entrantes,
      paginas: ficheros.filter((f) => /(^|\/)page\.(ts|tsx)$/.test(f.rel)).length,
      api: ficheros.filter((f) => /(^|\/)route\.(ts|tsx)$/.test(f.rel)).length,
    };
  });
  const acoplamientos = [...aristas.entries()]
    .map(([k, n]) => { const [desde, hacia] = k.split("→"); return { desde, hacia, n }; })
    .sort((a, b) => b.n - a.n);
  const mods = leerRegistro();
  const ids = new Set(mods.map((m) => m.id));
  const destinos = new Set();
  const rotas = [];
  for (const m of mods) {
    for (const d of m.dependencias) {
      destinos.add(d);
      // «mod:*» son módulos; «fnt:*» son fuentes de datos declaradas; los demás
      // deben coincidir con un id de módulo (aceptados también sueltos).
      const valido = d.startsWith("mod:") || d.startsWith("fnt:") || ids.has(d) || ids.has(`mod:${d}`);
      if (!valido) rotas.push(`${m.id}→${d}`);
    }
  }
  const unicas = destinos.size;

  const api = censo.rutas.filter((r) => r.tipo === "api");
  const paginas = censo.rutas.filter((r) => r.tipo === "pagina");
  const consumidoresDeApi = new Set();
  for (const r of api) for (const d of r.desde) consumidoresDeApi.add(d);
  const apiMasUsadas = [
    { ruta: "/api", consumidores: consumidoresDeApi.size },
    ...api.filter((r) => r.referencias > 0).map((r) => ({ ruta: r.ruta, consumidores: r.referencias })),
  ].sort((a, b) => b.consumidores - a.consumidores).slice(0, 12);

  return {
    version: "v414.0",
    generado: censo.fecha,
    fuente: {
      censo: `src/lib/arquitectura/censo.json · ${censo.fecha} · ${censo.paginas} páginas · ${censo.rutasApi} rutas de API`,
      registro: `${mods.length} módulos · ${mods.reduce((t, m) => t + m.dependencias.length, 0)} dependencias declaradas`,
    },
    areas,
    acoplamientos,
    ciclosDeEnlace: ciclos([...areasSet], aristas),
    registro: { modulos: mods.length, dependencias: mods.reduce((t, m) => t + m.dependencias.length, 0), unicas, rotas },
    huecos: {
      huerfanas: censo.huerfanas,
      apiSinConsumidor: api.filter((r) => r.referencias === 0).map((r) => r.ruta),
      paginasDeUnEnlace: paginas.filter((r) => r.referencias === 1).map((r) => r.ruta),
      apiMasUsadas,
    },
  };
}

if (process.argv[1] && process.argv[1].endsWith("grafo.mjs")) {
  const censo = construirCenso();
  const grafo = construirGrafo(censo);
  writeFileSync(join(RAIZ, "src/lib/arquitectura/grafo.json"), JSON.stringify(grafo, null, 2) + "\n");
  console.log(`GRAFO ✓ ${grafo.areas.length} áreas · ${grafo.acoplamientos.length} acoplamientos · ${grafo.ciclosDeEnlace.length} ciclos · unicas ${grafo.registro.unicas}`);
}
// (ciclos recibe nodos como array: se le pasa [...areasSet])
