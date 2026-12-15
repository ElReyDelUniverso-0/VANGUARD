// ============================================================
// v407.0 · EL CATÁLOGO DE ENDPOINTS — qué hay, qué hace y qué está documentado
//
// La casa tiene 100 endpoints y ninguna lista pública: quien quería integrarse
// tenía que leer el árbol del repositorio. Este archivo es esa lista, en dos
// niveles HONESTOS:
//
//   · DOCUMENTADOS (documentado: true) — contrato revisado a mano: método,
//     parámetros que acepta de verdad, forma de la respuesta y muro. Aquí una
//     promesa incumplida es un fallo de la casa.
//   · INVENTARIADOS (documentado: false) — existen (las pruebas comprueban que
//     la ruta está en `src/app/api`), pero su contrato NO se ha verificado. Se
//     listan para que nadie los descubra por sorpresa, no para prometer nada.
//
// VERSIONADO: `API_VERSION` (en `sistema/contrato.ts`) es la versión de la
// INTERFAZ de los endpoints nuevos. Esta lista declara, por endpoint, la versión
// con la que se documentó. Cambiar la forma de una respuesta obliga a subir la
// versión del endpoint en este catálogo — y las pruebas avisan si alguien
// documenta una ruta que no existe.
// ============================================================

export const GRUPOS_API = [
  "sistema", // salud, diagnóstico, contratos, catálogos
  "nucleo", // censo, búsqueda, fichas, acontecimientos
  "noticias", // archivo, portada, crónica, vértigo
  "mundo", // mapa, capas, planeta, pulso, monedas
  "datos", // conectores externos (clima, sismo, wiki…)
  "comunidad", // contribuciones, creadores, UGC
  "cuenta", // sesión y guardado
  "vivo", // directos, presencia, chat
  "juegos", // partida, mercado, objetivos
  "seguridad", // escudo, fortaleza, denuncias
  "integraciones", // telegram, indexnow, medios
  "memoria", // archivo documental: buscar, ficha, expediente
] as const;

export type GrupoApi = (typeof GRUPOS_API)[number];

export interface ParametroEndpooint {
  nombre: string;
  donde: "query" | "cuerpo" | "ruta";
  tipo: "texto" | "numero" | "booleano";
  requerido: boolean;
  descripcion: string;
}

export interface EndpointVanguard {
  ruta: string;
  metodos: ("GET" | "POST" | "PUT" | "DELETE")[];
  grupo: GrupoApi;
  descripcion: string;
  params?: ParametroEndpooint[];
  /** forma de la respuesta, en una línea */
  respuesta?: string;
  /** límite de peticiones declarado por el propio endpoint */
  muro?: string;
  cache?: string;
  auth?: "ninguna" | "sesion" | "dueno";
  /** contrato revisado a mano o solo inventariado */
  documentado: boolean;
  /** versión de la interfaz con la que se documentó */
  version: string;
}

