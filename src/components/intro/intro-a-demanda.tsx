"use client";

// v464.0 · LA ENTRADA, SOLO SI SE PIDE
//
// v458.3 dejó la entrada a la vista únicamente con ?intro — quien llega normal
// entra directo a la casa. Pero el componente seguía montado en el layout de
// TODAS las páginas: su árbol (14 KB) viajaba en el payload RSC de cada una de
// las 203, más 5 KB de guion en línea, para algo que casi nadie ve.
//
// Medido en /privacidad: 14 KB de árbol + 5 KB de guion. Aquí se carga sólo si
// la dirección lo pide, con import dinámico: si no hay ?intro, no se descarga
// ni se hidrata nada.
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const IntroVanguard = dynamic(
  () => import("./intro-vanguard").then((m) => m.IntroVanguard),
  { ssr: false }
);

export function IntroADemanda() {
  const [pedida, setPedida] = useState(false);

  useEffect(() => {
    try {
      if (/[?&]intro(=|&|$)/.test(window.location.search)) setPedida(true);
    } catch {
      // sin ventana no hay entrada: nunca fue obligatoria
    }
  }, []);

  return pedida ? <IntroVanguard /> : null;
}
