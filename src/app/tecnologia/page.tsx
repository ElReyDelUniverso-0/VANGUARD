// ============================================================
// v473.0 · MISIÓN 002 · FASE 5 — /tecnologia · TECNOLOGÍA Y FUTURO
// Departamento «Tecnología y futuro» (estado: sin construir → primera pieza
// real). Dos piezas con la disciplina del laboratorio:
//   ① LA CRONOLOGÍA DE LOS INVENTOS — hitos fechados, cada uno con su fuente.
//   ② EL COMPARADOR DE BATERÍAS — rangos por generación con el ORIGEN del
//      dato en cada fila (nada de un solo número mágico). Las cifras son
//      rangos publicados por fuentes nombradas; los objetivos futuros van
//      etiquetados como OBJETIVO, jamás como dato.
// Página estática: sin BD, sin reloj.
// ============================================================
import type { Metadata } from "next";
import { EnlacesNucleo } from "@/components/vanguard/enlaces-nucleo";

export const metadata: Metadata = {
  title: "Tecnología y futuro — cronología y comparadores | VANGUARD",
  description:
    "Cronología de los inventos y comparador de generaciones de baterías con el origen del dato en cada fila.",
};

const HITOS: { anio: string; que: string; quien: string; fuente: string }[] = [
  { anio: "1800", que: "La pila de Volta — la primera batería eléctrica continua", quien: "Alessandro Volta", fuente: "Encyclopaedia Britannica" },
  { anio: "1859", que: "La batería de plomo-ácido recargable — el ancestro de todas", quien: "Gaston Planté", fuente: "Encyclopaedia Britannica" },
  { anio: "1886", que: "El automóvil con motor de combustión", quien: "Karl Benz", fuente: "Museo Mercedes-Benz" },
  { anio: "1903", que: "El vuelo motorizado sostenido", quien: "Orville y Wilbur Wright", fuente: "Smithsonian NASM" },
  { anio: "1928", que: "El descubrimiento de la penicilina", quien: "Alexander Fleming", fuente: "Science Museum (Londres)" },
  { anio: "1947", que: "El transistor", quien: "Bardeen, Brattain y Shockley (Bell Labs)", fuente: "Nobel Prize — Bell Labs" },
  { anio: "1958", que: "El circuito integrado", quien: "Jack Kilby (TI) y Robert Noyce (Fairchild)", fuente: "Computer History Museum" },
  { anio: "1969", que: "Apolo 11: seres humanos en la Luna", quien: "NASA — Armstrong, Aldrin, Collins", fuente: "NASA" },
  { anio: "1989", que: "La World Wide Web", quien: "Tim Berners-Lee (CERN)", fuente: "CERN" },
  { anio: "2007", que: "El smartphone multitáctil masivo", quien: "Apple (iPhone)", fuente: "Computer History Museum" },
  { anio: "2012", que: "CRISPR-Cas9 como herramienta de edición genética", quien: "Doudna, Charpentier y equipos", fuente: "Nobel Prize 2020" },
  { anio: "2020-21", que: "Vacunas de ARNm a escala mundial", quien: "BioNTech/Pfizer, Moderna y consorcios", fuente: "OMS" },
];

const BATERIAS: {
  generacion: string;
  rango: string;
  mejor: string;
  estado: string;
  origen: string;
}[] = [
  {
    generacion: "Plomo-ácido",
    rango: "30–80 Wh/kg",
    mejor: "—",
    estado: "Producción madura (arranque, respaldo)",
    origen: "JMBatteries (2026) — jmbatteries.com",
  },
  {
    generacion: "NiMH",
    rango: "60–120 Wh/kg",
    mejor: "—",
    estado: "Producción madura (híbridos tempranos)",
    origen: "JMBatteries (2026) — jmbatteries.com",
  },
  {
    generacion: "LFP / LMFP (litio hierro fosfato)",
    rango: "90–160 Wh/kg (celda)",
    mejor: "230 Wh/kg (mejor producción 2026)",
    estado: "Producción masiva (almacenamiento, gama estándar)",
    origen: "antbattery.com (jul 2026) · batterydesign.net (oct 2026)",
  },
  {
    generacion: "NMC / NCA (litio alto níquel)",
    rango: "150–270 Wh/kg (celda)",
    mejor: "351 Wh/kg (mejor producción 2026)",
    estado: "Producción masiva (autonomía larga, aeroespacial)",
    origen: "antbattery.com (jul 2026) · batterydesign.net (oct 2026)",
  },
  {
    generacion: "Semisólido",
    rango: "300–350 Wh/kg",
    mejor: "—",
    estado: "Piloto comercial temprano (2026)",
    origen: "antbattery.com (jul 2026)",
  },
  {
    generacion: "Sólido completo (litio metálico)",
    rango: "OBJETIVO 400–500+ Wh/kg",
    mejor: "—",
    estado: "LABORATORIO/PILOTO — aún sin producción a volumen",
    origen: "antbattery.com (jul 2026) · batterydesign.net (oct 2026)",
  },
];

