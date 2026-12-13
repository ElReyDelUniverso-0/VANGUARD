// ═══════════════════════════════════════════════════════════════════════════
// MISIÓN 003 — la prueba del descubrimiento
//   npx tsx tools/mision003/probar.mts
//
// Comprueba lo único que puede romperse sin que nadie mire:
//   ① ninguna categoría se queda vacía (todas ofrecen al menos 3 salas)
//   ② TODA sala recomendada existe en el catálogo real de la casa
//   ③ ningún interés se queda sin recomendación
//   ④ las recomendaciones no repiten lo ya visitado mientras haya alternativa
//   ⑤ las insignias se calculan con hechos, no con adornos
//   ⑥ el embudo sanea datos corruptos sin reventar
// Si algo falla, sale con código 1 y dice cuál.
// ═══════════════════════════════════════════════════════════════════════════

import { FICHAS, existePuerta } from "../../src/lib/descubrimiento/fichas";
import { progresoVacio } from "../../src/lib/descubrimiento/progreso";
import {
  CATEGORIAS,
  INTERESES,
  RUTAS_EXTRA,
  censoCategorias,
  recomendarPorInteres,
  salasDe,
  salasDeInteres,
} from "../../src/lib/mision003/intereses";
import { existsSync } from "node:fs";
import { INSIGNIAS, calcularInsignias, medidaVacia, resumenEmbudo, sanearMedida } from "../../src/lib/mision003/embudo";

let fallos = 0;
function check(ok: boolean, texto: string, detalle?: string) {
  if (ok) {
    console.log(`  ✓ ${texto}`);
  } else {
    fallos += 1;
    console.log(`  ✗ ${texto}${detalle ? ` — ${detalle}` : ""}`);
  }
}

console.log(`\nCATÁLOGO: ${FICHAS.length} salas reales · ${CATEGORIAS.length} categorías · ${INTERESES.length} intereses\n`);

console.log("① NINGUNA CATEGORÍA VACÍA");
for (const { categoria, total } of censoCategorias()) {
  const salas = salasDe(categoria, 8);
  check(total > 0 || !!categoria.aviso, `${categoria.nombre} (${total} salas)${total === 0 ? " — con aviso honesto" : ""}`);
  check(salas.length >= 3, `  ${categoria.nombre}: al menos 3 salas ofrecidas`, `ofrece ${salas.length}`);
}

console.log("\n② TODA SALA OFRECIDA EXISTE");
const rutas = new Set<string>();
for (const c of CATEGORIAS) for (const f of salasDe(c, 20)) rutas.add(f.href);
for (const i of INTERESES) for (const f of salasDeInteres(i.id, 20)) rutas.add(f.href);
const muertas = [...rutas].filter((h) => !existePuerta(h));
check(muertas.length === 0, `${rutas.size} rutas ofrecidas, todas con puerta real`, muertas.join(", "));

console.log("\n②bis RUTAS EXTRA: EL FICHERO EXISTE EN EL ÁRBOL");
for (const r of RUTAS_EXTRA) {
  const fichero = `src/app${r.href}/page.tsx`;
  check(existsSync(fichero), `${r.href} → ${fichero}`);
}

console.log("\n③ NINGÚN INTERÉS SIN RECOMENDACIÓN");
for (const i of INTERESES) {
  const r = recomendarPorInteres(i.id, progresoVacio(1), 3);
  check(r.length === 3, `${i.titulo}`, `devolvió ${r.length}`);
  check(r.every((f) => existePuerta(f.href)), `  ${i.id}: las tres rutas existen`);
}

console.log("\n④ NO REPITE LO YA PISADO SI HAY ALTERNATIVA");
const p = progresoVacio(1);
for (const f of salasDeInteres("aprender", 40).slice(0, 40)) p.visitadas[f.href] = Date.now();
const tras = recomendarPorInteres("aprender", p, 3);
check(tras.every((f) => !p.visitadas[f.href]), "con 40 salas visitadas, las 3 nuevas no están pisadas");

console.log("\n⑤ INSIGNIAS POR HECHOS");
const m0 = medidaVacia(1);
check(calcularInsignias(m0).length === 0, "un aparato nuevo no tiene ninguna insignia regalada");
const m1 = { ...m0, salas: ["/a", "/b", "/c"] };
check(calcularInsignias(m1).includes("tres-puertas"), "3 salas distintas → Tres puertas");
check(!calcularInsignias(m1).includes("cartografo"), "3 salas NO dan Cartógrafo (hacen falta 6)");
const m2 = { ...m1, salas: ["/a", "/b", "/c", "/d", "/e", "/f"], pasos: { ...m1.pasos, usa: 1 } };
check(calcularInsignias(m2).includes("cartografo") && calcularInsignias(m2).includes("manos"), "6 salas + herramienta → Cartógrafo y Manos a la obra");
check(INSIGNIAS.length === 5, `hay ${INSIGNIAS.length} insignias, todas con requisito escrito`);

console.log("\n⑥ DATOS CORRUPTOS NO ROMPEN NADA");
const roto = sanearMedida({ v: 1, sesiones: "muchas", salas: "no", pasos: null, insignias: 7 }, 5);
check(roto.sesiones === 0 && Array.isArray(roto.salas) && roto.salas.length === 0, "un registro corrupto se sanea a cero");
check(sanearMedida({ v: 99 }, 5).sesiones === 0, "una versión desconocida se descarta");
const resumen = resumenEmbudo(medidaVacia(1));
check(resumen.length === 4, "el embudo responde siempre a las 4 preguntas del mandato");

console.log(`\n${fallos === 0 ? "TODO EN PIE" : `${fallos} FALLO(S)`} · ${FICHAS.length} salas comprobadas\n`);
process.exit(fallos === 0 ? 0 : 1);
