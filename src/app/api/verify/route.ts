import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { muro, claveCliente } from "@/lib/fortaleza";
import { sesionDuenoReq } from "@/lib/auth-server";
import { recordVerifyResult, upsertProfile, notify } from "@/lib/contrib-server";
import { memoValor } from "@/lib/sistema/memo-valor";

// v476.42 · la lista de verificaciones, cacheada 30 s por isolate (valor, nunca promesa).
const itemsEnMemoria = memoValor(
  () =>
    db.newsVerify.findMany({
      orderBy: [{ resolved: "asc" }, { createdAt: "desc" }],
      take: 20,
      include: { votes: true },
    }),
  30 * 1000,
);

// GET /api/verify — cola de noticias a verificar (no resueltas primero)
export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const voter = (searchParams.get("voter") || "").slice(0, 24);
  // v476.17 nació con memoria corta; v476.42 corrige el error de fondo: la memoria
  // estaba DENTRO del handler, así que se creaba vacía en cada petición y NUNCA
  // acertaba — el muro de verificaciones se leía entero cada vez. Ahora vive en el
  // módulo (una por isolate) y guarda el VALOR 30 s, nunca la promesa.
  // El perfil del votante es una fila y viaja siempre fresco.
  try {
    const items = await itemsEnMemoria();
    const profile = voter ? await db.contributorProfile.findUnique({ where: { alias: voter } }).catch(() => null) : null;
    const accuracy = profile && profile.verifTotal > 0 ? Math.round((profile.verifHits / profile.verifTotal) * 100) : null;
    return NextResponse.json({ items, accuracy, elite: profile?.badges.includes("elite") ?? false });
  } catch {
    return NextResponse.json(
      { items: [], accuracy: null, elite: false, aviso: "la base no respondió y no hay memoria previa", stale: true },
      { status: 503 }
    );
  }
}

// POST /api/verify — votar si una noticia es real/falsa/dudosa/no-sé
// 10 usuarios verifican; el 70%+ decide; los que aciertan ganan +10 (x2 para elite).
export async function POST(req: Request) {
  // MURO v204 — 20 verificaciones por IP y minuto (cada acierto paga monedas:
  // sin muro era una granja de monedas para un guion)
  // v207.0 INFINITO: la sesión del DUEÑO cruza los muros
  const veredictoMuro = sesionDuenoReq(req)
    ? { permitido: true, espera: 0 }
    : muro(`verify:${claveCliente(req)}`, 20, 60_000);
  if (!veredictoMuro.permitido) {
    return NextResponse.json({ error: "Demasiadas verificaciones seguidas" }, { status: 429 });
  }
  const body = await req.json().catch(() => null);
  const newsId = String(body?.newsId || "");
  const voter = String(body?.voter || "").slice(0, 24);
  const verdict = String(body?.verdict || "");
  if (!newsId || !voter || !["real", "falsa", "dudosa", "nose"].includes(verdict)) {
    return NextResponse.json({ error: "Voto inválido" }, { status: 400 });
  }
  const news = await db.newsVerify.findUnique({ where: { id: newsId }, include: { votes: true } });
  if (!news) return NextResponse.json({ error: "Noticia no encontrada" }, { status: 404 });
  if (news.votes.some((v) => v.voter === voter)) {
    return NextResponse.json({ error: "Ya verificaste esta noticia" }, { status: 409 });
  }

  await db.newsVerifyVote.create({ data: { newsId, voter, verdict } });
  let resolved = false;
  let correct = false;

  const fresh = await db.newsVerify.findUnique({ where: { id: newsId }, include: { votes: true } });
  const total = fresh!.votes.length;

  // resolución al llegar a 10 votos (o mayoría clara de 7+)
  if (total >= 10 || (total >= 7 && maxShare(fresh!.votes.map((v) => v.verdict)) >= 0.7)) {
    const tally: Record<string, number> = {};
    for (const v of fresh!.votes) tally[v.verdict] = (tally[v.verdict] || 0) + 1;
    const winner = Object.entries(tally).sort((a, b) => b[1] - a[1])[0][0];
    const truth = news.truth || winner; // si hay ground truth sembrada, se usa
    await db.newsVerify.update({ where: { id: newsId }, data: { resolved: true, truth } });
    resolved = true;
    // pagar aciertos
    for (const v of fresh!.votes) {
      const hit = v.verdict === truth;
      const profile = await upsertProfile(v.voter);
      const elite = profile.badges.includes("elite");
      const coins = hit ? (elite ? 20 : 10) : v.verdict === "dudosa" ? 5 : v.verdict === "nose" ? 2 : 0;
      if (coins > 0) {
        await db.contributorProfile.update({ where: { alias: v.voter }, data: { coinsEarned: { increment: coins } } });
      }
      await recordVerifyResult(v.voter, hit);
      if (hit) {
        await notify(v.voter, "Verificación correcta ✅ +10 monedas", `"${news.headline.slice(0, 70)}" era ${truth.toUpperCase()}.`, "✅");
      }
      if (v.voter === voter) correct = hit;
    }
  }

  // su propio voto entra en la lista ya, no dentro de 30 s
  itemsEnMemoria.olvidar();
  return NextResponse.json({ ok: true, resolved, correct });
}

function maxShare(arr: string[]): number {
  const tally: Record<string, number> = {};
  for (const a of arr) tally[a] = (tally[a] || 0) + 1;
  return Math.max(0, ...Object.values(tally)) / arr.length;
}
