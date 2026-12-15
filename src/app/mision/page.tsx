import type { Metadata } from "next";
import { PrimeraMision } from "./primera-mision";
import { Mission100 } from "@/components/vanguard/mission-100";
import { PortadaSala } from "@/components/vanguard/portada-sala";
import { PlayerPing } from "@/components/vanguard/player-ping";
import { PresencePing, LiveTitle } from "@/components/vanguard/presence-ping";
// v476.12 · su piel inmersiva viaja con esta página, no con toda la casa.
import "@/app/piel-salas.css";
// v476.13 · hojas de ruta: solo lo que esta página pinta.
import "@/app/animaciones-generadas-rutas.css";

// v37 MISIÓN 100 — centro de mando directo para la campaña de enlaces.
// El comandante la abre en el móvil: https://vanguard.vanguard-casa.workers.dev/mision
// Página utilitaria: no se indexa (el SEO vive en / y /guerra-hoy).

export const metadata: Metadata = {
  title: "Primera misión en Vanguard · Explora el Atlas",
  description:
    "Haz tu primera práctica con el Atlas de Vanguard, sin cuenta. La campaña de enlaces sigue disponible en la misma página.",
  robots: { index: false, follow: false },
};

export default function MisionPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <PrimeraMision />
      <section id="campana-mision-100" aria-label="Campaña de enlaces Misión 100">
        {/* v402.0 — portada de sala del módulo Juego (la tira de noticias ya la da el teletipo) */}
        <PortadaSala ruta="/mision"
          imagen="/imagenes-reales/pentagono.jpg"
          alt="Oficina de reclutamiento en penumbra con un cartel de llamada a filas"
          volanta="Juego · Misión 100"
          titulo="Misión 100"
          nivel="p"
          sumario="Repartir cien enlaces y reclutar cien jugadores. Cada mensaje listo para copiar, por canal, con su enlace rastreado."
          anclas={[
            { etiqueta: "El Cuartel", href: "/cuartel" },
            { etiqueta: "Tu perfil", href: "/perfil" },
          ]}
          acento="#e8c56a"
        />
        <div className="mx-auto max-w-3xl px-3 sm:px-4 py-8 md:py-10">
          {/* v39.1: el visitante cuenta como jugador sin esperar al socket */}
          <PlayerPing />
          {/* v42: latido de presencia EN VIVO + auto-idioma */}
          <PresencePing />
          {/* v42.3: título de pestaña EN VIVO */}
          <LiveTitle />
          <Mission100 standalone />
        </div>
      </section>
    </main>
  );
}
