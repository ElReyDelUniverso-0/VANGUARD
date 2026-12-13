"use client";

// ═══════════════════════════════════════════════════════════════════
// ⑧ EL SALÓN DE ANTORCHAS — la puerta del juego (/zona-cero)
//
// Una puerta de piedra se abre y detrás están los teatros REALES de la casa:
// los nueve nombres que la agencia usa en /mundo y en /conflicto, cada uno con
// su puerta a su sala. No hay nombres de fantasía: son los mismos que cuentan
// cables en /api/mundo.
//
// Y las dos llamas parpadean con ritmos distintos A PROPÓSITO: una a 2,3 s en
// nueve pasos y la otra a 3,1 s en once. Nunca coinciden, porque dos fuegos
// sincronizados no son dos fuegos: son un GIF.
// ═══════════════════════════════════════════════════════════════════

import { Controles, useEscena } from "./marco";
import "./cine.css";

const DURACION = 4500;

export type TeatroSalon = { slug: string; nombre: string };

export function CineAntorchas({ teatros }: { teatros: TeatroSalon[] }) {
  const { estado, saltar, repetir, ritmo } = useEscena({ id: "antorchas", ms: DURACION });

  return (
    <figure className="vxc vxc-antorchas" data-estado={estado} style={ritmo}>
      <div className="vxc-antorchas-puerta">
        <div className="vxc-antorchas-umbral">
          <h2>El salón de antorchas</h2>
          <p className="vxc-antorchas-salas">
            {teatros.map((t) => (
              <a key={t.slug} href={`/mundo?teatro=${t.slug}`}>
                {t.nombre}
              </a>
            ))}
          </p>
        </div>

        <span className="vxc-antorchas-antorcha vxc-antorchas-antorcha--a" aria-hidden="true">
          <span className="vxc-antorchas-llama" />
        </span>
        <span className="vxc-antorchas-antorcha vxc-antorchas-antorcha--b" aria-hidden="true">
          <span className="vxc-antorchas-llama" />
        </span>

        <span className="vxc-antorchas-hoja vxc-antorchas-hoja--izq" aria-hidden="true" />
        <span className="vxc-antorchas-hoja vxc-antorchas-hoja--der" aria-hidden="true" />
        <span className="vxc-antorchas-junta" aria-hidden="true" />
      </div>

      <figcaption className="vxc-antorchas-pie">
        <Controles
          estado={estado}
          onSaltar={saltar}
          onRepetir={repetir}
          nota={`Detrás de la puerta no hay decorado: están los ${teatros.length} teatros de la agencia, los mismos que cuentan cables en /api/mundo. Las dos llamas parpadean a ritmos distintos (2,3 s y 3,1 s) porque dos fuegos iguales no son dos fuegos.`}
        />
      </figcaption>
    </figure>
  );
}
