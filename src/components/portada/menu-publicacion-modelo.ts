import { MODULOS_PUBLICOS } from "./modulos";
import { SALAS_MAPA } from "@/lib/vanguard/mapa-salas";

export const normalizarMenu = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("es").trim();
export function coincideMenu(q: string, ...textos: (string | undefined)[]) {
  const terminos = normalizarMenu(q).split(/\s+/).filter(Boolean);
  const texto = normalizarMenu(textos.filter(Boolean).join(" "));
  return terminos.every((t) => texto.includes(t));
}
// La fuente sigue siendo el registro de cuatro módulos; no hay otra lista editorial.
export const TOTAL_DESTINOS_MENU = new Set(MODULOS_PUBLICOS.flatMap((m) => m.pestanas.map((p) => p.href))).size;
export const SALAS_HISTORICAS_MENU = SALAS_MAPA.map((s) => ({...s, href: `/sala/${encodeURIComponent(s.clave)}`}));
export function filtrarMenu(q: string, filtro = "todos") {
  return MODULOS_PUBLICOS.filter((m) => filtro === "todos" || filtro === m.id).map((m) => ({
    modulo: m,
    salas: m.pestanas.filter((p) => coincideMenu(q, p.label, p.txt, p.href, m.nombre, m.corto)),
  })).filter((g) => g.salas.length > 0);
}
export const filtrarHistoricas = (q: string) => SALAS_HISTORICAS_MENU.filter((s) => coincideMenu(q, s.nombre, s.corto, s.constelacion, s.href));
