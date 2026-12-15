// ============================================================
// v402.6 LOS NUEVE MÓDULOS — /modulos: el índice de la casa.
// Todo lo que Vanguard tiene además de noticias, módulo a módulo.
// ============================================================
import type { Metadata } from "next";
import Link from "next/link";
import { ModulosRejilla } from "@/components/portada/modulos-rejilla";
import { BarraExplorar } from "@/components/portada/barra-explorar";
import { MODULOS, MODULOS_PUBLICOS } from "@/components/portada/modulos";
// v403.8 LA PUERTA: el mapa de TODAS las salas de la casa, no solo las de los
// módulos. Las 156 pestañas del cuartel clásico, en sus 20 constelaciones, con
// su puerta. OJO: son dos censos distintos y los dos son ciertos — las puertas
// de módulo son rutas con página (hoy 115, contadas aquí en vivo desde
// modulos.ts) y estas 156 son pestañas del cuartel, que no tienen ruta propia.
import { MapaConstelaciones } from "@/components/vanguard/mapa-constelaciones";
import { CONSTELACIONES, TOTAL_SALAS } from "@/lib/vanguard/mapa-salas";
// v476.13 · hojas de ruta: solo lo que esta página pinta.
import "@/app/operacion-rutas.css";

const SALAS = MODULOS_PUBLICOS.reduce((t, m) => t + m.pestanas.length, 0); // hoy 115: no escribir el número a mano

export const metadata: Metadata = {
  title: "Los módulos de Vanguard — mucho más que noticias",
  description: `Los ${MODULOS_PUBLICOS.length} módulos de Vanguard y sus ${SALAS} salas: conflictos, mapa 3D, conocimiento, secretos, arsenal, datos vivos, medios y juego.`,
  alternates: { canonical: "/modulos" },
};

export default function Modulos() {
  const estado = MODULOS.find((m) => m.id === "estado");
  return (
    <main className="vx vx-modulos">
      <section className="vx-sec vx-modulos-cab">
        <div className="vx-wrap">
          <span className="vx-sello">Índice de la casa</span>
          <h1>Mucho más que noticias</h1>
          <p>
            {MODULOS_PUBLICOS.length} módulos y {SALAS} salas para entender el mundo: elige por dónde entrar.
          </p>
          <BarraExplorar />
        </div>
      </section>
      <section className="vx-sec" aria-label="Mapa de todas las salas" id="mapa">
        <div className="vx-wrap">
          <span className="vx-sello">El mapa completo</span>
          <h2>Las {TOTAL_SALAS} salas de la casa</h2>
          <p>
            Todo lo que VANGUARD tiene por dentro, en {CONSTELACIONES.length} constelaciones. Cada sala abre en el
            cuartel, donde siempre ha vivido — ahora con mapa.
          </p>
          <MapaConstelaciones />
        </div>
      </section>
      <section className="vx-sec" aria-label="Módulos">
        <div className="vx-wrap">
          <ModulosRejilla />
          {estado && (
            <p className="vx-modulos-pie">
              ¿Quieres ver la casa por dentro? <Link href="/modulo/estado">{estado.nombre}</Link> · {estado.pestanas.length} salas
            </p>
          )}
        </div>
      </section>
    </main>
  );
}