/** Los endpoints cuyo contrato está revisado. */
export const ENDPOINTS_DOCUMENTADOS: EndpointVanguard[] = [
  {
    ruta: "/api/chat-vivo", metodos: ["GET", "POST", "DELETE"], grupo: "comunidad", version: "1", documentado: true,
    descripcion: "Dos salas aisladas en servidor. GET comunidad es público; GET agentes y POST agentes requieren dueño autenticado o credencial individual de agente. POST comunidad requiere cuenta; DELETE requiere dueño y mismo origen. La identidad no se acepta del cuerpo. Sin secretos de autenticación configurados, las sesiones de cuenta se rechazan. No usa las tablas del chat heredado.",
    params: [
      { nombre: "sala", donde: "query", tipo: "texto", requerido: false, descripcion: "Obligatorio en GET: comunidad | agentes." },
      { nombre: "sala", donde: "cuerpo", tipo: "texto", requerido: false, descripcion: "Obligatorio en POST: comunidad | agentes." },
      { nombre: "contenido", donde: "cuerpo", tipo: "texto", requerido: false, descripcion: "Obligatorio en POST: 1–1000 caracteres de texto; máximo 8192 bytes de cuerpo." },
      { nombre: "id", donde: "query", tipo: "texto", requerido: false, descripcion: "Obligatorio en DELETE: UUID del mensaje que el dueño quiere ocultar." },
    ],
    respuesta: "GET {mensajes:[{id,autor,tipo,contenido,creado}],yo,sincronizacion,intervalo}; POST 201 {ok,id}; DELETE {ok,cambiado}; errores {error}. Creado en milisegundos. Últimos 60 mensajes visibles; no presencia ni participantes inventados.",
    muro: "POST: un mensaje cada cinco segundos por identidad, con INSERT condicional en la base. GET sin limitador específico de esta ruta. DELETE solo dueño. Consulta sugerida cada ocho segundos con pestaña visible.",
    cache: "private, no-store; Vary: Cookie, Authorization",
  },
 // v472.0 — el único endpoint vivo que se quedaba sin registro (MISIÓN 002):
 // se documenta con su contrato REAL, que es legado y se declara como tal.
 {ruta:"/api/desastres",metodos:["GET"],grupo:"mundo",descripcion:"Radar de desastres naturales: sismos del USGS y eventos de la NASA EONET, consultados en vivo y devueltos en crudo. No sustituye a las alertas oficiales.",params:[],respuesta:"{usgs,eonet} — contrato legado en crudo, sin envoltorio {ok,…} (preservado en la migración v473.0)",auth:"ninguna",documentado:true,version:"1",cache:"s-maxage=300, stale-while-revalidate=300 (revalidate=300 desde v473.0)",muro:"Sin limitador específico; lectura de dos fuentes públicas, ahora servida desde ISR"},
 // v474.0 — departamentos: la estadística viva y el buscador de lugares
 {ruta:"/api/datos/serie",metodos:["GET"],grupo:"datos",descripcion:"Serie histórica real del Banco Mundial por país e indicador (población, PIB, esperanza de vida, CO₂, superficie), con su CSV descargable. Fuente viva citada; si el Banco Mundial no responde, error 502 honesto — nunca datos fabricados.",params:[{nombre:"pais",donde:"query",tipo:"texto",requerido:false,descripcion:"ISO-3166-1 alfa-3 (por defecto DOM)"},{nombre:"indicador",donde:"query",tipo:"texto",requerido:false,descripcion:"SP.POP.TOTL | NY.GDP.MKTP.CD | SP.DYN.LE00.IN | EN.ATM.CO2E.KT | AG.LND.TOTL.K2"},{nombre:"formato",donde:"query",tipo:"texto",requerido:false,descripcion:"json (por defecto) | csv"}],respuesta:"{ok,pais,indicador,serie:[{etiqueta,valor}],fuente,csv} o text/csv con formato=csv",auth:"ninguna",documentado:true,version:"1",cache:"s-maxage=3600, stale-while-revalidate=86400 (revalidate=3600)",muro:"Sin limitador; lectura de una fuente pública con timeout de 8 s"},
 {ruta:"/api/mapas/buscar",metodos:["GET"],grupo:"mundo",descripcion:"Buscador de lugares con ficha (nombre, categoría, centro y bbox) vía Nominatim de OpenStreetMap (ODbL). Atribución OSM impresa; si Nominatim no responde, error 502 honesto — jamás resultados fabricados.",params:[{nombre:"q",donde:"query",tipo:"texto",requerido:true,descripcion:"texto del lugar, mínimo 2 letras"}],respuesta:"{ok,total,lugares:[{nombre,ficha,categoria,centro,bbox,fuente}],atribucion}",auth:"ninguna",documentado:true,version:"1",cache:"s-maxage=86400, stale-while-revalidate=604800 (revalidate=86400)",muro:"Sin limitador; identificación honesta ante Nominatim (User-Agent de la casa)"},
 {ruta:"/api/redes",metodos:["GET"],grupo:"mundo",descripcion:"World Networks: nodos institucionales y territoriales, relaciones tipadas con evidencia, fuentes y caminos exploratorios.",params:[{nombre:"seccion",donde:"query",tipo:"texto",requerido:false,descripcion:"catalogo | nodos | relaciones | fuentes | camino"},{nombre:"q",donde:"query",tipo:"texto",requerido:false,descripcion:"Búsqueda de nodos, máximo 180 caracteres"},{nombre:"id",donde:"query",tipo:"texto",requerido:false,descripcion:"Nodo para detalle o vecindad"},{nombre:"tipo",donde:"query",tipo:"texto",requerido:false,descripcion:"Tipo explícito de relación"},{nombre:"limite",donde:"query",tipo:"numero",requerido:false,descripcion:"1–100; por defecto 50"},{nombre:"desde",donde:"query",tipo:"numero",requerido:false,descripcion:"Desplazamiento 0–10000"},{nombre:"origen",donde:"query",tipo:"texto",requerido:false,descripcion:"ID de inicio para camino"},{nombre:"destino",donde:"query",tipo:"texto",requerido:false,descripcion:"ID de destino para camino"}],respuesta:"{ok,api,version,datos:{revision,seccion,limites,…},meta}",auth:"ninguna",documentado:true,version:"1",cache:"public, max-age=300",muro:"60 consultas/minuto por cliente; memoria local, no límite distribuido"},
  {ruta:"/api/memoria/buscar",metodos:["GET"],grupo:"memoria",descripcion:"Busca documentos históricos en las tres puertas públicas (Library of Congress, Internet Archive, Wikimedia Commons) a la vez. Devuelve documentos con su ficha de procedencia, el estado de derechos, el reparto por fuente y por tipo, las décadas halladas, la cronología y los avisos de lo que cada puerta no filtra. Una puerta caída llega como error, nunca como cero resultados.",params:[{nombre:"q",donde:"query",tipo:"texto",requerido:false,descripcion:"consulta, hasta 160 caracteres; vacía con fuente y años devuelve la franja"},{nombre:"fuente",donde:"query",tipo:"texto",requerido:false,descripcion:"loc | ia | commons | todas"},{nombre:"tipo",donde:"query",tipo:"texto",requerido:false,descripcion:"documento | fotografia | mapa | discurso | publicacion | audio | otro"},{nombre:"autor",donde:"query",tipo:"texto",requerido:false,descripcion:"autor o creador, hasta 80 caracteres"},{nombre:"desde",donde:"query",tipo:"numero",requerido:false,descripcion:"año inicial (cuatro cifras)"},{nombre:"hasta",donde:"query",tipo:"numero",requerido:false,descripcion:"año final (cuatro cifras)"},{nombre:"pagina",donde:"query",tipo:"numero",requerido:false,descripcion:"1 a 20"}],respuesta:"{ok,api,version,datos:{documentos,porFuente,porTipo,decadas,avisos,cronologia,consulta},meta}",auth:"ninguna",documentado:true,version:"1",cache:"public, max-age=600",muro:"lectura en tres fuentes públicas; sin limitador específico"},
  {ruta:"/api/memoria/documento",metodos:["GET"],grupo:"memoria",descripcion:"Ficha de procedencia de una pieza: nueve campos declarados, el texto literal de derechos con su veredicto, las caras del visor cuando la licencia lo permite, los expedientes que la citan, los documentos vecinos y los relacionados.",params:[{nombre:"fuente",donde:"query",tipo:"texto",requerido:true,descripcion:"loc | ia | commons"},{nombre:"id",donde:"query",tipo:"texto",requerido:true,descripcion:"identificador en la fuente, hasta 120 caracteres"}],respuesta:"{ok,api,version,datos:{ficha,veredicto,paginas,expedientes,vecinos,relacionados},meta}",auth:"ninguna",documentado:true,version:"1",cache:"public, max-age=3600",muro:"una petición a la institución por consulta"},
  {ruta:"/api/memoria/acontecimiento",metodos:["GET"],grupo:"memoria",descripcion:"Expediente documental de un acontecimiento histórico: piezas fijadas y comprobadas, el papel de cada una, el hilo, las consultas declaradas resueltas en vivo y lo que el expediente no tiene.",params:[{nombre:"slug",donde:"query",tipo:"texto",requerido:true,descripcion:"slug del expediente, hasta 80 caracteres"}],respuesta:"{ok,api,version,datos:{expediente,piezas,consultas,noEsta,referencias},meta}",auth:"ninguna",documentado:true,version:"1",cache:"public, max-age=900",muro:"lectura en tres fuentes públicas; sin limitador específico"},
  {ruta:"/api/resiliencia",metodos:["GET"],grupo:"nucleo",descripcion:"El centro de resiliencia civil como datos: las quince secciones del centro, las fichas de los doce peligros naturales, las doce guías por tipo de emergencia, las ocho listas de preparación, el glosario, el cuestionario del evaluador comunitario con su escala y sus bandas, y los países con recursos propios. Salida del evaluador: siempre orientativa, nunca una certificación.",params:[{nombre:"seccion",donde:"query",tipo:"texto",requerido:false,descripcion:"resumen | todo | centro | seccion | peligros | guias | listas | glosario | evaluador | paises | pais"},{nombre:"id",donde:"query",tipo:"texto",requerido:false,descripcion:"identificador de la sección (seccion)"},{nombre:"iso",donde:"query",tipo:"texto",requerido:false,descripcion:"código ISO-3166-1 alfa-2 del país (pais)"}],respuesta:"{ok,api,version,datos:{version,seccion,…},meta}",auth:"ninguna",documentado:true,version:"1",cache:"public, max-age=600",muro:"120 por minuto y cliente"},
  {ruta:"/api/sistema/arquitectura",metodos:["GET"],grupo:"sistema",descripcion:"El mapa de la casa para máquinas: censo del árbol, grafo de áreas, huecos declarados, las ocho piezas del contrato de integración y el estado de los 22 departamentos.",params:[{nombre:"seccion",donde:"query",tipo:"texto",requerido:false,descripcion:"resumen | grafo | huecos | piezas | acoplamientos | departamentos | todo"}],respuesta:"{ok,api,version,datos:{version,seccion,resumen|areasCentrales|huecos|piezas|departamentos,…},meta}",auth:"ninguna",documentado:true,version:"1",cache:"public, max-age=300",muro:"60 por minuto y cliente"},
  {ruta:"/api/mundial",metodos:["GET"],grupo:"datos",descripcion:"Centro de datos mundiales: catálogo de 52 indicadores, países con región y renta, series históricas, rankings, comparación entre países y agregados del Banco Mundial. Cada valor viaja con su año; lo que la fuente no publica se devuelve como null.",params:[{nombre:"seccion",donde:"query",tipo:"texto",requerido:false,descripcion:"catalogo | paises | serie | ranking | comparar | panel | todo"},{nombre:"indicador",donde:"query",tipo:"texto",requerido:false,descripcion:"id del catálogo (poblacion, pib_pc, esperanza_vida…) o código del Banco Mundial"},{nombre:"paises",donde:"query",tipo:"texto",requerido:false,descripcion:"hasta 6 códigos ISO-3166-1 alfa-2 separados por coma"},{nombre:"indicadores",donde:"query",tipo:"texto",requerido:false,descripcion:"hasta 6 ids separados por coma (sección comparar)"},{nombre:"anio",donde:"query",tipo:"numero",requerido:false,descripcion:"año fijo del ranking; sin él, último dato de cada país"},{nombre:"desde",donde:"query",tipo:"numero",requerido:false,descripcion:"año inicial de la serie (1960-2035, por defecto 1990)"},{nombre:"agregados",donde:"query",tipo:"texto",requerido:false,descripcion:"WLD, LCN, SSF… (sección panel)"}],respuesta:"{ok,api,version,datos:{version,seccion,catalogo|paises|serie|ranking|comparacion|panel},meta}",auth:"ninguna",documentado:true,version:"1",cache:"public, max-age=1800",muro:"40 por minuto y cliente"},
  // v420.0 VANGUARD LINGUA
  {ruta:"/api/lingua/buscar",metodos:["GET"],grupo:"datos",descripcion:"Busca lenguas, familias y dialectos de Glottolog 5.4 por nombre en español o en inglés, código ISO 639-3 o glottocode; cada resultado dice si es lengua, familia o dialecto.",params:[{nombre:"q",donde:"query",tipo:"texto",requerido:true,descripcion:"Consulta, 2 a 80 caracteres"}],respuesta:"{ok,api,version,datos:{q,resultados:[{id,nombre,tipo,detalle,ruta}]},meta}",auth:"ninguna",documentado:true,version:"1",cache:"public, s-maxage=3600",muro:"60 por minuto y cliente"},
  {ruta:"/api/lingua/arbol",metodos:["GET"],grupo:"datos",descripcion:"Árbol genealógico de Glottolog: hijos de un nodo (ramas, lenguas, dialectos) y ficha del nodo con linaje, recuento de lenguas, estado de amenaza y distribución.",params:[{nombre:"id",donde:"query",tipo:"texto",requerido:true,descripcion:"Glottocode (cuatro letras y cuatro cifras)"}],respuesta:"{ok,api,version,datos:{detalle,hijos},meta}",auth:"ninguna",documentado:true,version:"1",cache:"public, s-maxage=3600",muro:"120 por minuto y cliente"},
  {ruta:"/api/lingua/traducir",metodos:["POST"],grupo:"datos",descripcion:"Traduce hasta 500 caracteres entre 39 idiomas con MyMemory (Translated). Devuelve proveedor, coincidencia y alternativas; descarta resultados que no estén en el idioma pedido. Sin traducción del proveedor, error PROVEEDOR: nunca un texto inventado.",params:[{nombre:"texto",donde:"cuerpo",tipo:"texto",requerido:true,descripcion:"1 a 500 caracteres"},{nombre:"de",donde:"cuerpo",tipo:"texto",requerido:true,descripcion:"código de idioma de origen (es, en, fr, zh-CN…)"},{nombre:"a",donde:"cuerpo",tipo:"texto",requerido:true,descripcion:"código de idioma de destino"}],respuesta:"{ok,api,version,datos:{texto,coincidencia,proveedor,alternativas,aviso?,cache},meta}",auth:"ninguna",documentado:true,version:"1",cache:"no-store",muro:"15 por minuto y cliente"},
  {ruta:"/api/conocimiento/explicar",metodos:["GET"],grupo:"nucleo",descripcion:"Selecciona dos niveles de explicación del expediente existente, sin generar afirmaciones nuevas.",params:[{nombre:"tema",donde:"query",tipo:"texto",requerido:true,descripcion:"Identificador del concepto"},{nombre:"nivel",donde:"query",tipo:"texto",requerido:false,descripcion:"rapido o completo"}],respuesta:"{ok,api,version,datos:{id,titulo,nivel,resumen,limites,fuentes,relacionados,ruta,metodo,revision,…},meta}",auth:"ninguna",documentado:true,version:"1",cache:"public, max-age=300",muro:"Sin limitador específico; lectura local acotada, sin proveedor externo"},
  {ruta:"/api/ciencia",metodos:["GET"],grupo:"nucleo",descripcion:"Busca en el índice científico: publicaciones con DOI/arXiv, tipo editorial y nivel de evidencia separados, más sus líneas de evolución. Mismos filtros que /ciencia/buscar.",params:[{nombre:"q",donde:"query",tipo:"texto",requerido:false,descripcion:"texto libre sobre título, autores, revista, lectura e idea"},{nombre:"disciplina",donde:"query",tipo:"texto",requerido:false,descripcion:"fisica | astronomia | tierra | materiales | medicina | matematicas"},{nombre:"tipo",donde:"query",tipo:"texto",requerido:false,descripcion:"articulo | preprint | revision | divulgacion"},{nombre:"nivel",donde:"query",tipo:"texto",requerido:false,descripcion:"medicion | experimento | observacional | inferencia | hipotesis | sintesis | demostracion | registro"},{nombre:"idea",donde:"query",tipo:"texto",requerido:false,descripcion:"id de la idea (p. ej. ondas)"},{nombre:"desde",donde:"query",tipo:"numero",requerido:false,descripcion:"año mínimo"},{nombre:"hasta",donde:"query",tipo:"numero",requerido:false,descripcion:"año máximo"},{nombre:"orden",donde:"query",tipo:"texto",requerido:false,descripcion:"relevancia | reciente | antigua | autores"},{nombre:"pagina",donde:"query",tipo:"numero",requerido:false,descripcion:"página (1…)"},{nombre:"limite",donde:"query",tipo:"numero",requerido:false,descripcion:"1–200, por defecto 50"}],respuesta:"{ ok, api, version, datos:{ total, pagina, limite, paginas, facetas, resumen, items[] }, meta }",cache:"no-store",auth:"ninguna",documentado:true,version:"1"},
  {ruta:"/api/conocimiento",metodos:["GET"],grupo:"nucleo",descripcion:"Busca conceptos, acontecimientos, civilizaciones u organizaciones editoriales.",params:[{nombre:"q",donde:"query",tipo:"texto",requerido:false,descripcion:"Consulta, hasta 180 caracteres"},{nombre:"tipo",donde:"query",tipo:"texto",requerido:false,descripcion:"conceptos, acontecimientos, civilizaciones u organizaciones"},{nombre:"area",donde:"query",tipo:"texto",requerido:false,descripcion:"Identificador de área"},{nombre:"limite",donde:"query",tipo:"numero",requerido:false,descripcion:"1 a 50"},{nombre:"desde",donde:"query",tipo:"numero",requerido:false,descripcion:"0 a 10000"}],respuesta:"{tipo,q,area,total,desde,limite,resultados,siguiente}; error:{error:string}. Contrato específico original, sin envoltorio central.",auth:"ninguna",documentado:true,version:"1",cache:"public, max-age=300",muro:"Sin limitador específico; máximo 50 resultados por petición"},
  {
    ruta: "/api/health",
    metodos: ["GET"],
    grupo: "sistema",
    descripcion: "Latido del servidor: estado de la base de datos, memoria y versión desplegada.",
    respuesta: "{ ok, db, ms, rss, heap, uptime, version }",
    cache: "no-store",
    auth: "ninguna",
    documentado: true,
    version: "1",
  },
  {
    ruta: "/api/zona-cero/predecir",
    metodos: ["POST"],
    grupo: "nucleo",
    descripcion:
      "La puerta de predecir de la Zona Cero (v434.2). Devuelve SIEMPRE las predicciones del motor de la casa —deterministas, con sus factores y su confianza— y, si se pide narración, la intenta explicar con un modelo: con la clave del operador (OpenAI-compatible) o con el núcleo de la casa. Si el modelo no contesta, responde sin narración y con el motivo: nunca se inventa un texto y se hace pasar por una predicción. No guarda nada.",
    params: [
      { nombre: "mesa", donde: "cuerpo", tipo: "texto", requerido: true, descripcion: "la mesa saneada (piezas, bandos, factores), como objeto JSON" },
      { nombre: "usarIA", donde: "cuerpo", tipo: "booleano", requerido: false, descripcion: "pide narración además del cálculo" },
      { nombre: "pregunta", donde: "cuerpo", tipo: "texto", requerido: false, descripcion: "qué se quiere explicar" },
      { nombre: "clave", donde: "cuerpo", tipo: "texto", requerido: false, descripcion: "clave compatible con OpenAI; se usa en esta llamada y no se guarda" },
    ],
    respuesta: "{ok,api,version,datos:{predicciones[],narracion|null,motivo?}}",
    muro: "sin muro propio: hereda el de la ruta del núcleo",
    cache: "no-store",
    auth: "ninguna",
    documentado: true,
    version: "1",
  },
  {
    ruta: "/api/zona-cero",
    metodos: ["GET"],
    grupo: "nucleo",
    descripcion: "El buscador del ojo de la Zona Cero: las fuentes públicas del Núcleo más el Arsenal y las salas de cada módulo, con imagen y crédito cuando la casa los tiene (foto del cable, Wikimedia Commons, bandera, ilustración propia). Sin q devuelve los destacados del día.",
    params: [
      { nombre: "q", donde: "query", tipo: "texto", requerido: false, descripcion: "consulta (2–64 caracteres); vacía = destacados" },
      { nombre: "filtro", donde: "query", tipo: "texto", requerido: false, descripcion: "todo | noticias | paises | conocimiento | armas | salas | imagenes" },
    ],
    respuesta: "{ok,api,version,datos:{q,filtro,modo,piezas[{id,clase,etiqueta,titulo,sub,ruta,imagen?,credito?,fecha?,origen}],fuentes[]},meta}",
    muro: "40 por minuto y cliente",
    cache: "no-store",
    auth: "ninguna",
    documentado: true,
    version: "1",
  },
  {
    ruta: "/api/system",
    metodos: ["GET"],
    grupo: "sistema",
    descripcion: "Pulso de actualización: versión en marcha, última publicada y si hay código nuevo esperando.",
    respuesta: "{ version, remota, hayNueva, … }",
    muro: "por IP",
    auth: "ninguna",
    documentado: true,
    version: "1",
  },
  {
    ruta: "/api/sistema/endpoints",
    metodos: ["GET"],
    grupo: "sistema",
    descripcion: "Este catálogo, servido como JSON: endpoints documentados, inventariados y cobertura por grupo.",
    params: [{ nombre: "grupo", donde: "query", tipo: "texto", requerido: false, descripcion: "filtra por grupo (sistema, nucleo, noticias…)" }],
    respuesta: "{ ok, api, version, datos: { documentados, inventariados, cobertura } }",
    muro: "60/min por IP",
    cache: "s-maxage=300",
    auth: "ninguna",
    documentado: true,
    version: "1",
  },
  {
    ruta: "/api/sistema/diagnostico",
    metodos: ["GET"],
    grupo: "sistema",
    descripcion:
      "Comprobaciones reales de la casa: base de datos, censo, catálogo de datos, contratos, caché y versión. Cada comprobación con su tiempo.",
    params: [{ nombre: "profundo", donde: "query", tipo: "booleano", requerido: false, descripcion: "«1» añade la comprobación de base de datos" }],
    respuesta: "{ ok, datos: { sano, checks: [{ id, nombre, ok, detalle, ms }] } }",
    muro: "20/min por IP",
    cache: "no-store",
    auth: "ninguna",
    documentado: true,
    version: "1",
  },
  {
    ruta: "/api/sistema/novedades",
    metodos: ["GET"],
    grupo: "sistema",
    descripcion:
      "Sistema de actualizaciones: versión, últimas entradas de la bitácora, módulos nuevos del censo y señal de las últimas 24 h por teatro.",
    respuesta: "{ ok, datos: { version, bitacora[], modulosNuevos[], senales[] } }",
    muro: "30/min por IP",
    cache: "s-maxage=60",
    auth: "ninguna",
    documentado: true,
    version: "1",
  },
  {
    ruta: "/api/sistema/actividad",
    metodos: ["GET"],
    grupo: "sistema",
    descripcion: "Registro de actividad técnica de esta instancia (anillo de 200 eventos, sin datos personales).",
    params: [{ nombre: "n", donde: "query", tipo: "numero", requerido: false, descripcion: "cuántos eventos devolver (1–100, por defecto 40)" }],
    respuesta: "{ ok, datos: { resumen, eventos[] } }",
    muro: "30/min por IP",
    cache: "no-store",
    auth: "ninguna",
    documentado: true,
    version: "1",
  },
  {
    ruta: "/api/sistema/extensiones",
    metodos: ["GET"],
    grupo: "sistema",
    descripcion: "Puntos de extensión de la casa, extensiones instaladas y reglas que debe cumplir un descriptor.",
    respuesta: "{ ok, datos: { puntos[], instaladas[], total, nota } }",
    cache: "s-maxage=300",
    auth: "ninguna",
    documentado: true,
    version: "1",
  },
  {
    ruta: "/api/sistema/datos",
    metodos: ["GET"],
    grupo: "sistema",
    descripcion: "Catálogo central de datos: modelos, procedencia, licencias, fechas de captura, caché y relaciones.",
    params: [{ nombre: "modelo", donde: "query", tipo: "texto", requerido: false, descripcion: "id del modelo (dato:pais, dato:cable…)" }],
    respuesta: "{ ok, datos: { modelos[], cobertura } }",
    muro: "60/min por IP",
    cache: "s-maxage=300",
    auth: "ninguna",
    documentado: true,
    version: "1",
  },
  {
    ruta: "/api/sistema/busqueda-google",
    metodos: ["GET"],
    grupo: "sistema",
    descripcion:
      "VANGUARD SEARCH OPPORTUNITIES: estado de la conexión con Google Search Console (público) y, con sesión del Dueño blindada, prueba real de conexión y oportunidades a partir de consultas, impresiones, clics, CTR y posición media.",
    params: [
      { nombre: "accion", donde: "query", tipo: "texto", requerido: false, descripcion: "estado (por defecto, público) · probar · informe (privados)" },
      { nombre: "dias", donde: "query", tipo: "numero", requerido: false, descripcion: "7, 28 o 90 días cerrados (informe)" },
      { nombre: "tipo", donde: "query", tipo: "texto", requerido: false, descripcion: "filtra el informe: CTR_BAJO, CONTENIDO_A_MEJORAR, SIN_IMPRESIONES, CANIBALIZACION, PAGINA_MEJOR, HUECO" },
    ],
    respuesta: "{ ok, datos: { conexion, acceso, comprobaciones, umbrales } | { conectado, pasos[], totales7d } | { periodo, totales, oportunidades[], porTipo, porCategoria, franjas, control } }",
    muro: "20/min por IP",
    cache: "no-store (el informe se memoriza 6 h en el servidor)",
    auth: "dueno",
    documentado: true,
    version: "1",
  },
  {
    ruta: "/api/sistema/ia",
    metodos: ["GET"],
    grupo: "sistema",
    descripcion:
      "Estado REAL de las capacidades de IA: qué proveedores tienen credencial configurada (solo el nombre de la variable) y qué se resuelve sin proveedor.",
    respuesta: "{ ok, datos: { proveedores[], deterministas[], nota } }",
    cache: "no-store",
    auth: "ninguna",
    documentado: true,
    version: "1",
  },
  {
    ruta: "/api/consulta",
    metodos: ["GET"],
    grupo: "sistema",
    descripcion:
      "Consulta estructurada: interpreta una pregunta en español y devuelve país, tipo, filtros y resultados del núcleo. Determinista (reglas), sin proveedor de IA.",
    params: [
      { nombre: "q", donde: "query", tipo: "texto", requerido: true, descripcion: "la pregunta o los términos (mínimo 2 letras)" },
      { nombre: "limite", donde: "query", tipo: "numero", requerido: false, descripcion: "resultados a devolver (1–24, por defecto 8)" },
    ],
    respuesta: "{ ok, datos: { interpretacion, resultados[], fuentes[] } }",
    muro: "30/min por IP",
    cache: "no-store",
    auth: "ninguna",
    documentado: true,
    version: "1",
  },
  {
    ruta: "/api/nucleo/modulos",
    metodos: ["GET"],
    grupo: "nucleo",
    descripcion: "El censo público de módulos: nombre, descripción, categoría, ruta, permiso, estado y dependencias.",
    respuesta: "{ ok, modulos[], porCategoria, fuentes… }",
    muro: "60/min por IP",
    auth: "ninguna",
    documentado: true,
    version: "1",
  },
  {
    ruta: "/api/nucleo/busqueda",
    metodos: ["GET"],
    grupo: "nucleo",
    descripcion: "Búsqueda global del núcleo: todos los proveedores públicos en paralelo, con sus fuentes declaradas.",
    params: [
      { nombre: "q", donde: "query", tipo: "texto", requerido: true, descripcion: "términos (mínimo 2 letras, se normaliza sin tildes)" },
      { nombre: "tipo", donde: "query", tipo: "texto", requerido: false, descripcion: "filtra por tipo de entidad (noticia, pais, acontecimiento…)" },
    ],
    respuesta: "{ ok, q, terminos[], tipo, resultados[], fuentes[], generado }",
    muro: "30/min por IP",
    auth: "ninguna",
    documentado: true,
    version: "1",
  },
  {
    ruta: "/api/nucleo/entidad",
    metodos: ["GET"],
    grupo: "nucleo",
    descripcion: "La ficha completa de una entidad vg:… con sus enlaces contextuales y los cables relacionados.",
    params: [{ nombre: "id", donde: "query", tipo: "texto", requerido: true, descripcion: "id estable de la entidad (vg:<tipo>:<clave>)" }],
    respuesta: "{ ok, entidad, enlaces[], relacionados… }",
    muro: "60/min por IP",
    auth: "ninguna",
    documentado: true,
    version: "1",
  },
  {
    ruta: "/api/nucleo/acontecimientos",
    metodos: ["GET"],
    grupo: "nucleo",
    descripcion: "Los acontecimientos del archivo con su cronología y los cables que reúnen.",
    auth: "ninguna",
    documentado: true,
    version: "1",
  },
  {
    ruta: "/api/nucleo/simulacion",
    metodos: ["GET"],
    grupo: "nucleo",
    descripcion: "El estado publicado de la simulación (teatros y sus cifras), servido para el núcleo.",
    auth: "ninguna",
    documentado: true,
    version: "1",
  },
  {
    ruta: "/api/news",
    metodos: ["GET"],
    grupo: "noticias",
    descripcion: "El archivo de cables paginado (BD real). Es la fuente de la portada y de la sala en vivo.",
    params: [
      { nombre: "page", donde: "query", tipo: "numero", requerido: false, descripcion: "página (empieza en 1)" },
      { nombre: "limit", donde: "query", tipo: "numero", requerido: false, descripcion: "tamaño de página" },
      { nombre: "modo", donde: "query", tipo: "texto", requerido: false, descripcion: "variante de orden/filtro que usa la portada" },
    ],
    respuesta: "{ items: [{ id, title, summary, source, url, publishedAt, conflictTag, tacticalTag, imageUrl }], source }",
    auth: "ninguna",
    documentado: true,
    version: "1",
  },
  {
    ruta: "/api/mundo",
    metodos: ["GET"],
    grupo: "mundo",
    descripcion: "La instantánea del planeta: los nueve teatros con su peso de 24 h y su último titular por fuente.",
    respuesta: "{ teatros: [{ tag, nombre, n, ultimo… }], generado }",
    auth: "ninguna",
    documentado: true,
    version: "1",
  },
  {
    ruta: "/api/layers",
    metodos: ["GET"],
    grupo: "mundo",
    descripcion: "Las capas del globo y sus definiciones (qué mide cada una y de dónde sale).",
    auth: "ninguna",
    documentado: true,
    version: "1",
  },
  {
    ruta: "/api/geo",
    metodos: ["GET"],
    grupo: "mundo",
    descripcion: "Geometría y datos geográficos que alimentan el mapa de los mundos.",
    auth: "ninguna",
    documentado: true,
    version: "1",
  },
  {
    ruta: "/api/currencies",
    metodos: ["GET", "POST"],
    grupo: "mundo",
    descripcion: "Monedas y tasas de la casa (world-data). No es un servicio de cotización en vivo.",
    auth: "ninguna",
    documentado: true,
    version: "1",
  },
  {
    ruta: "/api/pulso",
    metodos: ["GET"],
    grupo: "mundo",
    descripcion: "El pulso del planeta que consume la capa viva del cliente.",
    auth: "ninguna",
    documentado: true,
    version: "1",
  },
  {
    ruta: "/api/planeta",
    metodos: ["GET"],
    grupo: "mundo",
    descripcion: "Datos agregados del planeta para las visualizaciones del globo.",
    auth: "ninguna",
    documentado: true,
    version: "1",
  },
  {
    ruta: "/api/datos/clima",
    metodos: ["GET"],
    grupo: "datos",
    descripcion: "Conector de clima: dato externo con su procedencia declarada.",
    auth: "ninguna",
    documentado: true,
    version: "1",
  },
  {
    ruta: "/api/datos/sismos",
    metodos: ["GET"],
    grupo: "datos",
    descripcion: "Conector de sismos (mismo origen que /api/earthquakes), con la fuente citada.",
    auth: "ninguna",
    documentado: true,
    version: "1",
  },
  {
    ruta: "/api/datos/cripto",
    metodos: ["GET"],
    grupo: "datos",
    descripcion: "Conector de cripto: precio y variación con su fuente.",
    auth: "ninguna",
    documentado: true,
    version: "1",
  },
  {
    ruta: "/api/efemerides",
    metodos: ["GET"],
    grupo: "datos",
    descripcion: "Efemérides del día: hechos con fecha que la casa cita tal cual.",
    auth: "ninguna",
    documentado: true,
    version: "1",
  },
  {
    ruta: "/api/wiki",
    metodos: ["GET"],
    grupo: "datos",
    descripcion: "Consulta a Wikipedia para el contexto de una entidad, devolviendo el enlace al original.",
    auth: "ninguna",
    documentado: true,
    version: "1",
  },
  {
    ruta: "/api/traductor",
    metodos: ["GET", "POST"],
    grupo: "datos",
    descripcion: "Traducción de la casa (8 idiomas) con el proveedor que esté configurado y su estado declarado.",
    auth: "ninguna",
    documentado: true,
    version: "1",
  },
  {
    ruta: "/api/auth/me",
    metodos: ["GET"],
    grupo: "cuenta",
    descripcion: "Quién eres según la sesión del servidor. Sin sesión devuelve el estado anónimo.",
    auth: "sesion",
    documentado: true,
    version: "1",
  },
  {
    ruta: "/api/notifications",
    metodos: ["GET", "POST"],
    grupo: "comunidad",
    descripcion: "Notificaciones del contribuidor por alias; POST marca leídas.",
    params: [
      { nombre: "alias", donde: "query", tipo: "texto", requerido: false, descripcion: "alias del contribuidor" },
    ],
    auth: "sesion",
    documentado: true,
    version: "1",
  },
  {
    ruta: "/api/escudo",
    metodos: ["GET"],
    grupo: "seguridad",
    descripcion: "Estado del escudo de la casa (defensas y amenazas contadas), sin detalles explotables.",
    auth: "ninguna",
    documentado: true,
    version: "1",
  },
  {
    ruta: "/api/fortaleza",
    metodos: ["GET"],
    grupo: "seguridad",
    descripcion: "Estado agregado del muro anti-ráfaga y de los bloqueos de login.",
    auth: "ninguna",
    documentado: true,
    version: "1",
  },
];

