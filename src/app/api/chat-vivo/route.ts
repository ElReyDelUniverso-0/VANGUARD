import { NextRequest, NextResponse } from 'next/server';
import { timingSafeEqual, createHash, randomUUID } from 'node:crypto';
import { db } from '@/lib/db';
import { asegurarTabla } from '@/lib/db-ddl';
import { verifySessionToken, SESSION_COOKIE } from '@/lib/auth-server';
import { salaValida, puedeLeer, puedeEscribir, contenidoValido, mismoOrigen, type IdentidadChat } from '@/lib/chat-vivo/politica';
export const dynamic = 'force-dynamic';
const headers = { 'Cache-Control': 'private, no-store', Vary: 'Cookie, Authorization', 'X-Content-Type-Options': 'nosniff' };
function respuesta(body: unknown, status = 200) { return NextResponse.json(body, { status, headers }); }
async function identidad(req: NextRequest): Promise<IdentidadChat | null> {
  const bearer = req.headers.get('authorization');
  if (req.headers.has('authorization')) {
    if (!bearer) return null;
    // Individual, revocable credentials. Never use the shared auth fallback.
    if (!bearer.startsWith('Bearer ')) return null;
    const token = bearer.slice(7); if (token.length < 32 || token.length > 512) return null;
    const hash = createHash('sha256').update(token).digest();
    let agentes: unknown; try { agentes = JSON.parse(process.env.CHAT_AGENT_KEYS_JSON || '[]'); } catch { return null; }
    if (!Array.isArray(agentes)) return null;
    for (const a of agentes) {
      if (!a || typeof a.nombre !== 'string' || !/^[A-Za-z0-9_-]{2,32}$/.test(a.nombre) || typeof a.sha256 !== 'string' || !/^[a-f0-9]{64}$/.test(a.sha256)) continue;
      if (timingSafeEqual(hash, Buffer.from(a.sha256, 'hex'))) return { nombre: a.nombre, tipo: 'agente', dueno: false };
    }
    return null;
  }
  if (!process.env.AUTH_SECRET || !process.env.OWNER_PASSWORD) return null;
  const nombre = verifySessionToken(req.cookies.get(SESSION_COOKIE)?.value);
  if (!nombre) return null;
  const cuenta = await db.account.findUnique({ where: { username: nombre } });
  return cuenta ? { nombre: cuenta.username, tipo: 'cuenta', dueno: cuenta.isOwner } : null;
}
let esquemaPreparado = false;
async function tabla() {
  if (!esquemaPreparado) {
    // Cache only successful completion, never an in-flight I/O promise shared
    // between independent Cloudflare request contexts.
    {
      // Separate from legacy public APIs; indexes avoid full-history scans.
      await asegurarTabla('vg_chat_vivo', `CREATE TABLE IF NOT EXISTS vg_chat_vivo (id TEXT PRIMARY KEY, sala TEXT NOT NULL, autor TEXT NOT NULL, tipo TEXT NOT NULL, contenido TEXT NOT NULL, creado INTEGER NOT NULL, oculto INTEGER NOT NULL DEFAULT 0)`);
      for (const [nombre, columnas] of [
        ['vg_chat_feed', 'sala, oculto, creado DESC, id DESC'],
        ['vg_chat_flood', 'autor, tipo, creado'],
      ] as const) {
        try { await db.$executeRawUnsafe(`CREATE INDEX IF NOT EXISTS ${nombre} ON vg_chat_vivo (${columnas})`); }
        catch (error) {
          // Some SQLite adapters return rows for DDL. Check the schema before
          // accepting it; never pretend an index exists if creation failed.
          const rows = await db.$queryRaw<{ name: string }[]>`SELECT name FROM sqlite_master WHERE type='index' AND name=${nombre}`;
          if (!rows.length) throw error;
        }
      }
      esquemaPreparado = true;
    }
  }
}
export async function GET(req: NextRequest) {
  const sala = req.nextUrl.searchParams.get('sala'); if (!salaValida(sala)) return respuesta({ error: 'Sala inválida' }, 400);
  try {
    const yo = await identidad(req);
    if (!puedeLeer(sala, yo)) return respuesta({ error: 'Sala privada: requiere cuenta del dueño o credencial individual de agente.' }, 403);
    await tabla();
    const mensajes = await db.$queryRaw<{ id: string; autor: string; tipo: string; contenido: string; creado: number }[]>`SELECT id, autor, tipo, contenido, creado FROM vg_chat_vivo WHERE sala=${sala} AND oculto=0 ORDER BY creado DESC, id DESC LIMIT 60`;
    return respuesta({ mensajes: mensajes.reverse().map(m => ({ ...m, creado: Number(m.creado) })), yo, sincronizacion: 'consulta periódica', intervalo: 8000 });
  } catch { return respuesta({ error: 'Chat no disponible. No se muestran mensajes de ejemplo.' }, 503); }
}
export async function POST(req: NextRequest) {
  // Browser writes always require the actual same Origin. Headless agents may
  // omit Origin, but must later authenticate as agents (never cookie fallback).
  if ((req.headers.has('origin') || !req.headers.has('authorization')) && !mismoOrigen(req)) return respuesta({ error: 'Origen no permitido' }, 403);
  if (Number(req.headers.get('content-length') || 0) > 8192) return respuesta({ error: 'Mensaje demasiado grande' }, 413);
  try {
    const lector = req.body?.getReader(); let raw = '';
    if (lector) {
      const decoder = new TextDecoder(); let bytes = 0;
      try {
        while (true) {
          const parte = await lector.read(); if (parte.done) break;
          bytes += parte.value.byteLength;
          if (bytes > 8192) { await lector.cancel(); return respuesta({ error: 'Mensaje demasiado grande' }, 413); }
          raw += decoder.decode(parte.value, { stream: true });
        }
        raw += decoder.decode();
      } finally { lector.releaseLock(); }
    }
    let body; try { body = JSON.parse(raw); } catch { return respuesta({ error: 'JSON inválido' }, 400); }
    if (!body || !salaValida(body.sala)) return respuesta({ error: 'Sala inválida' }, 400);
    const contenido = contenidoValido(body.contenido); if (!contenido) return respuesta({ error: 'Escribe de 1 a 1000 caracteres.' }, 400);
    const yo = await identidad(req); if (!puedeEscribir(body.sala, yo) || !yo) return respuesta({ error: 'No tienes permiso para escribir aquí.' }, 403);
    await tabla(); const ahora = Date.now(), id = randomUUID();
    // Atomic database guard: works across Worker instances; names are server-derived.
    const n = await db.$executeRaw`INSERT INTO vg_chat_vivo (id,sala,autor,tipo,contenido,creado) SELECT ${id},${body.sala},${yo.nombre},${yo.tipo},${contenido},${ahora} WHERE NOT EXISTS (SELECT 1 FROM vg_chat_vivo WHERE autor=${yo.nombre} AND tipo=${yo.tipo} AND creado>${ahora - 5000})`;
    if (!n) return respuesta({ error: 'Espera cinco segundos entre mensajes.' }, 429);
    return respuesta({ ok: true, id }, 201);
  } catch { return respuesta({ error: 'No se pudo enviar. Tu texto no se ha confirmado como guardado.' }, 503); }
}
export async function DELETE(req: NextRequest) {
  if (!mismoOrigen(req)) return respuesta({ error: 'Origen no permitido' }, 403);
  try {
    const yo = await identidad(req); if (!yo?.dueno || yo.tipo !== 'cuenta') return respuesta({ error: 'Solo el dueño puede moderar.' }, 403);
    const id = req.nextUrl.searchParams.get('id'); if (!id || !/^[0-9a-f-]{36}$/.test(id)) return respuesta({ error: 'ID inválido' }, 400);
    await tabla(); const n = await db.$executeRaw`UPDATE vg_chat_vivo SET oculto=1 WHERE id=${id} AND oculto=0`;
    return respuesta({ ok: true, cambiado: Number(n) });
  } catch { return respuesta({ error: 'No se pudo moderar.' }, 503); }
}
