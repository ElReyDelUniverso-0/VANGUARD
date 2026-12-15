// ═══════════════════════════════════════════════════════════════════
// v431.5 · /api/radio/programa — el programa del día, servido una vez
//
// POR QUÉ EXISTE: la emisora global vive en el layout y suena en TODA la
// casa. Si cada pantalla construyera el guion por su cuenta, la portada, el
// Cuartel y la radio podrían leer días distintos. Aquí se sirve UNO, el mismo
// para toda la casa, con los mismos cables reales y el mismo guion.
//
// Contrato de la casa: si no hay cables, se dice con `cables: 0` — no se
// inventa ni se rellena. El audio nunca sale de aquí: esto es texto.
//
// ── v437.0 · EL PROGRAMA EN TU IDIOMA ──────────────────────────────────────
// `?lang=en|pt|fr|de|it|ru|zh` elige el MARCA (lo que la casa dice: sintonía,
// cifras, puentes, cierre). Los cables se leen como se publicaron y la respuesta
// lo declara en `idiomaDeLosCables: "fuente"`. Un código que la casa no tiene no
// rompe nada: cae a español y se devuelve `idiomaPedido` para que se vea.
//
// ── v476.19 · EL PROGRAMA HORNEADO (aquí se dejó de cocinar) ───────────────
// Medido en producción el 2026-12-15, de una en una: 200, 503, 503, 200, 503.
// El 503 traía cuerpo de Cloudflare (`error code: 1102`): CPU agotada con el
// plan Free (10 ms). Y la ruta la pide la emisora global, que vive en el
// layout: cada petición fría dejaba la casa muda.
// En local, con las mismas funciones: 10 RSS = 356 ms de red; `construirPrograma`
// = ~305 ms de CPU; `estadisticas` = ~165 ms. No cabe, y `s-maxage` no lo salva
// porque la API se vuelve a cocinar en cada petición.
//
// Ahora `tools/radio/hornear.mjs` hornea en CI las 32 combinaciones reales
// (4 duraciones × 8 idiomas) con LAS MISMAS funciones de `src/lib/radio/*` y
// esta ruta sirve, por defecto, lo horneado: cero red, cero BD, cero CPU de
// guion, NI EN EL PRIMER GOLPE. La hornada lleva su hora y se enseña.
//
// ── DOS CURAS QUE SE SUMAN, NO QUE SE PISAN ────────────────────────────────
// La v476.17 de otro agente (SIETE ESTABLES) puso aquí memoria corta de 5 min
// por combinación (`memoriaCortaConClaves`, `src/lib/sistema/memoria.ts`). Eso
// ya salvaba el segundo golpe, pero no el primero de cada isolate —el que da
// 1102—. Se conserva como RESPALDO para lo que el horno no cuece: otro estilo,
// otra duración o un idioma nuevo. Orden de servicio: hornada → memoria corta.
// Y lo que se sirve por respaldo se declara en `servido`, nunca se disimula.
// ═══════════════════════════════════════════════════════════════════

import { NextResponse } from "next/server";
import { APP_VERSION } from "@/lib/version";
import { ORDEN_IDIOMAS, esIdiomaVoz, idiomaVoz, type IdiomaVozId } from "@/lib/voz/idiomas";
import {
  PROGRAMA_HORNEADO,
  generadoIso,
  horneados,
  programaHorneado,
} from "@/lib/radio/horneada";
import { estadisticas } from "@/lib/radio/agrupar";
import { construirPrograma, type EstiloRadio } from "@/lib/radio/guion";
import { obtenerNotas, type Nota } from "@/lib/portada/notas";
import { memoriaCortaConClaves } from "@/lib/sistema/memoria";

export const revalidate = 300;

const ESTILOS: EstiloRadio[] = ["serena", "cercana", "filosa"];
const MINUTOS = [2, 5, 10, 15];
/** el que el horno cuece — el mismo por defecto de la casa */
const ESTILO_HORNEADO = (PROGRAMA_HORNEADO as { estilo?: string }).estilo ?? "cercana";

type Cifras = {
  cables: number;
  asuntos: number;
  medios: number;
  repetidos: number;
  regiones: number;
  regionTop: string | null;
};

/** Respaldo: la memoria corta de la v476.17, para lo que no está horneado. */
const programaDe = memoriaCortaConClaves();

