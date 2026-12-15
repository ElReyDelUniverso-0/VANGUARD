// v476.22 · BANCO DE LA RADIO — la medida que no se cree a sí misma.
//
// POR QUÉ EXISTE: la v476.19 horneó el programa porque construir el guion
// costaba ~470 ms de CPU por combinación. Hornear fue correcto, pero tapaba el
// problema de fondo. Este banco lo mide para que la próxima vez no haya que
// suponerlo: toma los cables reales (o un volcado de ellos) y cronometra
// `construirPrograma` y `estadisticas` varias veces, dando la MEDIANA.
//
// CÓMO SE USA:
//   node tools/radio/banco.mjs                        # cables reales (10 RSS)
//   node tools/radio/banco.mjs --notas /tmp/n.json    # sobre un volcado
//   node tools/radio/banco.mjs --vueltas 9            # más repeticiones
//
// NO corre en el CI a propósito: depende de la red y de la máquina, y una
// medida de tiempo en un runner compartido no es una prueba, es un ruido. La
// prueba de que el guion no cambió es otra: comparar la salida byte por byte
// contra la hornada publicada (`--comparar`).
import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { construirPrograma } from "../../src/lib/radio/guion";
import { estadisticas, normalizarTexto } from "../../src/lib/radio/agrupar";
import { obtenerNotas, type Nota } from "../../src/lib/portada/notas";
import { ORDEN_IDIOMAS } from "../../src/lib/voz/idiomas";

const args = process.argv.slice(2);
const opt = (nombre: string, defecto: string) => {
  const i = args.indexOf(`--${nombre}`);
  return i >= 0 && args[i + 1] ? args[i + 1] : defecto;
};

const VUELTAS = Math.max(1, Number(opt("vueltas", "5")));
const DUMP = opt("notas", "");
const COMPARAR = args.includes("--comparar");
const MINUTOS = [2, 5, 10, 15] as const;
/** reloj fijo: dos corridas no pueden diferir por la hora */
const AHORA = 1765000000000;

let notas: Nota[];
if (DUMP) {
  notas = JSON.parse(readFileSync(resolve(DUMP), "utf8"));
  console.log(`  cables del volcado · ${DUMP}`);
} else {
  const t0 = Date.now();
  notas = await obtenerNotas();
  console.log(`  cables reales leídos de los medios · ${Date.now() - t0} ms de red (no cuenta como CPU)`);
}

const mediana = (f: () => unknown): number => {
  f(); // calentar JIT: la primera vuelta no mide el código, mide el arranque
  const tiempos: number[] = [];
  for (let i = 0; i < VUELTAS; i++) {
    const t = performance.now();
    f();
    tiempos.push(performance.now() - t);
  }
  tiempos.sort((a, b) => a - b);
  return tiempos[Math.floor(VUELTAS / 2)];
};

const guion = mediana(() =>
  construirPrograma(notas, {
    estilo: "cercana",
    objetivoMs: 300_000,
    conResumen: true,
    conFuentes: true,
    ahora: AHORA,
    idioma: "es",
  })
);
const cifras = mediana(() => estadisticas(notas, AHORA));

console.log(`\n  ${notas.length} cables · mediana de ${VUELTAS} vueltas`);
console.log(`   construirPrograma   ${guion.toFixed(1).padStart(7)} ms`);
console.log(`   estadisticas        ${cifras.toFixed(1).padStart(7)} ms`);
console.log(`   total               ${(guion + cifras).toFixed(1).padStart(7)} ms   (el plan Free del Worker da 10 ms por petición)`);

// Las 32 combinaciones que hornea el CI: cuánto tarda el horno entero.
const t0 = Date.now();
for (const idioma of ORDEN_IDIOMAS) {
  for (const min of MINUTOS) {
    construirPrograma(notas, { estilo: "cercana", objetivoMs: min * 60_000, conResumen: true, conFuentes: true, ahora: AHORA, idioma });
  }
}
console.log(`   las 32 del horno   ${(Date.now() - t0).toFixed(1).padStart(7)} ms`);

if (COMPARAR) {
  // La prueba de hierro: mismo resultado que la hornada publicada.
  const salida = resolve(process.cwd(), "src/lib/radio/horneada-comparacion.json");
  const todo: Record<string, Record<string, unknown>> = {};
  for (const idioma of ORDEN_IDIOMAS) {
    todo[idioma] = {};
    for (const min of MINUTOS) {
      todo[idioma][String(min)] = construirPrograma(notas, {
        estilo: "cercana",
        objetivoMs: min * 60_000,
        conResumen: true,
        conFuentes: true,
        ahora: AHORA,
        idioma,
      });
    }
  }
  writeFileSync(salida, JSON.stringify({ notas: notas.length, huella: normalizarTexto(notas.map((n) => n.titulo).join(" ")).length, todo }) + "\n", "utf8");
  console.log(`\n  salida para comparar → ${salida}`);
}
