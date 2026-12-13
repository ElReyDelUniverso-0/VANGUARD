import type { Articulo } from "../tipos";

// v474.0 MISIÓN 002 · DEPARTAMENTO DE REPORTAJES — el reportaje largo pedido:
// pieza extensa con créditos (fuentes citadas + salas de la casa que la
// acompañan). Tema elegido porque AMARRA el trabajo del departamento de
// mapas: las fronteras por período. La conferencia de Berlín es el momento
// en que el mapa colonial de África se fija — y ese mapa explica por qué
// «fronteras por período» no es un capricho de UI sino una necesidad
// histórica. Nada inventado: cada hecho está en las fuentes citadas.
export const repartoAfrica: Articulo = {
  slug: "reparto-de-africa-berlin-1884-fronteras-que-aun-se-discuten",
  titulo: "El reparto de África: la conferencia de Berlín (1884-1885) y las fronteras que aún hoy se discuten",
  entradilla:
    "Entre noviembre de 1884 y febrero de 1885, catorce potencias se reunieron en Berlín para regular cómo se repartirían un continente entero. Ningún representante africano estuvo en la mesa. Las líneas que salieron de aquellas conversaciones siguen dibujando el mapa — y los conflictos — del África actual.",
  area: "historia",
  tipo: "permanente",
  publicado: "2026-12-10",
  revisado: "2026-12-10",
  revisarCada: 365,
  imagen: "/imagenes-reales/mali.jpg",
  claves: [
    "La Conferencia de Berlín sobre África Occidental (nov. 1884 – feb. 1885) reunió a catorce potencias —sin un solo representante africano— para fijar reglas de reparto territorial y de navegación en el Congo y el Níger.",
    "El principio que salió de Berlín fue la «ocupación efectiva»: reclamar un territorio ya no bastaba; había que administrarlo de facto. Aceleró la ocupación militar del interior africano.",
    "Las fronteras coloniales, trazadas en mesas europeas por ríos, meridianos y paralelos, dividieron pueblos y unieron rivales. La Organización de la Unidad Africana decidió respetarlas en 1964 (uti possidetis), pero su legado sigue presente en los conflictos del Sahel y la región de los Grandes Lagos.",
  ],
  cuerpo: [
    { t: "h2", x: "Por qué se reunieron", id: "por-que" },
    {
      t: "p",
      x: "A principios de la década de 1880 las potencias europeas tenían en África presencia costera y poco más: factorías, algunos tratados —muchos firmados bajo presión o directamente falsificados— y ambiciones crecientes. Francia miraba el África occidental; Bélgica, a través de su rey Leopoldo II, había convertido la cuenca del Congo en su proyecto personal; Portugal reclamaba un corredor transcontinental de Angola a Mozambique; Gran Bretaña quería proteger la ruta a la India y el canal de Suez; Alemania, recién unificada, buscaba su lugar en el reparto. Cuando Portugal y Francia entraron en choque por la desembocadura del Congo, el canciller alemán Otto von Bismarck ofreció su mesa: Berlín, noviembre de 1884.",
    },
    { t: "h2", x: "Lo que se decidió en la mesa", id: "berlin" },
    {
      t: "datos",
      titulo: "La conferencia en cinco acuerdos",
      filas: [
        ["Cuándo", "15 de noviembre de 1884 – 26 de febrero de 1885"],
        ["Quiénes", "Alemania, Austria-Hungría, Bélgica, Dinamarca, España, Estados Unidos, Francia, Gran Bretaña, Italia, Países Bajos, Portugal, Rusia, Suecia-Noruega y el Imperio Otomano (catorce)"],
        ["Quiénes no", "Ningún representante africano ni de un gobierno africano"],
        ["Congo", "Se reconoce la Asociación Internacional del Congo (Leopoldo II) como soberana de un «Estado Libre» del tamaño de Europa occidental"],
        ["Reglas", "Libre navegación del Congo y del Níger; «ocupación efectiva» como criterio de validez de una reclamación; preaviso a las demás potencias"],
      ],
    },
    {
      t: "p",
      x: "La regla de la ocupación efectiva cambió el ritmo del colonialismo: a partir de 1885 reclamar un color en el mapa dejó de bastar. Había que enviar administración, tratados y fuerza. En los quince años siguientes, la llamada «carrera por África» duplicó con creces la superficie ocupada por Europa, con expediciones militares, compañías concesionarias y el sello de la violencia: Etiopía resistió (Adwa, 1896) y Liberia y el Imperio Etíope fueron las excepciones de un continente repartido.",
    },
    { t: "h2", x: "Cómo se trazaron las fronteras", id: "fronteras" },
    {
      t: "p",
      x: "En las mesas europeas, África era un mapa en blanco. Las fronteras se dibujaron con reglas de cartógrafo: el curso de un río, un meridiano, un paralelo, la línea recta entre dos accidentes. Resultado: un mismo pueblo —los Ewe, los Masái, los Tuareg— quedó partido entre dos, tres o cuatro colonias, y etnias históricamente enfrentadas quedaron encerradas en una sola administración. Cuando las independencias llegaron (el grueso, entre 1957 y 1962), los Estados nuevos heredaron ese mapa: en la conferencia de El Cairo de 1964, la Organización de la Unidad Africana decidió respetar las fronteras coloniales heredadas —el principio de uti possidetis— para evitar guerras de revisión fronteriza. La paz de las fronteras se compró al precio de su legitimidad.",
    },
    {
      t: "cita",
      x: "Las fronteras africanas trazadas por la colonización son arbitrarias; pero respetarlas es la condición de la paz entre los Estados africanos.",
      de: "Principio acordado en la cumbre de la OUA, El Cairo, julio de 1964 (resolución sobre las fronteras)",
    },
    { t: "h2", x: "El mapa que aún se discute", id: "hoy" },
    {
      t: "p",
      x: "El mapa de Berlín sobrevive, pero no en paz. La insurgencia tuareg de 2012 en Malí y el golpe que la siguió tienen raíces en una frontera que partió a los Tuareg entre cinco Estados. La guerra civil de Nigeria —Biafra (1967-1970)— y las tensiones del delta del Níger mezclan etnia, petróleo y límites coloniales. En la región de los Grandes Lagos, la presión demográfica sobre fronteras heredadas alimentó el conflicto más mortífero desde la Segunda Guerra Mundial. Ninguna frontera es «culpable» por sí sola, pero dibujar el mapa ANTES de la política —como se hizo en Berlín— garantizó un siglo de fricciones. Por eso la casa, en /mapas/atlas, no dibuja «las» fronteras: dibuja las de cada período, con su fuente. Un mapa sin fecha es un mito con coordenadas.",
    },
    { t: "h2", x: "Cómo leerlo desde la casa", id: "casa" },
    {
      t: "p",
      x: "Este reportaje se coordina con tres salas: el Archivo de guerras (/historia) para los conflictos que estas fronteras produjeron; el atlas de /mapas, donde el mecanismo de fronteras por período permite ver qué líneas estaban vigentes en cada fecha (y lo que el archivo no documenta, se declara vacío); y las fichas de país de /mundos, donde cada Estado africano lleva su historia y su patrimonio con fuente citada. Los datos vivos —población, PIB, conflictos abiertos— siguen saliendo de sus fuentes: este texto aporta el contexto, no lo sustituye.",
    },
  ],
  fuentes: [
    {
      nombre: "Encyclopaedia Britannica · Berlin West Africa Conference (1884–1885)",
      url: "https://www.britannica.com/event/Berlin-West-Africa-Conference",
      tipo: "primaria",
    },
    {
      nombre: "Wikipedia · Reparto de África (Scramble for Africa)",
      url: "https://en.wikipedia.org/wiki/Scramble_for_Africa",
      tipo: "secundaria",
    },
    {
      nombre: "Unión Africana · African Union Border Programme (programa de fronteras)",
      url: "https://au.int/en/aubp",
      tipo: "primaria",
    },
    {
      nombre: "Acta general de la Conferencia de Berlín, 26 de febrero de 1885 (texto)",
      url: "https://en.wikisource.org/wiki/General_Act_of_the_Conference_of_Berlin",
      tipo: "primaria",
    },
  ],
  enlaces: [
    { href: "/historia", label: "Archivo de guerras" },
    { href: "/mapas", label: "Mapas y atlas" },
    { href: "/mapas/atlas/guerras", label: "Atlas de guerras por período" },
    { href: "/mundos/ng", label: "Ficha de Nigeria" },
    { href: "/mundos/ml", label: "Ficha de Malí" },
    { href: "/archivo-mundial#epocas", label: "Las eras" },
  ],
  salas: ["historia", "mapas", "epocas"],
  etiquetas: [
    "África",
    "conferencia de Berlín",
    "colonialismo",
    "fronteras",
    "uti possidetis",
    "Tuareg",
  ],
  informe: "Departamento de mapas — fronteras por período (/mapas/atlas) · contexto para /mundos",
  complementa:
    "Ninguna pieza previa trata el reparto de África: westfalia es Europa 1648, ormuz es un estrecho, tierras-raras es economía, cop31 es clima. Esta amarra el atlas de fronteras por período con su historia.",
  cambios: [{ fecha: "2026-12-10", nota: "Publicación — reportaje largo con créditos (MISIÓN 002, departamentos)." }],
};
