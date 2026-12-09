import { FECHA_PUBLICACION, type InformeVanguard } from "../tipos";

export const economiaMundial: InformeVanguard = {
  slug: "economia-mundial-grandes-actores",
  titulo: "La economía mundial y sus grandes actores: quién crece, quién manda y quién paga",
  entradilla:
    "117 billones de dólares de PIB, un dólar que financia al mundo y un océano de comercio cuya columna vertebral pasa por Ormuz, Malaca y Suez. Cómo funciona de verdad la economía global en 2026 y qué países la sostienen.",
  tema: "COLECCIÓN FUNDACIONAL · 07 / 10 — ECONOMÍA MUNDIAL",
  imagen: "/imagenes-reales/rotterdam.jpg",
  imagenAlt: "El puerto de Róterdam, mayor puerto de Europa y una de las puertas de entrada del comercio mundial",
  publicado: FECHA_PUBLICACION,
  actualizado: "2026-11-15",
  revisarCada: 60,
  cuerpo: [
    { t: "h2", x: "Introducción", id: "introduccion" },
    { t: "p", x: "La economía mundial es una maquinaria interdependiente: ningún país produce lo que consume. De ahí que dos guerras (Ucrania, Gaza) y una guerra comercial (EE.UU.-China) basten para sacudir alimentos, energía, buques y finanzas en todo el planeta." },
    { t: "p", x: "Este informe identifica a quién merece el papel de actor sistémico —EE.UU., China, la UE, la India, Japón, Rusia, el Golfo y las instituciones que los arbitran (FMI, Banco Mundial, OMC, G20)—, cuánto pesan, y qué riesgos sistemáticos (deuda, energía, cadenas de suministro, fragmentación) amenazan el tablero." },
    { t: "h2", x: "El mapa de la economía en 2026", id: "mapa" },
    { t: "lista", numerada: false, items: [
      "Estados Unidos: ~26 % del PIB mundial nominal (~30,6 B$) — la máquina de consumo, tecnología y finanzas.",
      "China: ~16,5 % nominal (~19,4 B$); nº1 en PPA (~41 B$) — la fábrica del mundo y su principal constructor de infraestructura.",
      "Alemania (~5,0 B$), Japón (~4,3-4,4 B$), India (~4,0-4,1 B$) — los polos secundarios; la India, la economía grande que crece más rápido (6,5-7 %).",
      "UE-27: ~$19-20 B$ en conjunto; bloque regulatorio («el efecto Bruselas») y comercial (€ comercio bilateral >$1,5 B).",
      "Rusia: ~2,5 B$ (1,95-2,2 %); Golfo: Arabia Saudí, EAU y Catar viven del petróleo/gas y del rearmament financiero.",
      "África: ~3 % del PIB mundial con el 17 % de la población — la próxima frontera demográfica y de materias primas.",
    ]},
    { t: "datos", titulo: "La economía mundial en cifras", filas: [[
      "PIB mundial 2025", "~117,2 billones USD (nominal, IMF WEO oct. 2025)",
    ],[
      "Crecimiento mundial 2025", "~3,1-3,2 % (FMI, WEO oct. 2025)",
    ],[
      "Comercio mundial de bienes", "~24,6 billones USD (OMC, 2024-2025)",
    ],[
      "Deuda mundial total", "~$318 billones (>320 % del PIB mundial — IIF Global Debt Monitor)",
    ],[
      "Gasto militar mundial 2024", "~$2,72 billones (+9,4 % real — SIPRI)",
    ],[
      "Comercio por contenedores", "~70 % del valor del comercio mundial viaja por mar (UNCTAD)",
    ]]},
    { t: "h2", x: "Qué mueve el mundo (y qué lo puede parar)", id: "que-mueve" },
    { t: "lista", numerada: true, items: [
      "Energía: ~100 millones de barriles/día de petróleo + ~4 B m³ de gas; Ormuz mueve ~20 % del petróleo y ~20 % del GNL mundiales.",
      "Cadena de chips y tecnología: ~92 % de la lógica avanzada en Taiwán; export controls como arma.",
      "Alimentos: Ucrania y Rusia = ~25-30 % del trigo mundial; bloqueos = hambruna en el norte de África y Asia.",
      "Finanzas: el dólar es ~58 % de las reservas; el fuga de capitales castiga economías con déficit + deuda USD.",
      "Marítimo: ~80-90 % del volumen del comercio mundial viaja por mar; 6 cuellos de botella críticos (Ormuz, Malaca, Suez, Panamá, Gibraltar, Bósforo).",
      "Riesgo: deuda alta, desindustrialización europea, superávits chinos deflacionarios, proteccionismo y desglobalización controlada.",
    ]},
    { t: "aviso", x: "Las cifras de PIB y deuda se revisan con cada WEO del FMI (abril/octubre). Para el dato del día en tiempo real: el panel del FMI y /pulso-mundial." },
  ],
  cifras: [
    { etiqueta: "PIB mundial nominal 2025", valor: "~117,2 billones USD", fuente: "FMI, WEO oct. 2025", anio: "2025" },
    { etiqueta: "Crecimiento mundial 2025", valor: "~3,1-3,2 %", fuente: "FMI, WEO oct. 2025", anio: "2025" },
    { etiqueta: "Top-5 PIB nominal 2025", valor: "EE.UU. ~30,6 B / China ~19,4 B / Alemania ~5,0 B / Japón ~4,3 B / India ~4,0 B", fuente: "FMI, WEO oct. 2025", anio: "2025" },
    { etiqueta: "Comercio mundial bienes 2024", valor: "~$24,6 billones", fuente: "OMC — Trade Statistics", anio: "2024" },
    { etiqueta: "Gasto militar mundial 2024", valor: "~$2,72 billones (2,5 % del PIB)", fuente: "SIPRI Yearbook 2025", anio: "2024" },
    { etiqueta: "Deuda global total", valor: "~$318 billones (>320 % PIB mundial)", fuente: "IIF — Global Debt Monitor", anio: "2025" },
    { etiqueta: "Comercio marítimo", valor: "~80 % del volumen del comercio mundial viaja por mar", fuente: "UNCTAD — Review of Maritime Transport", anio: "2024" },
    { etiqueta: "Petróleo por Ormuz", valor: "~20 millones de barriles/día (~20 % del consumo mundial)", fuente: "EIA / AIE", anio: "2024" },
  ],
  cronologia: [
    { fecha: "1944", hecho: "Bretton Woods: nace el orden económico de posguerra (FMI, Banco Mundial)." },
    { fecha: "1947", hecho: "GATT: precursor de la OMC." },
    { fecha: "1971", hecho: "Nixon suspende la convertibilidad oro del dólar; comienza la era flotante." },
    { fecha: "1973", hecho: "Embargo de la OPEP: la primera crisis del petróleo." },
    { fecha: "1991", hecho: "Fin de la URSS; China emerge como «fábrica del mundo»." },
    { fecha: "2001", hecho: "China ingresa en la OMC." },
    { fecha: "2008", hecho: "Crisis financiera global: nace el G20 como dirección económica mundial." },
    { fecha: "2011-2013", hecho: "Rusia ingresa en la OMC (2012); TPP y guerra comercial EE.UU.-China." },
    { fecha: "2020", hecho: "Pandemia: PIB mundial cae ~3 % — la peor recesión desde la SGM." },
    { fecha: "2022", hecho: "Inflación global ~8-9 % tras guerra de Ucrania; tasas al alza; energía en máximos." },
    { fecha: "2024-2026", hecho: "Desglobalización controlada, friend-shoring, record de deuda; EE.UU. y China negocian bajo aranceles; BRICS ampliado suma peso geopolítico." },
  ],
  perspectivas: [
    { quien: "EE.UU.-UE", enfasis: "Defenden reglas basadas en normas, libre comercio con excepciones de seguridad; contienen a China en tecnología sin romper la interdependencia." },
    { quien: "China-Rusia-BRICS", enfasis: "Mundo multipolar: instituciones propias (NBD), comercio en monedas locales, cadenas alternativas; EE.UU. abusa del exorbitante privilegio del dólar." },
    { quien: "India y sudeste asiático", enfasis: "El nuevo centro de gravedad demográfico y manufacturauero del sur; neutralidad pragmática: comprar a ambos bandos." },
    { quien: "América Latina y África", enfasis: "Materias primas, litio, cobre, tierras raras; exigen industrialización local (procesamiento local) y menos dependencia financiera del norte." },
  ],
  fuentes: [
    { nombre: "FMI — World Economic Outlook, oct. 2025", url: "https://www.imf.org/en/Publications/WEO", tipo: "primaria", fecha: "2025-10" },
    { nombre: "OMC — World Trade Statistical Review 2025", url: "https://www.wto.org", tipo: "primaria", fecha: "2025" },
    { nombre: "UNCTAD — Review of Maritime Transport 2024", url: "https://unctad.org", tipo: "primaria", fecha: "2024" },
    { nombre: "IIF — Global Debt Monitor", url: "https://www.iif.com/Research/Global-Debt-Monitor", tipo: "secundaria", fecha: "2025" },
    { nombre: "EIA — World Oil Transit Chokepoints", url: "https://www.eia.gov", tipo: "primaria", fecha: "2024" },
    { nombre: "SIPRI Yearbook 2025", url: "https://www.sipri.org/yearbook", tipo: "primaria", fecha: "2025-06" },
    { nombre: "Banco Mundial — World Development Indicators", url: "https://data.worldbank.org", tipo: "primaria", fecha: "2026" },
  ],
  mapas: [
    { href: "/mundos", titulo: "Fichas por país", nota: "Las 249 fichas prerenderizadas de la casa: busca cualquier país." },
    { href: "/mapas", titulo: "Taller de mapas", nota: "Compara economías, PIB, comercio y rutas." },
    { href: "/comparador", titulo: "Comparador de países", nota: "Dos países, dos retratos frente a frente." },
  ],
  enlaces: [
    { href: "/editorial/el-mundo-en-cifras-economia-y-gasto-militar", etiqueta: "El mundo en cifras: economías y gasto militar" },
    { href: "/editorial/ormuz-y-los-cuellos-de-botella-del-comercio-mundial", etiqueta: "Los cuellos de botella que sostienen el comercio" },
    { href: "/editorial/apec-shenzhen-y-g20-miami-las-cumbres-que-cierran-2026", etiqueta: "Las cumbres de 2026: qué se decide en Shenzhen y Miami" },
    { href: "/organizaciones", etiqueta: "Quién dirige la economía: FMI, BM, OMC, G20" },
    { href: "/pulso-mundial", etiqueta: "Indicadores en vivo" },
  ],
  relacionados: [
    "ee-uu-influencia-mundial",
    "china-economia-tecnologia-relaciones",
    "recursos-naturales-estrategicos",
  ],
  etiquetas: ["economía mundial", "fmi", "comercio", "g20", "brics", "proteccionismo", "deuda", "dólar"],
};
