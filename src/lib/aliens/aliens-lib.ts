// @ts-nocheck — JS vendorado generado (bundle de esbuild). Se importa por valor; no se type-checkea.
var RECURSOS = {
  mineral: { id: "mineral", nombre: "Minerales", uso: "Construcci\xF3n, industria, armamento" },
  cristal: { id: "cristal", nombre: "Cristales", uso: "Tecnolog\xEDa, sensores, energ\xEDa cu\xE1ntica" },
  biomasa: { id: "biomasa", nombre: "Biomasa", uso: "Alimentaci\xF3n, ecosistemas, energ\xEDa biol\xF3gica" },
  metal: { id: "metal", nombre: "Metales", uso: "Naves, estructuras, ciudades" },
  raro: { id: "raro", nombre: "Recursos raros", uso: "Tecnolog\xEDa de alto nivel, megaestructuras" },
  materia: { id: "materia", nombre: "Materia oscura", uso: "Energ\xEDa dimensional, defensa, teleportaci\xF3n" },
  agua: { id: "agua", nombre: "Agua", uso: "Vida, colonias, ecosistemas" },
  energia: { id: "energia", nombre: "Energ\xEDa", uso: "Todo: producci\xF3n, automatizaci\xF3n, redes" }
};
var CIVILIZACIONES = [
  {
    id: "vrynn",
    razaId: "grises",
    nombre: "Vrynn",
    lema: "Los guerreros de la arena fracturada",
    raza: "Guerreros biomec\xE1nicos",
    caracteristicas: "Honor combativo, sociedad militarizada y una habilidad formidable para sobrevivir en mundos hostiles. Ven la expansi\xF3n como un acto de valor.",
    tecnologia: "Armaduras biomec\xE1nicas, lanzas de plasma y naves de combate de casco fracturado. Su tecnolog\xEDa prioriza la defensa y la guerra.",
    recursos: ["mineral", "metal", "agua"],
    energia: "estelar",
    produccionEnergetic: 60,
    arquitectura: "Fortalezas de arena talladas en la roca, ciudades amuralladas y campamentos de guerreros sobre los m\xE9danos.",
    cultura: "Cultura del combate y del juramento. Los h\xE9roes se recuerdan por su nombre y el mundo les responde con lealtad o con odio.",
    necesidades: ["agua", "biomasa", "metal"],
    desarrollo: 3,
    relaciones: [
      { con: "aetheris", tipo: "neutral" },
      { con: "ktharr", tipo: "rival" },
      { con: "silicia", tipo: "neutral" }
    ]
  },
  {
    id: "aetheris",
    razaId: "rubios",
    nombre: "Aetheris",
    lema: "Los cient\xEDficos de las mesetas de luz",
    raza: "Eruditos cristalinos",
    caracteristicas: "Raza de investigaci\xF3n, paciente y meticulosa. Creen que el universo se lee, no se conquista, y que la energ\xEDa cu\xE1ntica es su lengua.",
    tecnologia: "Laboratorios cu\xE1nticos, sensores de lo lejano y redes de c\xE1lculo. Su fuerza est\xE1 en el conocimiento y en la precisi\xF3n de su energ\xEDa.",
    recursos: ["cristal", "raro", "energia"],
    energia: "cuantica",
    produccionEnergetic: 45,
    arquitectura: "Torres de luz sobre las mesetas, laboratorios abiertos al cielo y ciudades de cristal que filtran la radiaci\xF3n.",
    cultura: "Cultura del conocimiento y del experimento. Las preguntas vales m\xE1s que las respuestas, y cada descubrimiento se celebra con una nueva torre.",
    necesidades: ["cristal", "energia", "agua"],
    desarrollo: 4,
    relaciones: [
      { con: "lumin", tipo: "aliado" },
      { con: "vrynn", tipo: "neutral" },
      { con: "nektari", tipo: "neutral" }
    ]
  },
  {
    id: "nektari",
    razaId: "felinos",
    nombre: "Nektari",
    lema: "Los mercaderes de los abismos",
    raza: "Comerciantes viajeros",
    caracteristicas: "Sociedad de mercados y rutas. Cada mundo es una tienda y cada trato una relaci\xF3n. Hablan todas las lenguas y pocas suenan a verdad.",
    tecnologia: "Naves de carga r\xE1pidas, mercados dimensionals y ca\xF1ones de trueque. Su tecnolog\xEDa es la del transporte y la log\xEDstica.",
    recursos: ["metal", "raro", "energia"],
    energia: "dimensional",
    produccionEnergetic: 50,
    arquitectura: "Mercados subterr\xE1neos, puertos dimensionals y ciudades de carga donde se apilan las mercanc\xEDas de cien mundos.",
    cultura: "Cultura del trato y del viaje. La riqueza es relaci\xF3n, no posesi\xF3n, y un Nektari que no negocia es un Nektari que se marchita.",
    necesidades: ["metal", "energia", "mineral"],
    desarrollo: 4,
    relaciones: [
      { con: "silicia", tipo: "aliado" },
      { con: "aetheris", tipo: "neutral" },
      { con: "umbral", tipo: "neutral" }
    ]
  },
  {
    id: "ktharr",
    razaId: "reptilianos",
    nombre: "K'tharr",
    lema: "Los n\xF3madas de los p\xE1ramos t\xF3xicos",
    raza: "Adaptadores biol\xF3gicos",
    caracteristicas: "Raza de la adaptaci\xF3n. Cambian, mutan y sobreviven donde otros mueren. Su poder es la biomasa que extraen de cualquier mundo.",
    tecnologia: "Biotecnolog\xEDa de adaptaci\xF3n, cultivos vivos y tecnolog\xEDa de supervivencia. Su tecnolog\xEDa respira con el mundo que habitan.",
    recursos: ["biomasa", "agua", "energia"],
    energia: "biologica",
    produccionEnergetic: 40,
    arquitectura: "Campamentos m\xF3viles, colonias de membrana y estructuras que crecen en lugar de construirse, adaptadas al entorno.",
    cultura: "Cultura de la adaptaci\xF3n y de la memoria corporal. No construyen para siempre: se transforman para seguir siendo.",
    necesidades: ["biomasa", "agua", "energia"],
    desarrollo: 2,
    relaciones: [
      { con: "vrynn", tipo: "rival" },
      { con: "umbral", tipo: "neutral" },
      { con: "lumin", tipo: "neutral" }
    ]
  },
  {
    id: "lumin",
    razaId: "arcturianos",
    nombre: "Lumin",
    lema: "Los guardianes de los anillos cristalinos",
    raza: "Sacerdotes de la luz",
    caracteristicas: "Raza de armon\xEDa y cuidado. Creen que la energ\xEDa artificial debe servir a la vida, y que una red bien tendida es una promesa de paz.",
    tecnologia: "Redes de energ\xEDa artificial, santuarios de luz y cuidado de ecosistemas. Su tecnolog\xEDa es la del equilibrio y la red.",
    recursos: ["cristal", "energia", "agua"],
    energia: "artificial",
    produccionEnergetic: 55,
    arquitectura: "Santuarios de anillos, ciudades de luz ordenada y redes de energ\xEDa tendidas como constelaciones artificiales.",
    cultura: "Cultura de la armon\xEDa y del cuidado. La energ\xEDa no se posee: se comparte, y la red que m\xE1s cuida es la que m\xE1s dura.",
    necesidades: ["cristal", "agua", "energia"],
    desarrollo: 4,
    relaciones: [
      { con: "aetheris", tipo: "aliado" },
      { con: "ktharr", tipo: "neutral" },
      { con: "silicia", tipo: "neutral" }
    ]
  },
  {
    id: "silicia",
    razaId: "insectoides",
    nombre: "Silicia",
    lema: "Los constructores de las llanuras de silicio",
    raza: "Constructores colosales",
    caracteristicas: "Raza de la obra. Lo que others planean, Silicia lo eleva. Sus mundos son monumentos de silicio y su orgullo es lo que permanece.",
    tecnologia: "Tecnolog\xEDa de construcci\xF3n colosal, materiales compuestos y estaciones gigantes. Pueden levantar una ciudad en un ciclo.",
    recursos: ["mineral", "metal", "energia"],
    energia: "cosmica",
    produccionEnergetic: 65,
    arquitectura: "Ciudades de silicio colosales, estaciones gigantes y bases que se construyen como monta\xF1as construidas.",
    cultura: "Cultura del constructor y del legado. Lo que se levanta permanece, y un mundo de Silicia es una declaraci\xF3n de permanencia.",
    necesidades: ["mineral", "metal", "energia"],
    desarrollo: 5,
    relaciones: [
      { con: "nektari", tipo: "aliado" },
      { con: "vrynn", tipo: "neutral" },
      { con: "lumin", tipo: "neutral" }
    ]
  },
  {
    id: "umbral",
    razaId: "reptilianos",
    nombre: "Umbral",
    lema: "Los ecologistas de las sombras",
    raza: "Guardianes dimensionales",
    caracteristicas: "Raza de misterio y equilibrio. Viven en las grietas dimensionales, controlan la materia oscura y hablan poco de lo que saben.",
    tecnologia: "Tecnolog\xEDa de dimensiones, teletransporte y defensa de materia oscura. Su poder es el dominio del espacio y de las grietas.",
    recursos: ["materia", "raro", "energia"],
    energia: "dimensional",
    produccionEnergetic: 70,
    arquitectura: "Estructuras que viven en las grietas, ciudades de sombra y santuarios dimensionales que no se muestran a los extra\xF1os.",
    cultura: "Cultura del equilibrio y del misterio. Guardan lo que no entienden y solo se revelan cuando el universo lo necesita.",
    necesidades: ["materia", "energia", "raro"],
    desarrollo: 5,
    relaciones: [
      { con: "nektari", tipo: "neutral" },
      { con: "ktharr", tipo: "neutral" },
      { con: "lumin", tipo: "neutral" }
    ]
  }
];
function recursosDe(c) {
  if (c.recursos) return c.recursos.slice();
  const def = CIVILIZACIONES.find((x) => x.id === c.id);
  return def ? def.recursos.slice() : [];
}
function civilizacionDe(id) {
  return CIVILIZACIONES.find((c) => c.id === id);
}
var ENERGIAS = {
  cosmica: {
    id: "cosmica",
    nombre: "Energ\xEDa c\xF3smica",
    origen: "Radiaci\xF3n de las estrellas lejanas y el fondo c\xF3smico",
    aplicacion: "Megamestructuras, naves de larga distancia y el casco de las galaxias",
    capacidad: 3,
    estabilidad: 1
  },
  estelar: {
    id: "estelar",
    nombre: "Energ\xEDa estelar",
    origen: "Los soles locales de cada sistema",
    aplicacion: "Ciudades, industria y la producci\xF3n b\xE1sica de todo mundo",
    capacidad: 3,
    estabilidad: 1
  },
  biologica: {
    id: "biologica",
    nombre: "Energ\xEDa biol\xF3gica",
    origen: "Flora, fauna y biomasa de los ecosistemas",
    aplicacion: "Colonias, ecosistemas y el cuidado de la vida de un mundo",
    capacidad: 2,
    estabilidad: 2
  },
  cuantica: {
    id: "cuantica",
    nombre: "Energ\xEDa cu\xE1ntica",
    origen: "Part\xEDculas y campos de las altas mesetas",
    aplicacion: "Investigaci\xF3n, sensores de lo lejano y el c\xE1lculo de la red",
    capacidad: 2,
    estabilidad: 2
  },
  artificial: {
    id: "artificial",
    nombre: "Energ\xEDa artificial",
    origen: "Redes, inteligencias y maquinaria de la civilizaci\xF3n",
    aplicacion: "Automatizaci\xF3n, servidores, construcci\xF3n y todas las m\xE1quinas",
    capacidad: 3,
    estabilidad: 1
  },
  dimensional: {
    id: "dimensional",
    nombre: "Energ\xEDa dimensional",
    origen: "Las grietas dimensionales y la materia oscura",
    aplicacion: "Portales, teletransporte y el dominio del espacio mismo",
    capacidad: 4,
    estabilidad: 3
  }
};
function nodoDe(id, tipo, produccion, almacenamiento) {
  return { id, tipo, produccion, almacenamiento, almacenado: 0 };
}
function tickRed(red) {
  const conectados = red.nodos.filter((n) => !n.aislado);
  let producido = 0;
  let disponible = 0;
  for (const n of conectados) {
    const despues = Math.min(n.almacenado + n.produccion, n.almacenamiento);
    n.almacenado = despues;
    producido += n.produccion;
    disponible += despues;
  }
  const consumido = Math.min(red.consumo, disponible);
  const saldo = producido - consumido;
  return { producido, consumido, saldo };
}
var COLOR_BIOMA = {
  oceano: "#0ea5e9",
  llanura: "#84cc16",
  rio: "#38bdf8",
  bosque: "#16a34a",
  desierto: "#f59e0b",
  montana: "#78716c",
  volcan: "#dc2626",
  hielo: "#e0f2fe"
};
function hash32(x) {
  let h = x >>> 0 || 1;
  h ^= h << 13;
  h ^= h >>> 17;
  h ^= h << 5;
  return h >>> 0;
}
function valor(x, y, semilla) {
  const h = hash32(semilla * 1000003 + x * 73856093 + y * 19349663);
  const u = h / 4294967296;
  const fx = x - Math.floor(x);
  const fy = y - Math.floor(y);
  const a = u;
  const b = hash32(semilla * 1000003 + (x + 1) * 73856093 + y * 19349663) / 4294967296;
  const c = hash32(semilla * 1000003 + x * 73856093 + (y + 1) * 19349663) / 4294967296;
  const d = hash32(semilla * 1000003 + (x + 1) * 73856093 + (y + 1) * 19349663) / 4294967296;
  const ix = (1 - fx) * a + fx * b;
  const ix2 = (1 - fx) * c + fx * d;
  return (1 - fy) * ix + fy * ix2;
}
function fractal(x, y, semilla, octavas = 4) {
  let suma = 0;
  let peso = 1;
  let total = 0;
  for (let o = 0; o < octavas; o++) {
    suma += peso * valor(x, y, semilla + o * 17);
    total += peso;
    peso *= 0.5;
  }
  return suma / total;
}
function numDeSemilla(semilla, clave) {
  return hash32(semilla * 1e3 + clave);
}
var NOMBRES = [
  "Kelvar",
  "Orun",
  "Zhal",
  "Meridian",
  "Surion",
  "Thalen",
  "Arkon",
  "Novaris",
  "Kelthar",
  "Umbra",
  "Veyr",
  "Dunalon",
  "Sylvar",
  "Onyx",
  "Helion",
  "Kestrel"
];
function nombreDePlaneta(semilla, preferido) {
  return preferido && preferido.trim() ? preferido.trim() : NOMBRES[numDeSemilla(semilla, 7) % NOMBRES.length];
}
function generarPlaneta(opts) {
  const { semilla, tamano } = opts;
  const puntosGrid = tamano * 16;
  const biomaCount = {
    oceano: 0,
    llanura: 0,
    montana: 0,
    bosque: 0,
    desierto: 0,
    hielo: 0,
    volcan: 0,
    rio: 0
  };
  const predisp = opts.biasBioma ?? {};
  const base = [
    ["oceano", 0.45],
    ["llanura", 0.2],
    ["montana", 0.12],
    ["bosque", 0.08],
    ["desierto", 0.06],
    ["hielo", 0.04],
    ["volcan", 0.03],
    ["rio", 0.02]
  ];
  for (const [b, p] of base) {
    const p2 = predisp[b] ?? p;
    biomaCount[b] = Math.round(p2 * puntosGrid * puntosGrid);
  }
  const total = Object.values(biomaCount).reduce((s, n) => s + n, 0);
  const diff = puntosGrid * puntosGrid - total;
  if (diff !== 0) biomaCount.llanura += diff;
  const altura = new Array(puntosGrid);
  for (let y = 0; y < puntosGrid; y++) {
    altura[y] = new Array(puntosGrid);
    for (let x = 0; x < puntosGrid; x++) {
      altura[y][x] = fractal(x * 0.08, y * 0.08, semilla);
    }
  }
  const humedad = new Array(puntosGrid);
  for (let y = 0; y < puntosGrid; y++) {
    humedad[y] = new Array(puntosGrid);
    for (let x = 0; x < puntosGrid; x++) {
      humedad[y][x] = fractal(x * 0.08 + 50, y * 0.08 + 50, semilla + 91);
    }
  }
  const grid = new Array(puntosGrid);
  for (let y = 0; y < puntosGrid; y++) {
    grid[y] = new Array(puntosGrid);
    for (let x = 0; x < puntosGrid; x++) {
      const alt = altura[y][x];
      const hum = humedad[y][x];
      let bioma = "llanura";
      if (alt < 0.32) bioma = "oceano";
      else if (alt > 0.82) bioma = "montana";
      else if (alt > 0.7 && hum < 0.35) bioma = "desierto";
      else if (hum > 0.62) bioma = "bosque";
      else if (alt < 0.4 && hum > 0.3) bioma = "rio";
      else if (alt < 0.2 && hum < 0.2) bioma = "hielo";
      else if (numDeSemilla(semilla, x * 31 + y * 17 + 5) % 100 < 2) bioma = "volcan";
      grid[y][x] = bioma;
    }
  }
  const cuenta = { oceano: 0, llanura: 0, montana: 0, bosque: 0, desierto: 0, hielo: 0, volcan: 0, rio: 0 };
  for (const fila of grid) for (const b of fila) cuenta[b] += 1;
  const ajuste = [];
  for (const b of Object.keys(cuenta)) {
    const falta = biomaCount[b] - cuenta[b];
    if (falta > 0) ajuste.push([b, "llanura", falta]);
    else if (falta < 0) ajuste.push([b, "oceano", -falta]);
  }
  for (const [desde, hacia, n] of ajuste) {
    let hecho = 0;
    for (let y = 0; y < puntosGrid && hecho < n; y++) {
      for (let x = 0; x < puntosGrid && hecho < n; x++) {
        if (grid[y][x] === desde) {
          grid[y][x] = hacia;
          hecho += 1;
        }
      }
    }
  }
  const cuentaFinal = { oceano: 0, llanura: 0, montana: 0, bosque: 0, desierto: 0, hielo: 0, volcan: 0, rio: 0 };
  for (const fila of grid) for (const b of fila) cuentaFinal[b] += 1;
  const pct = Object.keys(cuentaFinal).map((b) => ({ bioma: b, pct: Math.round(cuentaFinal[b] / (puntosGrid * puntosGrid) * 1e3) / 10 })).sort((a, b) => b.pct - a.pct);
  const sectores = [];
  for (let sy = 0; sy < tamano; sy++) {
    for (let sx = 0; sx < tamano; sx++) {
      const alt = [];
      const biomasDelSector = { oceano: 0, llanura: 0, montana: 0, bosque: 0, desierto: 0, hielo: 0, volcan: 0, rio: 0 };
      for (let y = 0; y < 16; y++) {
        const fila = [];
        for (let x = 0; x < 16; x++) {
          const gx = sx * 16 + x;
          const gy = sy * 16 + y;
          fila.push(altura[gy][gx]);
          biomasDelSector[grid[gy][gx]] += 1;
        }
        alt.push(fila);
      }
      const bioma = Object.keys(biomasDelSector).sort((a, b) => biomasDelSector[b] - biomasDelSector[a])[0];
      sectores.push({
        id: `S-${sy}-${sx}`,
        altura: alt,
        bioma,
        recursos: recursosDelSector(semilla, sx, sy, bioma)
      });
    }
  }
  const puntos = [];
  const puntosRecursos = 4 + numDeSemilla(semilla, 3) % 4;
  for (let i = 0; i < puntosRecursos; i++) {
    const px = numDeSemilla(semilla, i * 13 + 1) % puntosGrid / puntosGrid;
    const py = numDeSemilla(semilla, i * 17 + 2) % puntosGrid / puntosGrid;
    puntos.push(puntoDe(semilla, i, px, py, "recurso"));
  }
  const ciudades = 2 + numDeSemilla(semilla, 5) % 3;
  for (let i = 0; i < ciudades; i++) {
    const px = 0.1 + numDeSemilla(semilla, i * 23 + 4) % 80 / 100;
    const py = 0.1 + numDeSemilla(semilla, i * 29 + 6) % 80 / 100;
    puntos.push(puntoDe(semilla, i + 10, px, py, "ciudad"));
  }
  const ruinas = 1 + numDeSemilla(semilla, 8) % 3;
  for (let i = 0; i < ruinas; i++) {
    const px = numDeSemilla(semilla, i * 37 + 9) % puntosGrid / puntosGrid;
    const py = numDeSemilla(semilla, i * 41 + 11) % puntosGrid / puntosGrid;
    puntos.push(puntoDe(semilla, i + 20, px, py, "ruina"));
  }
  const estructuras = 1 + numDeSemilla(semilla, 12) % 3;
  for (let i = 0; i < estructuras; i++) {
    const px = numDeSemilla(semilla, i * 43 + 13) % puntosGrid / puntosGrid;
    const py = numDeSemilla(semilla, i * 47 + 15) % puntosGrid / puntosGrid;
    puntos.push(puntoDe(semilla, i + 30, px, py, "estructura"));
  }
  puntos.push({
    id: "P-POI-0",
    tipo: "poi",
    bioma: "llanura",
    x: numDeSemilla(semilla, 16) % puntosGrid / puntosGrid,
    y: numDeSemilla(semilla, 17) % puntosGrid / puntosGrid,
    nombre: "Rinc\xF3n del observador",
    detalle: "Un lugar elevado donde se ve todo el mundo a la vez."
  });
  const ecosistemas = ecosistemasDe(semilla, pct);
  const poblacion = 12e3 + numDeSemilla(semilla, 19) % 9e4;
  return {
    id: `PL-${semilla}`,
    nombre: nombreDePlaneta(semilla, opts.nombre),
    semilla,
    tamano,
    biomas: pct,
    puntos,
    sectores,
    ecosistemas,
    poblacion
  };
}
function recursoDe(semilla, i) {
  const pool = ["mineral", "cristal", "biomasa", "metal", "raro", "agua"];
  return pool[numDeSemilla(semilla, i * 11 + 101) % pool.length];
}
function recursosDelSector(semilla, sx, sy, bioma) {
  const n = bioma === "oceano" ? 1 : 2 + numDeSemilla(semilla, sx * 7 + sy * 13) % 3;
  const lista = [];
  for (let i = 0; i < n; i++) {
    lista.push({ tipo: recursoDe(semilla, sx * 7 + sy * 13 + i), cantidad: 5 + numDeSemilla(semilla, i * 3 + sx * 5 + sy) % 20 });
  }
  return lista;
}
function puntoDe(semilla, i, x, y, tipo) {
  const nombresPorTipo = {
    ciudad: ["Ciudad de la llanura", "Metr\xF3poli del valle", "Puerto de las dunas", "Ciudad del anillo"],
    ruina: ["Ruinas antiguas", "Mont\xF3n de piedras", "Veleta de los ancianos", "Templo derruido"],
    estructura: ["Torre del horizonte", "Estaci\xF3n gigante", "Megaestructura", "C\xFApula de silicio"],
    recurso: ["Mina de minerales", "Floresta de cristal", "Colmenar de biomasa", "Reserva de agua"],
    poi: ["Rinc\xF3n del observador", "El borde del mundo", "El paso secreto"],
    base: ["Base de exploraci\xF3n", "Base de carga", "Colonia inicial"],
    estacion: ["Estaci\xF3n de energ\xEDa", "Red nodal", "Puerto orbital"]
  };
  const pool = nombresPorTipo[tipo];
  return {
    id: `P-${tipo}-${i}`,
    tipo,
    bioma: "llanura",
    x,
    y,
    nombre: pool[numDeSemilla(semilla, i * 7 + tipo.length) % pool.length],
    detalle: detallePorTipo(tipo)
  };
}
function detallePorTipo(tipo) {
  switch (tipo) {
    case "ciudad":
      return "Un centro de poblaci\xF3n y de comercio del mundo.";
    case "ruina":
      return "Lo que qued\xF3 de una civilizaci\xF3n anterior.";
    case "estructura":
      return "Una obra colosal, a\xFAn en pie.";
    case "recurso":
      return "Un yacimiento o un ecosistema productivo.";
    case "poi":
      return "Un lugar notable, sin m\xE1s funci\xF3n que el descubrirlo.";
    case "base":
      return "Una base para explorar, habitar y construir.";
    case "estacion":
      return "Una estaci\xF3n para la red de energ\xEDa y el transporte.";
  }
}
function ecosistemasDe(semilla, biomas) {
  const lista = [];
  for (const b of biomas) {
    if (b.pct < 2) continue;
    if (b.bioma === "oceano") lista.push({ nombre: `Oc\xE9ano profundo (${b.pct}%)`, descripcion: "Mares bajo el cielo, con vida en las profundidades." });
    else if (b.bioma === "bosque") lista.push({ nombre: `Bosque (${b.pct}%)`, descripcion: "Mata de biomasa y vida densa, el pulm\xF3n del mundo." });
    else if (b.bioma === "desierto") lista.push({ nombre: `Desierto (${b.pct}%)`, descripcion: "Extensi\xF3n de arena, con agua escondida bajo la tierra." });
    else if (b.bioma === "hielo") lista.push({ nombre: `Hielo (${b.pct}%)`, descripcion: "Capas congeladas que guardan su propia vida." });
    else if (b.bioma === "montana") lista.push({ nombre: `Cordillera (${b.pct}%)`, descripcion: "Altiplanos, minerales y rutas dif\xEDciles." });
    else if (b.bioma === "volcan") lista.push({ nombre: `Cuenca volc\xE1nica (${b.pct}%)`, descripcion: "Tierra caliente, con metales y energ\xEDa." });
    else if (b.bioma === "rio") lista.push({ nombre: `Valle de r\xEDo (${b.pct}%)`, descripcion: "Agua corriente, tierra f\xE9rtil y vida en torno." });
    else lista.push({ nombre: `Llanura (${b.pct}%)`, descripcion: "Tierra abierta, ideal para ciudades y cultivo." });
  }
  return lista;
}
var ESCENARIOS = [
  { id: "oceanico", nombre: "Universo oce\xE1nico", descripcion: "Mares por todas partes: islas, arrecifes y vida acu\xE1tica.", biasBioma: { oceano: 0.75, llanura: 0.12, rio: 0.05, bosque: 0.04, desierto: 0.02, montana: 0.02 } },
  { id: "volcanico", nombre: "Universo volc\xE1nico", descripcion: "Tierra caliente, cuencas volc\xE1nicas y metales a flor de piel.", biasBioma: { volcan: 0.3, montana: 0.2, desierto: 0.15, llanura: 0.2, oceano: 0.1, bosque: 0.05 } },
  { id: "helado", nombre: "Universo helado", descripcion: "Mundos de hielo eterno con vida debajo de la capa.", biasBioma: { hielo: 0.5, oceano: 0.2, montana: 0.15, llanura: 0.1, rio: 0.05 } },
  { id: "artificial", nombre: "Universo artificial", descripcion: "Mundos construidos, sin ecosistema natural: todo es obra.", biasBioma: { llanura: 0.6, montana: 0.15, desierto: 0.15, oceano: 0.05, volcan: 0.05 } },
  { id: "biologico", nombre: "Universo biol\xF3gico", descripcion: "Mundos de bosque y biomasa, densos en vida.", biasBioma: { bosque: 0.5, oceano: 0.15, llanura: 0.15, rio: 0.1, montana: 0.05, desierto: 0.05 } },
  { id: "abandonado", nombre: "Universo abandonado", descripcion: "Mundos de ruinas: huellas de civilizaciones anteriores.", biasBioma: { desierto: 0.35, llanura: 0.25, montana: 0.15, oceano: 0.15, bosque: 0.1 } },
  { id: "avanzado", nombre: "Universo de civilizaciones avanzadas", descripcion: "Mundos ya poblados y ocupados por civilizaciones de alto nivel.", biasBioma: { llanura: 0.3, bosque: 0.2, oceano: 0.15, montana: 0.15, rio: 0.1, desierto: 0.1 } },
  { id: "personalizable", nombre: "Universo completamente personalizable", descripcion: "Cualquier combinaci\xF3n: t\xFA eliges los biomas y la semilla.", biasBioma: {} }
];
function biasBiomaDe(escenario) {
  return ESCENARIOS.find((e) => e.id === escenario)?.biasBioma ?? {};
}
var RAZA_IDS = ["reptilianos", "felinos", "rubios", "grises", "insectoides", "arcturianos"];
var RAZA_RAZAS = {};
var RAZA_COLORES = {
  reptilianos: "#22c55e",
  felinos: "#fbbf24",
  rubios: "#93c5fd",
  grises: "#9ca3af",
  insectoides: "#84cc16",
  arcturianos: "#60a5fa"
};
function razaDe(id) {
  const r = RAZA.find((x) => x.id === id);
  if (!r) throw new Error(`Raza no encontrada: ${id}`);
  return r;
}
var RAZA = [
  {
    id: "reptilianos",
    foto: "/aliens/fotos/reptilianos.jpg",
    nombre: "Reptilianos (Draconianos)",
    glifo: "\u{1F409}",
    color: "#22c55e",
    mundo: "Sistema Alfa Draconis, en la constelaci\xF3n del Drag\xF3n; seg\xFAn otra teor\xEDa, evolucionaron en la Tierra (del Troodon o Stenonychosaurus) y viven en t\xFAneles subterr\xE1neos",
    creencias: "Raza humanoide reptil que, seg\xFAn la creencia m\xE1s extendida, se infiltra en las altas esferas del poder y controla los asuntos mundiales desde la sombra. Popularizada por David Icke.",
    apariencia: [
      "Humanoides de 2 a 3 metros de altura y 120 a 250 kg de peso, de complexi\xF3n corpulenta",
      "Piel cubierta de escamas rugosas, de color verde oscuro; algunos (los Dracos) tienen cola",
      "Ojos grandes y amarillos, con pupilas de gato",
      "Tres dedos alargados y un pulgar en las manos, con largas garras; sin cabello",
      "Andr\xF3ginos, gran fuerza f\xEDsica"
    ],
    personalidad: [
      "Fr\xEDos y ap\xE1ticos: se dice que solo desarrollaron el cerebro reptiliano, sin emociones",
      "Poderosos ps\xEDquicos: control mental, persuasi\xF3n y telepat\xEDa",
      "Cambio de forma molecular: pueden adoptar apariencia humana con facilidad",
      "Jerarqu\xEDa de clases: los Draconianos son la realeza; los h\xEDbridos con Grises son Crossbreed",
      "Seg\xFAn la creencia, su objetivo es subyugar a la humanidad"
    ],
    tecnologia: [
      "Hologramas que emulan la apariencia humana para infiltrarse",
      "Invisibilidad y manipulaci\xF3n de la materia a nivel molecular",
      "Gen\xE9tica avanzada: manipulaci\xF3n de ADN, h\xEDbridos",
      "Naves y bases subterr\xE1neas seg\xFAn relatos de avistamiento"
    ],
    contacto: [
      "La creencia m\xE1s com\xFAn no propone un contacto voluntario: se habla de infiltraci\xF3n",
      "Personas que relatan conexi\xF3n ps\xEDquica afirman que su atenci\xF3n se siente como una 'influencia' fr\xEDa",
      "En relatos de canalizaci\xF3n, se advierte pedir protection y discernimiento antes de intentar contactar"
    ],
    avistamiento: [
      { fecha: "Edad Antigua", lugar: "M\xE9xico / Mesoam\xE9rica", relato: "Quetzalc\xF3atl, la serpiente emplumada, y Kukulc\xE1n: figuras reptilianas en la mitolog\xEDa azteca y maya" },
      { fecha: "Antigua Grecia", lugar: "Atenas", relato: "Cecrops, descrito como mitad hombre y mitad serpiente" },
      { fecha: "Antigua India / Jap\xF3n", lugar: "Subcontinente indio / Jap\xF3n", relato: "Los Naga (seres reptiloides bajo tierra) y el Kappa (humanoide con rasgos reptilianos)" },
      { fecha: "Siglo XX-XXI", lugar: "Mundial", relato: "Videos de supuestos avistamientos de figuras reptilianas; la creencia de que figuras pol\xEDticas y medi\xE1ticas ser\xEDan reptilianas" }
    ],
    preguntasFrecuentes: [
      { pregunta: "\xBFQu\xE9 quieren los reptilianos?", respuesta: "Seg\xFAn la creencia m\xE1s extendida, controlar y dominar a la humanidad desde las sombras, infiltr\xE1ndose en el poder" },
      { pregunta: "\xBFSon malvados?", respuesta: "Los relatos los describen como fr\xEDos, ap\xE1ticos y con intenciones de subyugar; otros relatos los ven como guardianes de una jerarqu\xEDa antigua" },
      { pregunta: "\xBFC\xF3mo reconocer a un reptiliano?", respuesta: "Los relatos hablan de ojos amarillos con pupilas de gato, cambio de forma, conducta fr\xEDa y calculista" }
    ],
    respuestas: [
      { palabras: ["quien", "qui\xE9n", "control", "poder"], respuesta: "Seg\xFAn los relatos, los reptilianos buscan el control desde las sombras, infiltrados en las altas esferas del poder." },
      { palabras: ["forma", "cambio", "apariencia"], respuesta: "Su rasgo m\xE1s relatado es el cambio de forma molecular: pueden pasar de forma reptiliana a humana con facilidad." },
      { palabras: ["malo", "malvado", "amenaza"], respuesta: "La creencia m\xE1s extendida los describe como fr\xEDos y con intenciones de dominar; hay relatos de ambos bandos, pero la fama es de amenaza." },
      { palabras: ["dna", "gen\xE9tica", "hibrid"], respuesta: "Se les atribuye gran dominio gen\xE9tico: manipulaci\xF3n de ADN, h\xEDbridos con Grises (Crossbreed) y cambio de forma a nivel molecular." },
      { palabras: ["contactar", "contacto", "hablar"], respuesta: "No se relata un contacto voluntario con ellos: la creencia es de infiltraci\xF3n. Si alguien intenta comunicarse, los relatos aconsejan extremo discernimiento." },
      { palabras: ["drac", "draconiano", "realeza"], respuesta: "Los Draconianos son la realeza dentro de su jerarqu\xEDa de clases, seg\xFAn los relatos de avistamiento." },
      { palabras: ["fuerza", "cuerpo", "altura"], respuesta: "Humanoides de 2 a 3 metros, 120 a 250 kg, cuerpos cubiertos de escamas verde oscuro, ojos amarillos y garras." }
    ]
  },
  {
    id: "felinos",
    foto: "/aliens/fotos/felinos.jpg",
    nombre: "Felinos (Urmah / Liranos)",
    glifo: "\u{1F408}",
    color: "#fbbf24",
    mundo: "Sistema de Lira (Avyon) y S\xEDrius seg\xFAn los relatos; el contactado Ray Kosulandich dijo que 'vienen del 5\xBA plano', de entre 9 y 12 pies de altura",
    creencias: "Humanoides felinos, entre las razas 'positivas' m\xE1s recurrentes en relatos de contactados, canalizaciones y ufolog\xEDa. Tambi\xE9n hay relatos de encuentros f\xEDsicos m\xE1s predatorios.",
    apariencia: [
      "Altos y musculosos, de m\xE1s de 2 metros (9-12 pies seg\xFAn algunos relatos)",
      "Cuerpos cubiertos de pelaje: blanco, negro, dorado, azul o plateado",
      "Orejas puntiagudas, bigotes, pupilas rasgadas, garras retr\xE1ctiles y cola",
      "Rostros desde casi humanos con rasgos felinos hasta totalmente felinos, parecidos a leones, tigres, panteras o gatos dom\xE9sticos",
      "Ojos en verdes, dorados y azules; gran sentido del olfato"
    ],
    personalidad: [
      "Descritos como espiritualmente avanzados, telep\xE1ticos y sanadores por energ\xEDa",
      "Guardianes del libre albedr\xEDo y pacificadores en la galaxia, seg\xFAn la literatura de contacto",
      "Tranquilos y nobles; los felinos mayores son los 'Lion People', los m\xE1s poderosos e influyentes",
      "En encuentros f\xEDsicos fuera del contexto New Age, algunos relatos los describen comopredadores territoriales"
    ],
    tecnologia: [
      "Sanaci\xF3n por manipulaci\xF3n de energ\xEDa",
      "Incarnaci\xF3n humana: pueden 'incarnar' como humanos (Starseeds)",
      "Naves y campos de energ\xEDa seg\xFAn relatos de contactados",
      "Memoria gen\xE9tica y conexi\xF3n interdimensional"
    ],
    contacto: [
      "Contacto relatado por meditaci\xF3n y comunicaci\xF3n telep\xE1tica",
      "El contactado Ray Kosulandich relat\xF3: 'Estos seres communicaten telep\xE1ticamente, son realmente amables'",
      "Se relata que se conectan por entidades ligadas a gatos: muchos tienen gatos en la Tierra, y ellos tambi\xE9n"
    ],
    avistamiento: [
      { fecha: "1979", lugar: "Fulham, Inglaterra", relato: "La mujer-gato detr\xE1s del cristal (Fortean Times #442): un humanoide de pelaje negro en un muro de jard\xEDn se acerc\xF3 a las ventanas y flot\xF3 de regreso a la noche" },
      { fecha: "1980", lugar: "Wicomico County, Maryland (EE.UU.)", relato: "El Catman de Wicomico: un humanoide con ojos brillantes que combinaba rasgos felinos y humanos, visto cerca del vertedero, con movimiento 'deslizante' e inteligente" },
      { fecha: "2011", lugar: "Yakutsk, Siberia", relato: "El incidente de Yakutsk: controladores a\xE9reos vieron un OVNI a m\xE1s de 6.000 mph y escucharon una voz femenina que hablaba un lenguaje 'parecido a maullidos' en la radio" }
    ],
    preguntasFrecuentes: [
      { pregunta: "\xBFSon amigos o amenaza?", respuesta: "En la literatura de contactados son benevolentes y protectores; en algunos relatos f\xEDsicos su presencia resulta ambigua o territorial" },
      { pregunta: "\xBFDe d\xF3nde vienen?", respuesta: "Lira, S\xEDrius y Pl\xE9yades seg\xFAn distintos relatos; el contactado Kosulandich dijo que vienen del 5\xBA plano" },
      { pregunta: "\xBFPor qu\xE9 a los gatos?", respuesta: "Los relatos dicen que los felinos tienen gatos en la Tierra y que hay una conexi\xF3n ancestral entre ambas especies" }
    ],
    respuestas: [
      { palabras: ["quien", "qu\xE9", "quieren", "amenaza"], respuesta: "En la literatura de contactados, los felinos son benevolentes, guardianes del libre albedr\xEDo; en encuentros f\xEDsicos hay relatos m\xE1s ambiguos o territoriales." },
      { palabras: ["origen", "dede", "mundo", "de d\xF3nde"], respuesta: "Seg\xFAn los relatos, provienen de Lira y S\xEDrius; el contactado Kosulandich dijo que vienen del 5\xBA plano, de entre 9 y 12 pies de altura." },
      { palabras: ["gato", "gatos", "felino"], respuesta: "Muchos relatos dicen que los felinos tienen gatos en la Tierra: hay una conexi\xF3n ancestral. Ray Kosulandich afirm\xF3: 'Muchas personas tienen gatos en la Tierra, y yo tambi\xE9n.'" },
      { palabras: ["sanar", "sanaci\xF3n", "energ\xEDa"], respuesta: "Se les atribuye sanaci\xF3n por manipulaci\xF3n de energ\xEDa y gran capacidad telep\xE1tica." },
      { palabras: ["avistan", "avistado", "caso", "ocurrido"], respuesta: "Casos documentados: la mujer-gato en Fulham 1979, el Catman de Wicomico 1980 y el incidente de Yakutsk 2011, con su 'lenguaje de maullidos' en radio." },
      { palabras: ["telepat\xEDa", "pensamiento", "mente"], respuesta: "Su communication m\xE1s relatada es telep\xE1tica, en lenguaje perfecto y con calma." }
    ]
  },
  {
    id: "rubios",
    foto: "/aliens/fotos/rubios.jpg",
    nombre: "N\xF3rdicos / Pleyadianos (rubios)",
    glifo: "\u{1F31F}",
    color: "#93c5fd",
    mundo: "El c\xFAmulo de las Pl\xE9yades (M45); George Adamski habl\xF3 de un ser de Venus; tambi\xE9n se los llama venusinos",
    creencias: "Humanoides altos, rubios y de apariencia europea, los 'positivos' m\xE1s recurrentes junto con los felinos. Relatos de contactados desde los a\xF1os 50, con mensajes de paz, ecolog\xEDa y evoluci\xF3n espiritual.",
    apariencia: [
      "Altos, de 1,8 a 2,1 metros (6-7 pies)",
      "Cabello largo y rubio, ojos azules, piel clara",
      "Apariencia perfectamente humana, similar a los n\xF3rdicos-escandinavos",
      "Se los describe como paternales, vigilantes, sonrientes, cari\xF1osos y juveniles"
    ],
    personalidad: [
      "Benevolentes, 'm\xE1gicos', protectores de los contactados",
      "Preocupados por el medio ambiente, la paz mundial y la evoluci\xF3n espiritual de la humanidad",
      "Telepat\xEDa y poderes atribuidos; mensajes de amor y evoluci\xF3n",
      "Asociados al crecimiento espiritual entre los creyentes"
    ],
    tecnologia: [
      "Beamships (naves de luz) seg\xFAn los relatos de Billy Meier",
      "Telepat\xEDa y communication sin palabras",
      "Viaje interestelar desde las Pl\xE9yades"
    ],
    contacto: [
      "Relatos de encuentros f\xEDsicos con contactados: Adamski (1952), Menger, Walton, Meier",
      "En la creencia espiritual: meditaci\xF3n, intenci\xF3n clara y sintonizaci\xF3n (no invocaci\xF3n)",
      "Se relata un supuesto acuerdo de paz con Eisenhower en 1955 por la preocupaci\xF3n ante las detonaciones at\xF3micas"
    ],
    avistamiento: [
      { fecha: "1952", lugar: "Desierto de California, EE.UU.", relato: "George Adamski, considerado el primer contactado moderno, afirma haber hablado cara a cara con un ser rubio de Venus; luego relat\xF3 encuentros en sus libros" },
      { fecha: "1954-1955", lugar: "Europa / EE.UU.", relato: "Relatos de contactados que afirman encuentros con n\xF3rdicos; se menciona un acuerdo de paz con Eisenhower en 1955" },
      { fecha: "1970s", lugar: "Suiza", relato: "Billy Meier: cientos de fotos y filmaciones de 'beamships' y n\xF3rdicos, acusado de fraude y negado por los investigadores, aunque sigue siendo la referencia m\xE1s conocida" },
      { fecha: "1993", lugar: "Arizona, EE.UU.", relato: "Travis Walton: contacte con n\xF3rdicos relatado en 'La experiencia Walton'" }
    ],
    preguntasFrecuentes: [
      { pregunta: "\xBFSon de las Pl\xE9yades?", respuesta: "As\xED se los llama: pleyadianos, por venir supuestamente del c\xFAmulo de las Pl\xE9yades; Adamski habl\xF3 de Venus" },
      { pregunta: "\xBFSon de fiar?", respuesta: "Los relatos los describen como pacifistas y protectores, preocupados por la Tierra y la paz mundial" },
      { pregunta: "\xBFPor qu\xE9 se los llama n\xF3rdicos?", respuesta: "Por su aspecto alto, rubio y de ojos azules, parecido a los escandinavos" }
    ],
    respuestas: [
      { palabras: ["quien", "qui\xE9n", "quieren", "paz"], respuesta: "Los n\xF3rdicos son relatados como benevolentes y pacifistas, con mensajes de paz, ecolog\xEDa y evoluci\xF3n espiritual para la humanidad." },
      { palabras: ["de d\xF3nde", "origen", "mundo", "pleyad"], respuesta: "Se los llama pleyadianos por su supuesto origen en el c\xFAmulo de las Pl\xE9yades; Adamski habl\xF3 de un ser de Venus." },
      { palabras: ["amable", "bueno", "confianza", "de fiar"], respuesta: "Los relatos los describen como protectores, paternales y juveniles, preocupados por la Tierra y la paz." },
      { palabras: ["adamski", "meier", "contacto", "contactado"], respuesta: "Los contactados m\xE1s conocidos son George Adamski (1952), Howard Menger, Billy Meier y Travis Walton." },
      { palabras: ["telepat\xEDa", "pensamiento", "mente"], respuesta: "Los relatos les atribuyen telepat\xEDa y communication sin palabras, a trav\xE9s de intuici\xF3n y sintonizaci\xF3n." },
      { palabras: ["foto", "fotos", "imagen"], respuesta: "Billy Meier tom\xF3 cientos de fotos y filmaciones de 'beamships'; fue acusado de fraude y negado por la investigaci\xF3n ufol\xF3gica, pero sigue siendo la referencia m\xE1s conocida." }
    ]
  },
  {
    id: "grises",
    foto: "/aliens/fotos/grises.jpg",
    nombre: "Grises (Zeta Reticuli)",
    glifo: "\u{1F441}\uFE0F",
    color: "#9ca3af",
    mundo: "Sistema binario Zeta Reticuli, en la constelaci\xF3n de Reticulum; los 'grises altos' se asocian a Ori\xF3n, seg\xFAn los relatos",
    creencias: "La raza m\xE1s descrita en relatos de abducci\xF3n. Presentes en la mayor\xEDa de los relatos de abductos, con experimentos m\xE9dicos y programas h\xEDbridos humano-alien\xEDgena.",
    apariencia: [
      "Bajos, de 90 a 137 cm de altura",
      "Cabeza grande y desproporcionada, sin cabello",
      "Ojos negros grandes y almendrados, sin blanco del ojo",
      "Piel gris o beige, extremidades delgadas, orificios peque\xF1os (nariz, boca, orejas)",
      "Olor a amon\xEDaco frecuentemente reportado; dieta l\xEDquida y excreci\xF3n por la piel"
    ],
    personalidad: [
      "Neutrales: ni benevolentes ni malignos; fr\xEDos y sin profundidad emocional",
      "Telep\xE1ticos: hablan en lenguaje humano perfecto por telepat\xEDa",
      "De mente colmena: funcionan con una estructura social r\xEDgida, parecida a la de las hormigas",
      "Objetivo relatado: estudios gen\xE9ticos y programes de h\xEDbridos"
    ],
    tecnologia: [
      "Propulsi\xF3n antigravedad: reactor con elemento 115 y antimateria (seg\xFAn Bob Lazar)",
      "Campos de inmovilizaci\xF3n y naves biomec\xE1nicas ('naves vivas', seg\xFAn algunos abductos)",
      "Velocidad interestelar superior a la luz: la nave nodriza de Zeta a Sol, 9 meses a 40 a\xF1os luz (unos 54x la velocidad de la luz)",
      "Telepat\xEDa, h\xEDbridos y acuerdos con gobiernos (seg\xFAn relatos)"
    ],
    contacto: [
      "El contacto m\xE1s relatado es la abducci\xF3n, no el voluntario",
      "Relatos de acuerdos: tecnolog\xEDa a cambio de abducciones limitadas (seg\xFAn la creencia)",
      "Para quien busca communication voluntaria, los relatos hablan de mente receptiva y serenidad"
    ],
    avistamiento: [
      { fecha: "1947", lugar: "Roswell, Nuevo M\xE9xico (EE.UU.)", relato: "Caso Roswell: restos de nave y el 'EBE1', un gris alto telep\xE1tico de Zeta Reticuli que fue entrevistado por el ej\xE9rcito y muri\xF3 en 1952" },
      { fecha: "1961", lugar: "Nuevo Hampshire (EE.UU.)", relato: "Caso Hill: Betty y Barney Hill, bajo hipnosis, relataron su abducci\xF3n; Betty dibuj\xF3 el mapa estelar de Zeta Reticuli" },
      { fecha: "1980s-90s", lugar: "\xC1rea 51 / S-4, Nevada (EE.UU.)", relato: "Bob Lazar: nueve naves extraterrestres en S-4, reactor antigravedad con elemento 115, y un enfrentamiento mortal en 1979" },
      { fecha: "1990s", lugar: "EE.UU. / mundial", relato: "Phillip Corso, testigo de Roswell, describi\xF3 a los grises bajos (EBE) como entidades biol\xF3gicas que obedecen \xF3rdenes de otras razas" }
    ],
    preguntasFrecuentes: [
      { pregunta: "\xBFDe d\xF3nde vienen los grises?", respuesta: "Del sistema Zeta Reticuli; Betty Hill dibuj\xF3 ese mapa bajo hipnosis, y Lazar lo confirm\xF3 desde S-4" },
      { pregunta: "\xBFSon malvados?", respuesta: "Los relatos los describen como neutrales y fr\xEDos: ni benevolentes ni malignos, con fines gen\xE9ticos" },
      { pregunta: "\xBFPor qu\xE9 abducen?", respuesta: "Seg\xFAn los relatos, para estudios m\xE9dicos y programas de h\xEDbridos humano-alien\xEDgena" }
    ],
    respuestas: [
      { palabras: ["dede", "origen", "mundo", "zeta"], respuesta: "Los grises provienen del sistema binario Zeta Reticuli; el mapa dibujado por Betty Hill en 1961 lo confirm\xF3 como su lugar de origen." },
      { palabras: ["abduci", "abducci\xF3n", "levan", "raptan"], respuesta: "Seg\xFAn los relatos, los grises realizan abducciones para estudios m\xE9dicos y programas de h\xEDbridos humano-alien\xEDgena, y suelen borrar la memoria." },
      { palabras: ["malo", "malvado", "amenaza", "bueno"], respuesta: "Los relatos los describen como neutrales: ni benevolentes ni malignos, fr\xEDos y sin profundidad emocional." },
      { palabras: ["tecnolog", "nave", "vuela", "velocidad"], respuesta: "Se les atribuye propulsi\xF3n antigravedad con elemento 115 (seg\xFAn Bob Lazar) y naves nodrizas que alcanzan decenas de veces la velocidad de la luz." },
      { palabras: ["telepat\xEDa", "pensamiento", "mente"], respuesta: "Los grises se comunican por telepat\xEDa, en lenguaje humano perfecto, y su mirada relatada induce estados alterados." },
      { palabras: ["gobierno", "acuerdo", "pacto", "eisenhower"], respuesta: "Los relatos hablan de acuerdos con gobiernos: tecnolog\xEDa a cambio de abducciones limitadas; Eisenhower firm\xF3 un pacto en 1954-1955 con grises altos de Ori\xF3n." }
    ]
  },
  {
    id: "insectoides",
    foto: "/aliens/fotos/insectoides.jpg",
    nombre: "Insectoides (Mantis)",
    glifo: "\u{1F997}",
    color: "#84cc16",
    mundo: "Galaxy Sombrero (M104), a 28 millones de a\xF1os luz, seg\xFAn algunos relatos; otros lo sit\xFAan en Antares o en el planeta ACO-117; se los considera de cuarta dimensi\xF3n",
    creencias: "Raza insectoide a menudo relatada como supervisora de las abducciones, con apariencia de mantis religiosa. Se les atribuye miles de millones de a\xF1os de evoluci\xF3n.",
    apariencia: [
      "Altos: 2 a 4 metros; los Mantis blancos, \xE9lite, miden 8 a 10 metros",
      "Cabeza triangular con ojos grandes, alargados, de marr\xF3n a negro con brillo",
      "Exosqueleto segmentado, verde, marr\xF3n o negro, con un brillo aceitoso",
      "3 a 5 dedos en las manos; silbido met\xE1lico como voz",
      "Visten t\xFAnicas largas de distintos colores, quiz\xE1 por rango"
    ],
    personalidad: [
      "Supervisores y organizadores de las abducciones, a menudo detr\xE1s de los grises",
      "Mentalidad de colmena, con jerarqu\xEDas; deseo de evolucionar espiritualmente",
      "Telep\xE1ticos y relatados como calmantes: su palabra telep\xE1tica quita el miedo en las abducciones",
      "Maestros de vibraciones, sanadores e 'artistas de la luz universal'"
    ],
    tecnologia: [
      "Campos de energ\xEDa esf\xE9ricos ('burbujas') para viajar entre dimensiones",
      "Proyecci\xF3n holographica de futuros, sanacion instant\xE1nea y procedimientos sin sangre",
      "Manipulaci\xF3n de luz y campos electromagn\xE9ticos; telequinesis",
      "Naves silenciosas y capacidad interdimensional"
    ],
    contacto: [
      "Aparecen en relatos de abducci\xF3n como supervisores que hablan telep\xE1ticamente",
      "Se relata que pueden presentarse como seres de luz o energ\xEDa",
      "Canalizadores relatan que se comunican por intuici\xF3n y estados de calma"
    ],
    avistamiento: [
      { fecha: "Antiguo", lugar: "Sumeria", relato: "En la civilizaci\xF3n sumeria eran conocidos como los Nim; se los identifica como mantidianos por su aspecto f\xEDsico" },
      { fecha: "Actualidad", lugar: "Mundial", relato: "Relatos de abducci\xF3n donde un ser en forma de mantis gu\xEDa a los grises y habla telep\xE1ticamente a los abducidos" },
      { fecha: "Actualidad", lugar: "Mundial", relato: "Contadores relatan encuentros con Mantis que muestran hologramas de futuros, especialmente escenarios de destrucci\xF3n ambiental" }
    ],
    preguntasFrecuentes: [
      { pregunta: "\xBFSon los jefes de los grises?", respuesta: "En muchos relatos de abducci\xF3n, la mantis es la que dirige y habla telep\xE1ticamente, y los grises act\xFAan como operators" },
      { pregunta: "\xBFSon benignos?", respuesta: "Se les atribuye un rol de gu\xEDa y sanaci\xF3n, aunque aparecen en relatos de abducci\xF3n; su presencia suele relatar calma" },
      { pregunta: "\xBFDe d\xF3nde vienen?", respuesta: "Se los sit\xFAa en la galaxia Sombrero (M104), en Antares o en ACO-117; algunos relatos dicen que son de cuarta dimensi\xF3n" }
    ],
    respuestas: [
      { palabras: ["quien", "qui\xE9n", "jefe", "manita"], respuesta: "En los relatos de abducci\xF3n, la mantis es la supervisora: organiza y habla telep\xE1ticamente, y los grises act\xFAan como operators." },
      { palabras: ["dede", "origen", "mundo", "galaxia"], respuesta: "Se los sit\xFAa en la galaxia Sombrero (M104), en Antares o en ACO-117; se los considera de cuarta dimensi\xF3n." },
      { palabras: ["bueno", "malo", "intenci\xF3n", "amable"], respuesta: "Se les atribuye un rol de gu\xEDa y sanaci\xF3n; su presencia en relatos suele calmar el miedo, aunque aparecen en abducciones." },
      { palabras: ["abduci", "abducci\xF3n", "gris"], respuesta: "En la creencia popular, los insectoides supervisan las abducciones y se comunican telep\xE1ticamente con los abducidos." },
      { palabras: ["sanar", "sanaci\xF3n", "futura", "hologram"], respuesta: "Se les atribuye sanaci\xF3n instant\xE1nea y hologramas de posibles futuros, especialmente escenarios de destrucci\xF3n ambiental." }
    ]
  },
  {
    id: "arcturianos",
    foto: "/aliens/fotos/arcturianos.jpg",
    nombre: "Arcturianos",
    glifo: "\u{1F535}",
    color: "#60a5fa",
    mundo: "Sistema estelar de Arcturus",
    creencias: "Raza relatada principalmente en canalizaciones y relatos espirituales: se les atribuye una evoluci\xF3n espiritual muy avanzada. Los avistamientos f\xEDsicos son raros.",
    apariencia: [
      "Bajos de estatura, piel azul, ojos grandes",
      "De apariencia humanoide con rasgos delicados",
      "Se los describe como seres de gran sabidur\xEDa espiritual"
    ],
    personalidad: [
      "Descritos como extremadamente avanzados espiritualmente",
      "Maestros y gu\xEDas en relatos de canalizaci\xF3n",
      "Motivados por el avance espiritual de otros seres"
    ],
    tecnologia: [
      "Tecnolog\xEDa desconocida o poco relatada en avistamientos f\xEDsicos",
      "Capacidad de projection y guide espiritual a trav\xE9s de frecuencias"
    ],
    contacto: [
      "La mayor\xEDa de relatos son de canalizaci\xF3n y meditaci\xF3n",
      "Se conectan por estados de calma y trabajo con frecuencias",
      "Avistamientos f\xEDsicos raros, seg\xFAn la literatura"
    ],
    avistamiento: [
      { fecha: "Finales del siglo XX", lugar: "Canalizaciones New Age", relato: "Primeros relatos conocidos en canales espirituales; se les describe como gu\xEDas de la evoluci\xF3n espiritual" },
      { fecha: "Actualidad", lugar: "Mundial", relato: "Raros relatos; se les vincula a experiencias de meditaci\xF3n y guide espiritual" }
    ],
    preguntasFrecuentes: [
      { pregunta: "\xBFD\xF3nde est\xE1n?", respuesta: "En el sistema de Arcturus; los relatos los presentan como gu\xEDas espirituales, no como visitantes f\xEDsicos frecuentes" },
      { pregunta: "\xBFQu\xE9 traen?", respuesta: "En los relatos, ense\xF1anzas de evoluci\xF3n espiritual y guide" },
      { pregunta: "\xBFSon diferentes a los grises?", respuesta: "S\xED: su fama es de gu\xEDas espirituales, sin relatos de abducci\xF3n" }
    ],
    respuestas: [
      { palabras: ["quien", "qu\xE9", "quieren"], respuesta: "Los arcturianos son relatados como gu\xEDas espirituales muy avanzados, motivados por el avance espiritual de otros seres." },
      { palabras: ["dede", "origen", "mundo"], respuesta: "Viven en el sistema estelar de Arcturus; los relatos los presentan como gu\xEDas, no como visitantes f\xEDsicos frecuentes." },
      { palabras: ["contactar", "contacto", "hablar", "meditaci\xF3n"], respuesta: "La forma de contacto m\xE1s relatada es la canalizaci\xF3n y la meditaci\xF3n, por estados de calma y trabajo con frecuencias." },
      { palabras: ["abduci", "abducci\xF3n", "gris"], respuesta: "No hay relatos de abducci\xF3n para los arcturianos: su fama es de gu\xEDas espirituales, sin abducciones." }
    ]
  }
];
for (const r of RAZA) RAZA_RAZAS[r.id] = r;
function responderPregunta(id, pregunta) {
  const raza = RAZA_RAZAS[id];
  if (!raza) return "Esa raza no est\xE1 en el registro.";
  const q = (pregunta || "").toLowerCase();
  if (!q.trim()) return "Escribe una pregunta para esta raza.";
  for (const regla of raza.respuestas) {
    if (regla.palabras.some((p) => q.includes(p))) return regla.respuesta;
  }
  for (const pf of raza.preguntasFrecuentes) {
    const pfq = pf.pregunta.toLowerCase();
    const palabras = pfq.split(/\s+/).filter((w) => w.length > 4);
    if (palabras.some((w) => q.includes(w))) return pf.respuesta;
  }
  return raza.creencias;
}
var MOTORES_DEF = [
  { id: "energia", nombre: "Motor de energ\xEDa", descripcion: "Genera energ\xEDa para la c\xE1psula.", costoPiezas: 8, costoEnergia: 0, potencia: 18, tono: "#fbbf24" },
  { id: "construccion", nombre: "Motor de construcci\xF3n", descripcion: "Impulsa la construcci\xF3n autom\xE1tica.", costoPiezas: 7, costoEnergia: 20, potencia: 14, tono: "#22c55e" },
  { id: "investigacion", nombre: "Motor de investigaci\xF3n", descripcion: "Impulsa la investigaci\xF3n tecnol\xF3gica.", costoPiezas: 7, costoEnergia: 20, potencia: 14, tono: "#60a5fa" },
  { id: "transporte", nombre: "Motor de transporte", descripcion: "Mover recursos entre worlds.", costoPiezas: 6, costoEnergia: 15, potencia: 10, tono: "#22d3ee" },
  { id: "defensa", nombre: "Motor de defensa", descripcion: "Protege la c\xE1psula del agujero negro.", costoPiezas: 9, costoEnergia: 25, potencia: 12, tono: "#f43f5e" }
];
var TONO_COLOR = {
  amber: "#fbbf24",
  red: "#f43f5e",
  green: "#22c55e",
  blue: "#60a5fa",
  violet: "#c084fc"
};
var CLAVES_DEF = [
  { id: "clave-fusion", nombre: "Clave de fusi\xF3n", descripcion: "Desbloquea el reactor de fusi\xF3n.", tec: "T-fusion" },
  { id: "clave-antigravedad", nombre: "Clave antigravedad", descripcion: "Desbloquea el campo antigravedad.", tec: "T-antigravedad" },
  { id: "clave-agujero", nombre: "Clave del agujero", descripcion: "Controla el agujero negro.", tec: "T-agujero" },
  { id: "clave-telerrobo", nombre: "Clave telerrob\xF3tica", descripcion: "Desbloquea la telerrob\xF3tica.", tec: "T-telerobo" }
];
var TECNOLOGIAS_ZONA = [
  { id: "T-fusion", nombre: "Reactor de fusi\xF3n", area: "Energ\xEDa", costo: 50, desbloquea: 2, descripcion: "Un reactor que genera energ\xEDa constante para la c\xE1psula.", clave: "clave-fusion" },
  { id: "T-antigravedad", nombre: "Campo antigravedad", area: "Espacio", costo: 45, desbloquea: 2, descripcion: "Protege las estructuras de la gravedad del agujero negro.", clave: "clave-antigravedad" },
  { id: "T-agujero", nombre: "Control de agujero negro", area: "Espacio", costo: 60, desbloquea: 3, descripcion: "Domina el agujero negro: erradicar o proteger a voluntad.", clave: "clave-agujero" },
  { id: "T-telerobo", nombre: "Telerrob\xF3tica", area: "Automatizaci\xF3n", costo: 55, desbloquea: 3, descripcion: "Robots que automatizaban todo el trabajo de la zona.", clave: "clave-telerrobo" }
];
function capsulaInicial() {
  return {
    id: "CAP-0",
    nombre: "Capsula Zona Cero",
    nivel: 1,
    energia: 60,
    capacidad: 200,
    piezas: 6,
    motores: [
      { id: "M-0", tipo: "energia", potencia: 18, activo: true }
    ],
    automatizacion: 1,
    protegida: false
  };
}
function agujeroInicialmente() {
  return {
    id: "AN-0",
    nombre: "Agujero negro \xB7 Silencio",
    radio: 1,
    erra: [],
    aislados: [],
    activo: false
  };
}
function nuevoId(prefijo) {
  return `${prefijo}-${Date.now().toString(36)}-${Math.floor(Math.random() * 1e6).toString(36)}`;
}
function construirMotor(u, tipo) {
  const def = MOTORES_DEF.find((m) => m.id === tipo);
  if (!def) return { ok: false, error: "Tipo de motor no existe" };
  if (u.zona.piezas < def.costoPiezas) return { ok: false, error: `Faltan piezas (necesitas ${def.costoPiezas})` };
  if (u.zona.energia < def.costoEnergia) return { ok: false, error: `Falta energ\xEDa (necesitas ${def.costoEnergia})` };
  u.zona.piezas -= def.costoPiezas;
  u.zona.energia -= def.costoEnergia;
  const motor = { id: nuevoId("M"), tipo, potencia: def.potencia, activo: true };
  u.zona.motores.push(motor);
  return { ok: true, motor };
}
function fabricarPiezas(u, cantidad) {
  if (cantidad <= 0) return { ok: false, error: "Cantidad inv\xE1lida" };
  const mineral = u.mundos.reduce((s, m) => s + (m.recursos.mineral || 0), 0);
  const metal = u.mundos.reduce((s, m) => s + (m.recursos.metal || 0), 0);
  const porPieza = 2;
  if (mineral < cantidad * porPieza || metal < cantidad * porPieza) {
    return { ok: false, error: "Faltan mineral y metal para fabricar" };
  }
  let quedanMineral = mineral - cantidad * porPieza;
  let quedanMetal = metal - cantidad * porPieza;
  for (const m of u.mundos) {
    if (quedanMineral <= 0 && quedanMetal <= 0) break;
    const mn = Math.min(m.recursos.mineral || 0, quedanMineral);
    const mm = Math.min(m.recursos.metal || 0, quedanMetal);
    m.recursos.mineral = (m.recursos.mineral || 0) - mn;
    m.recursos.metal = (m.recursos.metal || 0) - mm;
    quedanMineral -= mn;
    quedanMetal -= mm;
  }
  u.zona.piezas += cantidad;
  return { ok: true, fabricadas: cantidad };
}
function subirNivel(u) {
  const costo = u.zona.nivel * 10;
  if (u.zona.piezas < costo) return { ok: false, error: `Faltan piezas (necesitas ${costo})` };
  if (u.claves.length === 0) return { ok: false, error: "Falta una clave para subir de nivel" };
  u.zona.piezas -= costo;
  u.claves.shift();
  u.zona.nivel += 1;
  u.zona.capacidad += 120;
  u.zona.automatizacion = Math.min(5, u.zona.automatizacion + 1);
  return { ok: true, nivel: u.zona.nivel };
}
function agregarEnergia(u, cantidad) {
  u.zona.energia = Math.min(u.zona.capacidad, u.zona.energia + cantidad);
}
function produccionEnergiaZona(u) {
  let base = u.zona.nivel * 6;
  for (const m of u.zona.motores) {
    if (m.activo && m.tipo === "energia") base += m.potencia;
  }
  return base;
}
function potenciaAutomatizacion(u) {
  let base = 1 + u.zona.automatizacion;
  for (const m of u.zona.motores) {
    if (m.activo && m.tipo !== "energia") base += m.potencia / 10;
  }
  return base;
}
function agregarNoticia(u, texto, tono) {
  const n = { id: nuevoId("N"), tick: u.tick, texto, tono, leida: false };
  u.noticias.push(n);
  if (u.noticias.length > 40) u.noticias = u.noticias.slice(-40);
  return n;
}
function marcarNoticiasLeidas(u) {
  for (const n of u.noticias) n.leida = true;
}
function agregarClave(u, clave) {
  if (u.claves.includes(clave)) return false;
  u.claves.push(clave);
  return true;
}
function usarClave(u, clave, tecId) {
  if (!u.claves.includes(clave)) return { ok: false, error: "No tienes esa clave" };
  const tec = TECNOLOGIAS_ZONA.find((t) => t.id === tecId && t.clave === clave);
  if (!tec) return { ok: false, error: "La clave no corresponde a esa tecnolog\xEDa" };
  u.claves = u.claves.filter((c) => c !== clave);
  if (!u.tecnologiasZona.includes(tecId)) u.tecnologiasZona.push(tecId);
  return { ok: true };
}
function activarAgujero(u, radio = 1) {
  if (u.agujeroNegro?.activo) return { ok: false, error: "El agujero negro ya est\xE1 activo" };
  u.agujeroNegro = { ...agujeroInicialmente(), radio, activo: true };
  agregarNoticia(u, `El agujero negro \xAB${u.agujeroNegro.nombre}\xBB se activa. Vigila tu zona.`, "red");
  return { ok: true };
}
function agujeroErra(u, mundoId) {
  if (!u.agujeroNegro?.activo) return { ok: false, error: "El agujero negro no est\xE1 activo" };
  const m = u.mundos.find((x) => x.id === mundoId);
  if (!m) return { ok: false, error: "Mundo no existe" };
  const tieneTec = u.tecnologiasZona.includes("T-antigravedad");
  const tieneDefensa = u.zona.motores.some((x) => x.activo && x.tipo === "defensa");
  if (tieneTec && tieneDefensa) {
    agregarNoticia(u, `El campo antigravedad protegi\xF3 \xAB${m.nombre}\xBB del agujero negro.`, "green");
    return { ok: false, error: "Protegido por el campo antigravedad" };
  }
  u.mundos = u.mundos.filter((x) => x.id !== mundoId);
  u.agujeroNegro.erra.push(m.nombre);
  for (const c of u.civilizaciones) {
    c.colonias = c.colonias.filter((mid) => mid !== mundoId);
  }
  agregarNoticia(u, `El agujero negro erradic\xF3 \xAB${m.nombre}\xBB. Ha desaparecido.`, "red");
  return { ok: true };
}
function agujeroAislar(u, nodoId) {
  if (!u.agujeroNegro?.activo) return { ok: false, error: "El agujero negro no est\xE1 activo" };
  const nodo = u.red.nodos.find((n) => n.id === nodoId);
  if (!nodo) return { ok: false, error: "Nodo no existe" };
  if (u.agujeroNegro.aislados.includes(nodo.id)) return { ok: false, error: "Nodo ya aislado" };
  nodo.aislado = true;
  u.agujeroNegro.aislados.push(nodo.id);
  agregarNoticia(u, `El agujero negro aisl\xF3 el nodo \xAB${nodo.id}\xBB.`, "amber");
  return { ok: true };
}
function desactivarAgujero(u) {
  if (!u.agujeroNegro?.activo) return { ok: false, error: "El agujero negro no est\xE1 activo" };
  if (!u.tecnologiasZona.includes("T-agujero")) {
    return { ok: false, error: "Necesitas la tecnolog\xEDa Control de agujero negro" };
  }
  u.agujeroNegro.activo = false;
  for (const id of u.agujeroNegro.aislados) {
    const n = u.red.nodos.find((x) => x.id === id);
    if (n) n.aislado = false;
  }
  u.agujeroNegro.aislados = [];
  agregarNoticia(u, "El agujero negro fue controlado y los nodos reconectados.", "green");
  return { ok: true };
}
function suerte(rng = Math.random) {
  return rng();
}
var EVENTOS = [
  {
    id: "asteroide",
    nombre: "Impacto de asteroide",
    descripcion: "Un asteroide se estrella en uno de los mundos. La civilizaci\xF3n lo afronta: riesgo de p\xE9rdidas o descubrimiento de minerales.",
    tono: "red",
    aplicar: (u) => {
      if (u.mundos.length === 0) return;
      const m = u.mundos[Math.floor(suerte() * u.mundos.length)];
      const presentes = m.civiles;
      if (presentes.length > 0) {
        const c = u.civilizaciones.find((x) => x.id === presentes[0]);
        if (c && c.activo) {
          if (suerte() < 0.5) {
            c.poblacion = Math.max(0, Math.floor(c.poblacion * 0.9));
            c.recursos.mineral += 20;
            c.actividad.push("Afront\xF3 un impacto de asteroide: p\xE9rdidas, pero m\xE1s minerales.");
          } else {
            c.poblacion = Math.max(0, Math.floor(c.poblacion * 0.97));
            c.actividad.push("Resisti\xF3 el impacto de asteroide con da\xF1os menores.");
          }
          if (c.actividad.length > 5) c.actividad = c.actividad.slice(-5);
        }
      }
      m.construcciones = m.construcciones.filter((_, i) => suerte() > 0.25);
    }
  },
  {
    id: "brote",
    nombre: "Brote biol\xF3gico",
    descripcion: "Un brote biol\xF3gico aparece en un mundo habitado. Las civilizaciones afrontan la crisis sanitaria.",
    tono: "amber",
    aplicar: (u) => {
      const conPoblacion = u.mundos.filter((m2) => m2.civiles.length > 0);
      if (conPoblacion.length === 0) return;
      const m = conPoblacion[Math.floor(suerte() * conPoblacion.length)];
      const c = u.civilizaciones.find((x) => x.id === m.civiles[0] && x.activo);
      if (c) {
        if (c.desarrollo >= 3 && c.recursos.biomasa >= 10) {
          c.recursos.biomasa -= 10;
          c.actividad.push("Control\xF3 el brote biol\xF3gico con recursos sanitarios.");
        } else {
          c.poblacion = Math.max(0, Math.floor(c.poblacion * 0.85));
          c.actividad.push("Un brote biol\xF3gico redujo su poblaci\xF3n.");
        }
        if (c.actividad.length > 5) c.actividad = c.actividad.slice(-5);
      }
    }
  },
  {
    id: "ruina",
    nombre: "Descubrimiento de ruina",
    descripcion: "Una expedici\xF3n aut\xF3noma descubre ruinas alien\xEDgenas. La civilizaci\xF3n obtiene tecnolog\xEDa o recursos raros.",
    tono: "green",
    aplicar: (u) => {
      const c = u.civilizaciones.find((x) => x.activo && x.recursos.energia >= 5);
      if (!c) return;
      const info = civilizacionDe(c.id);
      if (suerte() < 0.5 && c.desarrollo < 5) {
        c.desarrollo = Math.min(5, c.desarrollo + 1);
        c.recursos.energia -= 5;
        c.actividad.push("Descubri\xF3 ruinas alien\xEDgenas y avanz\xF3 su desarrollo.");
      } else {
        c.recursos.raro += 15;
        c.recursos.energia -= 5;
        c.actividad.push("Explot\xF3 una ruina alien\xEDgena y obtuvo recursos raros.");
      }
      if (c.actividad.length > 5) c.actividad = c.actividad.slice(-5);
    }
  },
  {
    id: "vacio",
    nombre: "Vac\xEDo energ\xE9tico",
    descripcion: "Una perturbaci\xF3n agota la energ\xEDa de la red. Las civilizaciones ahorran y recargan.",
    tono: "blue",
    aplicar: (u) => {
      for (const nodo of u.red.nodos) {
        nodo.almacenado = Math.floor(nodo.almacenado * 0.6);
      }
      for (const c of u.civilizaciones) {
        if (!c.activo) continue;
        if (c.recursos.energia > 0) {
          c.recursos.energia = Math.floor(c.recursos.energia * 0.7);
          if (c.actividad.length < 5) c.actividad.push("Ahorr\xF3 energ\xEDa ante el vac\xEDo de la red.");
          else c.actividad[c.actividad.length - 1] = "Ahorr\xF3 energ\xEDa ante el vac\xEDo de la red.";
        }
      }
    }
  },
  {
    id: "embajada",
    nombre: "Embajada interplanetaria",
    descripcion: "Dos civilizaciones establecen una embajada. Si hay aliados, intercambian recursos.",
    tono: "green",
    aplicar: (u) => {
      const activas = u.civilizaciones.filter((c) => c.activo);
      if (activas.length < 2) return;
      const a = activas[Math.floor(suerte() * activas.length)];
      const b = activas.find((x) => x.id !== a.id && a.recursos.energia >= 5);
      if (!b) return;
      const infoA = civilizacionDe(a.id);
      const infoB = civilizacionDe(b.id);
      const rA = infoA.recursos[0];
      const rB = infoB.recursos[0];
      a.recursos[rB] = Math.min(999, a.recursos[rB] + 10);
      b.recursos[rA] = Math.min(999, b.recursos[rA] + 10);
      a.actividad.push(`Intercambi\xF3 recursos con la embajada de ${infoB.nombre}.`);
      b.actividad.push(`Intercambi\xF3 recursos con la embajada de ${infoA.nombre}.`);
      if (a.actividad.length > 5) a.actividad = a.actividad.slice(-5);
      if (b.actividad.length > 5) b.actividad = b.actividad.slice(-5);
    }
  },
  {
    id: "anomalia",
    nombre: "Anomal\xEDa cu\xE1ntica",
    descripcion: "Una anomal\xEDa cu\xE1ntica altera los flujos de energ\xEDa. Puede dar un salto tecnol\xF3gico o un gasto inesperado.",
    tono: "blue",
    aplicar: (u) => {
      const c = u.civilizaciones.find((x) => x.activo && x.recursos.cristal >= 10);
      if (!c) return;
      if (suerte() < 0.5) {
        c.recursos.cristal -= 10;
        c.actividad.push("Estudi\xF3 una anomal\xEDa cu\xE1ntica: gast\xF3 cristal, pero aprendi\xF3.");
      } else {
        c.recursos.energia += 30;
        c.actividad.push("Aprovech\xF3 una anomal\xEDa cu\xE1ntica para recargar energ\xEDa.");
      }
      if (c.actividad.length > 5) c.actividad = c.actividad.slice(-5);
    }
  },
  {
    id: "migracion",
    nombre: "Migraci\xF3n interplanetaria",
    descripcion: "Civiles migran entre mundos. Una civilizaci\xF3n con colonias recibe poblaci\xF3n.",
    tono: "amber",
    aplicar: (u) => {
      const c = u.civilizaciones.find((x) => x.activo && x.colonias.length >= 1);
      if (!c) return;
      c.poblacion += Math.floor(c.poblacion * 0.1);
      c.actividad.push("Una ola migratoria reforz\xF3 su poblaci\xF3n.");
      if (c.actividad.length > 5) c.actividad = c.actividad.slice(-5);
    }
  },
  {
    id: "lluvia",
    nombre: "Lluvia de meteoritos",
    descripcion: "Una lluvia de meteoritos impacta varios mundos. Riesgo y recursos minerales.",
    tono: "amber",
    aplicar: (u) => {
      for (const m of u.mundos) {
        if (suerte() < 0.5) {
          m.construcciones = m.construcciones.filter((_, i) => suerte() > 0.3);
        }
      }
      for (const c of u.civilizaciones) {
        if (!c.activo) continue;
        c.recursos.mineral += 10;
        if (c.actividad.length < 5) c.actividad.push("Saque\xF3 la lluvia de meteoritos.");
        else c.actividad[c.actividad.length - 1] = "Saque\xF3 la lluvia de meteoritos.";
      }
    }
  },
  {
    id: "rebelion",
    nombre: "Rebeli\xF3n en la colonia",
    descripcion: "Una colonia se rebelaba. La civilizaci\xF3n debe pacificarla o perder poblaci\xF3n.",
    tono: "red",
    aplicar: (u) => {
      const c = u.civilizaciones.find((x) => x.activo && x.colonias.length >= 2);
      if (!c) return;
      if (c.desarrollo >= 4 && c.recursos.energia >= 20) {
        c.recursos.energia -= 20;
        c.actividad.push("Pacific\xF3 una rebeli\xF3n en su colonia.");
      } else {
        c.poblacion = Math.max(0, Math.floor(c.poblacion * 0.9));
        c.actividad.push("Una rebeli\xF3n en su colonia laci\xF3 su poblaci\xF3n.");
      }
      if (c.actividad.length > 5) c.actividad = c.actividad.slice(-5);
    }
  },
  {
    id: "zona-agujero",
    nombre: "Emergencia: agujero negro",
    descripcion: "Un agujero negro se aproxima a la Zona Cero. Puede erradicar worlds y aislar nodos. Aprovecha la tecnolog\xEDa para controlarlo.",
    tono: "red",
    aplicar: (u) => {
      const res = activarAgujero(u, 1);
      if (res.ok) {
        if (u.mundos.length > 1) {
          const victima = u.mundos[Math.floor(suerte() * u.mundos.length)];
          agujeroErra(u, victima.id);
        }
        if (u.red.nodos.length > 1) {
          const nodo = u.red.nodos[Math.floor(suerte() * u.red.nodos.length)];
          agujeroAislar(u, nodo.id);
        }
      }
    }
  },
  {
    id: "zona-clave",
    nombre: "Descubrimiento de una clave",
    descripcion: "La exploraci\xF3n encontr\xF3 una clave alien\xEDgena. Te permite desbloquear tecnolog\xEDas de la Zona Cero.",
    tono: "green",
    aplicar: (u) => {
      const faltantes = CLAVES_DEF.filter((c) => !u.claves.includes(c.id));
      if (faltantes.length > 0) {
        const clave = faltantes[Math.floor(suerte() * faltantes.length)];
        agregarClave(u, clave.id);
        agregarNoticia(u, `Obtuviste la \xAB${clave.nombre}\xBB.`, "green");
      } else {
        agregarNoticia(u, "Todos los conocimientos est\xE1n obtenidos.", "blue");
      }
    }
  },
  {
    id: "zona-info",
    nombre: "Transmisi\xF3n de informaci\xF3n",
    descripcion: "Una transmisi\xF3n alien\xEDgena llega a la c\xE1psula: informaci\xF3n t\xE9cnica que te ayuda a mejorar la zona.",
    tono: "blue",
    aplicar: (u) => {
      agregarNoticia(u, "Transmisi\xF3n de informaci\xF3n: datos t\xE9cnicos recibidos para la Zona Cero.", "blue");
      if (u.zona.piezas < 20) u.zona.piezas += 3;
    }
  },
  {
    id: "zona-motor",
    nombre: "Motor sobrecargado",
    descripcion: "Un motor de la c\xE1psula se sobrecarga. Puedes repararlo con piezas mec\xE1nicas.",
    tono: "amber",
    aplicar: (u) => {
      const motores = u.zona.motores.filter((m) => m.activo);
      if (motores.length > 0) {
        const m = motores[Math.floor(suerte() * motores.length)];
        m.activo = false;
        agregarNoticia(u, `El motor \xAB${m.id}\xBB se desactiv\xF3 por sobrecarga.`, "amber");
      }
    }
  },
  {
    id: "hallazgo",
    nombre: "Hallazgo de exoplaneta",
    descripcion: "La exploraci\xF3n aut\xF3noma encuentra un exoplaneta habitable. La civilizaci\xF3n expande sus colonias.",
    tono: "green",
    aplicar: (u) => {
      const c = u.civilizaciones.find((x) => x.activo && x.desarrollo >= 2);
      if (!c) return;
      if (u.mundos.length > 0) {
        const destino = u.mundos.find((m) => !c.colonias.includes(m.id) && !m.civiles.includes(c.id));
        if (destino && c.recursos.energia >= 10) {
          c.recursos.energia -= 10;
          c.colonias.push(destino.id);
          destino.civiles.push(c.id);
          c.actividad.push(`Hall\xF3 un exoplaneta y expandi\xF3 a \xAB${destino.nombre}\xBB.`);
        } else {
          c.recursos.energia += 20;
          c.actividad.push("Hall\xF3 un exoplaneta y stocke\xF3 energ\xEDa para la expansi\xF3n.");
        }
      } else {
        c.recursos.energia += 20;
        c.actividad.push("Hall\xF3 un exoplaneta candidato y stocke\xF3 energ\xEDa.");
      }
      if (c.actividad.length > 5) c.actividad = c.actividad.slice(-5);
    }
  }
];
function eventosDisponibles() {
  return EVENTOS.slice();
}
function eventoPorId(id) {
  return EVENTOS.find((e) => e.id === id);
}
function generarEvento(u, probabilidad = 0.5, rng = Math.random) {
  if (suerte(rng) > probabilidad) return null;
  const evento = EVENTOS[Math.floor(suerte(rng) * EVENTOS.length)];
  const antes = {};
  for (const c of u.civilizaciones) {
    antes[c.id] = c.actividad.length;
  }
  evento.aplicar(u);
  const afectados = u.civilizaciones.filter((c) => c.actividad.length > (antes[c.id] ?? 0)).map((c) => civilizacionDe(c.id).nombre);
  const registrado = {
    id: `E-${Date.now().toString(36)}-${Math.floor(suerte(rng) * 1e6).toString(36)}`,
    tick: u.tick,
    evento: evento.id,
    nombre: evento.nombre,
    descripcion: evento.descripcion,
    tono: evento.tono,
    afectados
  };
  if (!u.eventos) u.eventos = [];
  u.eventos.push(registrado);
  if (u.eventos.length > 30) u.eventos = u.eventos.slice(-30);
  return registrado;
}
var TONOS_COLOR = {
  amber: "#fbbf24",
  red: "#f43f5e",
  green: "#22c55e",
  blue: "#60a5fa"
};
function colorRaza(raza) {
  return RAZA_COLORES[raza];
}
var MATERIALES = {
  silicio: { nombre: "Silicio", color: "#9aa7b4", dureza: 3 },
  cristal: { nombre: "Cristal", color: "#67e8f9", dureza: 2 },
  metal: { nombre: "Metal", color: "#cbd5e1", dureza: 4 },
  bio: { nombre: "Biomasa", color: "#86efac", dureza: 1 },
  energia: { nombre: "Energ\xEDa", color: "#fbbf24", dureza: 5 }
};
var TIPOS_CONSTRUCCION = {
  ciudad: { nombre: "Ciudad", pct: "3\xD73" },
  estacion: { nombre: "Estaci\xF3n", pct: "2\xD72" },
  base: { nombre: "Base", pct: "2\xD72" },
  mega: { nombre: "Megaestructura", pct: "4\xD74" },
  red: { nombre: "Nodo de red", pct: "1\xD71" },
  cultivo: { nombre: "Cultivo", pct: "2\xD72" },
  mina: { nombre: "Mina", pct: "1\xD71" },
  santuario: { nombre: "Santuario", pct: "2\xD72" }
};
function estadoCiviles() {
  return CIVILIZACIONES.map((c) => ({
    id: c.id,
    recursos: Object.fromEntries(Object.keys(RECURSOS).map((k) => [k, 0])),
    // cada civilización empieza con sus recursos de producción
    ...Object.fromEntries(recursosDe(c).map((r) => [r, 50])),
    tecnologias: [],
    acuerdos: [],
    colonias: [],
    ciudades: 1,
    desarrollo: c.desarrollo,
    poblacion: 2e4 + c.desarrollo * 15e3,
    raza: c.razaId,
    activo: true,
    actividad: [],
    historial: []
  }));
}
function redInicicial() {
  return {
    nodos: CIVILIZACIONES.map(
      (c) => nodoDe(`N-${c.id}`, c.energia, c.produccionEnergetic, 200)
    ),
    consumo: 100,
    conectados: CIVILIZACIONES.length
  };
}
function progresoInicial() {
  return {
    experiencia: 0,
    nivel: 1,
    descubrimientos: [],
    logros: [
      { id: "L-0", nombre: "Primer paso", descripcion: "El universo fue abierto por primera vez.", alcanzado: true },
      { id: "L-1", nombre: "Descubridor", descripcion: "Descubrir cinco mundos distintos.", alcanzado: false },
      { id: "L-2", nombre: "Constructor", descripcion: "Colocar cien construcciones en cualquier mundo.", alcanzado: false },
      { id: "L-3", nombre: "Diplom\xE1tico", descripcion: "Establecer un acuerdo de cooperaci\xF3n entre civilizaciones.", alcanzado: false },
      { id: "L-4", nombre: "Arquitecto de m\xF3dulos", descripcion: "Crear tu primer m\xF3dulo propio.", alcanzado: false },
      { id: "L-5", nombre: "Gran universo", descripcion: "Llegar al nivel 10 y dominar la red energ\xE9tica.", alcanzado: false }
    ],
    colecciones: [
      { nombre: "Mundos explorados", tener: 0, objetivo: 10 },
      { nombre: "Construcciones", tener: 0, objetivo: 100 },
      { nombre: "Acuerdos", tener: 0, objetivo: 6 },
      { nombre: "M\xF3dulos creados", tener: 0, objetivo: 5 }
    ],
    objetivos: [
      "Descubrir tu primer mundo",
      "Construir una ciudad en alg\xFAn mundo",
      "Establecer un acuerdo de intercambio",
      "Desbloquear la energ\xEDa cu\xE1ntica",
      "Crear un m\xF3dulo propio",
      "Expandir a cinco colonias"
    ]
  };
}
function universoNuevo(nombre = "Universo Aliens") {
  return {
    id: `U-${Date.now().toString(36)}`,
    nombre,
    civilizaciones: estadoCiviles(),
    red: redInicicial(),
    mundos: [],
    construccionesActivas: 0,
    automatizacion: [
      { id: "T-produccion", tipo: "produccion", prioridad: 4, activa: true, progreso: 0 },
      { id: "T-recoleccion", tipo: "recoleccion", prioridad: 4, activa: true, progreso: 0 },
      { id: "T-construccion", tipo: "construccion", prioridad: 3, activa: true, progreso: 0 },
      { id: "T-investigacion", tipo: "investigacion", prioridad: 3, activa: true, progreso: 0 },
      { id: "T-transporte", tipo: "transporte", prioridad: 2, activa: true, progreso: 0 },
      { id: "T-exploracion", tipo: "exploracion", prioridad: 3, activa: true, progreso: 0 },
      { id: "T-colonias", tipo: "colonias", prioridad: 2, activa: true, progreso: 0 },
      { id: "T-ciudades", tipo: "ciudades", prioridad: 3, activa: true, progreso: 0 },
      { id: "T-red", tipo: "red", prioridad: 4, activa: true, progreso: 0 }
    ],
    progreso: progresoInicial(),
    modulos: [],
    tick: 0,
    eventos: [],
    eventosActivos: true,
    zona: capsulaInicial(),
    noticias: [],
    claves: ["clave-fusion"],
    agujeroNegro: null,
    tecnologiasZona: []
  };
}
var contador = 0;
function nuevoId2(prefijo) {
  contador += 1;
  return `${prefijo}-${Date.now().toString(36)}-${contador}`;
}
function anadirConstruccion(u, mundoId, tipo, x, y, opts) {
  const mundo = u.mundos.find((m) => m.id === mundoId);
  if (!mundo) return { ok: false, error: "el mundo no existe" };
  if (x < 0 || x > 1 || y < 0 || y > 1) return { ok: false, error: "la posici\xF3n debe estar entre 0 y 1" };
  const c = {
    id: nuevoId2("C"),
    tipo,
    x,
    y,
    rotacion: 0,
    escala: 1,
    material: "silicio",
    iluminacion: 60,
    nombre: TIPOS_CONSTRUCCION[tipo].nombre,
    ...opts
  };
  mundo.construcciones.push(c);
  u.construccionesActivas = u.mundos.reduce((s, m) => s + m.construcciones.length, 0);
  return { ok: true, construccion: c };
}
function moverConstruccion(u, mundoId, id, x, y) {
  const c = construirDe(u, mundoId, id);
  if (!c) return false;
  if (x < 0 || x > 1 || y < 0 || y > 1) return false;
  c.x = x;
  c.y = y;
  return true;
}
function rotarConstruccion(u, mundoId, id, grados) {
  const c = construirDe(u, mundoId, id);
  if (!c) return false;
  c.rotacion = (c.rotacion + grados + 360) % 360;
  return true;
}
function escalarConstruccion(u, mundoId, id, escala) {
  const c = construirDe(u, mundoId, id);
  if (!c) return false;
  const lim = Math.max(0.5, Math.min(2, escala));
  c.escala = lim;
  return true;
}
function eliminarConstruccion(u, mundoId, id) {
  const mundo = u.mundos.find((m) => m.id === mundoId);
  if (!mundo) return false;
  const antes = mundo.construcciones.length;
  mundo.construcciones = mundo.construcciones.filter((c) => c.id !== id);
  u.construccionesActivas = u.mundos.reduce((s, m) => s + m.construcciones.length, 0);
  return mundo.construcciones.length < antes;
}
function duplicarConstruccion(u, mundoId, id, dx = 0.05, dy = 0.05) {
  const mundo = u.mundos.find((m) => m.id === mundoId);
  if (!mundo) return null;
  const original = mundo.construcciones.find((c) => c.id === id);
  if (!original) return null;
  const copia = {
    ...original,
    id: nuevoId2("C"),
    x: Math.max(0, Math.min(1, original.x + dx)),
    y: Math.max(0, Math.min(1, original.y + dy))
  };
  mundo.construcciones.push(copia);
  u.construccionesActivas = u.mundos.reduce((s, m) => s + m.construcciones.length, 0);
  return copia;
}
function cambiarMaterial(u, mundoId, id, material) {
  const c = construirDe(u, mundoId, id);
  if (!c) return false;
  c.material = material;
  return true;
}
function cambiarIluminacion(u, mundoId, id, nivel) {
  const c = construirDe(u, mundoId, id);
  if (!c) return false;
  c.iluminacion = Math.max(0, Math.min(100, nivel));
  return true;
}
function construirDe(u, mundoId, id) {
  return u.mundos.find((m) => m.id === mundoId)?.construcciones.find((c) => c.id === id) ?? null;
}
function anadirAcuerdo(u, desde, con, tipo, ofrece, recibe) {
  if (!civilizacionDe(desde) || !civilizacionDe(con)) return { ok: false, error: "una civilizaci\xF3n no existe" };
  if (desde === con) return { ok: false, error: "no se puede acordar con uno mismo" };
  const c = u.civilizaciones.find((x) => x.id === desde);
  if (!c) return { ok: false, error: "la civilizaci\xF3n no existe" };
  if (c.acuerdos.some((a) => a.con === con)) return { ok: false, error: "ya hay un acuerdo con esa civilizaci\xF3n" };
  c.acuerdos.push({ con, tipo, ofrece, recibe });
  const otro = u.civilizaciones.find((x) => x.id === con);
  if (otro) otro.acuerdos.push({ con: desde, tipo, ofrece: recibe, recibe: ofrece });
  u.progreso.colecciones.find((col) => col.nombre === "Acuerdos").tener += 1;
  return { ok: true };
}
function quitarAcuerdo(u, desde, con) {
  const c = u.civilizaciones.find((x) => x.id === desde);
  if (!c) return false;
  const antes = c.acuerdos.length;
  c.acuerdos = c.acuerdos.filter((a) => a.con !== con);
  const otro = u.civilizaciones.find((x) => x.id === con);
  if (otro) otro.acuerdos = otro.acuerdos.filter((a) => a.con !== desde);
  return c.acuerdos.length < antes;
}
function ingresosPorAcuerdos(u, id) {
  const c = u.civilizaciones.find((x) => x.id === id);
  if (!c) return [];
  const recibe = [];
  for (const a of c.acuerdos) recibe.push(...a.recibe);
  return recibe;
}
function anadirMundo(u, opts) {
  if (u.mundos.length >= 12) return { ok: false, error: "el universo admite hasta 12 mundos" };
  const planeta = generarPlaneta({
    nombre: opts.nombre,
    semilla: opts.semilla,
    tamano: opts.tamano,
    biasBioma: predisposicionDeEscenario(opts.escenario)
  });
  const mundo = {
    id: `M-${u.mundos.length + 1}`,
    nombre: planeta.nombre,
    escenario: opts.escenario,
    semilla: opts.semilla,
    planeta,
    construcciones: [],
    recursos: Object.fromEntries(Object.keys(RECURSOS).map((k) => [k, 0])),
    poblacion: planeta.poblacion,
    civiles: [],
    ecosistemas: planeta.ecosistemas.map((e) => e.nombre)
  };
  const donante = [...u.civilizaciones].sort(
    (a, b) => u.mundos.filter((m) => m.civiles.includes(a.id)).length - u.mundos.filter((m) => m.civiles.includes(b.id)).length
  )[0];
  if (donante) mundo.civiles.push(donante.id);
  u.mundos.push(mundo);
  for (const b of planeta.biomas) {
    if (b.bioma === "oceano" || b.bioma === "rio") mundo.recursos.agua += b.pct * 4;
    if (b.bioma === "bosque" || b.bioma === "llanura") mundo.recursos.biomasa += b.pct * 3;
    if (b.bioma === "montana" || b.bioma === "volcan") mundo.recursos.mineral += b.pct * 3;
    if (b.bioma === "desierto") mundo.recursos.metal += b.pct * 2;
  }
  mundo.recursos.energia = Math.round(planeta.biomas.reduce((s, b) => s + b.pct, 0) * 1.2);
  u.progreso.colecciones.find((col) => col.nombre === "Mundos explorados").tener += 1;
  return { ok: true, mundo };
}
function predisposicionDeEscenario(escenario) {
  return biasBiomaDe(escenario);
}
function mundoDeCivilicion(u, civilId) {
  const c = u.civilizaciones.find((x) => x.id === civilId);
  if (!c) return null;
  return u.mundos.find((m) => m.civiles.includes(civilId)) ?? u.mundos.find((m) => c.colonias.includes(m.id)) ?? null;
}
function registrarActividad(u, c, texto) {
  c.actividad.push(texto);
  if (c.actividad.length > 5) c.actividad = c.actividad.slice(-5);
  c.historial.push({ tick: u.tick, texto });
  if (c.historial.length > 50) c.historial = c.historial.slice(-50);
}
function decidirCiviliciones(u) {
  let construido = 0;
  let investigado = 0;
  for (const c of u.civilizaciones) {
    if (!c.activo) continue;
    const info = civilizacionDe(c.id);
    if (c.recursos.energia >= 10) {
      const prod = recursosDe(info);
      for (const r of prod) c.recursos[r] = Math.min(c.recursos[r] + 5, 999);
      c.recursos.energia -= 10;
    }
    let mundo = mundoDeCivilicion(u, c.id);
    if (!mundo && u.mundos.length > 0 && c.desarrollo >= 1) {
      const libre = u.mundos.find((m) => m.civiles.length === 0);
      if (libre && c.recursos.energia >= 15) {
        c.recursos.energia -= 15;
        c.colonias.push(libre.id);
        libre.civiles.push(c.id);
        registrarActividad(u, c, `Tom\xF3 \xAB${libre.nombre}\xBB como mundo propio.`);
        mundo = libre;
      }
    }
    if (mundo && c.recursos.mineral >= 15 && c.recursos.metal >= 8) {
      const tipo = c.desarrollo >= 3 ? "ciudad" : "base";
      const res = anadirConstruccion(u, mundo.id, tipo, 0.25 + Math.random() * 0.5, 0.25 + Math.random() * 0.5);
      c.recursos.mineral -= 15;
      c.recursos.metal -= 8;
      c.ciudades += 1;
      c.poblacion += 3e3;
      construido += 1;
      if (res.ok) {
        registrarActividad(u, c, `Construy\xF3 una ${TIPOS_CONSTRUCCION[tipo].nombre} en ${mundo.nombre}.`);
      } else {
        registrarActividad(u, c, "Quiso construir, pero el mundo estaba ocupado.");
      }
    }
    const tec = TECNOLOGIAS.find(
      (t2) => !c.tecnologias.includes(t2.id) && t2.desbloquea <= c.desarrollo && c.recursos.cristal >= t2.costo
    );
    if (tec) {
      c.recursos.cristal -= tec.costo;
      c.tecnologias.push(tec.id);
      investigado += 1;
      registrarActividad(u, c, `Investig\xF3 \xAB${tec.nombre}\xBB.`);
    }
    if (c.desarrollo >= 2 && c.colonias.length < 5 && u.mundos.length > 0) {
      const destino = u.mundos.find((m) => !c.colonias.includes(m.id) && !m.civiles.includes(c.id));
      if (destino && c.recursos.energia >= 20) {
        c.recursos.energia -= 20;
        c.colonias.push(destino.id);
        destino.civiles.push(c.id);
        registrarActividad(u, c, `Expandi\xF3 a \xAB${destino.nombre}\xBB como colonia.`);
      }
    }
    if (c.recursos.energia >= 15) {
      const infoC = civilizacionDe(c.id);
      for (const rel of infoC.relaciones) {
        if (rel.tipo !== "aliado") continue;
        const aliado = u.civilizaciones.find((x) => x.id === rel.con && x.activo);
        if (!aliado) continue;
        const infoA = civilizacionDe(aliado.id);
        if (infoA.recursos.length > 0) {
          const rA = infoA.recursos[0];
          c.recursos[rA] = Math.min(999, c.recursos[rA] + 6);
          aliado.recursos.energia = Math.min(999, aliado.recursos.energia + 6);
          registrarActividad(u, c, `Intercambi\xF3 recursos con ${infoA.nombre}.`);
          registrarActividad(u, aliado, `Intercambi\xF3 recursos con ${infoC.nombre}.`);
        }
      }
    }
    if (c.ciudades >= 3 && c.desarrollo < 5) {
      c.desarrollo = Math.min(5, c.desarrollo + 1);
      registrarActividad(u, c, `Alcanz\xF3 el desarrollo ${c.desarrollo}.`);
    }
  }
  return { construido, investigado };
}
function simularTick(u) {
  u.tick += 1;
  const prodZona = produccionEnergiaZona(u);
  agregarEnergia(u, prodZona);
  if (prodZona > 0 && u.tick % 10 === 0) {
    agregarNoticia(u, `La c\xE1psula gener\xF3 ${prodZona} de energ\xEDa (nivel ${u.zona.nivel}).`, "blue");
  }
  const auto = decidirCiviliciones(u);
  const red = tickRed(u.red);
  let energia = red.saldo;
  if (energia < 0) energia = 0;
  const tareas = u.automatizacion.filter((t) => t.activa).sort((a, b) => b.prioridad - a.prioridad);
  let recolectado = 0;
  let construido = 0;
  let investigado = 0;
  construido += auto.construido;
  investigado += auto.investigado;
  let explorado = 0;
  for (const t of tareas) {
    const paso = (t.prioridad * 2 + (t.tipo === "produccion" ? 1 : 0)) * potenciaAutomatizacion(u);
    t.progreso = Math.min(100, t.progreso + paso);
    if (t.progreso >= 100) {
      t.progreso = 0;
      switch (t.tipo) {
        case "produccion":
          for (const c of u.civilizaciones) {
            for (const r of recursosDe(civilizacionDe(c.id))) {
              c.recursos[r] = Math.min(c.recursos[r] + 10, 999);
            }
            const inc = ingresosPorAcuerdos(u, c.id);
            for (const r of inc) c.recursos[r] = Math.min(c.recursos[r] + 6, 999);
          }
          u.red.consumo = Math.max(0, u.red.consumo + 2);
          break;
        case "recoleccion": {
          for (const m of u.mundos) {
            for (const [r, v] of Object.entries(m.recursos)) {
              if (Number(v) > 0) {
                const extra = Math.max(1, Math.round(Number(v) * 0.05));
                recolectado += extra;
              }
            }
          }
          break;
        }
        case "construccion": {
          for (const c of u.civilizaciones) {
            if (c.recursos.mineral >= 20 && c.recursos.metal >= 10) {
              c.recursos.mineral -= 20;
              c.recursos.metal -= 10;
              c.ciudades += 1;
              c.poblacion += 5e3;
              construido += 1;
            }
          }
          break;
        }
        case "investigacion": {
          const ric = [...u.civilizaciones].sort((a, b) => {
            const sa = Object.values(a.recursos).reduce((s, v) => s + v, 0);
            const sb = Object.values(b.recursos).reduce((s, v) => s + v, 0);
            return sb - sa;
          })[0];
          if (ric && ric.recursos.cristal >= 15) {
            ric.recursos.cristal -= 15;
            const canon = TECNOLOGIAS.find((t2) => !ric.tecnologias.includes(t2.id) && t2.desbloquea <= ric.desarrollo);
            if (canon) {
              ric.tecnologias.push(canon.id);
              investigado += 1;
            }
          }
          break;
        }
        case "transporte":
          for (const m of u.mundos) {
            const total = Object.values(m.recursos).reduce((s, v) => s + Number(v), 0);
            if (total > 0) {
              m.recursos.energia = Math.min(m.recursos.energia + 5, 999);
            }
          }
          break;
        case "exploracion":
          for (const m of u.mundos) {
            if (m.planeta.puntos.length > 0) explorado += 1;
          }
          break;
        case "colonias": {
          for (const c of u.civilizaciones) {
            if (c.desarrollo >= 3 && c.colonias.length < 5 && u.mundos.length > 0) {
              const destino = u.mundos.find((m) => !c.colonias.includes(m.id));
              if (destino && c.recursos.energia >= 30) {
                c.recursos.energia -= 30;
                c.colonias.push(destino.id);
                destino.civiles.push(c.id);
                explorado += 1;
              }
            }
          }
          break;
        }
        case "ciudades": {
          for (const c of u.civilizaciones) {
            if (c.ciudades >= 3 && c.desarrollo < 5) {
              c.desarrollo = Math.min(5, c.desarrollo + 1);
            }
          }
          break;
        }
        case "red":
          if (energia >= 50 && u.red.conectados < CIVILIZACIONES.length + 6) {
            u.red.conectados += 1;
            energia -= 50;
          }
          break;
      }
    }
  }
  u.progreso.experiencia += 10 + construido * 5 + explorado * 3;
  if (u.tick % 5 === 0) {
    agregarNoticia(u, `Zona Cero: ${u.zona.motores.filter((m) => m.activo).length} motores activos \xB7 automatizaci\xF3n ${u.zona.automatizacion}/5.`, "violet");
  }
  const ev = generarEvento(u, u.eventosActivos ? 0.5 : 0);
  if (ev) {
    for (const c of u.civilizaciones) {
      if (c.activo && c.actividad.length > 0 && c.historial.length === 0) {
        c.historial.push({ tick: u.tick, texto: c.actividad[c.actividad.length - 1] });
      }
    }
  }
  u.progreso.nivel = 1 + Math.floor(u.progreso.experiencia / 100);
  if (u.progreso.descubrimientos.length < 6) {
    u.progreso.descubrimientos.push(`Tick ${u.tick}: el universo sigue expandi\xE9ndose.`);
  }
  revisarLogros(u);
  return {
    producido: red.producido,
    recolectado,
    consumido: red.consumido,
    construido,
    investigado,
    explorado,
    saldo: energia
  };
}
function revisarLogros(u) {
  const worlds = u.progreso.colecciones.find((c) => c.nombre === "Mundos explorados");
  const construidas = u.progreso.colecciones.find((c) => c.nombre === "Construcciones");
  if (worlds) worlds.tener = u.mundos.length;
  if (construidas) construidas.tener = u.construccionesActivas;
  for (const logro of u.progreso.logros) {
    if (logro.alcanzado) continue;
    switch (logro.id) {
      case "L-1":
        logro.alcanzado = u.mundos.length >= 5;
        break;
      case "L-2":
        logro.alcanzado = u.construccionesActivas >= 100;
        break;
      case "L-3":
        logro.alcanzado = u.civilizaciones.some((c) => c.acuerdos.length > 0);
        break;
      case "L-4":
        logro.alcanzado = u.modulos.length >= 1;
        break;
      case "L-5":
        logro.alcanzado = u.progreso.nivel >= 10 && u.red.conectados >= 10;
        break;
    }
  }
}
var TECNOLOGIAS = [
  { id: "T-energ-basica", nombre: "Red energ\xE9tica b\xE1sica", area: "Energ\xEDa", costo: 20, desbloquea: 1, descripcion: "La red b\xE1sica que conecta los nodos de las civilizaciones." },
  { id: "T-cosmica", nombre: "Captura c\xF3smica", area: "Energ\xEDa", costo: 35, desbloquea: 2, descripcion: "Captura la radiaci\xF3n de las estrellas lejanas para las megaestructuras." },
  { id: "T-cuantica", nombre: "C\xE1lculo cu\xE1ntico", area: "Investigaci\xF3n", costo: 40, desbloquea: 2, descripcion: "Sensores de lo lejano y c\xE1lculo de la red con energ\xEDa cu\xE1ntica." },
  { id: "T-bio", nombre: "Biosfera controlada", area: "Vida", costo: 30, desbloquea: 2, descripcion: "Cultivos y ecosistemas mantenidos con energ\xEDa biol\xF3gica." },
  { id: "T-dimension", nombre: "Grietas dimensionales", area: "Espacio", costo: 55, desbloquea: 3, descripcion: "Dominio de las grietas y la materia oscura para portales." },
  { id: "T-mega", nombre: "Megamestructuras", area: "Construcci\xF3n", costo: 60, desbloquea: 3, descripcion: "Levantar obras colosales que se ven desde todo el mundo." },
  { id: "T-teleport", nombre: "Teletransporte", area: "Transporte", costo: 70, desbloquea: 4, descripcion: "Mover recursos y personas entre worlds sin naves." },
  { id: "T-ia", nombre: "Redes inteligentes", area: "Automatizaci\xF3n", costo: 65, desbloquea: 4, descripcion: "Automatizaci\xF3n completa de producci\xF3n y distribuci\xF3n." }
];
var COMPONENTES_SEGUROS = [
  { id: "mapa-mundos", nombre: "Mapa de worlds", descripcion: "Un mapa con los worlds del universo." },
  { id: "panel-energia", nombre: "Panel de energ\xEDa", descripcion: "La red energ\xE9tica y su saldo." },
  { id: "tabla-recursos", nombre: "Tabla de recursos", descripcion: "Recursos de cada civilizaci\xF3n." },
  { id: "lista-civilizaciones", nombre: "Lista de civilizaciones", descripcion: "Las civilizaciones con sus caracter\xEDsticas." },
  { id: "generador-planetas", nombre: "Generador de planetas", descripcion: "El generador procedural de mundos." },
  { id: "constructor", nombre: "Constructor", descripcion: "El editor de construcciones del mundo." },
  { id: "automatizacion", nombre: "Automatizaci\xF3n", descripcion: "Las tareas y prioridades de la simulaci\xF3n." },
  { id: "progreso", nombre: "Progreso", descripcion: "Experiencia, niveles y logros." },
  { id: "logros", nombre: "Logros", descripcion: "Los logros alcanzados." },
  { id: "coleccion", nombre: "Colecci\xF3n", descripcion: "Colecciones y objetivos." }
];
function generarModuloAsistido(descripcion, nombre) {
  const texto = (descripcion || "m\xF3dulo de exploraci\xF3n").toLowerCase();
  const componentes = COMPONENTES_SEGUROS.filter((c) => {
    if (texto.includes("mapa") || texto.includes("mundo") || texto.includes("explor")) return c.id === "mapa-mundos" || c.id === "generador-planetas";
    if (texto.includes("energ")) return c.id === "panel-energia" || c.id === "red";
    if (texto.includes("recurso") || texto.includes("econom")) return c.id === "tabla-recursos";
    if (texto.includes("civil")) return c.id === "lista-civilizaciones";
    if (texto.includes("constru")) return c.id === "constructor" || c.id === "generador-planetas";
    if (texto.includes("autom")) return c.id === "automatizacion";
    return c.id === "progreso";
  }).map((c) => c.id);
  if (componentes.length === 0) componentes.push("progreso");
  const interacciones = componentes.map((id) => `Activar ${id}`);
  const escenario = texto.includes("avanzado") ? "avanzado" : texto.includes("ocean") ? "oceanico" : "personalizable";
  return {
    id: `MOD-${Date.now().toString(36)}`,
    nombre: nombre?.trim() || `M\xF3dulo de ${componentes.length > 0 ? "exploraci\xF3n" : "progreso"}`,
    descripcion: descripcion.trim() || "Un m\xF3dulo creado con componentes seguros de Vanguard Aliens.",
    icono: "\u2726",
    tipo: texto.includes("simula") ? "simulador" : texto.includes("carta") || texto.includes("ficha") ? "carta" : texto.includes("sala") ? "sala" : "exploracion",
    componentes,
    objetos: componentes.map((id) => ({ nombre: id, cantidad: 1 })),
    escenario,
    interacciones,
    datos: { creadoPor: "Vanguard Aliens", generadorAsistido: "true" },
    funcionalidades: componentes.map((id) => `Funci\xF3n: ${id}`),
    creado: (/* @__PURE__ */ new Date()).toISOString()
  };
}
function anadirModulo(u, m) {
  if (u.modulos.length >= 20) return { ok: false, error: "el universo admite hasta 20 m\xF3dulos creados" };
  if (!m.nombre.trim()) return { ok: false, error: "el m\xF3dulo necesita un nombre" };
  u.modulos.push(m);
  u.progreso.colecciones.find((c) => c.nombre === "M\xF3dulos creados").tener += 1;
  return { ok: true };
}
function editarModulo(u, id, cambios) {
  const m = u.modulos.find((x) => x.id === id);
  if (!m) return false;
  Object.assign(m, cambios);
  return true;
}
function duplicarModulo(u, id) {
  const m = u.modulos.find((x) => x.id === id);
  if (!m) return null;
  const copia = {
    ...m,
    id: `MOD-${Date.now().toString(36)}`,
    nombre: `${m.nombre} (copia)`,
    creado: (/* @__PURE__ */ new Date()).toISOString()
  };
  u.modulos.push(copia);
  return copia;
}
function eliminarModulo(u, id) {
  const antes = u.modulos.length;
  u.modulos = u.modulos.filter((m) => m.id !== id);
  return u.modulos.length < antes;
}
function exportarModuloJSON(m) {
  return JSON.stringify(m, null, 2);
}
function importarModuloJSON(texto) {
  try {
    const obj = JSON.parse(texto);
    if (!obj || typeof obj !== "object") return { ok: false, error: "el JSON no es un objeto" };
    if (!obj.nombre || typeof obj.nombre !== "string") return { ok: false, error: "el m\xF3dulo necesita un nombre" };
    const modulo = {
      id: typeof obj.id === "string" ? obj.id : `MOD-${Date.now().toString(36)}`,
      nombre: obj.nombre,
      descripcion: typeof obj.descripcion === "string" ? obj.descripcion : "",
      icono: typeof obj.icono === "string" ? obj.icono : "\u2726",
      tipo: obj.tipo === "sala" || obj.tipo === "simulador" || obj.tipo === "carta" || obj.tipo === "exploracion" ? obj.tipo : "exploracion",
      componentes: Array.isArray(obj.componentes) ? obj.componentes.filter((x) => typeof x === "string") : [],
      objetos: Array.isArray(obj.objetos) ? obj.objetos.filter((x) => x && typeof x === "object") : [],
      escenario: obj.escenario || "personalizable",
      interacciones: Array.isArray(obj.interacciones) ? obj.interacciones.filter((x) => typeof x === "string") : [],
      datos: obj.datos && typeof obj.datos === "object" ? obj.datos : {},
      funcionalidades: Array.isArray(obj.funcionalidades) ? obj.funcionalidades.filter((x) => typeof x === "string") : [],
      creado: typeof obj.creado === "string" ? obj.creado : (/* @__PURE__ */ new Date()).toISOString()
    };
    return { ok: true, modulo };
  } catch {
    return { ok: false, error: "el JSON no se pudo leer" };
  }
}
function serializar(u) {
  return JSON.stringify(u, null, 2);
}
function deserializar(texto) {
  try {
    const obj = JSON.parse(texto);
    if (!obj || typeof obj !== "object") return null;
    if (!Array.isArray(obj.civilizaciones) || !Array.isArray(obj.mundos)) return null;
    for (const c of obj.civilizaciones) {
      if (!Array.isArray(c.actividad)) c.actividad = [];
      if (!Array.isArray(c.historial)) c.historial = [];
      if (typeof c.activo !== "boolean") c.activo = true;
      if (!c.raza) c.raza = "grises";
    }
    if (!Array.isArray(obj.eventos)) obj.eventos = [];
    if (typeof obj.eventosActivos !== "boolean") obj.eventosActivos = true;
    if (!obj.zona || typeof obj.zona !== "object") {
      obj.zona = capsulaInicial();
    } else {
      if (!Array.isArray(obj.zona.motores)) obj.zona.motores = [];
      if (typeof obj.zona.nivel !== "number") obj.zona.nivel = 1;
      if (typeof obj.zona.energia !== "number") obj.zona.energia = 60;
      if (typeof obj.zona.piezas !== "number") obj.zona.piezas = 6;
    }
    if (!Array.isArray(obj.noticias)) obj.noticias = [];
    if (!Array.isArray(obj.claves)) obj.claves = ["clave-fusion"];
    if (!Array.isArray(obj.tecnologiasZona)) obj.tecnologiasZona = [];
    if (!obj.agujeroNegro) obj.agujeroNegro = null;
    return obj;
  } catch {
    return null;
  }
}
function eliminarMundo(u, mundoId) {
  const idx = u.mundos.findIndex((m) => m.id === mundoId);
  if (idx < 0) return false;
  for (const c of u.civilizaciones) {
    c.colonias = c.colonias.filter((mid) => mid !== mundoId);
  }
  u.mundos.splice(idx, 1);
  u.construccionesActivas = u.mundos.reduce((s, m) => s + m.construcciones.length, 0);
  return true;
}
function renombrarMundo(u, mundoId, nombre) {
  const m = u.mundos.find((x) => x.id === mundoId);
  if (!m) return false;
  const limpio = nombre.trim();
  if (!limpio) return false;
  m.nombre = limpio;
  return true;
}
function renombrarConstruccion(u, mundoId, id, nombre) {
  const m = u.mundos.find((x) => x.id === mundoId);
  if (!m) return false;
  const c = m.construcciones.find((x) => x.id === id);
  if (!c) return false;
  const limpio = nombre.trim();
  if (!limpio) return false;
  c.nombre = limpio;
  return true;
}
function anadirNodo(u, tipo, produccion, almacenamiento) {
  const nodo = nodoDe(`nodo-${Math.random().toString(36).slice(2, 10)}`, tipo, Math.max(0, produccion), Math.max(1, almacenamiento));
  u.red.nodos.push(nodo);
  return nodo;
}
function eliminarNodo(u, nodoId) {
  const before = u.red.nodos.length;
  u.red.nodos = u.red.nodos.filter((n) => n.id !== nodoId);
  return u.red.nodos.length < before;
}
function investigarTecnologia(u, civilId, tecId) {
  const c = u.civilizaciones.find((x) => x.id === civilId);
  if (!c) return { ok: false, error: "Civilizaci\xF3n no encontrada." };
  const tec = TECNOLOGIAS.find((t) => t.id === tecId);
  if (!tec) return { ok: false, error: "Tecnolog\xEDa no encontrada." };
  if (c.tecnologias.includes(tecId)) return { ok: false, error: "La civilizaci\xF3n ya domina esta tecnolog\xEDa." };
  if (c.desarrollo < tec.desbloquea) return { ok: false, error: `Requiere desarrollo ${tec.desbloquea} (tiene ${c.desarrollo}).` };
  if (c.recursos.cristal < tec.costo) return { ok: false, error: `Faltan ${tec.costo - c.recursos.cristal} de cristal (costo ${tec.costo}).` };
  c.recursos.cristal -= tec.costo;
  c.tecnologias.push(tecId);
  u.progreso.experiencia += 5;
  return { ok: true };
}
function resumenUniverso(u) {
  return {
    mundos: u.mundos.length,
    construcciones: u.construccionesActivas,
    acuerdos: u.civilizaciones.reduce((s, c) => s + c.acuerdos.length, 0),
    modulos: u.modulos.length,
    nivel: u.progreso.nivel,
    experiencia: u.progreso.experiencia
  };
}
var COLOR_ENERGIA = {
  cosmica: "#8b5cf6",
  estelar: "#fbbf24",
  biologica: "#22c55e",
  cuantica: "#22d3ee",
  artificial: "#f43f5e",
  dimensional: "#a78bfa"
};
export {
  CIVILIZACIONES,
  CLAVES_DEF,
  COLOR_BIOMA,
  COLOR_ENERGIA,
  COMPONENTES_SEGUROS,
  ENERGIAS,
  ESCENARIOS,
  EVENTOS,
  MATERIALES,
  MOTORES_DEF,
  NOMBRES,
  RAZA,
  RAZA_COLORES,
  RAZA_IDS,
  RAZA_RAZAS,
  RECURSOS,
  TECNOLOGIAS,
  TECNOLOGIAS_ZONA,
  TIPOS_CONSTRUCCION,
  TONOS_COLOR,
  TONO_COLOR,
  activarAgujero,
  agregarClave,
  agregarEnergia,
  agregarNoticia,
  agujeroAislar,
  agujeroErra,
  agujeroInicialmente,
  anadirAcuerdo,
  anadirConstruccion,
  anadirModulo,
  anadirMundo,
  anadirNodo,
  biasBiomaDe,
  cambiarIluminacion,
  cambiarMaterial,
  capsulaInicial,
  civilizacionDe,
  colorRaza,
  construirDe,
  construirMotor,
  contador,
  decidirCiviliciones,
  desactivarAgujero,
  deserializar,
  detallePorTipo,
  duplicarConstruccion,
  duplicarModulo,
  ecosistemasDe,
  editarModulo,
  eliminarConstruccion,
  eliminarModulo,
  eliminarMundo,
  eliminarNodo,
  escalarConstruccion,
  estadoCiviles,
  eventoPorId,
  eventosDisponibles,
  exportarModuloJSON,
  fabricarPiezas,
  fractal,
  generarEvento,
  generarModuloAsistido,
  generarPlaneta,
  hash32,
  importarModuloJSON,
  ingresosPorAcuerdos,
  investigarTecnologia,
  marcarNoticiasLeidas,
  moverConstruccion,
  mundoDeCivilicion,
  nodoDe,
  nombreDePlaneta,
  nuevoId,
  nuevoId2,
  numDeSemilla,
  potenciaAutomatizacion,
  predisposicionDeEscenario,
  produccionEnergiaZona,
  progresoInicial,
  puntoDe,
  quitarAcuerdo,
  razaDe,
  recursoDe,
  recursosDe,
  recursosDelSector,
  redInicicial,
  registrarActividad,
  renombrarConstruccion,
  renombrarMundo,
  responderPregunta,
  resumenUniverso,
  revisarLogros,
  rotarConstruccion,
  serializar,
  simularTick,
  subirNivel,
  suerte,
  tickRed,
  universoNuevo,
  usarClave,
  valor
};
