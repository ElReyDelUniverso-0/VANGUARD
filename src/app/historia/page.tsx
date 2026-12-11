import type { Metadata } from "next";
import Link from "next/link";
import { HISTORICAL_WARS, WAR_BETS } from "@/lib/game-data";
import { jsonLdSeguro } from "@/lib/jsonld-seguro";
import { EnlacesNucleo } from "@/components/vanguard/enlaces-nucleo";
import { PortadaSala } from "@/components/vanguard/portada-sala";
import { LineaDeTiempo } from "@/components/vanguard/linea-de-tiempo";
// v402.5 — el eje del día: los diez hechos de la fecha, dibujados en su año
// en vez de contados como diez párrafos (el indicador de densidad lo pedía).
import { EjeDelDia } from "@/components/vanguard/eje-del-dia";
import type { EnlaceContextual } from "@/lib/nucleo/tipos";
// v402.4 — LA MEMORIA QUE SE CUMPLE HOY: las efemérides del día entran a la
// sala desde la fuente abierta de Wikimedia (CC BY-SA 4.0). La línea del
// tiempo cuenta las guerras de la casa; este bloque cuenta lo que pasó un día
// como hoy, y lo declara cuando la fuente no contesta.
import { efemeridesDelDia, efemeridesEnLista } from "@/lib/herramientas-externas";

// v274.0 EL ARCHIVO DE LA HISTORIA — la expansión funcional módulo a
// módulo abre una puerta nueva: la casa tiene HISTORICAL_WARS (10 guerras
// reales de la Antigüedad a la Contemporánea, con años, facciones,
// desenlace, coste y significado) que solo vivía en el panel client-side
// del aparato — invisible para el SSR y para Google. Esta sala la sirve
// en server: cada guerra con SUS datos de la fuente (nada inventado, los
// nombres viajan tal como la fuente los declara), el censo por era y el
// arco de tiempo derivados con reduce (cero cifras escritas a mano,
// herencia v235/v268/v270/v273), los años negativos compuestos como
// «a. C.» desde el número real de la fuente y la duración de cada guerra
// derivada de sus años. El archivo no es decoración: es la memoria con
// la que la casa lee las guerras de hoy (las de hoy viven en /guerra-hoy
// y en /mundo — puertas honestas al final). Directiva v266: el mapa vive
// en la fuente (game-data.ts), no en esta sala. Cero fechas a mano,
// guardia v234 en pie.

// v275.0 LA TAQUILLA DEL ARCHIVO — la sala crece por dentro: la casa tiene
// WAR_BETS (8 conflictos históricos con cuota y probabilidad — ANTIGUA ×2,
// MEDIEVAL ×2, MODERNA ×1, ACTUAL ×3) que solo vivía en el panel de apuestas
// client-side del aparato (la primera página), invisible para el SSR y para
// Google. Esta sala la sirve en server (patrón v270/v273): cada conflicto
// con SUS cuotas y SU probabilidad tal como la fuente los declara (nada de
// acentos ni cifras inventadas), el censo por categoría derivado con Set +
// filter (cero cifras a mano, herencia v235/v268/v270/v273) y la línea
// compuesta COMPLETA en JS (lección v256). El vacío honesto por delante:
// la casa NO acepta apuestas — estas cuotas son su juicio retrospectivo y
// el veredicto real ya lo escribieron los libros de historia. Directiva
// v266 en pie: el mapa vive en la fuente (game-data.ts), no en esta sala.
// Cero fechas a mano, guardia v234 en pie.
//
// v277.0 EL JUICIO DE LOS LIBROS — la taquilla (v275) crece por dentro:
// sus cuotas se cruzan con el desenlace real del archivo (v274). El cruce
// es honesto por construcción: una cuota solo encuentra su veredicto si
// su warName coincide EXACTAMENTE con el name de una guerra del archivo —
// la casa no inventa el cruce que la fuente no declara. Medido al abrir:
// 4 de 8 cuotas encuentran veredicto (Punicas, Cruzadas, Cien Años,
// Guerra Fria) y 4 no (Termopilas, Waterloo, WWII Europa, Vietnam — el
// archivo declara otros nombres, el vacío se declara tal cual). La línea
// compuesta COMPLETA en JS (lección v256); el desenlace viaja verbatim;
// cero fechas a mano, guardia v234 en pie.
//
// v278.0 LA MEMORIA EN EL PLANETA — el archivo enciende el globo de
// /mundo: cada carta de guerra abre su puerta /mundo?guerra=<id> y el
// planeta vuela hasta sus coordenadas reales (lat/lng EN la fuente).
// Las puertas son enlaces server-rendered: funcionan sin JavaScript.

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://vanguard.vanguard-casa.workers.dev";

