// v476.19 · EL PROGRAMA HORNEADO — la emisora global se caía a ratos.
//
// Medido en producción el 2026-12-15, de una en una: `GET /api/radio/programa`
// devolvía 200, 503, 503, 200, 503. Y el 503 traía cuerpo de Cloudflare
// (`error code: 1102`), o sea CPU agotada, no un `catch` de la casa.
//
// Medido en local, sin red, con las mismas funciones:
//   · leer los 10 RSS  → 356 ms de RED (no cuenta para el 1102)
//   · construirPrograma → ~305 ms de CPU
//   · estadisticas      → ~165 ms de CPU
// Con 10 ms de presupuesto por petición en el plan Free, esto no cabe ni de
// lejos, y `revalidate`/`s-maxage` no lo salvan: la API se vuelve a cocinar en
// cada petición. Y duele más que /espia, porque esta ruta la pide la emisora
// global que suena en TODA la casa.
//
// Lo que se hornea: las 32 combinaciones reales que la casa usa hoy
// (4 duraciones × 8 idiomas, estilo «cercana», que es el que piden los
// llamadores). Se usa **la misma** `construirPrograma` y **la misma**
// `estadisticas` de `src/lib/radio/*`: no hay una segunda versión del guion.
//
// Lo que NO se hornea, se declara: otro estilo u otra duración se sirven con lo
// horneado y la respuesta lo dice en `servido.horneado = false`. Nunca se
// inventa un guion.
import { writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { obtenerNotas, type Nota } from "../../src/lib/portada/notas";
import { construirPrograma, type EstiloRadio } from "../../src/lib/radio/guion";
import { estadisticas } from "../../src/lib/radio/agrupar";
import { ORDEN_IDIOMAS, type IdiomaVozId } from "../../src/lib/voz/idiomas";

const SALIDA = resolve(process.cwd(), "src/lib/radio/programa-horneado.json");
const MINUTOS = [2, 5, 10, 15] as const;
const ESTILO: EstiloRadio = "cercana";

export type ProgramaHorneado = {
  /** ms desde epoch en que se coció esta hornada */
  generado: number;
  /** una sola versión del guion: la de la casa */
  estilo: EstiloRadio;
  /** lo que quedó fuera y por qué — se dice, no se esconde */
  noHorneado: string;
  minutos: readonly number[];
  idiomas: readonly string[];
  programas: Record<string, Record<string, unknown>>;
  cifras: {
    cables: number;
    asuntos: number;
    medios: number;
    repetidos: number;
    regiones: number;
    regionTop: string | null;
  };
};

const t0 = Date.now();
let notas: Nota[] = [];
let errorLectura: string | null = null;
try {
  notas = await obtenerNotas();
} catch (e) {
  errorLectura = String((e as Error)?.message ?? e);
}
if (!notas.length && !errorLectura) errorLectura = "los medios no devolvieron cables";

const ahora = Date.now();
const programas: Record<string, Record<string, unknown>> = {};
for (const idioma of ORDEN_IDIOMAS as IdiomaVozId[]) {
  programas[idioma] = {};
  for (const min of MINUTOS) {
    programas[idioma][String(min)] = construirPrograma(notas, {
      estilo: ESTILO,
      objetivoMs: min * 60_000,
      conResumen: true,
      conFuentes: true,
      ahora,
      idioma,
    });
  }
}

const e = estadisticas(notas, ahora);
const hornada: ProgramaHorneado = {
  generado: Date.now(),
  estilo: ESTILO,
  noHorneado:
    "otros estilos (serena, filosa) y duraciones fuera de 2/5/10/15: se sirve lo horneado y la respuesta lo declara en servido.horneado = false",
  minutos: MINUTOS,
  idiomas: ORDEN_IDIOMAS,
  programas,
  cifras: {
    cables: e.cables,
    asuntos: e.asuntos,
    medios: e.medios,
    repetidos: e.repetidos,
    regiones: e.regiones.length,
    regionTop: e.regiones[0]?.region ?? null,
  },
};

writeFileSync(SALIDA, JSON.stringify(hornada) + "\n", "utf8");

const kb = (JSON.stringify(hornada).length / 1024).toFixed(1);
const combos = ORDEN_IDIOMAS.length * MINUTOS.length;
console.log(
  `✔ hornado el programa de la radio · ${combos} combinaciones (${MINUTOS.length} duraciones × ${ORDEN_IDIOMAS.length} idiomas) · ${notas.length} cables · ${kb} KB · ` +
    `${((Date.now() - t0) / 1000).toFixed(1)} s de horno` +
    (errorLectura ? ` · AVISO: ${errorLectura}` : "") +
    (notas.length === 0 ? " · SIN CABLES: el guion se hornea vacío y lo declara (cables: 0)" : "")
);
