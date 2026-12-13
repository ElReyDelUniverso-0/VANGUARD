"use client";

// ═══════════════════════════════════════════════════════════════════
// ③ LOS NOMBRES — la puerta del atlas (/atlas)
//
// Los elementos de verdad son los nombres: 249 países del censo, cada uno con
// su coordenada. Caen como lluvia, se congelan en el aire y después VUELAN a
// su sitio real. El mapamundi que queda no está dibujado: está escrito.
//
// Cero canvas y cero JavaScript de animación: todo son transiciones CSS con
// unidades de contenedor (cqw/cqh), que se calculan solas al tamaño real del
// marco. Así la escena no abre un solo request ni gasta CPU por fotograma.
// ═══════════════════════════════════════════════════════════════════

import { Controles, useEscena } from "./marco";
import type { NombresCine } from "@/lib/experiencia/cine";
import "./cine.css";

const DURACION = 3600;

export function CineNombres({ atlas }: { atlas: NombresCine }) {
  const { estado, saltar, repetir, ritmo } = useEscena({ id: "nombres", ms: DURACION });

  return (
    <figure className="vxc vxc-nombres" data-estado={estado} style={ritmo}>
      <div className="vxc-nombres-cabeza">
        <div>
          <p className="vxc-eyebrow">Los nombres</p>
          <h2>{atlas.total} nombres que son un mapa</h2>
        </div>
        <p className="vxc-nota">Cada nombre, en su coordenada</p>
      </div>

      <div className="vxc-nombres-mapa" aria-hidden="true">
        {atlas.nombres.map((p, i) => {
          const columna = i % 9;
          const estilo = {
            ["--x0" as string]: ((columna + 0.5) * (100 / 9)).toFixed(2),
            ["--ym" as string]: (8 + ((i * 17) % 58)).toFixed(1),
            ["--x1" as string]: p.x.toFixed(2),
            ["--y1" as string]: p.y.toFixed(2),
            ["--d" as string]: (0.08 + (i % 24) * 0.014).toFixed(3) + "s",
          } as React.CSSProperties;
          return (
            <span key={`${p.n}-${i}`} style={estilo}>
              {p.n}
            </span>
          );
        })}
        <span className="vxc-nombres-brillo" />
        <p className="vxc-nombres-titulo">
          <strong>{atlas.total} países, ni uno inventado</strong>
          <small>censo del atlas · mledoze/countries · ISO 3166-1</small>
        </p>
      </div>

      <figcaption className="vxc-nombres-pie">
        <Controles
          estado={estado}
          onSaltar={saltar}
          onRepetir={repetir}
          nota={`Los nombres y las coordenadas salen de la tabla real del atlas (${atlas.fuente}); la forma del mapa es la consecuencia, no el dibujo.`}
        />
      </figcaption>
    </figure>
  );
}
