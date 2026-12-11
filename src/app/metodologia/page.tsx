// ============================================================
// v473.0 · MISIÓN 002 · FASE 5 — /metodologia · LA METODOLOGÍA PÚBLICA
// Departamento «Fuentes y verificación»: una sola página que reúne las
// reglas YA escritas en el laboratorio y en el catálogo de datos. Nada nuevo
// se decreta aquí: esto es el espejo público de lo que la casa ya cumple en
// sus pruebas (scripts/pruebas-nucleo.mjs, pruebas-arquitectura.mjs).
// Página estática: sin BD, sin red, sin reloj.
// ============================================================
import type { Metadata } from "next";
import { EnlacesNucleo } from "@/components/vanguard/enlaces-nucleo";

export const metadata: Metadata = {
  title: "Metodología pública — cómo trabaja VANGUARD",
  description:
    "Las reglas de verificación de la casa: fuentes citadas, datos sin inventar, ausencias declaradas y correcciones a la vista.",
};

const REGLAS: { titulo: string; texto: string }[] = [
  {
    titulo: "Nada se inventa, ni una cifra",
    texto:
      "Cada número que ves tiene origen declarado (BARÓMETRO v223). Si la casa no mide algo, la ficha dice NO DISPONIBLE en vez de mostrar un número sin procedencia. La ausencia se DECLARA, nunca se finge: la ausencia de Corea en el atlas es un cartel, no un hueco silencioso.",
  },
  {
    titulo: "Cada fuente se cita y se distingue",
    texto:
      "Fuentes PÚBLICAS (BBC, DW, France 24, USGS, NASA EONET, Banco Mundial…) se enlazan y se fechan. Fuentes PRIVADAS se declaran como tales: documentada no significa conectada — la casa no activa proveedores privados ni fabrica datos de una fuente que no consulta. Cada afirmación de un artículo lleva su fuente y su fecha.",
  },
  {
    titulo: "Datos, supuestos, variables, reglas y resultado van separados",
    texto:
      "La disciplina del laboratorio (EL ESTRATEGA v224): una simulación nunca mezcla lo que se MIDE con lo que se SUPONE. Los escenarios futuros van etiquetados como proyección; los frentes son entidades SIN una coordenada inventada (v225); el cartógrafo cita quién trazó cada frontera.",
  },
  {
    titulo: "Los tipos no se fingen",
    texto:
      "El Núcleo tipa cada entidad con la fórmula vg:<tipo>:<clave>. Un tipo desconocido en la URL se ignora y se dice, jamás se disfraza de otro (el TAMIZ, v226). Los duplicados entre salas se declaran en las familias con su puerta canónica (v472.0): ambas siguen vivas, pero la ficha dice cuál es cuál.",
  },
  {
    titulo: "Las correcciones se anotan a la vista",
    texto:
      "El historial de cambios de la casa vive en la bitácora (CAMBIOS y AYUDA) y en el worklog del repositorio. Un cable recibe su fecha de recepción exacta; si un dato se corrige, la corrección se anota con fecha — no se edita la historia en silencio.",
  },
  {
    titulo: "Peso y verificabilidad antes que efectismo",
    texto:
      "La casa pesa poco en el bolsillo (LA PLUMA v222): las páginas de datos sirven datos, no carruseles. Y toda máquina que trabaja para la casa deja rastro reproducible: censo, grafo y contrato se re-ejecutan en cada release y el mapa debe cuadrar con el territorio.",
  },
];

export default function MetodologiaPage() {
  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-200">
      <header className="border-b border-zinc-800 px-4 sm:px-5 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="font-mono text-[10px] uppercase tracking-widest text-amber-400">
            LA CASA · FUENTES Y VERIFICACIÓN
          </div>
          <h1 className="mt-2 text-2xl sm:text-3xl font-bold text-zinc-100">Metodología pública</h1>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-zinc-400">
            Las reglas con las que esta casa trabaja, reunidas en un solo sitio. No son una promesa de
            marketing: son las mismas condiciones que sus pruebas exigen. Si algo aquí no se cumple, el
            reporte de errores está en cada ficha.
          </p>
        </div>
      </header>

      <section className="max-w-4xl mx-auto px-4 sm:px-5 py-8 space-y-4">
        {REGLAS.map((r, i) => (
          <article key={r.titulo} className="rounded-sm border border-zinc-800 bg-zinc-950/40 px-4 py-3">
            <div className="flex items-baseline gap-2">
              <span className="font-mono text-[10px] text-amber-500">{String(i + 1).padStart(2, "0")}</span>
              <h2 className="text-sm sm:text-base font-semibold text-zinc-100">{r.titulo}</h2>
            </div>
            <p className="mt-2 text-[12px] sm:text-[13px] leading-relaxed text-zinc-400">{r.texto}</p>
          </article>
        ))}
      </section>

      <section className="max-w-4xl mx-auto px-4 sm:px-5 pb-12">
        <div className="rounded-sm border border-zinc-800 px-4 py-3">
          <div className="font-mono text-[9px] uppercase tracking-widest text-zinc-500">LICENCIAS Y CRÉDITOS</div>
          <p className="mt-2 text-[12px] leading-relaxed text-zinc-400">
            Los indicadores del Banco Mundial se usan con su licencia abierta (CC BY 4.0) y se citan como
            tales en las fichas que los proyectan. Los cables enlazan siempre a su fuente primaria: la casa
            los compila y los conecta, no se los apropiia. Las imágenes propias de la casa son suyas; las de
            agencias se usan como referencia enlazada.
          </p>
        </div>

        {/* v473.0 — ida y vuelta con la casa */}
        <div className="mt-8">
          <EnlacesNucleo
            titulo="PUERTAS DE LA CASA"
            enlaces={[
              {
                etiqueta: "EL NÚCLEO ▸",
                ruta: "/nucleo",
                motivo: "las entidades tipadas de la casa: noticias, países, puntos y sus fichas honestas",
                tipoRelacion: "documenta",
              },
              {
                etiqueta: "HERRAMIENTAS ▸",
                ruta: "/herramientas",
                motivo: "las herramientas de consulta y las puertas de la casa",
                tipoRelacion: "modulo_de",
              },
              {
                etiqueta: "AUDITORÍA DE CRECIMIENTO ▸",
                ruta: "/crecimiento",
                motivo: "lo que la casa mide y lo que declara no medir, con el origen de cada dato",
                tipoRelacion: "documenta",
              },
              {
                etiqueta: "LABORATORIO ▸",
                ruta: "/labs",
                motivo: "donde la disciplina de datos/supuestos/variables/reglas/resultado nació",
                tipoRelacion: "fuente_de",
              },
              {
                etiqueta: "EL GUION VERIFICABLE ▸",
                ruta: "/herramientas/resumen",
                motivo: "la plantilla de resumen que solo dice lo que se declara",
                tipoRelacion: "modulo_de",
              },
            ]}
          />
        </div>
      </section>
    </main>
  );
}
