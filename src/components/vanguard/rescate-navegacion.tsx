"use client";

// ═══════════════════════════════════════════════════════════════════
// v447.1 · EL RESCATE DE LA PUERTA — que ninguna entrada se quede a medias
//
// El problema, medido: en el plan gratuito de Cloudflare Workers (10 ms de
// CPU) las páginas ya se sirven como archivos (v447.0) y entran SIEMPRE. Pero
// al pulsar un enlace dentro de la casa, Next no recarga: pide el trozo RSC
// (`/modulo?_rsc=…`) y lo pega. Esa petición sí la fabrica el Worker, y muere
// con `error code: 1102` entre una y cinco veces de cada ocho, al azar. Cuando
// muere, el router no tiene nada que pegar y la casa se queda donde estaba:
// parece que «te saca».
//
// La cura no es quitarle a la casa su forma de navegar (rápida, sin recargas,
// con sus puertas y sus barridos). Es un rescatador: se toma nota del destino
// en el momento del toque y, si 2,5 s después la casa sigue sin haber llegado,
// se pide la página entera. Las páginas enteras son archivos y no fallan
// jamás; el RSC sigue siendo el camino rápido cuando el Worker puede.
//
// Leyes que respeta:
//   · No secuestra nada: el clic sigue su curso normal (no hay preventDefault).
//   · Solo mira enlaces internos de la casa, sin target, sin descarga y sin
//     teclas de multiplicar (nueva pestaña, etc.).
//   · Un temporizador vivo a la vez, y se cancela si la casa ya se movió.
//   · Si el destino es la misma página (solo cambia el #ancla), no hace nada.
// ═══════════════════════════════════════════════════════════════════

import { useEffect } from "react";

const ESPERA_MS = 2500;

export function RescateNavegacion() {
  useEffect(() => {
    let temporizador: number | undefined;
    let destino = "";

    const yaEstamos = (url: URL) =>
      window.location.pathname === url.pathname &&
      window.location.search === url.search &&
      window.location.hash === url.hash;

    const alPulsar = (evento: MouseEvent) => {
      try {
        if (evento.defaultPrevented) return;
        if (evento.button !== 0) return;
        if (evento.metaKey || evento.ctrlKey || evento.shiftKey || evento.altKey) return;

        const objetivo = evento.target as Element | null;
        const enlace = objetivo?.closest?.("a[href]") as HTMLAnchorElement | null;
        if (!enlace) return;
        if (enlace.target && enlace.target !== "_self") return;
        if (enlace.hasAttribute("download")) return;
        if (enlace.dataset.sinRescate === "1") return;

        const url = new URL(enlace.href, window.location.href);
        if (url.origin !== window.location.origin) return;
        if (url.protocol !== "http:" && url.protocol !== "https:") return;
        if (yaEstamos(url)) return;

        destino = url.pathname + url.search + url.hash;
        if (temporizador) window.clearTimeout(temporizador);
        temporizador = window.setTimeout(() => {
          try {
            const ahora = window.location.pathname + window.location.search + window.location.hash;
            if (ahora !== destino) window.location.assign(destino);
          } catch {
            /* si el navegador no deja, no se toca nada */
          }
        }, ESPERA_MS);
      } catch {
        /* nunca romper la navegación normal por un fallo del rescatador */
      }
    };

    // Si la casa SÍ llega, el temporizador se retira en cuanto cambia la ruta.
    const alCambiar = () => {
      if (temporizador) {
        window.clearTimeout(temporizador);
        temporizador = undefined;
      }
    };

    document.addEventListener("click", alPulsar, true);
    window.addEventListener("popstate", alCambiar);
    return () => {
      document.removeEventListener("click", alPulsar, true);
      window.removeEventListener("popstate", alCambiar);
      if (temporizador) window.clearTimeout(temporizador);
    };
  }, []);

  return null;
}
