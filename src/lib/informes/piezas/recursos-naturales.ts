import { FECHA_PUBLICACION, type InformeVanguard } from "../tipos";

export const recursos: InformeVanguard = {
  slug: "recursos-naturales-estrategicos",
  titulo: "Recursos naturales estratégicos: el petróleo tiene sustitututos; el litio, no (todavía)",
  entradilla:
    "Quién controla el petróleo, el gas, el uranio, el litio, el cobre y las tierras raras controla la próxima medio siglo. Mapa completo del botín: reservas, producción, refinado y los cuellos de botella que deciden el precio y la guerra.",
  tema: "COLECCIÓN FUNDACIONAL · 08 / 10 — RECURSOS ESTRATÉGICOS",
  imagen: "/imagenes-reales/nuclear.jpg",
  imagenAlt: "Central nuclear: el uranio como energía, baza estratégica y pieza de la transición",
  publicado: FECHA_PUBLICACION,
  actualizado: "2026-11-15",
  revisarCada: 120,
  cuerpo: [
    { t: "h2", x: "Introducción", id: "introduccion" },
    { t: "p", x: "La economía del siglo XX se movió con petróleo; la del siglo XXI se sostiene con una docena de recursos: energía (petróleo, gas, uranio), metales industriales (cobre, litio, níquel, grafito), materiales críticos (tierras raras, cobalto, galio, germanio) y bienes hídricos-alimentarios (agua, potasio, fosfatos)." },
    { t: "p", x: "Este informe clasifica los recursos por «criticidad» (concentración geográfica + importancia económica + escasez de sustitutos) y mapea quién los posee, quién los refina y quién puede cortarlos." },
    { t: "h2", x: "Clasificación por criticidad", id: "clasificacion" },
    { t: "tabla", cab: ["Recurso", "Reserva principal", "Refinado/procesamiento", "Criticidad"], filas: [
      ["Petróleo", "Venezuela (303.000 Mbrr), Arabia Saudí (267.000), Irán (208.000) — OPEC 2024", "EE.UU., China, Rusia", "Alta — Ormuz mueve ~20 % del consumo"],
      ["Gas natural", "Rusia (47,8 tcm), Irán (34,0), Catar (24,7) — CIA 2021/OPEC", "Rusia, Catar, EE.UU. (GNL)", "Alta — Europa desacoplada de Rusia 2022-2026"],
      ["Uranio", "Australia, Kazajistán, Canadá", "Kazajistán (FRM), Francia, Rusia", "Media-alta — renovado interés nuclear"],
      ["Litio", "Chile (9,3 Mt), Australia (6,2), Argentina (3,6), Bolivia (21 Mt recursos)", "Chile, Argentina, China (70 %)", "Alta — baterías EV"],
      ["Cobre", "Chile (200 Mt), Australia, Perú", "China ~50 % de fundición", "Alta — electrificación"],
      ["Tierras raras", "China (44 Mt), Vietnam, Brasil, Rusia", "China ~85-90 %", "Muy alta — defensa y tech"],
      ["Cobalto", "RDC (76 % de la producción minera)", "China ~65-74 %", "Alta — baterías"],
      ["Grafito", "China, Mozambique, Brasil", "China ~100 % (ánodos esféricos)", "Muy alta"],
      ["Potasio/Fosfatos", "Canadá (Saskatchewan), Marruecos (fosfatos)", "Canadá, Rusia, Bielorrusia", "Media-alta — fertilizantes"],
    ], nota: "Cifras de reservas: OPEC Statistical Review 2024 / USGS Mineral Commodity Summaries 2024-2026. Las cifras de refinado: AIE Global Critical Minerals Outlook 2025." },
    { t: "h2", x: "Los cuatro tableros de poder", id: "tableros" },
    { t: "lista", numerada: true, items: [
      "Energía fósil (OPEP+): Arabia Saudí dirige la oferta marginal; Rusia usa el crudo y el GNL como moneda diplomática; EE.UU. es autosuficiente (esquisto) y ahora exportador neto.",
      "Metales de la transición: AIE estima que la demanda de litio se multiplicará por 3 hasta 2040 (WIO); la concentración en refinado chino hace que la «energía verde» dependa de cadenas controladas por Pekín.",
      "Defensa: tierras raras, tungsteno, cobalto, germanio, antimonio — 80-90 % pasa por China; controles de exportación (dic. 2024, abr. 2025, oct. 2025) demostraron la vulnerabilidad.",
      "Alimentos y agua: 10 países concentran la producción exportable de trigo; el control de fertilizantes (Rusia-Bielorrusia potasio) y de presas (Etiopía/Egipto/Sudán — GERD) es conflicto geopolítico.",
    ]},
    { t: "datos", titulo: "Recursos en cifras", filas: [[
      "Petróleo consumido/día", "~101-103 millones de barriles/día (EIA, 2025)",
    ],[
      "Reservas petróleo probadas", "~1,56 billones de barriles (OPEC, 2024)",
    ],[
      "Tierras raras: concentración refinado", "China ~85-90 % (AIE, 2025)",
    ],[
      "Litio: demanda proyección 2040", ">3x vs 2020-2023 (AIE, GCO 2025)",
    ],[
      "Cobalto: RDC producción minera", "~76 % mundial (USGS, 2024)",
    ],[
      "Uranio: renacimiento nuclear", ">50 reactores en construcción en 2025 (OIEA)",
    ]]},
    { t: "cita", x: "Si la energía limpia sustituye al petróleo como sistema fósil, ¿qué potencia pasará de ser «petrodólar» a ser «electro-yuan»?", de: "Síntesis de la estrategia china sobre cadena verde (AIE/CSIS)" },
    { t: "aviso", x: "Las cifras de reservas son «probadas» (económicamente viables), no «recursos» totales. Venezuela declara reservas petroleras >300.000 Mbrr, pero gran parte no es explotable a precio actual; las cifras se citan con la fuente y la fecha." },
  ],
  cifras: [
    { etiqueta: "Consumo mundial de petróleo 2025", valor: "~101-103 Mbrr/día", fuente: "EIA — World Petroleum Outlook", anio: "2025" },
    { etiqueta: "Reservas probadas petróleo", valor: "~1,56 billones de barriles", fuente: "OPEC Statistical Review", anio: "2024" },
    { etiqueta: "Tierras raras refinado China", valor: "~85-90 % del refinado mundial", fuente: "AIE — Global Critical Minerals Outlook 2025", anio: "2025" },
    { etiqueta: "Cobalto minería RDC", valor: "~76 % de la producción mundial", fuente: "USGS Mineral Commodity Summaries", anio: "2024" },
    { etiqueta: "Litio Chile+Australia+Argentina", valor: "~75 % de la producción mundial (minería)", fuente: "USGS / IEA", anio: "2024" },
    { etiqueta: "Uranio Australia reservas", valor: "~1,7 Mt (28 % del mundo)", fuente: "NEA-IAEA Uranium Resources", anio: "2023" },
    { etiqueta: "Gas natural Rusia reservas", valor: "~47,8 billones m³ (la mayor del mundo)", fuente: "EIA / CIA", anio: "2024" },
    { etiqueta: "Potasio Canadá reservas", valor: "~1.100 Mt (38 % del mundo)", fuente: "USGS Mineral Commodity Summaries", anio: "2024" },
  ],
  cronologia: [
    { fecha: "1859", hecho: "Primer pozo petrolero comercial (Titusville, Pensilvania)." },
    { fecha: "1911", hecho: "Churchill cambia la flota británica a petróleo (1911): la seguridad energética como doctrina naval." },
    { fecha: "1960", hecho: "Fundación de la OPEP (Bagdad)." },
    { fecha: "1973", hecho: "Embargo OPEP: crisis energética y obsesión occidental por seguridad de suministro." },
    { fecha: "1986", hecho: "Colapso de precios del petróleo (guerra Irán-Irak + exceso)." },
    { fecha: "1990", hecho: "Invasión de Kuwait; Operación Tormenta del Desierto: la primera guerra por petróleo mediática." },
    { fecha: "1998", hecho: "BP publica «Beyond Petroleum»; debate pico petróleo (Hubbert)." },
    { fecha: "2008-2014", hecho: "Fracking en EE.UU.: de importador neto a exportador neto (2019)." },
    { fecha: "2014", hecho: "Anexión de Crimea: fin de la era del petróleo barato y sin política." },
    { fecha: "2020", hecho: "Pandemia: crudo en negativo (WTI −37 $/barril, abril 2020)." },
    { fecha: "2022", hecho: "Rusia invade Ucrania: Europa desacopla gas y crudo ruso; sanciones y topes." },
    { fecha: "2025", hecho: "Controles chinos de tierras raras y antimonio; EE.UU. crea reserva estratégica de minerales críticos y el 5-6 % de cobre; AIE publica Global Critical Minerals Outlook." },
  ],
  perspectivas: [
    { quien: "Exportadores tradicionales (OPEP+)", enfasis: "Mantener la cuota de mercado y el precio; la transición es una amenaza existencial a gestionar con disciplina de oferta." },
    { quien: "EE.UU. y aliados", enfasis: "Seguridad energética = diversificación + esquisto + reservas estratégicas; trilema energía asequible-segura-limpia." },
    { quien: "China", enfasis: "Controlar la cadena de refinado; exportar tecnología verde; vender yuan en comercio energético; Belt and Road como corredor de suministros." },
    { quien: "Países en desarrollo con minerales", enfasis: "«Oro rojo» e «oro verde»: exigir procesamiento local, infraestructuras y desdolarización; no repetir el extractivismo colonial (Chile, Bolivia, Argentina, RDC, DRC)." },
  ],
  fuentes: [
    { nombre: "Agencia Internacional de la Energía (AIE) — Global Critical Minerals Outlook 2025", url: "https://www.iea.org/reports/global-critical-minerals-outlook-2025", tipo: "primaria", fecha: "2025-05" },
    { nombre: "OPEC — Statistical Review 2024", url: "https://www.opec.org", tipo: "primaria", fecha: "2024" },
    { nombre: "USGS — Mineral Commodity Summaries 2025", url: "https://pubs.usgs.gov/periodicals/mcs2025", tipo: "primaria", fecha: "2025" },
    { nombre: "CIA — The World Factbook (energía y recursos)", url: "https://www.cia.gov/the-world-factbook", tipo: "primaria", fecha: "2026" },
    { nombre: "EIA — World Oil Transit Chokepoints & Country Briefs", url: "https://www.eia.gov", tipo: "primaria", fecha: "2024-2026" },
    { nombre: "NEA/IAEA — Uranium Resources, Production and Demand (Red Book) 2024", url: "https://www.oecd-nea.org", tipo: "primaria", fecha: "2024" },
  ],
  mapas: [
    { href: "/mundos/sa", titulo: "Ficha de Arabia Saudí", nota: "La nación de Ormuz: reservas, inversión y MBS 2030." },
    { href: "/mundos/cd", titulo: "Ficha de República Democrática del Congo", nota: "El corazón del cobalto mundial." },
    { href: "/mundos/cl", titulo: "Ficha de Chile", nota: "El triángulo del litio." },
    { href: "/mapas", titulo: "Taller de mapas", nota: "Visualiza reservas, rutas y chokepoints." },
  ],
  enlaces: [
    { href: "/editorial/tierras-raras-que-son-y-por-que-china-tiene-la-llave", etiqueta: "Tierras raras: la llave china en detalle" },
    { href: "/editorial/ormuz-y-los-cuellos-de-botella-del-comercio-mundial", etiqueta: "Ormuz y los 6 cuellos de botella" },
    { href: "/pulso-mundial", etiqueta: "El petróleo en vivo" },
    { href: "/comparador", etiqueta: "Comparador de países: dos retratos frente a frente" },
  ],
  relacionados: [
    "economia-mundial-grandes-actores",
    "china-economia-tecnologia-relaciones",
    "estrecho-de-taiwan-importancia-estrategica",
  ],
  etiquetas: ["recursos", "petróleo", "litio", "tierras raras", "cobre", "cobalto", "uranio", "opep", "seguridad energética"],
};
