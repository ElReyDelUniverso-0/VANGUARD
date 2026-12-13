"use client";

// ═══════════════════════════════════════════════════════════════════
// v476.0 · EL MARCO DE LAS CINEMÁTICAS
//
// Las ocho escenas comparten un solo motor, y el motor son tres leyes:
//
//   ① SIEMPRE SE PUEDE SALTAR. El botón está desde el primer fotograma, no
//      aparece cuando la escena ya te ha aburrido. Saltar deja el ÚLTIMO
//      fotograma en pantalla (nunca una pantalla en negro).
//   ② EL MOVIMIENTO NO ES OBLIGATORIO. Si el aparato pide menos movimiento
//      (prefers-reduced-motion), el CSS salta al último fotograma sin que
//      intervenga el JavaScript — también cuando el JavaScript no llega.
//   ③ SE MIDE, Y SE MIDE POCO. Un aviso al empezar, otro al terminar y otro al
//      saltar (con el segundo en que se saltó). Nada más: ni identificadores,
//      ni intereses, ni historiales. El colector es el de la MISIÓN 003
//      (/api/mision003/medida), que ya existe y suma por día.
//
// Y una consecuencia honesta: como las animaciones son CSS, la escena se ve
// aunque el JavaScript falle; el motor solo añade el botón, la repetición y la
// medida.
// ═══════════════════════════════════════════════════════════════════

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { useT } from "@/lib/i18n";

export type EstadoCine = "espera" | "corriendo" | "fin";

/** Lo ya avisado en esta visita: una escena no manda el mismo aviso dos veces. */
const yaAvisado = new Set<string>();

/**
 * Un aviso al colector anónimo de la MISIÓN 003. Fail-soft de verdad: si la
 * red falla, si el navegador no tiene sendBeacon o si la ruta no está, aquí no
 * pasa nada y la escena sigue igual.
 */
export function medirCine(fila: string): void {
  if (typeof window === "undefined") return;
  if (yaAvisado.has(fila)) return;
  yaAvisado.add(fila);
  try {
    const cuerpo = JSON.stringify({ eventos: [{ fila, ts: Date.now() }] });
    if (typeof navigator.sendBeacon === "function") {
      const ok = navigator.sendBeacon(
        "/api/mision003/medida",
        new Blob([cuerpo], { type: "application/json" }),
      );
      if (ok) return;
    }
    void fetch("/api/mision003/medida", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: cuerpo,
      keepalive: true,
    }).catch(() => {
      /* medir jamás rompe una escena */
    });
  } catch {
    /* idem */
  }
}

/**
 * El estado de una escena. `ms` es la duración declarada; cuando llega, la
 * escena pasa a «fin» (último fotograma). Con `ms: null` la escena se gobierna
 * sola (las que animan con canvas) y el marco solo presta el salto.
 */
export function useEscena({
  id,
  ms = null,
  auto = true,
}: {
  id: string;
  ms?: number | null;
  auto?: boolean;
}): {
  estado: EstadoCine;
  saltar: () => void;
  repetir: () => void;
  /** true si el aparato pide menos movimiento (lo decide el CSS; esto es solo para el texto) */
  quieto: boolean;
  duracion: number | null;
  ritmo: CSSProperties;
} {
  const [estado, setEstado] = useState<EstadoCine>(auto ? "corriendo" : "espera");
  const [quieto, setQuieto] = useState(false);
  const [modo, setModo] = useState("");
  useEffect(() => {
    setModo(new URLSearchParams(window.location.search).get("cine") ?? "");
  }, []);
  const duracion = ms === null ? null : modo === "micro" ? 800 : modo === "gran" ? 9000 : Math.min(4000, ms);
  const ritmo = { "--vxc-tempo": duracion && ms ? duracion / ms : 1 } as CSSProperties;
  const inicio = useRef(0);
  const resultado = useRef(false);

  const arrancar = useCallback(() => {
    setEstado("corriendo");
  }, []);

  useEffect(() => {
    try {
      const m = window.matchMedia("(prefers-reduced-motion: reduce)");
      setQuieto(m.matches);
      const al = () => setQuieto(m.matches);
      m.addEventListener("change", al);
      return () => m.removeEventListener("change", al);
    } catch {
      return;
    }
  }, []);

  // La primera vez que corre, se anuncia (una vez por visita).
  useEffect(() => {
    if (estado === "corriendo" && inicio.current === 0) {
      inicio.current = Date.now();
      medirCine(`cine-${id}`);
    }
  }, [estado, id]);

  useEffect(() => {
    if (estado !== "corriendo" || duracion === null) return;
    const reducido = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    const t = window.setTimeout(() => {
      setEstado("fin");
      if (!resultado.current) {
        resultado.current = true;
        medirCine(`cine-${id}-fin`);
      }
    }, reducido || quieto ? 0 : duracion);
    return () => window.clearTimeout(t);
  }, [estado, duracion, id, quieto]);

  const saltar = useCallback(() => {
    const s = inicio.current ? Math.min(30, Math.max(0, Math.round((Date.now() - inicio.current) / 1000))) : 0;
    if (!resultado.current) {
      resultado.current = true;
      medirCine(`cine-${id}-salta-${s}`);
    }
    setEstado("fin");
  }, [id]);

  const repetir = useCallback(() => {
    arrancar();
  }, [arrancar]);

  return { estado, saltar, repetir, quieto, duracion, ritmo };
}

/**
 * Primera vez en este aparato. Devuelve false en el HTML del servidor (una
 * intro no puede retrasar el primer byte de nadie) y true tras montar solo si
 * la marca no estaba puesta. Al aparecer, deja la marca: la intro se ve UNA vez.
 */
export function usePrimeraVez(clave: string): boolean {
  const [primera, setPrimera] = useState(false);
  useEffect(() => {
    try {
      if (window.localStorage.getItem(clave)) return;
      window.localStorage.setItem(clave, String(Date.now()));
      setPrimera(true);
    } catch {
      /* sin almacén no hay intro: mejor la casa sin ceremonia que con error */
    }
  }, [clave]);
  return primera;
}

/** El botón de siempre: saltar mientras corre, repetir cuando ha terminado. */
export function Controles({
  estado,
  onSaltar,
  onRepetir,
  nota,
  clase = "",
}: {
  estado: EstadoCine;
  onSaltar: () => void;
  onRepetir: () => void;
  /** línea honesta bajo los botones: la fuente, el recuento o el aviso */
  nota?: string;
  clase?: string;
}) {
  const { t } = useT();
  return (
    <div className={`vxc-controles ${clase}`}>
      {estado === "fin" ? (
        <button type="button" className="vxc-boton" onClick={(event) => {
          const escena = event.currentTarget.closest(".vxc");
          onRepetir();
          requestAnimationFrame(() => {
            if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
            for (const animacion of escena?.getAnimations?.({ subtree: true }) ?? []) {
              if ("animationName" in animacion) {
                animacion.currentTime = 0;
                animacion.play();
              }
            }
          });
        }}>
          {t("cine.repetir")} <span aria-hidden="true">↺</span>
        </button>
      ) : (
        <button type="button" className="vxc-boton" onClick={onSaltar}>
          {t("cine.saltar")} <span aria-hidden="true">→</span>
        </button>
      )}
      {nota ? <p className="vxc-nota">{nota}</p> : null}
    </div>
  );
}