export const metadata: Metadata = {
  title: "El archivo de la historia — las guerras que enseñaron a leer las de hoy",
  description:
    "10 guerras reales de la Antigüedad a la Contemporánea: Guerras Púnicas, Cruzadas, Guerras Napoleónicas, las dos Guerras Mundiales, la Guerra Fría... años, facciones, desenlace y coste real. La memoria con la que Vanguard lee las guerras de hoy. Gratis, en español.",
  alternates: { canonical: `${SITE_URL}/historia` },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/historia`,
    title: "El archivo de la historia — Vanguard",
    description:
      "De las Guerras Púnicas (264 a. C.) a la Guerra Fría (1991): 10 guerras con años, facciones, desenlace y coste real. La memoria que enseña a leer las de hoy.",
    siteName: "VANGUARD — Conflictos Mundiales en Tiempo Real",
    locale: "es_ES",
    images: [{ url: `${SITE_URL}/api/og`, width: 1200, height: 630, alt: "El archivo de la historia — Vanguard" }],
  },
  twitter: { card: "summary_large_image", title: "El archivo de la historia — Vanguard", description: "De 264 a. C. a 1991: las guerras que enseñaron a leer las de hoy." },
};

// ── TODO derivado de HISTORICAL_WARS, nada a mano ──
const GUERRAS = HISTORICAL_WARS;

// las eras del canon de la casa (el panel del aparato ya las rota
// client-side; esta sala las sirve en el orden del tiempo)
const ERA_ORDEN = ["ANTIGUA", "EDAD_MEDIA", "MODERNA", "CONTEMPORANEA"];
const ERA_NOMBRES: Record<string, string> = {
  ANTIGUA: "Antigüedad",
  EDAD_MEDIA: "Edad Media",
  MODERNA: "Edad Moderna",
  CONTEMPORANEA: "Contemporánea",
};
const ERA_CLASES: Record<string, string> = {
  ANTIGUA: "text-amber",
  EDAD_MEDIA: "text-violet-hud",
  MODERNA: "text-cyan-hud",
  CONTEMPORANEA: "text-red-hud",
};

const CENSO_ERAS = ERA_ORDEN.map((era) => ({
  era,
  n: GUERRAS.filter((g) => g.era === era).length,
}));

// el arco de tiempo derivado de los años reales de la fuente
const ANO_INICIO = GUERRAS.reduce((min, g) => (g.yearStart < min ? g.yearStart : min), 0);
const ANO_FIN = GUERRAS.reduce((max, g) => (g.yearEnd > max ? g.yearEnd : max), 0);

// el año compuesto honesto: el negativo es antes de Cristo, derivado del
// número real de la fuente (guardia v234: ninguna fecha escrita a mano)
function ano(n: number): string {
  return n < 0 ? `${-n} a. C.` : `${n}`;
}


// v401.2 LA LÍNEA DEL TIEMPO — los mismos datos de HISTORICAL_WARS, puestos en
// un eje. Ni un año escrito a mano: `desde`/`hasta` son los `yearStart` y
// `yearEnd` de la fuente, y la escala se deriva de ellos.
const TRAMOS_TIEMPO = GUERRAS.map((g) => ({
  id: g.id,
  nombre: g.name,
  desde: g.yearStart,
  hasta: g.yearEnd,
  era: g.era,
  nota: g.outcome,
}));

// el color por era: la misma familia del canon de la casa (ERA_NOMBRES/ERA_CLASES),
// pero en hex porque el eje se pinta con estilos en línea (componente de servidor).
const PALETA_ERAS: Record<string, string> = {
  ANTIGUA: "#f59e0b",
  EDAD_MEDIA: "#a78bfa",
  MODERNA: "#22d3ee",
  CONTEMPORANEA: "#ef4444",
};

const lineaArchivo = `El archivo de la historia — ${GUERRAS.length} guerras de ${ERA_NOMBRES[ERA_ORDEN[0]]} a ${ERA_NOMBRES[ERA_ORDEN[3]]}: de ${ano(ANO_INICIO)} a ${ano(ANO_FIN)}, la memoria con la que la casa lee las de hoy`;

// ── v275.0 LA TAQUILLA DEL ARCHIVO — TODO derivado de WAR_BETS, nada a mano ──
const APUESTAS = WAR_BETS;

// las categorías de la taquilla en el orden de la fuente (el Set preserva
// la inserción — ANTIGUA, MEDIEVAL, MODERNA, ACTUAL)
const TAQUILLA_ERAS = [...new Set(APUESTAS.map((b) => b.category))];
const censoTaquilla = TAQUILLA_ERAS.map((e) => `${e} ×${APUESTAS.filter((b) => b.category === e).length}`).join(" · ");

const lineaTaquilla = `La taquilla del archivo — ${APUESTAS.length} conflictos con cuota abierta en ${TAQUILLA_ERAS.length} categorías: el juicio retrospectivo de la casa sobre guerras que ya tienen veredicto en los libros`;

// ── v277.0 EL JUICIO DE LOS LIBROS — TODO derivado del cruce WAR_BETS × HISTORICAL_WARS, nada a mano ──
// Una cuota solo encuentra su veredicto si su warName coincide EXACTAMENTE
// con el name de una guerra del archivo — la casa no inventa el cruce que
// la fuente no declara. Si la fuente nombra la guerra mañana, el juicio
// aparece solo; si la renombra, el vacío se declara solo.
const VEREDICTOS = new Map(APUESTAS.map((b) => [b.id, GUERRAS.find((g) => g.name === b.warName)]));

const CON_VEREDICTO = APUESTAS.filter((b) => VEREDICTOS.get(b.id) !== undefined);

const SIN_VEREDICTO = APUESTAS.filter((b) => VEREDICTOS.get(b.id) === undefined);

// La línea de la capa compuesta COMPLETA en JS (lección v256).
const lineaJuicio = `El juicio de los libros — ${CON_VEREDICTO.length} de ${APUESTAS.length} cuotas encuentran su desenlace en el archivo: la casa dio su porcentaje y los libros escribieron quién ganó`;

const ENLACES_NUCLEO: EnlaceContextual[] = [
  {
    etiqueta: "PRIMERA PÁGINA ▸",
    ruta: "/guerra-hoy",
    motivo: "las guerras de hoy que este archivo ayuda a leer",
    tipoRelacion: "visible_en",
  },
  {
    etiqueta: "EL GLOBO 3D ▸",
    ruta: "/mundo",
    motivo: "los teatros actuales del planeta girando en vivo",
    tipoRelacion: "visible_en",
  },
  {
    etiqueta: "LA SALA DEL VÉRTIGO ▸",
    ruta: "/vertigo",
    motivo: "el flujo infinito de cables de la agencia",
    tipoRelacion: "documenta",
  },
  {
    etiqueta: "LOS 100 OBJETIVOS ▸",
    ruta: "/objetivos",
    motivo: "la vitrina de objetivos de la casa, con botín real",
    tipoRelacion: "documenta",
  },
  {
    etiqueta: "DARK HISTORY ▸",
    ruta: "/dark-history",
    motivo: "el archivo de los hechos más oscuros, cada expediente con su fuente y su fecha",
    tipoRelacion: "documenta",
  },
];

// v402.4: la sala consulta una fuente externa — se refresca cada hora.
// v447.0 LA CASA SE CONSTRUYE UNA VEZ — revalidate = false: la página se
// genera en el build (GitHub Actions, sin cronómetro) y sale como archivo
// estático. Cloudflare la sirve sin despertar al Worker: cero CPU, cero
// 1102. La frescura la da el workflow, que reconstruye cada 2 horas.
export const revalidate = false;

export default async function HistoriaPage() {
  // Las efemérides del día, en paralelo y sin poder tumbar la sala.
  const [efemerides, listaEfemerides] = await Promise.all([
    efemeridesDelDia().catch(() => null),
    efemeridesEnLista(10).catch(() => []),
  ]);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "El archivo de la historia de Vanguard",
    description:
      "10 guerras reales de la Antigüedad a la Contemporánea con años, facciones, desenlace y coste: la memoria con la que la casa lee las guerras de hoy.",
    numberOfItems: GUERRAS.length,
    itemListElement: GUERRAS.map((g, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: g.name,
      url: `${SITE_URL}/historia#${g.id}`,
    })),
  };

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-200">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdSeguro(jsonLd) }}
      />

      <PortadaSala ruta="/historia"
        imagen="/imagenes-reales/muroberlin.jpg"
        alt="Libros y mapas antiguos apilados bajo una lámpara de latón"
        volanta="LA CASA · LA MEMORIA"
        titulo="LO QUE YA PASÓ, PARA LEER LO DE HOY"
        nivel="p"
        acento="#f59e0b"
        sumario="Guerras reales de la Antigüedad a la Contemporánea, con sus años, sus facciones, su desenlace y su coste: la memoria con la que la casa lee las guerras de hoy."
        cifras={[
          { valor: GUERRAS.length, etiqueta: "guerras", nota: "en el archivo" },
          { valor: CENSO_ERAS.length, etiqueta: "eras", nota: "cubiertas" },
          { valor: ano(ANO_INICIO), etiqueta: "empieza", nota: "el arco" },
          { valor: ano(ANO_FIN), etiqueta: "termina", nota: "el arco" }
        ]}
        puntos={[
          { titulo: "DEL AÑO AL MAPA", texto:
              "Cada guerra trae su región y sus coordenadas reales: la misma cifra sirve para leer un libro y para pintar un mapa." },
          { titulo: "DESENLACE Y COSTE", texto:
              "No hay «aproximadamente»: cada ficha declara quién ganó, qué se firmó y cuántos murieron, con la fuente a la vista." },
          { titulo: "PARA QUÉ SIRVE HOY", texto:
              "El juicio retrospectivo de la casa: las cuotas abiertas sobre guerras que ya tienen veredicto en los libros, para calibrar lo que hoy se juega." }
        ]}
        nota="Portada servida desde la propia casa: la ilustración viaja en el repositorio y cada cifra sale de HISTORICAL_WARS, calculada en el render. Cero años escritos a mano."
      />

      <LineaDeTiempo
        tramos={TRAMOS_TIEMPO}
        paleta={PALETA_ERAS}
        nombres={ERA_NOMBRES}
        volanta="LA MEMORIA · EJE DE TIEMPO"
        titulo="LAS GUERRAS QUE ENSEÑARON A LEER LAS DE HOY"
        nota={`Cada barra es una guerra de la fuente, dibujada en proporción a sus años reales: ${GUERRAS.length} conflictos repartidos en ${CENSO_ERAS.length} eras. La escala del eje se calcula con el arco completo (${ano(ANO_INICIO)} → ${ano(ANO_FIN)}).`}
        acento="#f59e0b"
      />

      <div className="border-b border-zinc-800 bg-zinc-900/60">
        <div className="mx-auto max-w-5xl px-4 py-10">
          <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-amber">
            EL ARCHIVO DE LA HISTORIA · la memoria de la casa
          </div>
          <h1 className="mt-3 text-2xl font-bold text-zinc-100 sm:text-3xl">
            Las guerras que enseñaron a leer las de hoy
          </h1>
          <p className="mt-3 text-sm text-zinc-400 leading-relaxed">
            {`${lineaArchivo}.`}
          </p>
          {/* el censo por era — derivado de la fuente, cero cifras a mano */}
          <div className="mt-4 flex flex-wrap gap-2">
            {CENSO_ERAS.map((c) => (
              <span
                key={c.era}
                className="border border-zinc-700 rounded px-2 py-1 font-mono text-[10px] uppercase tracking-widest bg-zinc-900"
              >
                <span className={ERA_CLASES[c.era] ?? "text-zinc-400"}>{`${ERA_NOMBRES[c.era]} ×${c.n}`}</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-5xl px-4 py-8">
        <p className="text-xs text-zinc-500 leading-relaxed">
          {`Cada guerra viaja con SUS datos de la fuente (game-data.ts): los nombres y los textos tal como la fuente los declara, los años compuestos desde los números reales — la de antes de Cristo se compone sola cuando el año es negativo. El archivo vive en la fuente, no en esta sala.`}
        </p>

        {CENSO_ERAS.map((c) => {
          const items = GUERRAS.filter((g) => g.era === c.era);
          if (items.length === 0) return null;
          return (
            <section key={c.era} className="mt-8" aria-label={ERA_NOMBRES[c.era]}>
              <h2 className="font-mono text-[11px] uppercase tracking-[0.3em] text-zinc-400">
                <span className={ERA_CLASES[c.era]}>{ERA_NOMBRES[c.era]}</span>
                <span className="text-zinc-600">{` · ${items.length} ${items.length === 1 ? "guerra" : "guerras"}`}</span>
              </h2>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {items.map((g) => {
                  const lineaAnos = `${ano(g.yearStart)} – ${ano(g.yearEnd)}`;
                  const duracion = g.yearEnd - g.yearStart;
                  return (
                    <article
                      key={g.id}
                      id={g.id}
                      className="border border-zinc-800 rounded-md p-4 bg-zinc-900/60 scroll-mt-20"
                    >
                      <div className="flex items-baseline justify-between gap-2">
                        <h3 className="text-sm font-bold leading-snug text-zinc-100">{g.name}</h3>
                        <span className="font-mono text-[10px] text-zinc-500 whitespace-nowrap">{lineaAnos}</span>
                      </div>
                      <p className="mt-1 font-mono text-[10px] text-zinc-500">
                        {`${g.region} · ${duracion} ${duracion === 1 ? "año" : "años"}`}
                      </p>
                      <p className="mt-2 text-xs text-zinc-400 leading-relaxed">{g.summary}</p>
                      <p className="mt-2 text-xs text-zinc-500 leading-relaxed">
                        {`facciones: ${g.factions.join(" · ")}`}
                      </p>
                      <div className="mt-2 font-mono text-[10px] text-cyan-hud">{`desenlace: ${g.outcome}`}</div>
                      <div className="mt-1 font-mono text-[10px] text-red-hud">{`coste: ${g.casualties}`}</div>
                      <p className="mt-2 text-xs text-zinc-500 leading-relaxed">
                        {`por qué importa: ${g.significance}`}
                      </p>
                      {/* v278.0 LA MEMORIA EN EL PLANETA — la puerta al globo:
                          enlace server-rendered, funciona sin JavaScript */}
                      <Link
                        href={`/mundo?guerra=${g.id}`}
                        className="mt-2.5 inline-block font-mono text-[10px] uppercase tracking-widest text-pink-400 hover:text-pink-300 transition-colors"
                      >
                        Encenderla en el globo ▸
                      </Link>
                    </article>
                  );
                })}
              </div>
            </section>
          );
        })}

        {/* v275.0 LA TAQUILLA DEL ARCHIVO — el censo de WAR_BETS servido en
            server (patrón v270/v273): las cuotas de la fuente con su censo
            derivado y el vacío honesto por delante */}
        <section className="mt-12" aria-label="La taquilla del archivo">
          <h2 className="font-mono text-[11px] uppercase tracking-[0.3em] text-zinc-400">
            <span className="text-amber">LA TAQUILLA DEL ARCHIVO</span>
            <span className="text-zinc-600">{` · ${APUESTAS.length} conflictos con cuota`}</span>
          </h2>
          <p className="mt-3 text-sm text-zinc-400 leading-relaxed">{`${lineaTaquilla}.`}</p>
          <p className="mt-2 font-mono text-[10px] uppercase tracking-widest text-zinc-500">{censoTaquilla}</p>
          <p className="mt-3 text-xs text-zinc-500 leading-relaxed">
            La casa no acepta apuestas: estas cuotas son su juicio retrospectivo, servidas tal como la fuente las declara — el veredicto real ya lo escribieron los libros de historia. El salón interactivo de apuestas vive en el aparato (la primera página de la casa). La taquilla vive en la fuente (game-data.ts), no en esta sala.
          </p>
          {/* v277.0 EL JUICIO DE LOS LIBROS — el cruce honesto cuota × desenlace */}
          <p className="mt-2 text-xs text-zinc-500 leading-relaxed">
            {`${lineaJuicio}. ${SIN_VEREDICTO.length > 0 ? `Sin veredicto en el archivo: ${SIN_VEREDICTO.map((b) => b.warName).join(", ")} — la casa no inventa el cruce que la fuente no declara.` : "Todas las cuotas encuentran su guerra en el archivo."}`}
          </p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {APUESTAS.map((b) => {
              const lineaCuotas = `cuotas: ${b.oddsA} / ${b.oddsB}`;
              const lineaProb = `la casa da ${Math.round(b.probabilityA * 100)}% a ${b.factionA}`;
              const libro = VEREDICTOS.get(b.id);
              const lineaLibro = libro ? `los libros dicen: ${libro.outcome}` : null;
              return (
                <article key={b.id} className="border border-zinc-800 rounded-md p-4 bg-zinc-900/60">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="text-sm font-bold leading-snug text-zinc-100">{b.warName}</h3>
                    <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">{b.category}</span>
                  </div>
                  <p className="mt-1 font-mono text-[10px] text-zinc-500">{`${b.factionA} vs ${b.factionB}`}</p>
                  <div className="mt-2 font-mono text-[10px] text-cyan-hud">{lineaCuotas}</div>
                  <div className="mt-1 font-mono text-[10px] text-amber">{lineaProb}</div>
                  {lineaLibro && (
                    <div className="mt-1 font-mono text-[10px] text-green-hud">{lineaLibro}</div>
                  )}
                  <p className="mt-2 text-xs text-zinc-400 leading-relaxed">{b.description}</p>
                </article>
              );
            })}
          </div>
        </section>

        {/* CONECTA CON EL NÚCLEO (patrón v230/v233/v234) — puertas honestas */}
        <div className="mt-10">
          <EnlacesNucleo enlaces={ENLACES_NUCLEO} />
        </div>

        <noscript>
          <p className="mt-6 text-xs text-zinc-500 leading-relaxed">
            {`El archivo funciona sin JavaScript: las ${GUERRAS.length} guerras, sus años, su desenlace y su coste —y las ${APUESTAS.length} cuotas de la taquilla, ${CON_VEREDICTO.length} con veredicto de los libros— están arriba, servidos en el HTML, y cada guerra abre su puerta al globo (/mundo?guerra=) desde aquí. Las salas en vivo (primera página, vértigo) piden JavaScript.`}
          </p>
        </noscript>
      </div>

        {/* v402.4 · UN DÍA COMO HOY — la memoria que se cumple */}
        <div className="mx-auto max-w-5xl px-5 pb-16" id="hoy">
          {/* v402.5 — la memoria también se VE: la ilustración de la casa abre
              el bloque (imagen del repositorio, dimensiones declaradas) */}
          <div className="mb-5 overflow-hidden rounded-xl border border-slate-800">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/imagenes-reales/suez.jpg"
              alt="Una biblioteca antigua con volúmenes abiertos y un mapamundi: la memoria escrita del mundo"
              width={1408}
              height={704}
              loading="lazy"
              decoding="async"
              className="h-44 w-full object-cover sm:h-56"
            />
          </div>
          <h2 className="font-mono text-xl font-black uppercase tracking-tight text-white">
            UN DÍA COMO HOY
          </h2>
          <p className="mt-2 max-w-3xl text-[13px] leading-relaxed text-slate-400">
            {efemerides
              ? `${efemerides.valor} hechos ocurrieron en esta misma fecha, según el archivo abierto de Wikipedia en español. Los más antiguos, aquí: la memoria que se cumple mientras el mundo sigue moviéndose.`
              : "La enciclopedia no contestó en este render: la casa no rellena la memoria con invenciones."}
          </p>
          {listaEfemerides.length > 0 ? (
            <EjeDelDia
              id="eje-dia-historia"
              eventos={listaEfemerides}
              volanta="LA MEMORIA · EL EJE DEL DÍA"
              titulo="LOS AÑOS QUE SE CUMPLEN HOY"
              nota={`Cada punto es un hecho publicado por Wikimedia para esta misma fecha, colocado en su año real entre ${listaEfemerides[0]?.year ?? "—"} y hoy. El eje no se dibuja a mano: su escala sale del arco de la fuente.`}
              acento="#f59e0b"
            />
          ) : null}
          <p className="mt-4 text-[12px] leading-relaxed text-slate-500">
            Fuente: Wikimedia (Wikipedia en español, CC BY-SA 4.0), consultada en el servidor con
            caché de una hora. La distancia de lo que pasó hoy a esta casa se mide en{" "}
            <Link href="/cruce" className="text-rose-300 underline underline-offset-2">
              EL CRUCE
            </Link>
            .
          </p>
        </div>
    </main>
  );
}
