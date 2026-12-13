"use client";

// ============================================================
// v474.0 EL ESTUDIO — LA LÓGICA VISUAL (NIVEL 1 y 2)
//
// Bloques, no código: un evento (al empezar / al tocar / al entrar), sus
// condiciones y sus acciones. Lo que aquí se escribe lo interpreta motor.ts
// con siete acciones cerradas: ni eval, ni red, ni acceso a la casa.
// ============================================================

import {
  ACCIONES,
  EVENTOS,
  OPERADORES,
  TIPOS_OBJETO,
  idNuevo,
  type Accion,
  type Condicion,
  type Mundo,
  type Regla,
} from "@/lib/estudio/modelo";
import type { textos } from "@/lib/estudio/idiomas";

type T = ReturnType<typeof textos>;

const NOMBRE_ACCION: Record<Accion["tipo"], string> = {
  texto: "mostrar texto",
  color: "cambiar color",
  mover: "mover objeto",
  ocultar: "ocultar / mostrar",
  variable: "sumar a marcador",
  teletransportar: "teletransportar",
  ganar: "ganar la partida",
};

const NOMBRE_EVENTO: Record<(typeof EVENTOS)[number], keyof T> = {
  iniciar: "whenStart",
  tocar: "whenTouch",
  entrar: "whenEnter",
};

