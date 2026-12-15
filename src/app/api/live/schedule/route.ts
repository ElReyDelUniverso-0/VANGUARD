import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { memoriaCorta } from "@/lib/sistema/memoria";

// v476.17 · memoria corta: la programación cambia despacio; si D1 tiene
// prisa se sirve la última y se AVISA (patrón lib/hoy/cache.ts).
const programacion = memoriaCorta(
  () => db.streamSchedule.findMany({ orderBy: { scheduledAt: "asc" }, take: 30 }),
  60 * 1000,
);

// GET /api/live/schedule — programación de streams (próximos primero)
export async function GET() {
  try {
    const { valor: items, caida, haceMs } = await programacion();
    return NextResponse.json(caida ? { items, aviso: `la base tardó; programación de hace ${Math.round(haceMs / 1000)} s`, stale: true } : { items });
  } catch {
    return NextResponse.json({ items: [], aviso: "la base no respondió y no hay memoria previa", stale: true }, { status: 503 });
  }
}

// POST /api/live/schedule — programar un stream futuro
export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  if (!body?.title || !body?.host || !body?.scheduledAt) {
    return NextResponse.json({ error: "Faltan título, host o fecha" }, { status: 400 });
  }
  const when = new Date(body.scheduledAt);
  if (isNaN(when.getTime())) return NextResponse.json({ error: "Fecha inválida" }, { status: 400 });
  try {
    const item = await db.streamSchedule.create({
      data: {
        title: String(body.title).slice(0, 140),
        host: String(body.host).slice(0, 24),
        category: String(body.category || "analisis").slice(0, 24),
        description: String(body.description || "").slice(0, 300),
        scheduledAt: when,
      },
    });
    return NextResponse.json({ item });
  } catch {
    return NextResponse.json({ error: "La base no aceptó la programación — inténtalo otra vez." }, { status: 503 });
  }
}
