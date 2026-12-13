import type { Metadata } from "next";
import Link from "next/link";
import { db } from "@/lib/db";
import { desdePaquete } from "@/lib/estudio/publicar";
import { NOMBRE_TERRENO } from "@/lib/estudio/terreno";
import { MiniMundo } from "@/components/estudio/mini-mundo";
import "@/components/estudio/estudio.css";

// v474.0 EL ESTUDIO — LA GALERÍA: los mundos que la gente publicó.
// Lee de la comunidad que ya existe (UgcItem, kind="mundo"), sin tablas
// nuevas.
//
// v474.2 · MEDIDO, NO SUPUESTO: con `revalidate = 60` esta página servía la
// foto del build PARA SIEMPRE. Se publicó un mundo a las 18:12 y cinco
// minutos después la galería seguía diciendo «Todavía no hay mundos»; la
// cabecera lo confesaba: `x-nextjs-cache: STALE` con `x-nextjs-stale-time:
// 300` y sin regeneración detrás (en este Worker el ISR no tiene almacén
// incremental que reescribir). Una galería vacía para siempre es una mentira
// de la casa, así que aquí se paga el precio: una lectura indexada de D1 de
// como mucho 36 filas por visita, sin caché de página. El coste de CPU es de
// milisegundos; el coste de mentir, la casa entera.
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Galería de mundos — El Estudio de Vanguard",
  description: "Los mundos creados por la gente de Vanguard: ábrelos, juega y remézclalos.",
  alternates: { canonical: "/estudio/galeria" },
};

type Fila = {
  id: string;
  title: string;
  author: string;
  summary: string;
  specs: string;
  createdAt: Date;
};

export default async function GaleriaMundos() {
  let filas: Fila[] = [];
  try {
    filas = await db.ugcItem.findMany({
      where: { kind: "mundo", status: "APROBADO" },
      orderBy: { createdAt: "desc" },
      take: 36,
      select: { id: true, title: true, author: true, summary: true, specs: true, createdAt: true },
    });
  } catch {
    filas = [];
  }

  const mundos = filas
    .map((f) => ({ ...f, mundo: desdePaquete(f.specs) }))
    .filter((f): f is Fila & { mundo: NonNullable<ReturnType<typeof desdePaquete>> } => f.mundo !== null);

  return (
    <main className="vg-est">
      <div className="vg-est-galeria">
        <div className="vg-est-marca">VANGUARD<small>GALERÍA DE MUNDOS</small></div>
        <h1 className="vg-est-h1">Mundos de la casa <span>·</span> {mundos.length}</h1>
        <p className="vg-est-sub">
          Cada mundo lo hizo alguien con el Estudio. Se abre en el reproductor de la casa —sin código del autor, sin red— y se
          puede remezclar: la copia es tuya, el original no se toca.
        </p>

        {mundos.length === 0 && (
          <div className="vg-est-tarjeta">
            <p className="vg-est-nota">
              Todavía no hay mundos publicados. Sé el primero: abre el Estudio, elige una plantilla y publica en tres minutos.
            </p>
            <Link className="vg-est-btn principal" href="/estudio">Abrir el Estudio →</Link>
          </div>
        )}

        <div className="vg-est-grid-obras">
          {mundos.map((m) => (
            <article className="vg-est-obra" key={m.id}>
              <MiniMundo mundo={m.mundo} />
              <div className="cuerpo">
                <h3>{m.title}</h3>
                <p>
                  {m.author} · {NOMBRE_TERRENO[m.mundo.tema.terreno]} · {m.mundo.objetos.length} obj · {m.mundo.reglas.length} reglas
                </p>
                <div className="vg-est-fila" style={{ marginTop: 8, justifyContent: "space-between" }}>
                  <Link href={`/estudio/mundo/${m.id}`}>Abrir mundo →</Link>
                  <span className="vg-est-nota">{new Date(m.createdAt).toLocaleDateString()}</span>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="vg-est-fila" style={{ marginTop: 18, flexWrap: "wrap" }}>
          <Link className="vg-est-btn principal" href="/estudio">Crear mi mundo →</Link>
          <Link className="vg-est-btn" href="/nucleo">El Núcleo</Link>
        </div>
      </div>
    </main>
  );
}
