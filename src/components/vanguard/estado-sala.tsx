// ============================================================
// v473.0 · MISIÓN 002 · FASE 5 — ESTADO DE SALA
// El estado vacío y de error ÚNICO de la casa (departamento «Experiencia e
// integración»), usado por las salas nuevas y por el panel de crecimiento.
// Presentacional puro: sin hooks, sin red, sin dependencias. La ausencia se
// DECLARA, no se disfraza (ley del BARÓMETRO v223).
// ============================================================

export type TipoEstadoSala = "vacio" | "error" | "no-disponible";

const SELLO: Record<TipoEstadoSala, { marca: string; borde: string; texto: string }> = {
  vacio: { marca: "SIN DATOS", borde: "border-zinc-700", texto: "text-zinc-400" },
  error: { marca: "FALLO", borde: "border-red-900/60", texto: "text-red-300" },
  "no-disponible": { marca: "NO DISPONIBLE", borde: "border-amber-800/50", texto: "text-amber-300" },
};

export function EstadoSala({
  tipo,
  titulo,
  texto,
  nota,
}: {
  tipo: TipoEstadoSala;
  titulo: string;
  texto: string;
  /** pie honesto: por qué está así / qué lo desbloquearía */
  nota?: string;
}) {
  const sello = SELLO[tipo];
  return (
    <div className={`rounded-sm border ${sello.borde} bg-zinc-950/40 px-4 py-3`}>
      <div className={`font-mono text-[9px] uppercase tracking-widest ${sello.texto}`}>{sello.marca}</div>
      <div className="mt-1 text-sm font-semibold text-zinc-200">{titulo}</div>
      <p className="mt-1 text-[12px] leading-relaxed text-zinc-400">{texto}</p>
      {nota && <p className="mt-2 font-mono text-[10px] leading-relaxed text-zinc-500">{nota}</p>}
    </div>
  );
}
