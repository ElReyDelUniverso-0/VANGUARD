"use client";

// v474.0 EL ESTUDIO — PROPIEDADES del objeto seleccionado (y del mundo).
// Todo cambio pasa por `onMundo`, que clona el mundo y lo valida al guardar.

import { TERRENOS, TIPOS_OBJETO, type Mundo } from "@/lib/estudio/modelo";
import { NOMBRE_TERRENO, PALETAS } from "@/lib/estudio/terreno";
import type { textos } from "@/lib/estudio/idiomas";

type T = ReturnType<typeof textos>;
export type Seleccion = { tipo: "objeto" | "personaje" | "mundo"; id: string };

export function Propiedades({
  mundo,
  seleccion,
  t,
  onMundo,
  onEliminar,
  onDuplicar,
}: {
  mundo: Mundo;
  seleccion: Seleccion;
  t: T;
  onMundo: (fn: (m: Mundo) => void) => void;
  onEliminar: () => void;
  onDuplicar: () => void;
}) {
  const objeto = seleccion.tipo === "objeto" ? mundo.objetos.find((o) => o.id === seleccion.id) : undefined;
  const personaje = seleccion.tipo === "personaje" ? mundo.personajes.find((p) => p.id === seleccion.id) : undefined;

  if (objeto) {
    return (
      <div>
        <div className="vg-est-titulo">{t.props} · {objeto.tipo}</div>
        <label className="vg-est-label">{t.name}</label>
        <input
          className="vg-est-input"
          value={objeto.nombre}
          maxLength={40}
          onChange={(e) =>
            onMundo((m) => {
              const o = m.objetos.find((x) => x.id === objeto.id);
              if (o) o.nombre = e.target.value;
            })
          }
        />
        <label className="vg-est-label">{t.color}</label>
        <input
          type="color"
          className="vg-est-color"
          value={objeto.color}
          onChange={(e) =>
            onMundo((m) => {
              const o = m.objetos.find((x) => x.id === objeto.id);
              if (o) o.color = e.target.value;
            })
          }
        />
        <label className="vg-est-label">{t.size} · {objeto.escala}</label>
        <input
          type="range"
          min={1}
          max={3}
          step={1}
          className="vg-est-range"
          value={objeto.escala}
          onChange={(e) =>
            onMundo((m) => {
              const o = m.objetos.find((x) => x.id === objeto.id);
              if (o) o.escala = Number(e.target.value);
            })
          }
        />
        <label className="vg-est-label">
          <span className="vg-est-fila">
            <input
              type="checkbox"
              checked={objeto.solido}
              onChange={(e) =>
                onMundo((m) => {
                  const o = m.objetos.find((x) => x.id === objeto.id);
                  if (o) o.solido = e.target.checked;
                })
              }
            />
            {t.solid}
          </span>
        </label>
        <div className="vg-est-titulo">{t.position} · {objeto.x + 1}·{objeto.y + 1}</div>
        <div className="vg-est-fila">
          <button className="vg-est-btn mini" onClick={onDuplicar}>{t.duplicate}</button>
          <button className="vg-est-btn mini peligro" onClick={onEliminar}>{t.delete}</button>
        </div>
        <p className="vg-est-nota" style={{ marginTop: 8 }}>
          {t.library}: {TIPOS_OBJETO.join(" · ")}
        </p>
      </div>
    );
  }

  if (personaje) {
    return (
      <div>
        <div className="vg-est-titulo">{t.props} · {t.character}</div>
        <label className="vg-est-label">{t.name}</label>
        <input
          className="vg-est-input"
          value={personaje.nombre}
          maxLength={40}
          onChange={(e) =>
            onMundo((m) => {
              const p = m.personajes.find((x) => x.id === personaje.id);
              if (p) p.nombre = e.target.value;
            })
          }
        />
        <label className="vg-est-label">{t.color}</label>
        <input
          type="color"
          className="vg-est-color"
          value={personaje.color}
          onChange={(e) =>
            onMundo((m) => {
              const p = m.personajes.find((x) => x.id === personaje.id);
              if (p) p.color = e.target.value;
            })
          }
        />
        <p className="vg-est-nota" style={{ marginTop: 10 }}>{t.moved}</p>
      </div>
    );
  }

  // el mundo entero
  return (
    <div>
      <div className="vg-est-titulo">{t.props} · {t.workspace}</div>
      <label className="vg-est-label">{t.name}</label>
      <input
        className="vg-est-input"
        value={mundo.nombre}
        maxLength={40}
        onChange={(e) => onMundo((m) => { m.nombre = e.target.value; })}
      />

      <label className="vg-est-label">{t.terrain}</label>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 4 }}>
        {TERRENOS.map((terreno) => (
          <button
            key={terreno}
            className="vg-est-btn mini"
            aria-pressed={mundo.tema.terreno === terreno}
            onClick={() => onMundo((m) => { m.tema.terreno = terreno; })}
            title={NOMBRE_TERRENO[terreno]}
            style={{ borderBottom: `3px solid ${PALETAS[terreno].tinte}` }}
          >
            {terreno.slice(0, 4)}
          </button>
        ))}
      </div>

      <label className="vg-est-label">{t.hour} · {String(mundo.tema.hora).padStart(2, "0")}:00</label>
      <input
        type="range"
        min={0}
        max={23}
        className="vg-est-range"
        value={mundo.tema.hora}
        onChange={(e) => onMundo((m) => { m.tema.hora = Number(e.target.value); })}
      />

      <label className="vg-est-label">{t.fog} · {mundo.tema.niebla}%</label>
      <input
        type="range"
        min={0}
        max={100}
        className="vg-est-range"
        value={mundo.tema.niebla}
        onChange={(e) => onMundo((m) => { m.tema.niebla = Number(e.target.value); })}
      />

      <label className="vg-est-label">{t.accent}</label>
      <input
        type="color"
        className="vg-est-color"
        value={`#${mundo.tema.acento}`}
        onChange={(e) => onMundo((m) => { m.tema.acento = e.target.value.replace("#", ""); })}
      />

      <div className="vg-est-titulo">{t.points}</div>
      {mundo.variables.length === 0 && <p className="vg-est-nota">{t.variable}: —</p>}
      {mundo.variables.map((v, i) => (
        <div className="vg-est-fila" key={`${v.nombre}-${i}`} style={{ marginBottom: 4 }}>
          <input
            className="vg-est-input"
            value={v.nombre}
            maxLength={40}
            onChange={(e) => onMundo((m) => { const x = m.variables[i]; if (x) x.nombre = e.target.value; })}
          />
          <input
            className="vg-est-input"
            type="number"
            min={-999}
            max={999}
            value={v.valor}
            style={{ width: 74 }}
            onChange={(e) => onMundo((m) => { const x = m.variables[i]; if (x) x.valor = Number(e.target.value) || 0; })}
          />
          <button
            className="vg-est-btn mini peligro"
            onClick={() => onMundo((m) => { m.variables.splice(i, 1); })}
            aria-label={t.delete}
          >
            ×
          </button>
        </div>
      ))}
      <button
        className="vg-est-btn mini"
        onClick={() =>
          onMundo((m) => {
            if (m.variables.length >= 12) return;
            m.variables.push({ nombre: `marcador${m.variables.length + 1}`, valor: 0 });
          })
        }
      >
        + {t.variable}
      </button>
    </div>
  );
}
