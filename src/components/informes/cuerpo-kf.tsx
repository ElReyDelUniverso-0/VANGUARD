// ═══════════════════════════════════════════════════════════════════
// VANGUARD KNOWLEDGE FACTORY — cuerpo tipado → HTML semántico.
// Componente de servidor (0 JS de cliente). Mismo criterio de oficio que
// la redacción: cada bloque lleva la etiqueta correcta para lectores de
// pantalla y buscadores.
// ═══════════════════════════════════════════════════════════════════
import Link from "next/link";
import type { BloqueKF } from "@/lib/informes/tipos";

export function CuerpoInforme({ bloques }: { bloques: BloqueKF[] }) {
  return (
    <div className="kf-cuerpo">
      {bloques.map((b, i) => {
        switch (b.t) {
          case "p":
            return <p key={i}>{b.x}</p>;
          case "h2":
            return (
              <h2 key={i} id={b.id}>
                {b.x}
              </h2>
            );
          case "lista":
            return b.numerada ? (
              <ol key={i} className="kf-lista">
                {b.items.map((x, j) => (
                  <li key={j}>{x}</li>
                ))}
              </ol>
            ) : (
              <ul key={i} className="kf-lista">
                {b.items.map((x, j) => (
                  <li key={j}>{x}</li>
                ))}
              </ul>
            );
          case "tabla":
            return (
              <div key={i} className="kf-tabla-env">
                <table className="kf-tabla">
                  <thead>
                    <tr>
                      {b.cab.map((c, j) => (
                        <th key={j} scope="col">
                          {c}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {b.filas.map((fila, j) => (
                      <tr key={j}>
                        {fila.map((c, k) =>
                          k === 0 ? (
                            <th key={k} scope="row">
                              {c}
                            </th>
                          ) : (
                            <td key={k}>{c}</td>
                          ),
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
                {b.nota && <p className="kf-nota">{b.nota}</p>}
              </div>
            );
          case "cita":
            return (
              <blockquote key={i} className="kf-cita">
                <p>«{b.x}»</p>
                <footer>{b.de}</footer>
              </blockquote>
            );
          case "aviso":
            return (
              <p key={i} className="kf-aviso" role="note">
                {b.x}
              </p>
            );
          case "datos":
            return (
              <aside key={i} className="kf-datos" aria-label={b.titulo ?? "Datos"}>
                {b.titulo && <p className="kf-datos-t">{b.titulo}</p>}
                <dl>
                  {b.filas.map(([k, v], j) => (
                    <div key={j}>
                      <dt>{k}</dt>
                      <dd>{v}</dd>
                    </div>
                  ))}
                </dl>
              </aside>
            );
        }
      })}
    </div>
  );
}