async function cocinarAhora(estilo: EstiloRadio, min: number, idioma: IdiomaVozId) {
  return programaDe(`${min}·${estilo}·${idioma}`, async () => {
  // v476.17 · el guion se construye una vez cada 5 minutos por combinación
  // (min·estilo·idioma) y se comparte, CON sus cables leídos dentro: el golpe
  // frío de /api/radio/programa (RSS + guion) costaba tanta CPU que la
  // plataforma lo tiraba (503 · 1102, ver barrido v476.14).
  const programaDe = memoriaCortaConClaves();
  const { programa, e } = (await programaDe(`${min}·${estilo}·${idioma}`, async () => {
    let notas: Nota[] = [];
    try {
      notas = await obtenerNotas();
    } catch {
      notas = [];
    }
    const ahora = Date.now();
    const programa = construirPrograma(notas, {
      estilo,
      objetivoMs: min * 60_000,
      conResumen: true,
      conFuentes: true,
      ahora,
      idioma,
    });
    const e = estadisticas(notas, ahora);
    return {
      programa,
      cifras: {
        cables: e.cables,
        asuntos: e.asuntos,
        medios: e.medios,
        repetidos: e.repetidos,
        regiones: e.regiones.length,
        regionTop: e.regiones[0]?.region ?? null,
      } satisfies Cifras,
    };
  });
}

export async function GET(req: Request) {
  const url = new URL(req.url);
  const minBruto = Number(url.searchParams.get("min"));
  const min = MINUTOS.includes(minBruto) ? minBruto : 5;
  const estiloBruto = url.searchParams.get("estilo");
  const estilo = estiloBruto && ESTILOS.includes(estiloBruto as EstiloRadio)
    ? (estiloBruto as EstiloRadio)
    : "cercana";
  const langBruto = (url.searchParams.get("lang") || "es").slice(0, 2).toLowerCase();
  const idioma: IdiomaVozId = esIdiomaVoz(langBruto) ? langBruto : "es";

  // 1) LO HORNEADO MANDA. Cero red, cero BD, cero guion: ni el primer golpe cocina.
  const hornado = programaHorneado(idioma, min) as Record<string, unknown> | null;
  const usarHornada = hornado !== null && estilo === ESTILO_HORNEADO;

  let programa: unknown;
  let cifras: Cifras;
  let servido: Record<string, unknown>;

  if (usarHornada) {
    programa = hornado;
    cifras = PROGRAMA_HORNEADO.cifras as Cifras;
    servido = { horneado: true, de: "horno", generado: generadoIso() };
  } else {
    // 2) RESPALDO: la memoria corta de la v476.17 (una construcción cada 5 min).
    // Se declara lo que se sirvió y por qué: la casa no disimula.
    const cocido = await cocinarAhora(estilo, min, idioma);
    programa = cocido.programa;
    cifras = cocido.cifras;
    servido = {
      horneado: false,
      de: "memoria-corta",
      generado: generadoIso(),
      estiloServido: estilo,
      ...(estilo !== ESTILO_HORNEADO
        ? { aviso: `el estilo «${estilo}» no se hornea: se cocina por memoria corta (5 min)` }
        : {}),
      ...(hornado === null
        ? { aviso: `la duración de ${min} min o el idioma «${idioma}» no se hornearon: se cocina por memoria corta (5 min)` }
        : {}),
    };
  }
    return { programa: p, e: estadisticas(notas, ahora) };
  })) as {
    programa: unknown;
    e: { cables: number; asuntos: number; medios: number; repetidos: number; regiones: Array<string | number> };
  };

  return NextResponse.json(
    {
      ok: true,
      // la versión la dice la casa, no una cadena copiada a mano
      version: APP_VERSION,
      estilo,
      idioma,
      idiomaPedido: langBruto,
      idiomaNativo: idiomaVoz(idioma).nativo,
      bcp47: idiomaVoz(idioma).bcp47,
      idiomasDisponibles: ORDEN_IDIOMAS,
      // los cables NO se traducen: viajan en el idioma en que se publicaron
      idiomaDeLosCables: "fuente",
      minutos: min,
      servido,
      horneados: horneados(),
      programa,
      cifras,
    },
    {
      headers: {
        "cache-control": "public, s-maxage=300, stale-while-revalidate=900",
      },
    }
  );
}