export function Logica({
  mundo,
  t,
  onMundo,
}: {
  mundo: Mundo;
  t: T;
  onMundo: (fn: (m: Mundo) => void) => void;
}) {
  const nombresVariables = mundo.variables.length
    ? mundo.variables.map((v) => v.nombre)
    : ["puntos"];

  function cambiar(indice: number, fn: (r: Regla, m: Mundo) => void) {
    onMundo((m) => {
      const r = m.reglas[indice];
      if (r) fn(r, m);
    });
  }

  function accionNueva(tipo: Accion["tipo"], m: Mundo): Accion {
    const primero = m.objetos[0]?.id ?? "";
    switch (tipo) {
      case "texto":
        return { tipo, valor: "Hola desde tu mundo." };
      case "color":
        return { tipo, objetoId: primero, valor: "#f6c453" };
      case "mover":
        return { tipo, objetoId: primero, x: 0, y: 0 };
      case "ocultar":
        return { tipo, objetoId: primero };
      case "variable":
        return { tipo, variable: m.variables[0]?.nombre ?? "puntos", valor: 1 };
      case "teletransportar":
        return { tipo, x: 0, y: 0 };
      case "ganar":
        return { tipo };
    }
  }

  return (
    <div>
      <div className="vg-est-titulo">
        {t.logic} · {mundo.reglas.length}/60
      </div>

      {mundo.reglas.length === 0 && <p className="vg-est-nota">{t.noRules}</p>}

      {mundo.reglas.map((regla, i) => (
        <div className="vg-est-tarjeta regla" key={regla.id}>
          <div className="vg-est-fila" style={{ marginBottom: 6 }}>
            <input
              className="vg-est-input"
              value={regla.nombre}
              maxLength={40}
              onChange={(e) => cambiar(i, (r) => { r.nombre = e.target.value; })}
            />
            <button
              className="vg-est-btn mini peligro"
              aria-label={t.delete}
              onClick={() => onMundo((m) => { m.reglas.splice(i, 1); })}
            >
              ×
            </button>
          </div>

          <div className="vg-est-fila">
            <select
              className="vg-est-select"
              value={regla.al}
              onChange={(e) =>
                cambiar(i, (r, m) => {
                  const al = e.target.value as Regla["al"];
                  r.al = al;
                  r.objetoId = al === "iniciar" ? "" : (r.objetoId || m.objetos[0]?.id || "");
                })
              }
            >
              {EVENTOS.map((ev) => (
                <option key={ev} value={ev}>{t[NOMBRE_EVENTO[ev]]}</option>
              ))}
            </select>
            {regla.al !== "iniciar" && (
              <select
                className="vg-est-select"
                value={regla.objetoId}
                onChange={(e) => cambiar(i, (r) => { r.objetoId = e.target.value; })}
              >
                {mundo.objetos.map((o) => (
                  <option key={o.id} value={o.id}>{o.nombre}</option>
                ))}
              </select>
            )}
          </div>

          {/* condiciones */}
          {regla.condiciones.map((c, ci) => (
            <div className="vg-est-fila" key={`c${ci}`} style={{ marginTop: 5 }}>
              <select
                className="vg-est-select"
                value={c.variable}
                onChange={(e) => cambiar(i, (r) => { const x = r.condiciones[ci]; if (x) x.variable = e.target.value; })}
              >
                {nombresVariables.map((n) => (
                  <option key={n} value={n}>{n}</option>
                ))}
              </select>
              <select
                className="vg-est-select"
                style={{ width: 64 }}
                value={c.op}
                onChange={(e) => cambiar(i, (r) => { const x = r.condiciones[ci]; if (x) x.op = e.target.value as Condicion["op"]; })}
              >
                {OPERADORES.map((op) => (
                  <option key={op} value={op}>{op}</option>
                ))}
              </select>
              <input
                className="vg-est-input"
                type="number"
                style={{ width: 68 }}
                value={c.valor}
                onChange={(e) => cambiar(i, (r) => { const x = r.condiciones[ci]; if (x) x.valor = Number(e.target.value) || 0; })}
              />
              <button
                className="vg-est-btn mini peligro"
                onClick={() => cambiar(i, (r) => { r.condiciones.splice(ci, 1); })}
                aria-label={t.delete}
              >
                ×
              </button>
            </div>
          ))}

          {/* acciones */}
          {regla.acciones.map((a, ai) => (
            <div key={`a${ai}`} style={{ marginTop: 6 }}>
              <div className="vg-est-fila">
                <select
                  className="vg-est-select"
                  value={a.tipo}
                  onChange={(e) =>
                    cambiar(i, (r, m) => {
                      const tipo = e.target.value as Accion["tipo"];
                      r.acciones[ai] = accionNueva(tipo, m);
                      if (tipo !== "ganar" && tipo !== "texto" && tipo !== "teletransportar" && !m.objetos.length) {
                        r.acciones[ai] = { tipo: "texto", valor: "Coloca un objeto primero." };
                      }
                    })
                  }
                >
                  {ACCIONES.map((tipo) => (
                    <option key={tipo} value={tipo}>{NOMBRE_ACCION[tipo]}</option>
                  ))}
                </select>
                <button
                  className="vg-est-btn mini peligro"
                  onClick={() => cambiar(i, (r) => { r.acciones.splice(ai, 1); })}
                  aria-label={t.delete}
                >
                  ×
                </button>
              </div>

              {a.tipo === "texto" && (
                <input
                  className="vg-est-input"
                  style={{ marginTop: 4 }}
                  value={a.valor}
                  maxLength={120}
                  placeholder={t.text}
                  onChange={(e) => cambiar(i, (r) => { const x = r.acciones[ai]; if (x?.tipo === "texto") x.valor = e.target.value; })}
                />
              )}

              {a.tipo === "color" && (
                <div className="vg-est-fila" style={{ marginTop: 4 }}>
                  <select
                    className="vg-est-select"
                    value={a.objetoId}
                    onChange={(e) => cambiar(i, (r) => { const x = r.acciones[ai]; if (x?.tipo === "color") x.objetoId = e.target.value; })}
                  >
                    {mundo.objetos.map((o) => <option key={o.id} value={o.id}>{o.nombre}</option>)}
                  </select>
                  <input
                    type="color"
                    className="vg-est-color"
                    style={{ width: 56 }}
                    value={a.valor}
                    onChange={(e) => cambiar(i, (r) => { const x = r.acciones[ai]; if (x?.tipo === "color") x.valor = e.target.value; })}
                  />
                </div>
              )}

              {(a.tipo === "mover" || a.tipo === "teletransportar") && (
                <div className="vg-est-fila" style={{ marginTop: 4 }}>
                  {a.tipo === "mover" && (
                    <select
                      className="vg-est-select"
                      value={a.objetoId}
                      onChange={(e) => cambiar(i, (r) => { const x = r.acciones[ai]; if (x?.tipo === "mover") x.objetoId = e.target.value; })}
                    >
                      {mundo.objetos.map((o) => <option key={o.id} value={o.id}>{o.nombre}</option>)}
                    </select>
                  )}
                  <input
                    className="vg-est-input"
                    type="number"
                    min={1}
                    max={20}
                    style={{ width: 58 }}
                    value={a.x + 1}
                    onChange={(e) => cambiar(i, (r) => { const x = r.acciones[ai]; if (x && (x.tipo === "mover" || x.tipo === "teletransportar")) x.x = Math.max(0, Math.min(19, Number(e.target.value) - 1)); })}
                  />
                  <input
                    className="vg-est-input"
                    type="number"
                    min={1}
                    max={20}
                    style={{ width: 58 }}
                    value={a.y + 1}
                    onChange={(e) => cambiar(i, (r) => { const x = r.acciones[ai]; if (x && (x.tipo === "mover" || x.tipo === "teletransportar")) x.y = Math.max(0, Math.min(19, Number(e.target.value) - 1)); })}
                  />
                </div>
              )}

              {a.tipo === "ocultar" && (
                <select
                  className="vg-est-select"
                  style={{ marginTop: 4 }}
                  value={a.objetoId}
                  onChange={(e) => cambiar(i, (r) => { const x = r.acciones[ai]; if (x?.tipo === "ocultar") x.objetoId = e.target.value; })}
                >
                  {mundo.objetos.map((o) => <option key={o.id} value={o.id}>{o.nombre}</option>)}
                </select>
              )}

              {a.tipo === "variable" && (
                <div className="vg-est-fila" style={{ marginTop: 4 }}>
                  <select
                    className="vg-est-select"
                    value={a.variable}
                    onChange={(e) => cambiar(i, (r) => { const x = r.acciones[ai]; if (x?.tipo === "variable") x.variable = e.target.value; })}
                  >
                    {nombresVariables.map((n) => <option key={n} value={n}>{n}</option>)}
                  </select>
                  <input
                    className="vg-est-input"
                    type="number"
                    min={-999}
                    max={999}
                    style={{ width: 68 }}
                    value={a.valor}
                    onChange={(e) => cambiar(i, (r) => { const x = r.acciones[ai]; if (x?.tipo === "variable") x.valor = Number(e.target.value) || 0; })}
                  />
                </div>
              )}
            </div>
          ))}

          <div className="vg-est-fila" style={{ marginTop: 7 }}>
            <select
              className="vg-est-select"
              defaultValue=""
              onChange={(e) => {
                const tipo = e.target.value as Accion["tipo"];
                if (!tipo) return;
                e.target.value = "";
                cambiar(i, (r, m) => {
                  if (r.acciones.length >= 8) return;
                  r.acciones.push(accionNueva(tipo, m));
                });
              }}
            >
              <option value="">+ {t.addAction}</option>
              {ACCIONES.map((tipo) => <option key={tipo} value={tipo}>{NOMBRE_ACCION[tipo]}</option>)}
            </select>
            <button
              className="vg-est-btn mini"
              onClick={() =>
                cambiar(i, (r) => {
                  if (r.condiciones.length >= 4) return;
                  r.condiciones.push({ variable: nombresVariables[0], op: ">=", valor: 1 });
                })
              }
            >
              + {t.condition}
            </button>
          </div>
        </div>
      ))}

      <button
        className="vg-est-btn principal"
        style={{ width: "100%", marginTop: 4 }}
        disabled={mundo.reglas.length >= 60 || mundo.objetos.length === 0}
        onClick={() =>
          onMundo((m) => {
            const primero = m.objetos[0];
            if (!primero) return;
            m.reglas.push({
              id: idNuevo(),
              nombre: `Regla ${m.reglas.length + 1}`,
              al: "tocar",
              objetoId: primero.id,
              condiciones: [],
              acciones: [{ tipo: "texto", valor: `Tocaste ${primero.nombre}.` }],
            });
          })
        }
      >
        + {t.addRule}
      </button>

      <p className="vg-est-nota" style={{ marginTop: 10 }}>{t.limits}</p>
      <p className="vg-est-nota">
        {t.library}: {TIPOS_OBJETO.length} piezas · {mundo.objetos.length} colocadas · {mundo.variables.length} {t.points.toLowerCase()}
      </p>
    </div>
  );
}
