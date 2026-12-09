import { db } from "@/lib/db";
import { exigirSesion, leerObjetoJson, privado } from "@/lib/servidor/acceso";

// Bandeja privada: la identidad viene de la sesión, nunca del alias solicitado.
export async function GET(req: Request) {
  const acceso = await exigirSesion(req);
  if (!acceso.ok) return acceso.respuesta;
  const alias = acceso.cuenta.username;
  const pedida = new URL(req.url).searchParams.get("alias");
  if (pedida !== null && pedida !== alias) return privado({ error: "No puedes abrir otra bandeja." }, 403);
  try {
    const [items, unread] = await Promise.all([
      db.contribNotification.findMany({ where: { alias }, orderBy: { createdAt: "desc" }, take: 30,
        select: { id: true, title: true, body: true, icon: true, read: true, createdAt: true } }),
      db.contribNotification.count({ where: { alias, read: false } }),
    ]);
    return privado({ items, unread });
  } catch { return privado({ error: "No se pudo consultar tu bandeja. Inténtalo más tarde." }, 503); }
}

export async function POST(req: Request) {
  const acceso = await exigirSesion(req);
  if (!acceso.ok) return acceso.respuesta;
  const lectura = await leerObjetoJson(req, 4096);
  if (!lectura.ok) return lectura.respuesta;
  const body = lectura.valor;
  const alias = acceso.cuenta.username;
  if (body.alias !== undefined && body.alias !== alias) return privado({ error: "No puedes modificar otra bandeja." }, 403);
  if (body.action !== "read-all" && body.action !== "read") return privado({ error: "Acción desconocida." }, 400);
  const id = body.id;
  if (body.action === "read" && (typeof id !== "string" || !/^[A-Za-z0-9_-]{1,64}$/.test(id))) return privado({ error: "Identificador no válido." }, 400);
  try {
    if (body.action === "read-all") {
      await db.contribNotification.updateMany({ where: { alias, read: false }, data: { read: true } });
    } else {
      // Filtrar id Y propietario en la escritura, sin comprobar uno y cambiar otro.
      const cambio = await db.contribNotification.updateMany({ where: { id: id as string, alias }, data: { read: true } });
      if (!cambio.count) return privado({ error: "Notificación no encontrada." }, 404);
    }
    return privado({ ok: true });
  } catch { return privado({ error: "No se pudo actualizar tu bandeja." }, 503); }
}
