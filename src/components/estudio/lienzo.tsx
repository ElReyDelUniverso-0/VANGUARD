"use client";

// ============================================================
// v474.0 EL ESTUDIO — EL TABLERO
//
// Pinta un mundo sin una sola imagen: casillas calculadas (terreno.ts),
// objetos en SVG y el cielo de la hora. Es el MISMO componente en el editor
// y en el reproductor: lo que el creador ve es exactamente lo que se juega.
// ============================================================

import dynamic from "next/dynamic";
import { studioTextos } from "@/lib/estudio/studio-idiomas";
const Escena3D = dynamic(() => import("./escena-3d"), { ssr: false });

import { LADO, type Mundo, type Objeto, type TipoObjeto } from "@/lib/estudio/modelo";
import type { Estado } from "@/lib/estudio/motor";
import { aclarar, cieloPorHora, colorCasilla, luzPorHora, oscurecer } from "@/lib/estudio/terreno";

type Props = {
  vista3d?: boolean;
  idioma?: string;
  mundo: Mundo;
  /** estado vivo de la partida; en el editor se pasa null y se usa el mundo */
  estado: Estado | null;
  modo: "editar" | "probar";
  herramienta: string;
  seleccion: string;
  onCasilla?: (x: number, y: number) => void;
  onObjeto?: (id: string) => void;
  onPersonaje?: () => void;
};

/** La forma de cada pieza. Determinista, sin assets. */
export function FormaObjeto({ tipo, color, escala = 1 }: { tipo: TipoObjeto; color: string; escala?: number }) {
  const claro = aclarar(color, 0.28);
  const oscuro = oscurecer(color, 0.42);
  const s = 0.72 + escala * 0.14;
  const transform = `translate(${(1 - s) / 2} 0) scale(${s})`;
  const comunes = { transform, transformOrigin: "50% 100%" } as const;

  switch (tipo) {
    case "arbol":
      return (
        <svg viewBox="0 0 100 100" style={comunes} aria-hidden>
          <rect x="44" y="58" width="12" height="34" fill={oscuro} rx="3" />
          <circle cx="50" cy="40" r="26" fill={color} />
          <circle cx="40" cy="32" r="16" fill={claro} opacity=".75" />
        </svg>
      );
    case "torre":
      return (
        <svg viewBox="0 0 100 100" style={comunes} aria-hidden>
          <rect x="26" y="26" width="48" height="68" fill={color} rx="4" />
          <rect x="26" y="26" width="48" height="10" fill={claro} rx="4" />
          <rect x="38" y="48" width="10" height="14" fill={oscuro} rx="2" />
          <rect x="56" y="48" width="10" height="14" fill={oscuro} rx="2" />
        </svg>
      );
    case "puerta":
      return (
        <svg viewBox="0 0 100 100" style={comunes} aria-hidden>
          <path d="M24 94V52a26 26 0 0 1 52 0v42z" fill={oscuro} />
          <path d="M32 94V52a18 18 0 0 1 36 0v42z" fill={color} />
          <circle cx="62" cy="72" r="4" fill={claro} />
        </svg>
      );
    case "cofre":
      return (
        <svg viewBox="0 0 100 100" style={comunes} aria-hidden>
          <rect x="18" y="48" width="64" height="42" rx="5" fill={color} />
          <path d="M18 48a32 26 0 0 1 64 0z" fill={claro} />
          <rect x="44" y="56" width="12" height="18" rx="2" fill={oscuro} />
        </svg>
      );
    case "antorcha":
      return (
        <svg viewBox="0 0 100 100" style={comunes} aria-hidden>
          <rect x="45" y="52" width="10" height="42" rx="3" fill={oscuro} />
          <circle cx="50" cy="38" r="17" fill={color} opacity=".35" />
          <circle cx="50" cy="38" r="10" fill={claro} />
        </svg>
      );
    case "bandera":
      return (
        <svg viewBox="0 0 100 100" style={comunes} aria-hidden>
          <rect x="28" y="18" width="7" height="76" rx="3" fill={oscuro} />
          <path d="M35 22h44l-12 15 12 15H35z" fill={color} />
        </svg>
      );
    case "agua":
      return (
        <svg viewBox="0 0 100 100" style={comunes} aria-hidden>
          <rect x="4" y="46" width="92" height="50" rx="6" fill={color} opacity=".9" />
          <path d="M12 60q14-8 28 0t28 0 20 0" stroke={claro} strokeWidth="4" fill="none" opacity=".7" />
          <path d="M12 76q14-8 28 0t28 0 20 0" stroke={claro} strokeWidth="4" fill="none" opacity=".4" />
        </svg>
      );
    case "meta":
      return (
        <svg viewBox="0 0 100 100" style={comunes} aria-hidden>
          <circle cx="50" cy="50" r="34" fill="none" stroke={color} strokeWidth="7" opacity=".85" />
          <circle cx="50" cy="50" r="20" fill="none" stroke={claro} strokeWidth="4" opacity=".7" />
          <circle cx="50" cy="50" r="7" fill={color} />
        </svg>
      );
    case "bloque":
    default:
      return (
        <svg viewBox="0 0 100 100" style={comunes} aria-hidden>
          <rect x="12" y="22" width="76" height="72" rx="6" fill={color} />
          <rect x="12" y="22" width="76" height="12" rx="6" fill={claro} />
          <rect x="20" y="46" width="26" height="20" rx="3" fill={oscuro} opacity=".65" />
        </svg>
      );
  }
}

