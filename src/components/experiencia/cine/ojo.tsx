"use client";

// ═══════════════════════════════════════════════════════════════════
// ① EL OJO QUE NUNCA DUERME — la entrada de la primera vez (portada)
//
// Los elementos de verdad: las cifras que rodean el iris NO son decorado.
// Salen del censo del atlas (249 países), de los teatros de la agencia (9),
// de la fototeca real (50 fotos) y de los diccionarios propios (8 idiomas).
// Si mañana el censo crece, la entrada lo dice sin que nadie edite nada.
//
// Se ve UNA vez por aparato (localStorage). Con `prefers-reduced-motion` el
// CSS la salta al último fotograma —que es invisible— y no estorba.
// ═══════════════════════════════════════════════════════════════════

import { useEffect, useState } from "react";
import { useIdentidad } from "@/components/identidad/proveedor";
import { useEscena } from "./marco";
import type { CifrasCine } from "@/lib/experiencia/cine";
import { useT } from "@/lib/i18n";
import "./cine.css";

const CLAVE = "vg:cine:ojo:v1";
const DURACION = 4200;

export function CineOjo({ cifras }: { cifras: CifrasCine }) {
  const identidad = useIdentidad();
  // ?cine=1 la repite a propósito: una entrada que solo se puede ver una vez y
  // no se puede recuperar es una entrada que nadie puede enseñar a nadie.
  const [pedida, setPedida] = useState(false);
  useEffect(() => {
    try {
      if (["1", "micro", "gran"].includes(new URLSearchParams(window.location.search).get("cine") ?? "")) setPedida(true);
    } catch {
      /* sin query legible, no hay repetición: la entrada ya se vio o no */
    }
  }, []);
  if (!pedida || !identidad.b.movimiento) return null;
  return <EscenaOjo cifras={cifras} />;
}

function EscenaOjo({ cifras }: { cifras: CifrasCine }) {
  const { estado, saltar, ritmo } = useEscena({ id: "ojo", ms: DURACION });
  const { t } = useT();

  if (estado === "fin") return null;

  // 72 radios: el iris gira despacio y el ojo parece mirar, no posar.
  const radios = Array.from({ length: 72 }, (_, i) => {
    const a = (i * 360) / 72;
    const largo = i % 6 === 0;
    return (
      <line
        key={i}
        className={largo ? "vxc-ojo-rayo vxc-ojo-rayo--largo" : "vxc-ojo-rayo"}
        x1={0}
        y1={-34}
        x2={0}
        y2={largo ? -84 : -78}
        transform={`rotate(${a})`}
      />
    );
  });

  return (
    <div
      className="vxc vxc-ojo"
      data-estado={estado} style={ritmo}
      role="dialog"
      aria-modal="false"
      aria-label={t("cine.ojo.entrada")}
    >
      <div className="vxc-ojo-velo" aria-hidden="true" />
      <div className="vxc-ojo-punto" aria-hidden="true" />

      <div className="vxc-ojo-escena" aria-hidden="true">
        <svg className="vxc-ojo-iris" viewBox="-100 -100 200 200" role="presentation">
          <circle className="vxc-ojo-fondo" r="90" />
          <circle className="vxc-ojo-anillo" r="90" />
          <circle className="vxc-ojo-anillo-fino" r="80" />
          <g>{radios}</g>
          <circle className="vxc-ojo-pupila" r="22" />
          <circle className="vxc-ojo-brillo" cx="-14" cy="-16" r="5.5" />
        </svg>
        <span className="vxc-ojo-destello" />
        <span className="vxc-ojo-tapa vxc-ojo-tapa--a" />
        <span className="vxc-ojo-tapa vxc-ojo-tapa--b" />
      </div>

      <ul className="vxc-ojo-cifras">
        <li style={{ ["--d" as string]: "1.35s" }}>
          <b>{cifras.paises}</b>
          <span>{t("cine.ojo.paises")}</span>
        </li>
        <li style={{ ["--d" as string]: "1.55s" }}>
          <b>{cifras.teatros}</b>
          <span>{t("cine.ojo.teatros")}</span>
        </li>
        <li style={{ ["--d" as string]: "1.75s" }}>
          <b>{cifras.fotos}</b>
          <span>{t("cine.ojo.fotos")}</span>
        </li>
        <li style={{ ["--d" as string]: "1.95s" }}>
          <b>{cifras.idiomas}</b>
          <span>{t("cine.ojo.idiomas")}</span>
        </li>
      </ul>

      <div className="vxc-ojo-copy">
        <h2>{t("cine.ojo.titulo")}</h2>
        <p>{t("cine.ojo.fuentes")}</p>
      </div>

      <button type="button" className="vxc-ojo-saltar" onClick={saltar}>
        {t("cine.saltar")} →
      </button>
    </div>
  );
}