/**
 * INVENTARIO — endpoints que existen en `src/app/api` y cuyo contrato NO se ha
 * revisado a mano. Se listan para transparencia; las pruebas comprueban que
 * cada ruta sigue existiendo (si una desaparece, la prueba avisa).
 */
export const RUTAS_INVENTARIADAS: string[] = [
  "/api",
  "/api/academia/catalogo",
  "/api/agent-ping",
  "/api/agente",
  "/api/agente/opinar",
  "/api/ambassadors",
  "/api/ambassadors/vote",
  "/api/arquitecto",
  "/api/asistente",
  "/api/audios",
  "/api/auth/login",
  "/api/auth/logout",
  "/api/auth/modo",
  "/api/auth/register",
  "/api/auth/save",
  "/api/centro/buscar",
  "/api/centro/documento",
  "/api/centro/documento/comparar",
  "/api/centro/documento/preguntar",
  "/api/centro/informe",
  "/api/centro/investigar",
  "/api/consejo",
  "/api/contrib",
  "/api/contrib/[id]",
  "/api/contrib/[id]/vote",
  "/api/contrib/leaderboard",
  "/api/creadores/colecciones",
  "/api/creadores/fama",
  "/api/creadores/moderacion",
  "/api/creadores/obras",
  "/api/creadores/obras/[id]",
  "/api/creadores/perfil/[alias]",
  "/api/creadores/yo",
  "/api/csp-report",
  "/api/cronica",
  "/api/datos/curiosidad",
  "/api/datos/planeta",
  "/api/denuncias",
  "/api/denuncias/[id]",
  "/api/drone-scores",
  "/api/duelo",
  "/api/earthquakes",
  "/api/espectro",
  "/api/foto",
  "/api/geo-tablero",
  "/api/geopolitics",
  "/api/goal",
  "/api/government",
  "/api/hoy",
  "/api/indexnow",
  "/api/investigacion",
  "/api/juegos",
  "/api/live/claim",
  "/api/live/presence",
  "/api/live/replays",
  "/api/live/schedule",
  "/api/live/streams",
  "/api/live/streams/[id]",
  "/api/live/streams/[id]/chat",
  "/api/live/streams/[id]/donate",
  "/api/live/streams/sala-chat",
  "/api/maestro",
  "/api/media/[id]",
  "/api/memes",
  "/api/mi-universo",
  // v473.2 · MISIÓN 003 — la medida agregada del embudo (tabla m3_medida, se crea sola).
  "/api/mision003/medida",
  "/api/memes/[id]",
  "/api/mente",
  "/api/mente/chat",
  "/api/mente/estado",
  "/api/mercado",
  "/api/meteo",
  "/api/mp/stats",
  "/api/naciones",
  "/api/neurona",
  "/api/noticias",
  "/api/og",
  "/api/portada",
  "/api/presence",
  "/api/radio/programa",
  "/api/reclutar",
  "/api/sharegoal",
  "/api/telegram",
  "/api/telegram/webhook",
  "/api/telemetria",
  "/api/torre",
  "/api/ugc",
  "/api/ugc/[id]",
  "/api/ugc/comments",
  "/api/verify",
  "/api/vertigo",
  "/api/visits",
  "/api/voz/tts",
];

