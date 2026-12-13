import type { Metadata } from "next";
import { EnlacesNucleo } from "@/components/vanguard/enlaces-nucleo";
import { AccesoTaller } from "@/components/taller/acceso";
import { Vitrina } from "@/components/creadores/vitrina";
// v476.0 LA FORJA — el yunque y las chispas son el decorado; lo que se enciende
// al final son las obras REALES aprobadas, traídas de /api/creadores/obras.
import { CineForja } from "@/components/experiencia/cine/forja";

// v406.1 LA FORJA — el ecosistema de creadores de VANGUARD.
export const metadata: Metadata = {
  title: "La Forja — publica mapas, escenarios, investigaciones, simulaciones y proyectos",
  description:
    "El ecosistema de creadores de VANGUARD: publica con tu nombre mapas, escenarios ¿y si…?, investigaciones con fuentes, simulaciones y proyectos. Versiones, comentarios, valoraciones, colecciones y moderación con bitácora.",
  alternates: { canonical: "/creadores" },
};

export default function CreadoresPage() {
  return (
    <main className="min-h-screen bg-[#06080c]">
      <AccesoTaller />
      <div className="max-w-5xl mx-auto px-4 sm:px-5 pt-8">
        <CineForja />
      </div>
      <Vitrina />
    
        {/* v472.0 LA COBERTURA (MISIÓN 002) — puertas conectadas: ida y vuelta */}
        <section className="max-w-4xl mx-auto px-4 sm:px-5 pb-12">
          <EnlacesNucleo enlaces={[
          {
            etiqueta: "EL ESTUDIO ▸",
            ruta: "/estudio",
            motivo: "el Creator Studio: tu mundo jugable en tres minutos, publicado con tu nombre",
            tipoRelacion: "modulo_de",
          },
          {
            etiqueta: "LA GALERÍA DE MUNDOS ▸",
            ruta: "/estudio/galeria",
            motivo: "los mundos que hizo la gente, para abrirlos, jugarlos y remezclarlos",
            tipoRelacion: "modulo_de",
          },
          {
            etiqueta: "EL TALLER ▸",
            ruta: "/taller",
            motivo: "las herramientas de creación de la casa, juntas en un taller",
            tipoRelacion: "modulo_de",
          },
          {
            etiqueta: "LA VOTACIÓN DEL MUNDO ▸",
            ruta: "/votacion",
            motivo: "la voz de la comunidad contada en votos abiertos",
            tipoRelacion: "modulo_de",
          },
        ]} titulo="PUERTAS DE LA CASA" />
        </section>
</main>
  );
}
