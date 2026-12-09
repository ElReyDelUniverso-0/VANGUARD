// Consulta de código publicado en el repositorio. SOLO LECTURA.
// Una versión en Git NO demuestra que un despliegue haya terminado.
// El despliegue debe hacerlo el pipeline autorizado, nunca una visita pública.
import { compararVersiones } from "@/lib/actualizaciones/version";
import { APP_VERSION } from "@/lib/version";

const REPO_RAW = "https://raw.githubusercontent.com/ElReyDelUniverso-0/VANGUARD/main/src/lib/version.ts";
const TTL_OK = 5 * 60_000;
const TTL_ERROR = 60_000;
let vence = 0;
let ultimaValida: string | null = null;
let consultadaEn: number | null = null;
let fallo = false;
let pendiente: Promise<void> | null = null;

export { compararVersiones } from "@/lib/actualizaciones/version";

export interface EstadoDespliegue {
  local: string;
  remota: string | null;
  /** Solo indica código más reciente en Git, NO un despliegue listo. */
  hayNueva: boolean;
  hookDisparado: false;
  hookConfigurado: false;
  verificacion: "correcta" | "ultima-valida" | "no-disponible";
  consultadaEn: number | null;
}

async function refrescar(): Promise<void> {
  try {
    const res = await fetch(REPO_RAW, {
      headers: { Accept: "text/plain" }, signal: AbortSignal.timeout(9_000), cache: "no-store",
    });
    if (!res.ok) throw new Error("No se pudo consultar la versión");
    const texto = await res.text();
    const version = texto.match(/^\s*(?:export\s+)?const\s+APP_VERSION\s*=\s*["'](v?\d+(?:\.\d+){1,3})["']/m)?.[1];
    if (!version) throw new Error("Formato de versión no válido");
    ultimaValida = version;
    consultadaEn = Date.now();
    fallo = false;
    vence = Date.now() + TTL_OK;
  } catch {
    // Conservar dato válido y fecharlo. El fallo TAMBIÉN tiene caché.
    fallo = true;
    vence = Date.now() + TTL_ERROR;
  }
}

export async function consultarVersionRepositorio(): Promise<EstadoDespliegue> {
  if (pendiente) await pendiente;
  else if (Date.now() >= vence) {
    const consulta = refrescar();
    pendiente = consulta;
    try { await consulta; } finally { if (pendiente === consulta) pendiente = null; }
  }
  return {
    local: APP_VERSION,
    remota: ultimaValida,
    hayNueva: !!ultimaValida && compararVersiones(ultimaValida, APP_VERSION) > 0,
    hookDisparado: false,
    hookConfigurado: false,
    verificacion: fallo ? (ultimaValida ? "ultima-valida" : "no-disponible") : "correcta",
    consultadaEn,
  };
}

/** Compatibilidad con consumidores antiguos: ya no ejecuta hooks ni POST. */
export const chequearDespliegue = consultarVersionRepositorio;
