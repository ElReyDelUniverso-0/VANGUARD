// ============================================================
// v473.0 · MISIÓN 002 · FASE 5 — /crecimiento · AUDITORÍA DE CRECIMIENTO
// Departamento «Auditoría de crecimiento» (estado: sin construir → primera
// pieza real). El panel que el plan pidió: DECLARA «no disponible» cada
// métrica que la casa no mide, en vez de mostrar un número sin origen
// (ley del BARÓMETRO v223). Lo que SÍ se mide, va con su origen escrito.
// Los contadores salen de la base real y del censo generado — cero estimaciones.
// ============================================================
import type { Metadata } from "next";
import { db } from "@/lib/db";
import { APP_VERSION, APP_CODENAME } from "@/lib/version";
import { MODULOS_NUCLEO } from "@/lib/nucleo/registro";
import { EstadoSala } from "@/components/vanguard/estado-sala";
import { EnlacesNucleo } from "@/components/vanguard/enlaces-nucleo";
import censo from "@/lib/arquitectura/censo.json";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Auditoría de crecimiento — lo que la casa mide y lo que no | VANGUARD",
  description:
    "Panel honesto: cada métrica con su origen, y un cartel de NO DISPONIBLE en todo lo que la casa no mide de verdad.",
};

async function contar(): Promise<{
  cables: number;
  denuncias: number;
  obras: number;
}> {
  try {
    const [cables, denuncias, obras] = await Promise.all([
      db.newsItem.count(),
      db.denuncia.count(),
      db.ugcItem.count({ where: { status: "APROBADO" } }),
    ]);
    return { cables, denuncias, obras };
  } catch {
    return { cables: -1, denuncias: -1, obras: -1 };
  }
}

const NO_MEDIDAS: { titulo: string; porQue: string }[] = [
  { titulo: "Visitantes y sesiones", porQue: "Sin medidor instalado. La casa no gana nada mintiendo con un número: preferimos el cartel vacío." },
  { titulo: "Recurrencia y tiempo en página", porQue: "Requeriría identificadores persistentes. Es una conversación de privacidad que el dueño debe decidir, no un widget que se cuela." },
  { titulo: "Procedencia del tráfico", porQue: "El conector de Search Console existe en la casa; faltan las credenciales del dueño. Cuando las defina en el entorno, esta tabla las mostrará." },
  { titulo: "Conversiones y suscripciones", porQue: "La casa no vende nada dentro de la plataforma. No hay embudo que medir." },
  { titulo: "Descargas de la PWA", porQue: "El navegador no expone ese dato a la página. No se finge." },
];

export default async function CrecimientoPage() {
  const c = await contar();
  const medibles: { valor: string; titulo: string; origen: string }[] = [
    { valor: String(censo.paginas), titulo: "Salas de la casa", origen: "censo.json (tools/arquitectura/censar.mjs, regenerado en cada release)" },
    { valor: String(MODULOS_NUCLEO.length), titulo: "Módulos del Núcleo", origen: "src/lib/nucleo/registro.ts — el censo oficial de módulos" },
    { valor: String(censo.rutasApi), titulo: "Rutas API", origen: "censo.json (mismo censador)" },
    { valor: APP_VERSION + " · " + APP_CODENAME, titulo: "Versión en marcha", origen: "src/lib/version.ts — la fuente única de versión" },
    {
      valor: c.cables >= 0 ? String(c.cables) : "no disponible",
      titulo: "Cables en archivo",
      origen: c.cables >= 0 ? "tabla NewsItem (recuento real de la base)" : "la base no respondió a tiempo",
    },
    {
      valor: c.denuncias >= 0 ? String(c.denuncias) : "no disponible",
      titulo: "Denuncias registradas",
      origen: c.denuncias >= 0 ? "tabla Denuncia (recuento real de la base)" : "la base no respondió a tiempo",
    },
    {
      valor: c.obras >= 0 ? String(c.obras) : "no disponible",
      titulo: "Obras de creadores aprobadas",
      origen: c.obras >= 0 ? "tabla UgcItem (status APROBADO)" : "la base no respondió a tiempo",
    },
  ];

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-200">
      <header className="border-b border-zinc-800 px-4 sm:px-5 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="font-mono text-[10px] uppercase tracking-widest text-amber-400">
            LA CASA · AUDITORÍA DE CRECIMIENTO
          </div>
          <h1 className="mt-2 text-2xl sm:text-3xl font-bold text-zinc-100">Lo que la casa mide — y lo que no</h1>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-zinc-400">
            Un panel sin vanidad: cada número que aparece tiene su origen escrito debajo, y cada métrica que
            la casa no mide de verdad dice NO DISPONIBLE con su motivo. Así se crece sin inventarse una
            audiencia.
          </p>
        </div>
      </header>

      <section className="max-w-4xl mx-auto px-4 sm:px-5 py-8">
        <h2 className="font-mono text-[10px] uppercase tracking-widest text-emerald-400">MEDIDO HOY · CON ORIGEN</h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {medibles.map((m) => (
            <div key={m.titulo} className="rounded-sm border border-zinc-800 bg-zinc-950/40 px-4 py-3">
              <div className="font-mono text-lg text-zinc-100">{m.valor}</div>
              <div className="mt-1 text-[12px] font-semibold text-zinc-300">{m.titulo}</div>
              <div className="mt-1 font-mono text-[9px] leading-relaxed text-zinc-600">ORIGEN: {m.origen}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 sm:px-5 pb-4">
        <h2 className="font-mono text-[10px] uppercase tracking-widest text-amber-400">NO MEDIDO · DECLARADO</h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {NO_MEDIDAS.map((n) => (
            <EstadoSala
              key={n.titulo}
              tipo="no-disponible"
              titulo={n.titulo}
              texto={n.porQue}
              nota="Ley del BARÓMETRO (v223): la ausencia se declara, no se disfraza."
            />
          ))}
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 sm:px-5 pb-12">
        <div className="rounded-sm border border-zinc-800 px-4 py-3">
          <div className="font-mono text-[9px] uppercase tracking-widest text-zinc-500">EL HUECO DEL DUEÑO</div>
          <p className="mt-2 text-[12px] leading-relaxed text-zinc-400">
            La medición de procedencia (Search Console) está a una decisión de distancia: el conector ya vive
            en la casa y solo pide las credenciales del dueño en el entorno. Hasta entonces, esta tabla sigue
            diciendo lo que es: no disponible.
          </p>
        </div>
        <div className="mt-8">
          <EnlacesNucleo
            titulo="PUERTAS DE LA CASA"
            enlaces={[
              {
                etiqueta: "METODOLOGÍA PÚBLICA ▸",
                ruta: "/metodologia",
                motivo: "la regla que hace posible este panel: cada cifra con su origen",
                tipoRelacion: "documenta",
              },
              {
                etiqueta: "EL ORDEN ▸",
                ruta: "/orden",
                motivo: "el índice de la casa donde esta sala está declarada",
                tipoRelacion: "modulo_de",
              },
              {
                etiqueta: "TECNOLOGÍA Y FUTURO ▸",
                ruta: "/tecnologia",
                motivo: "la otra sala nueva de los departamentos: cronología y comparadores",
                tipoRelacion: "visible_en",
              },
              {
                etiqueta: "CONFIGURACIÓN ▸",
                ruta: "/config",
                motivo: "donde el dueño gestiona las llaves y el entorno de la casa",
                tipoRelacion: "modulo_de",
              },
            ]}
          />
        </div>
      </section>
    </main>
  );
}
