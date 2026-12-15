import type { Metadata } from "next";
import { EnlacesNucleo } from "@/components/vanguard/enlaces-nucleo";
import { AccesoTaller } from "@/components/taller/acceso";
import { Vitrina } from "@/components/creadores/vitrina";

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
      <Vitrina />
    
        {/* v472.0 LA COBERTURA (MISIÓN 002) — puertas conectadas: ida y vuelta */}
        <section className="max-w-4xl mx-auto px-4 sm:px-5 pb-12">
          <EnlacesNucleo enlaces={[
          {
            etiqueta: "LA COMUNIDAD ▸",
            ruta: "/comunidad",
            motivo: "tu sitio en la casa sin dar tus datos: sigue, guarda y galería, con modo seguro para menores",
            tipoRelacion: "visible_en",
          },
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
