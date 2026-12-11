import type { Metadata } from "next";
import { jsonLdSeguro } from "@/lib/jsonld-seguro";
import { EnlacesNucleo } from "@/components/vanguard/enlaces-nucleo";
import { FuenteYFecha } from "@/components/vanguard/fuente-y-fecha";
import { CentinelaPanel } from "@/components/vanguard/centinela-panel";
import { parteDelDia } from "@/lib/cronica";
import type { EnlaceContextual } from "@/lib/nucleo/tipos";
import { PortadaSala } from "@/components/vanguard/portada-sala";

// ============================================================
// v367.1 EL OJO DEL DUEÑO — TU CENTINELA (/centinela)
//
// La sala del vínculo honesto: pones bajo vigilancia los teatros y los
// medios que te importan y la casa te dice, cada vez que entras, cuánto han
// hablado y cuándo fue su última señal. Ni una notificación falsa, ni un
// permiso del navegador, ni un «alguien acaba de comprar»: el aviso se lee
// aquí, con la fecha real del archivo.
//
// La página es server-rendered (el parte del día viaja ya calculado) y el
// panel cliente pone lo único que el servidor no puede saber: TU lista, que
// vive en tu aparato y no sale de él.
// ============================================================

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://vanguard.vanguard-casa.workers.dev";

export const metadata: Metadata = {
  title: "Tu Centinela — sigue lo que te importa",
  description:
    "Pon bajo vigilancia teatros y medios reales: VANGUARD te cuenta cuánto han hablado en 24 horas y cuándo fue su última señal. Sin notificaciones falsas y sin salir de la casa.",
  alternates: { canonical: `${SITE_URL}/centinela` },
};

// v443.3 LA CASA LIGERA — antes force-dynamic: en Cloudflare gratis (10 ms de CPU)
// renderizar en CADA visita daba 503. Ahora se regenera como mucho cada 2 min
// y entre medias se sirve desde la caché.
// v446.9 EL TURNO LARGO — de 120 s a 600 s: cada regeneración es un render
// completo y en el plan gratuito de Workers cada render arriesga el 1102
// («me saca del módulo»). Diez minutos de antigüedad no se notan en una
// fuente que se actualiza una vez al día; el 1102 sí se nota.
// v447.0 LA CASA SE CONSTRUYE UNA VEZ — revalidate = false: la página se
// genera en el build (GitHub Actions, sin cronómetro) y sale como archivo
// estático. Cloudflare la sirve sin despertar al Worker: cero CPU, cero
// 1102. La frescura la da el workflow, que reconstruye cada 2 horas.
export const revalidate = false;

const PUERTAS_DEL_CENTINELA: EnlaceContextual[] = [
  {
    etiqueta: "LA CRÓNICA DEL DÍA ▸",
    ruta: "/cronica",
    motivo: "el parte completo de las últimas 24 h, del que esta sala te cuenta solo lo tuyo",
    tipoRelacion: "pertenece_a",
  },
  {
    etiqueta: "EL PULSO · EN VIVO ▸",
    ruta: "/en-vivo",
    motivo: "cuando tu centinela avise, el pulso te da el minuto a minuto con fuente",
    tipoRelacion: "pertenece_a",
  },
  {
    etiqueta: "EL CENSO DEL NÚCLEO ▸",
    ruta: "/nucleo",
    motivo: "los teatros son entidades del núcleo: cada uno tiene su ficha con fuente",
    tipoRelacion: "documenta",
  },
];

export default async function CentinelaPage() {
  const parte = await parteDelDia();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Tu Centinela — VANGUARD",
    description:
      "Vigilancia personal de teatros y medios reales, con las cuentas y fechas del archivo de la casa.",
    url: `${SITE_URL}/centinela`,
    isPartOf: { "@type": "WebSite", name: "VANGUARD", url: SITE_URL },
    inLanguage: "es",
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdSeguro(jsonLd) }} />
      <main className="min-h-screen bg-zinc-950 text-zinc-200">
        {/* v402.2 — portada de sala: cifras del parte del día (cables vivos) */}
        <PortadaSala ruta="/centinela"
          imagen="/imagenes-reales/satelite.jpg"
          alt="Sala de vigilancia con un gran indicador circular sobre el mapa del mundo"
          volanta="Inteligencia · Centinela"
          titulo="Tu Centinela"
          sumario="Pon bajo vigilancia los frentes y los medios que te importan. Cada vez que entras te dice cuánto han hablado de verdad y cuándo fue su última señal."
          cifras={[
            { valor: parte.censo.teatros24, etiqueta: "Frentes con señal", nota: "últimas 24 h" },
            { valor: parte.censo.medios24, etiqueta: "Medios vigilables", nota: "firmaron en 24 h" },
            { valor: parte.censo.ultimas24, etiqueta: "Cables", nota: "últimas 24 h" },
          ]}
          acento="#38bdf8"
        />

        <article className="mx-auto max-w-3xl px-5 py-10">
          <p className="mt-3 text-sm leading-relaxed text-zinc-500">
            La casa tiene un vigía desde v181, pero vigilaba la casa. Este es el tuyo: pones bajo
            vigilancia los teatros y los medios que te importan y, cada vez que entras, te dice
            cuánto han hablado de verdad y cuándo fue su última señal. Cero permisos de
            notificaciones, cero avisos inventados, cero enlaces que te saquen de Vanguard.
          </p>

          <div className="mt-8">
            <CentinelaPanel inicial={parte} />
          </div>

          <FuenteYFecha
            fuente="el archivo de cables de la casa (tabla NewsItem)"
            consultado={parte.consultadoEn}
            publicado={parte.masReciente?.publicado ?? null}
            nota="Las cuentas de esta sala son las mismas del parte del día: una sola lectura del archivo real, cero cifras escritas a mano."
          />

          <section className="mt-10 pb-10">
            <EnlacesNucleo enlaces={PUERTAS_DEL_CENTINELA} titulo="CONECTA CON EL NÚCLEO" />
          </section>
        </article>
      
        {/* v472.0 LA COBERTURA (MISIÓN 002) — puertas conectadas: ida y vuelta */}
        <section className="max-w-4xl mx-auto px-4 sm:px-5 pb-12">
          <EnlacesNucleo enlaces={[
          {
            etiqueta: "GLOBAL DANGER ▸",
            ruta: "/global-danger",
            motivo: "el observatorio mundial de riesgos: lo que se vigila en todo el planeta",
            tipoRelacion: "modulo_de",
          },
        ]} titulo="PUERTAS DE LA CASA" />
        </section>
</main>
    </>
  );
}
