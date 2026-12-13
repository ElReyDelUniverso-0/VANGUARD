"use client";

// ═══════════════════════════════════════════════════════════════════
// ⑥ LA FORJA — la puerta de los creadores (/creadores)
//
// Yunque, martillo y chispas: eso es el decorado. Lo que se enciende al final
// son las OBRAS REALES publicadas en la consulta de la forja, con el nombre real de quien las
// firmó, traídas de /api/creadores/obras (solo las aprobadas por moderación).
//
// Si no hay ninguna, la escena no se disfraza: el yunque está vacío, se dice, y
// la puerta que se ofrece es la de publicar. Una forja vacía es información,
// no un fracaso que haya que tapar con obras inventadas.
// ═══════════════════════════════════════════════════════════════════

import { useEffect, useState } from "react";
import { Controles, useEscena } from "./marco";
import { useT } from "@/lib/i18n";
import "./cine.css";

type Obra = { id: string; titulo: string; autor: string; clase: string; resumen: string };
type Respuesta = { obras?: Obra[]; total?: number; porClase?: Record<string, number>; error?: string };

const DURACION = 3200;

/** Las chispas: doce trayectorias distintas, ninguna igual a otra. */
const CHISPAS = Array.from({ length: 12 }, (_, i) => {
  const ang = (-150 + i * 25) * (Math.PI / 180);
  const dist = 26 + ((i * 37) % 42);
  return {
    cx: Math.round(Math.cos(ang) * dist * 1.6),
    cy: Math.round(Math.sin(ang) * dist),
    d: (0.95 + (i % 4) * 0.06).toFixed(2) + "s",
  };
});

export function CineForja() {
  const { estado, saltar, repetir, ritmo } = useEscena({ id: "forja", ms: DURACION });
  const { t } = useT();
  const [obras, setObras] = useState<Obra[] | null>(null);
  const [total, setTotal] = useState(0);
  const [fallo, setFallo] = useState(false);

  useEffect(() => {
    let vivo = true;
    (async () => {
      try {
        const r = await fetch("/api/creadores/obras?orden=recientes&limite=4", { cache: "no-store" });
        const d = (await r.json()) as Respuesta;
        if (!r.ok || d.error || !Array.isArray(d.obras)) throw new Error("Forja no disponible");
        if (!vivo) return;
        const lista = d.obras;
        setObras(lista);
        setTotal(typeof d.total === "number" ? d.total : lista.length);
        setFallo(false);
      } catch {
        if (vivo) {
          setObras([]);
          setFallo(true);
        }
      }
    })();
    return () => {
      vivo = false;
    };
  }, []);

  return (
    <figure className="vxc vxc-forja" data-estado={estado} style={ritmo}>
      <div className="vxc-forja-escena">
        <span className="vxc-forja-resplandor" aria-hidden="true" />
        <span className="vxc-forja-martillo" aria-hidden="true" />
        {CHISPAS.map((c, i) => (
          <span
            key={i}
            className="vxc-forja-chispa"
            aria-hidden="true"
            style={{ ["--cx" as string]: `${c.cx}px`, ["--cy" as string]: `${c.cy}px`, animationDelay: `calc(${c.d} * var(--vxc-tempo, 1))` }}
          />
        ))}
        <svg viewBox="0 0 300 150" role="presentation" aria-hidden="true">
          <defs>
            <linearGradient id="vxc-yunque" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#3c4552" />
              <stop offset="1" stopColor="#151a21" />
            </linearGradient>
          </defs>
          {/* el yunque: la silueta de siempre, dibujada aquí para no pedir una imagen */}
          <path d="M40 92h112l-10 14h-92z" fill="url(#vxc-yunque)" />
          <path d="M52 106h88l-14 22h-60z" fill="url(#vxc-yunque)" />
          <path d="M74 128h44v10H74z" fill="#1b2129" />
          <rect x="150" y="86" width="118" height="7" rx="3" fill="#262e38" />
          <rect x="176" y="93" width="66" height="47" rx="4" fill="#10151b" />
          <circle cx="209" cy="116" r="9" fill="#0a0e13" stroke="rgba(223,193,140,.35)" />
        </svg>
      </div>

      {obras === null ? (
        <p className="vxc-forja-vacio">{t("cine.cargando")}</p>
      ) : obras.length > 0 ? (
        <div className="vxc-forja-obras">
          {obras.map((o) => (
            <a key={o.id} className="vxc-forja-obra" href={`/creadores/obra/${o.id}`}>
              <small>
                {o.clase} · firmada por {o.autor}
              </small>
              <b>{o.titulo}</b>
            </a>
          ))}
        </div>
      ) : (
        <p className="vxc-forja-vacio">
          {fallo
            ? "La forja no responde ahora mismo: no hay obras que enseñar, y no se inventa ninguna."
            : "El yunque está vacío: todavía no hay ninguna obra aprobada en la forja. "}
          {fallo ? null : <a href="/creadores/publicar">Publicar una obra ↗</a>}
        </p>
      )}

      <figcaption className="vxc-forja-pie">
        <Controles
          estado={estado}
          onSaltar={saltar}
          onRepetir={repetir}
          nota={
            obras && obras.length > 0
              ? `${total} obra${total === 1 ? "" : "s"} aprobada${total === 1 ? "" : "s"} en la consulta de la forja, con el nombre de quien la firmó. Fuente: /api/creadores/obras (moderación de la casa).`
              : "Fuente: /api/creadores/obras. Las obras pasan por moderación antes de encenderse aquí; si no hay, se dice."
          }
        />
      </figcaption>
    </figure>
  );
}
