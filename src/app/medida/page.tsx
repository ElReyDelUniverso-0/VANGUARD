"use client";

// ═══════════════════════════════════════════════════════════════════════════
// v473.2 · MISIÓN 003 — /medida: el panel del Dueño (punto 7, entero)
//
// Dos mitades, y se ven por separado para no confundirlas:
//   · ARRIBA, la casa entera: lo que han mandado todos los visitantes, sumado
//     por día en D1 (m3_medida). Sin identificadores: solo «cuántas veces».
//   · ABAJO, tu sesión: lo que este aparato ha medido de ti.
// Si D1 no responde, se dice en pantalla y el panel local sigue funcionando:
// un panel que miente cuando falla la base es peor que no tenerlo.
// ═══════════════════════════════════════════════════════════════════════════

import { useEffect, useState } from "react";
import Link from "next/link";
import "../comunidad/comunidad.css";
import { leerMedida, resumenEmbudo, type Medida, type Respuesta } from "@/lib/mision003/embudo";

type Agregado = {
  ok: boolean;
  motivo?: string;
  dias: { dia: string; pasos: Record<string, number> }[];
  total: Record<string, number>;
};

const NOMBRE: Record<string, string> = {
  llega: "Llegaron",
  elige: "Dijeron qué buscaban",
  abre: "Abrieron una sala",
  usa: "Usaron una herramienta",
  vuelve: "Volvieron otro día",
  insignia: "Ganaron una insignia",
  // v476.6 VN-3 MEDICIÓN — la búsqueda, medida sin PII (solo cuántas veces).
  busca: "Buscaron y hallaron",
  "busca-vacia": "Buscaron y NO hallaron",
};

const ORDEN = ["llega", "elige", "busca", "busca-vacia", "abre", "usa", "vuelve", "insignia"];

// v476.0 LAS CINEMÁTICAS, MEDIDAS — cada escena avisa al empezar, al terminar
// y al saltar (con el segundo). Aquí se suman las tres cosas y se ve lo único
// que importa: cuántos la aguantan y a qué segundo se cansan.
const CINE_NOMBRE: Record<string, string> = {
  ojo: "El ojo que nunca duerme",
  costura: "La costura del mundo",
  nombres: "Los nombres",
  pulso: "El pulso de la casa",
  camara: "La cámara oscura",
  forja: "La forja",
  telar: "El telar de las lenguas",
  antorchas: "El salón de antorchas",
};

function cineDe(total: Record<string, number>) {
  return Object.keys(CINE_NOMBRE)
    .map((id) => {
      const vistas = total[`cine-${id}`] ?? 0;
      const fin = total[`cine-${id}-fin`] ?? 0;
      let saltos = 0;
      let segundos = 0;
      for (const [k, n] of Object.entries(total)) {
        const m = new RegExp(`^cine-${id}-salta-(\\d{1,2})$`).exec(k);
        if (m) {
          saltos += n;
          segundos += Number(m[1]) * n;
        }
      }
      const desenlaces = fin + saltos;
      return {
        id,
        nombre: CINE_NOMBRE[id],
        vistas,
        fin,
        saltos,
        medio: saltos ? Math.round((segundos / saltos) * 10) / 10 : null,
        pctSalta: desenlaces ? Math.round((saltos * 100) / desenlaces) : null,
      };
    })
    .filter((x) => x.vistas > 0);
}

