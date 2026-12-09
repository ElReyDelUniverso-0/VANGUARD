import { NextRequest } from "next/server";
import { db } from "@/lib/db";
import { CONTRIB_REWARDS, MOD_REWARD } from "@/lib/rewards";
import { upsertProfile, notify } from "@/lib/contrib-server";
import { muro, claveCliente } from "@/lib/fortaleza";
import { exigirModeracion, leerObjetoJson, privado } from "@/lib/servidor/acceso";

// Autoridad: sesión de dueño, rol asignado por administración o clave privada.
// El alias y las 500 aprobaciones no son credenciales de moderación.
export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const limite = muro(`contrib-mod:${claveCliente(req)}`, 10, 60_000);
  if (!limite.permitido) return privado({ error: "Demasiadas acciones. Inténtalo más tarde." }, 429);
  const acceso = await exigirModeracion(req);
  if (!acceso.ok) return acceso.respuesta;
  const lectura = await leerObjetoJson(req);
  if (!lectura.ok) return lectura.respuesta;
  const body = lectura.valor;
  const { id } = await params;
  if (!/^[A-Za-z0-9_-]{1,64}$/.test(id)) return privado({ error: "Identificador no válido." }, 400);
  const action = String(body.action || "");
  const moderator = acceso.actor;
  const isAdmin = acceso.admin;
  if (!["aprobar", "rechazar", "badge"].includes(action)) return privado({ error: "Acción desconocida." }, 400);
  if (!isAdmin && (action === "badge" || Number(body.bonus ?? 0) !== 0)) return privado({ error: "Solo la administración concede bonus o badges." }, 403);
  try {
  const item = await db.contribution.findUnique({ where: { id } });
  if (!item) return privado({ error: "Contribución no encontrada." }, 404);

  if (action === "aprobar") {
    if (item.status === "aprobado") return privado({ item });
    const base = CONTRIB_REWARDS[item.type]?.coins ?? 10;
    const bonus = Math.max(0, Math.min(1000, parseInt(String(body?.bonus ?? 0), 10) || 0));
    const total = base + bonus;
    await db.contribution.update({
      where: { id },
      data: { status: "aprobado", rewardCoins: total, reviewedBy: moderator },
    });
    const profile = await upsertProfile(item.author, item.country);
    await db.contributorProfile.update({
      where: { alias: item.author },
      data: { approved: { increment: 1 }, pending: Math.max(0, profile.pending - 1), coinsEarned: { increment: total } },
    });
    await notify(item.author, `Tu ${CONTRIB_REWARDS[item.type]?.label.toLowerCase() ?? "contribución"} fue ${CONTRIB_REWARDS[item.type]?.past ?? "aprobada"} 🎉 +${total} monedas`, bonus > 0 ? `Incluye un bonus especial de +${bonus} del administrador.` : "Gracias por construir VANGUARD.", contribIcon(item.type));
    // paga al moderador
    const _modProfile = await upsertProfile(moderator);
    await db.contributorProfile.update({ where: { alias: moderator }, data: { coinsEarned: { increment: MOD_REWARD } } });
    await notify(moderator, `Moderaste un contenido ✅ +${MOD_REWARD} monedas`, `Revisaste "${item.title.slice(0, 60)}".`, "🛡️");
    return privado({ item: await db.contribution.findUnique({ where: { id } }), rewarded: total });
  }

  if (action === "rechazar") {
    const reason = String(body?.reason || "No cumple las normas").slice(0, 200);
    await db.contribution.update({ where: { id }, data: { status: "rechazado", rejectReason: reason, reviewedBy: moderator } });
    const profile = await upsertProfile(item.author);
    await db.contributorProfile.update({ where: { alias: item.author }, data: { pending: Math.max(0, profile.pending - 1) } });
    await notify(item.author, `Tu ${item.type} fue rechazada ❌`, `Motivo: ${reason}`, "❌");
    return privado({ item: await db.contribution.findUnique({ where: { id } }) });
  }

  if (action === "badge") {
    if (!isAdmin) return privado({ error: "Solo el administrador puede otorgar badges" }, 403);
    // badge especial manual (ej. "Reportero Verificado")
    const badge = String(body?.badge || "").slice(0, 30);
    if (!badge) return privado({ error: "Falta badge" }, 400);
    const profile = await upsertProfile(item.author);
    if (!profile.badges.includes(badge)) {
      await db.contributorProfile.update({ where: { alias: item.author }, data: { badges: (profile.badges + badge + ",").slice(0, 200) } });
    }
    await notify(item.author, `Nuevo badge: ${badge} 🏅`, "El administrador te ha otorgado un badge especial.", "🏅");
    return privado({ ok: true });
  }

  return privado({ error: "Acción desconocida." }, 400);
  } catch { return privado({ error: "No se pudo completar la moderación. Comprueba el estado antes de reintentar." }, 503); }
}

function contribIcon(type: string) {
  return CONTRIB_REWARDS[type]?.icon ?? "✅";
}
