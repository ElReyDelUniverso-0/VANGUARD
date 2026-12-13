"use client";

// ═══════════════════════════════════════════════════════════════════
// ⑤ LA CÁMARA OSCURA — la puerta de la fototeca (/galeria)
//
// El fenómeno, contado bien: un agujero de alfiler no necesita lente y aun así
// forma imagen — pero la forma INVERTIDA y del revés, porque los rayos se
// cruzan al pasar. Eso es exactamente lo que hace la animación: el mundo entra
// girado 180° y en negativo, tiembla, se estabiliza y se endereza.
//
// Y el elemento de verdad no es el dibujo: es la fotografía. Una foto REAL de
// la casa (servida desde /imagenes-reales) con su etiqueta, su fuente y su nota
// editorial originales, tal como viven en la fototeca desde la v298.
// ═══════════════════════════════════════════════════════════════════

import { Controles, useEscena } from "./marco";
import type { FotoCine } from "@/lib/experiencia/cine";
import "./cine.css";

const DURACION = 3800;

export function CineCamaraOscura({ foto, total }: { foto: FotoCine | null; total: number }) {
  const { estado, saltar, repetir, ritmo } = useEscena({ id: "camara", ms: DURACION });

  return (
    <figure className="vxc vxc-camara" data-estado={estado} style={ritmo}>
      <div className="vxc-camara-caja">
        <span className="vxc-camara-haz" aria-hidden="true" />
        <span className="vxc-camara-agujero" aria-hidden="true" />
        {foto ? (
          <img
            className="vxc-camara-foto"
            src={foto.src}
            alt={`${foto.label} — fotografía real de la fototeca de VANGUARD`}
            loading="lazy"
            decoding="async"
          />
        ) : null}
      </div>

      <figcaption className="vxc-camara-pie">
        <p className="vxc-eyebrow">Cámara oscura</p>
        <h2>{foto ? foto.label : "La fototeca está vacía"}</h2>
        {foto ? <p>{foto.nota}</p> : null}
        <Controles
          estado={estado}
          onSaltar={saltar}
          onRepetir={repetir}
          nota={
            foto
              ? `Sin lente y sin espejo: el agujero de alfiler cruza los rayos y por eso el mundo entra invertido. Fotografía real de la casa (1 de ${total}), fuente declarada: ${foto.fuente}.`
              : "No hay ninguna fotografía cargada en la fototeca: antes que enseñar una de mentira, la escena se queda en negro y lo dice."
          }
        />
      </figcaption>
    </figure>
  );
}
