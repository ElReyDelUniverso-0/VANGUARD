import type { Metadata } from "next";
import { db } from "@/lib/db";
import { desdePaquete } from "@/lib/estudio/publicar";
import type { Mundo } from "@/lib/estudio/modelo";
import { MundoPublicado } from "@/components/estudio/mundo-publicado";

// v474.0 EL ESTUDIO — la puerta de un mundo publicado.
// ISR: un minuto. Si el mundo no existe o no está aprobado, 404 honesto.
// v474.2 · por la misma medición que la galería: en este Worker el ISR
// sirve «STALE» sin regenerar, y una ficha congelada no se enteraría de que
// el mundo fue retirado. Una fila por visita: barato y verdadero.
export const dynamic = "force-dynamic";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  try {
    const fila = await db.ugcItem.findFirst({
      where: { id: id.slice(0, 40), kind: "mundo", status: "APROBADO" },
      select: { title: true, summary: true },
    });
    if (fila) {
      return {
        title: `${fila.title} — mundo de Vanguard`,
        description: fila.summary.slice(0, 160),
        alternates: { canonical: `/estudio/mundo/${id}` },
      };
    }
  } catch {
    /* sin base: metadatos genéricos */
  }
  return { title: "Mundo — El Estudio de Vanguard", robots: { index: false } };
}

export default async function MundoPage({ params }: Props) {
  const { id } = await params;
  let autor = "";
  let mundo: Mundo | null = null;
  try {
    const fila = await db.ugcItem.findFirst({
      where: { id: id.slice(0, 40), kind: "mundo", status: "APROBADO" },
      select: { author: true, specs: true },
    });
    if (fila) {
      autor = fila.author;
      mundo = desdePaquete(fila.specs);
    }
  } catch {
    mundo = null;
  }

  if (!mundo) {
    return (
      <main className="vg-est">
        <div className="vg-est-galeria">
          <h1 className="vg-est-h1">Ese mundo no está <span>·</span> 404</h1>
          <p className="vg-est-sub">
            Puede que no exista, que su autor lo haya retirado o que siga en revisión. La galería sí está abierta.
          </p>
          <a className="vg-est-btn principal" href="/estudio/galeria">Ir a la galería →</a>
        </div>
      </main>
    );
  }

  return (
    <main>
      <MundoPublicado mundo={mundo} autor={autor} itemId={id} />
    </main>
  );
}
