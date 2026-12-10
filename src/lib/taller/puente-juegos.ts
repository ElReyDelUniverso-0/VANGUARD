import { validarJuego, type JuegoDef } from "@/lib/juegos";
import { ErrorTaller, validarProyecto, type Proyecto } from "./modelo";
export const CLAVE_PUENTE = "vg-taller-proyecto-v1";
export type EntregaJuego = { version: 1; titulo: string; resumen: string; def: JuegoDef };
export function prepararJuego(p: Proyecto): EntregaJuego {
  const proyecto = validarProyecto(p);
  const preguntas = proyecto.piezas.filter((v) => v.tipo === "juego");
  if (preguntas.some((v) => v.titulo.trim().length < 6 || v.opciones.some((o) => !o.trim() || o.length > 90))) throw new ErrorTaller("invalidGame");
  const resultado = validarJuego({ engine: "quiz", data: { quiz: { preguntas: preguntas.map((v) => ({ q: v.titulo, o: v.opciones, a: v.correcta })) } } });
  if (!resultado.ok) throw new ErrorTaller("invalidGame");
  return { version: 1, titulo: proyecto.nombre, resumen: preguntas[0]?.texto.slice(0, 300) ?? "", def: resultado.def };
}
export function leerEntregaJuego(raw: string): EntregaJuego {
  if (raw.length > 30_000) throw new ErrorTaller("invalidGame");
  let datos: unknown;
  try { datos = JSON.parse(raw); } catch { throw new ErrorTaller("invalidGame"); }
  const d = datos as Partial<EntregaJuego> | null;
  if (!d || d.version !== 1 || typeof d.titulo !== "string" || d.titulo.length > 100 || typeof d.resumen !== "string" || d.resumen.length > 300) throw new ErrorTaller("invalidGame");
  const validado = validarJuego(d.def);
  if (!validado.ok || validado.def.engine !== "quiz") throw new ErrorTaller("invalidGame");
  return { version: 1, titulo: d.titulo, resumen: d.resumen, def: validado.def };
}
