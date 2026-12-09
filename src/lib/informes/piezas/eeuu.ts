import { FECHA_PUBLICACION, type InformeVanguard } from "../tipos";

export const eeuu: InformeVanguard = {
  slug: "ee-uu-influencia-mundial",
  titulo: "Estados Unidos y su influencia mundial: el poder que factura el PIB pero decide los conflictos",
  entradilla:
    "30 billones de dólares, 11 portaaviones (más que el resto del mundo junto), el dólar que financia al planeta y un poder militar que nadie puede igual, pero que el propio mundo ya no financia solo. Cómo EE.UU. sostiene la hegemonía y dónde se desgasta.",
  tema: "COLECCIÓN FUNDACIONAL · 05 / 10 — ESTADOS UNIDOS",
  imagen: "/imagenes-reales/pentagono.jpg",
  imagenAlt: "El Pentágono, Arlington (Virginia): la sede del Departamento de Defensa de Estados Unidos",
  publicado: FECHA_PUBLICACION,
  actualizado: "2026-11-15",
  revisarCada: 90,
  cuerpo: [
    { t: "h2", x: "Introducción", id: "introduccion" },
    { t: "p", x: "Estados Unidos es la única superpotencia global completa de la historia: económica, militar, tecnológica, cultural y monetaria a la vez. Ninguna otra potencia —ni China en PPA— controla simultáneamente el sistema financiero (dólar, SWIFT-FMI), la proyección militar y la tecnología de frontera." },
    { t: "p", x: "Este informe examina tres ejes: el músculo económico-militar, el sistema de alianzas (OTAN, Indopacífico, Five Eyes) que multiplica ese músculo, y los límites: deuda federal, polarización interna, guerra comercial y el intento deliberado de desescombrar la hegemonía del siglo XX en dos a tres ejes de poder." },
    { t: "h2", x: "Contexto", id: "contexto" },
    { t: "p", x: "La arquitectura de la posguerra —Bretton Woods (1944), ONU (1945), OTAN (1949) y la Alianza Atlántica— se diseñó con EE.UU. como garante. La caída de la URSS (1991) abrió la «unipolaridad» de los 1990; tras 9/11 (2001), dos décadas de guerras en Afganistán e Irak erosionaron legitimidad y músculo (costo acumulado >8 billones USD, estimaciones del Costs of War Project); y desde 2008, el ascenso chino ha impuesto el giro al Indopacífico." },
    { t: "p", x: "Hoy, bajo la Administración Trump (2025-), Washington combina transaccionalismo comercial, rearme de aliados (5 % del PIB OTAN acordado en La Haya, junio 2025), presión sobre Pekín (aranceles, control de exportaciones de chips) y renegociación de la relación transatlántica. La pregunta abierta: ¿hegemonía selectiva sostenible o repliegue por agotamiento?" },
    { t: "h2", x: "Los cuatro vectores del poder estadounidense", id: "vectores" },
    { t: "lista", numerada: true, items: [
      "Monetario: el dólar es ~58 % de las reservas mundiales (FMI COFER, 2025); el dólar es el ~88 % de las transacciones FX (BIS 2022); la deuda exorbitante pero privilegiada.",
      "Militar: ~$997.000 millones en 2024 (SIPRI), ~5,7x más que China; 11 portaaviones; ~5.177 cabezas nucleares; bases en >70 países; 5+ mandos estratégicos (EUCOM, CENTCOM, INDOPACOM…).",
      "Tecnológico: liderazgo en IA, semiconductores de diseño (NVIDIA, AMD, Apple), nube (AWS, Azure, GCP) y venture capital; control de exportaciones como arma (Entity List).",
      "Institucional: FMI/Banco Mundial liderados por Washington/ europeos por tradición; derecho de veto en el Consejo de Seguridad; arquitectura de tratados (START suspendido por Rusia 2023; New START expira 2026).",
    ]},
    { t: "datos", titulo: "Estados Unidos en cifras", filas: [[
      "PIB nominal 2025", "~30,6-30,9 billones USD (26-27 % del mundo) — FMI WEO oct. 2025",
    ],[
      "PIB per cápita 2025", "~90.000 USD — FMI WEO oct. 2025",
    ],[
      "Población 2025", "~347 millones (3.º del mundo) — ONU WPP 2024",
    ],[
      "Gasto militar 2024", "~$997.000 millones (36,7 % del mundo) — SIPRI",
    ],[
      "Reservas en dólar (mundo)", "~58 % de las reservas FX mundiales — FMI COFER 2025",
    ],[
      "Puertas de proyección", ">750 bases americanas fuera de EE.UU. (Pentágono/CRS)",
    ]]},
    { t: "aviso", x: "Las cifras fiscales (deuda ~$36 billones y déficit ~$1,8-1,9 billones) y los aranceles cambian con cada ley presupuestaria y decisión ejecutiva: se indican fuentes primarias y fecha; para el dato del día, véase el CBO y el Tesoro." },
  ],
  cifras: [
    { etiqueta: "PIB nominal 2025", valor: "~30,6-30,9 billones USD (~26 % del mundo)", fuente: "FMI, WEO oct. 2025", anio: "2025" },
    { etiqueta: "PIB per cápita 2025", valor: "~90.000 USD", fuente: "FMI, WEO oct. 2025", anio: "2025" },
    { etiqueta: "PIB PPA 2025", valor: "~30,6 billones USD (menor que China PPA)", fuente: "FMI, WEO oct. 2025", anio: "2025" },
    { etiqueta: "Población 2025", valor: "~347 millones (3.º del mundo)", fuente: "ONU WPP 2024", anio: "2025" },
    { etiqueta: "Gasto militar 2024", valor: "~$997.000 M (36,7 % del total mundial; 3,2x China)", fuente: "SIPRI Yearbook 2025", anio: "2024" },
    { etiqueta: "Deuda federal total", valor: ">36 billones USD (~125 % del PIB)", fuente: "Tesoro EE.UU. / CBO", anio: "2025-2026" },
    { etiqueta: "Reservas mundiales en USD", valor: "~58 % (era 72 % en 2000)", fuente: "FMI COFER", anio: "2025" },
    { etiqueta: "Cabezas nucleares", valor: "~5.177 (total combinado)", fuente: "SIPRI Yearbook 2025", anio: "2025" },
  ],
  cronologia: [
    { fecha: "1776", hecho: "Declaración de Independencia." },
    { fecha: "1789", hecho: "Constitución federal en vigor." },
    { fecha: "1898", hecho: "Guerra hispano-estadounidense: EE.UU. entra en la escena imperial." },
    { fecha: "1917", hecho: "EE.UU. entra en la Primera Guerra Mundial; presidente Wilson y la Sociedad de Naciones (que el Senado rechaza)." },
    { fecha: "1944", hecho: "Bretton Woods: FMI y Banco Mundial; el dólar como ancla." },
    { fecha: "1945", hecho: "Hiroshima y Nagasaki; ONU y Consejo de Seguridad (asiento permanente)." },
    { fecha: "1949", hecho: "OTAN fundada." },
    { fecha: "1962", hecho: "Crisis de los misiles de Cuba: la URSS y EE.UU. al borde de la guerra nuclear." },
    { fecha: "1971", hecho: "Nixon suspende la convertibilidad oro del dólar." },
    { fecha: "1991", hecho: "Fin de la URSS; EE.UU. como «nación indispensable»." },
    { fecha: "2001", hecho: "11-S: guerras de Afganistán (2001-2021) e Irak (2003-2011); >8 billones USD." },
    { fecha: "2008", hecho: "Crisis financiera global; China emerge como rival económico-tecnológico." },
    { fecha: "2018-2025", hecho: "Guerra comercial y tecnológica con China; controles de exportación de chips." },
    { fecha: "2025", hecho: "Trump 47: aranceles generalizados, reindustrialización, rearme de aliados OTAN (5 % PIB) y negociación transactional." },
  ],
  perspectivas: [
    { quien: "Washington bipartidista", enfasis: "Competencia estratégica con China como prioridad; mantener alianzas con reparto justo de cargas; tecnología y energía como armas de Estado." },
    { quien: "Europa (OTAN/UE)", enfasis: "Socio indispensable pero impredecible; «de-risking» y rearme propio (REA/SAFE, 800.000 M€ propuestos 2025); autonomía estratégica sin ruptura." },
    { quien: "China", enfasis: "La hegemonía americana en declive; multipolaridad inevitable; la relación comercial sigue siendo adictiva para ambos lados." },
    { quien: "El resto del mundo", enfasis: "Se busca un orden menos dependiente del dólar y de Washington; alternativas: yuan, oro, monedas locales; voto útil en foros no occidentales (BRICS, G20)." },
  ],
  fuentes: [
    { nombre: "FMI — World Economic Outlook, oct. 2025", url: "https://www.imf.org/en/Publications/WEO", tipo: "primaria", fecha: "2025-10" },
    { nombre: "SIPRI Yearbook 2025 — gasto militar", url: "https://www.sipri.org/yearbook", tipo: "primaria", fecha: "2025-06" },
    { nombre: "FMI — Currency Composition of Official Foreign Exchange Reserves (COFER)", url: "https://data.imf.org/regular.aspx?key=41175", tipo: "primaria", fecha: "2025" },
    { nombre: "U.S. Department of the Treasury — Debt to the Penny", url: "https://fiscaldata.treasury.gov/datasets/debt-to-the-penny", tipo: "primaria", fecha: "2026" },
    { nombre: "Congressional Research Service — U.S. Foreign Bases / Overseas Presence", url: "https://www.crs.gov", tipo: "secundaria", fecha: "2025" },
    { nombre: "Banco de la Reserva Federal — Cuentas financieras", url: "https://www.federalreserve.gov", tipo: "primaria", fecha: "2026" },
    { nombre: "Brown University — Costs of War Project", url: "https://watson.brown.edu/costsofwar", tipo: "secundaria", fecha: "2023-2026" },
    { nombre: "CIA — The World Factbook: United States", url: "https://www.cia.gov/the-world-factbook/countries/united-states/", tipo: "primaria", fecha: "2026" },
  ],
  mapas: [
    { href: "/mundos/us", titulo: "Ficha de Estados Unidos", nota: "Geografía, economía, defensa y proyección exterior." },
    { href: "/mundos/cn", titulo: "Ficha de China", nota: "El competidor sistémico." },
    { href: "/mapas", titulo: "Taller de mapas", nota: "Compara flotas, bases y rutas comerciales." },
  ],
  enlaces: [
    { href: "/editorial/midterms-2026-congreso-democrata-que-cambia", etiqueta: "Midterms 2026: qué cambia con un Congreso demócrata" },
    { href: "/editorial/apec-shenzhen-y-g20-miami-las-cumbres-que-cierran-2026", etiqueta: "De Shenzhen a Miami: las cumbres que cierran 2026" },
    { href: "/organizaciones", etiqueta: "Foros donde manda: ONU, G7, G20, OTAN, FMI" },
    { href: "/pulso-mundial", etiqueta: "Indicadores en vivo de la economía y el conflicto" },
  ],
  relacionados: [
    "china-economia-tecnologia-relaciones",
    "economia-mundial-grandes-actores",
    "historia-de-las-grandes-potencias",
  ],
  etiquetas: ["eeuu", "estados unidos", "dólar", "otan", "china", "geopolítica", "armas", "hegemonía"],
};
