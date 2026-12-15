// v476.9 · EL HORNO — la edición se cocina en CI, no en la visita.
//
// Medido en producción: el plan de Workers es **Free: 10 ms de CPU por
// petición**. Leer y clasificar los diez canales RSS cuesta mucho más que eso,
// así que `/hoy`, `/hoy/<fecha>` y `/api/hoy` devolvían **503 · error 1102**
// de forma intermitente (y `/api/news`, que ya existía, también). No era la
// fecha: era el techo del plan.
//
// La casa ya tenía escrita la respuesta en `docs/LIMITES-Y-TRAFICO.md`:
// «hornear en el build las salas que no dependen del minuto». Esto es eso:
// aquí, en Node dentro de CI (sin techo de CPU), se leen los medios y se
// escribe `src/lib/hoy/edicion-horneada.json`. El Worker solo importa ese
// JSON: cero red, cero parseo, cero 1102.
//
// Lo que se hornea y lo que NO:
//   · las ediciones de los días que de verdad alcanzamos a leer (ventana 72 h,
//     la misma del archivo vivo: no se finge un archivo de hace un mes),
//   · el número de cables de cada día y las piezas con sus fuentes.
// Si la red cae se hornea `fuenteCaida: true` — y las páginas lo DICEN.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { obtenerNotas } from "../../src/lib/portada/notas";
import { edicionDelDia, fechaDe, hoyEnSantoDomingo, type Edicion } from "../../src/lib/hoy/edicion";

const SALIDA = resolve(process.cwd(), "src/lib/hoy/edicion-horneada.json");
const TOPE_PIEZAS = 8;
const MAXIMO_DIAS = 7;

export type Horneado = {
  /** milisegundos desde epoch en que se coció */
  generado: number;
  /** ventana real de lectura: más allá de esto no hay archivo horneado */
  ventanaHoras: number;
  /** medios leídos y medios que respondieron */
  medios: number;
  mediosVivos: number;
  /** true si NINGÚN medio respondió: la edición lo dice, no se rellena */
  fuenteCaida: boolean;
  /** un Edicion por día, del más nuevo al más viejo */
  dias: Edicion[];
};

async function main() {
  const ahora = Date.now();
  let notas: Awaited<ReturnType<typeof obtenerNotas>> = [];
  let caida = false;
  try {
    notas = await obtenerNotas();
  } catch (e) {
    caida = true;
    console.error("  ✗ los medios no respondieron:", (e as Error)?.message ?? e);
  }

  const hoy = hoyEnSantoDomingo(ahora);
  // Solo los días que de verdad tienen cables: el archivo no se inventa.
  const fechas = [...new Set(notas.map((n) => fechaDe(n.fecha)))]
    .filter((f) => f <= hoy)
    .sort((a, b) => (a < b ? 1 : -1))
    .slice(0, MAXIMO_DIAS);
  if (!fechas.includes(hoy)) fechas.unshift(hoy);

  const dias: Edicion[] = fechas.map((f) => edicionDelDia(notas, f, ahora, TOPE_PIEZAS, caida));
  const medios = [...new Set(notas.map((n) => n.fuente))];

  const hornado: Horneado = {
    generado: ahora,
    ventanaHoras: 72,
    medios: 10,
    mediosVivos: medios.length,
    fuenteCaida: caida || medios.length === 0,
    dias,
  };

  mkdirSync(dirname(SALIDA), { recursive: true });
  writeFileSync(SALIDA, JSON.stringify(hornado, null, 1) + "\n", "utf8");

  const kb = (JSON.stringify(hornado).length / 1024).toFixed(1);
  console.log(`  ✔ hornada la edición · ${dias.length} día(s) · ${medios.length} medio(s) vivos · ${kb} KB`);
  for (const d of dias) {
    console.log(`     ${d.fecha} · ${d.cables} cables · ${d.piezas.length} asuntos${d.vacia ? " · VACÍA (y se dirá)" : ""}`);
  }
  if (hornado.fuenteCaida) console.log("     ⚠ fuenteCaida: las páginas lo dirán en vez de fingir una casa vacía");
}

main().catch((e) => {
  // Hornear no puede tumbar un despliegue: se publica la edición anterior.
  console.error("  ✗ el horno falló:", e?.message ?? e, "— se publica la horneada anterior");
  process.exitCode = 0;
});
