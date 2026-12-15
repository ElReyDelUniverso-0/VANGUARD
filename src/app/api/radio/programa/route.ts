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
// esta ruta solo LEE `src/lib/radio/programa-horneado.json`: cero red, cero BD,
// cero CPU de guion. Lo que no está horneado se sirve con lo horneado y se
// declara en `servido.horneado = false`; la hornada lleva su hora y se enseña.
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

// La hornada se refresca en CI; aquí no hace falta revalidar nada.
export const revalidate = false;

const ESTILOS = ["serena", "cercana", "filosa"];
const MINUTOS = [2, 5, 10, 15];
/** el que el horno cuece — el mismo por defecto de la casa */
const ESTILO_HORNEADO = (PROGRAMA_HORNEADO as { estilo?: string }).estilo ?? "cercana";

export async function GET(req: Request) {
  const url = new URL(req.url);
  const minBruto = Number(url.searchParams.get("min"));
  const min = MINUTOS.includes(minBruto) ? minBruto : 5;
  const estiloBruto = url.searchParams.get("estilo");
  const estilo = estiloBruto && ESTILOS.includes(estiloBruto) ? estiloBruto : "cercana";
  const langBruto = (url.searchParams.get("lang") || "es").slice(0, 2).toLowerCase();
  const idioma: IdiomaVozId = esIdiomaVoz(langBruto) ? langBruto : "es";

  // Lo horneado para esa duración e idioma. Si no está, la casa lo dice en vez
  // de inventarlo: se sirve lo que sí hay y `servido.horneado` queda en false.
  const programa = programaHorneado(idioma, min);
  const servido = {
    horneado: programa !== null && estilo === ESTILO_HORNEADO,
    generado: generadoIso(),
    estiloServido: ESTILO_HORNEADO,
    ...(estilo !== ESTILO_HORNEADO
      ? { aviso: `el estilo «${estilo}» no se hornea; se sirve «${ESTILO_HORNEADO}» y se declara aquí` }
      : {}),
    ...(programa === null
      ? { aviso: `la duración de ${min} min o el idioma «${idioma}» no se hornearon; se sirve el programa por defecto` }
      : {}),
  };

  const e = PROGRAMA_HORNEADO.cifras;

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
      programa: programa ?? programaHorneado(idioma, 5),
      cifras: {
        cables: e.cables,
        asuntos: e.asuntos,
        medios: e.medios,
        repetidos: e.repetidos,
        regiones: e.regiones,
        regionTop: e.regionTop,
      },
    },
    {
      headers: {
        "cache-control": "public, s-maxage=300, stale-while-revalidate=900",
      },
    }
  );
}
