import type { Metadata } from "next";
import Link from "next/link";
import { VanguardMarkSvg } from "@/components/vanguard/vanguard-mark-svg";
import { db } from "@/lib/db";
import { memoValor } from "@/lib/sistema/memo-valor";
import { TEATROS } from "@/lib/teatros";
import { PAISES_ATLAS } from "@/lib/atlas-data";
import { EXPEDIENTES } from "@/lib/expedientes-datos";
import { TEORIAS, ARMAS, CIVILIZACIONES, DOCS } from "@/lib/oscura-data";
import { jsonLdSeguro } from "@/lib/jsonld-seguro";
import { APP_VERSION_LABEL } from "@/lib/version";
import { MODULOS_NUCLEO, modulosPorCategoria, moduloPorId } from "@/lib/nucleo/registro";
import { FUENTES_PUBLICAS, FUENTES_PRIVADAS } from "@/lib/nucleo/fuentes";
import { TIPOS_ENTIDAD, ETIQUETA_TIPO, idEntidad, type TipoEntidad } from "@/lib/nucleo/tipos";
import { fichaEntidad, type FichaEntidad } from "@/lib/nucleo/relaciones";
import { puntosDelNucleo } from "@/lib/nucleo/puntos";
import { FUENTE_INDICADORES } from "@/lib/nucleo/indicadores";
import { NucleoBusqueda } from "@/components/vanguard/nucleo-busqueda";
import { EnlacesNucleo } from "@/components/vanguard/enlaces-nucleo";
// v405.16 · LAS FAMILIAS — qué módulos son la misma cosa vista de otro ángulo
import { FAMILIAS_MODULO, rutasDeFamilias } from "@/lib/nucleo/fusiones";
import { PortadaSala } from "@/components/vanguard/portada-sala";

// ============================================================
// v218.0 EL NÚCLEO — EL SALÓN CENTRAL DE VANGUARD (/nucleo)
// El mapa que conecta TODO sin aislar nada:
//   · el censo de módulos (categoría, ruta, permisos, estado,
//     dependencias) — descubrir funciones sin saturar la interfaz;
//   · las 9 entidades compartidas con ids estables y conteos
//     REALES de la BD (nada de datos ficticios);
//   · la búsqueda global sobre fuentes autorizadas;
//   · la ficha de entidad /nucleo?id=vg:<tipo>:<clave> con sus
//     enlaces contextuales;
//   · la frontera de datos: qué es público y qué JAMÁS sale.
// Server-rendered e indexable; la única pieza client es la isla
// de búsqueda (dieta de la casa).
// ============================================================

// v457.3 — /nucleo fallaba 4 de 8 en producción (error 1102). La búsqueda
// vivía en la URL (?q=, ?id=, ?tipo=), así que la página no se podía
// prerenderizar. Los tres valores pasan a leerse con los valores por
// defecto en el servidor; el cliente los toma de la URL como siempre.
// v472.0 — el TAMIZ vuelve a leer la URL (?tipo= y ?id=): la página se renderiza
// por petición. Sin esto, /nucleo?tipo=noticia no puede arrancar con el chip
// NOTICIA activo ni /nucleo?id=vg:pais:ua abrir su ficha (pruebas v226).
export const dynamic = "force-dynamic";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://vanguard.vanguard-casa.workers.dev";

