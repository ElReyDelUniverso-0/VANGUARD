import type { Herramienta } from "@/lib/herramientas-externas";
import { FUENTES_TEXTOS } from "./idiomas";
import type { Lang } from "@/lib/i18n";

export type TemaFuente = "guerra" | "humanitaria" | "ambiente" | "red" | "aviacion";
export type AccesoFuente = "token" | "approval" | "oauth";
export const TEMAS: TemaFuente[] = ["guerra", "humanitaria", "ambiente", "red", "aviacion"];
export const ACCESOS: AccesoFuente[] = ["token", "approval", "oauth"];
export type IdFuente = "ucdp" | "reliefweb" | "acled" | "firms" | "cloudflare-radar" | "opensky";
type Detalle = { proveedor: string; tema: TemaFuente; acceso: AccesoFuente; nota: "ucdp" | "reliefweb" | "acled" | "firms" | "radar" | "opensky"; configuracion: readonly string[]; area: string; documentacion: string };
/** Documentación revisada, no estado de cuentas o conexiones. No lee process.env. */
export const REQUISITOS: Record<IdFuente, Detalle> = {
  ucdp: { proveedor: "UCDP", tema: "guerra", acceso: "token", nota: "ucdp", configuracion: ["UCDP_ACCESS_TOKEN"], area: "/conflictos", documentacion: "https://ucdp.uu.se/apidocs/" },
  reliefweb: { proveedor: "ReliefWeb · OCHA", tema: "humanitaria", acceso: "approval", nota: "reliefweb", configuracion: ["RELIEFWEB_APPNAME"], area: "/mundo", documentacion: "https://apidoc.reliefweb.int/" },
  acled: { proveedor: "ACLED", tema: "guerra", acceso: "oauth", nota: "acled", configuracion: ["ACLED_ACCESS_TOKEN"], area: "/conflictos", documentacion: "https://acleddata.com/api-documentation/getting-started" },
  firms: { proveedor: "NASA FIRMS", tema: "ambiente", acceso: "token", nota: "firms", configuracion: ["NASA_FIRMS_MAP_KEY"], area: "/mundo", documentacion: "https://firms.modaps.eosdis.nasa.gov/api/" },
  "cloudflare-radar": { proveedor: "Cloudflare Radar", tema: "red", acceso: "token", nota: "radar", configuracion: ["CLOUDFLARE_RADAR_TOKEN"], area: "/mundo", documentacion: "https://developers.cloudflare.com/api/radar/annotations/outages/methods/list/" },
  opensky: { proveedor: "OpenSky Network", tema: "aviacion", acceso: "oauth", nota: "opensky", configuracion: ["OPENSKY_CLIENT_ID", "OPENSKY_CLIENT_SECRET"], area: "/mundo", documentacion: "https://openskynetwork.github.io/opensky-api/rest.html" },
};
export type FuenteDocumentada = Detalle & { id: IdFuente; endpoint: string; estado: "documentada" };
/** Reutiliza identidad y endpoint del catálogo existente. No duplica un listado de APIs. */
export function documentarFuentes(herramientas: readonly Herramienta[]): FuenteDocumentada[] {
  return herramientas.filter((h) => Object.prototype.hasOwnProperty.call(REQUISITOS, h.id)).map((h) => ({
    ...REQUISITOS[h.id as IdFuente], id: h.id as IdFuente, endpoint: h.url, estado: "documentada",
  }));
}
export function normalizarBusqueda(s: string): string { return s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim(); }
export function filtrarFuentes(fuentes: readonly FuenteDocumentada[], consulta: string, tema: string, acceso: string, idioma: Lang): FuenteDocumentada[] {
  const t = FUENTES_TEXTOS[idioma];
  const palabras = normalizarBusqueda(consulta.slice(0, 200)).split(/\s+/).filter(Boolean);
  return fuentes.filter((f) => {
    if ((tema && tema !== f.tema) || (acceso && acceso !== f.acceso)) return false;
    // La consulta solo filtra texto local. Nunca se convierte en URL ni petición a proveedor.
    const texto = normalizarBusqueda([f.proveedor, f.id, t[f.tema], t[f.acceso], t[f.nota]].join(" "));
    return palabras.every((p) => texto.includes(p));
  });
}
