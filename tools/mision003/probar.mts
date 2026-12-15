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

import { FICHAS, PUERTAS_DE_ENTRADA, existePuerta } from "../../src/lib/descubrimiento/fichas";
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
import { sanearComunidad, comunidadVacia, leerComunidad, valoracionMedia } from "../../src/lib/mision003/comunidad";
import { conMenor, efectosDe, puertasVisibles, seguridadVacia, sanearSeguridad, PUERTAS_COMUNIDAD } from "../../src/lib/mision003/seguridad";
import { retoDeLaSemana, semanaISO, etiquetaSemana } from "../../src/lib/mision003/reto";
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

const libre = recomendarPorInteres(null, progresoVacio(1));
check(libre.length === 3 && new Set(libre.map(f => f.href)).size === 3 && libre.every(f => existePuerta(f.href)), "explorar por libre ofrece tres puertas reales, sin duplicados");
const habituado = progresoVacio(1);
for (const href of PUERTAS_DE_ENTRADA) habituado.visitadas[href] = 1;
check(recomendarPorInteres(null, habituado).length === 3, "retomar rutas conocidas no deja vacía la exploración libre");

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

console.log("\n⑦ COMUNIDAD: SEGUIR Y GUARDAR");
const sucio = sanearComunidad({ v: 1, sigue: ["A", "a", 7], guardadas: [{ id: "x", titulo: "t", autor: "a", resumen: "r" }], salas: ["/mundo"] });
check(sanearComunidad({ v: 1, salas: "/mundo" }).salas.length === 0, "una lista que no es lista se tira entera (no se convierte en basura)");
check(sucio.sigue.length === 2 && sucio.guardadas.length === 1 && sucio.salas.length === 1, "el saneo tira lo que no es texto y conserva lo bueno");
check(leerComunidad().v === 1, "sin navegador, la comunidad se lee vacía (no revienta)");
check(comunidadVacia().guardadas.length === 0, "la comunidad nace vacía");
check(valoracionMedia({ valoracion: { suma: 0, n: 0 } }) === null, "una obra sin valorar no inventa media");
check(valoracionMedia({ valoracion: { suma: 9, n: 3 } }) === 3, "la media se calcula, no se estima");

console.log("\n⑧ MODO SEGURO");
const sinModo = seguridadVacia(1);
const conModo = conMenor(sinModo, true);
check(puertasVisibles(conModo).length < PUERTAS_COMUNIDAD.length, "el modo seguro esconde puertas de verdad");
check(!puertasVisibles(conModo).some((p) => p.href === "/creadores/publicar"), "en modo seguro NO se ofrece publicar");
check(conModo.sinSalidas && conModo.perfilPrivado, "declararse menor enciende las otras dos protecciones");
check(efectosDe(conModo).length === 3 && efectosDe(sinModo).length === 1, "el modo explica sus efectos en pantalla");
check(sanearSeguridad({ v: 1, menor: "si" }, 2).menor === false, "un valor corrupto no enciende el modo por accidente");

console.log("\n⑨ RETO SEMANAL: DETERMINISTA Y REAL");
const t0 = Date.UTC(2026, 11, 13);
const r1 = retoDeLaSemana(t0), r2 = retoDeLaSemana(t0 + 6 * 3600 * 1000);
check(r1.clave === r2.clave, "dentro de la misma semana (domingo + 6 h), el reto es el mismo");
check(retoDeLaSemana(t0 + 8 * 24 * 3600 * 1000).clave !== r1.clave, "la semana siguiente trae otro reto");
let semanasOk = 0;
for (let k = 0; k < 12; k++) {
  const r = retoDeLaSemana(t0 + k * 8 * 24 * 3600 * 1000);
  const buenas = r.salas.every((s) => existePuerta(s.href) || RUTAS_EXTRA.some((x) => x.href === s.href));
  if (r.titulo && r.que && r.letra && buenas) semanasOk++;
}
check(semanasOk === 12, "12 semanas seguidas dan reto válido con salas reales", `${semanasOk}/12`);
check(r1.premio.length > 0 && r1.letra.length > 0, "el reto dice su premio y su letra pequeña");
check(/\d{2}\/\d{2} → \d{2}\/\d{2}/.test(etiquetaSemana(t0)), "la semana se etiqueta con fechas");
check(typeof semanaISO(t0) === "number", "el número de semana es numérico");

console.log(`\n${fallos === 0 ? "TODO EN PIE" : `${fallos} FALLO(S)`} · ${FICHAS.length} salas comprobadas\n`);
process.exit(fallos === 0 ? 0 : 1);