export default function TecnologiaPage() {
  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-200">
      <header className="border-b border-zinc-800 px-4 sm:px-5 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="font-mono text-[10px] uppercase tracking-widest text-cyan-400">
            LA CASA · TECNOLOGÍA Y FUTURO
          </div>
          <h1 className="mt-2 text-2xl sm:text-3xl font-bold text-zinc-100">
            La cronología de los inventos
          </h1>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-zinc-400">
            Doce hitos fechados, cada uno con quien lo hizo y dónde se comprueba. Debajo, el primer
            comparador de la casa: generaciones de baterías con el ORIGEN del dato en cada fila — los
            objetivos futuros van señalados como objetivo, no como realidad.
          </p>
        </div>
      </header>

      <section className="max-w-4xl mx-auto px-4 sm:px-5 py-8">
        <ol className="space-y-3">
          {HITOS.map((h) => (
            <li key={h.anio + h.que} className="flex gap-3 rounded-sm border border-zinc-800 bg-zinc-950/40 px-3 py-2">
              <span className="font-mono text-[11px] text-cyan-400 w-12 shrink-0 pt-0.5">{h.anio}</span>
              <div>
                <div className="text-[13px] font-semibold text-zinc-100">{h.que}</div>
                <div className="mt-0.5 text-[11px] text-zinc-400">{h.quien}</div>
                <div className="mt-0.5 font-mono text-[9px] uppercase tracking-widest text-zinc-600">
                  FUENTE: {h.fuente}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="max-w-4xl mx-auto px-4 sm:px-5 pb-4">
        <h2 className="text-lg sm:text-xl font-bold text-zinc-100">El comparador de baterías</h2>
        <p className="mt-2 text-[12px] leading-relaxed text-zinc-400">
          Energía por kilo (Wh/kg) según rangos publicados. Las filas con «OBJETIVO» son proyecciones de
          laboratorio declaradas como tales: la casa no vende futuro como dato.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[640px]">
            <thead>
              <tr className="border-b border-zinc-800 font-mono text-[9px] uppercase tracking-widest text-zinc-500">
                <th className="py-2 pr-3">Generación</th>
                <th className="py-2 pr-3">Rango</th>
                <th className="py-2 pr-3">Mejor producción</th>
                <th className="py-2 pr-3">Estado</th>
                <th className="py-2">Origen del dato</th>
              </tr>
            </thead>
            <tbody>
              {BATERIAS.map((b) => (
                <tr key={b.generacion} className="border-b border-zinc-900 align-top">
                  <td className="py-2 pr-3 text-[12px] font-semibold text-zinc-100">{b.generacion}</td>
                  <td className="py-2 pr-3 font-mono text-[11px] text-amber-300">{b.rango}</td>
                  <td className="py-2 pr-3 font-mono text-[11px] text-zinc-300">{b.mejor}</td>
                  <td className="py-2 pr-3 text-[11px] text-zinc-400">{b.estado}</td>
                  <td className="py-2 font-mono text-[9px] text-zinc-600">{b.origen}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 sm:px-5 pb-12">
        <div className="mt-6">
          <EnlacesNucleo
            titulo="PUERTAS DE LA CASA"
            enlaces={[
              {
                etiqueta: "METODOLOGÍA PÚBLICA ▸",
                ruta: "/metodologia",
                motivo: "por qué cada fila de esta sala lleva su origen escrito",
                tipoRelacion: "documenta",
              },
              {
                etiqueta: "HERRAMIENTAS ▸",
                ruta: "/herramientas",
                motivo: "la puerta de entrada de la casa a las herramientas",
                tipoRelacion: "modulo_de",
              },
              {
                etiqueta: "CIENCIA ▸",
                ruta: "/ciencia",
                motivo: "el índice científico de la casa: publicaciones con DOI/arXiv y nivel de evidencia",
                tipoRelacion: "fuente_de",
              },
              {
                etiqueta: "EL LABORATORIO ▸",
                ruta: "/labs",
                motivo: "la disciplina de datos/supuestos/variables/reglas/resultado de la que nace este comparador",
                tipoRelacion: "analizado_en",
              },
            ]}
          />
        </div>
      </section>
    </main>
  );
}
