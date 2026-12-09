import { NextResponse } from "next/server";
import { createHash, timingSafeEqual } from "node:crypto";
import { db } from "@/lib/db";
import { authConfigurada, verifySessionToken, SESSION_COOKIE, SESSION_DAYS } from "@/lib/auth-server";

export const privado = (datos: unknown, status = 200) => NextResponse.json(datos, {
  status, headers: { "Cache-Control": "no-store, private", "Vary": "Cookie, X-Vanguard-Admin-Key" },
});
export function origenDeEscritura(req: Request): Response | null {
  if (["GET", "HEAD", "OPTIONS"].includes(req.method)) return null;
  if (req.headers.get("sec-fetch-site") === "cross-site") return privado({ error: "Origen no autorizado." }, 403);
  const origin = req.headers.get("origin");
  if (origin) {
    try {
      const permitido = new URL(req.url).origin;
      const configurado = process.env.NEXT_PUBLIC_SITE_URL ? new URL(process.env.NEXT_PUBLIC_SITE_URL).origin : null;
      if (origin !== permitido && origin !== configurado) return privado({ error: "Origen no autorizado." }, 403);
    } catch { return privado({ error: "Origen no autorizado." }, 403); }
  }
  return null;
}

export type CuentaSesion = { id: string; username: string; isOwner: boolean; createdAt: Date };
export type AccesoSesion = { ok: true; cuenta: CuentaSesion } | { ok: false; respuesta: Response };

export async function exigirSesion(req: Request): Promise<AccesoSesion> {
  const origen = origenDeEscritura(req);
  if (origen) return { ok: false, respuesta: origen };
  if (!authConfigurada()) return { ok: false, respuesta: privado({ error: "Autenticación no configurada de forma segura." }, 503) };
  let token: string | null = null;
  try {
    const pares = (req.headers.get("cookie") ?? "").split(";").map((x) => x.trim()).filter((x) => x.startsWith(`${SESSION_COOKIE}=`));
    if (pares.length === 1) token = decodeURIComponent(pares[0].slice(SESSION_COOKIE.length + 1));
  } catch { /* Cookie inválida: no es una identidad. */ }
  const username = verifySessionToken(token);
  if (!username) return { ok: false, respuesta: privado({ error: "Inicia sesión para esta operación." }, 401) };
  try {
    const cuenta = await db.account.findUnique({ where: { username }, select: { id: true, username: true, isOwner: true, createdAt: true } });
    if (!cuenta) return { ok: false, respuesta: privado({ error: "Sesión no válida." }, 401) };
    // El formato actual firma tokens con duración fija. Un token previo a una cuenta
    // recreada con el mismo nombre no debe apropiarse de la nueva identidad.
    const emitida = Number(token!.split(".")[1]) - SESSION_DAYS * 86400_000;
    if (new Date(cuenta.createdAt).getTime() > emitida + 1000) return { ok: false, respuesta: privado({ error: "Vuelve a iniciar sesión." }, 401) };
    return { ok: true, cuenta };
  } catch { return { ok: false, respuesta: privado({ error: "No se pudo comprobar la sesión. Inténtalo más tarde." }, 503) }; }
}

/** Clave administrativa privada, solo por cabecera; nunca en URL ni alias. */
export function claveAdministrativa(req: Request): boolean {
  const esperada = process.env.VANGUARD_ADMIN_KEY?.trim() ?? "";
  const candidata = req.headers.get("x-vanguard-admin-key") ?? "";
  if (esperada.length < 32 || candidata.length > 4096 || !candidata) return false;
  const hash = (x: string) => createHash("sha256").update(x).digest();
  return timingSafeEqual(hash(candidata), hash(esperada));
}

export type AccesoModeracion = { ok: true; actor: string; admin: boolean } | { ok: false; respuesta: Response };
export async function exigirModeracion(req: Request): Promise<AccesoModeracion> {
  const origen = origenDeEscritura(req);
  if (origen) return { ok: false, respuesta: origen };
  if (claveAdministrativa(req)) return { ok: true, actor: "@ADMIN_API", admin: true };
  const sesion = await exigirSesion(req);
  if (!sesion.ok) return sesion;
  if (sesion.cuenta.isOwner) return { ok: true, actor: sesion.cuenta.username, admin: true };
  try {
    const roles = await db.$queryRawUnsafe<{ rol: string }[]>("SELECT rol FROM CreadorRol WHERE alias = ?", sesion.cuenta.username);
    if (roles[0]?.rol === "moderador") return { ok: true, actor: sesion.cuenta.username, admin: false };
  } catch { /* Sin rol explícito comprobable, no se concede moderación. */ }
  return { ok: false, respuesta: privado({ error: "Se necesita un rol de moderación asignado por la administración." }, 403) };
}

export type ObjetoJson = { ok: true; valor: Record<string, unknown> } | { ok: false; respuesta: Response };
export async function leerObjetoJson(req: Request, limite = 16_384): Promise<ObjetoJson> {
  if (req.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !== "application/json") {
    return { ok: false, respuesta: privado({ error: "Se requiere application/json." }, 415) };
  }
  const longitud = req.headers.get("content-length");
  if (longitud !== null && (!/^\d+$/.test(longitud) || Number(longitud) > limite)) {
    return { ok: false, respuesta: privado({ error: "Cuerpo demasiado grande o longitud inválida." }, 413) };
  }
  if (!req.body || req.bodyUsed) return { ok: false, respuesta: privado({ error: "JSON no válido." }, 400) };
  const reader = req.body.getReader();
  try {
    const partes: Uint8Array[] = []; let bytes = 0;
    while (true) {
      const { done, value } = await reader.read(); if (done) break;
      bytes += value.byteLength;
      if (bytes > limite) { await reader.cancel(); return { ok: false, respuesta: privado({ error: "Cuerpo demasiado grande." }, 413) }; }
      partes.push(value);
    }
    const total = new Uint8Array(bytes); let offset = 0;
    for (const p of partes) { total.set(p, offset); offset += p.byteLength; }
    const valor: unknown = JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(total));
    if (!valor || typeof valor !== "object" || Array.isArray(valor)) throw new Error("No es objeto");
    return { ok: true, valor: valor as Record<string, unknown> };
  } catch { return { ok: false, respuesta: privado({ error: "JSON no válido." }, 400) }; }
  finally { reader.releaseLock(); }
}
