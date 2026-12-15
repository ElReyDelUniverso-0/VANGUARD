// ═══════════════════════════════════════════════════════════════════
// v432.0 · /orden — la sección principal de VANGUARD
//
// El Dueño: «todos los módulos deben estar en la sección principal». Esta es
// esa sección: un solo documento con todas las divisiones, sus módulos
// y las salas reales de cada uno, más lo que estaba enterrado en el cuartel.
// Lee de modulos.ts a través de lib/operacion/orden.ts: no inventa rutas.
// ═══════════════════════════════════════════════════════════════════
import type { Metadata } from "next";
import { EnlacesNucleo } from "@/components/vanguard/enlaces-nucleo";
import { OrdenDeBatalla } from "@/components/operacion/orden-de-batalla";
import { SalasDelCuartel } from "@/components/operacion/salas-del-cuartel";
import { TOTAL_MODULOS, TOTAL_SALAS, ARBOL } from "@/lib/operacion/orden";
// v476.12 · la piel viva de la casa solo se pinta aquí.
import "@/app/vivo.css";
// v476.13 · hojas de ruta: solo lo que esta página pinta.
import "@/app/operacion-rutas.css";
import "@/app/pantallas-rutas.css";

export const metadata: Metadata = {
  title: "Orden de batalla · toda la casa en un solo cuerpo",
  description: `Las ${TOTAL_SALAS} salas de VANGUARD ordenadas en ${ARBOL.length} divisiones y ${TOTAL_MODULOS} módulos, con lo que estaba enterrado en el cuartel. Un índice, ningún botón que tape a otro.`,
  alternates: { canonical: "/orden" },
};

export default function OrdenPage() {
  return (
    <main className="op-orden-pag">
      {/* v435.2: quien llega aquí por primera vez no debería comerse 92 salas de
          golpe. Esta banda lleva a la guía; no tapa nada, va en el flujo. */}
      <nav className="op-banda-guia" aria-label="Guía para quien llega">
        <p>
          <b>¿Primera vez en la casa?</b> Hay una guía de 7 minutos que te deja
          andando, y cada sala tiene su ficha con un ejemplo real.
        </p>
        <a href="/descubrir">Descubrir Vanguard →</a>
      </nav>
      <OrdenDeBatalla />
      <SalasDelCuartel />
    
        {/* v472.0 LA COBERTURA (MISIÓN 002) — puertas conectadas: ida y vuelta */}
        <section className="max-w-4xl mx-auto px-4 sm:px-5 pb-12">
          <EnlacesNucleo enlaces={[
          {
            etiqueta: "LA SALA DE LOS SÍMBOLOS ▸",
            ruta: "/simbolos",
            motivo: "los signos vivos con los que la casa se representa",
            tipoRelacion: "modulo_de",
          },
          {
            etiqueta: "AUDITORÍA DE CRECIMIENTO ▸",
            ruta: "/crecimiento",
            motivo: "lo que la casa mide y lo que declara no medir, con el origen de cada dato",
            tipoRelacion: "modulo_de",
          },
          {
            etiqueta: "METODOLOGÍA PÚBLICA ▸",
            ruta: "/metodologia",
            motivo: "las reglas de verificación de la casa reunidas en una sala",
            tipoRelacion: "documenta",
          },
        ]} titulo="PUERTAS DE LA CASA" />
        </section>
</main>
  );
}
