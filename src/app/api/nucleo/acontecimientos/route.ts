// ============================================================
// v219.0 — API del REGISTRO DE ACONTECIMIENTOS (server-only)
// La lista pública de hechos reales que reúnen noticias, con
// cronología viva del archivo. Muro objeto (ley v211: se juzga
// .permitido). Nada privado: la tabla Acontecimiento es pública
// por diseño (fnt:acontecimientos) y solo expone metadatos
// declarados — jamás notas de usuarios ni fuentes privadas.
// ============================================================

import { NextResponse } from "next/server";
import { muro, claveCliente } from "@/lib/fortaleza";
import { listaAcontecimientos } from "@/lib/nucleo/acontecimientos";
import { db } from "@/lib/db";
import { memoriaCorta } from "@/lib/sistema/memoria";

// v476.17 · el registro + el conteo por teatro se calculan UNA vez cada
// 5 minutos por isolate (patrón lib/hoy/cache.ts). Dos peticiones a la vez
// comparten la misma promesa; si la fuente cae, se sirve lo último AVISANDO.
const registroEnMemoria = memoriaCorta(async () => {
  const lista = await listaAcontecimientos();
  // Conteo vivo de noticias por teatro (regla:teatro). Para los
  // acontecimientos sin teatro, null (honestidad antes que invento).
  const conteos = new Map<string, number>();
  const porTeatro = await db.newsItem.groupBy({
    by: ["conflictTag"],
    _count: { conflictTag: true },
  });
  for (const fila of porTeatro) {
    if (fila.conflictTag) conteos.set(fila.conflictTag, fila._count.conflictTag);
  }
  const hechos = lista.map((a) => ({
    id: a.id,
    slug: a.slug,
    titulo: a.titulo,
    resumen: a.resumen,
    tipo: a.tipo,
    estado: a.estado,
    teatroTag: a.teatroTag,
    paisCodes: a.paisCodes,
    ocurridoDesde: a.ocurridoDesde,
    precisionTemporal: a.precisionTemporal,
    noticiasEnArchivo: (a.teatroTag ? conteos.get(a.teatroTag) : undefined) ?? null,
    ruta: `/nucleo?id=${encodeURIComponent(a.id)}`,
  }));
  return { hechos, generado: new Date().toISOString() };
});

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const veredicto = muro(`nucleo-acon:${claveCliente(req)}`, 30, 60_000);
  if (!veredicto.permitido) {
    return NextResponse.json(
      { ok: false, error: "Demasiadas peticiones — respira y vuelve en un minuto." },
      { status: 429 }
    );
  }

  try {
    // v476.17 · memoria corta (patrón lib/hoy/cache.ts): si el registro o la
    // base tienen prisa, se sirve lo último y se AVISA; el 503 queda solo
    // para cuando nunca hubo nada que servir.
    const { valor, caida, haceMs } = (await registroEnMemoria()) as {
      valor: { hechos: unknown[]; generado: string };
      caida: boolean;
      haceMs: number;
    };
    return NextResponse.json(
      caida
        ? {
            ok: true,
            total: valor.hechos.length,
            hechos: valor.hechos,
            generado: valor.generado,
            aviso: `El registro tardó; datos de hace ${Math.round(haceMs / 1000)} s.`,
            stale: true,
          }
        : {
            ok: true,
            total: valor.hechos.length,
            hechos: valor.hechos,
            generado: valor.generado,
          },
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "El registro de acontecimientos no responde" },
      { status: 503 }
    );
  }
}
