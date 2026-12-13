// v474.0 MISIÓN 002 · DEPARTAMENTOS — gráfico SVG sencillo compartido.
// Pieza única para /datos, /labs y las fichas de país: una serie real
// (etiqueta, valor, fuente) dibujada como líneas o barras SIN librerías.
// Nada se inventa: quien pasa la serie pasa también la fuente, y la fuente
// SE IMPRIME en el pie del gráfico. Sin datos no hay gráfico: hay aviso.
"use client";

export type PuntoSerie = { etiqueta: string; valor: number };

export function SerieSvg({
  serie,
  titulo,
  fuente,
  unidad = "",
  modo = "linea",
  alto = 180,
}: {
  serie: PuntoSerie[];
  titulo: string;
  fuente: string;
  unidad?: string;
  modo?: "linea" | "barras";
  alto?: number;
}) {
  if (!serie.length) {
    return (
      <figure className="border border-neutral-800 bg-neutral-950 p-4">
        <figcaption className="text-[11px] uppercase tracking-widest text-amber-200/70">
          {titulo}
        </figcaption>
        <p className="mt-3 text-xs text-neutral-500">
          Serie sin datos documentados — el gráfico se dibuja cuando la fuente
          responde.
        </p>
        <p className="mt-2 text-[10px] text-neutral-600">Fuente: {fuente}</p>
      </figure>
    );
  }

  const W = 560;
  const H = alto;
  const pad = { t: 12, r: 12, b: 30, l: 52 };
  const valores = serie.map((p) => p.valor);
  const min = Math.min(...valores);
  const max = Math.max(...valores);
  const span = max - min || 1;
  const x = (i: number) =>
    pad.l + (i * (W - pad.l - pad.r)) / Math.max(serie.length - 1, 1);
  const y = (v: number) =>
    pad.t + (1 - (v - min) / span) * (H - pad.t - pad.b);

  const ruta = serie.map((p, i) => `${i === 0 ? "M" : "L"}${x(i).toFixed(1)},${y(p.valor).toFixed(1)}`).join(" ");
  const barW = Math.max((W - pad.l - pad.r) / serie.length - 6, 4);
  // etiquetas del eje X: primera, última y alguna intermedia
  const indices = serie.length <= 6
    ? serie.map((_, i) => i)
    : [0, Math.floor(serie.length / 2), serie.length - 1];

  return (
    <figure className="border border-neutral-800 bg-neutral-950 p-4">
      <figcaption className="text-[11px] uppercase tracking-widest text-amber-200/70">
        {titulo}
        {unidad ? ` · ${unidad}` : ""}
      </figcaption>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-2 w-full"
        role="img"
        aria-label={`${titulo} — gráfico de ${serie.length} datos`}
      >
        {/* ejes */}
        <line x1={pad.l} y1={pad.t} x2={pad.l} y2={H - pad.b} stroke="#404040" strokeWidth="1" />
        <line x1={pad.l} y1={H - pad.b} x2={W - pad.r} y2={H - pad.b} stroke="#404040" strokeWidth="1" />
        {/* valores mínimo/máximo en el eje Y */}
        <text x={pad.l - 6} y={y(max) + 4} textAnchor="end" fill="#737373" fontSize="10">
          {Math.round(max * 100) / 100}
        </text>
        <text x={pad.l - 6} y={y(min) + 4} textAnchor="end" fill="#737373" fontSize="10">
          {Math.round(min * 100) / 100}
        </text>
        {modo === "barras"
          ? serie.map((p, i) => (
              <rect
                key={i}
                x={x(i) - barW / 2}
                y={y(p.valor)}
                width={barW}
                height={Math.max(H - pad.b - y(p.valor), 1)}
                fill="#f59e0b"
                opacity="0.85"
              />
            ))
          : (
            <>
              <path d={ruta} fill="none" stroke="#f59e0b" strokeWidth="2" />
              {serie.map((p, i) => (
                <circle key={i} cx={x(i)} cy={y(p.valor)} r="3" fill="#f59e0b" />
              ))}
            </>
          )}
        {/* etiquetas X */}
        {indices.map((i) => (
          <text
            key={i}
            x={x(i)}
            y={H - pad.b + 14}
            textAnchor="middle"
            fill="#737373"
            fontSize="10"
          >
            {serie[i].etiqueta}
          </text>
        ))}
      </svg>
      <p className="mt-2 text-[10px] text-neutral-600">
        Fuente: {fuente} · {serie.length} datos
      </p>
    </figure>
  );
}