export default function MedidaPage() {
  const [ag, setAg] = useState<Agregado | null>(null);
  const [error, setError] = useState(false);
  const [local, setLocal] = useState<Medida | null>(null);
  const [respuestas, setRespuestas] = useState<Respuesta[]>([]);

  useEffect(() => {
    const m = leerMedida();
    setLocal(m);
    setRespuestas(resumenEmbudo(m));
    fetch("/api/mision003/medida", { headers: { accept: "application/json" } })
      .then((r) => r.json())
      .then((d: Agregado) => setAg(d))
      .catch(() => setError(true));
  }, []);

  const total = ag?.total ?? {};
  const llegan = total.llega ?? 0;
  const pct = (paso: string) => (llegan > 0 ? Math.round(((total[paso] ?? 0) * 100) / llegan) : 0);
  const cine = cineDe(total);

  return (
    <main className="m3c-pag">
      <header className="m3c-cabecera">
        <p className="m3c-volanta">Misión 003 · La medida</p>
        <h1 className="m3c-h1">
          ¿La casa sirve <em>de algo</em>?
        </h1>
        <p className="m3c-entradilla">
          Las cuatro preguntas del mandato, con números y sin adornos. Arriba, lo que ha pasado en
          toda la casa; abajo, lo tuyo. Nada de esto identifica a nadie: son contadores por día.
        </p>
      </header>

      <div className="m3c-envoltorio">
        <p className="m3c-entradilla">
          Cómo se mide y qué JAMÁS se mide está publicado en{" "}
          <Link href="/transparencia" className="m3c-enlace">
            /transparencia · NADA SE INVENTA
          </Link>
          .
        </p>
        <section className="m3c-panel" aria-labelledby="m3d-casa">
          <h2 id="m3d-casa" className="m3c-titulo">La casa entera</h2>
          {error || (ag && !ag.ok) ? (
            <p className="m3c-sub">
              La suma no está disponible ahora mismo
              {ag?.motivo ? ` (${ag.motivo})` : ""}. El panel de abajo, el de tu aparato, sigue siendo
              cierto: la medida local nunca depende de la base.
            </p>
          ) : !ag ? (
            <p className="m3c-sub" aria-busy="true">Sumando…</p>
          ) : llegan === 0 ? (
            <p className="m3c-sub">
              Todavía no hay ni una señal agregada. La tabla <code>m3_medida</code> se crea sola en el
              primer envío; hasta entonces esto está vacío de verdad, no roto.
            </p>
          ) : (
            <>
              <table className="m3d-tabla">
                <thead>
                  <tr>
                    <th>Paso</th>
                    <th>Veces</th>
                    <th>Sobre los que llegan</th>
                  </tr>
                </thead>
                <tbody>
                  {ORDEN.map((p) => (
                    <tr key={p}>
                      <td>{NOMBRE[p] ?? p}</td>
                      <td>{total[p] ?? 0}</td>
                      <td>{p === "llega" ? "—" : `${pct(p)}%`}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <h3 className="m3c-reto-titulo" style={{ marginTop: 18 }}>Últimos días</h3>
              <ul className="m3c-lista">
                {ag.dias.map((d) => (
                  <li key={d.dia}>
                    <strong>{d.dia}</strong>{" "}
                    <span className="m3c-tenue">
                      {ORDEN.filter((p) => d.pasos[p])
                        .map((p) => `${NOMBRE[p] ?? p}: ${d.pasos[p]}`)
                        .join(" · ")}
                    </span>
                  </li>
                ))}
              </ul>
              <h3 className="m3c-reto-titulo" style={{ marginTop: 22 }}>
                Las cinemáticas
              </h3>
              {cine.length === 0 ? (
                <p className="m3c-tenue">
                  Todavía no hay cinemáticas medidas: el aviso llega cuando
                  alguien abre una escena. No se rellena con cifras de ejemplo.
                </p>
              ) : (
                <table className="m3d-tabla">
                  <thead>
                    <tr>
                      <th>Escena</th>
                      <th>Vistas</th>
                      <th>Terminadas</th>
                      <th>Saltadas</th>
                      <th>Se saltan</th>
                      <th>Segundo medio</th>
                    </tr>
                  </thead>
                  <tbody>
                    {cine.map((c) => (
                      <tr key={c.id}>
                        <td>{c.nombre}</td>
                        <td>{c.vistas}</td>
                        <td>{c.fin}</td>
                        <td>{c.saltos}</td>
                        <td>{c.pctSalta === null ? "—" : `${c.pctSalta}%`}</td>
                        <td>{c.medio === null ? "—" : `${c.medio} s`}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </>
          )}
        </section>

        <section className="m3c-panel" aria-labelledby="m3d-yo">
          <h2 id="m3d-yo" className="m3c-titulo">Tu aparato</h2>
          <div className="m3d-local">
            {respuestas.map((r) => (
              <div key={r.pregunta} className="m3d-local-fila">
                <p className="m3d-local-p">{r.pregunta}</p>
                <p className="m3d-local-r">{r.respuesta}</p>
                <p className="m3d-local-d">{r.detalle}</p>
              </div>
            ))}
          </div>
          {local ? (
            <p className="m3c-nota">
              {local.sesiones} sesión(es) · {local.salas.length} sala(s) distintas ·{" "}
              {local.insignias.length} insignia(s).{" "}
              <Link href="/empezar" className="m3c-enlace">Volver a la incorporación</Link>
            </p>
          ) : null}
        </section>
      </div>
    </main>
  );
}
