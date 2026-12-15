// v476.15 · EL HORNO DE ESPÍA — la sala que se caía sola.
//
// Medido en producción: `GET /espia` → **503 · error 1102** de forma estable.
// No era un fallo de la sala: es que en CADA petición hacía tres lecturas RSS
// (ONU, OCHA, OMS, OPCW) y tres consultas Prisma sobre 2.012 cables. El plan del
// Worker es Free: 10 ms de CPU por petición. No cabe, y `revalidate = false` no
// la salva porque el motor la sigue renderizando al vuelo.
//
// Aquí, en CI y en Node (sin techo de CPU), se usan **las mismas funciones** de
// `src/lib/espia.ts` — ni una línea duplicada — y se escribe el JSON que la
// página solo tiene que leer: `src/lib/espia/horneada.json`.
//
// Lo que NO se hace: inventar. Si una fuente no responde, su estado es
// «SIN SEÑAL» y la sala lo dice, igual que antes, pero ya no cuesta CPU.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import {
  formaDeLaSemana,
  indiceTension,
  leerEscuchas,
  movimientosDeGobierno,
} from "../../src/lib/espia";
import { TEATROS } from "../../src/lib/teatros";

const SALIDA = resolve(process.cwd(), "src/lib/espia/horneada.json");

export type HorneadaEspia = {
  /** ms desde epoch en que se coció */
  generado: number;
  /** las escuchas oficiales (OSINT): una entrada por fuente, con su estado real */
  escuchas: Awaited<ReturnType<typeof leerEscuchas>>;
  /** los últimos movimientos de gobierno sacados de los cables reales */
  movimientos: Awaited<ReturnType<typeof movimientosDeGobierno>>;
  /** índice de tensión por teatro */
  tension: Awaited<ReturnType<typeof indiceTension>>;
  /** la forma de la semana: 7 cubos por teatro */
  forma: Awaited<ReturnType<typeof formaDeLaSemana>>;
};

async function main() {
  const slugs = Object.keys(TEATROS);
  const nombres = Object.fromEntries(Object.entries(TEATROS).map(([k, v]) => [k, v.nombre as string]));

  const conRed = async <T,>(nombre: string, f: () => Promise<T>, vacio: T): Promise<T> => {
    try {
      return await f();
    } catch (e) {
      console.error(`  ✗ ${nombre}:`, (e as Error)?.message ?? e);
      return vacio;
    }
  };

  const escuchas = await conRed("escuchas RSS", () => leerEscuchas(), []);
  const movimientos = await conRed("movimientos", () => movimientosDeGobierno(), []);
  const tension = await conRed("índice de tensión", () => indiceTension(slugs, nombres as Record<string, string>), []);
  const forma = await conRed("forma de la semana", () => formaDeLaSemana(slugs), {});

  const hornada: HorneadaEspia = { generado: Date.now(), escuchas, movimientos, tension, forma };
  mkdirSync(dirname(SALIDA), { recursive: true });
  writeFileSync(SALIDA, JSON.stringify(hornada, null, 1) + "\n", "utf8");

  const vivas = escuchas.filter((f) => f.estado === "VIVA").length;
  const kb = (JSON.stringify(hornada).length / 1024).toFixed(1);
  console.log(`  ✔ hornada la sala de espía · ${escuchas.length} fuentes (${vivas} vivas) · ${movimientos.length} movimientos · ${tension.length} teatros · ${kb} KB`);
  if (!vivas) console.log("     ⚠ ninguna fuente respondió: la sala lo dirá (SIN SEÑAL), no lo tapará");
}

main()
  .catch((e) => {
    // Hornear nunca tumba un despliegue: se publica la horneada anterior.
    console.error("  ✗ el horno de espía falló:", e?.message ?? e, "— se publica la horneada anterior");
    process.exitCode = 0;
  })
  .finally(async () => {
    const { db } = await import("./db-local.mjs");
    await db.$disconnect().catch(() => {});
  });
