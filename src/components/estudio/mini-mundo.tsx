// v474.0 EL ESTUDIO — miniatura de un mundo (se puede pintar en el servidor:
// no usa hooks ni estado, solo los colores deterministas del terreno).
import { LADO, type Mundo } from "@/lib/estudio/modelo";
import { colorCasilla, cieloPorHora } from "@/lib/estudio/terreno";

export function MiniMundo({ mundo, lado = 8 }: { mundo: Mundo; lado?: number }) {
  const cielo = cieloPorHora(mundo.tema.hora);
  const paso = LADO / lado;
  const casillas: string[] = [];
  for (let y = 0; y < lado; y++) {
    for (let x = 0; x < lado; x++) {
      casillas.push(colorCasilla(mundo.tema, Math.min(LADO - 1, Math.floor(x * paso)), Math.min(LADO - 1, Math.floor(y * paso))));
    }
  }
  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        aspectRatio: "16 / 9",
        background: `linear-gradient(180deg, ${cielo.arriba}, ${cielo.medio})`,
        overflow: "hidden",
      }}
      aria-hidden
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "grid",
          gridTemplateColumns: `repeat(${lado}, 1fr)`,
          gridTemplateRows: `repeat(${lado}, 1fr)`,
          opacity: 0.92,
        }}
      >
        {casillas.map((color, i) => (
          <div key={i} style={{ background: color }} />
        ))}
      </div>
      {mundo.objetos.slice(0, 24).map((o) => (
        <div
          key={o.id}
          style={{
            position: "absolute",
            left: `${(o.x * 100) / LADO}%`,
            top: `${(o.y * 100) / LADO}%`,
            width: `${100 / LADO}%`,
            height: `${100 / LADO}%`,
            background: o.color,
            borderRadius: o.tipo === "meta" ? "50%" : 2,
            boxShadow: "0 0 6px rgba(0,0,0,.5)",
          }}
        />
      ))}
    </div>
  );
}
