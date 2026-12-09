// Vanguard v15 — Autenticación de cuentas (SOLO SERVIDOR).
// scrypt para contraseñas, cookie de sesión firmada con HMAC-SHA256,
// y cuenta del PROPIETARIO (DUENO) con acceso total pre-creada.
// Sin credenciales públicas de reserva. La firma requiere AUTH_SECRET (32+ caracteres).
// La cuenta propietaria solo se habilita con OWNER_PASSWORD en el servidor.
import { scryptSync, randomBytes, timingSafeEqual, createHmac } from "crypto";
import { db } from "@/lib/db";

const SECRET = process.env.AUTH_SECRET?.trim() ?? "";
export const SESSION_COOKIE = "vg_session";
export const SESSION_DAYS = 30;
export const OWNER_USERNAME = "DUENO";
export const OWNER_PASSWORD = process.env.OWNER_PASSWORD ?? "";
export function authConfigurada(): boolean { return SECRET.length >= 32; }
function secretoFirma(): string {
  if (!authConfigurada()) throw new Error("Autenticación no configurada de forma segura.");
  return SECRET;
}

// ====== contraseñas ======
export function hashPassword(password: string): string {
  const salt = randomBytes(16).toString("hex");
  const hash = scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

export function verifyPassword(password: string, stored: string): boolean {
  try {
    if (typeof password !== "string" || typeof stored !== "string") return false;
    const [salt, hash, extra] = stored.split(":");
    if (extra !== undefined || !/^[a-f0-9]{32}$/.test(salt ?? "") || !/^[a-f0-9]{128}$/.test(hash ?? "")) return false;
    const candidate = scryptSync(password, salt, 64);
    const expected = Buffer.from(hash, "hex");
    return timingSafeEqual(candidate, expected);
  } catch { return false; }
}

// ====== token de sesión: username.exp.firma ======
function sign(payload: string): string {
  return createHmac("sha256", secretoFirma()).update(payload).digest("hex").slice(0, 32);
}

export function createSessionToken(username: string): string {
  const exp = Date.now() + SESSION_DAYS * 24 * 3600 * 1000;
  const payload = `${username}.${exp}`;
  return `${payload}.${sign(payload)}`;
}

export function verifySessionToken(token: string | undefined | null): string | null {
  if (!authConfigurada() || typeof token !== "string" || !token) return null;
  const parts = token.split(".");
  if (parts.length !== 3) return null;
  const [username, expStr, sig] = parts;
  if (!/^[A-Z0-9_]{3,16}$/.test(username) || !/^[a-f0-9]{32}$/.test(sig)) return null;
  if (username === OWNER_USERNAME && !OWNER_PASSWORD.trim()) return null;
  const payload = `${username}.${expStr}`;
  // v204 EL ESCUDO: comparación en tiempo constante — la firma es un secreto
  const esperada = Buffer.from(sign(payload), "hex");
  const recibida = Buffer.from(sig, "hex");
  if (recibida.length !== esperada.length || !timingSafeEqual(recibida, esperada)) return null;
  const exp = Number(expStr);
  if (!Number.isFinite(exp) || exp < Date.now()) return null;
  return username;
}

// v204 EL ESCUDO — firma de acción de borrado: el servidor puede verificar un
// permiso de eliminar SIN guardar nada en la base (HMAC con el secreto de
// sesión). La recibe el cliente al publicar y la presenta al borrar.
export function firmaBorrado(ref: string): string {
  return createHmac("sha256", secretoFirma()).update(`accion-borrar:${ref}`).digest("hex").slice(0, 32);
}

export function sessionCookieOptions() {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production", // v204: solo viaja por HTTPS en producción
    path: "/",
    maxAge: SESSION_DAYS * 24 * 3600,
  };
}

// ====== validación de nombre de cuenta ======
const RESERVED = new Set(["DUENO", "ADMIN", "SISTEMA", "VANGUARD"]);
export function validateUsername(username: string): string | null {
  if (!/^[A-Z0-9_]{3,16}$/.test(username)) {
    return "El nombre debe tener 3-16 caracteres (letras, números o _).";
  }
  if (RESERVED.has(username)) return "Ese nombre está reservado.";
  return null;
}

export function validatePassword(password: string): string | null {
  if (typeof password !== "string" || password.length < 4 || password.length > 64) {
    return "La contraseña debe tener entre 4 y 64 caracteres.";
  }
  return null;
}

// ====== cuenta del propietario (se crea sola la primera vez) ======
export async function ensureOwnerAccount() {
  // Las cuentas normales no necesitan aprovisionar un administrador.
  if (!authConfigurada() || !OWNER_PASSWORD.trim()) return null;
  const existing = await db.account.findUnique({ where: { username: OWNER_USERNAME } });
  if (existing) {
    if (!verifyPassword(OWNER_PASSWORD, existing.passHash)) {
      // Fallo al rotar: propagar. Nunca devolver la credencial antigua como válida.
      return await db.account.update({ where: { username: OWNER_USERNAME }, data: { passHash: hashPassword(OWNER_PASSWORD) } });
    }
    return existing;
  }
  return await db.account.create({ data: { username: OWNER_USERNAME, passHash: hashPassword(OWNER_PASSWORD), isOwner: true } });
}

export interface AccountPublic {
  username: string;
  isOwner: boolean;
  // v214.0 LA PUERTA — el modo elegido en el ritual ("" = aún sin elegir)
  modo: string;
}

export function publicAccount(a: { username: string; isOwner: boolean; modo?: string }): AccountPublic {
  return { username: a.username, isOwner: a.isOwner, modo: a.modo ?? "" };
}

// v207.0 INFINITO — EL DUEÑO ES ILIMITADO: la sesión firmada del propietario
// cruza los muros anti-flood (los muros existen para el spam, no para su rey).
// Acepta Request normal (lee la cabecera cookie) y NextRequest (req.cookies).
export function sesionDuenoReq(req: Request): boolean {
  try {
    const viaObjeto = (req as Request & { cookies?: { get?: (n: string) => { value?: string } | undefined } }).cookies;
    const cruda = viaObjeto?.get?.(SESSION_COOKIE)?.value;
    const token =
      cruda ??
      (req.headers
        .get("cookie")
        ?.split(";")
        .map((c) => c.trim())
        .find((c) => c.startsWith(`${SESSION_COOKIE}=`))
        ?.slice(SESSION_COOKIE.length + 1) ??
        undefined);
    if (!token) return false;
    return verifySessionToken(decodeURIComponent(token)) === OWNER_USERNAME;
  } catch {
    return false;
  }
}
