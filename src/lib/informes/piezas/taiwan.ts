import { FECHA_PUBLICACION, type InformeVanguard } from "../tipos";

export const taiwan: InformeVanguard = {
  slug: "estrecho-de-taiwan-importancia-estrategica",
  titulo: "El estrecho de Taiwán: la cerradura del Pacífico y la fábrica del mundo",
  entradilla:
    "180 km de agua donde caben tres futuros: reunificación pacífica, bloqueo económico o guerra regional. El 90 % de los chips más avanzados del planeta se fabrican en esta isla, y el 40 % del tráfico de contenedores del mundo pasa por aquí. Esto es lo que hay en juego.",
  tema: "COLECCIÓN FUNDACIONAL · 04 / 10 — TAIWÁN",
  imagen: "/imagenes-reales/portaaviones.jpg",
  imagenAlt: "Portaaviones estadounidense en el Pacífico occidental: la presencia naval que disuade en el estrecho",
  publicado: FECHA_PUBLICACION,
  actualizado: "2026-11-15",
  revisarCada: 90,
  cuerpo: [
    { t: "h2", x: "Introducción", id: "introduccion" },
    { t: "p", x: "El estrecho de Taiwán —entre la China continental y la isla de Formosa— es el metro más vigilado del planeta. Si la relación China-Taiwán-EE.UU. se rompe allí, el siglo XXI seguirá por un camino distinto; si aguanta, sostiene la economía digital mundial: entre un tercio y la mitad del comercio marítimo mundial transita esta ruta, y la práctica totalidad de la electrónica avanzada nace en la isla." },
    { t: "p", x: "Este informe explica el estatus de Taiwán (el «Estado-de-las-mayorías» y el aislamiento diplomático), la doctrina de «un país, dos sistemas», la disuasión occidental (EE.UU., Japón) y el llamado «escudo de silicio»: el coste inadmisible de una guerra por los chips." },
    { t: "h2", x: "Contexto", id: "contexto" },
    { t: "p", x: "La República de China (Taiwán) nació en 1912 en el territorio continental; con la victoria del Partido Comunista en 1949, el Gobierno nacionalista se replegó a Taiwán. Desde 1949, la autoridad de Pekín (RPC) reclama la «reunificación» con la isla; la de Taipéi (RCT) mantiene su soberanía «de facto» con 23,5 millones de habitantes, una democracia plena y elecciones directas desde 1996." },
    { t: "p", x: "La ley anti-secesión de 2005 autoriza en teoría el uso de la fuerza si la isla declara independencia. EE.UU. mantiene la «ambigüedad estratégica» pero vende armas a Taiwán (Taiwan Relations Act, 1979) y la 7.ª Flota patrulla el estrecho. Ningún país de la región, de Japón a Australia, acepta un cambio de «statu quo» por la fuerza." },
    { t: "h2", x: "Por qué importa", id: "por-que-importa" },
    { t: "lista", numerada: false, items: [
      "Semiconductores: Taiwan concentra ~92 % de la capacidad mundial de chips lógicos avanzados (≤7 nm) y TSMC el ~70 % del mercado mundial de fundición (2025, TrendForce; ingresos 2025: ~122.540 M USD).",
      "Comercio: por el estrecho y sus inmediaciones pasa el ~40 % del tráfico mundial de contenedores y una parte crítica de la energía hacia Japón, Corea y Taiwán.",
      "Militar: la 1.ª Cadena de Islas define la proyección naval del Pacífico occidental; la modernización naval china exige dominarla o rodearla.",
      "Diplomacia: solo ~12 Estados reconocen a la RCT; muchos países mantienen relaciones no oficiales (Oficinas Económicas y Culturales).",
    ]},
    { t: "datos", titulo: "El estrecho en cifras", filas: [[
      "Población de Taiwán", "~23,4 millones — DGAC Taiwan / ONU WPP 2024",
    ],[
      "PIB nominal 2025", "~800 mil millones USD (aprox. 22.º mundial) — FMI WEO oct. 2025",
    ],[
      "TSMC — cuota de fundición 2025", "~69,9 % del mercado mundial (ingresos 2025 ~122.540 M USD) — TrendForce vía Taipei Times",
    ],[
      "Capacidad ≤7 nm", "~92 % de la capacidad mundial de chips lógicos avanzados — estimaciones industria/SIA",
    ],[
      "Semiconductores/PIB", ">20 % del PIB taiwanés; ~40 % de sus exportaciones — estimaciones industria 2025",
    ],[
      "Distancia mínima a China", "~180 km (isla Pingtan — punto más cercano)",
    ]]},
    { t: "cita", x: "Si el mundo depende de Taiwán para los chips, impedir la invasión es interés nacional de cada Estado suministrador.", de: "Análisis del «escudo de silicio» (síntesis de industria y Think Tanks: CSIS/Brookings)" },
    { t: "aviso", x: "Las cifras de TSMC y de capacidad avanzada fluctúan con cada trimestre de TrendForce/SIA. Se transcriben con fuente y año; para el dato del día, véase TrendForce o la SIA." },
  ],
  cifras: [
    { etiqueta: "Distancia China-Taiwán", valor: "~180 km en el punto más estrecho (Pingtan)", fuente: "USGS / CIA World Factbook", anio: "2024" },
    { etiqueta: "Población Taiwán", valor: "~23,4 millones", fuente: "ONU WPP 2024 / DGBAS", anio: "2025" },
    { etiqueta: "PIB nominal 2025", valor: "~800 mil millones USD", fuente: "FMI, World Economic Outlook (oct. 2025)", anio: "2025" },
    { etiqueta: "TSMC cuota fundición 2025", valor: "~69,9 % mundial (ingresos ~122.540 M USD)", fuente: "TrendForce vía Taipei Times", anio: "2026-03" },
    { etiqueta: "Chips lógicos avanzados ≤7nm", valor: "~92 % de la capacidad mundial en Taiwán", fuente: "SIA / análisis industrial", anio: "2024-2025" },
    { etiqueta: "Tráfico por la 1.ª Cadena de Islas", valor: ">40 % del comercio mundial de contenedores", fuente: "UNCTAD", anio: "2024" },
    { etiqueta: "Reconocimientos diplomáticos RCT", valor: "~12 Estados (de 193 ONU)", fuente: "MOFA Taiwan / ONU", anio: "2026" },
    { etiqueta: "Gasto militar China 2024", valor: "~314.000 M USD (2.º del mundo)", fuente: "SIPRI Yearbook 2025", anio: "2024" },
  ],
  cronologia: [
    { fecha: "1912", hecho: "Fundación de la República de China (continente)." },
    { fecha: "1949", hecho: "Guerra civil: el Gobierno nacionalista se repliega a Taiwán; nace la división." },
    { fecha: "1954-55", hecho: "1.ª Crisis del Estrecho (Jinmen/Matsu): intervención de la 7.ª Flota." },
    { fecha: "1958", hecho: "2.ª Crisis del Estrecho (bombardeos de Jinmen)." },
    { fecha: "1971", hecho: "Resolución 2758 de la ONU: la RPC ocupa el asiento chino en la ONU." },
    { fecha: "1972", hecho: "Comunicado de Shanghái (Nixon-Mao): «una sola China» acordada." },
    { fecha: "1979", hecho: "EE.UU. reconoce a la RPC; Taiwan Relations Act (TRA) garantiza suministro defensivo a Taiwán." },
    { fecha: "1996", hecho: "Primera elección presidencial directa en Taiwán; misilismo chino y crisis del 96." },
    { fecha: "2000", hecho: "Primera victoria electoral de la oposición (DPP, Chen Shui-bian)." },
    { fecha: "2005", hecho: "Ley anti-secesión de la RPC." },
    { fecha: "2016-2024", hecho: "Presidencias de Tsai Ing-wen y William Lai (DPP); incursiones PLA sobre la ADIZ récord desde 2020." },
    { fecha: "2022", hecho: "Visita de Pelosi a Taipéi (ago.): ejercicios militares chinos; la ley americana reafirma ambigüedad pero venta récord de armas." },
    { fecha: "2024", hecho: "Lai Ching-te electo presidente (enero); China rodea la isla en ejercicios («Joint Sword-2024A/B»)." },
    { fecha: "2025-2026", hecho: "Trump reelegido; Xi-Trump retoman diálogo comercial; TSMC expande fabs en EE.UU., Japón y Alemania; China estrecha export controls tecnológicos." },
  ],
  perspectivas: [
    { quien: "Pekín", enfasis: "La reunificación es inevitable e irreversible; la independencia es un callejón sin salida; la comunidad internacional acepta «una sola China» y solo cambia la hora, no el destino." },
    { quien: "Taipéi", enfasis: "Democracia soberana de facto: «Taiwán y China no son subordinados entre sí» (elección 1996 y sucesivas); la paz requiere disuasión creíble y vínculos internacionales crecientes." },
    { quien: "Washington", enfasis: "«Ambigüedad estratégica» muscular: TRA + presencia naval + venta de armas + alianza con Japón; desalentar cualquier lado a cambiar el statu quo por la fuerza («three noes» taiwanesas + «no two Chinas» chinas)." },
    { quien: "Tokio y el Indopacífico", enfasis: "Taiwán es línea roja de seguridad japonesa (Islas Ryukyu); Filipinas, Australia, Corea y la India reforzarían una coalición disuasoria de hecho." },
  ],
  fuentes: [
    { nombre: "FMI — World Economic Outlook, oct. 2025", url: "https://www.imf.org/en/Publications/WEO", tipo: "primaria", fecha: "2025-10" },
    { nombre: "ONU — World Population Prospects 2024", url: "https://population.un.org/wpp/", tipo: "primaria", fecha: "2024-07" },
    { nombre: "TrendForce — cuota de fundición 2025 (~69,9 % TSMC) vía Taipei Times", url: "https://www.taipeitimes.com/News/biz/archives/2026/03/14/2003853777", tipo: "secundaria", fecha: "2026-03" },
    { nombre: "SIPRI Yearbook 2025 — gasto militar China y EE.UU.", url: "https://www.sipri.org/yearbook", tipo: "primaria", fecha: "2025-06" },
    { nombre: "UNCTAD — transporte marítimo y cadenas de suministro", url: "https://unctad.org", tipo: "primaria", fecha: "2024-2026" },
    { nombre: "Congressional Research Service — Taiwan: Background and U.S. Relations", url: "https://www.crs.gov", tipo: "secundaria", fecha: "2025" },
    { nombre: "CIA — The World Factbook: Taiwan", url: "https://www.cia.gov/the-world-factbook/countries/taiwan", tipo: "primaria", fecha: "2026" },
  ],
  mapas: [
    { href: "/mundos/tw", titulo: "Ficha de Taiwán", nota: "Geografía, población, economía y relación con China continental." },
    { href: "/mundos/cn", titulo: "Ficha de China", nota: "El origen de la presión y el socio comercial indispensable." },
    { href: "/mapas", titulo: "Taller de mapas", nota: "Superpone cadenas de islas, rutas de energía y nodos comerciales." },
  ],
  enlaces: [
    { href: "/editorial/la-maquina-mas-compleja-del-mundo-chips-y-litografia-euv", etiqueta: "Por qué los chips se han vuelto geopolítica (EUV y ASML)" },
    { href: "/editorial/tierras-raras-que-son-y-por-que-china-tiene-la-llave", etiqueta: "Tierras raras: la llave china" },
    { href: "/conflicto", etiqueta: "Tensiones en seguimiento en la casa" },
    { href: "/pulso-mundial", etiqueta: "Indicadores en vivo del Indopacífico" },
  ],
  relacionados: [
    "china-economia-tecnologia-relaciones",
    "ee-uu-influencia-mundial",
    "recursos-naturales-estrategicos",
  ],
  etiquetas: ["taiwán", "china", "tsmc", "semiconductores", "indopacífico", "1 cadena de islas", "mar de china"],
};
