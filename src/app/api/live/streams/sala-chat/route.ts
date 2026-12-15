import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { memoriaCorta } from "@/lib/sistema/memoria";

// Chat lateral GLOBAL de la sala de medios oficiales.
// Usa un stream virtual con id fijo "sala-chat" (cumple la FK de LiveChatMessage).
async function ensureSala() {
  await db.liveStream.upsert({
    where: { id: "sala-chat" },
    update: {},
    create: {
      id: "sala-chat",
      title: "SALA GLOBAL EN VIVO — Medios Oficiales",
      category: "noticias",
      streamerName: "VANGUARD",
      country: "un",
      status: "live",
    },
  });
}

// v476.17 · memoria corta (patrón de lib/hoy/cache.ts): si D1 tiene prisa,
// se sirve lo último y se AVISA; jamás un 500 vacío en silencio.
const ultimosMensajes = memoriaCorta(
  async () => {
    const messages = await db.liveChatMessage.findMany({
      where: { streamId: "sala-chat" },
      orderBy: { createdAt: "desc" },
      take: 60,
    });
    return messages.reverse();
  },
  30 * 1000,
);

// GET /api/live/streams/sala-chat — últimos 60 mensajes de la sala global
export async function GET() {
  try {
    const { valor: messages, caida, haceMs } = await ultimosMensajes();
    return NextResponse.json(caida ? { messages, aviso: `la base tardó; mensajes de hace ${Math.round(haceMs / 1000)} s`, stale: true } : { messages });
  } catch {
    return NextResponse.json({ messages: [], aviso: "la base no respondió y no hay memoria previa", stale: true }, { status: 503 });
  }
}

// POST /api/live/streams/sala-chat — publicar en el chat de la sala
export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  if (!body?.content) return NextResponse.json({ error: "Mensaje vacío" }, { status: 400 });
  try {
    await ensureSala();
    const msg = await db.liveChatMessage.create({
      data: {
        streamId: "sala-chat",
        author: String(body.author || "Anónimo").slice(0, 24),
        country: String(body.country || "us").slice(0, 2).toLowerCase(),
        content: String(body.content).slice(0, 300),
        kind: "chat",
      },
    });
    return NextResponse.json({ message: msg });
  } catch {
    return NextResponse.json({ error: "La base no aceptó el mensaje — inténtalo otra vez." }, { status: 503 });
  }
}
