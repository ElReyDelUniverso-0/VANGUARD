import { createHash, timingSafeEqual } from "node:crypto";

// Configuración ausente/insegura: cerrado. Nunca aceptar secretos por URL.
export function autorizarCron(req: Request): { ok: true } | { ok: false; status: 401 | 503 } {
  const secret = process.env.CRON_SECRET?.trim();
  if (!secret || secret.length < 32) return { ok: false, status: 503 };
  const header = req.headers.get("authorization") ?? "";
  if (!header.startsWith("Bearer ") || header.length > 4096) return { ok: false, status: 401 };
  const digest = (s: string) => createHash("sha256").update(s).digest();
  return timingSafeEqual(digest(header.slice(7)), digest(secret)) ? { ok: true } : { ok: false, status: 401 };
}