export const metadata: Metadata = {
  title: "EL NÚCLEO — el mapa que conecta todo Vanguard",
  description:
    "El censo completo de módulos de Vanguard: redacción, mundo, simulación, comunidad y sistema. Búsqueda global sobre fuentes autorizadas, entidades conectadas y enlaces contextuales entre páginas.",
  // v421.6 — COHERENCIA: next.config.ts (v402.0) manda X-Robots-Tag
  // «noindex, follow» a esta sala, y la cabecera gana siempre sobre el HTML.
  // La página declaraba «index, follow»: dos órdenes contrarias para Google.
  // Se declara lo que de verdad pasa; la política del módulo ESTADO no cambia.
  robots: { index: false, follow: true },
  alternates: { canonical: `${SITE_URL}/nucleo` },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/nucleo`,
    title: "EL NÚCLEO — el mapa que conecta todo Vanguard",
    description:
      "Cada módulo, cada entidad, cada conexión de la casa: búsqueda global, fichas de entidad y enlaces contextuales. Nada privado, nada inventado.",
    siteName: "VANGUARD — Conflictos Mundiales en Tiempo Real",
    locale: "es_ES",
    images: [{ url: `${SITE_URL}/api/og`, width: 1200, height: 630, alt: "EL NÚCLEO de Vanguard" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "EL NÚCLEO — el mapa que conecta todo Vanguard",
    description: "El censo de módulos, las entidades compartidas y la búsqueda global de la casa.",
  },
};

const NOMBRE_CATEGORIA: Record<string, string> = {
  REDACCION: "LA REDACCIÓN — leer la guerra",
  MUNDO: "EL MUNDO — el planeta vigilado",
  SIMULACION: "LA SIMULACIÓN — vivir la guerra",
  COMUNIDAD: "LA COMUNIDAD — la gente manda",
  SISTEMA: "EL SISTEMA — la casa",
};

const SELLO_PERMISO: Record<string, string> = {
  cuenta: "CON CUENTA",
  dueno: "DUEÑO",
};

// v476.37 · LOS CONTEOS NO SE RECUENTAN EN CADA VISITA. Siete consultas por
// render (dos `distinct` sobre 600/800 filas incluidas) para pintar cuatro
// cifras de cabecera, y /nucleo devolvía 1102 de Cloudflare (CPU) en las horas
// cargadas. Se cachea el VALOR ya resuelto 60 s por isolate con memoValor, que
// no guarda promesas: nada puede cruzar de una petición a otra (la lección de
// v476.34/v476.35, que se retiraron). El dato de cabecera es un contador, no
// una decisión: un minuto de desfase se declara aquí y no engaña a nadie.
const conteosEnMemoria = memoValor(conteosReales, 60_000);

async function conteosReales() {
  const desde = new Date(Date.now() - 24 * 3600_000);
  const vacio = {
    cablesTotal: 0,
    cables24h: 0,
    paisesConCables: 0,
    mediosUnicos: 0,
    audiosTotal: 0,
    verifTotal: 0,
    acontecimientos: 0,
  };
  try {
    const [cablesTotal, cables24h, paisesRows, mediosRows, audiosTotal, verifTotal, acontecimientos] =
      await Promise.all([
        db.newsItem.count(),
        db.newsItem.count({
          where: { publishedAt: { gte: desde }, externalId: { not: { startsWith: "curated-" } } },
        }),
        db.newsItem.findMany({ distinct: ["sourceCountry"], select: { sourceCountry: true }, take: 600 }),
        db.newsItem.findMany({ distinct: ["source"], select: { source: true }, take: 800 }),
        db.audioComandante.count(),
        db.newsVerify.count(),
        db.acontecimiento.count(),
      ]);
    return {
      cablesTotal,
      cables24h,
      paisesConCables: paisesRows.filter((r) => r.sourceCountry).length,
      mediosUnicos: mediosRows.length,
      audiosTotal,
      verifTotal,
      acontecimientos,
    };
  } catch {
    return vacio;
  }
}

function TarjetaEntidad({
  tipo,
  cifra,
  detalle,
  ejemplo,
}: {
  tipo: TipoEntidad;
  cifra: string;
  detalle: string;
  ejemplo?: { href: string; etiqueta: string };
}) {
  return (
    <div className="rounded-md border border-zinc-800 bg-zinc-900/50 p-4 flex flex-col gap-1">
      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-amber/80">
        {ETIQUETA_TIPO[tipo]}
      </p>
      <p className="font-orbitron text-2xl font-black text-zinc-100">{cifra}</p>
      <p className="text-xs text-zinc-400 leading-relaxed flex-1">{detalle}</p>
      {ejemplo && (
        <Link
          href={ejemplo.href}
          className="mt-1 font-mono text-[10px] uppercase tracking-widest text-cyan-hud hover:text-amber"
        >
          {ejemplo.etiqueta} ▸
        </Link>
      )}
    </div>
  );
}

/** La ficha de entidad renderizada (server). */
function Ficha({ ficha }: { ficha: FichaEntidad }) {
  if (!ficha.ok || !ficha.entidad) {
    return (
      <section className="mt-8 rounded-md border border-red-hud/40 bg-red-hud/5 p-5">
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-red-hud">
          ENTIDAD NO ENCONTRADA
        </p>
        <p className="mt-2 text-sm text-zinc-300">{ficha.error}</p>
        <p className="mt-1 font-mono text-[10px] text-zinc-500">
          Fórmula estable: vg:&lt;tipo&gt;:&lt;clave&gt; — tipos: {TIPOS_ENTIDAD.join(" · ")}
        </p>
      </section>
    );
  }
  const ent = ficha.entidad;
  const f = ficha;
  return (
    <section className="mt-8 rounded-md border border-amber-hud/50 bg-zinc-900/60 p-5">
      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-amber/80">
        FICHA DE ENTIDAD · {ETIQUETA_TIPO[ent.tipo]}
      </p>
      <h2 className="mt-1 font-orbitron text-xl sm:text-2xl font-black text-zinc-100 break-words">
        {ent.nombre}
      </h2>
      {f.descripcion && (
        <p className="mt-2 text-sm text-zinc-300 leading-relaxed">{f.descripcion}</p>
      )}
      {f.meta && f.meta.length > 0 && (
        <dl className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5">
          {f.meta.map((m) => (
            <div key={m.k} className="flex gap-2 text-xs">
              <dt className="font-mono uppercase tracking-widest text-zinc-500 shrink-0">{m.k}</dt>
              <dd className="text-zinc-200">{m.v}</dd>
            </div>
          ))}
        </dl>
      )}
      {f.cables && f.cables.length > 0 && (
        <div className="mt-4">
          <p className="font-mono text-[10px] uppercase tracking-widest text-cyan-hud/80">
            CABLES REALES RELACIONADOS
          </p>
          <ul className="mt-1.5 space-y-1.5">
            {f.cables.map((c) => (
              <li key={c.ruta}>
                <Link href={c.ruta} className="text-xs text-zinc-300 hover:text-amber leading-snug">
                  <span className="text-zinc-500 font-mono text-[10px] mr-1.5">
                    {c.fecha.slice(0, 10)}
                  </span>
                  {c.titulo}
                  <span className="text-zinc-500 font-mono text-[10px] ml-1.5">· {c.fuente}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
      {f.indicadores && (
        <div className="mt-4">
          <p className="font-mono text-[10px] uppercase tracking-widest text-cyan-hud/80">
            INDICADORES REALES
          </p>
          {f.indicadores.valores.length > 0 ? (
            <ul className="mt-1.5 space-y-1">
              {f.indicadores.valores.map((i) => (
                <li key={i.codigo} className="flex flex-wrap items-baseline gap-x-2 text-xs">
                  <span className="text-zinc-400">{i.nombre}</span>
                  <a
                    href={i.enlaceOriginal}
                    target="_blank"
                    rel="noopener noreferrer nofollow"
                    className="text-zinc-100 hover:text-amber underline decoration-zinc-600 underline-offset-2"
                  >
                    {i.texto}
                    <span className="text-zinc-500 font-mono text-[10px] ml-1">({i.anio})</span>
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            f.indicadores.nota && (
              <p className="mt-1 text-xs text-zinc-400 italic">{f.indicadores.nota}</p>
            )
          )}
          <p className="mt-1.5 font-mono text-[9px] uppercase tracking-widest text-zinc-600">
            fuente: {f.indicadores.fuente.licencia} ·{" "}
            <a
              href={f.indicadores.fuente.enlace || FUENTE_INDICADORES.enlace}
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="underline decoration-zinc-700 underline-offset-2 hover:text-zinc-400"
            >
              datos.bancomundial.org ↗
            </a>
          </p>
        </div>
      )}
      {f.enlaces && <EnlacesNucleo enlaces={f.enlaces} titulo="CONECTA CON EL NÚCLEO" />}
      {f.vive && (
        <p className="mt-3 font-mono text-[9px] uppercase tracking-widest text-zinc-600">
          vive en: {f.vive}
        </p>
      )}
    </section>
  );
}

/** v437.0 · una ruta con corchetes (/noticia/[id]) no se puede enlazar:
    Next la rechaza en <Link>. Se muestra el patrón como código y ya. */
const esPatron = (ruta: string) => /\[[^\]]+\]/.test(ruta);

export default async function NucleoPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; id?: string; tipo?: string }>;
}) {
  // v472.0 — la URL manda: ?q=, ?id= y ?tipo= se leen en el servidor.
  const sp: { q?: string; id?: string; tipo?: string } = (await searchParams) ?? {};
  const qInicial = typeof sp.q === "string" ? sp.q.slice(0, 120) : "";
  const idEnt = typeof sp.id === "string" ? sp.id : "";
  // v226 EL TAMIZ — el filtro puede venir en la URL (?tipo=noticia):
  // whitelist de la casa; un tipo desconocido se IGNORA, jamás se finge
  const tipoParam = typeof sp.tipo === "string" ? sp.tipo : "";
  const tipoInicial: TipoEntidad | null = (TIPOS_ENTIDAD as readonly string[]).includes(tipoParam)
    ? (tipoParam as TipoEntidad)
    : null;

  const [conteos, ficha] = await Promise.all([
    conteosEnMemoria(),
    idEnt ? fichaEntidad(idEnt) : Promise.resolve(null),
  ]);

  const docsCatalogo =
    EXPEDIENTES.length + TEORIAS.length + ARMAS.length + CIVILIZACIONES.length + DOCS.length;
  const mapas = MODULOS_NUCLEO.filter((m) => m.idEntidadComo?.startsWith("vg:mapa:")).length;
  const simulaciones = MODULOS_NUCLEO.filter((m) => m.idEntidadComo?.startsWith("vg:simulacion:")).length;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "EL NÚCLEO — el mapa que conecta todo Vanguard",
    description:
      "Censo de módulos, entidades compartidas y búsqueda global de Vanguard sobre fuentes autorizadas.",
    url: `${SITE_URL}/nucleo`,
    isPartOf: { "@type": "WebSite", name: "VANGUARD", url: SITE_URL },
    about: `${MODULOS_NUCLEO.length} módulos registrados en ${FUENTES_PUBLICAS.length} fuentes públicas`,
  };

  return (
    <>
    <PortadaSala ruta="/nucleo"
      imagen="/imagenes-reales/losangeles.jpg"
      alt="Paneles de datos iluminados en una sala de control en penumbra"
      volanta="LA CASA · EL NÚCLEO"
      titulo="EL CENSO DE LA CASA"
      acento="#38bdf8"
      sumario="Módulos vivos, entidades compartidas y búsqueda: el índice que dice qué existe en Vanguard y por dónde se llega a ello."
      cifras={[
          { valor: MODULOS_NUCLEO.length, etiqueta: "módulos", nota: "registrados" },
          { valor: Object.keys(TEATROS).length, etiqueta: "teatros", nota: "del mundo" },
          { valor: PAISES_ATLAS.length, etiqueta: "países", nota: "en el atlas" },
          { valor: docsCatalogo, etiqueta: "documentos", nota: "de los archivos" }
      ]}
      puntos={[
          { titulo: "NADIE ENTRA SIN CENSO", texto:
              "Si una función no está en el registro, no existe para el Núcleo: no aparece aquí ni en la búsqueda de módulos. Es la regla que impide los callejones sin salida." },
          { titulo: "ENTIDADES CON ID ESTABLE", texto:
              "Cada país, teatro, documento o simulación tiene su identificador `vg:<tipo>:<clave>`: la misma entidad es la misma en todas las salas." },
          { titulo: "BÚSQUEDA CON FRONTERA", texto:
              "Ocho proveedores en paralelo y una frontera de datos: lo público se busca; lo privado (cuentas, telemetría, chat) jamás sale de aquí." }
      ]}
      nota="Portada y cifras servidas desde la propia casa: la ilustración viaja en el repositorio y cada número sale de la fuente de esta sala, calculado en el render. Cero cifras escritas a mano."
    />

    <main className="min-h-screen bg-zinc-950 text-zinc-200">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdSeguro(jsonLd) }}
      />

      <div className="border-b border-zinc-800 bg-zinc-900/60">
        <div className="max-w-5xl mx-auto px-5 py-3 flex items-center justify-between gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-amber-400 hover:text-amber-300"
          >
            <VanguardMarkSvg size={18} idPrefix="nuc-mark" />
            <span>VANGUARD</span>
          </Link>
          <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-600 truncate">
            {APP_VERSION_LABEL}
          </span>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-5 py-10">
        {/* HERO */}
        <header className="text-center">
          <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-red-300">
            Todo conectado — nada aislado
          </div>
          <h2 className="vx-h-sala mt-3 font-orbitron text-3xl sm:text-5xl font-black tracking-wide text-zinc-100">
            EL <span className="text-amber">NÚCLEO</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-zinc-400 leading-relaxed max-w-2xl mx-auto">
            El salón central de la casa: {MODULOS_NUCLEO.length} módulos registrados,
            {" "}{TIPOS_ENTIDAD.length} tipos de entidad con identificadores estables y una
            búsqueda que solo pregunta a fuentes autorizadas. Cada página conecta con las
            demás — <strong className="text-zinc-200">nadie queda aislado</strong>.
          </p>
        </header>

        {/* FICHA DE ENTIDAD (?id=) */}
        {ficha && <Ficha ficha={ficha} />}

        {/* BÚSQUEDA GLOBAL */}
        <section className="mt-10" aria-label="Búsqueda global">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-amber/70">
            LA BÚSQUEDA GLOBAL
          </p>
          <p className="mt-1 text-xs text-zinc-500 mb-3">
            Pregunta a las {FUENTES_PUBLICAS.length} fuentes públicas a la vez. Las fuentes
            privadas (cuentas, perfiles, telemetría, chat) no existen para la búsqueda. Los
            chips filtran la respuesta por los {TIPOS_ENTIDAD.length} tipos de entidad.
          </p>
          <NucleoBusqueda consultaInicial={qInicial} tipoInicial={tipoInicial} />
        </section>

        {/* MAPA DE ENTIDADES */}
        <section className="mt-10" aria-label="Mapa de entidades">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-amber/70">
            EL MAPA DE ENTIDADES — conteos reales, cero decoración
          </p>
          <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <TarjetaEntidad
              tipo="pais"
              cifra={`${PAISES_ATLAS.length + conteos.paisesConCables}`}
              detalle={`${PAISES_ATLAS.length} fichas del atlas + ${conteos.paisesConCables} países detectados en los cables`}
              ejemplo={{ href: "/nucleo?id=vg:pais:ua", etiqueta: "ficha de Ucrania" }}
            />
            <TarjetaEntidad
              tipo="region"
              cifra={`${Object.keys(TEATROS).length}`}
              detalle="Teatros de guerra con página propia y cables en vivo"
              ejemplo={{ href: "/nucleo?id=vg:region:ukraine", etiqueta: "ficha del frente" }}
            />
            <TarjetaEntidad
              tipo="punto"
              cifra={`${puntosDelNucleo().length}`}
              detalle="Frentes documentados de las salas OSINT de la casa (v129), cada uno con su ficha y su fuente citada"
              ejemplo={{ href: "/nucleo?id=vg:punto:bajmut", etiqueta: "ficha de Bajmut" }}
            />
            <TarjetaEntidad
              tipo="acontecimiento"
              cifra={`${conteos.acontecimientos}`}
              detalle="Hechos reales con fecha histórica pública que reúnen varias noticias"
              ejemplo={{ href: `/nucleo?id=${idEntidad("acontecimiento", "invasion-rusa-de-ucrania")}`, etiqueta: "ficha del acontecimiento" }}
            />
            <TarjetaEntidad
              tipo="noticia"
              cifra={conteos.cablesTotal.toLocaleString("es")}
              detalle={`${conteos.cables24h} cables reales en las últimas 24 h — cada uno con su página`}
              ejemplo={{ href: "/en-vivo", etiqueta: "la sala en vivo" }}
            />
            <TarjetaEntidad
              tipo="documento"
              cifra={`${docsCatalogo + conteos.audiosTotal}`}
              detalle={`${docsCatalogo} piezas del archivo y la oscura + ${conteos.audiosTotal} audios de la emisora`}
            />
            <TarjetaEntidad
              tipo="fuente"
              cifra={`${conteos.mediosUnicos}`}
              detalle="Medios reales que firman los cables del archivo"
            />
            <TarjetaEntidad
              tipo="mapa"
              cifra={`${mapas}`}
              detalle="Mapas del sistema: el globo en vivo y el planeta vigilado"
              ejemplo={{ href: "/nucleo?id=vg:mapa:mundo", etiqueta: "ficha del mapa" }}
            />
            <TarjetaEntidad
              tipo="analisis"
              cifra={`${conteos.verifTotal}`}
              detalle="Titulares puestos a prueba en la verdad cruda"
            />
            <TarjetaEntidad
              tipo="simulacion"
              cifra={`${simulaciones}`}
              detalle="Simulaciones registradas: frentes 3D y la ciudad en directo"
              ejemplo={{ href: "/nucleo?id=vg:simulacion:ver-guerra", etiqueta: "ficha de la sim" }}
            />
          </div>
        </section>

        {/* CENSO DE MÓDULOS */}
        <section className="mt-12" aria-label="Censo de módulos">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-amber/70">
            EL CENSO DE MÓDULOS — {MODULOS_NUCLEO.length} puertas vivas
          </p>
          <div className="mt-3 space-y-6">
            {modulosPorCategoria().map((grupo) => (
              <div key={grupo.categoria}>
                <h2 className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-400 border-b border-zinc-800 pb-1.5">
                  {NOMBRE_CATEGORIA[grupo.categoria] ?? grupo.categoria}
                </h2>
                <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-3">
                  {grupo.modulos.map((m) => (
                    <article
                      key={m.id}
                      className="rounded-md border border-zinc-800 bg-zinc-900/50 p-4 flex flex-col"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-bold text-sm text-zinc-100">{m.nombre}</h3>
                        <span className="shrink-0 flex gap-1">
                          <span className="rounded-sm border border-emerald-500/40 text-emerald-400 px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-widest">
                            {m.estado}
                          </span>
                          <span
                            className={`rounded-sm border px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-widest ${
                              m.permiso === "publico"
                                ? "border-zinc-600 text-zinc-400"
                                : "border-amber-500/40 text-amber"
                            }`}
                          >
                            {m.permiso === "publico" ? "LIBRE" : SELLO_PERMISO[m.permiso]}
                          </span>
                        </span>
                      </div>
                      <p className="mt-1 font-mono text-[10px] uppercase tracking-widest text-amber/70">
                        {m.lema}
                      </p>
                      <p className="mt-1.5 text-xs text-zinc-400 leading-relaxed flex-1">
                        {m.descripcion}
                      </p>
                      <div className="mt-2 flex flex-wrap items-center gap-1.5">
                        {esPatron(m.ruta) ? (
                          <code
                            title="El patrón de la ruta: cada cable tiene su id"
                            className="font-mono text-[10px] uppercase tracking-widest text-cyan-hud/70"
                          >
                            {m.ruta}
                          </code>
                        ) : (
                          <Link
                            href={m.ruta}
                            className="font-mono text-[10px] uppercase tracking-widest text-cyan-hud hover:text-amber"
                          >
                            {m.ruta} ▸
                          </Link>
                        )}
                        {m.dependencias.map((d) =>
                          d.startsWith("mod:") && moduloPorId(d) && esPatron(moduloPorId(d)!.ruta) ? (
                            <span
                              key={d}
                              title={`depende de ${d}`}
                              className="rounded-sm border border-zinc-800 px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-widest text-zinc-600"
                            >
                              {moduloPorId(d)!.nombre}
                            </span>
                          ) : d.startsWith("mod:") && moduloPorId(d) ? (
                            <Link
                              key={d}
                              href={moduloPorId(d)!.ruta}
                              title={`depende de ${d}`}
                              className="rounded-sm border border-zinc-700 px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-widest text-zinc-500 hover:text-amber hover:border-amber-hud"
                            >
                              {moduloPorId(d)!.nombre}
                            </Link>
                          ) : (
                            <span
                              key={d}
                              title={`fuente de datos: ${d}`}
                              className="rounded-sm border border-zinc-800 px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-widest text-zinc-600"
                            >
                              {d}
                            </span>
                          )
                        )}
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* v405.16 · LAS FAMILIAS DE MÓDULOS — la casa deja de ser 73
            herramientas sueltas. Cada familia declara su pregunta, su puerta
            canónica y el papel de las demás: nada se cierra y nada se
            esconde; lo que antes había que adivinar, ahora se lee. */}
        <section className="mt-12" aria-label="Familias de módulos">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-amber/70">
            LAS FAMILIAS — {FAMILIAS_MODULO.length} preguntas, {rutasDeFamilias().length} puertas
          </p>
          <p className="mt-2 max-w-3xl text-xs leading-relaxed text-zinc-400">
            La casa tiene 146 rutas con página propia y casi todas responden a la misma pregunta
            desde ángulos distintos: siete miran al planeta, ocho sirven los cables del día y las
            lenguas del mundo tienen dieciséis puertas. Aquí se declara cuál es la puerta canónica
            de cada familia, qué papel cumple cada una de las demás y por qué no sobra. No se cierra
            ninguna: se ordena el mapa. Las dos únicas rutas que no aparecen —<code className="font-mono text-[10px]">/cuartel</code> y{" "}
            <code className="font-mono text-[10px]">/modulos</code>— es porque ya no son puertas:
            redirigen. Cada una de las 156 salas se abre por su propia dirección, en{" "}
            <a href="/orden" className="text-zinc-200 underline decoration-zinc-700 hover:text-amber">
              el orden de batalla
            </a>
            .
          </p>
          <div className="mt-4 space-y-4">
            {FAMILIAS_MODULO.map((fam) => (
              <article
                key={fam.id}
                className="rounded-md border border-zinc-800 bg-zinc-900/40 p-4"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h2 className="font-bold text-sm text-zinc-100">{fam.pregunta}</h2>
                  <span className="font-mono text-[9px] uppercase tracking-widest text-zinc-500">
                    {fam.cifra}
                  </span>
                </div>
                <a
                  href={fam.canonico.ruta}
                  className="mt-2 inline-block rounded-sm border border-amber-hud/50 bg-amber-hud/5 px-2 py-1 font-mono text-[10px] uppercase tracking-widest text-amber hover:bg-amber-hud/10"
                >
                  Puerta canónica · {fam.canonico.nombre} ▸ {fam.canonico.ruta}
                </a>
                <p className="mt-2 text-xs leading-relaxed text-zinc-400">{fam.canonico.papel}</p>
                <ul className="mt-3 space-y-1.5">
                  {fam.piezas.map((p) => (
                    <li key={p.ruta} className="text-xs text-zinc-400">
                      <a href={p.ruta} className="text-zinc-200 underline decoration-zinc-700 hover:text-amber">
                        {p.nombre}
                      </a>{" "}
                      <span className="font-mono text-[10px] text-zinc-600">{p.ruta}</span>
                      <span className="block text-[11px] leading-snug text-zinc-500">{p.papel}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-3 border-t border-zinc-800 pt-2 text-[11px] leading-relaxed text-zinc-500">
                  {fam.motivo}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* LA FRONTERA DE DATOS */}
        <section className="mt-12" aria-label="Frontera de datos">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-amber/70">
            LA FRONTERA DE DATOS — declarada, no escondida
          </p>
          <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="rounded-md border border-emerald-500/30 bg-emerald-500/5 p-4">
              <p className="font-mono text-[10px] uppercase tracking-widest text-emerald-400">
                FUENTES PÚBLICAS — alimentan la búsqueda
              </p>
              <ul className="mt-2 space-y-1">
                {FUENTES_PUBLICAS.map((f) => (
                  <li key={f.id} className="text-xs text-zinc-300">
                    <span className="font-mono text-[10px] text-zinc-500">{f.id}</span> · {f.nombre}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-md border border-red-hud/30 bg-red-hud/5 p-4">
              <p className="font-mono text-[10px] uppercase tracking-widest text-red-hud">
                FUENTES PRIVADAS — jamás salen por búsqueda ni API
              </p>
              <ul className="mt-2 space-y-1">
                {FUENTES_PRIVADAS.map((f) => (
                  <li key={f.id} className="text-xs text-zinc-400">
                    <span className="font-mono text-[10px] text-zinc-600">{f.id}</span> · {f.nombre}
                    <span className="block text-[11px] text-zinc-600">{f.descripcion}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* CÓMO EXTENDER */}
        <section className="mt-12 mb-4" aria-label="Cómo extender">
          <div className="rounded-md border border-zinc-800 bg-zinc-900/50 p-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-amber/70">
              AÑADIR UN MÓDULO NUEVO — sin tocar todo el sistema
            </p>
            <ol className="mt-2 space-y-1.5 text-xs text-zinc-300 list-decimal list-inside">
              <li>
                Regístralo en el censo: <code className="text-amber">src/lib/nucleo/registro.ts</code>{" "}
                (id, nombre, categoría, ruta, permiso, estado, dependencias).
              </li>
              <li>
                Si publica datos, declara su fuente en{" "}
                <code className="text-amber">src/lib/nucleo/fuentes.ts</code> y añade un proveedor
                en <code className="text-amber">busqueda.ts</code> — la frontera lo admite si es pública.
              </li>
              <li>
                Si produce entidades, úsalas con{" "}
                <code className="text-amber">idEntidad(tipo, clave)</code> y, si conecta, añade sus
                enlaces en <code className="text-amber">relaciones.ts</code>.
              </li>
              <li>
                Añade su caso a <code className="text-amber">scripts/pruebas-nucleo.mjs</code> y
                pásalo: el censo se verifica solo (rutas, ids, dependencias).
              </li>
            </ol>
            <p className="mt-2 font-mono text-[9px] uppercase tracking-widest text-zinc-600">
              guía completa: src/lib/nucleo/README.md
            </p>
          </div>
        </section>
      </div>
    </main>
    </>
  );
}