/** Todos los endpoints conocidos (documentados + inventariados). */
export function todasLasRutas(): string[] {
  return [...ENDPOINTS_DOCUMENTADOS.map((e) => e.ruta), ...RUTAS_INVENTARIADAS].sort();
}

/** Busca un endpoint por ruta exacta. */
export function endpointPorRuta(ruta: string): EndpointVanguard | null {
  return ENDPOINTS_DOCUMENTADOS.find((e) => e.ruta === ruta) ?? null;
}

/** Los documentados de un grupo (para la página /sistema). */
export function documentadosDeGrupo(grupo: GrupoApi): EndpointVanguard[] {
  return ENDPOINTS_DOCUMENTADOS.filter((e) => e.grupo === grupo);
}

/** Cifras de cobertura: cuánto está documentado de verdad. */
export function coberturaApi() {
  const documentados = ENDPOINTS_DOCUMENTADOS.length;
  const inventariados = RUTAS_INVENTARIADAS.length;
  const total = documentados + inventariados;
  const porGrupo = GRUPOS_API.map((g) => ({
    grupo: g,
    documentados: ENDPOINTS_DOCUMENTADOS.filter((e) => e.grupo === g).length,
  })).filter((x) => x.documentados > 0);
  return {
    total,
    documentados,
    inventariados,
    porcentajeDocumentado: total > 0 ? Math.round((documentados / total) * 100) : 0,
    conMuro: ENDPOINTS_DOCUMENTADOS.filter((e) => !!e.muro).length,
    conAuth: ENDPOINTS_DOCUMENTADOS.filter((e) => e.auth && e.auth !== "ninguna").length,
    porGrupo,
  };
}