export function Tablero({
  vista3d = false,
  idioma = "es",
  mundo,
  estado,
  modo,
  herramienta,
  seleccion,
  onCasilla,
  onObjeto,
  onPersonaje,
}: Props) {
  const cielo = cieloPorHora(mundo.tema.hora);
  const luz = luzPorHora(mundo.tema.hora);
  const esProbar = modo === "probar" && estado !== null;

  // objetos vivos: en modo prueba manda el estado del motor; en edición, el mundo
  const objetos = mundo.objetos
    .map((o) => {
      const vivo = estado?.objetos[o.id];
      if (esProbar && vivo?.oculto) return null;
      return {
        ...o,
        x: vivo?.x ?? o.x,
        y: vivo?.y ?? o.y,
        color: vivo?.color ?? o.color,
      } as Objeto;
    })
    .filter((o): o is Objeto => o !== null);

  const jugador = esProbar && estado ? estado.jugador : mundo.personajes[0];
  const personaje = mundo.personajes.find((p) => p.id === jugador?.id) ?? mundo.personajes[0];

  if (vista3d) return <Escena3D mundo={mundo} estado={estado} seleccion={seleccion} onCasilla={onCasilla} onObjeto={onObjeto} onPersonaje={onPersonaje} t={studioTextos(idioma)} />;

  return (
    <div className="vg-est-marco">
      <div
        className="vg-est-tablero"
        style={{
          background: `linear-gradient(180deg, ${cielo.arriba}, ${cielo.medio} 55%, ${cielo.abajo})`,
        }}
      >
        {Array.from({ length: LADO * LADO }, (_, i) => {
          const x = i % LADO;
          const y = Math.floor(i / LADO);
          return (
            <div
              key={i}
              className="vg-est-casilla"
              style={{ background: colorCasilla(mundo.tema, x, y) }}
              onClick={() => onCasilla?.(x, y)}
              role={onCasilla ? "button" : undefined}
              tabIndex={-1}
              aria-label={`Casilla ${x + 1}, ${y + 1}`}
            />
          );
        })}

        {objetos.map((o) => (
          <div
            key={o.id}
            className={`vg-est-obj${esProbar ? " tocable" : ""}${seleccion === o.id ? " seleccionado" : ""}`}
            style={{
              left: `${(o.x * 100) / LADO}%`,
              top: `${(o.y * 100) / LADO}%`,
              width: `${100 / LADO}%`,
              height: `${100 / LADO}%`,
              zIndex: 4,
            }}
            onClick={(e) => {
              e.stopPropagation();
              onObjeto?.(o.id);
            }}
            title={o.nombre}
          >
            <FormaObjeto tipo={o.tipo} color={o.color} escala={o.escala} />
          </div>
        ))}

        {personaje && (
          <div
            className="vg-est-jugador"
            style={{
              left: `${((jugador?.x ?? personaje.x) * 100) / LADO}%`,
              top: `${((jugador?.y ?? personaje.y) * 100) / LADO}%`,
              width: `${100 / LADO}%`,
              height: `${100 / LADO}%`,
              cursor: !esProbar && herramienta === "personaje" ? "pointer" : "default",
            }}
            onClick={(e) => {
              e.stopPropagation();
              onPersonaje?.();
            }}
            title={personaje.nombre}
          >
            <svg viewBox="0 0 100 100" aria-hidden>
              <ellipse cx="50" cy="88" rx="22" ry="6" fill="#000" opacity=".45" />
              <circle cx="50" cy="38" r="19" fill={personaje.color} />
              <path d="M31 92V64a19 19 0 0 1 38 0v28z" fill={personaje.color} opacity=".85" />
              <circle cx="43" cy="35" r="3.4" fill="#0b0f18" />
              <circle cx="57" cy="35" r="3.4" fill="#0b0f18" />
            </svg>
          </div>
        )}

        {/* la luz de la hora: el mundo se oscurece de verdad */}
        <div className="vg-est-noche" style={{ opacity: Math.max(0, 1 - luz) * 0.72 }} />
        {mundo.tema.niebla > 0 && (
          <div className="vg-est-niebla" style={{ opacity: (mundo.tema.niebla / 100) * 0.55 }} />
        )}
      </div>
    </div>
  );
}
