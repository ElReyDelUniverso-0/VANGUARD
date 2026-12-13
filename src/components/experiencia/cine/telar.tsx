"use client";

// ═══════════════════════════════════════════════════════════════════
// ⑦ EL TELAR DE LAS LENGUAS — la puerta del navegador (/navegador)
//
// Ocho hilos, ocho idiomas y LA MISMA palabra en cada uno. Y no es una lista
// escrita aquí: las palabras viajan desde los ocho diccionarios reales de la
// casa (src/lib/navegacion/idiomas.ts), que es el fichero que de verdad pinta
// el menú universal en cada idioma. Si mañana se corrige una traducción, el
// telar la enseña corregida sin tocar nada.
//
// La lanzadera cruza de izquierda a derecha y enciende cada cruce: el telar se
// teje delante de quien mira, que es lo que hace un telar.
// ═══════════════════════════════════════════════════════════════════

import { Controles, useEscena } from "./marco";
import type { LenguaCine } from "@/lib/experiencia/cine";
import "./cine.css";

const DURACION = 3200;

export function CineTelar({ lenguas }: { lenguas: LenguaCine[] }) {
  const { estado, saltar, repetir, ritmo } = useEscena({ id: "telar", ms: DURACION });

  return (
    <figure className="vxc vxc-telar" data-estado={estado} style={ritmo}>
      <div className="vxc-telar-marco">
        <span className="vxc-telar-lanzadera" aria-hidden="true" />
        <ul className="vxc-telar-hilos">
          {lenguas.map((l, i) => (
            <li
              key={l.id}
              data-lang={l.id}
              style={{ ["--d" as string]: `${(0.2 + i * 0.17).toFixed(2)}s` }}
              lang={l.id}
            >
              <small>{l.nativo}</small>
              <b>{l.palabra}</b>
              <small aria-hidden="true">{l.buscar}</small>
            </li>
          ))}
        </ul>
      </div>

      <figcaption className="vxc-telar-pie">
        <p className="vxc-eyebrow">El telar de las lenguas</p>
        <h2>
          {lenguas.length} idiomas, la misma palabra
        </h2>
        <Controles
          estado={estado}
          onSaltar={saltar}
          onRepetir={repetir}
          nota={`Arriba, el nombre del idioma en su propia lengua. En medio, «${lenguas[0]?.palabra ?? "menú"}» tal como lo dice cada diccionario de la casa. Abajo, su palabra para «buscar». Ninguna traducción inventada aquí: todas salen de src/lib/navegacion/idiomas.ts.`}
        />
      </figcaption>
    </figure>
  );
}
