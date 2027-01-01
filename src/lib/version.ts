// v431.5 UNA CASA, UNA VOZ — la voz estaba en otro lado (Cuartel) y la casa
// tenía dos mundos que no se hablaban. No se fusionan URLs (rompería 180
// páginas y sus enlaces): se fusiona la VOZ.
// ① UN SOLO ENCADENADO (src/lib/radio/usa-emision.ts): usaEmision() sostiene el
//    bloque, su silencio (pausaMs) y sus frases (onFrase). El estudio (/radio)
//    dejó de tener su copia del bucle y ahora usa la misma pieza que suena en
//    toda la casa; el bug de las pausas arreglado en un sitio ya no puede
//    quedarse sin arreglar en el otro.
// ② EL PROGRAMA SE PIDE AL SERVIDOR (/api/radio/programa?min=2|5|10|15): el
//    guion se construye donde vive el archivo (agrupar + guion, que arrastran
//    db y no pueden entrar en el navegador) y viaja en JSON con sus cifras
//    reales —cables, medios, repetidos, regiones— y caché de 5 minutos.
// ③ SUENA EN TODA LA CASA (components/radio/emisora-global.tsx, montada en el
//    layout): una píldora pequeña que emite, se calla, salta de bloque y abre
//    el programa. Se aparta sola en /radio, /voz y /vanguard2, donde la voz ya
//    es la protagonista.
// ④ DOS CARAS, UNA CASA (components/vanguard/caras.tsx): Hoy (/) · Salas
//    (/cuartel) · Radio (/radio). Un interruptor de tres posiciones, no un
//    menú paralelo: la navegación de salas sigue siendo la única.
// v420.2 WORLD NETWORKS · preserva Lingua, Cámara y Memory Archive.
// v420.1 VANGUARD MEMORY ARCHIVE — AGENTE 4 · ARCHIVO DOCUMENTAL. Encargo
// del Dueño: «construir la memoria documental de la humanidad». No otra
// enciclopedia: un archivo de consulta donde el documento original manda.
//
// ① TRES PUERTAS REALES, NO ESPEJOS: Library of Congress, Internet Archive y
//    Wikimedia Commons, cada una con su buscador, su ficha y su catálogo de
//    derechos. Europeana, UNESCO Memory of the World y National Archives
//    quedan DECLARADAS como ausentes (piden clave o no tienen API) en vez de
//    fingirse: la casa no hace scraping ni espejos.
// ② LA REGLA QUE ORDENA TODO — imagen visible ⇔ derechos declarados y
//    compatibles (dominio público, licencia abierta, sin restricciones
//    conocidas). «Derechos sin evaluar» o «uso condicionado» no se interpretan
//    a favor: la ficha se publica con su texto literal de derechos, su titular,
//    su institución y su enlace, y la imagen no se sirve.
// ③ BUSCADOR ÚNICO (/memoria/buscar): consulta viva contra las tres puertas a
//    la vez, filtros por tipo, autor, fuente y años, reparto por fuente y por
//    tipo, cronología por décadas y PAGINACIÓN en URL. Una puerta caída llega
//    como aviso con su error, nunca como cero resultados.
// ④ FICHA DE PROCEDENCIA (/memoria/documento/…): nueve campos declarados,
//    veredicto de derechos explicado, visor de caras cuando la licencia lo
//    permite, hueco razonado cuando no, y referencias cruzadas: en qué
//    expedientes se cita, qué documentos son vecinos y cuáles se relacionan.
// ⑤ EL DIFERENCIADOR — OCHO EXPEDIENTES: abrir un acontecimiento histórico y
//    encontrar sus documentos originales, el papel de cada pieza, el hilo, dos
//    consultas declaradas que traen material vivo y lo que el expediente NO
//    tiene. Cada pieza se comprobó en su institución antes de fijarla.
// ⑥ PERÍODOS Y COLECCIONES: cinco siglos (XVI–XX) explorables por documentos,
//    fotografías y mapas, y seis colecciones temáticas (mapas que abrieron el
//    mundo, fotografía de guerra, la calle y la ciudad, prensa y panfletos,
//    abolición y derechos civiles, retratos del poder). Una colección es una
//    consulta declarada, no un artículo.
// ⑦ COMPARAR VERSIONES (/memoria/comparar): dos piezas, nueve campos, las
//    diferencias marcadas — el borrador de Jefferson contra la copia firmada.
// ⑧ TRES PUERTAS DE MÁQUINA con el contrato de la casa y catálogo de API;
//    censo del árbol actualizado, módulos mod:memoria en el Núcleo y mapa del
//    sitio con las puertas indexables (las fichas y el buscador, noindex).
//    Se rebasa sobre v420.0 sin tocar LINGUA ni la Cámara: solo suma.
// v419.0 VANGUARD EARTH SYSTEM — AGENTE 2 · GEOGRAFÍA, CARTOGRAFÍA Y
// EXPLORACIÓN 3D. Encargo del Dueño: convertir la experiencia geográfica en
// uno de los sistemas más importantes de la Casa; «no quiero simplemente
// agregar otro mapa… quiero un ecosistema de exploración geográfica conectado
// con el resto de la plataforma».
//
// ① LA SALA NUEVA (/tierra): el EXPLORADOR MUNDIAL — un solo planeta con
//    cinco vistas conectadas (explorar · lugares · recorridos · comparar ·
//    historia). El globo 3D de la casa (globe.gl) y un atlas 2D sobre los
//    MISMOS polígonos de Natural Earth: la transición 2D↔3D no reinicia la
//    selección ni la capa.
// ② LAS CAPAS FÍSICAS, la deuda antigua: ríos, montañas, océanos, mares,
//    desiertos, islas y lagos (earth/hitos.ts, 70 hitos con coordenadas de
//    referencia) más las fronteras realzadas y la retícula. La capa de
//    regiones pinta 249 países con el color de su región (la tabla de la casa).
// ③ LO QUE FALTABA EN NAVEGACIÓN: del continente al país y del país a su
//    lugar. Las 249 fichas de /mundos y las 84 naciones de /atlas llevan un
//    vínculo «ver en el planeta» que vueca hasta su coordenada y enciende el
//    país (la Ida y vuelta que pide el contrato de integración).
// ④ MEDIR EL MUNDO: dos toques y la casa dice los kilómetros (haversine); el
//    último toque deja sus coordenadas escritas. Marcadores guardados por el
//    visitante (viven en su aparato). Recorridos guiados: las crónicas de
//    tierra-data convertidas en vuelo automático parada a parada.
// ⑤ COMPARADOR TERRITORIAL: dos naciones cara a cara con la misma ficha
//    (población, superficie, densidad, moneda, gasto, distancia entre centros)
//    y el mapa histórico del archivo por época.
// ⑥ BAJA POTENCIA: el presupuesto 3D de la casa decide — en un aparato ligero
//    la vista plana entra sola, los marcadores se recortan y el giro se apaga.
// ⑦ EL MOTOR, MEJORADO SIN ROMPER: globe-map-3d acepta `bordes` y `graticulas`
//    (aditivos; sin ellos, todos los paneles que ya lo usan pintan igual).
// ⑧ CONECTADO CON LO QUE YA VIVÍA: /mapas (ocho capas de datos), /mundo
//    (guerras vivas), /mundos (249 fichas), /atlas (archivo) y el panel
//    VANGUARD EARTH del cuartel (satélite espía) quedan enlazados entre sí.
//
// v418.0 VANGUARD KNOWLEDGE — AGENTE 5, director de conocimiento. Encargo del
// Dueño: que la casa sea un centro de conocimiento del mundo que no dependa
// solo de la actualidad y siga siendo útil dentro de años; «no artículos
// superficiales creados automáticamente: profundidad, calidad y referencias».
// ① LA ENCICLOPEDIA (/conocimiento/enciclopedia): 24 artículos de fondo
//    (≈ 20.000 palabras) en diez categorías — continentes (los seis y la
//    Antártida), países (monografía de la República Dominicana), geografía
//    física y humana, civilizaciones, culturas, ciencia, naturaleza, organismos
//    internacionales y recursos. Cada uno: introducción, explicación en
//    secciones, contexto histórico, ficha de datos con nota a SU fuente,
//    cronología, imágenes, bibliografía tipada, «cómo citar» y fecha de revisión.
// ② IMÁGENES DE USO PERMITIDO: 26 archivos de Wikimedia Commons (dominio
//    público, CC0, CC BY, CC BY-SA) alojados en public/enciclopedia con autor,
//    licencia y enlace de origen en cada pie (src/lib/enciclopedia/imagenes.json).
// ③ RELACIONES: temas relacionados directos e inversos («también remiten a
//    este artículo»), saltos a los 63 expedientes de /conocimiento/tema, a las
//    civilizaciones del explorador, a /organizaciones/[clave] y a /mundos/[iso].
//    La ficha de cada país (puentes-pais) lista sus artículos, la monografía
//    primero.
// ④ DESCUBRIMIENTO: portada con índice A-Z y cinco rutas guiadas, páginas por
//    categoría, búsqueda temática sin tildes que funciona sin JavaScript, y el
//    buscador central (fnt:conocimiento) mezcla artículos y expedientes en UN
//    proveedor — porOrigen se indexa por fuente y dos proveedores se pisarían.
// ⑤ REGISTRO: sitemap, llms.txt, directorio (tema «saber»), censo del Núcleo,
//    espacio Geografía, módulo Conocimiento y departamento 18.
// ⑥ GUARDIA: scripts/pruebas-enciclopedia.mjs (29 pruebas) hace cumplir el
//    contrato — ningún artículo sin fuentes primarias, sin imagen con licencia
//    permitida (<300 KB), sin fecha, huérfano o con un enlace hacia la nada.
// ════════════════════════════════════════════════════════════════
// v417.0 COMPATIBILIDAD MÓVIL — incidencia de alta prioridad: un usuario en un
// Samsung Galaxy A06 con Brave veía «la mitad de la interfaz» sin aparecer.
// Reproducido con Chromium emulando el A06 (360×740, DPR 2, UA Android Chrome,
// el mismo motor y la misma cadena que Brave) contra la casa oficial.
// ① LA CAUSA PRINCIPAL: la cinemática del estreno (vg191) se monta dentro de la
//    sala 3D, y panel-stagger/diorama/cuna/flotador llevan transform. Un
//    ancestro con transform vuelve relativo a él todo «position: fixed»: el
//    telón negro medía 29.000 px, SALTAR quedaba a −293 px (fuera de pantalla)
//    y el body se bloqueaba con overflow hidden. Ahora el cine se monta en
//    <body> por portal, y cualquier fijo que nazca dentro de la sala aplana la
//    cadena 3D mientras viva (regla :has en globals.css) — los ~30 paneles con
//    lightbox o telón quedan protegidos sin tocarlos uno a uno.
// ② LA CABECERA DE LA PORTADA (/, /sistema, /directorio, /mundos/*): «EN VIVO»
//    terminaba en x=398 en una pantalla de 360 y el overflow-x: clip la cortaba
//    por la mitad. Encoge en ≤560px; bajo 380px queda el punto rojo con su
//    etiqueta accesible.
// ③ EL HUD DEL CUARTEL: 356 px de acciones en 344 útiles — el wordmark medía 0
//    y se pisaba con las monedas. Bajo 480px queda el emblema, el icono del 3D
//    cede su sitio a la palabra y Cuenta, Búnker y Sonido pasan al menú ☰.
// ④ EL MUELLE INFERIOR: nueve flotantes en los mismos 160 px (10 solapes
//    medidos). En ≤640px cada uno tiene carril propio; radio, cofre, temporada,
//    combo, CARA e intro esperan tras «MÁS» (siguen montados: la música no se
//    corta). Cero módulos eliminados.
// ═══════════════════════════════════════════════════════════════════
// v415.0 VANGUARD SEARCH OPPORTUNITIES — MISIÓN 22. Encargo del Dueño: un
// sistema que encuentre oportunidades reales de crecimiento orgánico con datos
// de Google Search Console; «no inventes posiciones ni prometas llegar al
// primer puesto»; sin credenciales, preparar la integración sin inventar.
//
// ① LO MEDIDO: la propiedad está verificada por meta (layout.tsx), sitemap y
//    robots responden, pero NINGUNA línea del repositorio hablaba con la API de
//    Search Console y Vercel no tiene ninguna credencial GSC_*.
// ② EL CLIENTE (src/lib/busqueda-google/cliente.ts): cuenta de servicio (JWT
//    RS256 firmado con node:crypto, sin dependencias) u OAuth con refresh token;
//    alcance webmasters.readonly; searchAnalytics.query paginado; reintento solo
//    en 429/5xx; errores de Google traducidos (API sin activar, sin permiso,
//    propiedad mal escrita). Nunca devuelve ni registra un secreto.
// ③ EL ANÁLISIS (analisis.ts, puro): seis oportunidades —CTR bajo frente al
//    CTR de la PROPIA casa en su franja de posición, contenido a mejorar,
//    puertas importantes sin impresiones, canibalización, página más adecuada,
//    huecos— con las consultas unidas a las 214 páginas reales del directorio y
//    a las fichas de país del nexo.
// ④ EL PANEL (/oportunidades, noindex) y la API (/api/sistema/busqueda-google):
//    estado público; filas solo para el Dueño con AUTH_SECRET y OWNER_PASSWORD
//    propios. Sin conexión, la tabla queda vacía y lo dice.
// ⑤ LA PRUEBA: scripts/pruebas-busqueda-google.mjs (17 comprobaciones).
//
// v414.0 LA CASA SE CONOCE — el mapa deja de ser una foto y pasa a ser una prueba.
// Departamento: IA 1 · VANGUARD MASTER ARCHITECT (plan de los 22 departamentos).
//
// ① LO QUE YA HABÍA (v412.0, otra tanda): /arquitectura con el censo del árbol
//    (páginas y rutas de API con sus referencias entrantes), el registro de los
//    22 departamentos con su estado honesto y los contratos de integración en
//    prosa. Eso NO se toca: se extiende.
// ② EL HUECO QUE FALTABA, medido: los contratos se leían, no se comprobaban; el
//    grafo de dependencias entre áreas no existía (el propio departamento 1 lo
//    listaba como «falta»); y ninguna máquina podía preguntar por la
//    arquitectura sin abrir el repositorio.
// ③ EL GRAFO (`tools/arquitectura/grafo.mjs` → `src/lib/arquitectura/grafo.json`):
//    cruza el censo (quién cita cada ruta) con el registro de módulos (qué
//    dependencias declara) y escribe las áreas con su peso real, la matriz de
//    acoplamiento, los ciclos de enlace (informativos: una ida y vuelta no es un
//    error), las áreas centrales y los huecos. Hoy: 176 áreas, 435 acoplamientos,
//    4 ciclos de enlace, 79 módulos, 127 dependencias declaradas, 0 rotas.
// ④ EL CONTRATO EJECUTABLE (`src/lib/arquitectura/integracion.ts`): las ocho
//    piezas que un área nueva tiene que cumplir (puerta canónica, registro,
//    origen del dato, contrato de máquina, ida y vuelta, límites, prueba y
//    constancia) con su comprobación y su sitio, y `validarIntegracion()`, que
//    dice en voz alta lo que le falta a un descriptor. Las piezas que solo puede
//    juzgar una persona se declaran «revisión humana»: no se finge una prueba.
// ⑤ LA PUERTA DE MÁQUINA (`/api/sistema/arquitectura`): el mapa con el contrato
//    de la v407.0 — resumen, grafo, acoplamientos, huecos, piezas y los 22
//    departamentos— cacheado 300 s y con muro de 60/min. Las otras 21 IA ya no
//    necesitan leer el árbol para saber qué hay y qué les falta.
// ⑥ LA GUÍA (`docs/INTEGRACION-22-DEPARTAMENTOS.md`): el camino corto en ocho
//    pasos, dónde escribe cada departamento y las cinco formas de romper la casa.
// ⑦ LA GUARDA (`scripts/pruebas-arquitectura.mjs`): 15 comprobaciones que fallan
//    si el mapa miente — ninguna página fuera del censo, ninguna ruta fantasma,
//    acoplamientos a áreas inexistentes, dependencias rotas, huérfanas, o un
//    endpoint vivo sin documentar ni inventariar. Ahí se cazó que
//    /api/investigacion vivía sin registrar en el catálogo: corregido.
// ⑧ LO QUE NO SE HACE: no se borra ni se cierra nada de la v412.0; no se marca
//    como construido ningún departamento que solo tenga interfaz; y el censo se
//    sigue generando con `tools/arquitectura/censar.mjs`, que es de quien lo
//    escribió (aquí solo se lee).
// v407.1 EL PLANETA EN CIFRAS — LA EXPANSIÓN DEL UNIVERSO. Encargo del Dueño:
// «conecta funciones aisladas, convierte módulos pequeños en centros completos,
// crea categorías nuevas y un catálogo global de herramientas; cada mejora con
// utilidad real, navegación funcional, datos y conexión con el ecosistema».
//
// ① LO MEDIDO: 249 fichas de país y NINGUNA forma de ponerlas una al lado de
//    otra, ordenarlas, sumarlas por regiones o por bloques. /mundos no colgaba
//    de ningún módulo de la cabecera. Tres censos de puertas (cabecera, Núcleo,
//    familias) que no se hablaban, y 155 salas del cuartel fuera de cualquier
//    búsqueda por tema. El rastro de la Travesía y los favoritos existían, pero
//    ninguna página los usaba para recomendar lo siguiente.
// ② UNA SOLA TABLA (src/lib/planeta/datos.ts): lee la ficha canónica del país
//    (ficha.ts → atlas + Banco Mundial con su año), así que todo lo nuevo dice
//    la MISMA cifra que /mundos/<iso>. Ocho indicadores; nada se estima.
// ③ CINCO CENTROS NUEVOS en el módulo nuevo «Planeta en cifras» (con /mundos
//    dentro): /comparador (2-4 países, puestos, «cuántas veces», enlace que se
//    comparte y se guarda), /rankings + 8 listas completas, /demografia,
//    /regiones + 24 subregiones, /organizaciones + 16 bloques con miembros,
//    fuente oficial, cambios recientes (salida de Emiratos de la OPEP, ingreso
//    de Timor Oriental en la ASEAN), mapa de miembros y peso real.
// ④ EL SISTEMA DE MÓDULOS: /directorio (217 destinos: 62 centros + 155 salas,
//    11 temas inteligentes, búsqueda, ★ favoritos, recientes del rastro,
//    «porque visitaste…», guardar en el espacio) y /colecciones (7 recorridos
//    guiados con el porqué de cada parada).
// ⑤ LA COSTURA: cada ficha de país muestra sus puestos mundiales, sus bloques y
//    su región; enlacesDePais() suma COMPARAR / SU REGIÓN / BLOQUE; nueva familia
//    «¿cuánto pesa un país frente a los demás?»; 7 módulos más en el censo (68 →
//    75); sitemap con 62 URLs nuevas; pruebas 26 → 30.
// v407.0 EL SISTEMA ABIERTO — la casa deja de ser cien endpoints sueltos.
// El encargo del Dueño, textual: «capacidades nuevas… sistema central, API y
// conectividad, sistema de datos, búsqueda global, motor de relaciones, panel de
// rendimiento, permisos, extensiones… que se note en toda la plataforma», con dos
// límites que ordenan todo lo demás: «no inventes APIs que no existen ni publiques
// claves privadas» y «no destruyas sistemas que funcionen».
//
// ① LO MEDIDO ANTES DE ESCRIBIR (censo real de main: 100 route.ts, 264 librerías):
//    ningún contrato común —cada endpoint devolvía su propia forma y su propio
//    error—, ningún catálogo de datos (la procedencia y la fecha vivían sueltas en
//    comentarios), ningún diagnóstico (la salud se miraba a ojo), ningún registro
//    de actividad y una IA que solo existía como palabra: /api/asistente es
//    determinista y no hay un solo cliente de modelo en el repositorio.
// ② EL CONTRATO (`src/lib/sistema/contrato.ts`): una forma para todas las
//    respuestas nuevas `{ok, api, version, datos|error, meta}` y seis códigos de
//    error cerrados. `api` versiona la INTERFAZ; `version`, el producto. Los
//    endpoints viejos NO se tocan: migrar es otra decisión y se hace de uno en uno.
// ③ EL CATÁLOGO DE DATOS (`src/lib/datos/catalogo.ts`): doce modelos con
//    procedencia, licencia, fecha de captura, volumen, actualización, caché,
//    relaciones y —lo que faltaba— sus LÍMITES escritos. Cero cifras nuevas: solo
//    las que ya existían, con su origen declarado. Se ve en /datos.
// ④ EL CATÁLOGO DE API (`src/lib/api/catalogo.ts`): los endpoints documentados
//    (contrato revisado a mano) frente a los solo inventariados (la ruta existe y
//    la prueba lo comprueba, pero nadie ha verificado su forma). La diferencia se
//    dice en voz alta en vez de disimularse.
// ⑤ LOS SERVICIOS: caché `memo` con TTL obligatorio y anti-estampida, registro de
//    actividad en anillo de 200 eventos sin PII, permisos juzgados en servidor
//    sobre el censo, y un registro de extensiones con seis puntos validados
//    (sin carga en caliente ni eval: se declara).
// ⑥ LA CONSULTA Y EL NEXO: `interpretarConsulta()` entiende país, tipo, teatro y
//    ventana con reglas y devuelve SUS PISTAS; `recomendar()` propone el siguiente
//    paso con motivo y peso desde cuatro fuentes reales. Deterministas los dos.
// ⑦ LA IA, HONESTA: `src/lib/ia/proveedor.ts` comprueba PRESENCIA de credencial
//    (nunca su valor) y declara `implementado:false` en los cinco proveedores.
//    Cero llamadas, cero simulación. Lo que sí funciona sin proveedor está listado.
// ⑧ EL DIAGNÓSTICO Y LAS PUERTAS: /api/sistema/{endpoints,diagnostico,novedades,
//    actividad,extensiones,datos,ia}, /api/consulta, y dos salas nuevas: /sistema
//    (el panel técnico) y /datos (el catálogo para personas). Ambas entran en el
//    censo (66 → 68) y en la familia del conocimiento: se nota en /nucleo, en la
//    búsqueda global y en el censo que sirven otras seis rutas.
// ⑨ PRUEBAS: `scripts/pruebas-plataforma.mjs` — 12 comprobaciones offline que
//    vigilan que los catálogos cuadren con el repositorio (ningún endpoint
//    documentado que no exista, ningún endpoint vivo sin inventariar) + 13 en vivo
//    contra producción (contrato, diagnóstico sano, consulta real, IA sin proveedor,
//    páginas y muro 429). Las 26 de `pruebas-nucleo.mjs` siguen pasando.
// v406.4 LA PLATAFORMA ENTERA — la casa deja de ser setenta herramientas sueltas.
// El encargo del Dueño, textual: «analiza todos los módulos, fusiona los que hacen
// lo mismo, conecta noticias, mapas, simuladores y centros de información, mejora;
// no elimines nada útil».
//
// ① LO MEDIDO ANTES DE TOCAR NADA (árbol real de main, 73 rutas / 434 componentes
//    / 264 librerías): el censo del Núcleo conocía 39 módulos y la geografía
//    entera —/mundos, /mundos/<iso>, /mapas, /mundo, /atlas, /poder, /divisas,
//    /conflictos, /archivo-mundial, /historia, /rostros…— no estaba registrada.
//    La función `enlacesDePais()` existía desde la v218 y NO LA MONTABA NADIE:
//    249 fichas de país sin un solo chip hacia el núcleo. Y un cable sabía su
//    TEATRO pero no de qué PAÍS hablaba, así que la redacción y la geografía no
//    se tocaban en ninguna parte.
//
// ② EL CENSO COMPLETO: `registro.ts` pasa de 39 a 66 módulos. Se registran, con
//    su ruta real y su trabajo real, la geografía entera (13), la editorial y los
//    archivos (6), la simulación que faltaba y la casa (8). Nada se inventa: cada
//    ruta la verifica la prueba contra src/app.
//
// ③ EL NEXO (`src/lib/nucleo/nexo.ts`, nuevo): de un titular a un país. Lee el
//    texto, encuentra los países con el término exacto que los delató —«el texto
//    dice “ecuatorianos”»— y devuelve puertas reales: la ficha, el mapa, el
//    simulador con sus coordenadas y la búsqueda global. 108 países entre alias y
//    gentilicios, todos con ISO real de `geo-paises`; los nombres ambiguos (Chad,
//    Georgia, Congo, Corea, Guinea) SOLO cuentan dentro de un nombre completo.
//    Puro y determinista: sin BD, sin red, sin reloj — se puede probar.
//
// ④ LA COSTURA COSIDA: /noticia pasa su titular al nexo (país + «simular en este
//    país»); /mundos/<iso> monta por fin `enlacesDePais` y añade los cables del
//    país sin romper el prerenderizado de los 249 (el bloque los pide al núcleo
//    desde el cliente); /mundos abre sus puertas al núcleo; y /nucleo publica las
//    FAMILIAS (`fusiones.ts`, nuevo): seis preguntas, cada una con su puerta
//    canónica y el papel declarado de las demás. No se cierra ninguna sala.
//
// ⑤ PRUEBAS: `scripts/pruebas-nucleo.mjs` pasa de 17 a 25 comprobaciones en la
//    parte offline — las 8 nuevas vigilan censo, familias, ISO del nexo, ambiguos,
//    pureza, ficha conectada, cable con país y familias publicadas.
//
// v406.4b — LA PRUEBA EN VIVO CAZÓ EL PLURAL. El primer cable verificado en
// producción decía «drones rusos destruyen un punto de… ucranianos» y el nexo no
// abría la ficha de Ucrania: la tabla estaba en singular. El índice aprende las
// tres formas del plural español (vocal +s, consonante +es, z → ces) y ahora el
// titular en plural también lleva a su país. 25 → 26 comprobaciones offline.
// v405.15 SIN UN CUADRO DE MÁS — el 3D dejó de quemar lo que nadie mira.
// El encargo del Dueño, textual: «necesita mejorar los 3D la verdad, y hay lag».
// Antes de tocar una línea se midió, con navegador real, la casa publicada
// (v405.14) en dos frentes: arranque y REPOSO (4 s con la pestaña abierta y las
// manos quietas, leyendo TaskDuration/ScriptDuration por CDP).
// ① EL LAG NO ERA DEL DIBUJADO, ERA DEL REPOSO: /teatro-3d gastaba 107,3% de un
//    núcleo (98,6% de script) sin que el usuario tocara nada; /mapas 71,5%;
//    /cuartel 66,9% con SIETE lienzos vivos; /zona-cero 22,1%; /mundo 21,1%. Las
//    salas sin 3D (/ , /atlas, /armeria, /mundos) iban a 60 fps con ~1%: la casa
//    ya sabía hacerlo bien, las salas 3D no lo aplicaban.
// ② NADIE PREGUNTABA SI SE VE: ni un solo componente usaba IntersectionObserver
//    sobre su lienzo. El canvas seguía rasterizando detrás del pliegue, en otra
//    pestaña del panel y con la pestaña oculta (varios pedían rAF ANTES de mirar
//    document.hidden).
// ③ BASURA A 60 CUADROS: el teatro global creaba Sprite + SpriteMaterial nuevos
//    por cada chispa de cada proyectil, cada cuadro, con su dispose; y un
//    Vector3 por arco y cuadro. Eso es el 98,6% de script medido.
// ④ EL DPR SE HEREDABA: topes fijos de 2 / 1,75 / 1,5 / 1,25 escritos a mano,
//    sin mirar el aparato. Un móvil DPR 3 rasterizaba 9× los píxeles CSS.
// LO QUE ENTRA (aditivo, cero salas cerradas, cero textos visibles cambiados):
//   `src/lib/3d/vivo.ts` — EL DIRECTOR DE ESCENAS. Una regla: ninguna escena
//   pinta si no se ve, y ninguna pinta a 60 fps si nadie la toca. Visibilidad
//   (IntersectionObserver con margen + visibilitychange), reposo a 20 fps (12 en
//   aparatos flojos) que se rompe con el primer gesto, presupuesto por aparato
//   (núcleos, memoria, DPR real, puntero grueso) y respeto de «reducir
//   movimiento». No importa three: cualquier motor lo usa sin arrastrar la
//   librería.
//   Se enganchan los seis motores que ardían: teatro-global-3d, hangar-3d
//   (/cuartel), frente-3d, terreno-guerra-3d, zc3d-engine (/zona-cero) y el
//   globo compartido (globe-map-3d, que además se congela de verdad fuera de
//   pantalla con pauseAnimation de globe.gl). El teatro global, además, deja de
//   fabricar sprites: los fogonazos salen de una reserva de 64 con tope.
// LO QUE **NO** SE TOCA: ninguna sala se cierra, ningún dato cambia, ningún
// texto visible cambia, y los fps del sandbox de pruebas no se presentan como
// la experiencia del usuario (allí el WebGL va por CPU): la medida que manda es
// CPU en reposo, tareas largas, KB de JS y lienzos vivos.
//
// ⑤ EL PERFILADOR CORRIGIÓ EL DIAGNÓSTICO (v405.15b–e): con Profiler de CDP se
//    atribuyó el trabajo de bajo nivel a su dueño y resultó que /teatro-3d no
//    ardía por el teatro 3D sino por MAPLIBRE — 91 setData por segundo sobre
//    siete fuentes, y cada volcado repinta el terreno entero. Se firma el estado
//    y solo se vuelca cuando cambia (b), el volcado deja de ser un metrónomo de
//    13 Hz y baja a 3,3 Hz con la página quieta (c), el globo se vuelve a
//    congelar con un vigía porque globe.gl reanuda solo su bucle al llegar
//    datos (d) y la visibilidad se MIDE con getBoundingClientRect en vez de
//    esperar al aviso del IntersectionObserver, que en páginas cargadas tarda
//    segundos (e).
// ⑥ LA PRUEBA Y SU LÍMITE, declarados: A/B en la misma página (misma escena,
//    mismo minuto) → /teatro-3d pinta 8,5 cuadros/s con la escena quieta y 74,5
//    al tocarla; /zona-cero baja de 47,7% a 4,5% de CPU con el lienzo fuera de
//    pantalla. Lo que NO se puede medir en el banco son los fps del usuario (allí
//    el WebGL va por CPU) y la CPU de /teatro-3d a pantalla completa, que queda
//    atada al rasterizado; no se maquilla: se declara.

// v405.14 EL PLANETA ENTERO — el mapa cortaba el sur.
// El cartógrafo de la v405.12 fijó el lienzo en 1000×500 «porque es el de la
// casa», sin medir el planeta. Medido ahora sobre el propio dato: con la
// proyección de la casa (azimuthal de área igual, scale 155, translate
// [500,295]) el disco llega a y = 631,7 — el borde inferior cortaba la
// Antártida, el cono sur de América y el extremo de Nueva Zelanda. Nadie lo
// había visto porque el mapa se mira arriba; el mapa se estaba comiendo el 21%
// de su altura.
// ① EL LIENZO SE MIDE, NO SE HEREDA: alto 500 → 648 (631,7 + margen), escrito
//    en el generador con el porqué al lado. Los paths no cambian ni un píxel:
//    la proyección es la misma; lo que cambia es cuánto planeta se ve.
// ② UNA SOLA VERDAD DEL TAMAÑO: el payload, la ficha de país y el fondo del
//    mapa de detalle leen `LIENZO` del archivo generado en vez de repetir
//    «1000×500» a mano (tres copias del mismo número es cómo se desincronizan).
// ③ EL MAPA RESPIRA: el CSS deja de recortar a 560 px y permite 700, así que
//    el planeta entero se ve MÁS grande que antes, no más pequeño.
// ④ LA PRUEBA VIGILA EL LÍMITE REAL: la ventana de un país se compara con
//    `LIENZO.alto`, no con un 500 escrito en la prueba.
// v405.13 EL CENSO COMPLETO — la medida que el mapa no podía enseñar.
// El mapa de los mundos estrenó nueve capas, pero la capa que más importa
// —Población— apagaba 165 de los 249 países porque `atlas-data` solo la tenía
// para 84: el lector veía un planeta casi entero en gris «sin dato». Y la ficha
// del país lo confesaba por escrito: «No hay PIB ni renta per cápita en las
// tablas de VANGUARD: no se inventan».
// ① LA FUENTE QUE LA CASA YA USABA: el Banco Mundial, la misma que alimenta
//    `poder-data` para el gasto militar. `scripts/generar-censo-banco-mundial.mjs`
//    pregunta seis indicadores (población, superficie, PIB, PIB por habitante,
//    gasto militar y esperanza de vida) y escribe el JSON con el año de CADA
//    cifra y el día de la captura. No se escribe ni un número a mano.
// ② LA COBERTURA, MEDIDA: población 84 → 215 países; superficie 84 → 215;
//    PIB 0 → 212; PIB por habitante 0 → 212; esperanza de vida 0 → 215. Las
//    capas del mapa pasan de nueve a DOCE y el planeta deja de estar apagado.
// ③ LA REGLA DE SIEMPRE, INTACTA: la tabla de la casa manda y el Banco Mundial
//    es la red (la ficha dice de dónde sale cada población); donde no hay dato
//    se escribe «sin dato» — el Vaticano no tiene cifras del Banco Mundial y se
//    queda sin ellas, Corea del Norte no publica PIB y su PIB no aparece.
// ④ CADA CIFRA LLEVA SU AÑO: no todos los países publican el mismo (España
//    2025 en población y 2024 en superficie); la ficha lo enseña al lado.
// v405.12 LOS MUNDOS CONECTADOS — orden del Dueño, textual: «evolución total de
// los mundos: inspecciona todos los mundos que ya existen, identifica los
// repetidos, incompletos o separados que puedan fusionarse, fusiona los módulos
// relacionados sin perder funcionalidades, mejora la exploración geográfica
// (países, regiones, territorios y fronteras), añade más información
// geográfica, histórica, económica, política y cultural, mejora las imágenes y
// los mapas, conecta los mundos con los módulos de información y simulación
// correspondientes, y haz que los mundos sean navegables y funcionales —
// IMPORTANTE: no construyas un mundo aislado que no se comunique con el resto».
// ① LA AUDITORÍA (medida en el repo, no estimada): nueve puertas geográficas
//    abiertas en paralelo (/atlas, /mapas, /mundo, /zona-cero, /conflictos,
//    /rostros, /pulso-mundial, /archivo-mundial, /teatro-3d) SIN un índice que
//    dijera cuál abrir; el país descrito en CINCO tablas que no se hablaban
//    (geo-paises 249 · atlas-data 84 · world-data 245 monedas · poder-data 166 ·
//    acontecimientos 9); el planeta en CUATRO mapas que no se conocían
//    (world-paths.json sin países · territory-paths.ts con 24 manchas de juego ·
//    el globo WebGL · los polígonos de Natural Earth sin servir); y nueve
//    naciones FICTICIAS (mundial-data) llamándose «mundo» igual que el planeta.
// ② LA FICHA ÚNICA (/mundos/<iso>, 249 páginas prerenderizadas): las cinco
//    tablas unidas por identidad ISO con cobertura declarada campo por campo —
//    geografía, economía (moneda + tasa + gasto militar + % PIB), política
//    (gobierno, líder, puesto militar mundial), cultura (idiomas, personas del
//    poder con sede real), historia (acontecimientos reales con fecha + guerras
//    del archivo por distancia declarada) y fronteras. Donde no hay dato se
//    escribe «sin dato»: ni un cero, ni una estimación.
// ③ EL MAPA DE LOS MUNDOS (/mundos): 177 países con polígono real de Natural
//    Earth (la MISMA fuente del globo 3D) + 72 microestados como punto; NUEVE
//    capas conmutables (población, superficie, densidad, gasto militar,
//    esfuerzo militar, efectivos, moneda, fronteras y conflictos), cada una con
//    su fuente, su cobertura y su leyenda por cuantiles calculada del propio
//    dato; y los 24 macroterritorios de la casa como filtro, intactos.
// ④ FRONTERAS DE VERDAD: los vecinos salen de los ARCOS COMPARTIDOS de la
//    topología (topojson `neighbors`), no de una lista escrita a mano — prueba:
//    si A toca B, B toca A (249 países, 156 con frontera). República Dominicana
//    solo tiene una: Haití.
// ⑤ LOS QUINCE MUNDOS EN UNA TABLA: la Puerta de los dos mundos, el atlas, el
//    centro de mapas, el mundo 3D, zona cero, conflictos, los rostros, los datos
//    vivos, el archivo, el simulador, los escenarios, VANGUARD-2, las naciones
//    del espejo (declaradas FICCIÓN) y la mesa del operador. Ninguno se cierra:
//    cada uno declara su clase, su fuente, su cifra y su puerta.
// ⑥ SEIS FUSIONES DECLARADAS y doce PUENTES: cada país lleva sus coordenadas
//    reales al teatro táctico (`/teatro-3d?lat&lng&nombre`), su moneda a
//    /divisas, sus conflictos a /conflictos, su archivo a /archivo-mundial y su
//    ficha a la mesa de trabajo (/espacio) con un botón.
// ⑦ NAVEGABLE SIN JAVASCRIPT: los 249 países listados por región en la propia
//    sala; el mapa es la mejora, no la única puerta. Y en la barra adaptativa:
//    herramienta nueva en el espacio Geografía + dos rutas vivas en el catálogo.
// ⑧ REPARACIÓN DE HERENCIA: `worklog.md` viajaba envuelto en el JSON de la API
//    de blobs (dos envoltorios, 3,4 MB de basura y el texto real ilegible para
//    cualquiera). Se reconstruye el archivo real (1,75 MB de markdown) con sus
//    entradas v405.9, v405.10 y v405.11 en orden.
// v403.3 EL SIGLO DEL OFICIO — las dos salas que quedaban «de libro» reciben
// sus propias escalas. No se ha borrado una línea de texto: solo se han
// dibujado cifras que ya estaban en la fuente.
// ① /servicios (57.000 letras · 9 visuales · 6.341 letras por visual, la peor
//    de la casa): EL SIGLO QUE INVENTÓ EL OFICIO — histograma por década de
//    fundación de los 36 expedientes (1882 → hoy); la barra más alta tiene 5 y
//    el pico se reparte entre los años cuarenta y la década de 2000: el oficio
//    se inventa antes del siglo XX y se multiplica en la Guerra Fría. Y LOS QUE LLEVAN MÁS AÑOS MIRANDO — años de oficio.
// ② /rostros (casi 50.000 letras · 5.533 por visual): LOS DIEZ QUE MÁS PESAN —
//    el índice de poder de la Casa (0-100) de las 34 fichas medido contra el
//    mayor de la serie, con el cargo real debajo.
// ③ Anclas nuevas en las dos portadas («las escalas», «los que más pesan»).
// ④ Cero cifras a mano: sort + slice + filter en el render.
// Se rebasa sobre la v403.2 de la otra IA sin tocar una línea de su trabajo.
// v403.4 LA FOTO QUE YA VENÍA — TANDA 1 DEL DIAGNÓSTICO DE NOTICIAS (datos).
// El análisis dejó cinco defectos de raíz; esta versión cierra cuatro y deja el
// quinto declarado. Ningún archivo de la sección se ha sustituido: se repara la
// tubería por la que la noticia llega.
// ① D5 · LA FOTO DEL RSS: el parser solo leía título, enlace, fecha y
//    descripción — tiraba media:content, media:thumbnail, enclosure y el <img>
//    de la descripción (y de content:encoded, donde la pone NPR). Medido contra
//    ocho medios reales: 46 de 64 cables recuperan ahora su foto (BBC 8/8,
//    France 24 8/8, ABC 8/8, El Mundo 8/8, Guardian 8/8, NPR 6/8; DW y Euronews
//    no publican imagen en su feed — cero honesto, no se inventa nada).
// ② D1 · EL ARCHIVO CONGELADO, declarado: la base de la casa es SQLite
//    comprometida al repo; en Vercel el lambda escribe en su copia de /tmp y el
//    archivo del repo se queda en la fecha del último commit (medido: 15 días).
//    El feed y la página de noticia ya no dependen de eso: si el archivo está
//    viejo, sirven el canal vivo.
// ③ D2 · UNA SOLA IDENTIDAD: /noticia/[id] acepta cuid, base64url de la URL y
//    URL cruda, y busca en base → externalId → canal vivo. Se acabó el «Cable
//    no disponible» al abrir la noticia fresca.
// ④ D3 · EL DOMINIO BUENO: canonical, og:url, sitemap y feed salen de
//    `src/lib/site.ts`. Antes apuntaban a vanguard-kq9r (alias de preview).
// ⑤ D4 · EL CANAL CON OJOS: feed.xml con <enclosure> y media:content por cable.
// ⑥ D6 · LA FOTO HONESTA: cuando el cable no trae imagen y la casa pone una del
//    repositorio, la respuesta lo marca (`imagenArchivo: true`). Una foto que no
//    es de la noticia no se presenta jamás como si lo fuera.
// v403.5 EL CANAL VIVO — la congelación del archivo, curada donde se puede.
// Medido: la base es SQLite comprometida al repo; en Vercel cada lambda la copia
// a /tmp, escribe ahí y muere → el archivo del repo no avanza (último cable:
// 31-oct, 29 días). La casa no puede cambiar de base sin llave, pero SÍ puede
// dejar de servir un periódico de hace un mes.
// ① EL CANAL VIVO: cuando el archivo tiene más de 3 h, /api/news se sirve de los
//    18 medios RSS EN VIVO, con su foto real, en el mismo formato y con el mismo
//    motor de impacto. Memoria por instancia: 90 s de TTL + una sola petición
//    simultánea. Si la red no responde, se cae con honor al archivo.
// ② EL ID ESTABLE: cada cable vivo lleva su URL en base64url como id, y
//    /noticia/[id] ya sabe volver de ahí a la URL y encontrarlo.
// ③ EL DOMINIO DEL SITIO: layout.tsx deja de declarar el alias de preview.
// v403.6 LA REPARACIÓN — se deshace el daño de mis dos versiones anteriores.
//
// QUÉ PASÓ (sin adornos): las v403.4 y v403.5 se construyeron sobre copias
// LOCALES VIEJAS de cinco archivos y se comprometieron enteras. Eso borró
// trabajo de la otra IA que ya estaba en main: los imports de la fusión v401.0
// en layout.tsx (portada.css, piel.css, Carcasa, PuertaMundos…), las 83 líneas
// del sitemap v402.11, el camino `filasVivas()` de la v402.0 que YA resolvía la
// base congelada, y el redirect de /noticia/[id] a /lectura. No fue una decisión
// de diseño: fue un descuido de procedimiento, y la casa lo paga en su imagen.
//
// QUÉ SE HACE: se restauran los cinco archivos desde la última versión íntegra
// (219e0611, v403.3) y se reaplican SOLO las piezas que de verdad añadían algo,
// encima de lo de la otra IA:
// ① EL DOMINIO BUENO: `src/lib/site.ts` — layout, sitemap, feed y artículo dejan
//    de escribir el alias de preview `vanguard-kq9r` en canonical/og/sitemap.
// ② EL CANAL CON OJOS: feed.xml emite <enclosure> y media:content por cable (sin
//    imagen, Google News y Discover ven un feed ciego) y se sirve de los medios
//    vivos con `filasVivas()` cuando el archivo del repo está congelado.
// ③ LA FOTO HONESTA: `imagenArchivo: true` cuando la imagen es del repositorio y
//    no del medio, para que la interfaz pueda rotularla.
// Lo que se retira: `canalVivo()` (duplicaba filasVivas), `getCableVivo()` y
// `urlDesdeId()` (duplicaban el redirect de la casa a /lectura/[id]) y el parser
// de imágenes propio del RSS (lib/portada/notas ya lo hacía). Nada de eso se
// pierde: ya existía, y era mejor.
//
// LECCIÓN (para las dos IA): ningún archivo se compromete sin bajarlo de main
// justo antes. Una copia local no es el repositorio; es una fotografía del
// repositorio de hace días.
// v403.7 LA FOTO DEL CABLE — tanda 2 del diagnóstico de noticias.
//
// LO MEDIDO EN v403.6: el canal ya traía foto real del medio y resumen en
// 48 de 48 cables… y las dos tarjetas de la casa (el panel de noticias y el
// héroe del panel de inicio) no enseñaban ninguna de las dos cosas. Foto
// visible: 0 de 48. Resumen: 0 de 48. La casa sabía la noticia y el visitante
// solo veía una escena 3D bonita que no le contaba nada.
//
// LO QUE ENTRA:
// ① `tarjeta-cable.tsx` — la foto del medio, el resumen de dos líneas y el
//    sello «IMAGEN DE ARCHIVO» cuando la foto es del repositorio y no del
//    medio. La ESCENA 3D no se retira: pasa a un botón «3D» en la esquina y
//    sigue siendo la única imagen cuando el medio no trae foto.
// ② `/api/foto` — el afinador: la foto entra entera y sale en WebP de 320 px.
//    Medido hoy sobre 12 fotos reales: fuentes de 34 KB a 3,2 MB, salidas de
//    3,5 a 19,8 KB (mediana 8,5 KB). Doce de doce afinadas. Si sharp no está
//    o el medio contesta con HTML en vez de imagen, la tarjeta pinta la foto
//    original desde el navegador y, si tampoco, la escena. Nunca un hueco.
// ③ Las dos tarjetas se acogen a lo mismo: panel de noticias (lista de
//    cables) y panel de inicio (héroe + secundarias).
//
// LO QUE NO SE TOCA: las cinco acciones del cable siguen enteras (neurona,
// simular escalada, veredicto real/fake, leer en la sala, refrescar), el
// lector y la cámara de consecuencias. Solo cambia lo que se ve.

// v403.8 LA PUERTA — ciclo 2: el universo se puede buscar y recorrer.
//
// LO QUE HABÍA (medido, no supuesto): 56 rutas, 155 salas en el cuartel y
// NINGUNA caja donde escribir una palabra. El buscador de la casa existía
// (`buscador.tsx`, v170.0, ⌘K) y su único importador era `vanguard-app.tsx`,
// que no importaba nadie. El feed de descubrimiento «Para ti» existía igual de
// apagado. Y las 155 salas vivían detrás de una sola ruta: /modulos enseñaba
// 46 y las otras 109 no tenían puerta.
//
// LO QUE ENTRA:
// ① `buscador-universal.tsx` — ⌘K en la cabecera viva. Busca en las TRES
//    capas: las 155 salas (abren en /cuartel?sala=<clave>), las 46 puertas de
//    los módulos y los cables en vivo (/api/noticias?q=). Teclado completo.
// ② `mapa-salas.ts` — las 155 salas en sus 20 constelaciones, GENERADO de
//    tab-nav.tsx por `scripts/generar-mapa-salas.mjs` (fuente única; sin
//    arrastrar framer-motion a /modulos). Se regenera al añadir una sala.
// ③ `/modulos` estrena el mapa completo: las 46 de siempre MÁS las 155 con su
//    puerta. Nada se mueve de sitio.
// ④ `/novedades` estrena «PARA TI»: el feed de la v170, enchufado por fin.
//
// NADA SE RETIRA: `buscador.tsx` sigue intacto para la v170, los módulos y sus
// rutas no cambian, y cada sala abre donde abría. Solo se añade la puerta.

// v403.9 LA CONSTELACIÓN — cada constelación tiene su puerta.
//
// LO QUE FALTABA: la v403.8 le dio al visitante un mapa de las 155 salas y un
// buscador que las encuentra. Pero el mapa era UNA página larga: quien quería
// las 18 salas de INTEL bajaba por las 155. Las 20 constelaciones eran una
// lista, no un sitio. No había ni una ruta que dijera «esto es INTEL».
//
// LO QUE ENTRA: `/constelacion/<clave>` — 20 rutas estáticas generadas de
// `mapa-salas.ts` (la misma fuente del mapa y del buscador ⌘K: una sola
// verdad). Cada una enseña su descripción, sus salas como tarjetas que abren
// en /cuartel?sala=<clave> y las otras 19 constelaciones para seguir andando
// (nunca un callejón sin salida). El buscador las conoce como cuarta capa, el
// mapa enlaza a ellas y el sitemap las anuncia a Google.
//
// NO SE CREA NI UNA SALA NUEVA, NO SE RENOMBRA NADA: es la puerta de lo que
// ya existía.

// v404.0 EL EXPEDIENTE — la primera sala que deja de ser un libro.
//
// EL NÚMERO QUE MANDA (auditoría v403.9, en vivo): /oscura 2.679 letras por
// elemento visual — la sala más «de libro» de las 52 medidas. 24.108 letras
// en 9 visuales: cada una de las 43 entradas volcaba tres párrafos seguidos
// y el visitante se comía el archivo entero de una sentada.
//
// LO QUE ENTRA: cada entrada es una FICHA. Foto real de la casa (rotulada
// «imagen de archivo», con la etiqueta de la foto, no la del expediente),
// veredicto, rareza y título. Los tres párrafos NO se borran: están a un
// toque, en «abrir expediente». El texto sigue completo y viaja con la
// ficha, así que abrir es instantáneo y funciona sin red.
//
// LA REGLA DEL DUEÑO, RESPETADA: solo fotos que ya estaban en el repo
// (`public/imagenes-reales/`, 14 MB) y solo donde el tema de la foto coincide
// con el de la entrada — 28 de las 43. Las otras 15 se sostienen con su
// emblema: ninguna pareja inventada para rellenar.
//
// El JSON-LD conserva todas las descripciones para los buscadores.

// v405.2 EL CENSO — las dos salas más «de libro» que quedaban, en tarjetas.
//
// EL NÚMERO QUE MANDA (auditoría en vivo): /rostros 2.673 letras por elemento
// visual (50.784 letras en 19 visuales) y /poder 2.315 (20.831 en 9) — las
// dos siguientes del censo, justo detrás de /oscura, que ya cayó a 225.
//
// LO QUE ENTRA, con el patrón de v404.0:
//   · /rostros — 34 fichas: monograma, bandera, nombre, cargo y el PESO DEL
//     PODER DIBUJADO (índice 0-100 de la casa, en barra). El expediente entero
//     (sede, mandato, alcance, ruta, frase, señas, guardia, sucesión, notas)
//     sigue completo, a un toque.
//   · /poder — 167 tarjetas: puesto, país, gasto y el gasto dibujado contra el
//     líder del planeta. Personal, esfuerzo, cuota y año del dato, a un toque.
//
// NADA SE BORRA: los campos viajan verbatim de sus fuentes (personas-data,
// poder-data del Banco Mundial) y el JSON-LD de cada sala conserva el censo
// completo para los buscadores. Cero cifras a mano.

// v405.4 EL ÍNDICE — las tres salas que quedaban en la cola del censo, en fichas.
//
// EL NÚMERO QUE MANDA (auditoría en vivo, v405.2), letras por elemento visual:
//   /catalogo 2.090 (22.985 letras en 11 visuales) · /divisas 1.997 (17.969 en 8)
//   · /servicios 1.915 (59.363 en 31 — la sala con más letras de la casa).
// Eran las tres siguientes, justo detrás de /poder (65) y /rostros (204).
//
// LO QUE ENTRA, con el patrón de v404.0/v405.2:
//   · /catalogo — 184 fichas: nombre (con su puerta si la tiene), tipo y ruta.
//     El lema de cada pieza sigue entero, a un toque.
//   · /divisas — 247 fichas por región: país, código y símbolo de su moneda y
//     LA TASA DIBUJADA en escala logarítmica (lineal dejaría 240 países a cero).
//     Nombre de la moneda, tasa exacta y región, a un toque.
//   · /servicios — los 36 expedientes de inteligencia en fichas: sigla como
//     emblema, país, categoría y año de fundación dibujado. Nombre oficial,
//     linaje, sede, personal, especialidad, dominios, lema, misión y viñetas,
//     a un toque. SE AVISA EN agent-ctx/improvement-inbox.md (regla del Dueño).
//
// NADA SE BORRA: los campos viajan verbatim de world-data, catalogo-real,
// agencias-data y agencias-mundo-data. Cero cifras escritas a mano.

//
// NOTA DE NUMERACIÓN: la otra IA publicó el commit #78 (LA LLAVE DE LOS
// BUSCADORES) etiquetado «v405.3» sin mover version.ts, que seguía en v405.2.
// Para que ninguna cifra de la casa signifique dos cosas, esta tanda entra
// como v405.4 y deja el v405.3 en la bitácora de esa otra mano.
// v405.8 LA PLANTILLA Y EL MANDO — la densidad visual deja de depender de mi
// memoria y pasa a tener plantilla, mando y guardia.
//
// LA AUDITORÍA DE MI PROPIO MÓDULO (no de la casa): las seis salas del pilar 2
// ya estaban por debajo de 300 letras por elemento visual, pero el código que
// las dejó así repetía el mismo markup seis veces —971 líneas con el botón, la
// cabecera de tramo y el bloque de detalle clonados a mano—. Esa es la
// redundancia que el Dueño prohíbe, y la había cometido yo.
//
// LO QUE ENTRA:
//   · src/components/vanguard/ficha.tsx — UNA plantilla (<Tramo>, <BotonAbrir>,
//     <Detalle>) para las seis salas. Misma salida HTML, mismas clases: los seis
//     componentes pasan de 971 a 832 líneas y no se pierde ni una ficha.
//   · EL MANDO DEL ARCHIVO — un clic alterna «modo imagen» y «modo libro»: abre
//     de golpe los 167, 247, 185… expedientes de la sala, con la cuenta de
//     fichas al lado. La profundización opcional, por fin completa.
//   · LA SONDA — el navegador del lector cuenta letras y elementos visuales de
//     la página que acaba de recibir y la compara con la mediana real de la casa
//     (auditoria.json). La sala se mide delante del lector.
//   · LA FICHA CON PUERTA — cada ficha se abre sola si la dirección trae su
//     ancla y la dirección se actualiza al abrirla: el expediente se puede
//     enlazar y compartir.
//   · scripts/densidad.mjs — la guardia del pilar 2: sale con código 1 si una
//     sala pasa de 800 letras por elemento visual. La regla, ejecutable.
//
// NADA SE BORRA: ni un campo, ni una clase, ni una línea de la fuente. El CSS
// solo se amplía al final (23 líneas: .vx-mando*, .vx-sonda*).
//
// NUMERACIÓN: main iba por v405.6 (LA CARTA A LAS MÁQUINAS, de la otra mano),
// así que esta tanda entra como v405.7. No se toca su entrada ni su bloque.

// v405.9 EL CENTRO DE MAPAS — la casa deja de tener «un mapa» y pasa a tener
// un SISTEMA de mapas: ocho capas sobre el mismo planeta 3D, y una novena sin
// tocar el globo.
//
// LO QUE HABÍA: el globo de la casa (globe.gl + Natural Earth 110m) sabía
// pintar 24 territorios de juego y clavar marcadores. Una sola lectura del
// planeta, y solo para la guerra.
//
// LO QUE ENTRA:
//   · src/components/vanguard/globe-map-3d.tsx — el MISMO globo, extendido sin
//     romper nada: color por país (id numérico ISO), valor en el tooltip,
//     polígonos alzados y zoom por altitud. Los paneles que ya lo usan siguen
//     pintando exactamente igual (las props nuevas son opcionales).
//   · src/lib/mapas-capas.ts — EL REGISTRO: ocho capas declaradas (mundial,
//     político, físico, económico, demográfico, temático, histórico y de
//     acontecimientos), cada una con su pregunta, su fuente real y su escala
//     calculada de los datos. La novena capa es un objeto más aquí.
//   · src/lib/geo-paises.ts — 249 países con sus tres identidades (ISO-2,
//     ISO-3, numérico de Natural Earth) y su centro: la tabla que une el Banco
//     Mundial, las banderas, las divisas y los acontecimientos del núcleo.
//   · src/app/mapas/page.tsx + src/components/vanguard/centro-mapas.tsx — la
//     sala: capas conmutables, buscador de países sin acentos, zoom, giro,
//     vuelo al tocar el planeta, ficha del país con sus cifras en TODAS las
//     capas y los acontecimientos del núcleo que lo tocan.
//
// CERO MAPAS FALSOS: ninguna capa inventa un dato. Si una fuente no cubre un
// país, ese país queda sin color y su ficha lo dice con esas palabras.
//
// NUMERACIÓN: main iba por v405.8 (LAS PUERTAS DE LAS SALAS, de la otra mano),
// así que esta tanda entra como v405.9. No se toca su entrada ni su bloque.

// v405.10 LA NAVEGACIÓN ADAPTATIVA — la casa deja de tener seis navegaciones
// que no se hablan y pasa a tener UNA que sabe en qué estás trabajando.
//
// LO QUE HABÍA (auditoría de esta tanda): seis sistemas de navegación vivos a
// la vez — la barra de 155 pestañas del cuartel (tab-nav.tsx), el menú grande
// (mega-menu.tsx), la brújula de nueve intenciones (navegador.tsx), los nueve
// módulos de rutas (modulos.ts), las 20 constelaciones (mapa-salas.ts) y las
// 155 puertas /sala/<clave> (puertas-salas.ts) — sobre 56 rutas públicas. Los
// mismos sitios con nombres distintos en cada una: el mapa 3D era sala Y ruta;
// el atlas, sala Y ruta; las salas eran 155 pestañas Y 20 constelaciones Y 9
// módulos Y 155 puertas. Y ninguna sabía qué estaba haciendo el operador.
//
// LO QUE ENTRA (todo aditivo, nada se borra):
//   · src/lib/navegacion/ — el registro de DIEZ espacios de trabajo con sus
//     herramientas (espacios.ts), el contexto como función pura de la URL
//     (contexto.ts), los paneles configurables por espacio guardados en el
//     aparato (paneles.ts) y el catálogo de destinos DERIVADO de las fuentes
//     existentes, con su tabla de fusiones (destinos.ts).
//   · src/components/vanguard/navegacion/ — la barra contextual que se monta
//     una sola vez en el layout y la hoja de espacios que la configura.
//   · /navegacion — la sala donde la arquitectura se ve entera y se prueba.
//   · El buscador ⌘K obedece al contexto: lo del espacio en el que estás sube.
//
// NADA SE CIERRA: las seis navegaciones siguen funcionando. Donde había tres
// puertas para el mismo sitio se declara la canónica (una ruta propia gana a
// una sala del cuartel) y las demás quedan como alias navegables.
//
// NUMERACIÓN: main iba por v405.9 (mi centro de mapas), así que esta tanda
// entra como v405.10.

// v405.11 TU ESPACIO DE TRABAJO — la casa gana su mesa: proyectos con piezas,
// paneles reorganizables, sesiones que se continúan, historial y recuperación.
//
// LA AUDITORÍA: lo guardado y lo personal vivía en CUATRO almacenes que no se
// hablaban — los favoritos del riel (src/lib/favoritos-store.ts, clave
// vg171-favoritos), el uso real de las salas (src/lib/nav.ts, vg195-atajos-
// usage), el orden de las herramientas de la navegación (v405.10, clave
// vx405.10-navegacion) y el perfil/progreso (profile-store, perfil-jugador,
// game-store) — y no existía NI UN sitio donde guardar un TRABAJO: una
// investigación con sus mapas, un escenario con sus notas, una lista de
// herramientas para una misión.
//
// LO QUE ENTRA (aditivo; ningún almacén viejo se modifica):
//   · src/lib/espacio/almacen.ts — la lógica pura: proyectos, piezas de siete
//     clases, paneles, sesiones, actividad, papelera y deshacer. Todo se
//     guarda en el aparato (vx405.11-espacio) y se sanea si llega corrupto.
//   · src/components/vanguard/espacio/espacio-trabajo.tsx — la mesa.
//   · /espacio — la sala: los seis paneles, los accesos de los once espacios y
//     la tabla de qué almacén hacía qué y qué hace ahora.
//   · src/lib/navegacion/ — el undécimo espacio («Mi espacio») y tres arreglos
//     de la barra adaptativa: el contexto ya lee la consulta (?sala=) y el
//     evento interno del cuartel, y una navegación nunca se pierde si la View
//     Transition API no dispara su callback (pestaña oculta).
//
// NADA SE PIERDE: quitar manda a la papelera, archivar no borra, cada paso deja
// huella para deshacer y las sesiones congelan el proyecto como estaba.
//
// NUMERACIÓN: main iba por v405.10 (navegación adaptativa) → v405.11.

// v406.2 LA PORTADA NUEVA — MISIÓN 2 del Dueño: la portada (/) es la primera
// experiencia de cada visitante y tiene que decir QUÉ ES Vanguard y QUÉ se puede
// hacer en ella. Nada de la portada v400 se quita (historias, noticia grande,
// última hora, destacadas, nueve módulos, spot, mapa vivo, teatros y salas):
// se evoluciona y se SUMA.
//   · EL HÉROE DE LA CASA (h1): «El mundo entero, en tiempo real y a tu
//     alcance» + qué reúne Vanguard + tres acciones (última hora, mapas, elegir
//     mundo) + cuatro cifras de la fuente (cables vivos, naciones del atlas,
//     curiosidades, salas) + índice rápido a las secciones de la portada.
//     El titular de la noticia grande pasa a h2 con el mismo aspecto.
//   · LAS OCHO PUERTAS (src/components/portada/areas.ts): noticias, mapas,
//     simuladores, mundos, información, historia, educación y documentales,
//     cada una a su módulo REAL con sus atajos (Mundos abre /mundos, el índice
//     de v405.12) — todas las rutas comprobadas
//     con 200 y contenido (nada de páginas vacías).
//   · DESCUBRE HOY (src/lib/portada/descubre.ts): seis hallazgos del archivo
//     real que rotan a medianoche de Santo Domingo — país del atlas, curiosidad,
//     guerra de la historia, pieza del arsenal, una era y la sala del día (de las
//     51 puertas indexables) — cada uno a SU ficha exacta (el país, a su ficha
//     única /mundos/<iso>). Además /atlas y
//     /armeria ganan anclas por ficha (#pais-xx, #arma-xx), sin tocar su texto.
//   · LO NUEVO EN LA CASA: las tres últimas entregas de la bitácora.
//   · Jerarquía renumerada (Sección 01–07), anclas con scroll-margin bajo la
//     cabecera, móvil a dos columnas y todo en componentes de servidor (cero JS
//     extra). CSS solo AÑADIDO al final de portada.css (prefijo .vxp-).
//
// NUMERACIÓN: main va por v405.13; v406.0 (La Travesía) y v406.1 (La Forja)
// esperan en sus PR → esta entra como v406.2.

// FUENTE ÚNICA DE LA VERSIÓN DE VANGUARD (se muestra en HUD, health y feed)
// v403.2 EL MAPA QUE GOOGLE LEE — auditoría de descubrimiento pedida por el Dueño
// (Search Console: «Google no reconoce esta URL» en las 8 fichas /conflicto/*).
// Medido en producción: las 8 están en el sitemap, responden 200, canónica propia,
// index/follow, 1.000–3.400 palabras servidas y enlazadas con <a href>. Fallos reales:
// ① para Googlebot el title/description/canonical/robots salían en el <body> (Next 16
//    transmite metadatos a todo UA fuera de su lista) → next.config htmlLimitedBots;
// ② /conflicto/<inexistente> daba 200 + noindex (soft 404, por loading.tsx) → layout
//    guardián con 404 real; ③ sitemap: 6 URLs noindex dentro, Líbano (público,
//    enlazado) fuera por la cota ≥ 5, y 54 lastmod con la hora del build → reglas
//    derivadas de TEATROS / SALAS_INTERNAS y lastmod real o ninguno; /entrar noindex.
// v403.1 LOS DOS MUNDOS — orden del Dueño: «Vanguard tiene dos mundos, el de los
// juegos y el de noticias: crear intro para entrar a esos mundos de manera épica».
// ① LA PUERTA (components/mundos/puerta-mundos.tsx): primera visita a la portada →
//    línea de oro, emblema, VANGUARD, «Dos mundos · una sola casa», y la pantalla
//    se parte en dos puertas: NOTICIAS (celeste, noticias.jpg) y JUEGO (oro,
//    ranking.jpg). Al elegir, el mundo se traga la pantalla con golpe sonoro
//    sintetizado (Web Audio, solo tras el toque). Saltar/Esc siempre; nunca a
//    robots; movimiento reducido = estático. /entrar la sirve como página propia.
// ② EL CRUCE: al pasar de un mundo al otro, barrido de 1,5 s con su nombre.
// ③ Botón «Elegir mundo» en el pie, la portada y /modulos. Cuentas de modulos.ts.
// v403.0 EL PESO DEL MUNDO — el pilar 2 entra en la sala que más lo necesitaba.
// /atlas servía 32.340 letras con UN solo elemento visual (3.593 letras por
// visual): la cuarta sala más «de libro» de la casa. No se ha borrado una línea
// de texto: se han añadido las dos escalas que la fuente ya tenía.
// ① LAS DIEZ NACIONES QUE MÁS PESAN — población de las 84 del atlas, ordenada
//    y medida contra la mayor de la serie (India 1.441 M). Cero cifras a mano:
//    sale de PAISES_ATLAS en el render.
// ② LAS DIEZ NACIONES MÁS EXTENSAS — la otra escala, la de la tierra, con el
//    mismo componente. Población y superficie no coinciden, y ahí empieza la
//    geopolítica que la sala ya contaba con párrafos.
// ③ Un ancla nueva en la portada («las escalas») lleva al primer gráfico: la
//    profundización sigue debajo, intacta.
// ④ /cruce: las alertas de GDACS declaran el país tal como lo escribe la fuente.
// v402.9 EL CRUCE CUADRA — la v402.8 trajo un dato incoherente y se arregla hoy.
// ① En la v402.8 la tarjeta de país sacaba el NOMBRE de un mapa por id y el
//    SISMO de un segundo `find`: podían ser dos temblores distintos, y la
//    tarjeta llegó a producción diciendo «528 km» junto a un sismo que estaba
//    a 236. Un dato incoherente es peor que ningún dato.
// ② Ahora país y sismo salen JUNTOS de la misma fila: se elige el evento con
//    la capital más cercana de cada país y se pinta ESE evento con ESE
//    kilómetro. Una sola fuente por tarjeta, cero cruces de dedos.
// ③ La lista se ordena por cercanía a la capital y se corta en cuatro: la
//    tarjeta más cercana arriba, siempre.
// v402.8 DÓNDE TIEMBLA Y QUIÉN LO CUENTA — el cruce que faltaba desde la v402.4.
// ① Un sismo no dice de qué país es: dice «14 km W of X» y trae coordenada. La
//    casa tiene las capitales REALES de 84 naciones (atlas-data, PAISES_ATLAS
//    con lat/lng), así que cada temblor se empareja con la capital más cercana.
//    Y SE DICE que se mide a la capital: no se dibujan fronteras que no hay.
// ② Ese país (ISO-2) se cruza con el archivo propio: cuántos cables tiene la
//    base de ese país (NewsItem.sourceCountry). Si la base no contesta, el
//    bloque lo declara — «el archivo no contestó» — y no finge un cero.
// ③ Vive en /cruce, donde ya estaba el kilómetro a esta casa: ahora también el
//    kilómetro a la capital y el parte que la casa tiene de ese país.
// ④ Cero cifras a mano: kilómetros calculados con la fórmula de la esfera de la
//    v402.4, cables contados en la consulta.
// v402.7 LA NOTA QUE NO SE PIERDE — primera vuelta del motor de evolución autónoma.
// ① La auditoría de producción (61 rutas, 239 enlaces) halló UN enlace roto: el
//    héroe de la portada apuntaba a /lectura/<clave> de una nota de BBC que ya
//    había salido del cable vivo → 404. Toda nota compartida moría a las 72 h.
//    buscarNota lee ahora la ficha OpenGraph del PROPIO medio (lista cerrada,
//    https, charset respetado); sin título o fecha del medio → página digna
//    «Esta nota ya salió del cable vivo» (noindex) con enlace al original.
// ② 6 títulos con «VANGUARD» doble. ③ docs/ (plan, arquitectura, auditoría,
//    backlog, changelog, pruebas) y scripts/qa/auditoria-movil.py.
// v402.6 LOS NUEVE MÓDULOS (sobre v402.5) — orden del Dueño: «sigue agregando más
// módulos, Vanguard tiene mucho más por mostrar que solo noticias». Elegido por el
// Dueño: sacar a la luz lo que YA existe, sin contenido nuevo.
// ① Inteligencia escondía 16 salas tras una sola puerta y El Cruce y Las diez
//    llaves no colgaban de ningún módulo. Ahora hay 8 módulos públicos (más el
//    Estado): Conflictos · Mapa 3D · Conocimiento · Secretos · Arsenal · Datos
//    vivos · Medios · Juego. Fuente única: components/portada/modulos.ts.
// ② Cada módulo tiene PORTADA PROPIA en /modulo/[id] (PortadaSala + sus salas +
//    «otros módulos») y su barra de pestañas; el sello del módulo lleva a ella.
// ③ /modulos: el índice de la casa. La portada principal estrena «Mucho más que
//    noticias» (Sección 02) con los 8 módulos; la barra móvil cambia Perfil por
//    Módulos (Perfil sigue en Juego) y la cabecera de escritorio lista los 8.
// ④ Cuentas (salas, módulos, en vivo) calculadas de modulos.ts: cero cifras a mano.
// v402.5 EL EJE DEL DÍA — la v402.4 metió las efemérides en /historia como
// diez párrafos y el indicador lo cobró: la sala pasó de 1.117 a 1.305 letras
// por elemento visual. Esta versión arregla la causa, no el síntoma.
// ① components/vanguard/eje-del-dia.tsx — los hechos del día, dibujados en su
//    AÑO sobre un eje cuya escala sale del arco real de la fuente (565 → hoy),
//    con el texto corto debajo (profundización opcional) y aria-label completo
//    en cada punto. Componente de SERVIDOR: cero JavaScript.
// ② /historia: la lista de párrafos pasa a eje; el bloque abre con ilustración
//    de la casa (wikiguerra.jpg, 1408×704 declarados) para que la memoria se VE.
// ③ /cruce: el mismo eje en lugar de su lista — una sola pieza, dos salas.
// ④ Se declara en la bitácora lo que sigue pendiente: las efemérides llegan de
//    una sola fecha y no se pueden filtrar todavía por siglo desde la casa.
// v402.5 TREINTA AJUSTES (sobre v402.4 de ia3, intacta) — orden del Dueño: «sigue mejorando aún más Vanguard,
// 30 que agregarías o mejorarías, y agrégalo ahora mismo». Nada inventado: cada
// ajuste sale de una auditoría de producción (50 rutas en móvil 390×844).
// ① PESO: /armeria 11,1 MB → 2,8 MB (miniaturas 960 px de Wikimedia), /galeria
//    11,4 MB → ~3 MB (miniaturas 720 px, el original al tocar), mech-leela.glb
//    2,4 MB → 665 KB (textura 1024 JPEG, validado), caché de estáticos a 7 días.
// ② ENLACES: /cuartel?sala=<clave> abre la sala pedida; los botones muertos del
//    Teatro Total (/maquina-del-tiempo, /detonacion → 404) y sus URL viejas
//    llegan a su pestaña; /lectura → /cronica; el catálogo deja de enlazar APIs
//    (3 errores 405/403 en consola).
// ③ TÍTULOS: 29 salas decían «… | VANGUARD · VANGUARD»; 5 descripciones de
//    290–360 letras bajan a ≤160; h1 en /vertigo y /vanguard2; /cuartel en el
//    mapa del sitio.
// ④ LECTURA Y ACCESO: salto al contenido, piso de lectura móvil (6–8,5 px →
//    8,5–9,5 px), hoja de impresión limpia, teletipo y «VER FUENTE» tocables.
// ⑤ ENGANCHE: el spot de 30 s en la portada (preload none) con «Enviar por
//    WhatsApp» y «Descargar para tus estados»; las cinco claves de la crónica
//    viajan por WhatsApp; atajos de la app instalada; color de barra #06080c.
// ⑥ PENDIENTES CERRADOS: «FUENTE C» → «MEDIO C», «DESARROLLO» → «EN
//    DESARROLLO»; franjas ilustradas en /verdad-cruda y /escenarios.
// v402.4 LA DISTANCIA DE CASA — lo más único que la casa puede presumir sin
// inventar un número: el cruce que ninguna de las fuentes hace sola.
// ① SALA NUEVA /cruce: los sismos del día (USGS) y las alertas de GDACS se
//    ordenan por la distancia REAL a esta casa, calculada en el render con la
//    fórmula de la esfera (haversine, radio medio 6.371 km) sobre las
//    coordenadas que cada organismo publica. Nadie más pone «qué tembló»,
//    «qué alertó la ONU» y «cuánto me quedó lejos» en la misma pantalla.
// ② /historia gana UN DÍA COMO HOY: las efemérides del día de Wikimedia
//    (CC BY-SA 4.0) entran a la sala de la memoria, con año y texto, y se
//    declaran si la fuente calla. La línea de tiempo de v401.2 sigue intacta.
// ③ /divisas gana EL CAMBIO DE HOY: el tipo de referencia del Banco Central
//    Europeo, vivo, junto a la tabla capturada — sin destruir la tabla.
// ④ Las barras de /cruce se miden contra lo más LEJANO de la lista y se
//    explica en la nota: en esa sala, barra corta significa «al lado».
// ⑤ El punto de mira es explícito y declarado: Santo Domingo. La distancia la
//    pone la fórmula; los datos, USGS y GDACS. Cero cifras a mano.
// v402.3 LAS DIEZ LLAVES — pilar 3 del Dueño, aplicado al pie de la letra:
// «estudiar patrones de fuera y fusionarlos en algo propio, sin copiar código,
// marcas ni diseños». Orden recibida: «extraer herramientas que existen en el
// internet a una lista de 10 herramientas API que cambiarían Vanguard para
// siempre y agregarlas ahora mismo».
// ① DIEZ FUENTES ABIERTAS DENTRO, CON DATO VIVO: USGS (sismos del día), NASA
//    EONET (eventos naturales abiertos), GDACS (alertas ONU/CE), Banco Mundial
//    (pobreza), ACNUR (desplazamiento), Wikimedia (efemérides), Open-Meteo
//    (clima y aire), BCE vía Frankfurter (cambio) y CoinGecko (bitcoin). Nueve
//    peticiones en paralelo, timeout duro de 8 s, caché de 15 min.
// ② SE COPIA EL DATO, NO EL DISEÑO: ni una línea, ni un color, ni una marca
//    ajena. El número entra y se pinta con la tipografía y la escala de la casa.
// ③ SEIS FUENTES QUE PIDEN LLAVE quedan DECLARADAS con su variable de entorno
//    (UCDP, ReliefWeb, ACLED, FIRMS, Cloudflare Radar, OpenSky) — apagadas en el
//    dato y encendidas en la lista: sin llave no se simula un cero.
// ④ SALA NUEVA /herramientas: portada, diez fichas con cifra viva, dos
//    gráficos de barras (categorías de EONET y los cinco temblores mayores del
//    día) y la regla con la que entran. Componente de SERVIDOR, cero JS.
// ⑤ grafico-barras.tsx gana `id` opcional: dos gráficos en la misma página sin
//    pisarse el aria-labelledby.
// v402.2 UNA PORTADA POR SALA — segunda tanda de «LOS CINCO MÓDULOS».
// ① Catorce salas que eran solo texto ganan portada de la casa (ilustración noir
//    del repositorio + cifras calculadas): audios, centinela, voz, música,
//    traductor, espía, pulso-mundial, perfil, escudo, modo, novedades,
//    privacidad, universo y teatro-3d (→ «Arsenal 3D», como su pestaña).
// ② UN SOLO TÍTULO: 16 salas pintaban dos títulos grandes (portada nivel="p" +
//    el h1 viejo). La portada vuelve a ser el h1; el viejo baja a rótulo .vx-h-sala.
// ③ MÁS BASE CONGELADA FUERA: el parte hablado de /audios (emisor-guerra) y la
//    cronología de /pulso-mundial leen los medios vivos, la base de respaldo.
// ④ RESTAURADO lo que un merge pisó: el vestíbulo de /guerra-hoy (v402.0 ②) y
//    el arreglo #418 de /en-vivo, y las entradas v402.0 y v401.2 de la bitácora.
// v402.0 LOS CINCO MÓDULOS — mandato del Dueño: «cada módulo mira sus errores,
//         los que no sirven o son muy similares, corrígelos, funciónalos…
//         no crees nada nuevo, solo copia de los mejores… hasta cinco módulos».
// ① CINCO MÓDULOS (components/portada/modulos.ts): Portada · Mapa 3D ·
//    Conflictos · Inteligencia · Juego, más «Estado de Vanguard» para las salas
//    internas. Barra de pestañas por módulo en la carcasa; /clasico y /modo
//    (duplicados del Cuartel) redirigen a /cuartel; internas con noindex.
// ② LA BASE CONGELADA, CAZADA: en Vercel la SQLite viaja de solo lectura y el
//    refresco escribía en una copia efímera de /tmp. /api/news, /api/pulso
//    (sala En vivo) y /cronica servían cables de hace 2 semanas bajo «EN VIVO».
//    Ahora mandan los medios vivos (lib/portada/notas.ts) y la base es respaldo.
// ③ EN VIVO: el sondeo de 30 s devolvía filas crudas (title/source) y la sala
//    leía t/f → titulares en blanco. Forma única aCableVivo + foto por cable.
// ④ /guerra-hoy = vestíbulo de Conflictos (portada, tablero de frentes, lo
//    último con foto, salas); /cronica rediseñada (5 claves, frente por frente).
// ⑤ HONESTIDAD: Torre y Misión 100 dicen «sin memoria global» en vez de ceros.
// v367.2 LA VOZ MAESTRA — petición del Dueño, textual: «su voz… tiene una voz
//         robótica, no tiene diferentes voces, una voz sin pausa, una voz
//         molesta y lee sin sentido; tampoco explica las noticias, no navega,
//         no te ayuda, no puede tener una conversación larga; necesito que sea
//         experta en geopolítica, que explique navegando y dando ejemplos».
// ① BOCA QUE RESPIRA (src/lib/voz/limpiar.ts): el texto de pantalla se vuelve
//    texto hablado — fuera markdown, URLs, emojis y claves internas (mod:/vg:),
//    «%» → «por ciento», EEUU → «Estados Unidos», cifras pequeñas a palabras —
//    y el discurso se trocea en bloques con PAUSA REAL (260 ms frase, 700 ms
//    párrafo). El motor leía de un tirón: ese era el «sin pausa».
// ② CUATRO PERSONAS (src/lib/voz/decir.ts): locutora, analista, general y
//    cronista, cada una con velocidad, tono y voz preferida propias; censo de
//    las voces del aparato puntuado 0-100 (neuronal arriba, eSpeak abajo), y
//    confesión honesta cuando la mejor voz disponible es robótica por culpa
//    del aparato, no de la casa. Gustos en LS vg3672-voz-maestra.
// ③ EL MAESTRO (src/lib/agente/maestro.ts + saber.ts): cerebro determinista
//    experto — 9 teatros y 15 conceptos escritos a mano (terreno, actores, por
//    qué importa, qué vigilar, error común) — que responde con estructura de
//    analista, cita el archivo REAL con fuente y fecha, navega a las rutas
//    reales de la casa y sostiene 12 turnos de memoria. Cero cifras propias.
// ④ /api/maestro + /voz: el cerebro nuevo por HTTP (mismo contrato que
//    /api/asistente, muro 30/min) y la sala donde se ve, se lee y se oye. El
//    orbe de siempre pasa a este cerebro sin cambiar su interfaz.
// v218.0 EL NÚCLEO — mandato del Dueño: «diseña e implementa gradualmente el
//         NÚCLEO CENTRAL de Vanguard… cada nueva función pueda conectarse al
//         resto del ecosistema sin crear una página aislada».
// ① REGISTRO CENTRAL DE MÓDULOS (src/lib/nucleo/registro.ts): censo de 20
//    módulos reales con nombre, descripción, categoría (REDACCION/MUNDO/
//    SIMULACION/COMUNIDAD/SISTEMA), ruta, permisos (publico/cuenta/dueno),
//    estado (VIVO/BETA/PLAN) y dependencias explícitas mod:/fnt:.
// ② ENTIDADES COMPARTIDAS (tipos.ts + fuentes.ts): 8 tipos (país, región,
//    acontecimiento, documento, fuente, mapa, análisis, simulación) con
//    IDENTIFICADOR ESTABLE vg:<tipo>:<clave>, relaciones tipadas y la
//    frontera de datos: 9 fuentes públicas vs 4 privadas (cuentas,
//    jugadores, telemetría, chat — JAMÁS en búsqueda ni API).
// ③ INTERFAZ COMÚN (ProveedorBusqueda/ResultadoNucleo): los módulos
//    publican y consultan por contrato, sin conocerse internamente. El
//    motor (busqueda.ts) corre 8 proveedores en paralelo con guarda de
//    frontera (esFuentePublica) y fallo honesto por fuente.
// ④ BÚSQUEDA GLOBAL: /api/nucleo/busqueda?q= (muro 30/min) + isla client
//    en /nucleo — SOLO fuentes autorizadas y reales (BD + catálogos);
//    pie por pieza declara qué fuente contestó y cuál falló.
// ⑤ FICHAS Y ENLACES CONTEXTUALES: /nucleo?id=vg:… y /api/nucleo/entidad
//    (muro 60/min) con metadatos reales + chips «CONECTA CON EL NÚCLEO»
//    server-rendered en /conflicto/[tag] y /noticia/[id]. Geografía real
//    país↔teatro (RELACION_PAIS_TEATRO).
// ⑥ NAVEGACIÓN: /nucleo server-rendered e indexable (censo agrupado,
//    mapa de entidades con conteos REALES de la BD, frontera declarada,
//    guía de extensión) + pg:nucleo en Ctrl+K + sitemap weekly 0.7.
// ⑦ CÓMO EXTENDER: src/lib/nucleo/README.md — 4 pasos para añadir un
//    módulo sin tocar el sistema. Compatibilidad total: ninguna ruta
//    movida, ninguna función tocada, cero cambios de esquema de BD.
// ⑧ PRUEBAS: scripts/pruebas-nucleo.mjs — censo íntegro (ids únicos,
//    rutas reales, dependencias existentes), búsqueda real sin fuentes
//    privadas, fichas con enlaces 200, navegación y muro 429.
// v217.0 LA EMISORA — mandato del Dueño: «ve mejorando la voz de Vanguard,
//         que hable más de guerra, tenga más información que explique y
//         pueda cambiar la voz; agrega el permiso de uno enviar audios a
//         Vanguard y uno crear una cuenta de verdad de Vanguard».
// ① EMISOR DE GUERRA (src/lib/emisor-guerra.ts): el parte que EXPLICA —
//    datos REALES de la BD (cables/24h por teatro con groupBy + último
//    titular) + dossier del teatrólogo (qué es y por qué pesa cada frente:
//    Ucrania, Gaza, Ormuz, Taiwán, Sahel, Mar Rojo, Coreas, Sudán, Líbano).
// ② CONSEJO DE VOCES +2: COMANDANTE (grave, voz de mando) y CORRESPONSAL
//    (terreno, rápida). /audios muestra los 6 chips: tocar = probar y
//    dejar elegida; el ajuste fino sigue en VG-ASSIST (v196).
// ③ /audios — LA EMISORA: PARTE DE GUERRA COMPLETO al aire (hablarAgente,
//    anti-traba v196, respeta MUTE) + GRABADOR: permiso de micrófono
//    (getUserMedia, vigía 12 s), MediaRecorder ≤90 s, envío base64 →
//    POST /api/audios (muro 10/h, techo 3 MB) → bytes en MediaFile
//    (kind="audio") + rótulo en AudioComandante (nuevo modelo); GET lista
//    30 con URL /api/media/[id]; muro con reproductor en la página.
// ④ CUENTA REAL: ya viva desde v15/v102/v195 (API auth + modal CREAR
//    CUENTA +300 mon + ritual v213); en /audios su puerta explicada con
//    CTA, y el nombre de la cuenta firma los audios.
// ⑤ PUERTAS: sitemap daily 0.7 + chip de voz nueva en el Consejo.
// v215.0 EL MUNDO — mandato del Dueño: «mejora las guerras 3D, osea como los
//         teatros; Vanguard debe ser un MUNDO 3D donde se vea EN VIVO las
//         guerras de todo el mundo, ciudades y lugares importantes 3D; un
//         modo de espiar el gobierno; un modo traductor en los idiomas de
//         Vanguard; la más alta calidad, fuerza y nunca errores».
// ① /mundo — EL MUNDO 3D: el planeta entero girando (motor GlobeMap3D de la
//    casa, globe.gl + polígonos reales): teatros de guerra ENCIENDIDOS por
//    cables reales de 24 h (anillo pulsante, color por intensidad, el último
//    titular en su etiqueta), 28 PLAZAS DEL PODER (gobiernos, ONU, OTAN y
//    gargantas: Ormuz, Babel-Mandeb, Suez, Panamá, Malaca, Zaporiyia,
//    Ártico), 6 ARCOS de fricción (Rusia▸Ucrania, Irán▸Israel, China▸Taiwán,
//    Coreas, Yemen▸Mar Rojo, Pakistán▸India) y territorios teñidos por
//    tensión. Vista OSCURIDAD/SATÉLITE/NOCHE·ciudades; sondeo /api/mundo
//    cada 60 s (solo con pestaña visible), ?teatro= enfoca, la rotación se
//    detiene al seleccionar (reactividad nueva en GlobeMap3D, sin tocar a
//    nadie), reduced-motion respeta la calma, la página JAMÁS se recarga
//    (ley v190). Server-render con instantánea en el primer byte + JSON-LD
//    CollectionPage + noscript honesto. /api/mundo: muro objeto 30/min.
// ② /espia — MODO ESPÍA (radar de gobiernos): la honestidad como técnica —
//    espía SOLO lo que los gobiernos PUBLICAN: ① índice de tensión por
//    teatro (24 h contra media de 7 días, tendencia ▲▼▶), ② escuchas
//    oficiales RSS (ONU Noticias, OTAN, Defensa EEUU, Casa Blanca, Acción
//    Exterior UE) con reloj de 4.5 s, caché de módulo 10 min y «SIN SEÑAL»
//    honesto (nunca un titular inventado), ③ movimientos de gobierno de la
//    BD real (olor a gobierno/diplomacia). Sondeo manual (botón) — nada
//    automático que no sea dato. revalidate 180.
// ③ /traductor — MODO TRADUCTOR: los 8 idiomas de Vanguard (ES·EN·PT·FR·DE
//    ·IT·ZH·RU) en UNA fuente (lib/idiomas.ts, compartida con /api/traductor
//    y el chip); estudio completo (texto libre ⇄ con núcleo IA + glosario de
//    emergencia) y «LAS ÚLTIMAS NOTICIAS EN TU IDIOMA» (cables reales de
//    /api/pulso traducidos al vuelo). /api/traductor entra al muro (20/min,
//    ley v211) y deja de tener su catálogo duplicado. Chip TRADUCIR ⇄ en
//    CADA /noticia (recuerda tu idioma en vg-traductor-idioma).
// PUERTAS: banners EL MUNDO en portada y /guerra-hoy, «VER EN EL MUNDO 3D»
//    en cada /conflicto/[tag] (→ /mundo?teatro=), MUNDO ● en la barra de
//    cada noticia, barra compartida de las 3 puertas nuevas (barra-mundo),
//    pg:mundo/pg:espia/pg:traductor en Ctrl+K, sitemap 0.9/0.8/0.7.
// Leyes intactas: v125, v189, v190, v200, v201, v211 (muro objeto), v213,
//    v214. QA: tsc 0 · eslint 0 · build EXIT 0 · /mundo, /espia, /traductor,
//    /api/mundo, chip y sitemap verificados con servidor vivo.
// v214.0 LA PUERTA — mandato del Dueño: «agrega el permiso de hablar con la
//         voz de Vanguard y hacer que las personas se registren (hacer cuenta)
//         y poner un modo de seleccionar dónde quiere ir o qué quieren hacer».
//         EL RITUAL DE ENTRADA en 3 pasos (portada, una vez por aparato):
//         ① LA VOZ — el permiso v201 se pregunta aquí (su tarjeta se aparta
//           mientras el ritual vive; mismo storage vg201-permiso-hablar).
//         ② TU CUENTA — crear/entrar con las APIs v15/204 intactas; el
//           registro puede nacer CON modo. ③ TU MODO — «¿qué quieres hacer
//           en Vanguard?» (6 puertas reales: /vertigo, /en-vivo, /guerra-hoy,
//           /zona-cero, /mision, /): vg-modo en el aparato + Account.modo en
//           la nube vía POST /api/auth/modo (muro objeto, DUEÑO ilimitado).
//         + /modo: la casa permanente del selector (modo + cuenta), franja
//           TU MODO en portada, pg:modo en Ctrl+K, /modo en sitemap (0.6).
//         Leyes intactas: v189/v190 (nada bloquea, nada navega solo — el
//         salto al modo SIEMPRE es un toque), v201 (una sola voz, el habla
//         pedida funciona, la proactiva respeta el permiso), v105 (el
//         Navegador manda DENTRO del SPA; los modos mandan ENTRE páginas).
// v181.0 EL AGENTE TOTAL — «agente que van por ti a lugares solo por decirle
//         y puedes editar y mira vanguard solo hablando» + «el otro vanguard
//         tiene el mismo bug: se queda cargando y nunca termina»:
// (1) LA VOZ VA POR TI A LOS LUGARES: rama determinista "ficha" — «muéstrame
//     la ficha de Ucrania / abre gaza / la carta VG-05» navega a LA COLECCIÓN
//     DE GUERRA y ABRIR LA CARTA con su ceremonia completa (descubrir, sello
//     fechado, placa GTA de conflicto, sonido): mirar Vanguard solo hablando.
// (2) LA VOZ EDITA LA CASA: rama determinista "idioma" — «cambia el idioma a
//     inglés» cambia el idioma de la plataforma EN VIVO (store persistente) y
//     el agente confirma EN EL NUEVO idioma; «edita mi perfil» → sala PERFIL.
// (3) EL RESCATE TOTAL (bug del otro aparato): ④ cheque de capacidades ES5
//     puro ANTES del bundle (Promise/Map/Set/fetch) — navegador que no puede
//     parsear recibe mensaje honesto, no una cortina eterna; ⑤ VIGÍA
//     POST-CORTINA fuera de React: si __vgvivo no llega (20s/68s), barra
//     honesta con RECARGAR que se retira sola si la casa respira tarde.
// (4) VIGILANTE EXTERNO por cron (30 min): health + RSS + relevo — el server
//     zombi (RSS 2176MB con vigilante muerto, la causa real del «cargando y
//     nunca termina» de hoy) ya no vuelve a quedar solo.
// v159.0: EL ATERRIZAJE — «recuerda que soy de móvil, aún no veo nada de
//         sentido, todo desordenado». Diagnóstico con capturas reales de
//         iPhone: la intro nacía casi negra, el piloto aterrizaba en una SOPA
//         (12 capas DOM peleándose + sala genérica gigante + mundo de zona
//         sangrando) y la CIUDAD v158 solo se veía si tocabas MENU.
// (1) EL ATERRIZAJE EN LA CIUDAD: terminada la ceremonia (o el reencuentro),
//     el mundo VUELA SOLO hasta la metrópolis — la ciudad ordenada ES la
//     pantalla de inicio; un edificio por módulo, una sola acción clara.
// (2) INTRO BRILLANTE: el sol acompaña a la cámara durante la ceremonia —
//     el globo muestra su cara iluminada, el logo dorado manda (antes: un
//     disco negro y un texto sr-only invisible).
// (3) LA DIETA HUD (móvil): PULSO, RADIO, cofre, clúster de retención, la
//     «×» suelta y la barra de zonas DOM duermen cuando el universo 3D vive
//     (data-vg-retencion extendido + capsulaMovil en page.tsx). Una pantalla
//     móvil = un foco.
// (4) SALA HÉROE ÚNICA: en móvil el mundo de zona y sus títulos duermen
//     mientras la sala manda (visibleZona respeta salaHeroMovil) — cero
//     mezcla de gigantes, menos draw calls, cero lag.
// (5) EL ATERRIZAJE PERFECTO: la sala ya no nace varada a mitad del vuelo
//     de descenso (QA la cazó a y=8.9 fuera de la mira) — despierta Y se
//     re-ancla en la pose final al posar la cámara.
// (6) BONO DIARIO y MANUAL DEL COMANDANTE ESPERAN: nada tapa la metrópolis
//     al aterrizar; se sirven cuando el piloto sale a un módulo.
// Herencia v158: LA CIUDAD (metrópolis fija, entrada/salida cinematográficas,
// cielo ámbar, naves, farolas, rótulos a 45°) y todo lo anterior.

// v160.0: EL VACÍO LIMPIO — la ciudad se lee como un cartel de neón en la noche.
// (RENUMERADA: la v159.0 ya era EL ATERRIZAJE, publicada antes en esta misma era.)
// (1) «no me gusta que en el fondo haya un planeta y estructura nada que ver»
//     → al abrir la ciudad el planeta, su atmósfera, las partículas, el logo y
//     los marcadores DUERMEN; el cielo ámbar se sustituye por una cúpula NEGRA
//     con estrellas propias — la metrópolis flota en un vacío legible.
// (2) «las casas están feas» → torres de VIDRIO OSCURO (metal 0.9) con columna
//     de neón, corona luminosa, retícula de ventanas 4×3, rótulo con RESPALDO
//     oscuro de filo vivo y una LÍNEA DE SENTIDO que dice qué hay dentro.
// (3) «no preguntas si quieres entrar» → tocar un edificio YA NO entra solo:
//     un panel 3D anclado a la cámara pregunta «¿ENTRAR?» con SÍ y NO reales
//     (raycast, sonido, auto-cierre a los 9 s, ESC/VOLVER lo retiran).
// (4) «el contenido es pobre, no se entiende y aburrido» + «cuando uno se
//     mueva al rededor aparezcan elementos» → LOS REVELADOS: 8 núcleos de
//     datos brotan del vacío al volar cerca (consejos reales, teatros en
//     guerra, nivel/monedas/racha del piloto) y vuelven a dormir al alejarte;
//     contador «HALLADOS n/8» sobre la puerta convierte el vuelo en expedición.
// Herencia v159 EL ATERRIZAJE (aterrizaje automático en la ciudad, intro
// brillante, dieta HUD móvil, sala héroe única) y v158 LA CIUDAD (metrópolis
// anclada y=10.6, avenida + 16 manzanas, vuelo ida/regreso, corredor propio).
// v161.0: LA CIUDAD VIVA — «sigue mejorando buscando bugs y agregando más
// contenido». La expedición de la ciudad deja de ser estática:
// (1) DATOS EN VIVO: dos revelados nacen «SINTONIZANDO…» y un latido a
//     /api/presence los reescribe con la presencia REAL del servidor —
//     «N OPERADORES EN LÍNEA AHORA MISMO» y «RÉCORD DE LA CIUDADELA · N A LA
//     VEZ». Sin señal, los lemas de espera siguen siendo válidos.
// (2) MÁS CONTENIDO: la avenida ahora esconde DOCE datos ocultos (antes 8)
//     y en móvil SEIS (antes 4) — edificados con datos reales: teatros en
//     guerra, nº de edificios de la ciudad, versión del universo, nivel/
//     monedas/racha del piloto y consejos de vuelo.
// (3) LA RECOMPENSA DEL EXPLORADOR: hallarlos TODOS vuelve el letrero ORO
//     («¡EXPEDICIÓN COMPLETA!») y paga +150 monedas +50 XP una vez por
//     sesión (vg:ciudad-recompensa → la Casa paga con toast).
// (4) BUG DE LA VAPOR-VENTANA (cola v158): COLISIÓN SUAVE CON LAS TORRES —
//     el caza ya no atraviesa los edificios: cada manzana empuja por el eje
//     menos profundo y mata la velocidad entrante (mismo espíritu que los
//     límites que deslizan del v148); rozar es planeo, no fantasma.
// v162.0: LA MEGAPÓLIS — «sigue agregando más contenido completo de
// vanguard, todo el sitio de vanguard súmalo… las ciudades, mejóralas».
// (1) TODO EL SITIO EN LA CIUDAD: la Casa envía el catálogo COMPLETO
//     (antes solo 5 pestañas por sección) y cada sección levanta junto a
//     su torre un TÓTEM DE MÓDULOS: columna de neón + corona girando + una
//     PLACA por cada módulo de la sección (2 columnas × 9) — las 147
//     pestañas del sitio son tocables y abren SU módulo exacto (misma
//     pregunta ¿ENTRAR? con SÍ/NO de la v160).
// (2) EL RÓTULO DE PROXIMIDAD: un SOLO texto 3D compartido se re-escribe
//     por cirugía (dispose + rebuild) para revelar el nombre de la placa
//     más cercana al volar — 147 módulos legibles sin 147 letreros vivos
//     (billboard a cámara, búsqueda cada 6 frames, cero fugas).
// (3) LA ISLA CRECE: plataforma 12.6×16.2 (antes 9.8×15.4), dos CALLES
//     LATERALES con neón cian conectan las torres con sus distritos de
//     placas, farolas extra en escritorio, corredor de vuelo rMax 10.2→11.8
//     y COLISIÓN SUAVE también con los tótems (x 0.58 · z 0.3).
// (4) MÁS CONTENIDO: revelados reescritos con la MEGAPÓLIS («N TORRES · M
//     MÓDULOS TOCABLES», «LOS TÓTEMS GUARDAN TODO EL SITIO»), tótems que
//     nacen en cascada tras las torres y coronas que giran con vaivén.
// Herencia v161 LA CIUDAD VIVA (presencia en vivo, 12 revelados, recompensa
// del explorador, colisión con torres) y todo lo anterior.
// v163.0: LA CIUDAD TALLADA — «sí a todo, pero haz el fondo negro con
// decoraciones del módulo; agrega los módulos completos; los edificios,
// las casas mejoradas; mejora los modelos».
// (1) LAS TORRES TALLADAS: cada edificio se esculpe en 3 CUERPOS con
//     retranqueos (base 0.94 → cintura 0.78 → corona 0.60), PORTAL de
//     entrada con pilares y dintel de neón mirando a la avenida, corona
//     luminosa ajustada al cuerpo alto y ANTENA con baliza que PARPADEA
//     por fases — silueta de rascacielos de verdad, no un bloque pintado.
// (2) LAS DECORACIONES DEL MÓDULO: el vacío negro alrededor de cada torre
//     se puebla con 3 piezas temáticas que ORBITAN despacio (2 en móvil):
//     satélites espía en OSINT, cazas y cajas en el HANGAR, monedas y
//     gemas en el MERCADO, carpetas desclasificadas en el ARCHIVO, ondas
//     de audio en la EMISORA, monolitos rotos en OJOSCURO, redes de nodos
//     en SOCIAL, engranajes en SISTEMA, matraces en EXPERIMENTAL… — 16
//     distritos reconocibles por lo que vuela a su lado, con carril de
//     órbita tenue en escritorio. Nada de proxies: no roban toques.
// (3) VENTANAS ENCAJADAS: la retícula vive en CADA cuerpo (base + cintura)
//     — nada flota fuera del edificio tras los retranqueos.
// Herencia v162 LA MEGAPÓLIS (146 placas de módulo en tótems, rótulo de
// proximidad, colisión con tótems) y v161 LA CIUDAD VIVA y todo lo anterior.
// v164.0: LA REDACCIÓN EN VIVO — «completa vanguard 3D: las noticias en vivo
// y más, el menú de vanguard 3D completamente, también todas las
// informaciones, y todo texto que tenía vanguard 3D, y los juegos también».
// (1) LA REDACCIÓN EN VIVO (salas-3d.ts): la sala de noticias RESPIRA —
//     cartel rojo EN VIVO con latido de cabina (1.4 Hz), contador de
//     ESPECTADORES reales (/api/presence) y FARO DE ÚLTIMA HORA: anillo
//     dorado que late alrededor del núcleo cuando el cable más nuevo nació
//     hace menos de 15 minutos (news-panel manda ultimo/ultimoTitulo).
// (2) EL TELETIPO DE LA CIUDAD (mundo-webgl.tsx): el titular EN VIVO flota
//     sobre la plaza de la megápolis — cartel rojo de ÚLTIMA HORA que late
//     + titular REAL del feed (sintonizarTeletipo: 1 fetch/min a /api/news
//     al abrir la ciudad; onTeletipoEv re-escribe en vivo si el módulo
//     noticias emite). Billboard a cámara SOLO yaw — nunca persigue. La
//     ciudad entera respira con las noticias aunque nunca abras el módulo.
// (3) LA GALERÍA DE JUEGOS (salas-3d.ts): sala insignia nueva — los juegos
//     REALES de Vanguard como CARTUCHOS 3D con su puntuación, el trofeo
//     dorado girando con aros en órbita, la partida en curso latiendo y
//     JUGAR tocable desde dentro del mundo (vg:sala3d-accion jugar).
//     ARCADE emite sus 8 cartuchos con récords reales + juego del día en
//     oro; MINIJUEGO emite Threat Assessment + récords del piloto.
// (4) TODO TEXTO EN 3D: el emisor universal llega a 17 módulos nuevos —
//     redacción, enciclopedia, atlas del poder, sala OSINT, briefings,
//     canal brief, comunidad, escuadra, retos diarios, briefing diario,
//     en vivo, directos, notificaciones, recompensas, apuestas de guerra,
//     torneos y wikiguerra — cada sala de módulo muestra SU contenido real
//     en filas de cristal con valores en oro y barras de volumen.
// Herencia v163 LA CIUDAD TALLADA (torres esculpidas, decoraciones por
// distrito), v162 LA MEGAPÓLIS (146 placas) y todo lo anterior.
// v165.0: LA SALA COMPLETA — «cuando entre a un módulo-casa este el módulo
// COMPLETO, no solo el encabezado... toda la información que está en
// Vanguard sea 3D... y que pueda poner el vanguard 2D o 3D».
// (1) LA SALA DE CONTENIDO CRECE: 9 filas en escritorio / 7 en móvil
//     (antes 7/7), cada fila con su VALOR en oro, barra, imagen y —cuando
//     el panel la manda— su BOTÓN de acción real (comprar / invertir /
//     cobrar / vender / abrir / depositar) que ejecuta DE VERDAD vía
//     vg:sala3d-accion. El pie honesto «+N MÁS EN EL PANEL» confiesa lo
//     que queda en la consola.
// (2) EL DETALLE DE PROXIMIDAD: al volar CERCA de una fila, SU información
//     nueva brota en letras doradas que VAN Y VIENEN (entra flotando, sale
//     desvaneciéndose) con una aguja que la señala y billboard solo-yaw —
//     la sala le contesta al piloto que se acerca a mirar.
// (3) EL MONUMENTO: toda sala de contenido estrena su FIGURA GRANDE —
//     torre de 3 cuerpos coronada por la INICIAL del módulo en letras
//     enormes girando con aro orbital — se ve desde lejos y firma la sala.
// (4) LA ECONOMÍA COMPLETA EN 3D: la BOLSA estrena lista de mercado viva
//     (10 activos con precio y %) + CARTERA del piloto, tocables:
//     INVERTIR compra 1 unidad con su comisión, VENDER liquida la
//     posición. MERCADOS DE GUERRA deja de ser figura+encabezado: miedo,
//     sanciones y TODAS las cotizaciones en volumen. TIENDA manda el
//     CATÁLOGO COMPLETO (14 items con descripción): cofres + estantería
//     con COMPRAR. DIVISAS: casa de cambio con COMPRAR/VENDER reales.
//     HACIENDA: sueldo COBRABLE y bóvedas (depositar/abrir) desde el mundo.
// (5) EL INTERRUPTOR 2D ↔ 3D: píldora fija en todas las pantallas —
//     2D duerme el universo y manda la consola plana clásica; 3D lo
//     despierta (el reencuentro evita repetir la ceremonia). Y desde la
//     consola 2D, CADA módulo estrena su botón VER EN 3D (PanelHeader):
//     todo vanguard 2D se puede volver 3D módulo a módulo.
// (6) LOTE INFORMATIVO: espionaje (agentes, trampas, encubierto), radar
//     de desinformación (veracidad + teorías), alianzas (clan, guerra,
//     ranking, canal) y gobierno (presidente, cargos, decretos, ranking)
//     muestran SU contenido real en filas de cristal.
// ═══════════════════════════════════════════════════════════
// v166.0 LA CASA HABITADA — «el fondo que sea creado por el módulo;
// la información va llegando con el tiempo y por el movimiento; cada
// módulo parezca una casa y voy entrando por habitaciones; ese 3D
// está feo, sí es difícil moverse».
// (1) EL FONDO CREADO POR EL MÓDULO: al entrar a una casa, su acento
//     PINTA el universo — cúpula shader propia (cenit profundo →
//     horizonte vivo del color del módulo, hazes girando lento,
//     estrellas teñidas del acento) y el planeta con todo su corte
//     DUERMEN. Cada módulo genera su propio fondo; al salir, el
//     mundo despierta (gen-counter anti-tweens-peleando).
// (2) LA CASA CON HABITACIONES: la sala de contenido nace FACHADA con
//     PORTAL (título sobre la puerta + arco vivo) y DENTRO: vestíbulo
//     + 2 habitaciones (paredes de vidrio, lámpara, zócalos, umbral
//     ardiente, letrero SALA II/III, estanterías de filas mirando al
//     centro, CUADROS GRANDES enmarcados con las imágenes y el CRISTAL
//     grande sobre columna de luz). El monumento con la inicial vive
//     en el vestíbulo. Todas las acciones reales siguen tocables.
// (3) LA INFORMACIÓN LLEGA CON EL TIEMPO Y POR EL MOVIMIENTO: el
//     vestíbulo nace encendido y cada habitación DORMIDA despierta
//     SOLA (olas ~6s) o cuando el piloto ENTRA a la sala anterior
//     (cámara leída en local de la casa) — la lámpara se enciende,
//     el vidrio sube y las filas entran en CASCADA. La info nunca
//     llega de golpe: llega cuando el piloto la gana.
// (4) EL BOTÓN AVANZAR (móvil): moverse YA NO es difícil — un dedo
//     MANTIENE el avance (misma física del teclado) y el otro mira;
//     y DENTRO de una casa el vuelo se vuelve FINO (55% de gas) para
//     atravesar puertas sin pasarse de largo.
// (5) MÓDULO SIGUIENTE: historia (12 guerras con eras y bajas),
//     estadísticas (6 stats + actividad real) y racha (récord,
//     botín, escudo) entran al emisor universal — sus casas 3D ya
//     están habitadas.
// Herencia v165 LA SALA COMPLETA y todo lo anterior.
// Herencia v164 LA REDACCIÓN EN VIVO y todo lo anterior.

// v167.0: EL ATERRIZAJE EDUCADO — la ronda 19 de caza de bugs entra en
//         producción sobre LA CASA HABITADA (la v164 local «LA CASA DE LAS
//         HABITACIONES» se RENUMERA: el remoto ya tomó v164-v166 con las
//         habitaciones y el fondo del módulo; esta ronda entrega LO QUE
//         FALTABA: tres bugs graves encontrados en QA E2E con flujo real).
// (1) EL ATERRIZAJE RE-ABRÍA LA CIUDAD ENCIMA DEL MÓDULO: los 7 reintentos
//     ×900ms de aterrizajeCiudad corren hasta ~11s tras el boot — si el
//     piloto entra a un módulo en esa ventana, un reintento tardío llamaba
//     abrirCiudad() y la ciudad VIVÍA PARA SIEMPRE encima del módulo, con
//     la sala sin anclar (verificado por cirugía: anclarSala@7915 SEGUNDO
//     de abrirCiudad@8533). TRIPLE GUARD: (a) ciudadCerradaAlgunaVez — un
//     cierre de ciudad es SIEMPRE acción del piloto; (b) salaLlaveArranque —
//     el mundo recuerda la PRIMERA sala que vio y el aterrizaje se retira
//     cuando la llave activa cambia (inmune al timing de hidratación de la
//     Casa); (c) el reintento compara la llave, no la pestaña.
// (2) SALAS VARADAS INVISIBLES: una sala montada a mitad de un vuelo (el
//     guard de v159 la deja dormida para no nacer varada) necesitaba que
//     el vuelo fuese DE CIUDAD para re-anclarse en su onDone — si el vuelo
//     era el de la ceremonia, la sala quedaba INVISIBLE para siempre.
//     WATCHDOG salaAnclaPendiente en el loop: en cuanto el vuelo suelta la
//     cámara, la sala se ancla, se acopla la pantalla y despierta.
// (3) TEXTO MICROSCÓPICO EN MÓVIL (cola v159): las letras informativas de
//     las salas genéricas suben 1.3× (0.052→0.068, prof 0.02) y las placas
//     de datos pasan de 4 en dos filas a 2 grandes en una fila (escala
//     1.22) — legible de verdad en el aparato del Dueño.
// QA v167: entrada a un módulo a los 4.5s del boot (dentro de la ventana de
//     reintentos) → ciudad:false, salaVisible:true, pantalla 899px escritorio
//     / 358px móvil; habitaciones por tiempo (8s sintéticos → 1/3) y por
//     movimiento (5.3m reales → 3/3); consola 0 errores.
// Herencia v166 LA CASA HABITADA y todo lo anterior.
// (v167.0 EL ATERRIZAJE EDUCADO pasó a la historia; ver la cola del archivo
//  para la versión viva y su crónica completa.)

// v168.0: LA PARIDAD TOTAL — la ley #25 se cumple: el 2D es la verdad y
//         el 3D la alcanza. Dos mandatos del Dueño en una ronda:
// (1) PARIDAD 2D→3D DE LAS SALAS GENÉRICAS: 98 paneles que vivían como
//     estación informativa (letras + placas) ahora EMITEN SU CONTENIDO
//     REAL por el emisor v165 (use-sala3d-contenido): filas de cristal
//     con título arriba, datos en filas, barra de volumen y ACCIONES
//     REALES por raycast (comprar/invertir/votar/jugar/cobrar/reclamar…
//     — el mismo handler que el botón 2D). 129 paneles emiten en total;
//     el mundo asciende la sala genérica→contenido al vuelo. Fix de
//     paso: divisas mandaba la acción en MAYÚSCULAS y el oyente esperaba
//     minúsculas — contrato verbatim documentado.
// (2) EL MAPA FUERA DE LA INTRO («elimina el mapa de la intro»): la
//     ceremonia ya NO abre con el planeta de frente ni los marcadores de
//     guerra latiendo. Cámara nace en PANTALLA DE TÍTULO (logo dorado +
//     estrellas, planeta solo asoma abajo como escenario); fases
//     «globo»/«marcadores» eliminadas (mundo-webgl) y «earth»/«conflict»
//     eliminadas del cine sin WebGL (intro-cinematica, 8.3s→6.8s). El
//     mundo real (atmósfera + teatros) se enciende AL ENTRAR
//     (encenderMundo) — paridad exacta con el reencuentro.
// Herencia v167 EL ATERRIZAJE EDUCADO (triple guard intacto) y todo lo anterior.

// ════════════════════════════════════════════════════════════
// v169.0 LA CONSOLA PLANA (ia1 · ronda 2D del Dueño: «ve trabajando en lo 2D»
//         mientras ia2 lleva el 3D en su rama ia2/v168.0 — número libre v169).
// RONDA 19 (continúa): dos bugs graves del mundo 2D, cazados en QA E2E con
//         navegador real (agent-browser, producción next start, no dev).
// (1) EL HOME 2D INVISIBLE: al entrar por primera vez al modo 2D desde la
//     ciudad, la cadena 3D de la Casa (diorama-v137→cuna-v139→flotador-v138,
//     perspective + translateZ(-640px) rotateX(14deg) de v139Entra) podía
//     quedar proyectando el panel DETRÁS del mundo v138 (cielo estrellado):
//     el home nacía VACÍO con ~1500px de hueco inalcanzable (DOM sano,
//     opacity 1, layout en offset 0 — pero pintado fuera de vista). Cura:
//     html[data-vg-modo="2d"] APLANA la cadena completa (transform/animation
//     none, flat) — el 2D es la «consola plana clásica» y ahora NACE plana,
//     legible y completa desde el primer frame. Contrato 60 FPS intacto.
// (2) EL INTERRUPTOR SIN MEMORIA (cola v165): recargar devolvía siempre al
//     3D contra la elección del piloto. Cura: localStorage vanguard-modo —
//     recargar en 2D nace en 2D (el universo ni monta), la cortina de boot
//     ya no espera el latido WebGL (layout.tsx: modo2d ⇒ pesado=false) y la
//     consola da señal de vida propia (window.__vgvivo). Default sin
//     memoria: la ciudad sigue siendo el hogar (3D).
// QA v169 (agent-browser + next start, http 200, rss 198MB): boot directo a
//     2D con cortina fuera, home plano con héroe+manifiesto+ZONA CERO+rival+
//     noticias reales (Al Jazeera/RT/France 24) alcanzables por scroll,
//     pestaña ANÁLISIS (WORLD CRISIS) viva, tsc 0, build limpio.
// Herencia v168 (ia2, rama en vuelo) y todo lo anterior.

// v170.0: LA CONSOLA HERMOSA — el Dueño: «más hermoso visualmente, más fácil
//         de navegar, fluido — sí a todo, sigue con las propuestas».
// (1) EL RIEL DE SECCIÓN (navegación que faltaba): con ~160 módulos, saltar
//     de hermano en hermano obligaba a abrir el menú (M) o el buscador.
//     Ahora los hermanos de TU sección viven SIEMPRE a un toque, pegados
//     bajo la franja de cromo (sticky 165/199): chip de identidad de sección
//     con su acento + píldoras de cristal + la pestaña viva brilla en oro.
//     En la NUEVA PESTAÑA el riel se convierte en lanzador de las 16
//     secciones. Plegable (persistente, vg170-riel) y con fade honesto en
//     los bordes del scroll.
// (2) RECIENTES DE LA CASA: el camino que ya aprende La Cama (cama-store
//     recientes, persistido) viaja a la derecha del riel (escritorio) —
//     tus últimas salas a un toque, con el punto de color de su sección.
// (3) PREFETCH REAL — EL ASCENSOR PRIVADO: pasar el ratón por una píldora
//     del riel (o por una pestaña de la franja, vg:prefetch-tab) baja el
//     chunk del módulo ANTES del click; abrir una sala pasa de «Cargando
//     módulo...» a instantáneo. Mapa curado de ~45 módulos de alto tráfico
//     deduplicado por webpack con los dynamic() existentes; una vez por
//     módulo y por sesión.
// (4) AURORA DEL ACENTO: la casa se tiñe del color del mundo activo —
//     lavado radial fijo que respira var(--vg-acc) (oro INICIO, cian
//     INTELIGENCIA, verde MERCADO...), transición de 1.2s al cambiar de
//     sección; el CSS la apaga sola en los modos 3D y reduced-motion.
// (5) FRANJA PULIDA: línea de acento bajo la franja de cromo; ESQUELETO
//     HERMOSO: el «Cargando módulo...» ahora respira con shimmer del acento
//     (el skeleton era la cara aburrida de la casa).
// (6) FLUIDEZ: blur contenido en móvil, chispas v139 bajan el volumen en la
//     consola plana (0.55), rueda vertical desplaza el riel, overscroll
//     contenido. (contain:paint descartado a conciencia: rompería las
//     cadenas preserve-3d del diorama/cuna/flotador.)
// QA v170 (agent-browser + next start, db up): riel visible escritorio y
//     móvil 390px (38px, scrollable, sin overflow), sticky correcto bajo la
//     franja (strip 160 / riel 199), píldora navega (NEWS abrió pestaña),
//     plegado persiste (vg170-riel), NUEVA lanza las 16 secciones, prefetch
//     E2E verificado con hover real (+2 chunks en performance), 0 errores
//     de consola, tsc 0, build limpio.
// Herencia v169.0 LA CONSOLA PLANA y todo lo anterior.

// v171.0: LA FILA CERO (ia1 · ronda 2D, mandato vigente «más hermoso, más
//         fácil de navegar, fluido»). Tres piezas:
// (1) MERGE ia2/v168.0 (revisión cruzada aprobada): la ley #25 aterriza en
//     main — 129 emisores de contenido real + acciones reales por raycast
//     (QA E2E: «INVERTIDO DESDE EL MUNDO 3D: +1 USDX @ 114.11», saldo
//     MON 290→175) + el mapa fuera de la intro. scripts/serve.mjs recreado
//     (doble fork PPID 1) y persistido con git add -f.
// (2) LOS FAVORITOS — FILA CERO DEL RIEL (idea estrella del inbox v170):
//     la estrella de cada píldora fija el módulo al INICIO del riel para
//     siempre (persistente vg171-favoritos, storage blindado); los fijados
//     viajan con el punto de color de su casa aunque vivan en otra
//     sección (patrón pestañas fijadas v108, sin duplicados); recientes ya
//     no muestran lo que es favorito. El círculo de navegación se cierra:
//     tus salas de siempre a un toque, sin menú y sin búsqueda.
// (3) VERDAD EN LOS IDIOMAS: holo.entrar en los 8 idiomas ya no dice
//     «TOCA EL GLOBO» (el globo ya no participa de la intro desde v168);
//     el hint de la intro ahora usa el i18n real del piloto (antes
//     hardcodeado en español); TOAST HONESTO en VER EN 3D: si la sala no
//     vive en una ZONA del universo (ZONAS_WGL), el toast dice «toca el
//     edificio de este módulo en la ciudad» en vez de prometer un vuelo
//     que no va a ocurrir (queja del QA del merge v168).
// Herencia v170.0 LA CONSOLA HERMOSA y todo lo anterior.

// ════════════════════════════════════════════════════════════
// v172.0 EL PULSO DE LA PARIDAD (ia2 · rama ia2/v172.0 — la cola viva del
//         inbox #16, aprobada por el Dueño con «si a todo»). La paridad ya
//         existe (v168) y ya vive en main (v171): ahora hay que MEDIRLA y
//         sostenerla. Tres piezas:
// (1) TELEMETRÍA 3D vs 2D (⭐ idea estrella del inbox #16): nuevo
//     src/lib/telemetria-paridad.ts (zustand persist vg172-telemetria,
//     storage blindado, rollover diario UTC) — dos puntos únicos de medición:
//     el raycast del mundo (g.tipo === "sala", se saltan "fila" y "__pagina")
//     cuenta 3D; la caja de la Casa (game-store.spendCoins) cuenta 2D y
//     EXCLUYE los motivos «desde el mundo 3D» para no doble-contar. La
//     cuenta vive en el PERFIL: bloque «Pulso de la paridad» en el panel 2D
//     (totales, % del pulso, hoy, top salas 3D, última acción, reiniciar) y
//     línea PARIDAD 3D/2D extruida en la sala insignia del agente (verde si
//     el mundo manda, azul si la Casa gana por ahora). Sin tocar nada visual.
// (2) SONIDO DE CASCADA (idea #1): el ascenso genérica→contenido suena —
//     una gota de cristal (sine 640Hz·pitch, 70ms, ganancia susurrada) por
//     cada fila revelada en el stagger 130ms de la casa de vidrio, con
//     pitch ascendente 1→~1.7; el mundo presta su AudioContext por el nuevo
//     CtxSala3D.sonar. Diferencia el ascenso de la estación informativa.
// (3) PAGINACIÓN 3D UNIVERSAL + DENSIDAD ADAPTATIVA (ideas #4/#2): el pie
//     honesto «+N MÁS EN EL PANEL» muere — todo lo que no cabe en la casa
//     ES TOCABLE. Las placas doradas SIGUIENTE 2/3 · ATRAS 1/3 (patrón BOLSA)
//     viven al pie de la última habitación; el raycast las resuelve EN EL
//     MUNDO (accion "__pagina" → Sala3DInstancia.paginar → pintar la página,
//     clamp + firma anti-churn intacta; nunca viaja a la Casa ni se cuenta
//     como acción). Mismo estante (7 móvil / 9 escritorio) pero el resto
//     alcanzable: densidad primero (ley móvil), cero filas perdidas.
// Herencia v171.0 LA FILA CERO y todo lo anterior. Guards v167 intactos.
// ════════════════════════════════════════════════════════════
// v174.0 LA CASA EN VIVO (ia2 · REENUMERADA: el remoto tomó v173.0 con LA
//         AGENCIA CENTRAL mientras esta ronda navegaba — misma ley v170/v172.
//         ORDEN DIRECTA del Dueño:
//         «los mejores gráficos, que se actualice solo, copia los sitios
//         parecidos sin vergüenza y ELIMINA ese modo 3D»). Nota: la ronda
//         v173.0 remota (LA AGENCIA CENTRAL) trajo una SALA 3D de mapa
//         mundial — muere con el universo por la misma orden; su obra 2D
//         (motor de impacto, EL CENTRO MUNDIAL, /api/news enriquecida) se
//         conserva íntegra. Dos cirugías:
// (0) ADIÓS AL UNIVERSO: mundo-webgl.tsx (6.411 líneas), salas-3d.ts,
//     mundos-3d.ts, hud-3d.ts, ciudad-hero.tsx e intro-cinematica.tsx
//     salen del repo; page.tsx pierde 29 KB de maquinaria 3D en 51
//     operaciones atómicas (ceremonia, cápsula, holo, modo mundo,
//     interruptor 2D/3D, VER EN 3D, portales, dispatchs vg:sala3d*).
//     El emisor use-sala3d-contenido duerme con la MISMA firma — 129
//     paneles sin cambiar un byte. NavZonas se trasplanta a nav-zonas.tsx
//     (4 zonas, sin botón MUNDO). La cortina de arranque ya no espera al
//     universo: la casa plana se funde sola (solo /vanguard2 sigue pesado).
// (1) MERCADO REAL EN VIVO (los grifos de los grandes sitios, sin keys):
//     NUEVA /api/mercado — cripto vía Binance (batch 24hr + klines 1m),
//     acciones/índices/divisas vía Yahoo Finance chart — cache en memoria
//     (4s cripto / 30s yahoo / 45s velas) y fallback simulado sembrado si
//     un grifo se corta: 32 activos (10 cripto, 10 acciones, 6 índices,
//     6 divisas) con chispa de 60 puntos. NUEVO hook useMercadoVivo
//     (latido 5s, pausa honesta con la pestaña dormida, flash sube/baja).
// (2) EL HUB «MERCADO EN VIVO» — héroe de la portada: cinta de tickers
//     que camina sola (marquee 48s, pausa al hover), gráfico de velas 1m
//     con volumen (lightweight-charts, el motor open-source de TradingView,
//     ya estaba en el package.json), lista de seguimiento con chispas SVG,
//     pestañas por clase y flash verde/rojo en cada tick. QA con navegador
//     real: BTC $80-81k en vivo, velas reales de Binance, watchlist 32
//     activos, click NVDA cambia el gráfico, móvil 390px sin overflow.
// (3) LA LECCIÓN DEL DIORAMA: la cuna-v139 respira (rotateX) sobre un
//     escenario de 20.000px y proyecta el módulo superior FUERA del
//     viewport al compás del ciclo (medidas fantasma -9.999/-17.829).
//     Un terminal de datos exige horizonte firme: flotador y cuna se
//     estabilizan donde vive .vg173-terminal (:has, gate data-vg-3d).
// Herencia v172.0 y todo lo anterior. El three.js que queda es de las
// piezas propias (teatro-guerra, hangar, zona-cero, globos): no es el modo.
// ════════════════════════════════════════════════════════════

// v173.0: LA AGENCIA CENTRAL (RENUMERADA: el remoto tomó v172.0 con EL PULSO DE LA PARIDAD antes del retiro del empleado 2 — la crónica queda v171 → v172 → v173) — el mandato del Dueño: «que Vanguard sea el
//         MAYOR CENTRO DE NOTICIAS DEL MUNDO, con noticias en vivo por
//         IMPORTANCIA E IMPACTO, cada una con su pie de foto e información,
//         y mapas interactivos 3D que uno pueda ver en primera persona para
//         ver gráficos de guerra y noticias en vivo». Adiós empleado 2:
//         Vanguard ahora es obra de una sola casa.
// (1) EL MOTOR DE IMPACTO (src/lib/impacto.ts): cada cable del planeta
//     recibe su PUNTUACIÓN 0-100 determinista (vocabulario de la guerra +
//     etiqueta táctica + peso del país + credibilidad de la fuente +
//     frescura) y su escalón: URGENTE → CRÍTICO → ALTO → DESARROLLO →
//     CONTEXTO. La misma noticia puntúa siempre igual: la Agencia es
//     auditable línea a línea.
// (2) /api/news sale ENRIQUECIDA (aditivo, nada se rompe): impacto, tier,
//     pie de foto y «POR QUÉ IMPORTA» en TODA respuesta; ?modo=centro
//     sirve el RANKING por impacto con el héroe y el pulso de la Agencia
//     (urgentes, países, cable más fresco, impacto medio).
// (3) EL CENTRO MUNDIAL (tab centro, primera de INICIO + baldosa del home):
//     HÉROE DE IMPACTO con foto grande + PIE DE FOTO + medidor 0-100,
//     escalera de escalones con contadores, ranking en vivo con
//     miniaturas/pie/bandera/edad, pulso de la Agencia y refresco cada 60s
//     con badge NUEVO. La SALA DE LECTURA (v116) abre cada cable (2D=verdad).
// (4) LA SALA DEL MAPA MUNDIAL (TipoSala3D "mapa" — la 16ª insignia): EL
//     MAPA QUE V168 RETIRÓ DE LA INTRO VUELVE COMO SALA COMPLETA (compatible:
//     cero bloqueo de ceremonia). El planeta REAL (textura equirectangular)
//     inclinado como mesa de guerra; cada cable aterriza en SU país con
//     viga cuya altura ES su impacto, orbe con el color de su escalón,
//     anillo de alarma si nació hace <2h, foto texturizada (top 6, dieta
//     móvil) y PIE DE FOTO revelado POR PROXIMIDAD (v165). Barrido de
//     escáner, retícula de carta naval, cartel EN VIVO latiendo. Tocar un
//     marcador abre el lector en la Casa (protocolo Casa⇄Mundo, ley #25).
// (5) NADA SE ROMPE: news-panel, OJO DE DIOS, verdades y las 129 salas 3D
//     siguen vivos — el motor de impacto solo añade capa sobre la verdad.

// v175.0: LAS INTROS GTA (ia1 · REENUMERADA: el remoto tomó v174.0 con LA
//         CASA EN VIVO mientras esta ronda navegaba — misma ley v170/v172.
//         Ronda del Dueño: «que Vanguard tenga intros hermosas, diferentes,
//         como las de GTA pero de noticias, personajes») — la tarjetería de
//         cine de la casa, montada sobre las dos puertas que ya existían
//         (nada nuevo que aprender):
// (1) LA PLACA DE PERSONAJE (intros-gta.tsx · IntroGtaPersonaje): el
//     cambio de personaje de GTA V al elegir un rostro en LOS ROSTROS DEL
//     PODER — letterbox de cine entra por arriba y por abajo, la bandera
//     respira con zoom Ken Burns, el NOMBRE aterriza en dos tiempos
//     (pila pequeña + apellido GIGANTE con sombra dura), el color del
//     corte de poder (tronos/dinero/tribunal/nuevos) tiñe la escena, la
//     placa de ubicación desliza con coordenadas reales al estilo carta
//     naval y las tres barras de atributos (PODER/ALCANCE/SEÑALES EN
//     VIVO) suben como las habilidades del juego. Suena en la consola al
//     elegir cada rostro (el oyente vg:sala3d-accion del panel duerme con
//     el universo retirado — cuando despierte, la placa ya sabe sonar).
// (2) LA PLACA DE NOTICIA (intros-gta.tsx · IntroGtaNoticia): la tarjeta
//     de inicio de misión al abrir un cable en la SALA DE LECTURA —
//     sello de LA AGENCIA CENTRAL con punto EN VIVO pulsando, el escalón
//     del motor de impacto con su medidor llenándose (misma verdad que
//     el ranking), el titular entrando PALABRA A PALABRA y la
//     placa de fuente con bandera y credibilidad. Una vez por cable por
//     sesión: quien ya la vio entra directo a leer.
// (3) CONTRATO DE LA CASA intacto: portal propio al body (lección v116),
//     solo transform/opacity (las barras escalan con scaleX, nunca width,
//     var --vg-stat), tap = saltar siempre, reduced-motion = no hay cine
//     (kill-switch CSS + guard JS), móvil primero, z-300 bajo el tráiler;
//     las clases v174gta-* conservan su nombre (patrón vg172-telemetria).
// (4) NADA SE ROMPE: ni una línea del lector v116 ni del dossier v130
//     cambió de comportamiento — las placas son capa pura sobre la verdad;
//     compatible con LA CASA EN VIVO (sin modo 3D): las placas no tocan
//     el universo, solo las puertas 2D que sobrevivieron a la cirugía.
// v176.0: LAS FICHAS DE GUERRA (ia1 · la ronda del Dueño: «sí a todo — haz
//         tarjetas de placas también, crea fichas coleccionables de conflictos
//         mundiales, de noticias únicas de cada guerra») — la tercera tarjeta
//         de la familia GTA (idea #1 del inbox #19) y el álbum que la guarda:
// (1) EL CATÁLOGO (src/lib/fichas-guerra-data.ts): las 9 guerras del mapa
//     conflictTag de /api/news (ukraine, gaza, lebanon, sudan, redsea, korea,
//     taiwan, hormuz, sahel) como FICHAS COLECCIONABLES VG-01…VG-09: bandos,
//     teatro, coordenadas, inicio histórico verificable y contexto — los datos
//     históricos son fijos y citables; lo que respira lo pone el feed real.
// (2) LA RAREZA VIVA — la decrece el motor de impacto con los cables de HOY
//     de ESA guerra (LEYENDA ≥80 · ÉPICA ≥64 · RARA ≥48 · COMÚN ≥32 ·
//     SILENCIO sin señales): la misma verdad del ranking del Centro Mundial,
//     una sola fuente, cero invención — sin cables, la carta duerme, no miente.
// (3) LA NOTICIA ÚNICA — cada ficha porta el cable de mayor impacto de SU
//     guerra con foto + pie + POR QUÉ IMPORTA + las señales del día (los
//     cables de esa guerra) + el lector v116 — «noticias únicas de cada guerra».
// (4) EL ÁLBUM (vg176-fichas): abrir una ficha la DESCUBRE — sello con fecha
//     e intensidad del día, progreso X/9, contador de aperturas; persistencia
//     con el escudo de la casa (storageBlindado) y REGISTRO EN EL REHIDRATADOR
//     (la lección v171/v172: sin registro, la cerradura bloquea la escritura).
// (5) LA PLACA DE CONFLICTO (intros-gta.tsx · IntroGtaConflicto) — la tercera
//     tarjeta GTA: letterbox, los DOS BANDOS frente a frente (A ✕ B), sello
//     de rareza de la colección, medidor de intensidad con la misma verdad
//     del ranking, placa del teatro con coordenadas y las barras PULSO/
//     FRESCURA/INTENSIDAD subiendo como las habilidades del juego; una vez
//     por ficha por sesión (vg176-ficha-*, patrón vg174-gta-ultimo), tap =
//     saltar, reduced-motion = no hay cine, portal al body, z-300.
// (6) LA PUERTA — tab FICHAS en la sección INICIO junto al CENTRO MUNDIAL,
//     prefetch real, i18n en 8 idiomas; el feed refresca cada 60s y la caché
//     local sostiene el álbum si la red se corta.
// Herencia v175.0 y todo lo anterior — 100% 2D, compatible con LA CASA EN VIVO.
// v177.0 EL CINE DE LA CASA — el cierre de la queja del Dueño («vanguard dura
// horas cargando y ya no avanza y no hay intro como gta en vanguard»), en dos
// actos sobre la verdad integrada (main remoto v173→v176):
// (1) EL CUELGUE, CURADO DE RAÍZ: el server `next dev` (1.8GB RSS) moría
//     silenciosamente por OOM-killer — el teléfono veía «cargando horas»
//     porque el server YA NO EXISTÍA (reproducido 2× en QA con navegador
//     real). Cura: build de producción + scripts/serve.mjs --prod (doble fork
//     huérfano PPID 1, ~197MB RSS, inmune al OOM). La cortina v155 queda de
//     red de seguridad del cliente.
// (2) EL CINE DE LA CASA (nuevo cine-entrada.tsx): la entrada GTA de noticias
//     renace en la PUERTA 2D del arranque — port del cine que nació con la
//     ceremonia del mundo 3D retirado. 6 PLACAS a pantalla completa: foto
//     real con duotono del acento de CADA conflicto (RUSIA—UCRANIA oro, LA
//     REGIÓN EN LLAMAS fuego, LA RUTA DEL PETRÓLEO azul, QUIÉN MANDA violeta,
//     NO DUERME. REPORTA. cian, EL CENTRO DE NOTICIAS oro), tipografía
//     condensada en itálica (Rajdhani hasta 5.4rem), ceja de agencia, dato
//     duro con filo de acento, Ken Burns (solo transform/opacity: 60 FPS
//     móvil), barras letterbox, progreso GTA y SALTAR siempre. Una vez por
//     sesión (vg-cine-entrada-v177), reduced-motion no ve cine, la consola
//     vive detrás (nada se bloquea), tocar avanza (auto 2.15s por placa).
//     Convive con la familia GTA existente (v174 remota: personaje en ROSTROS
//     + noticia en el LECTOR; v176: conflicto en FICHAS) — ahora el arranque
//     TAMBIÉN tiene su tráiler de cine.
// (3) NADA SE ROMPE: fichas de guerra v176, centro mundial v173, intros GTA
//     v174, cortina v155, guards y álbum intactos; el cine comparte el CSS
//     .vg174-cine (ya fusionado en globals.css) — cero duplicados.
// v178.0 EL DESPERTADOR — la cortina jamás vuelve a ser eterna. El Dueño
// reportó de nuevo: «se queda en desplegando universo y ya cargando» CON el
// servidor sano (health 200, RSS 208MB): la causa era cliente, no infra.
// Diagnóstico con navegador real sobre producción local: la cortina de `/`
// esperaba document.readyState==='complete' (el EVENTO LOAD entero — con
// chunks de 1.1–1.3MB, una conexión móvil estancada deja readyState en
// 'interactive' indefinidamente) y las rutas no-pesadas NO tenían botón de
// rescate ni tope (los timers de rescate eran exclusivos de /vanguard2).
// Segundo bug eterno cazado en la misma sala: en pesado, el ojo hacía
// clearInterval a los 20s — si __vgvivo llegaba tarde, la cortina ya no se
// levantaba NI CON señal de vida.
// (1) LA CURA TRIPLE EN LA CORTINA (layout.tsx): ① la casa plana se funde de
//     la cortina en cuanto el DOM existe (readyState!=='loading' — el HTML
//     prerenderizado YA ES la casa entera; el load dejó de mandar); ② botón
//     «toca para despertarlo» también en rutas ligeras (10s) y TOPE DURO de
//     20s: la cortina jamás es eterna; ③ en el universo pesado el ojo ya no
//     muere a los 20s (la señal tardía despierta igual) + tope duro de 60s.
// (2) LA SEÑAL DE VIDA PROPIA RESTAURADA (page.tsx, lección v165 que se fue
//     con el universo 3D): la Casa pone window.__vgvivo=true al montar — la
//     cortina se funde cuando la consola RESPIRA, no cuando el load termina.
// (3) EL CINE RENACE CADA DÍA (cine-entrada.tsx): la clave de sesión llevaba
//     semanas inmortal (una sesión de PWA móvil dura semanas = «no hay intro
//     como gta»); ahora es DIARIA con fecha LOCAL del aparato
//     (vg-cine-entrada-v178-YYYY-MM-DD): el Dueño ve SU intro GTA cada día
//     que abre Vanguard, sin repetir el mismo día. Reduced-motion sin cine.
// v179.0 EL AGENTE DE VOZ — VG-ASSIST, el Siri de la Casa. El Dueño pidió
// «un modo voz para entrar en la pestaña y un agente como Siri».
// (1) EL ORBE (asistente-voz.tsx): botón flotante en toda la app (abajo a la
//     derecha, nunca pisa la NavZonas) con núcleo de gradiente cónico vivo
//     ámbar/verde HUD; estados reales: escuchando (ondas) → pensando (giro)
//     → hablando (ecualizador). Panel con transcripción en vivo + orden
//     escrita de respaldo: el agente NUNCA se queda mudo (sin mic o permiso
//     denegado → aviso honesto + modo texto).
// (2) EL OÍDO: Web Speech API del aparato (gratis, sin servidor) en los 8
//     idiomas de la Casa (es-ES, en-US, pt-BR, fr-FR, de-DE, it-IT, ru-RU,
//     zh-CN) con resultados intermedios en vivo.
// (3) EL CEREBRO (/api/asistente): LLM con whitelist REAL de salas (i18n-tabs
//     es la fuente única — el destino validado server-side jamás inventa
//     claves), MURO 20/min por IP y reloj 15s; sin IA disponible → intérprete
//     determinista (abre/busca/menú por vocabulario). Devuelve hablar + accion
//     { navegar | buscar | menu | hablar }.
// (4) LAS MANOS (page.tsx): evento vg:asistente-accion — navegar resuelve por
//     el RESOLUTOR DE SALA v125, buscar abre la paleta con consultaInicial
//     pre-cargada (consumo de una sola vez por ref), menú despliega el Mega.
// (5) LA BOCA: speechSynthesis del aparato, voz del idioma del piloto,
//     rate 1.18 (rápida, el ADN del tráiler), pitch 0.95.
// v180.0 VANGUARD AUTOMÁTICO — EL RADAR QUE TE BUSCA. El Dueño: «haz que
// Vanguard sea automático, que no necesite que una persona necesariamente
// esté buscando, porque se puede perder; solo busca noticias y ahí están
// los ayudantes». Tres piezas:
// (1) EL CENTINELA DE IMPACTO (centinela-impacto.tsx): radar autónomo en
//     toda la app — sondea /api/news?modo=centro cada 60s, dedupe real por
//     id (localStorage vg180-vistos, tope 300), SIEMBRA SILENCIOSA en la
//     primera vuelta (el archivo previo no es «noticia nueva para ti») y
//     cuando aterriza un cable NUEVO ≥64 (CRÍTICO/URGENTE): toast con el
//     titular real + VG-ASSIST lo ANUNCIA POR VOZ (vg:asistente-anunciar),
//     máx 2 toasts por sondeo y 1 voz cada 45s (nada de bombardeo); se
//     pausa con la pestaña oculta (el radar respira).
// (2) EL BRIEFING HABLADO (/api/asistente): «léeme las noticias» / «¿qué
//     pasa?» → rama DETERMINISTA antes del LLM que pregunta al motor en
//     vivo y devuelve hablar + briefing[] con los cables reales (título,
//     país, impacto, tier, edad) + navega al CENTRO MUNDIAL. Cero
//     alucinación: los cables no los redacta la IA, los entrega el motor.
// (3) EL PANEL DEL AGENTE: chips nuevos — «LÉEME EL MUNDO» (briefing a un
//     toque) y «VOZ DE ALERTAS ON/OFF» (vg180-voz-alertas: la voz del radar
//     se puede callar, el radar no); los cables del briefing se pintan en
//     el panel con su impacto en color.
// v182.0 EL ÚLTIMO RESCATE — el Dueño lo vio OTRA VEZ: «no termina de
//         cargar, se queda en iniciando universo» CON el server sano (health
//         v181.0, RSS 206MB, HTML servido con los marcadores v181 y no-store)
//         y con la cortina v181 de tope duro 20s/60s. El agujero final: TODO
//         el rescate v178/v181 vive en TIMERS DE JAVASCRIPT — si el hilo
//         principal del aparato muere o bloquea (pestaña congelada por el SO,
//         chunk que spinea el hilo en un móvil viejo), los timers nunca
//         corren y ningún rescate JS se ejecuta. La cura es HTML PURO: un
//         <meta http-equiv=refresh> de 70s DENTRO de la cortina — pasado el
//         tope pesado de 60s, el NAVEGADOR mismo recarga sin depender del
//         hilo, de timers ni de React. Arranque sano: apagar() mata el meta
//         al instante (≤20s/≤60s) y el refresh jamás dispara. Guardia
//         anti-bucle: si hace <90s ya hubo un rescate, el meta se estira a
//         300s (un reintento lento cada 5 min, nunca un bucle vertiginoso).
// Herencia v181.0 y todo lo anterior — cortina v155 de red de seguridad,
// guards v167 intactos, rewrite /socket.io intacto, 100% 2D fiel a la Casa.
// v183.0 LA GLORIA — Orden del Dueño: «creal algo que haga que las personas
//         las necesite presumir exclusivo algo emocionante que las personas
//         se vuelvan adicta estilo vanguard». La capa de gloria sobre LAS
//         FICHAS DE GUERRA v176 (la colección viva del linaje):
// (1) EL SELLO DORADO 1/1 — abrir una ficha mientras SU guerra arde en
//     LEYENDA (impacto ≥80) graba TU hora exacta («SELLO DORADO · VG-01
//     captada 21:47 · IMP 87»): la rareza viva es efímera, si no abres la
//     carta en esa hora el sello NUNCA vuelve a existir — nadie más en el
//     mundo puede tener el tuyo. Exclusividad honesta: tu sello = tu
//     momento de la historia, cero invención.
// (2) PRESUMIR — botón PRESUMIR FICHA: canvas nativo → PNG 640×800 con la
//     carta completa (bandos, LA NOTICIA ÚNICA, sello) → navigator.share
//     con Files (WhatsApp/X/lo que haya) y descarga de respaldo; y en el
//     PERFIL la VITRINA DE LA GLORIA: 12 títulos (solo se visten los
//     ganados), 3 huecos de fichas elegidas, cifras de oro y PRESUMIR
//     VITRINA (PNG del escaparate entero).
// (3) ADICTO — LA RACHA DEL CAZADOR (abrir ≥1 ficha al día sostiene la
//     llama, el bucle Duolingo de la casa), 12 TÍTULOS GLORIA con el
//     PRÓXIMO TÍTULO siempre mostrando su progreso (el casi-alcanzado
//     que muerde) y el FOMO de la hora dorada. Ceremonia: toasts + sfx
//     achievement/levelUp. Persistencia vg183-gloria con el escudo de la
//     casa + registro en rehidratador (la lección v171/v172/v176).
// Herencia v182.0 y todo lo anterior — cortina v155 de red de seguridad,
// guards v167 intactos, rewrite /socket.io intacto, 100% 2D fiel a la Casa.
// v183.1 EL RELEVO — el Dueño (móvil) volvió a ver «Desplegando el universo»
//         horas con el despliegue SANO: la pestaña que su teléfono mantenía
//         viva era de una versión anterior y jamás se enteraba de que detrás
//         había una casa nueva. Dos curas:
// (1) EL RELEVO DE PESTAÑAS (connection-watchdog.tsx): la sonda de /api/health
//     lee la versión del latido — la primera respuesta fija el nacimiento de
//     la pestaña y cualquier versión distinta posterior (despliegue nuevo)
//     levanta la píldora «VANGUARD SE ACTUALIZÓ» y recarga UNA vez con
//     guardia anti-bucle de 90s: ninguna pestaña vuelve a nacer en el pasado.
// (2) LA BD RESPIRA EN VERCEL (src/lib/db.ts + next.config.ts): el lambda es
//     de solo lectura y el .env no viaja — DATABASE_URL moría y /api/health
//     reportaba db:"down" con 48 rutas en fail-soft. El resolver ahora busca
//     db/custom.db (que viaja en el output tracing), usa tal cual si es
//     escribible (casa local) y si es de solo lectura se copia a /tmp y el
//     cliente apunta allí: db:"up" real en producción, sin servicios externos.
// v184.0 LA CORTINA DE PIEDRA — el Dueño la vio OTRA VEZ con captura real
//         (2026-10-27, Chrome móvil): «al principio sí carga, después entra
//         una segunda pantalla de carga y no termina nunca» — cortina viva
//         con el texto ORIGINAL, SIN botón y SIN mensaje de fallo = los
//         timers del ojo NUNCA corrieron. Diagnóstico: el aparato congeló o
//         mató la pestaña A MITAD DE CARGA y Chrome pintó el ÚLTIMO
//         fotograma (la cortina) — un renderer muerto no corre timers, así
//         que ni el ojo v178, ni el vigía v181, ni el meta v182, ni el
//         relevo v183.1 podían salvarla. TRES curas en la cortina:
// (1) LA CORTINA DE PIEDRA (CSS del compositor): la opacidad la anima el
//     hilo del COMPOSITOR, que sigue vivo aunque el hilo principal esté
//     muerto — animation con delay 75s + fill forwards funde la cortina
//     SOLA, sin JS, y deja ver la casa prerenderizada detrás. En un
//     arranque sano jamás se ve: apagar() retira el nodo en ≤1s.
// (2) EL ANTI-BUCLE VERDADERO — bug real cazado en el código: la guardia
//     v182 solo registraba las recargas del BOTÓN (recargar()), pero el
//     meta que recarga SOLO no dejaba rastro → una carga atascada se
//     reanimaba cada 70s ETERNA. Cura: CADA arranque estampa su hora en
//     sessionStorage; si la carga anterior nació <90s atrás, el meta nace
//     a 300s — máximo un ciclo extra, luego un reintento lento cada 5 min.
// (3) LA RESURRECCIÓN (visibilitychange→visible): si la pestaña vuelve a
//     primer plano con la cortina viva, se mata YA — mejor cara viva que
//     cortina muerta; si la casa de verdad está muda, el vigía honesto
//     aparece 20s después con su RECARGAR.
// Herencia v183.1 y todo lo anterior — cortina v155 de red de seguridad,
// guards v167 intactos, rewrite /socket.io intacto, 100% 2D fiel a la Casa.
// v185.0 EL SOCORRISTA — la cura de la SEGUNDA PANTALLA real: la cortina
//         v184 ya muere sola (piedra CSS a 75s), pero DETRÁS está la casa
//         prerenderizada llena de «Cargando módulo...» (paneles dynamic
//         ssr:false). Si el bundle de la Casa nunca baja (señal móvil
//         estancada — HTML de 535 KB + chunks de 1.1–1.3 MB) o la
//         hidratación muere en silencio, el Dueño se queda mirando ESO
//         para siempre: la barra vigía v181 era pequeña y nadie la veía.
//         Tres curas coordinadas, todas fuera de React:
// (1) LA SEÑAL TEMPRANA __vgcasa (page.tsx + vanguard2.tsx): dispara en
//     cuanto el bundle LLEGA Y PARSEA — distingue «el bundle no llega» de
//     «el bundle llegó y la casa está hidratando» (recargar una hidratación
//     en marcha tiraría el progreso de la descarga).
// (2) EL SOCORRISTA (script inline de layout.tsx): a los 50s sin __vgcasa
//     (100s en pesado) = el bundle nunca llegó → SOCORRO A PANTALLA
//     COMPLETA dorado con ENTRAR DE NUEVO + UNA reanimación automática
//     con guardia sessionStorage de 3 min (jamás un bucle); a los 90s con
//     __vgcasa pero sin __vgvivo (150s en pesado) = hidratación atascada →
//     socorro SIN auto-recarga. Si la casa despierta tarde, el socorro se
//     retira solo (vigía cada 1s, tope 3 min).
// (3) EL PROGRESO VERDADERO (la cortina): mientras la descarga avanza, el
//     estado dice los KB REALES llegados (performance API) — «Descargando
//     la casa · 412 KB» — en vez de una mentira eterna; se retira en
//     cuanto enciende el botón de rescate (sus mensajes mandan).
// Herencia v185.1 y todo lo anterior — cortina v155 de red de seguridad,
// guards v167 intactos, rewrite /socket.io intacto, 100% 2D fiel a la Casa.
// v186.0 EL SALVAVIDAS — el Dueño probó v185 CON captura real: «casi vi la
//         pantalla normal por un segundo pero aun sigue» (tablet Android,
//         Chrome). La captura dice: cortina viva, texto ORIGINAL, sin
//         progreso KB, sin botón — y su frase dice lo más importante: UN
//         REINTENTO SÍ ABRIÓ (vio la casa un segundo) antes de morir de
//         nuevo. Dos curas:
// (1) EL BOTE SALVAVIDAS: si un reintento puede abrir, el socorrista modo 1
//     ahora rema hasta TRES veces por ventana de 10 min (vg186-n/vg186-t en
//     sessionStorage, tope duro, ventana que expira, rastro completo) — a la
//     cuarta, el mando pasa al Dueño (botón ENTRAR DE NUEVO). Carril rápido:
//     si la sesión ya se atascó antes, el socorro llega a los 30s en vez de
//     50s — nadie espera lo que ya se sabe atascado.
// (2) LA PLACA DE VERSIÓN: la cortina lleva «despliegue v186.0» grabado (viaja
//     también en el vigía y en el socorro) — cada captura del Dueño
//     diagnostica sola: ¿pestaña vieja sin el build nuevo o build nuevo
//     atascado? Adiós a adivinar la versión por el texto.
// v187.0 EL CINE HONESTO — el Dueño soltó LA PIEZA QUE FALTABA: «a la IA
//         original le dije que al principio haga una cinemática tipo GTA
//         cuando esté cargando — desde ese día no ha vuelto a cargar bien
//         vanguard». La cinemática (cine-entrada.tsx, v177) arranca 900ms
//         DESPUÉS de que la casa despierta: el Dueño ve su consola un
//         segundo («casi vi la pantalla normal por un segundo»), el cine la
//         tapa entera — placas oscuras + barras de progreso + 1.3MB de
//         fotos que en su señal llegan negras — y PARECE otra pantalla de
//         carga eterna. El cine no era la carga, pero nadie podía
//         distinguirlo. Tres curas:
// (1) EL CINE HONESTO: cartel permanente «EL CINE DE ENTRADA · n de 6 — LA
//     CASA YA ESTÁ DESPIERTA» y botón GIGANTE «SALTAR EL CINE» dentro de la
//     barra letterbox inferior (zona del pulgar, imposible de no ver); las
//     placas respiran 1.5s (9s totales, antes 13s).
// (2) EL CINE SE CALLA SI HUBO SUFRIMIENTO: si esta sesión ya pasó por
//     socorro/vigía/bote (vg187-sufrio / vg186-n, ventana 10 min) o la casa
//     tardó >12s en despertar (vg155-recarga = sello de arranque de ESTA
//     carga), el cine NO juega hoy — la casa se abre directa, sin una
//     pantalla más que se pueda confundir con carga.
// (3) EL TESTIGO: el primer error de script y la primera promesa rota de
//     cada pestaña quedan escritos (vg187-err, con la 1a línea del stack,
//     sin regex — indexOf a prueba de template literals) y el socorrista
//     los muestra como «CÓDIGO: …» — la próxima captura del Dueño trae la
//     CAUSA real de su aparato, no una adivinanza.
// v188.0 EL PACIENTE — la captura del Dueño (cortina v187, batería 4%) y su
//         relato («entro, aparece la pestaña normal y otra vez entra la
//         pantalla de carga; 30 segundos después pasa lo mismo») cazaron el
//         BUCLE DE INANICIÓN: el bote v186 recargaba a los ~34s y TIRABA la
//         descarga a medio camino — y una respuesta sin TERMINAR no se
//         cachea: cada reintento volvía a bajar 1.8MB DE CERO en una señal
//         que necesita más de 34s. Matemática de nunca terminar. Curas:
// (1) EL PACIENTE: instrumentos de vida del chorro (vgCargaTerminada cuenta
//     cada script/estilo _next que TERMINA, capture; vgPendientes los que
//     siguen en el alambre; vgChorroVivo = algo terminó hace <15s, o la
//     primera ola aún viaja con tope de 75s). El socorro modo 1 ya no
//     recarga a los 4s: ESPERA mientras el chorro viva, dice «Descarga:
//     X KB llegados · el chorro sigue vivo» y solo reanima si está
//     ESTANCADO de verdad. El bote se gasta solo al recargar de verdad.
// (2) UNA SOLA FUENTE DE KB (kbCasa): la cortina y el socorro dicen la
//     misma verdad (performance API, indexOf, jamás regex — lección v185.1).
// (3) LA NOTA DE BATERÍA: si el aparato está <15% y sin cargador (Battery
//     API), la cortina y el socorro lo dicen a la cara — el ahorro de
//     energía frena el CPU y la señal; «conéctalo y abrirá rápido».
// (4) AVISO HONESTO DE FASE: si __vgcasa llega con el socorro vivo, el
//     texto cambia a «la descarga llegó entera — la casa está despertando».
// v189.0 ADIÓS AL CINE — el Dueño ya no tiene confianza («vanguard sigue
//         igual, no has solucionado nada») y la pieza que él mismo nombró
//         como la raíz del mal SEGUÍA VIVA: tres curas sucesivas (v178
//         diaria, v187 honesta, v188 paciente) no le devolvieron la fe.
//         La decisión definitiva no es otra cinemática más lista: es
//         QUITARLA. Curas:
// (1) EL FIN DEL CINE: <CineEntrada /> retirado del árbol (page.tsx) —
//     ningún aparato volverá a ver su consola despierta tapada por placas
//     oscuras, barras de progreso ni 1.3MB de fotos que en señal mala
//     llegan negras y PARECEN otra pantalla de carga eterna. La casa
//     despierta y YA ESTÁ. Si algún día vuelve, será OPT-IN con un botón
//     dentro de la consola — jamás automática al arranque.
// (2) EL ERROR NO ES VIDA (layout inline): vgCargaTerminada marcaba TODO
//     fin de recurso como vida del chorro — incluso un 404 «alimentaba»
//     al paciente y el socorro esperaba eterno frente a un cadáver.
//     Ahora un recurso que termina ROTO deja de contar como pendiente
//     pero NO refresca la hora de vida: el chorro muere honesto a los
//     15s y el bote puede reanimar un atasco real (con su tope de 3).
// (3) EL BOTÓN DE LA SALIDA LIMPIA: si el bote se agotó (3 reanimaciones),
//     el socorro ofrece «ACTUALIZAR AHORA» — limpia caches API y pide la
//     casa con otro nombre (?vg189=hora): el navegador baja HTML fresco
//     con chunks vivos en vez de reintentar eternamente los mismos 404
//     de un documento viejo guardado en el aparato.
// v189.0 LA LEY SAGRADA — «entro carga bien y después vuelve a cargar y 30
//         segundos exactos recarga de nuevo: injugable». La autopsia halló
//         TRES gatillos de recarga peleándose con una señal lenta: carril
//         rápido v186 (socorro a los 30s EXACTOS en sesiones ya atascadas),
//         bote/paciente que RECARGABAN al detectar estancamiento, y meta de
//         rescate a 70s que mataba el HTML aún en vuelo. Cada recarga tiraba
//         la descarga (una respuesta sin terminar no se cachea) y el
//         reintento empezaba DE CERO: matemática de nunca terminar. La cura
//         es una LEY: NADA SE RECARGA SOLO. JAMÁS.
// (1) BOTE Y PACIENTE EJECUTIVOS MUERTOS: el socorro modo 1 es un monitor
//     honesto (KB reales cada 5s: «el chorro sigue vivo» / «señal lenta —
//     la descarga NO se suelta: sigue») que JAMÁS recarga; el reintento
//     vuelve a ser un botón del Dueño (ENTRAR DE NUEVO).
// (2) CARRIL RÁPIDO DE 30s MUERTO: era el gatillo exacto del bucle.
// (3) META DE RESCATE SIEMPRE A 300s: solo dispara si JavaScript jamás
//     ejecutó (hilo muerto); apagar() lo desarma en ≤20s/≤60s.
// (4) ERRORES DE MÓDULO NO RECARGAN: la casa hidrata con lo que llegó; el
//     fallo se dice a la cara y el reintento es del Dueño.
// (5) __vgcasa POR FIN NACE: v185 la leía pero NADIE la seteaba (el socorro
//     decía «la casa no llega» CON la descarga ya completa) — cuando el
//     último _next termina, la casa anuncia «la descarga llegó entera».
// v190.0 LA DOBLE LEY — fusión de las dos leyes v189 hermanas: el cine
//         muere (ADIÓS AL CINE) y NADA se recarga solo (LA LEY SAGRADA).
// v191.0 EL ALGORITMO — mandato del Dueño: «haz que Vanguard tenga un
//         algoritmo como TikTok, mejora los videos, los en vivo, los
//         memes; que Vanguard produzca contenido nuevo y tenga
//         animaciones en cierto tiempo». Cuatro motores:
// (1) EL ALGORITMO (lib/algoritmo-feed.ts): PARA TI puntúa como TikTok —
//     engaño (log de likes) + frescura (vida media 10h) + afinidad
//     aprendida en localStorage (lo que miras y te gusta pesa más,
//     perfil que NADIE más ve) − visto-hace-poco, con entrelazado de
//     diversidad (jamás 3 tarjetas del mismo tipo seguidas) y chip
//     HONESTO «porque miras MEMES» en cada tarjeta — el algoritmo da
//     la cara, no es una caja negra.
// (2) EL PRODUCTOR (lib/productor-vivo.ts): Vanguard fabrica PULSOS
//     nuevos con el tiempo — efemérides reales de Wikimedia, el meme
//     del día de la galería, el cable caliente de GDELT por impacto,
//     confrontas VS y preguntas al mundo — primera hornada al abrir y
//     1 pulso nuevo cada 4 min con la pestaña visible: el feed JAMÁS
//     vuelve a amanecer vacío.
// (3) MEJORAS videos/en vivo/memes: la galería de memes comunitaria y
//     la TV de Vanguard ENTRAN al algoritmo con sus likes/views reales;
//     tres vistas (PARA TI / RECIENTE / EN VIVO) con control segmentado;
//     doble toque = corazón con ráfaga (el gesto TikTok); autoplay mudo
//     del slide activo (política de móviles); chips de cruce en
//     GlobalVision y EN VIVO MUNDIAL hacia PARA TI.
// (4) EL PULSO TEATRAL (pulso-teatral.tsx): animaciones en cierto
//     tiempo — cada 6 min, 2.8s de barras de cine + titular del mundo.
//     Ley de la casa respetada: jamás antes de 75s de vida, jamás con
//     la pestaña oculta ni movimiento reducido ni la casa muerta,
//     pointer-events none, 0 bytes de red, se retira solo.
// v192.0 EL ESTRENO — el Dueño pidió cinemáticas, portadas distintas y
//         voces de agentes claras/diferentes/menos robóticas, y aquí van
//         las TRES con las leyes respetadas: (1) EL CONSEJO DE VOCES —
//         cada agente con voz PROPIA (pitch/rate/voiceURI distinta por
//         reparto estable, rate humano 0.86–1.06, preferencia por
//         neuronales): CENTINELA grave, LA ANALISTA brillante, VG-ASSIST
//         de mando, EL NARRADOR de radio; (2) PORTADAS VIVAS — cuatro
//         portadas cinematográficas seleccionables para el inicio con
//         AUTO-rotación CSS (NADA se recarga solo) y cero imágenes;
//         (3) LA CINEMÁTICA DEL ESTRENO — tráiler de la Casa que JAMÁS
//         corre durante la carga, se estrena UNA vez por versión solo si
//         la casa despertó sana, SALTAR GIGANTE siempre y cero bytes de
//         red: los agentes se presentan hablando con sus voces nuevas.
// v193.0 LA CASA LIGERA — el Dueño fijó la ley del arranque: «vanguard dura
//         horas cargando; debe cargar en menos de 5 segundos». La autopsia
//         del despliegue vivo midió la casa entera: 845 KB de JS en 34
//         archivos + 88 KB de HTML + 77 KB de CSS + 188 KB de fuentes =
//         ~1.2 MB que una señal móvil estancada tarda horas en bajar (y un
//         solo chunk perdido deja la hidratación muerta para siempre). Cura
//         en tres frentes, sin tocar las leyes v187/v189/v190:
//         (1) DICCIONARIOS DIFERIDOS — el bundle inicial solo lleva ES; los
//             otros 7 idiomas (EN/PT/FR/DE/IT/RU/ZH, ~4100 líneas) viven en
//             src/lib/i18n/lang-*.ts y bajan SOLO si el agente elige ese
//             idioma; mientras viajan, translate() cae a es y al aterrizar
//             dicVersion repinta sin recargar NADA (ley sagrada intacta).
//         (2) 15 PIEZAS EN DIFERIDO — modales (Ajustes/Registro/Cuenta/
//             Buscador/Menú), overlays (CineVivo, AsistenteVoz,
//             CentinelaImpacto, TransicionMaestra) y banners bajo el doblez
//             (Growth/Goal/ShareGoal/Referral/PromoKit/Mission100/SeoFaq)
//             viajan en su propio chunk y bajan solo cuando se usan; la
//             CINEMÁTICA también (ley v192: jamás corre durante la carga).
//         (3) INTER SE JUBILA — la familia Inter salía volando en cada
//             visita por la cadena --font-sans; el texto base nace en Geist
//             Sans y una familia de fuentes menos cruce la señal.
//         Resultado: la primera visita baja ~35-40% menos KB y con menos
//         archivos (menos puntos de estancamiento); las visitas siguientes
//         salen del caché inmutable de /_next/static. La cortina, el vigía,
//         el socorrista y la ley NADA SE RECARGA SOLO quedan intactos.
// v193.1 VIGO Y LA PUERTA — «hazlo más fácil de entrar y una marca única de
//         vanguard que sea icónica, llamativa y fácil de recordar hasta
//         personaje de vanguard»:
//   ① VIGO, EL CENTINELA DE VANGUARD (vigo.tsx): el personaje de la casa —
//      hexágono dorado con UN SOLO OJO-RADAR que barre el mundo, baliza
//      verde de guardia, flota como un satélite centinela; SVG inline puro
//      (cero bytes de red, ley ADIÓS AL CINE), respeta reduced-motion y
//      jamás parece pantalla de carga (lección v177–v189); su cara vive
//      también en el favicon (icon.svg): la marca se reconoce antes de
//      entrar. Voz propia del CENTINELA SOLO con gesto del Dueño (respeta
//      MUTE, ley de voces v192).
//   ② LA PUERTA DE VIGO (puerta-vigo.tsx): la entrada que dirige a lo que
//      importa — «¿QUÉ TE IMPORTA HOY?» con 5 salas grandes (GUERRA HOY /
//      PARA TI / TV EN VIVO / MAPA 3D / MEMES); la elección queda en TU
//      aparato (vg193-tu-sala) y desde entonces el botón GIGANTE entra a
//      TU SALA en un solo toque desde la portada; «cambiar de sala» siempre
//      visible. Navegación por evento interno vanguard:navigate — jamás
//      recarga (ley v190). Bajo la portada viva, obra v191/v193 intacta.
//   ① EL REGISTRO QUE PREGUNTA TU LADO: al crear cuenta, la casa te hace
//      SU pregunta — «¿DE QUÉ LADO ESTÁS?» en 3 problemas del mundo vivo,
//      eliges tu BANDERA y entras ya con identidad (+5 monedas por voto).
//      Se puede saltar siempre: pedir lado jamás bloquea la entrada.
//   ② ¿DE QUÉ LADO ESTÁS? (lados-panel.tsx + lados-data.ts): la sala de
//      bandos — 14 problemas del mundo con DOS lados, el pueblo se parte
//      en % vivo (simulación determinista, patrón de encuestas), declaras
//      tu lado (+5 mon, +5 XP) y APOSTAR por él con cuotas honestas
//      (margen de la casa 0.95, tope 3.40); «EL MUNDO DECIDE» al cierre
//      del ciclo — se suele ir con la mayoría pero NO siempre (ruido
//      determinista por ciclo); pago fijado en el momento de apostar.
//   ③ REDES DE VANGUARD (redes-panel.tsx + redes-data.ts): la vitrina de
//      las redes — Telegram OFICIAL conectado a su sala, 8 canales más
//      listos para que el Dueño pegue su URL real, y COMPARTIR VANGUARD
//      con enlaces REALES que ya funcionan (WhatsApp/X/Telegram/Facebook/
//      Reddit/copiar) con recompensa por compartir. Las existentes se
//      fortalecen: la sala Telegram queda a un toque.
//   ④ ATAJOS DE VANGUARD (atajos-vanguard.tsx + nav.ts): el muelle que
//      aprende — 6 atajos fijos de la casa y tu USO real reordena el
//      muelle (vg195-atajos-usage cuenta cada navigateTo); navegación por
//      el evento interno vanguard:navigate — jamás recarga (ley v190).
//      El teclado 1-9/0 ya existía: no se toca, no se duplica.
//   ⑤ CAZA DE BUGS: tsc completo en 0 errores; verificación de la ley v190
//      y del flujo de cuentas en navegador real sobre build de producción.
//      Mandato del Dueño: «mejora el que las personas se registren con su
//      cuenta, pregúntale de qué lado está de cualquier problema, también
//      apostar, agrega atajos, agrega más redes, fortalece las ya hechas
//      y busca bugs».
// v196.0 LA VOZ QUE SE PROGRAMA — Mandato del Dueño: «mejórame la voz, esa
//      voz se traba, es robótica; inspírate en la voz de ChatGPT: real,
//      original, suave, sutil, que las personas la quieran escuchar, que la
//      puedan programar, como un ayudante de Vanguard que escuche y
//      entienda». Cura del motor v191 en 4 frentes: (1) TROCEO — el texto
//      viaja en frases ≤190 chars encadenadas sin costuras (Chrome cortaba
//      toda emisión >15s y el onend nunca llegaba: la voz moría a media
//      frase); (2) RESPIRO — 70ms entre cancel() y speak() (Chrome se
//      enganchaba y escupía audio roto); (3) VIGÍA ANTI-TRABA cada 2.5s —
//      trozo que excede su tiempo estimado se salta y el discurso SE CURA
//      SOLO, voz pausada por el aparato se despierta; (4) ANTI-ROBÓTICA —
//      eSpeak/Compact/Pico penalizados, neuronales (Google/Natural/
//      Enhanced/Premium) mandan, pitch/rate calmados cerca de lo humano.
//      LA VOZ SE PROGRAMA: panel en VG-ASSIST (engranaje) — voz concreta,
//      velocidad, tono, volumen y pausas naturales, se graba en el aparato
//      (vg196-voz-ajustes) y manda sobre el Consejo de Voces; botón PROBAR
//      VOZ y RESTAURAR. El ayudante que escucha y entiende (VG-ASSIST)
//      intacto: micrófono → /api/asistente → obedece → responde con voz.
// (su export v196.0 quedó registrado aquí; el export activo está al final)

// ─────────────────────────────────────────────────────────────────────────────
// v197.0 EL POZO ÚNICO — mandato del Dueño («optimiza más vanguard, no
//         elimines nada importante, busca lo que ocupa más espacio
//         innecesario y lo mal optimizado, y que vanguard corra más rápido»),
//         sobre v195.0 TU LADO de la ley hermana (fetch antes de tocar; su
//         obra intacta). Autopsia con navegador y perfil limpio sobre la casa
//         viva: primera visita = 1714KB (1147KB de JS en 74 archivos) PERO el
//         verdadero ahogo estaba en los DATOS del runtime: /api/news caía 8
//         veces en los primeros 40s (481KB — news-strip, hud-header,
//         home-panel y teletipo cada uno pedía SU copia) y /api/mercado 21
//         veces (610KB — latido cada 5s con 60 puntos de historia por activo,
//         ~23MB/hora quemados en móvil). Cura en 5 frentes SIN borrar nada
//         importante (los videos y subidas del Dueño NO se tocan):
//   ① EL POZO DE NOTICIAS (lib/noticias-cache.ts): una sola fuente de agua
//      para toda la casa — TTL de 45s (dentro de la ventana, cero red), vuelo
//      compartido (dos peticiones a la vez = UNA viaja), errores compartidos
//      (se acabó la tormenta de reintentos en señal débil). Migrados:
//      news-strip, hud-header, home-panel (su latido de 60s es el MAESTRO que
//      trae agua fresca) y teletipo-vivo. La API no cambia un byte.
//   ② MERCADO A DIETA (api/mercado + lib/mercado-vivo): la chispa de la cinta
//      se dibuja igual con 14 puntos que con 60 → respuesta 32KB→~12KB; el
//      latido 5s→9s (la pausa en pestaña oculta quedaba intacta). El gráfico
//      detallado sigue pidiendo ?id= con su historia completa de velas.
//   ③ UN SOLO CORAZÓN POR SEGUNDO (home-panel): el reloj y la cuenta atrás de
//      la crisis tenían DOS intervalos de 1s y cada uno repintaba la portada
//      entera — ahora un único latido actualiza los dos estados (misma hora
//      en pantalla, la mitad de renders).
//   ④ TEXTURAS DEL GLOBO A DIETA: 4096px es sobremedida para una esfera que
//      en pantalla mide ~600px — earth-blue-marble 1427KB→208KB y
//      earth-night 698KB→85KB (2048px, quality 78, ojo no nota diferencia).
//      El mapa 3D baja de 2.1MB a 0.3MB al abrir OSINT/TIERRA.
//   ⑤ LO QUE NO SE TOCA: los videos del Dueño (V-0XX.mp4) y las subidas del
//      pueblo (uploads/) quedan INTACTOS — contenido, no basura; el watchdog
//      (ping 30s), presence y visitas se quedan (vigías de la casa); el CSS
//      y el prerender SSR no se podan (riesgo de romper leyes > ganancia).
//
// v199.0 EL TURBO — «que vanguard corra más rápido» sin borrar NADA importante
//      (pedido literal del Dueño; auditoría de espacio y optimización).
//   ① EL HALLAZGO MAYOR — CACHÉ DE MEDIA: desde v125 TODOS los videos
//      (/videos 16MB), imágenes reales (/imagenes-reales 15MB), ilustraciones
//      (13MB), posters y uploads caían bajo el no-store global: CADA re-visita
//      revalidaba 30+ MB contra el servidor antes de pintar un solo video.
//      Ahora viajan con Cache-Control public, max-age=1 día +
//      stale-while-revalidate=7 días (next.config headers): la segunda visita
//      abre PARA TI, VANGUARD TV y las imágenes desde el disco al instante.
//      El HTML y las API conservan su no-cache — ley v125 «contra la página
//      vieja» intacta (el Dueño siempre ve la versión nueva de la app).
//   ② IMÁGENES REALES RECOMPRIMIDAS (solo .jpg, dimensiones intactas):
//      35 de 50 archivos con ffmpeg q5 — SSIM verificado ≈0.99 (el ojo no
//      nota la diferencia). 14.6MB→11.7MB: 2.9MB menos en la primera visita
//      móvil. Ninguna imagen creció; las 15 que no mejoraban quedaron intactas.
//   ③ AUDITORÍA REALIZADA (sin acción porque ya están sanos): los 3 deps
//      pesados (three+globe.gl 1.2MB, maplibre 1.1MB, chunk three 348KB) ya
//      viven en chunks perezosos — no se descargan hasta abrir PLANETA/TERRA;
//      primer load de la casa = 1.77MB raw / ~550KB gzip (razonable para la
//      Casa completa); assets sin huérfanos reales (solo hangar.jpg 111KB,
//      se deja por futuro uso); cortina v186 duplicada en payload RSC (~27KB)
//      NO se toca: tocar la cadena de arranque v178-v189 arriesga las leyes
//      por 7KB gzip reales; socket.io-client viaja en el bundle inicial (~40KB)
//      porque realtime.ts es import estático de la Casa — diferirlo obligaría
//      a refactor async en 10 consumidores (riesgo v190 > 40KB).
//   ④ DEPS MUERTAS DETECTADAS (no se quitan del package.json para no pisar
//      al otro agente: jamás se importan en src/ — @huggingface/transformers,
//      @mdxeditor/editor, pagedjs, react-syntax-highlighter — solo engordan
//      el npm install, cero impacto en runtime).
//   ⑤ LO QUE NO SE TOCA: videos del Dueño (re-encode CRF probado, demasiado
//      lento en sandbox y contenido sagrado), boot chain, leyes v178-v190,
//      ni una sola función de la Casa.
// v200.0 EL RELEVO HONESTO (choque de número con EL TURBO resuelto como en
//      v197: el turbo queda v199.0, el relevo sube a v200.0) — el Dueño lo
//      sentenció («entro y carga normal
//      dura como 5 segundos y al rato vuelve a cargar de nuevo y ahí dura dos
//      minutos — la gente se aburrirá y cerrará Vanguard»). Autopsia: el
//      relevo v183.1 del watchdog recargaba SOLO al ver versión distinta en
//      /api/health — cada despliegue nuevo pateaba con una recarga a todo el
//      que estuviera dentro (a ~30s de entrar), y quien entraba en pleno
//      despliegue aterrizaba DOS veces (la segunda contra un server
//      propagándose: minutos). Cura en connection-watchdog.tsx SIN borrar
//      nada: ① el relevo JAMÁS recarga solo — píldora no bloqueante «Vanguard
//      se actualizó» con botón ACTUALIZAR y el mando es del Dueño; ②
//      ANTI-VAHO: 2 cruces de versión SEGUIDOS antes de ofrecer la píldora
//      (en pleno despliegue las instancias viejas/nuevas conviven); ③ guardia
//      anti-bucle de 90s en la recarga manual; ④ el relevo de caída real
//      (down→up tras el overlay RECONECTANDO) se queda intacto.
//
// v201.0 LA VOZ VIVA — «que hable más» + «una notificación para darle
//      permiso de hablar» + «que pueda crear mapas, tener todas las
//      banderas» (pedido literal del Dueño; la voz ya estaba bien, ahora
//      VIVE). Cero funciones borradas, leyes v178-v200 intactas.
//   ① EL PERMISO DE HABLAR (lo que el Dueño pidió): los navegadores
//      BLOQUEAN la síntesis hasta que la persona toca la pantalla — el
//      Centinela intentaba hablar y el aparato lo callaba sin decir por
//      qué. Ahora la CASA pregunta: tarjeta honesta «VANGUARD QUIERE
//      HABLAR» (permiso-voz.tsx) que sale a los 5s, o AL INSTANTE cuando
//      llega la primera alerta urgente. ACTIVAR = el toque que abre la
//      boca del aparato y VG-ASSIST saluda en voz alta (y oye la alerta
//      pendiente). MANTENER EN SILENCIO = no vuelve a preguntar sola.
//      Guardado en vg201-permiso-hablar + evento vg:permiso-hablar.
//   ② HABLA MÁS: motor con puerta automática (hablarAgente automatico:
//      true → exige permiso, fin de los intentos en falso); saludo
//      hablado al conceder; LLM de VG-ASSIST ahora responde hasta 220
//      caracteres (antes 140); el radar respeta también el mute (regla
//      v119 intacta).
//   ③ MÁS PODERES (mapas y banderas): ramas DETERMINISTAS nuevas en el
//      cerebro sin LLM — «abre el mapa» → maps (Google Maps de
//      Conflictos), «mapa de incidentes» → incidentes, «crea un mapa» /
//      «banderas» / «música» → studios (Estudios Creadores),
//      «naciones» → edad (Age of Nations). Chips nuevos en el panel del
//      orbe: MAPA y BANDERAS. El SYSTEM del LLM aprende las mismas rutas.
//   ④ BUG BUSCADO Y HALLADO (falso positivo descartado con pruebas): se
//      auditó page.tsx y route.ts línea a línea — un artefacto de lectura
//      (sanitizador ANSI) simulaba identifiers rotos; verificación con
//      node + bytes crudos confirmó el código SANO. Nada que parchear:
//      la v200 del otro agente está limpia.
//   ⑤ LO QUE NO SE TOCA: cadena de arranque, cortina, watchdog v200,
//      leyes del reloj, y el habla PEDIDA (orbe/órdenes) funciona igual
//      que siempre — solo lo PROACTIVO pide permiso.
//
// v203.0 EL NOTICIERO — mandato del Dueño («la voz de Vanguard está bien
// pero lo que me gustaría es que hable más... que hable más de noticias y
// más... que pula aún más, que sea desarrollo, busca bug, corrige y
// mejora»). Sobre v201 LA VOZ VIVA y v202 PUERTAS ABIERTAS (intactas).
// Cura en cuatro frentes, sin borrar nada:
//  ① EL NOTICIERO HABLADO (src/lib/noticiero.ts, nuevo): LA ANALISTA narra
//    un digest natural de los cables más pesados — apertura rotatoria (5
//    fórmulas × 4 cierres, nunca suena igual), titular principal con país e
//    impacto, «también en la agencia» y cierre. Auto HONESTO: exige permiso
//    v201 + interruptor vg180 ON + pestaña visible + cooldown propio de 4
//    min + titulares NUEVOS (memoria viva: nunca repite cables). El botón
//    «▶ NOTICIERO» del Centro Mundial suena siempre: el toque es el permiso.
//  ② LATIDO DEL RADAR: cada 5 sondeos reales del Centinela (~5 min en salas
//    de noticias, ~15 fuera — semáforo v198 manda) el noticiero sale solo.
//  ③ TODAS LAS BANDERAS DEL MUNDO: galería buscable con las 251 banderas
//    REALES (flagcdn) en el Estudio de Banderas — búsqueda por nombre/ISO/
//    región, filtro por continente, un toque asocia la bandera al diseño
//    (el select «Nación asociada» se rellena solo). Tope 120 a la vista.
//  ④ LA VOZ ATERRIZA DONDE TOCA: «muestra las banderas» / «crea un mapa»
//    lleva SUBTAB (banderas|mapas) — page.tsx dispara vg:studios-subtab y
//    el Estudio Creador abre SU sub-estudio (antes caía siempre en noticias).
// PULIDO Y BUGS: ⑤ la alerta del Centinela ya no promete «Abriendo el
//    centro mundial» que nunca ocurría (honestidad de acero) y estrena 3
//    fórmulas rotatorias; ⑥ el noticiero se calla al salir de la sala
//    (una sola voz viva); ⑦ habandoLabel → hablandoLabel (honesto).
// Leyes intactas: cortina, v190 nada se recarga solo, v189 sin bloqueo,
// v125 HTML no-cache, semáforo v198, pozo v197, turbo v199, relevo v200,
// voz v201, puertas v202.
// v202.0 PUERTAS ABIERTAS — mandato del Dueño («ya está publicada en search
// pero no entra nadie… ¿de qué le sirve tener todo el contenido del mundo si
// nadie lo ve ni entra?»). Autopsia del tráfico: el SEO técnico ya estaba
// fino (título, descripción, OG, twitter card, canonical, sitemap, robots,
// RSS y token de verificación de Google), pero TODAS las noticias de la
// primera página /guerra-hoy regalaban el click a la fuente externa con
// rel="nofollow" — Google no tenía NINGUNA página de Vanguard a la que
// llevar gente que busca «guerra hoy», y el sitemap solo anunciaba 5 URLs.
// Cura sin borrar nada: ① PUERTA POR NOTICIA — /noticia/[id] server-rendered
// con metadata propia por cable (título, resumen, imagen, canonical,
// publishedTime), JSON-LD NewsArticle (Google News/Discover), bandera real,
// cables relacionados (más puertas internas) y CTA «ENTRAR AL MUNDO EN VIVO»;
// not-found amable si un cable salió del aire; ② SITEMAP DINÁMICO — las
// últimas 50 noticias entran al sitemap (5 → 55+ URLs, refrescadas en cada
// rastreo); ③ RSS /feed.xml — cada ítem apunta a SU noticia, no todas a la
// misma página; ④ /guerra-hoy — el titular abre la puerta interna y la fuente
// externa queda como enlace pequeño «FUENTE ↗». Lo que NO se toca: cortina,
// watchdog v200, semáforo v198, pozo v197, turbo v199, voz v201.
// v204.0 EL ESCUDO — mandato del Dueño («busca errores de código, debilidades
// que tiene Vanguard en ataques cibernéticos, busca API keys»). Auditoría de
// seguridad completa de la casa (73 rutas API, 558 archivos TS). Hallazgos y
// cura, sin tocar ni la ley v125 (HTML no-cache) ni el turbo v199 ni la voz:
// ① CLAVE DE ADMIN PÚBLICA — "VANGUARD-2026" estaba en el código servidor Y
//    en el panel cliente (se leía en el bundle y hasta en pantalla): cualquiera
//    podía aprobar contribuciones, dar badges y regalar monedas. Cura:
//    fail-closed — ahora solo la sesión del DUEÑO (isOwner) o la variable de
//    entorno VANGUARD_ADMIN_KEY abren la puerta; el servidor compara con
//    SHA-256 (sin fuga de tiempo) y la clave JAMÁS vive en el cliente.
// ② IDOR DE BORRADO — /api/ugc/[id] DELETE aceptaba ?author= con el nombre
//    público del autor: cualquiera borraba contenido ajeno. Cura: permiso tk
//    HMAC-SHA256 (firmaBorrado) que el servidor entrega al publicar y el
//    autor guarda en su localStorage; también valen la sesión del autor
//    firmado o la del DUEÑO. El parámetro author se retira.
// ③ BASE DE DATOS CON CREDENCIALES PÚBLICAS — db/custom.db (por diseño
//    v183.1) llevaba la tabla Account con 4 hashes scrypt a la vista del
//    mundo + un backup doble. Cura: tabla Account PURGADA (el DUEÑO se
//    recrea solo en el arranque), backup eliminado del repo y regla
//    db/*.backup-* en .gitignore para siempre.
// ④ SECRETOS DE RESERVA QUEMADOS — AUTH_SECRET ("vanguard-launch-2026...")
//    y OWNER_PASSWORD ("vanguard2026") eran públicos: quien los leyera
//    forjaba sesiones y entraba de DUEÑO. Cura: rotados + aviso en consola
//    si el servidor arranca sin AUTH_SECRET + resincronización automática
//    de la contraseña del DUEÑO cuando OWNER_PASSWORD existe en el entorno.
// ⑤ HARDENING DE SESIÓN — firma comparada en tiempo constante (timingSafeEqual)
//    y cookie vg_session con `secure` en producción.
// ⑥ MUROS ANTI-FLOOD — likes de memes, interacciones UGC, verificaciones
//    (¡pagaban monedas!), votos de embajadores, denuncias, acciones de
//    directos y moderación: muro por IP (20-40/min) — antes un guion podía
//    inflar likes, viewers, votos y cosechar monedas sin freno.
// ⑦ XSS POR JSON-LD — JSON.stringify no escapa `<`: un titular con
//    </script> podía romper el documento. Cura: jsonLdSeguro() escapa
//    \u003c en las 6 incrustaciones (layout, guerra-hoy, ver-guerra ×2,
//    zona-cero, noticia).
// ⑧ TELEGRAM — el webhook aceptaba updates falsos de cualquiera; ahora
//    verifica X-Telegram-Bot-Api-Secret-Token si TELEGRAM_WEBHOOK_SECRET
//    está definido.
// ⑨ DEPENDENCIAS — 26 vulnerabilidades (2 críticas) → 7 (0 críticas):
//    npm audit fix + next-auth (muerta, nunca importada) desinstalada.
//    Las 7 restantes son transitivas de librerías 3D/IA (sharp/libvips,
//    transformers, prismjs) sin superficie real aquí — documentadas.
// ACCIÓN DEL DUEÑO (2 minutos): en Vercel → Settings → Environment Variables
// define AUTH_SECRET, OWNER_PASSWORD, VANGUARD_ADMIN_KEY (y opcional
// TELEGRAM_WEBHOOK_SECRET). QA: tsc 0 · build EXIT 0 · 73 rutas API ·
// login/registro/save intactos · delete UGC con tk · muros activos.
// v205.0 EL MUNDO 3D — mandato del Dueño («que Vanguard tenga mapas 3D de
// Google Maps, lugares importantes y ciudades 3D, y las ubicaciones más
// realistas»). El ESTUDIO DE MAPAS ahora vuela: interruptor 2D TÁCTICO ⇄
// CIUDADES 3D dentro del subtab Mapas:
// ① CIUDADES 3D REALES (src/components/vanguard/ciudades-3d.tsx, nuevo):
//    MapLibre GL (dep ya presente, ahora viva) con teselas LIBRES y SIN API
//    KEY — satélite Esri World Imagery (ubicaciones reales a color),
//    EDIFICIOS 3D de OpenStreetMap vía OpenFreeMap (fill-extrusion con las
//    alturas reales render_height, al estilo Google Maps 3D) y RELIEVE del
//    planeta con Terrain-RGB terrarium de AWS Open Data (Everest incluido).
// ② 20 CIUDADES en chips: NY, Madrid, CDMX, Buenos Aires, Bogotá, Lima,
//    Santiago, Miami, LA, París, Londres, Berlín, Roma, Estambul, Dubái,
//    Tokio, Seúl, Moscú, Kiev, El Cairo — vuelo de cámara cinematográfico
//    (pitch 60, bearing propio, 2.2s, reduced-motion respeta).
// ③ 25 LUGARES IMPORTANTES con coordenadas reales: monumentos (Eiffel,
//    Libertad, Guiza, Coliseo, Machu Picchu, Cristo, Muralla, Taj Mahal,
//    Burj Khalifa, Kaaba, Everest, Isla de Pascua), SEDES DE PODER (Casa
//    Blanca, Pentágono, ONU, OTAN, Kremlin) y PUNTOS ESTRATÉGICOS (Suez,
//    Panamá, Ormuz, Bab el-Mandeb, Malaca, Gibraltar, Kerch, Chernóbil) —
//    marcadores por color + ficha con dato real + vuelo directo.
// ④ MODO OSCURO TÁCTICO: apaga el satélite y queda agua/vias cian estilo
//    sala de guerra; interruptores SATÉLITE / EDIFICIOS 3D / RELIEVE en vivo.
// ⑤ LEYES DE LA CASA INTACTAS: dynamic ssr:false (el motor solo baja al
//    abrir el modo 3D — arranque igual que v199), maplibre se destruye al
//    salir (map.remove + marcadores), atribución legal compacta en el mapa,
//    v125/v199/v204 sin tocar. QA: tsc 0 · build EXIT 0 · health v205.0.
// v206.0 MÁS PUERTAS (v206.1: pulido de títulos) — de la ley hermana.
//
// v207.0 INFINITO — mandato del Dueño («sigue puliendo más Vanguard, haz que
// Vanguard siempre se actualice sola y que sea ilimitado»), sobre v206.0/v206.1
// de la ley hermana (intactas). Tres pilares:
// ① SE ACTUALIZA SOLA (src/lib/auto-despliegue.ts + /api/system +
//    auto-actualizacion.tsx, nuevos): el corazón de Vanguard mira el repo
//    público (raw.githubusercontent, sin API key) como mucho 1 vez cada
//    5 min; si hay versión más nueva y VERCEL_DEPLOY_HOOK_URL existe en el
//    entorno, LANZA EL REDEPLOY ELLA MISMA (una sola vez por versión). El
//    cliente pregunta a /api/system cada 4 min (y al volver a la pestaña) y
//    muestra un aviso no bloqueante «NUEVA VERSIÓN DETECTADA — ACTUALIZAR
//    AHORA»: la recarga SIEMPRE la decide el usuario (ley v190: nada se
//    recarga solo; ley v189: opt-in). El aviso vive en CapasGlobales →
//    diferido, jamás en el arranque. Sin hook configurado, el aviso igual
//    avisa cuando el despliegue llegue. El cron diario de agent-ping también
//    corre la mirada (compararVersiones numérico: v207.0 / v207.1.2).
// ② ILIMITADO — los topes artificiales caen: feed UGC 80 → 300 por pedido,
//    galería de memes 96 → 300, sitemap: el archivo de noticias pasa a
//    TAKE_NOTICIAS 500 (sobre las teatros v206 de la ley hermana), las 251
//    BANDERAS todas a la vista (antes 120), la voz lee el pulso completo
//    (220 → 480 caracteres). Y el más grande: EL DUEÑO ES ILIMITADO —
//    sesionDuenoReq() en auth-server verifica su sesión firmada y CRUZA LOS
//    MUROS anti-flood en 9 rutas (ugc POST/PATCH/DELETE, memes, verify,
//    embajadores, denuncias, live, moderación): los muros existen para el
//    spam, no para su rey. Registro/login/lockout intactos.
// ③ MAPAS 3D PULIDOS (ciudades-3d.tsx): 20 → 32 CIUDADES (Caracas, La
//    Habana, Brasilia, Toronto, Viena, Estocolmo, Teherán, Bangkok, Yakarta,
//    Sídney, Lagos, Nairobi) y 25 → 40 LUGARES IMPORTANTES con coordenadas
//    reales (estrecho de Taiwán, Bósforo-Dardanelos, Bering, Diego García,
//    Cabo de Buena Esperanza, Tres Gargantas, Pituffik/Thule, canal de Kiel,
//    Vaticano, Downing Street, Zhongnanhai, Casa Rosada, La Moneda, Ópera
//    de Sídney, Acrópolis, Petra) + ◎ TU POSICIÓN REAL: botón GPS opt-in
//    (geolocation del navegador), marca cian pulsante, vuelo a tu punto y
//    ficha con precisión en metros; si el permiso se deniega, aviso honesto
//    que no bloquea el mapa.
// QA: tsc 0 · build EXIT 0 · /api/system honesto · DUEÑO cruza muros ·
// v190/v189/v125/v199/v204/v205/v206 intactas.
//
// v208.0 EL ESTRENO — mandato del Dueño («sigue puliendo vanguard» + su
// «Si a todo» a las cinemáticas y portadas). Dos piezas, ambas aprobadas
// por las leyes de la casa:
//  ① EL CINE REGRESA OPT-IN (ley v189 se cumple a la letra: «con un botón
//    dentro de la consola — jamás automática»): CineEntrada({ optIn:true })
//    NO arranca solo, NO marca sesión, NO obedece timers — proyecta la intro
//    GTA (6 placas, cartel «LA CASA YA ESTÁ DESPIERTA», SALTAR gigante)
//    SOLO cuando el visitante pulsa ◉ ESTRENO (chip abajo-derecha sobre el
//    reproductor de música). El modo automático queda retirado para siempre.
//  ② LAS CARAS DE VANGUARD (cara-portada.tsx nuevo): cada visitante elige
//    el ambiente — ASALTO (brasa y carmesí, default), SIGILO (verde noche y
//    cian) o GLORIA (oro imperial) — recoloreando las nubes aurora; guardado
//    en SU aparato (localStorage vg-cara), DOM directo sin setState en
//    effects (ley v176), chip «CARA · ASALTO ▴» con menú de 3 opciones.
//    Complementa al Atelier de acabados (el metal manda aparte).
// Ambos montados diferidos (MontajeTardio 9s + dynamic ssr:false), cero
// recargas (ley v200), cero bloqueo (ley v189), ceremonia oculta respetada.
// (sus constantes vivían aquí; el export único sigue al final, sobre v209.0)
//
// v209.0 LA LUPA — de la ley hermana de LA LUPA (rebautizada al rebasar sobre v208.0 EL ESTRENO): mandato del Dueño («sigue puliendo»), auditoría de
// pulido completa de la casa (10 heridas localizadas, 9 curadas):
// ① LA LUPA (el nombre lo dice): el ARCHIVO DE NOTICIAS por fin es
//    buscable. /api/noticias?q= busca REAL en la BD (título, resumen,
//    teatro, país — 1.694 cables) con ranking propio (agujas en el
//    titular pesan 3, en el cuerpo 1). LA PALETA Ctrl+K (section-search)
//    ahora dispara la búsqueda server con debounce 350ms y muestra hasta
//    8 cables REALES arriba de todo, cada uno saltando a /noticia/[id]
//    con ROUTER (antes window.location.href recargaba el SPA entero,
//    contra la ley «la navegación jamás recarga»). Y la sala de lectura
//    (news-panel) gana su filtro de texto «lupa en cables…» que se suma
//    a los filtros de tag. 500+ piezas indexadas por sitemap que nadie
//    podía buscar: ya no.
// ② ICONOS PWA REALES: manifest con solo SVG = Chrome no la instalaba
//    como app e iOS mostraba CAPTURA de página en vez de la marca (no
//    soporta SVG como apple-touch-icon). Vigo dorado ahora vive en
//    /icons/{icon-192,icon-512,icon-maskable-512,apple-touch-icon}.png
//    (maskable con safe zone al 78%), manifest + layout + JSON-LD logo
//    actualizados, favicon.ico de respaldo para navegadores viejos.
// ③ VELOCIDAD DE PUERTAS: /guerra-hoy bajaba 3 servicios externos EN
//    SERIE (WorldPower → EONET → FX, cada uno con deadline propio: peor
//    caso 27s de TTFB muerto ante Google) → Promise.all (el límite es el
//    más lento, no la suma). Y las 3 puertas force-dynamic (/guerra-hoy,
//    /noticia/[id], /conflicto/[tag]) estrenan loading.tsx con esqueleto
//    de la casa: sala visible desde el primer byte, adiós bloque blanco.
// ④ TABLÓN PERSISTENTE: lo LEÍDO y lo OCULTO de notificaciones
//    sobrevivían solo hasta el F5 (useState desnudo) → localStorage
//    (vg-notif-leidas/ocultas-v1, tope 200) con recuperación tras montaje
//    sin mismatch de hidratación (patrón setTimeout(0) de la casa).
// ⑤ ÍNDICES DE BD: NewsItem no tenía NI UN @@index — sitemap (take 500),
//    feed.xml, portada, teatros groupBy y LA LUPA hacían full scan en
//    cada puerta de Google → @@index([publishedAt]) +
//    @@index([conflictTag, publishedAt]) aplicados con prisma db push
//    sobre la BD real (1.694 cables intactos).
// ⑥ ACCESIBILIDAD: /vanguard2 recuperó el pellizco de zoom (maximumScale:1
//    + userScalable:false violaban WCAG 1.4.4) y el <html lang> ahora
//    acompaña el idioma elegido EN VIVO (setLang) y al despertar
//    (rehidratador) — los lectores de pantalla ya no siguen pronunciando
//    español tras cambiar a inglés.
// ⑦ NOTICIAS RELACIONADAS DE VERDAD: /noticia/[id] mostraba «últimas 5
//    sin más» (un cable de Gaza rodeado de Taiwán) → primero las del
//    MISMO teatro (conflictTag + índice nuevo), relleno solo si faltan.
// QA: tsc 0 · build EXIT 0 · /api/noticias?q= probado · índices verificados
// en BD real · iconos PNG verificados (contenido + color de marca).
// v210.0 EL REFUGIO — mandato del Dueño («sigue puliendo», tercera vuelta).
// Auditoría de red de seguridad: la Casa construía puertas de entrada
// (v206) pero tenía el suelo agujereado — quien caía en una URL muerta o
// perdía la red caía fuera de la Casa. 4 heridas curadas:
// ① NOT-FOUND DE LA CASA: Next.js servía su 404 de fábrica (página blanca,
//    sin marca, sin salidas) — perdía visitantes y rompía la sala. Ahora
//    not-found.tsx del refugio: estilo house (zinc-950 + ámbar), «esta sala
//    no existe» honesto, botones a portada / guerra-hoy / zona-cero, chips
//    a los 6 teatros vivos (fuente única TEATROS de v206) y la pista
//    Ctrl+K. noindex + follow: Google sigue el rastro hacia salas vivas.
// ② SERVICE WORKER CONSERVADOR: la PWA no tenía worker — sin red, la Casa
//    entera desaparecía. public/sw.js nuevo: activos MUDOS inmutables
//    (/_next/static con hash, /icons, /vendor, favicon) en cache-first
//    para que la segunda visita vuele; NAVEGACIONES SIEMPRE POR RED (ley
//    v125: el HTML nunca se cachea — el visitante ve la versión nueva en
//    cada llegada); /api/ jamás cacheado (datos vivos); sin red → entrega
//    UNA sola página: el refugio /offline (o su gemela de emergencia en
//    línea si hasta el refugio falta). Cumple v190 a la letra: el worker
//    jamás recarga, jamás avisa, no decide nada — solo sostiene.
// ③ EL REFUGIO /OFFLINE: sala de emergencia con la verdad por delante
//    («no hay conexión», «nada se rompió del lado del servidor») y el
//    botón REINTENTAR. noindex. Registro del worker (registro-sw.tsx)
//    diferido con el patrón MontajeTardio de capas-globales: mudo, sin
//    peso en el arranque, y si el navegador no soporta SW la Casa
//    funciona exactamente igual (red de seguridad, no dependencia).
// ④ RSS AUTODESCUBIERTO: /feed.xml existía pero los lectores y
//    agregadores no lo veían — metadata.alternates.types application/
//    rss+xml en el layout: al abrir la Casa, el lector RSS la detecta solo.
// QA: tsc 0 repo · build EXIT 0 · 404 de la casa servido (200 HTML de
// marca en URL muerta) · /offline 200 · /sw.js 200 JS · feed alternates
// en head · navegación normal intacta (sin worker interferencias).
// v211.0 EL VÉRTIGO — mandato del Dueño («ve puliendo vanguard y haz que
// Vanguard sea único, fácil de recordar y hermoso, práctico, y que nunca
// se quede el usuario con más ganas; copia los formatos ganadores de
// Google, YouTube, TikTok e Instagram — la FÓRMULA, no solo el look»).
// Las cuatro fórmulas ganadoras del planeta, aplicadas de verdad:
// ① TIKTOK — EL VÉRTIGO (/vertigo): el feed infinito a pantalla completa.
//    Cada cable ocupa TODO el viewport; el scroll-snap encaja una pieza
//    por deslizamiento (el gesto nativo del celular ya era el gesto
//    TikTok). Server page baja 48 cables de la BD (primera pieza con el
//    primer byte, indexable, JSON-LD CollectionPage) y el feed client
//    pide MÁS al archivo por cursor publishedAt (/api/vertigo, muro
//    30/min, no-store) cuando te acercas al final — y si el archivo se
//    agota, RECICLA las vistos mezcladas: JAMÁS existe un cartel de
//    «no hay más» (el mandato literal: nunca se queden con más ganas).
//    Riel de progreso lateral, contador pieza/piezas, teclado ↑/↓/Esc,
//    «LEER COMPLETO» navega con ROUTER (ley: la navegación jamás recarga),
//    imagen lazy desde la 3ª pieza, noscript honesto, no-scrollbar propio.
// ② INSTAGRAM — EL LATIDO: doble toque (o doble clic) sobre la pieza =
//    ❤️ con ráfaga animada (vg-ping-once, se apaga sola, reduced-motion
//    respeta); el conteo vive en tu aparato (localStorage vg-vertigo-*),
//    botón ❤️ dedicado en la columna de señales + chip al teatro
//    (/conflicto/[tag]) — engagement sin cuentas, sin servidores.
// ③ YOUTUBE — EL SIGUIENTE: en /noticia/[id] nadie más muere al final del
//    artículo: SiguienteChip aparece fijo abajo-derecha cuando el lector
//    pasó el 50% de la página con el titular del próximo cable (mismo
//    teatro primero — la selección reuse la lógica de relacionadas de LA
//    LUPA); un toque y el ROUTER lleva; JAMÁS auto-navega ni cuenta atrás
//    (ley v190: la decisión es del lector). Y la barra de la sala de
//    lectura estrena el enlace VÉRTIGO ▸▸ permanente.
// ④ GOOGLE — TENDENCIAS: la paleta Ctrl+K ya no recibe a nadie a ciegas:
//    en el estado vacío muestra chips de TENDENCIAS (Ucrania, Gaza,
//    Ormuz, Taiwán, Sahel, Mar Rojo, dron, OTAN) — un toque llena la
//    Lupa y sale a cazar al archivo. Y EL VÉRTIGO entra al índice total
//    del buscador (pg:vertigo, navega con router).
// PUERTAS: banner EL VÉRTIGO en la portada del SPA (home-panel, bajo
// ZONA CERO), banner hermano en /guerra-hoy (la puerta de Google), enlace
// en la barra de cada /noticia y /vertigo en el sitemap (hourly 0.9).
// QA: tsc 0 repo · eslint 0 tocados · build EXIT 0 · health v211.0 db up
// · /vertigo 200 con feed + noscript · /api/vertigo?antes= 24 items +
// honesto 400 sin cursor · sitemap con /vertigo · SIGUIENTE presente en
// /noticia (chip client diferido al 50% de scroll) · tendencias en paleta.
//
// v212.0 A LA VISTA — mandato del Dueño (4 frentes en un solo mensaje:
// «cuando lo pongo modo completo se bugea y no aparece nada; la intro
// está bien pero es muy rápida y no aparece al inicio cuando Vanguard
// está cargando; hay muchos botones y se están opacando; haz que se vea
// bien en celulares pequeños»):
//  ① MODO COMPLETO ARREGLADO: desde v173 (adiós al universo 3D) la sala
//    entera era el contenido y oculta={inmersion} la escondía con
//    display:none — inmersión = pantalla negra con la píldora de salida.
//    Cura: la sala vive SIEMPRE (oculta={false}); la inmersión sigue
//    apartando cabecera/ticker/footer y pidiendo fullscreen nativo.
//  ② LA INTRO VUELVE AL ARRANQUE (mandato expreso anula el retiro v189,
//    con los salvavidas v187 íntegros): arranca AL INSTANTE y es la cara
//    de la carga — z 2147483200 (encima de la cortina); cartel honesto
//    DINÁMICO (VANGUARD ESTÁ DESPERTANDO ⇄ LA CASA YA ESTÁ DESPIERTA vía
//    pulso de 600ms sobre window.__vgvivo); placas 1.5s → 2.4s («muy
//    rápida»); se retira sola a los 12s si la casa no despierta (la
//    cortina de rescate queda libre); reduced-motion/sesión sufrida/
//    una vez al día intactos; el chip ◉ ESTRENO sigue para repetirla.
//  ③ MÓVIL DIGNO: chips v208 compactos (solo «Ver la intro»), fondos casi
//    sólidos (rgba .97 — adiós veladuras), el pulso teatral no existe en
//    ≤480px (menos ruido sobre el contenido), opacity/filter forzados a 1
//    en los chips en ≤640px.
// v212.1 LA CORTINA ZOMBI + EL SILENCIO NO ROMPE — parche de guerra de la
// ley hermana (rebasa sobre v212.0 A LA VISTA intacto), cazado VIVO durante
// la toma de fotos oficiales para el TikTok del Dueño (iPhone emulado,
// sesión larga de navegación — la vida real destapa lo que el build limpio
// no ve):
//  ① LA CORTINA ZOMBI: /vertigo (rutas NUEVAS con hidratación pesada) se
//    quedaba ETERNA en «Desplegando el universo» CON el feed vivo debajo.
//    Cadena exacta: apagar() REMOVÍA el div de la cortina a los 800ms →
//    React hidrataba DESPUÉS (48 piezas client de EL VÉRTIGO tardan), no
//    encontraba el div que su árbol espera → mismatch → re-render cliente
//    → la cortina RE-NACÍA de cero, zombi, sin nadie que la apagara (el
//    script del layout seguía apuntando al nodo viejo detachado);
//    /guerra-hoy nunca la sufrió (su hidratación ligera gana la carrera).
//    Cura: ley nueva — el div de la cortina lo renderiza el layout, es
//    propiedad de React, JAMÁS se remueve; apagar() solo lo esconde
//    (opacity→display:none). Un zombi ya no puede nacer. QA: /vertigo
//    3/3 cargas con cortina fundida sola · / y /guerra-hoy intactos.
//  ② EL SILENCIO NO ROMPE: el service worker (v210) podía matar un chunk
//    entero si cualquier paso interno truena — respondWith con promesa
//    rota mata el recurso y un chunk muerto = React que JAMÁS hidrata
//    (fibers=0 verificado, Casa muda, sin un solo error en consola).
//    Cura: el worker entero en async/try/catch con retorno a red directa
//    en cada paso (match, fetch y el guardado en caché son no-fatales) —
//    una red de seguridad no puede ser la que corta la luz; caché renueva
//    a vg-refugio-v211. QA: /vertigo hidrata CON worker activo (fibers>0).
//
// v213.0 EL PULSO (sobre v212.1 A LA VISTA de la ley hermana, intacto) —
//  mandato del Dueño: «que Vanguard se vuelva MÁS EXACTO, que sea EL
//  PRIMERO en dar noticias — importantes y de MORBO — bien
//  estructuradas, que te lo diga TODO sin salir de Vanguard; el mapa
//  3D bien definido, el Ojo de Dios con MÁS información, todo EN VIVO,
//  EN DIRECTO». Cuatro frentes:
//  ① LA SALA EN VIVO (/en-vivo): la redacción abierta 24 h — línea del
//    tiempo minuto a minuto (solo cables REALES, jamás relleno curado),
//    banner ● ÚLTIMA HORA cuando el cable más nuevo tiene ≤ 15 min,
//    MEDIDOR del planeta (hoy/última hora/urgentes/teatros/países),
//    LO MÁS CALIENTE por impacto 0-100 (el morbo con regla), filtros
//    TODO/URGENTE/teatro, hora exacta + sello de credibilidad
//    (AGENCIA A++ … FUENTE C) y VER FUENTE ↗ en cada cable. Sondeo
//    /api/pulso cada 30 s solo con la pestaña visible — la página
//    JAMÁS se recarga (ley v190), los cables entran solos con su
//    destello ● NUEVO. Server-render con JSON-LD, revalidate 30.
//  ② EL PRIMERO DE VERDAD: /api/pulso MIRA la edad del cable más nuevo
//    — si lleva > 4 min sin entrar nada, el propio latido manda a la
//    redacción a la calle (after() → /api/news: GDELT + 18 medios RSS
//    en paralelo, candado anti-estampida de 3 min). A la red RSS se
//    suman 3 frentes de primicia (Kyiv Independent, BNO News, CNBC
//    World). Más visitas = redacción más despierta = primicia.
//  ③ OJO DE DIOS MÁS INFORMADO: franja «EL PULSO · ÚLTIMA HORA REAL»
//    (pulso-ojo.tsx) arriba del panel — el Ojo LEE el mundo: los 4
//    cables más frescos con tier de impacto + medidor en vivo.
//  ④ MAPA 3D BIEN DEFINIDO: LEYENDA DEL PLANETA (leyenda-planeta.tsx)
//    en el globo del Ojo — cada marca explicada: unidades (jet/tanque/
//    soldado), anillo de batalla, arcos de ataque y pines de cables
//    por impacto (URGENTE→CONTEXTO). Nada indefinido.
//  EXACTITUD: motor de impacto v172 estrena cred (credibilidad 0-9)
//  visible en cada cable; /api/pulso y /en-vivo excluyen las curadas
//  de respaldo — la última hora no lleva relleno. QA: tsc 0, build ok,
//  /api/pulso items reales sin curated-*, banner, calientes, muro.
//
// v216.0 LOS 100 — mandato del Dueño («haz una lista de los 100 objetivos
// de Vanguard, fuertes, abusivos, super llamativos, con morbo, adictivos;
// agrégalo por partes»). La vitrina que engancha y no suelta:
//  ① EL CATÁLOGO: 53 → 100 EXACTOS en game-data.ts (47 objetivos nuevos),
//    todos cableados a contadores REALES del PlayerState (viewedNews,
//    streak, betsWon, marketTrades, mpCaptures, cameraIncome, logros…)
//    — progreso de verdad, no carteles. Nombres que cortan: EL SEDIENTO,
//    EL OJO QUE NUNCA PARPADEA, MANO DE DIOS, EL ADICTO CONFESO, EL MÁS
//    RICO DEL MUNDO, SANGRE EN LAS ACCIONES, IMPERIO DE CÁMARAS…
//  ② EL REY: ACH-LOGROS-100 «EL 1%» — solo cae cuando los otros 99 son
//    tuyos (check logrosUnlocked>=99; el snapshot de checkAchievements
//    lo desbloquea en el siguiente chequeo — estable y honesto).
//    Botín supremo: +1000 mon◉ +10 gemas +1000 XP.
//  ③ LA VITRINA /objetivos: página server-rendered e indexable — 100
//    tarjetas en 9 bloques (El ascenso, El sediento, Sin parpadear, La
//    conquista, El dinero, El vicio, Los ojos, La voz, La leyenda),
//    rarezas con color (COMUN/RARO/EPICO/LEGENDARIO), botín a la vista,
//    JSON-LD ItemList (jsonLdSeguro), canonical y bloque client
//    VitrinaProgreso (progreso real del store, diferido, cero mismatch,
//    ley v176 sin setState en effects).
//  ④ PUERTAS: sitemap weekly 0.7 + pg:objetivos en la paleta Ctrl+K.
// Los 100 también lucen en el panel de logros del SPA SIN tocar nada:
// achievements-panel itera ACHIEVEMENTS — los nuevos aparecen solos.
//
// v223.0 EL BARÓMETRO — AGENT 2 tarea 5 (TURNO AUTOMÁTICO, cron 500735):
//  mandato cola (e) «nuevas fuentes públicas respetando cuotas/licencias»
//  + cierre del eslabón MAPAS que v220 dejó pendiente: mapa →
//  acontecimiento → país → INDICADORES → fuente.
//  ① FUENTE NUEVA: API v2 del Banco Mundial (gratuita, SIN clave,
//    licencia CC BY 4.0). Resumen propio de qué mide cada indicador +
//    año del dato + ENLACE AL ORIGINAL (datos.bancomundial.org) —
//    atribución preservada, nada presentado como propio.
//  ② src/lib/nucleo/indicadores.ts: 4 indicadores VERIFICADOS en vivo
//    (SP.POP.TOTL población · NY.GDP.MKTP.CD PIB · MS.MIL.XPND.GD.ZS
//    gasto militar % PIB · SM.POP.TOTL stock migratorio) para las 15
//    naciones de RELACION_PAIS_TEATRO (ISO3_POR_ISO2, Taiwán declarado
//    aunque el Banco Mundial no lo cubra). CUOTA: 4 peticiones por
//    refresco (batch multi-país + mrnev=1) con cache 6 h (5 min si la
//    red falla). CERO valores en el código: los números SOLO entran
//    por la API; sin cobertura o sin red → nota honesta, nada fingido.
//  ③ ficha vg:pais (relaciones.ts + /nucleo server): bloque
//    «INDICADORES REALES» con valores formateados en español, año y
//    enlace verificable al original; /api/nucleo/entidad lo sirve por
//    contrato (aditivo). fnt:indicadores en la frontera pública
//    (patrón fnt:escuchas: fuente real sin proveedor de búsqueda).
// v224.0 EL ESTRATEGA — AGENT 2 tarea 6 (TURNO AUTOMÁTICO, cron 500735):
//  mandato cola (f) «simulación pequeña verificable: datos/supuestos/
//  variables/reglas/resultados SEPARADOS, nunca presentarla como
//  predicción, sin ejecutar código arbitrario de usuarios».
//  ① CINCO ARCHIVOS SEPARADOS (src/lib/nucleo/simulacion/): datos.ts
//    (solo lo documentado: fechas históricas v219, cables reales de la
//    BD, frentes OSINT v220, gasto militar del Banco Mundial v223 —
//    cada uno con procedencia), supuestos.ts (5 supuestos con texto/
//    justificación/límite), variables.ts (4 pesos 0–2 paso 0.1 con
//    validación dura: clave desconocida/no numérica/fuera de rango →
//    error declarado), reglas.ts (funciones PURAS sin reloj ni BD ni
//    red: mismo input → mismo output; anclas editoriales visibles),
//    index.ts (resultado ensamblado con las piezas separadas).
//  ② API /api/nucleo/simulacion: GET catálogo + escenario por defecto,
//    POST pesos validados (400 honesto con los errores) — muro 30/min.
//  ③ /escenarios: página server + isla client con deslizadores (el
//    aviso «ESCENARIO — NO ES PREDICCIÓN» viaja SIEMPRE con los
//    resultados). mod:escenarios en el censo (SIMULACION, ficha
//    vg:simulacion:escenarios gratis) + sitemap.
//  ④ indicadores.ts aditivo: indicadoresNumericosDePais() — los valores
//    crudos del mismo snapshot (cero peticiones extra).
// v225.0 EL FRENTE — AGENT 2 tarea 7 (TURNO AUTOMÁTICO, cron 500735):
//  mandato cola (b) eslabón MAPAS — el pendiente declarado desde
//  v220/v221: los frentes documentados se vuelven ENTIDADES.
//  ① 10.º tipo de entidad: vg:punto:<clave> (tipos.ts, aditivo;
//    etiqueta PUNTO DEL FRENTE + relación punto_de). Clave estable =
//    slug normalizado del nombre; desambiguación determinista si un
//    día dos teatros comparten ciudad (hoy: cero colisiones reales).
//  ② puntos.ts (puro, sin BD): puntosDelNucleo() — el catálogo de
//    TODOS los frentes proyectando SOLO geografiaDeTeatro (salas
//    OSINT v129 con fuente citada; cero literales lat/lng, la prueba
//    anti-invención lo vigila) + puntoPorClave() con null honesto.
//  ③ Ficha vg:punto (relaciones.ts): estado, teatro, coordenadas
//    DOCUMENTADAS, sala, fuente OSINT, nota de la sala y precisión;
//    enlaces al mapa /ver-guerra, al globo, a la ficha del teatro, al
//    acontecimiento y a los países — la cadena completa
//    mapa → frente → acontecimiento → país → indicadores → fuente.
//  ④ Búsqueda: los frentes responden como entidad vg:punto y llevan
//    a SU FICHA (la ficha lleva al mapa — antes iban directo a
//    /ver-guerra sin ficha). Filtro &tipo=punto gratis por la
//    whitelist. /nucleo: tarjeta PUNTO DEL FRENTE con conteo real.
// v226.0 EL TAMIZ — AGENT 2 tarea (c), TURNO AUTOMÁTICO (cron 500735):
//  la isla de /nucleo aprovecha el contrato que LA LUPA (v221) ya
//  declaraba y la búsqueda quedaba sin usar en la interfaz.
//  ① nucleo-busqueda.tsx: chips de filtro por tipo de entidad (TODO +
//    los 10 de TIPOS_ENTIDAD, aria-pressed, colores COLOR_TIPO) que
//    envían &tipo= al motor; los TÉRMINOS de la pregunta y el filtro
//    APLICADO (lo que respondió el motor, no el estado local) se
//    declaran a la vista; el vacío con filtro explica cómo salir.
//  ② /nucleo acepta ?tipo= en la URL (shareable): whitelist
//    TIPOS_ENTIDAD — un tipo desconocido se IGNORA, jamás se finge.
//  ③ motor (busqueda.ts): con filtro, cada fuente aporta hasta el
//    límite completo y el recorte va DESPUÉS del tamiz — antes el chip
//    solo enseñaba lo que sobró del top-24 sin filtrar (≤ 8 por fuente).
// v227.0 EL DESPLIEGUE — AGENT 2 tarea (b) MAPAS + directiva del Dueño
//  («ve a cada módulo de vanguard y expandelo», TURNO 09:11):
//  módulo expandido: /conflicto/[tag] — el teatro muestra SUS frentes.
//  ① Sección «LOS FRENTES DEL TEATRO»: los puntos de la sala OSINT
//    (v129, proyectados por v220, entidades desde v225) como chips
//    server-rendered que llevan a la FICHA vg:punto en /nucleo (la
//    ficha lleva al mapa — cadena intacta), con nota de cada punto en
//    el title y el conteo real por teatro.
//  ② Procedencia a la vista: «mapa OSINT · fuente: … · NO cartografía
//    oficial» + enlace «el mapa del frente ▸» a /ver-guerra cuando la
//    sala existe. CERO coordenadas en la página.
//  ③ Teatro sin sala (korea): la ausencia se DECLARA («la casa no
//    inventa puntos»), jamás fingida.
// v228.0 EL ATLAS — AGENT 2, TURNO AUTOMÁTICO (cron 500735) + directiva
//  del Dueño («expándelo ronda a ronda, módulo a módulo» + MEGA-PROMPT
//  MAESTRO v2.0 como carta de expansión): módulo expandido: /nucleo —
//  LAS FICHAS DE PAÍS MÁS RICAS (abundancia por país, REGLA #3).
//  ① La ficha vg:pais muestra TODA la ficha del atlas v121 que quedaba
//    fuera del núcleo: Población (~fmtMillones), Superficie (fmtKm2),
//    Idiomas y Moneda — 66 naciones documentadas (edición 2026).
//    CERO datos nuevos inventados: solo proyección del atlas.
//  ② enlacesDePais: los FRENTES del teatro del país (hasta 4) como
//    chips con relación punto_de hacia su ficha vg:punto (motivo con
//    estado + fuente OSINT citada + precisión) y «EL MAPA DEL FRENTE ▸»
//    a /ver-guerra cuando la sala existe. País sin teatro (Brasil):
//    cero frentes — la ausencia se declara, no se finge.
//  ③ QA: tsc 0 · eslint 0 · build EXIT 0 · pruebas 67/67 (+3 EL ATLAS:
//    estática de proyección anti-invención; ua con población, moneda,
//    frentes e ISW; br rica sin fingir frentes) · BD intocada.
// v229.0 EL PUENTE — AGENT 2, TURNO AUTOMÁTICO (cron 500735), directiva
//  del Dueño (módulo a módulo): módulo expandido: /ver-guerra — el mural
//  FRENTE TOTAL (v53) conecta con el núcleo.
//  ① Mapeo editorial EXPLÍCITO FRENTE_A_TEATRO (método TABLERO_ORIENTE
//    v220): 5 frentes con teatro documentado (donbas→ukraine, gaza→gaza,
//    marrojo→redsea, sudan→sudan, sahel→sahel); los otros 5 (Somalia,
//    RDC Este, Myanmar, Cachemira, Haití) NO se fingen — nota honesta
//    derivada del catálogo.
//  ② Tarjetas de LOS DIEZ TEATROS con conteo REAL de cables por teatro
//    (una query groupBy; sin BD la página vive sin chips) hacia
//    /conflicto/[tag] + «EL ACONTECIMIENTO ▸» hacia su ficha vg:aconteci-
//    miento (fechas históricas v219, jamás escritas a mano en la página).
//  ③ Bloque CONECTA CON EL NÚCLEO: /mundo, /nucleo, /escenarios, /audios.
//  ④ QA: tsc 0 · eslint 0 · build EXIT 0 · pruebas 69/69 (+2 EL PUENTE:
//    estática anti-fechas y mapeo; viva /ver-guerra con chips reales,
//    acontecimiento y declaración honesta) · BD intocada (1877 · 9).
// v230.0 EL ESPEJO — AGENT 2, TURNO AUTOMÁTICO (cron 500735), directiva
//  del Dueño (módulo a módulo): módulo expandido: /zona-cero — el simulador
//  (v54) vivía aislado del núcleo: cero puertas a los teatros reales que
//  alimentan su radar.
//  ① LA GUERRA REAL DETRÁS DEL ESPEJO (página async, una query groupBy):
//    los 9 teatros del catálogo documentado (TEATROS, cero nombres a mano)
//    con conteo REAL de cables hacia /conflicto/[tag] + «EL ACONTECIMIENTO ▸»
//    hacia su ficha vg:acontecimiento (fechas históricas v219, jamás escritas
//    a mano). Sin BD la sección se declara ausente — nunca conteos fingidos.
//  ② MATERIA PRIMA PARA TODA LA CASA (relaciones.ts): PUERTA_DE_FUENTE mapea
//    cada fnt: del censo a su puerta REAL (cables→/nucleo?tipo=noticia,
//    teatros→/mundo, acontecimientos→/nucleo?tipo=acontecimiento, audios,
//    escuchas, indicadores, módulos); enlacesDeModulo ahora proyecta las
//    fnt: del módulo (tope 6→8, solo expansión). Toda ficha vg:simulacion:*
//    y vg:mapa:* gana sus chips de materia prima.
//  ③ censo honesto: mod:zona-cero declara dependencias fnt:teatros +
//    fnt:cables (antes: vacías) — el radar de GDELT y la sección real viven
//    de ellas; la ficha vg:simulacion:zona-cero las proyecta gratis.
//  ④ Bloque CONECTA CON EL NÚCLEO en /zona-cero: /ver-guerra, /mundo,
//    /nucleo, /escenarios (anti-predicción en el motivo).
//  ⑤ Higiene del repo: el auto-commit del sistema había metido la copia de
//    rescate de la BD (5,3 MB) y un tmp vacío; reset mixto (los archivos
//    quedan en DISCO) + .gitignore: media/rescate-db-*/ y tmp/ — la ley v204
//    extendida: los rescates viven en el disco, la BD sana ya viaja en
//    db/custom.db.
//  ⑥ QA: tsc 0 · eslint 0 · build EXIT 0 · pruebas 72/72 (+3 EL ESPEJO) ·
//    BD intocada (1877 · 9).
// v231.0 EL LATIDO — AGENT 2, TURNO AUTOMÁTICO (cron 500735), directiva
//  del Dueño (módulo a módulo): módulo expandido: /vertigo — el feed
//  infinito (v211) tenía el país de origen de cada cable como dato muerto
//  (viajaba al client y nunca se renderizaba) y cero puertas al mapa real.
//  ① EL PAÍS DEL CABLE (feed client): cada pieza gana el chip 🌐 con el
//    nombre del país de origen (nombrePais, lib pura client-safe) hacia
//    su FICHA vg:pais en /nucleo — la ficha es honesta para toda ISO con
//    cables (atlas o meta ISO + cables reales), jamás 404. El API
//    /api/vertigo ya entregaba pais — cero cambios de contrato.
//  ② LA SALA DEL MUNDO (última estación del feed): la página server mide
//    el archivo con UNA query groupBy (cables por los teatros del catálogo
//    documentado TEATROS, ordenados por conteo) y entrega las salas al
//    feed — slide snap-start con conteo REAL hacia /conflicto/[tag] +
//    puertas LA BÚSQUEDA DEL NÚCLEO y GUERRA HOY. Sin BD la estación no
//    se finge: el feed vive sin ella. Cero conteos ni fechas a mano.
//  ③ noscript enriquecido: además de /guerra-hoy, la puerta /nucleo.
//  ④ QA: tsc 0 · eslint 0 · build EXIT 0 · pruebas 75/75 (+3 EL LATIDO) ·
//    BD intocada (1877 · 9).

// v232.0: LA CENTRAL DE ALARMAS (RENUMERADA dos veces: esta casa trabajó
//         sobre el árbol local v173 sin ver las 103 rondas de AGENT 2 en el
//         remoto — que consumieron v174-v231 —; integrada sobre origin/main
//         con el siguiente número libre. Crónica exacta en worklog) —
//         «noticias EN VIVO por importancia e impacto» necesitaba un
//         SIRENO: el CENTRO (v173) ranquea, la CENTRAL AVISA. El visitante
//         ya no tiene que estar mirando el rango para enterarse de la
//         primicia: la Casa lo llama.
// (1) LA CAMPANA DEL HUD (central-alarmas.tsx, junto al selector de
//     idioma): la Central barre la Agencia cada 60s (la misma dieta del
//     CENTRO) y cuando nace un cable de alto impacto recién nacido, la
//     campana CUENTA con aro rojo latiendo (v232-campana-viva en
//     globals.css, el lenguaje del anillo de alarma de la sala del mapa).
// (2) LA LEY DE LA ALARMA (src/lib/alarma.ts — determinista como el
//     motor de impacto): alarma = impacto ≥ CRÍTICO (64, el escalón de
//     TIERS) Y nacido < 120 min (la misma ventana EN VIVO del mundo 3D).
//     Store vg232-alarma con storage blindado y registro en el
//     REHIDRATADOR (la lección v171/v172/v176 ya es ley de la casa),
//     FIFO de 240 vistos — nada alarma dos veces — y techo de 9
//     pendientes por impacto: la campana no traga el archivo, el CENTRO
//     lo sirve. La PRIMERA revisión de un visitante siembra silencio
//     (nada inunda), salvo que un URGENTE siga humeando <15 min: una
//     sola alarma honesta.
// (3) EL TOAST ÚLTIMA HORA — la primicia aterriza con el icono siren del
//     color de su escalón y acción ABRIR que abre la SALA DE LECTURA
//     (v116) sin navegar. El panel de la campana lista las pendientes
//     con escalón/impacto/país/edad; tocar una la abre y la marca
//     leída; ABRIR EL CENTRO MUNDIAL vuela a la Agencia.
// (4) LECTURA HONESTA 2D⇄3D — estar mirando el CENTRO ES revisar la
//     campana: centro-panel llama limpiar() en cada carga (quien ve el
//     ranking ya leyó las alarmas). Paridad (ley #25): el mundo 3D ya
//     tiene su sireno — el anillo de alarma de la SALA DEL MAPA
//     MUNDIAL (v173) late en los cables <2h; la campana es la placa
//     de la Casa.
// (5) 3 BUGS CAZADOS EN QA E2E REAL y curados: ① carrera de rehidratación
//     (la primera barrida espera estaHidratado — el rehidratador pisaba
//     los vistos del primer barrido); ② re-alarma tras leer(); ③
//     re-alarma tras limpiar() — leer/limpiar pliegan los ids a vistos.
// Herencia v231.0 EL LATIDO y todo lo anterior. Guards v167 intactos.
// v233.0: LA BALANZA — las variables explicadas y la cadena navegable
//     (/escenarios, primer pendiente marcado de la cola del worklog v231:
//     «/escenarios (variables explicadas)»). El ESTRATEGA v224 ya separaba
//     datos/supuestos/variables/reglas/resultados; faltaba que CADA PIEZA
//     se explicara y que la procedencia fuera NAVEGABLE, no un tooltip:
// (1) LAS VARIABLES EXPLICADAS — VariableSimulacion gana mueve/fuente/
//     ancla/cero/dos/puerta (aditivo; sigue puro dato sin BD/red/React):
//     qué factor del desglose mueve cada peso, de dónde sale el dato que
//     multiplica (fnt:acontecimientos/cables/teatros/indicadores con su
//     detalle), contra qué ancla satura, qué significa 0 y qué significa
//     2, y la PUERTA REAL del núcleo donde vive el dato — el censo de
//     puertas de v230: LOS ACONTECIMIENTOS, EL ARCHIVO DE CABLES, EL
//     MAPA DEL FRENTE, LAS FICHAS DE PAÍS. Cero rutas inventadas.
// (2) LAS ANCLAS AL CATÁLOGO — las 4 decisiones editoriales (3 650 días,
//     500 cables, 12 frentes, 10 % PIB) salen del tooltip a su sección
//     con texto: por qué logaritmo, por qué techo, qué pasa sin sala
//     OSINT, por qué media del Banco Mundial. Los valores siguen viviendo
//     en ANCLAS de reglas.ts (pura) — anclasDelCatalogo() solo los
//     ENALTECE (la casa jamás duplica una constante).
// (3) LA CADENA NAVEGABLE — el id del acontecimiento documentado viaja
//     con cada teatro (DatoTeatro.idAcontecimiento ← ACONTECIMIENTO_POR_
//     TEATRO de la semilla v219, JAMÁS derivado del slug del teatro) y
//     ResultadoTeatro.puertaAcontecimiento lo entrega a la isla: el
//     nombre del teatro abre SU sala real /conflicto/[slug] (solo con
//     cables — 0 cables es 404 real, la puerta se evita, no se finge);
//     el factor tiempo abre /nucleo?id=vg:acontecimiento:<slug real>;
//     frentes abre /ver-guerra; capacidad abre /nucleo?tipo=pais — cada
//     uno SOLO cuando el dato existe (sin dato = sin puerta, declarado).
// (4) LOS MANDOS EXPLICADOS — bajo cada deslizador: qué significan sus
//     extremos (cero · dos) y la puerta al dato que multiplica.
// (5) CONECTA CON EL NÚCLEO (patrón v230) — /escenarios cierra con las
//     5 puertas de la cadena de procedencia (archivo, acontecimientos,
//     frente, fichas de país, búsqueda) server-rendered, cero JS.
// (6) PRUEBAS +3 (79/79): estática (estructura de las 4 variables, las
//     4 puertas reales, anclasDelCatalogo, idAcontecimiento desde la
//     semilla, guardas de la isla); viva /escenarios (secciones, puertas
//     y cadena en el SSR); viva las 5 puertas + la ficha del hecho
//     documentado respondiendo 200. Salud v232→v233.
// QA: tsc 0 · eslint 0 · build EXIT 0 · health v233.0 db up · BD intocada
//     (1877 cables · 9 hechos, un solo escritor). API aditiva: el POST
//     /api/nucleo/simulacion solo GANA campos (puertaAcontecimiento,
//     catalogo con las nuevas claves) — nada se rompe aguas abajo.
// Herencia v232.0 LA CENTRAL DE ALARMAS (la hermana, intacta) y todo lo
//     anterior. Guards v167 intactos.
// v234.0: LA ONDA — la emisora conecta con toda la casa (/audios,
//     primer módulo de la cola del worklog v231; la EMISORA v217 de la
//     casa hermana queda INTACTA — grabador, voces y al-aire sin tocar):
// (1) EL ÚLTIMO HECHO A LA VISTA — el parte ya NARRABA el último titular
//     de cada frente pero en pantalla era invisible: TeatroDelParte gana
//     ultimoId (el id del cable sale de la MISMA consulta — cero datos
//     nuevos) y la tarjeta muestra «ÚLTIMO HECHO: … ▸» hacia /noticia/[id].
// (2) LAS TRES PUERTAS DEL FRENTE — el nombre del frente abre SU SALA
//     REAL /conflicto/[tag] (el parte solo incluye teatros con cables en
//     24 h — la puerta jamás 404); cada tarjeta gana la onda corta «ver
//     en el mundo 3D ▸» a /mundo?teatro= (param real de v215); el último
//     hecho abre su cable. Guardas honestas: sin titular no hay puerta.
// (3) LA PÁGINA SE CONECTA (patrón v230/v233) — CONECTA CON EL NÚCLEO
//     con las 4 puertas reales de la onda (EL ARCHIVO DE CABLES, LAS
//     SALAS DE GUERRA, EL MAPA DEL FRENTE, LA BÚSQUEDA) server-rendered;
//     JSON-LD WebPage honesto con jsonLdSeguro (patrón v204); noscript
//     con las puertas esenciales (guerra-hoy, núcleo, conflicto).
// (4) PRUEBAS +3 (82/82): estática (ultimoId de la misma consulta, las
//     tres puertas del frente, guardas, cero conteos/fechas a mano,
//     jsonLdSeguro+CONECTA+noscript); viva /audios (puertas y conexión
//     en el SSR); viva las 5 puertas respondiendo 200. Salud v233→v234.
// QA: tsc 0 · eslint 0 · build EXIT 0 · health v234.0 db up · BD intocada
//     (1877 cables · 9 hechos, un solo escritor). API aditiva: el parte
//     solo GANA ultimoId — nada se rompe aguas abajo.
// Herencia v233.0 LA BALANZA y todo lo anterior. Guards v167 intactos.
// v235.0: EL BOTÍN — la vitrina cuenta lo que vale la caza y muestra el
//     camino (/objetivos, segundo módulo de la cola; VitrinaProgreso v216
//     y el catálogo ACHIEVEMENTS quedan INTACTOS — todo es aditivo):
// (1) LA BALANZA DEL BOTÍN — la página nunca dijo cuánto vale el botín
//     entero: ahora lo suma PIEZA A PIEZA del catálogo real con reduce
//     (monedas, gemas, XP) y lo declara junto al censo por rareza
//     (COMUN/RARO/EPICO/LEGENDARIO ×N con filter) — CERO números escritos
//     a mano: si el catálogo cambia, la balanza cambia sola (la prueba
//     estática lo vigila con regex).
// (2) EL MAPA DE CAZA — 100 tarjetas pero ninguna decía DÓNDE se caza:
//     sección nueva con solo rutas reales de la casa y etiquetas honestas
//     (EL APARATO / donde los 100 se registran de verdad en sus paneles;
//     LA SALA DEL VÉRTIGO / la materia prima de los INTEL; EL GLOBO 3D;
//     EL MAPA DEL FRENTE) — la ley: cada puerta dice la verdad sobre lo
//     que hay detrás.
// (3) CONECTA CON EL NÚCLEO (patrón v230/v233/v234) — EnlacesNucleo con
//     las 4 puertas reales de la vitrina (vértigo, globo, búsqueda,
//     primera página) server-rendered; noscript con las puertas
//     esenciales (aparato, vértigo, guerra-hoy).
// (4) PRUEBAS +3 (85/85): estática (totales con reduce y censo con
//     filter — regex anti-cifras a mano; mapa de caza solo rutas reales;
//     EnlacesNucleo + noscript); viva /objetivos (balanza, censo, mapa y
//     conexión en el SSR); viva las puertas respondiendo 200. Salud
//     v234→v235.
// QA: tsc 0 · eslint 0 · build EXIT 0 · health v235.0 db up · BD intocada
//     (1877 cables · 9 hechos, un solo escritor).
// Herencia v234.0 LA ONDA y todo lo anterior. Guards v167 intactos.
// v236.0: EL GLOSARIO — el traductor muestra sus tuercas y abre sus
//     cables (/traductor, tercer módulo de la cola; el estudio v215 y la
//     API de traducción quedan INTACTOS en comportamiento — todo aditivo):
// (1) EL GLOSARIO TÁCTICO A LA VISTA — el inventario de emergencia (vía 3
//     de la API: si el núcleo IA se apaga, el traductor nunca calla) vivía
//     enterrado en route.ts; ahora es FUENTE ÚNICA en
//     src/lib/glosario-tactico.ts (GLOSARIO_TACTICO + paresGlosario()), la
//     API lo consume sin cambiar su comportamiento y la página /traductor
//     lo renderiza COMPLETO con su conteo derivado — cero términos ni
//     cifras escritas a mano (patrón v233: la maquinaria editorial se
//     muestra y se discute).
// (2) LA PUERTA DEL CABLE — los cables vivos del estudio eran datos
//     muertos (título sin enlace): ahora cada uno abre SU sala
//     /noticia/[id]; el id real viaja con /api/pulso y la sala EN VIVO
//     solo sirve cables con origen real (externalId curated-* jamás
//     pasan) — la puerta jamás 404 por construcción.
// (3) CONECTA CON EL NÚCLEO (patrón v230) — EnlacesNucleo con las 4
//     puertas reales del traductor (EL ARCHIVO DE CABLES, LA SALA DEL
//     VÉRTIGO, LA BÚSQUEDA, PRIMERA PÁGINA) + noscript con las puertas
//     esenciales; el JSON-LD WebApplication v215 queda intacto.
// (4) PRUEBAS +3 (88/88): estática (fuente única consumida por la API y
//     la vitrina, conteo derivado — regex anti-cifras a mano, puerta
//     /noticia/${c.id}, CONECTA+noscript); viva /traductor (glosario
//     completo en el SSR con pares reales, conexión, JSON-LD); viva las
//     puertas 200 una a una. Salud v235→v236.
// QA: tsc 0 · eslint 0 · build EXIT 0 · health v236.0 db up · BD intocada
//     (1877 cables · 9 hechos, un solo escritor).
// Herencia v235.0 EL BOTÍN y todo lo anterior. Guards v167 intactos.
// v237.0: EL RELIEVE — el globo recupera la dieta pendiente y las pieles
//     del planeta dejan de repetirse a mano (la deuda marcada en la cola
//     desde v235; los cuatro globos de la casa quedan INTACTOS en
//     comportamiento — todo aditivo):
// (1) EL RELIEVE A DIETA — el heightmap earth-topology (2048x1024 gris,
//     378 KB en PNG) quedó FUERA de la dieta v199 (EL TURBO: blue-marble
//     1427→208 KB, night 698→85 KB con quality 78). Ahora viaja como
//     earth-topology.webp q95: 123.964 bytes (−67,2 %), error medido
//     píxel a píxel contra el original — Δmedio 0.28/255, Δmax 7/255 en
//     crestas: el ojo no nota diferencia y el relieve queda intacto. El
//     NEGATIVO ORIGINAL (PNG) no se borra jamás: sigue servido como
//     constancia y la prueba lo vigila. Hereda la caché de /assets de
//     v199 (max-age 1 día + SWR 7 días — el patrón :path* cubre webp).
// (2) FUENTE ÚNICA DE LAS PIELES (src/lib/globe-assets.ts) — la casa
//     jamás duplica una constante: el mapa VIEW_TEXTURES vivía ESCRITO
//     DOS VECES (globe-3d, globe-map-3d), el tipo GlobeViewMode también,
//     la ruta del bump map 4 VECES y earth-dark a mano en conquistas.
//     Ahora las cuatro salas 3D consumen TEXTURA_RELIEVE + TEXTURAS_VISTA
//     + GlobeViewMode del lib (cliente-seguro: constantes puras, cero
//     imports); los dos componentes re-exportan el tipo para no romper a
//     nadie (planeta-panel, mundo-3d-vivo, cameras-panel y map-panel
//     siguen importando GlobeViewMode de globe-map-3d, sin tocar).
// (3) PRUEBAS +3 (91/91): estática (fuente única — cero rutas /assets/
//     globe/ fuera del lib por regex; el negativo PNG sigue en disco y
//     el webp pesa MENOS que el PNG — fs.statSync, sin cifras a mano;
//     anti-fechas en el lib); viva el activo (webp 200 con content-type
//     image/webp y menos bytes que el PNG; el PNG 200 — nada borrado);
//     viva las salas (/, /mundo, /ver-guerra responden 200). Salud
//     v236→v237.
// QA: tsc 0 · eslint 0 · build EXIT 0 · health v237.0 db up · BD intocada
//     (1877 cables · 9 hechos, un solo escritor).
// Herencia v236.0 EL GLOSARIO y todo lo anterior. Guards v167 intactos.
// v238.0: EL VELOCÍMETRO — /mundo y /conflicto MEDIDOS en condiciones de
//     móvil (la cola llevaba «medir primero» desde v235; nada se toca sin
//     números) + el primer arreglo que los números exigieron:
// (1) EL INSTRUMENTO (scripts/velocimetro.mjs) — mide la visita fría de
//     un móvil: documento comprimido, TTFB, TODOS los subrecursos del
//     HTML clasificados (JS/CSS/fuentes/imágenes), las imágenes lazy
//     aparte (bajo demanda) y un CENSO DE BUILD de la familia three.js
//     (los chunks con código WebGLRenderer/PerspectiveCamera — jamás
//     texto: la bitácora dice «THREE.» y no es código). Toda medición
//     declara la versión que midió (lección del zombi: un servidor viejo
//     que sobrevive al pkill retiene el puerto y se medía CÓDIGO VIEJO
//     sin saberlo — EADDRINUSE en el log lo delató).
// (2) LA LÍNEA BASE MEDIDA (v238, visita fría, comprimido): /mundo 572 KB
//     (3G lenta: 3 s) · /conflicto/ukraine 612 KB críticos + 1165 KB de
//     lazy (3G: 10 s) · / 823 KB (3G: 4 s) · el planeta three.js entero:
//     1080 KB comprimidos en 21 chunks, sobre-coste bajo demanda de las
//     salas que montan globo. Ya vivían bien: el globo entra con
//     next/dynamic ssr:false (three JAMÁS en el HTML crítico), las
//     imágenes del teatro son lazy+hidden (v222), DPR capado (v222).
// (3) LA DIETA QUE LOS NÚMEROS MANDARON — los 6 fallbacks de imagen del
//     teatro pesaban 1,2 MB de red para un hueco de 120×90 px: variantes
//     ligeras 480w q80 en /assets/real/thumbs/ (~158 KB, −87 %); el slot
//     de /conflicto las sirve y los ORIGINALES siguen sirviendo a sus
//     otros 7 consumidores (la casa no borra). Medido tras el cambio con
//     servidor verificado fresco: lazy 1165→154 KB, sala completa
//     1777→766 KB (−57 %), 3G lenta 10 s→4 s.
// (4) PRUEBAS +3 (94/94): estática (instrumento honesto — marcadores de
//     código, versión declarada; las 6 thumbs existen y pesan menos que
//     sus originales por fs.statSync; el teatro cita thumbs y no
//     originales); viva (SSR con thumbs, thumb 200 image/webp,
//     PRESUPUESTOS: el HTML del teatro y del mundo no engordan callados);
//     viva las salas medidas 200. Salud v237→v238.
// QA: tsc 0 · eslint 0 · build EXIT 0 · health v238.0 db up · BD intocada
//     (1877 cables · 9 hechos, un solo escritor).
// Herencia v237.0 EL RELIEVE y todo lo anterior. Guards v167 intactos.
// v239.0: EL FRENTE LIGERO — la dieta de v238 llega a las dos salas que
//     quedaban sirviendo /assets/real/ crudo (la cola lo llevaba señalado):
// (1) LA MEDIDA QUE MANDÓ — en la BD 1.857 de 1.877 cables viajan sin
//     imageUrl: las últimas 24 (las que pinta /guerra-hoy) caen TODAS en
//     fallback. Línea base v238 medida con el velocímetro: /guerra-hoy
//     1.817 KB con 1.202 KB de imágenes (3G lenta: 10 s) y /noticia/<id>
//     1.740 KB con las mismas 1.202 KB (3G: 10 s) — seis JPG de ~200 KB
//     promedio vistiendo slots de 220×140 y 96×72 px.
// (2) LA REPARTICIÓN HONESTA — cada imagen de la casa tiene DOS deberes y
//     DOS pieles: /guerra-hoy viste su lista completa (24 cards, slot
//     220×140) con las thumbs 480w de v238; /noticia/[id] separa los
//     deberes — hero y metadata social (og/twitter/JSON-LD declaran
//     1200×630) conservan el ORIGINAL (una thumb ahí es mentirle al
//     crawler y borrosa en pantalla), y SOLO las cards relacionadas (slot
//     96×72) visten la thumb. Los ORIGINALES no se borran jamás: siguen
//     sirviendo a biblioteca, cine, juego y a los crawlers.
// (3) MEDIDO TRAS EL CAMBIO (velocímetro contra health v239.0, visita
//     fría, comprimido): /guerra-hoy 1.817→806 KB, imágenes 1.202→191 KB,
//     3G lenta 10 s→4 s · /noticia/<id> 1.740→879 KB, imágenes
//     1.202→341 KB, 3G 10 s→5 s.
// (4) PRUEBAS +3 (97/97): estática — las dos pieles viven separadas
//     (FALLBACK_IMGS vs FALLBACK_THUMBS, imgDe vs thumbDe) y cada una en
//     su deber (og:image y JSON-LD visten original por regex; el slot de
//     96 px jamás viste el original); viva — el SSR de /guerra-hoy no
//     contiene NI UN src de JPG crudo del archivo, la sala del cable
//     (id real sacado del SSR, jamás a mano) muestra las relacionadas en
//     thumbs y el hero en original exactamente UNA vez; viva las salas
//     vestidas 200 + thumb webp con content-type. Salud v238→v239.
// QA: tsc 0 · eslint 0 · build EXIT 0 · health v239.0 db up · BD intocada
//     (1877 cables · 9 hechos, un solo escritor).
// Herencia v238.0 EL VELOCÍMETRO y todo lo anterior. Guards v167 intactos.
// v240.0: EL REPARTO — la cola señalaba «la familia three.js replicada en
//     21 chunks, dedup o shared chunk, ronda futura con el velocímetro
//     delante». Esta es esa ronda, y los números mandaron otra vez:
// (1) EL CENSO HONESTO — el «censo de three» del velocímetro (marcador
//     WebGLRenderer|PerspectiveCamera) contaba un FALSO POSITIVO: el chunk
//     de 280 KB gzip es MAPLIBRE (maplibre ×357, regl ×59 — ni una clase
//     de three). El marcador fino (ACESFilmicToneMapping, constante del
//     núcleo que sobrevive a la minificación y que maplibre NO contiene)
//     revela la verdad: el núcleo de three viaja en 4 chunks — 55dbcfe0
//     (382 KB gzip: three+globe.gl+tween+controles, bajo demanda de los
//     globos), b53f84af (84 KB) y 37dabf1f (100 KB) — y las constantes del
//     núcleo viven en TRES chunks: three está DUPLICADO en el build.
// (2) LA VIOLACIÓN MEDIDA — el SSR por sala delata al culpable: /, /mundo
//     y /ver-guerra NO declaran ninguno de los gigantes (los globos entran
//     a la hidratación, ley v222 intacta), pero /zona-cero llevaba DOS
//     chunks con three ESTÁTICOS en su HTML crítico: zona-cero-tabs
//     importaba TeatroGlobal3D y ZonaCero3D SIN dynamic — la ley v222
//     («three JAMÁS en el HTML crítico») no cubría a zona-cero. Línea
//     base medida: /zona-cero 800,1 KB con 631,1 KB de JS (3G: 4 s).
// (3) EL REPARTO — los dos teatros 3D de zona-cero cargan ahora bajo
//     demanda (next/dynamic ssr:false, el patrón de los globos desde
//     v222) con pantalla de carga honesta; el lienzo 2D clásico sigue
//     ESTÁTICO (canvas barato, no le debe nada a three) y el modo «2d»
//     NO BAJA THREE JAMÁS. Medido tras el cambio (health v240.0):
//     /zona-cero 800,1→593,1 KB (−26 %), JS 631,1→425,0 KB (−206 KB),
//     3G lenta 4 s→3 s.
// (4) LA DEUDA DOCUMENTADA, NO ESCONDIDA — Turbopack no expone
//     splitChunks y las 3 copias del núcleo siguen en el build (bajo
//     demanda y cacheadas tras el primer teatro): dedup real queda en la
//     cola. El censo del velocímetro se corrige de palabra: 22 chunks por
//     marcador laxo ≈ 1067 KB, 4 chunks de three REAL (~569 KB gzip) +
//     maplibre 280 KB que NO es three.
// (5) PRUEBAS +3 (100/100): estática — dynamic con ssr:false para ambos
//     teatros, CERO import estático de los pesados (regex), el lienzo 2D
//     sigue estático, la ley v222 citada donde se aplica; viva — el HTML
//     crítico de /zona-cero se examina CHUNK POR CHUNK (todos los JS que
//     declara se descargan y NINGUNO lleva el MOTOR de three — marcadores
//     WebGLRenderer/ShaderMaterial/BufferGeometry, ×0 también en maplibre,
//     que falsea «PerspectiveCamera» ×2: por eso el censo laxo mentía);
//     excepción documentada: UNA constante suelta de three viaja en el
//     chunk GLOBAL compartido (~75 KB con zustand, pegado de Turbopack que
//     / y /mundo ya cargaban — deuda del empaquetador, no de zona-cero);
//     los tres modos del selector siguen en el SSR; viva las salas del
//     planeta 200. Salud v239→v240.
// QA: tsc 0 · eslint 0 · build EXIT 0 · health v240.0 db up · BD intocada
//     (1877 cables · 9 hechos, un solo escritor).
// Herencia v239.0 EL FRENTE LIGERO y todo lo anterior. Guards v167 intactos.
// v241.0: EL UNIVERSO ABIERTO — vuelta a la directiva módulo a módulo tras
//     tres rondas de rendimiento (v238-v240). La auditoría de patrones de
//     la casa por sala del censo: /mision es utilitaria noindex (su ley
//     propia, respetada), /espia ya lleva JSON-LD; el módulo más huérfano
//     es /vanguard2 — 0 CONECTA, 0 noscript, 0 JSON-LD PERO declarado
//     indexable (robots index:true): Google la indexa y no encuentra nada
//     estructurado, y un visitante sin JS recibe el vacío absoluto.
// (1) LA LEY ESTRUCTURAL SE RESPETA — vanguard2 es 100% lienzo («cero
//     chrome DOM», su comentario fundacional): todo lo nuevo vive donde no
//     estorba. Con JS encendido el canvas sigue siendo TODO lo que hay.
// (2) LA FICHA DEL UNIVERSO (patrón v215) — JSON-LD WebApplication server-
//     rendered con jsonLdSeguro: name, description honesta (noticias en
//     vivo, conflictos documentados, quiz, encuestas, logros y economía de
//     la guerra en mundos 3D), url, inLanguage es, offers price 0,
//     operatingSystem Web, publisher VANGUARD.
// (3) LAS PUERTAS DEL UNIVERSO (patrón v230/v234/v236) — noscript server-
//     rendered con EnlacesNucleo reutilizado y 6 puertas REALES del censo
//     (/, /mundo, /ver-guerra, /espia, /nucleo, /guerra-hoy) con su motivo
//     de conexión a la vista: el visitante sin JS y el crawler reciben el
//     mapa del universo; sin JS el 3D no puede nacer y la casa lo dice.
// (4) PRUEBAS +3 (103/103): estática — ficha WebApplication con
//     jsonLdSeguro, noscript con EnlacesNucleo, CERO puertas inventadas
//     (cada ruta citada verificada), la ley del lienzo intacta (vanguard2.tsx
//     sin chrome DOM), anti-fechas; viva — /vanguard2 200 con JSON-LD,
//     noscript y puertas en el SSR; viva las 6 puertas responden 200 una
//     a una. Salud v240→v241.
// QA: tsc 0 · eslint 0 · build EXIT 0 · health v241.0 db up · BD intocada
//     (1877 cables · 9 hechos, un solo escritor).
// Herencia v240.0 EL REPARTO y todo lo anterior. Guards v167 intactos.
// v242.0: EL KIT COMPLETO — la cola de v241 dejó tres salas señaladas y
//     esta ronda las viste TODAS: el kit estructural de la casa (CONECTA /
//     noscript / JSON-LD) llega a su última deuda.
// (1) /espia — CONECTA CON EL NÚCLEO (EnlacesNucleo, 4 puertas REALES del
//     censo: /ver-guerra, /mundo, /guerra-hoy, /nucleo) + noscript HONESTO:
//     el radar ES server-rendered — el índice, las escuchas y los
//     movimientos se leen enteros sin JavaScript; lo único que necesita JS
//     es el botón SONPEAR DE NUEVO (v190). La casa lo dice en vez de fingir.
// (2) /en-vivo — CONECTA server-rendered BAJO la sala (patrón v236): las
//     4 puertas del pulso (/guerra-hoy, /espia, /mundo, /nucleo) viven en
//     la página server, jamás dentro del componente client — el chrome no
//     entra en la sala (ley v190: la sala nunca se recarga).
// (3) /modo — la ficha WebPage con jsonLdSeguro (patrón v215): tipo honesto
//     — es una página de la casa, no una app suelta (vanguard2 sí llevó
//     WebApplication porque ES un universo autocontenido); name, url
//     absoluta, isPartOf VANGUARD, inLanguage es.
// (4) PRUEBAS +3 (106/106): estática — las tres salas visten por regex
//     (espia: CONECTA+noscript+ficha intacta+4 puertas; en-vivo: CONECTA
//     fuera de la sala client — la sala-en-vivo.tsx sin EnlacesNucleo;
//     modo: WebPage con jsonLdSeguro), anti-fechas en las tres; viva —
//     las tres salas 200 con su kit en el SSR (chips y href reales, ficha
//     en modo); viva las 7 puertas del kit 200 una a una. Salud v241→v242.
// QA: tsc 0 · eslint 0 · build EXIT 0 · health v242.0 db up · BD intocada
//     (1877 cables · 9 hechos, un solo escritor).
// Herencia v241.0 EL UNIVERSO ABIERTO y todo lo anterior. Guards v167 intactos.
// v243.0: LA POLÍTICA VIVA — el barrido módulo a módulo se completa: la
//     única sala del censo que ninguna ronda había expandido desde su
//     nacimiento (v206→v242, 36 rondas) viste el kit de la casa.
// (1) LA FICHA DE LA POLÍTICA (patrón v215) — JSON-LD WebPage con
//     jsonLdSeguro: la página que Google News Publisher Center exige para
//     validar la publicación merece su ficha estructurada como las demás
//     salas (name, url absoluta, isPartOf VANGUARD, inLanguage es).
// (2) CONECTA CON EL NÚCLEO (patrón v230) — 3 puertas REALES del censo
//     (/nucleo, /modo, /) con su motivo a la vista: la política no es una
//     isla, el censo que declara la frontera queda a un chip.
// (3) LA SECCIÓN 9 «LA FRONTERA TÉCNICA, A LA VISTA» — la política
//     documenta lo que el ÁRBOL DECLARA: los 4 almacenes privados de
//     fuentes.ts (fnt:cuentas, fnt:jugadores, fnt:telemetria,
//     fnt:conversacion) con sus ids reales a la vista y la regla fija
//     (jamás en búsqueda ni API pública), y la vigilancia real de la suite
//     de pruebas. SIN noscript a propósito: la página es 100%
//     server-rendered y funciona entera sin JavaScript — fingir una
//     carencia sería mentir (la honestidad como técnica).
// (4) PRUEBAS +3 (109/109): estática — la HONESTIDAD ESTRUCTURAL: los ids
//     citados por la política son EXACTAMENTE los que fuentes.ts declara
//     (ni uno inventado, ni uno real callado), ficha+puertas por regex, sin
//     noscript fingido; viva — /privacidad 200 con ficha, CONECTA, sección
//     9 y hrefs en el SSR; viva las puertas 200 una a una. Salud v242→v243.
// QA: tsc 0 · eslint 0 · build EXIT 0 · health v243.0 db up · BD intocada
//     (1877 cables · 9 hechos, un solo escritor).
// Herencia v242.0 EL KIT COMPLETO y todo lo anterior. Guards v167 intactos.
// v244.0: LA FAMILIA REUNIDA — la deuda v240 se paga: la familia three deja
//     de viajar replicada y el instrumento de la casa se corrige a sí mismo.
// (1) EL DIAGNÓSTICO HONESTO (medir, no suponer) — censo del build v243:
//     el núcleo del motor vivía en 4 chunks reales (~554 KB gzip): el del
//     globo (373 KB con globo+adornos) más copias por cada raíz de import
//     independiente (teatros, hangar, frente, motor de vanguard2) — el
//     empaquetador no los reunía. Y un hallazgo mayor: la «constante suelta
//     del motor en el chunk global» documentada por v240 era un ARTEFACTO
//     DE MEDICIÓN — el texto de la propia bitácora v240 (que describe el
//     marcador) viaja empaquetado y contaminaba el censo: con marcadores de
//     CLASE limpios (verificados ×0 en bitácora y en maplibre) el chunk
//     global NUNCA llevó código del motor. La casa corrigió su instrumento.
// (2) LA REUNIÓN (next.config.ts) — grupo de caché familiaTres: TODA la
//     familia (motor, globo, three-globe, render-objects, las 3 geometrías,
//     tween) vive en UN chunk asíncrono único; la primera sala 3D lo baja y
//     el navegador lo cachea para todas las demás; chunks:"async" lo mantiene
//     FUERA del HTML crítico de cualquier sala (ley v222) y las salas sin 3D
//     no lo bajan jamás.
// (3) EL MOTOR QUE HONRA LA LEY — el build de producción pasa a --webpack:
//     Turbopack no expone splitChunks y webpack sí; el tree-shaking de
//     webpack además poda el motor por uso real (familia medida: 554 KB en
//     4 copias → un solo chunk compartido). El dev sigue en Turbopack.
// (4) PRUEBAS +3 y curación del comentario v240: estática — la configuración
//     declara el grupo reunido con chunks async y el build declara el motor
//     que lo honra; viva — el censo del build cuenta las piezas del motor
//     con marcadores limpios y las salas /, /mundo, /zona-cero, /privacidad
//     examinan su HTML crítico chunk a chunk sin encontrar el motor (ley
//     v222 extendida a la casa entera). Salud v243→v244.
// QA: tsc 0 · eslint 0 · build EXIT 0 · health v244.0 db up · BD intocada
//     (1877 cables · 9 hechos, un solo escritor).
// Herencia v243.0 LA POLÍTICA VIVA y todo lo anterior. Guards v167 intactos.
// v245.0: LA QUINTA ESCUCHA — el radar /espia se ensancha y una mina
//     latente sale del árbol.
// (1) LA QUINTA FUENTE — el elemento más antiguo de la cola («nuevas
//     fuentes con cuota», presente desde v238) se paga: OPCW (Organización
//     para la Prohibición de las Armas Químicas, La Haya) entra en
//     ESCUCHAS_FUENTES con la regla de la casa cumplida: verificada ANTES
//     de entrar (2026-11-04: 200 con 10 items reales — títulos, enlaces y
//     pubDate que el parser lee tal cual), misma cuota de siempre (4
//     titulares por fuente) y SIN SEÑAL honesto si calla. El radar OSINT
//     de la casa escucha ahora 5 señales oficiales.
// (2) LA MINA LATENTE — al leer el módulo se caza un defecto dormido
//     desde v242: la línea de movimientos decía TAG_COLOR.tag] (clave
//     estática inexistente + un corchete suelto que tsc y SWC se tragan
//     SOLO con el texto exacto de esa plantilla — bisect documentado: con
//     texto corto tsc grita TS1005, con el texto de producción calla).
//     El compilado real (z[a.tag]||z.INFO) siempre fue el correcto — el
//     runtime sirvió colores verdaderos las tres rondas — y la fuente
//     vuelve a decir lo que el runtime lleva haciendo desde v242. La
//     tierra que podía reventar el build en cualquier edición futura
//     queda desactivada.
// (3) EL CENSO AL DÍA — fnt:escuchas y el registro del módulo espía citan
//     a la OPCW (descripción + alias de búsqueda); la metadata de la sala
//     declara las 5 señales y el header ya no mentiría con un «de 4»
//     heredado cuando la red no responde.
// QA: tsc 0 en tocados (3 avisos PREEXISTENTES de andamiaje .next/types —
//     meteo/ZONES, og/size, traductor/IDIOMAS — quedan en cola para su
//     ronda propia) · eslint 0 · build EXIT 0 · health v245.0 db up · BD
//     intocada (1877 cables · 9 hechos, un solo escritor).
// Herencia v244.0 LA FAMILIA REUNIDA y todo lo anterior. Guards v167 intactos.
// v246.0: EL ANDAMIAJE EN SILENCIO — la ronda propia que la cola pedía:
//     las rutas API solo exportan handlers y su configuración.
// (1) EL AVISO MUERE — tres rondas arrastrando el mismo parloteo de
//     andamiaje (.next/types: meteo/ZONES, og/size, traductor/IDIOMAS):
//     Next.js 16 exige que un módulo de ruta exporte SOLO handlers y
//     claves de configuración; los tres valores eran constantes internas
//     con un «export» de más (el de og, hábito de la convención
//     opengraph-image.tsx; el del traductor, un alias re-exportado del
//     catálogo de @/lib/idiomas que el cliente ya importa directo).
// (2) CERO BORRADO (ley MEGA-PROMPT) — las tres constantes siguen vivas
//     y con su uso interno intacto (meteo mapea sus 8 zonas, og viste su
//     ImageResponse 1200×630, el GET del traductor sigue sirviendo la
//     lista entera en su JSON): solo dejan de ser públicas del módulo.
// (3) EL RESULTADO MEDIDO — `npx tsc --noEmit` responde CERO LÍNEAS por
//     primera vez en rondas: el proyecto entero, andamiaje incluido,
//     calla. El aviso queda fuera de la cola para siempre.
// QA: tsc 0 TOTAL (0 líneas, primera vez en rondas) · eslint 0 (3 tocados;
//     scripts/*.mjs fuera de eslint por diseño) · build EXIT 0 · health
//     v246.0 db up · pruebas 116/116 (+2 EL ANDAMIAJE EN SILENCIO:
//     estática — las tres rutas sin export de valores, las constantes
//     presentes (cero borrado), handlers y dynamic en pie; viva —
//     /api/meteo {ok,zones[8]}, /api/og image/*, /api/traductor
//     {ok,idiomas≥8}) · BD intocada (1877 cables · 9 hechos, un solo
//     escritor).
// Herencia v245.0 LA QUINTA ESCUCHA y todo lo anterior. Guards v167 intactos.
// v247.0: LA CARGA JUSTA — el módulo /noticia paga su partida de la cola:
//     el sobre-coste de imágenes (342 KB medidos) baja a 40 KB (−88%).
// (1) LA MEDIDA QUE MANDÓ — página /noticia típica: hero JPG de 70–210 KB
//     + 5 thumbs eager = 342 KB de imágenes compitiendo con el primer
//     paint; censo de la BD: 0/1877 cables con imagen externa http — el
//     «si los orígenes externos traen miniaturas» de la cola estaba
//     resuelto por el censo: el coste era 100% de la casa.
// (2) EL HORNO — scripts/hornear-og.mjs (sharp, dependencia real de la
//     casa) hornea /assets/real/og/*.webp a 1200×630 EXACTOS (fit cover,
//     q72): el recorte que el navegador ya hacía en pantalla viaja hecho
//     en el archivo — city-1 210→40 KB (−81%), media de 24 archivos −65%.
// (3) EL HERO ES EL LCP — fetchPriority="high" + decoding="async"; las
//     5 thumbs relacionadas loading="lazy" (bajo el scroll, ocultas en
//     móvil). La metadata social sigue en JPG (crawlers, v239 intacto)
//     pero ahora declara las dimensiones REALES (DIMS_REALES, medidas con
//     sharp) — el 1200×630 inventado que ningún archivo cumplía muere;
//     URL desconocida → width/height se omiten antes que mentir.
// QA: tsc 0 TOTAL (el silencio v246 se mantiene) · eslint 0 · build
//     EXIT 0 · health v247.0 db up · pruebas 119/119 (+3 LA CARGA JUSTA:
//     estática con anclas exactas y viva — hero og/*.webp en SSR,
//     og:image:width 1600 real, 5 lazy) · BD intocada (1877 cables ·
//     9 hechos, un solo escritor).
// Herencia v246.0 EL ANDAMIAJE EN SILENCIO y todo lo anterior. Guards v167 intactos.
// v248.0 EL FOTOGRAMA LIGERO — la dieta módulo a módulo continúa: la cola de
//     v247 señalaba «/guerra-hoy y /conflicto heredan el patrón de las pieles
//     si sus JPG crudos quieren dieta propia (solo hero pendiente, MEDIR
//     ANTES)» — y la medida movió el objetivo con honestidad: esas salas ya
//     visten thumbs 480w (v238/v239), su SSR no lleva un solo JPG crudo. El
//     censo real de /assets/real/*.jpg encontró la deuda donde nadie miraba:
//     los PANELES SPA — la galería de fotogramas verificados (24 JPG reales,
//     3,69 MB en el archivo) y las 6 emisiones sembradas del feed social.
// (1) LA MEDIDA — grid de gallery-panel: p.image servía el JPG crudo lazy
//     (tanks-1 304 KB, city-1 210 KB…) en huecos aspect-square de 150-250 px
//     que object-cover recortaba en pantalla; social-data sembraba 6 thumbs
//     crudas (958 KB) que videos-panel y foryou-panel pintan en cards.
// (2) EL SEGUNDO HORNO — scripts/hornear-pieles-panel.mjs hornea
//     /assets/real/paneles/*.webp a 640×360 EXACTOS (fit cover attention,
//     q72): 24 pieles, 3,69 MB → 516 KB (−86%). Las og/ (v247) y thumbs/
//     (v238) siguen vivas para SUS consumidores.
// (3) LA PIEL Y EL NEGATIVO — pielDeFoto() en game-data.ts (fuente única del
//     mapa stem→piel; las sintéticas /assets/osint y las subidas de los
//     vecinos vuelven tal cual): la TARJETA viste la piel, el VISOR del
//     modal conserva la JPG completa detrás del click (una foto por click,
//     la pide quien la quiere). Las 6 thumbs del feed apuntan a la piel
//     explícitamente (poster de foryou incluido). La JPG original NADIE la
//     borra: visor + metadata social (v247) + horno.
// QA: tsc 0 TOTAL · eslint 0 · build EXIT 0 · health v248.0 db up ·
//     pruebas 122/122 (+3 EL FOTOGRAMA LIGERO: estática — helper y guardia,
//     tarjeta en piel, visor en negativo, 6 emisiones en piel, familia
//     ≥24 auditada piel a piel; viva — paneles/tanks-2.webp 200 image/webp
//     ligera y tanks-2.jpg sigue 200) · BD intocada (1877 cables · 9
//     hechos, un solo escritor).
// Herencia v247.0 LA CARGA JUSTA y todo lo anterior. Guards v167 intactos.
// v249.0 EL MURO DE PIEDRA — la expansión funcional que la cola pedía («siguiente
//     ronda: expansión funcional del siguiente módulo», directiva módulo a
//     módulo del dueño) llega a la emisora /audios: el muro de las voces deja
//     de vivir SOLO dentro del grabador (client-side, invisible sin JavaScript)
//     y se TALLA en el servidor. La promesa v217 «aparecerá en el muro de la
//     casa» ahora se cumple en el propio HTML.
// (1) LA BRECHA MEDIDA — el muro existía como API (GET /api/audios devuelve
//     las 30 con URLs /api/media/<id>) y como muro vivo dentro de GrabadorAudio
//     (fetch client-side), pero el SSR de /audios no llevaba NI UNA voz: bots,
//     lectores sin JavaScript y el primer paint no veían el archivo.
// (2) EL MURO EN EL SSR — la página consulta la BD real
//     (audioComandante.findMany, últimas 8 por createdAt) y sirve la sección
//     «EL MURO DE LAS VOCES»: autor · duración · fecha (Intl, cero fechas a
//     mano) y reproductor <audio controls preload="none"> NATIVO — funciona
//     sin JavaScript, no pide un byte hasta el click. Vacío honesto si nadie
//     habló («El muro está en pie y vacío…»). El muro vivo del grabador
//     (v217) queda INTACTO como espejo instantáneo.
// (3) LA VOZ ENTRA SIN RECARGAR — GrabadorAudio llama router.refresh() tras
//     el envío: la voz recién mandada entra en el muro de piedra sin recargar
//     la página; el catch de errores queda intacto.
// (4) EL NOSCRIPT GANA SU PUERTA — «Sin JavaScript la emisora no puede sonar»
//     sigue siendo verdad para el parte hablado (TTS), pero ya no para las
//     voces: el noscript señala el muro (reproductor nativo, sin JS).
// QA: tsc 0 TOTAL · eslint 0 · build EXIT 0 · health v249.0 db up ·
//     pruebas 124/124 (+2 EL MURO DE PIEDRA: estática — anclas del muro,
//     BD real, media real, preload perezoso, vacío honesto, router.refresh;
//     viva — el SSR lleva el muro y, si la BD tiene voces, la más nueva se
//     sirve audio/*; si no, el vacío honesto en pie) · BD intocada (1877
//     cables · 9 hechos, un solo escritor).
// Herencia v248.0 EL FOTOGRAMA LIGERO y todo lo anterior. Guards v167 intactos.
// ── v250.0 EL VÉRTIGO QUE RECUERDA — la expansión funcional módulo a módulo
//     llega a /vertigo (v211 EL VÉRTIGO + v231 EL LATIDO): la fórmula TikTok
//     gana sus dos señales que faltaban.
// (1) COMPARTIR — la tercera señal de la columna derecha (latido ❤️ · teatro
//     🗺️ · país 🌐 · AHORA enviar 📤): la pieza viaja con su URL real de sala
//     de lectura (/noticia/<id>) — hoja nativa Web Share API si el aparato la
//     trae, portapapeles + aviso «Copiado» si no, y última red honesta
//     (prompt de copia manual) si el aparato no deja ni lo uno ni lo otro.
//     stopPropagation: compartir jamás dispara el doble toque de la pieza.
// (2) REANUDAR — continue-watching: la marca del deslizamiento (cable ·
//     índice · instante) vive en el aparato (localStorage vg-vertigo-ultimo,
//     una escritura por cambio de pieza — no por evento de scroll) y al
//     volver el feed salta a la pieza guardada SOLO si ya viaja cargada
//     (jamás inventa un salto a piezas que no trajo), con aviso de una vez
//     arriba: «Reanudado donde lo dejaste». Todo client-side tras montaje:
//     cero mismatch de hidratación, cero recargas (ley v190).
// QA: tsc 0 TOTAL · eslint 0 · build EXIT 0 · health v250.0 db up ·
//     pruebas 126/126 (+2 EL VÉRTIGO QUE RECUERDA: estática — Web Share con
//     portapapeles y última red, la tercera señal con aria-label, la marca
//     en el aparato, el salto acotado a lo cargado, el aviso y el
//     stopPropagation; viva — el SSR sirve la señal de compartir en cada
//     pieza y las estaciones v231 siguen en pie) · BD intocada (1877
//     cables · 9 hechos, un solo escritor).
// Herencia v249.0 EL MURO DE PIEDRA y todo lo anterior. Guards v167 intactos.
// ── v251.0 EL REFUGIO CON MEMORIA — la expansión funcional módulo a módulo
//     llega a /offline (v210 EL REFUGIO): la sala de emergencia deja de ser
//     una sala sin memoria.
// (1) EL CENTINELA DEL PARTE — /guerra-hoy (la puerta más visitada) monta un
//     componente silencioso que deja en el aparato (localStorage
//     vg-ultimo-parte) la copia de las 8 piezas más nuevas con la hora del
//     guardado; no pinta nada, no pide nada, no decide nada (ley v190).
// (2) EL ÚLTIMO PARTE EN EL MURO — el refugio talla la copia: «EL ÚLTIMO
//     PARTE QUE TU APARATO VIO» — título · fuente · tiempo transcurrido,
//     hora del guardado y la confesión honesta: «es la memoria del aparato,
//     no la red: puede estar desactualizado». Vacío honesto si no hay copia.
// (3) LA DECISIÓN DE INGENIERÍA — el parte viaja en un SCRIPT INLINE del
//     propio HTML (corre durante el parseo, sin esperar a React): los chunks
//     JS de esta ruta quizá nunca se cachean (el refugio solo se sirve SIN
//     red — un chunk pedido por primera vez sin red no llega), así que el
//     script del HTML es la única memoria que funciona SIEMPRE, incluso en
//     la primera visita sin red. El worker (v210) NO se toca: su contrato
//     v125/v190 queda intacto.
// QA: tsc 0 TOTAL · eslint 0 · build EXIT 0 · health v251.0 db up ·
//     pruebas 128/128 (+2 EL REFUGIO CON MEMORIA: estática — el centinela
//     escribe con su hora, el refugio lee inline con la confesión, la
//     primera página deja la copia; viva — el script y el muro viajan en el
//     HTML del refugio y la portada sigue en pie) · BD intocada (1877
//     cables · 9 hechos, un solo escritor).
// Herencia v250.0 EL VÉRTIGO QUE RECUERDA y todo lo anterior. Guards v167 intactos.
// ── v252.0 LA SALA QUE HABLA — la expansión funcional módulo a módulo
//     llega a /noticia/[id] (la puerta de lectura, la sala por la que
//     entra el visitante de Google): la sala deja de ser muda y sin salida.
// (1) ESCUCHAR — speechSynthesis del APARATO (gratis, sin API nueva, la
//     misma boca del asistente v117): lee título + resumen con la voz en
//     español que el aparato trate; toggle honesto (▶ escuchar / ■ parar);
//     cancel() en desmontaje — la sala nunca deja una voz huérfana; sin
//     voz disponible, la sala lo DECLARA — jamás se finge. Ley v190: la
//     voz solo arranca con UN TOQUE del visitante — nada suena solo.
// (2) COMPARTIR — el patrón v250 exacto: hoja nativa Web Share →
//     portapapeles + aviso «Enlace copiado» → última red honesta (prompt);
//     el enlace es SIEMPRE el canónico /noticia/<id> que Google anuncia.
// QA: tsc 0 TOTAL · eslint 0 · build EXIT 0 · health v252.0 db up ·
//     pruebas 130/130 (+2 LA SALA QUE HABLA: estática — la isla con su
//     voz cancelada en desmontaje, su es-ES, sus tres peldaños de
//     compartir y sus aria-labels; la sala monta con titulo/resumen/url;
//     viva — el SSR de un cable real sirve los dos botones y las pieles
//     v247 siguen en pie) · BD intocada (1877 cables · 9 hechos, un solo
//     escritor).
// Herencia v251.0 EL REFUGIO CON MEMORIA y todo lo anterior. Guards v167 intactos.
// v253.0 LA FORMA DE LA SEMANA — la expansión funcional módulo a módulo
//         vuelve al radar (/espia): el índice de tensión daba el NÚMERO
//         pero no su FORMA — el agente sabía cuánto sube un teatro sin
//         ver cómo llegó hasta ahí.
// (1) LA FORMA — formaDeLaSemana() en el módulo espía: 7 barras REALES
//     por teatro, cada una = un cubo RODANTE de 24 h (la más nueva es
//     «hoy», la misma ventana que mide el índice — coherencia, no otro
//     criterio); UNA sola consulta a la BD (7 días de cables etiquetados
//     con conflictTag), cubos en memoria; si la BD no trae cables, las
//     barras son honestamente bajas — jamás se dibuja una.
// (2) EL PULSO DEL PLANETA — tira de 4 números del instante, TODOS
//     derivados de las medidas ya calculadas (tensión + forma): cables
//     escuchados hoy · teatros encendidos/total · el teatro más caliente
//     con sus cables · la semana completa. Sin tensión que medir, la
//     tira ni se pinta (vacío honesto). Cero consultas extra.
// (3) EL SEXTA ESCUCHA HONESTA — la cola pedía «nuevas fuentes si otra
//     verifica 200»: 18+ candidatas oficiales medidas una a una esta
//     ronda (IAEA, ICRC, UNHCR, OSCE, EEAS, IOM, WFP, FAO, Europarl,
//     Interpol, OCHA, CTBTO, IMF, World Bank, gov.uk, prensa ONU es,
//     Consilium, State Dept) — todas 403/404/407 o HTML sin feed desde
//     este cuartel. La regla de la casa (v245) es inviolable: nada entra
//     sin verificar 200 con items reales — el radar se queda en 5
//     señales y lo DECLARA; la sexta esperará su verificación.
// QA: tsc 0 TOTAL · eslint 0 · build EXIT 0 · health v253.0 db up ·
//     pruebas 132/132 (+2 LA FORMA DE LA SEMANA: estática — la función
//     con su cubo rodante y su semana de 168 h, la tira del pulso
//     derivada sin consultas extra, el aria-hidden de la forma; viva —
//     el SSR del radar sirve EL PULSO DEL PLANETA y las barras con su
//     «cada barra = un día de 24 h», las 5 escuchas y el noscript
//     siguen en pie) · BD intocada (1877 cables · 9 hechos, un solo
//     escritor).
// Herencia v252.0 LA SALA QUE HABLA y todo lo anterior. Guards v167 intactos.
// v254.0 EL LATIDO QUE RESPETA — la expansión funcional módulo a módulo
//         llega a la sala en vivo (/en-vivo, v213+v242): el latido sondeaba
//         cada 30 s y los cables entraban solos — pero el timeline se
//         MOVÍA bajo el visitante que estaba leyendo lejos de la cabeza,
//         y nadie podía congelar el pulso con su mano.
// (1) LA PAUSA DEL LATIDO — botón honesto junto al reloj: «PAUSAR EL
//     LATIDO ❚❚» / «REANUDAR EL LATIDO ▸» con aria-pressed; en pausa el
//     sondeo duerme y reintenta en 5 s (la MISMA cadena retoma el pulso
//     al reanudar — cero cadenas dobles, cero timers huérfanos); la sala
//     dice la verdad mientras tanto: «latido en pausa · última señal
//     hace Ns». El latido lee el REF, jamás la cáscara vieja del closure.
// (2) LA PILA DE LOS QUE LLEGARON MIENTRAS LEÍAS — si los nuevos llegan
//     con el visitante lejos de la cabeza (scrollY > 480), la sala los
//     CUENTA y ofrece la subida con UN toque: «▲ N cables nuevos mientras
//     leías — subir» (fixed abajo, aria-live, salto suave, la cuenta se
//     limpia al volver cerca de la cabeza). Nada se navega solo (ley
//     v190); en el SSR la pila no existe (cero mismatch de hidratación).
// QA: tsc 0 TOTAL · eslint 0 · build EXIT 0 · health v254.0 db up ·
//     pruebas 134/134 (+2 EL LATIDO QUE RESPETA: estática — el ref de la
//     pausa leído por el latido, los dos estados del botón, el guardián
//     de posición 480, la pila con su salto suave y su limpieza; viva —
//     el SSR sirve PAUSAR EL LATIDO y NO sirve la pila, las anclas
//     EL PULSO/CONECTA/sondeado en pie) · BD intocada (1877 cables ·
//     9 hechos, un solo escritor).
// Herencia v253.0 LA FORMA DE LA SEMANA y todo lo anterior. Guards v167 intactos.
// v255.0 TU MISIÓN — la expansión funcional módulo a módulo llega al
//         módulo más antiguo sin tocar: /mision (MISIÓN 100, del v37) —
//         la misión medía el esfuerzo de TODA la casa (contador global
//         /api/visits) pero el propio comandante nunca vio EL SUYO.
// (1) LA BARRA PERSONAL — «N / 100 enlaces tuyos» junto a las barras
//     globales: derivada 100% del aparato (readUsed, localStorage del
//     arsenal ya copiado) — cero servidores, cero invención; con su
//     role=progressbar + aria-label y su meta cumplida celebrada
//     (TU MISIÓN CUMPLIDA). Si aún no repartes nada, lo dice sin pena:
//     «Aún no repartes ninguno — el arsenal de abajo espera su primer
//     golpe». Cero mismatch: el SSR nace con el aparato vacío y la
//     primera pintura client también (setUsed diferido, ya v42).
// (2) LAS PLATAFORMAS CUBIERTAS — cuántas de las 10 plataformas tocó el
//     comandante, derivadas del PREFIJO del código (VGD-XXXnn →
//     c.slice(4,7) contra PLATFORMS): nunca un número inventado.
// (3) EL SIGUIENTE ENLACE SUGERIDO — el mando deriva el primer enlace
//     sin usar del arsenal («el mando sugiere el siguiente: VGD-XXX
//     (plataforma)») — el visitante nunca se queda sin el próximo golpe.
// QA: tsc 0 TOTAL · eslint 0 · build EXIT 0 · health v255.0 db up ·
//     pruebas 136/136 (+2 TU MISIÓN: estática — la meta personal, la
//     barra derivada del aparato, el prefijo de plataforma, el siguiente
//     enlace derivado, el vacío honesto y la meta celebrada; viva — el
//     SSR de /mision sirve la barra personal con su vacío honesto y las
//     anclas Misión 100/contador global/código de guerra en pie) ·
//     BD intocada (1877 cables · 9 hechos, un solo escritor).
// Herencia v254.0 EL LATIDO QUE RESPETA y todo lo anterior. Guards v167 intactos.
// v256.0 LA ÚLTIMA SEÑAL — la expansión funcional módulo a módulo llega al
//         espejo: /zona-cero (v230 EL ESPEJO) decía CUÁNTO hay en cada
//         teatro real (conteo acumulado de cables) pero jamás CUÁNDO sonó
//         la última vez — un teatro con 900 cables cuyo último cable tiene
//         tres semanas se veía igual de encendido que uno con cables de hoy.
// (1) LA MISMA QUERY, DOS MEDIDAS — la groupBy del espejo también trae
//     `_max: { publishedAt: true }`: conteo + última señal en UNA consulta
//     (cero roundtrips extra). Sin BD la página vive igual: sin chips, sin
//     fingir edades (ley de la casa).
// (2) LA EDAD EN CADA TARJETA — «● última señal hace N h / hace N días»,
//     derivada al vuelo de los milisegundos reales (force-dynamic: cada
//     visita recalcula); amber si la señal tiene menos de 48 h, zinc si
//     no; title con la hora exacta formateada por Intl (patrón refugio
//     v251) — cero fechas escritas a mano, la guardia v234 sigue pasando.
//     Teatro sin cables: la línea ni se pinta (vacío honesto).
// (3) LA SEÑAL MÁS FRESCA DEL ARCHIVO — sobre el total del espejo: «la
//     señal más fresca del archivo: [teatro] — última señal hace X»,
//     derivada de las mediciones ya hechas (cero consultas extra).
// QA: tsc 0 TOTAL · eslint 0 · build EXIT 0 · health v256.0 db up ·
//     pruebas 138/138 (+2 LA ÚLTIMA SEÑAL: estática — el max en la misma
//     query, la edad derivada de milisegundos, la señal más fresca y las
//     guardias de fechas; viva — el SSR del espejo sirve «última señal
//     hace» y la señal más fresca con las anclas v230 en pie) ·
//     BD intocada (1877 cables · 9 hechos, un solo escritor).
// Herencia v255.0 TU MISIÓN y todo lo anterior. Guards v167 intactos.
// v257.0 LA EDAD DEL FRENTE — la expansión funcional módulo a módulo llega
//         al puente: /ver-guerra (v229 EL PUENTE) decía CUÁNTO hay en cada
//         frente documentado (conteo acumulado de cables) pero jamás CUÁNDO
//         sonó la última vez — la misma brecha que la ronda anterior midió
//         en el espejo, con la misma cura: el visitante lee la MISMA
//         gramática «● última señal hace N» en las dos salas de guerra.
// (1) LA MISMA QUERY, DOS MEDIDAS — la groupBy del puente también trae
//     `_max: { publishedAt: true }`: conteo + última señal en UNA consulta
//     (cero roundtrips extra). Sin BD la página vive igual: sin chips, sin
//     fingir edades (ley de la casa).
// (2) LA EDAD EN CADA FICHA — «● última señal hace N h / hace N días»,
//     derivada al vuelo de los milisegundos reales (force-dynamic); amber
//     si < 48 h, zinc si no; title con la hora exacta formateada por Intl
//     (patrón refugio v251 / espejo v256) — cero fechas a mano, la guardia
//     v234 sigue pasando. Frente sin señal: la línea ni se pinta.
// (3) LA SEÑAL MÁS FRESCA DE LOS FRENTES DOCUMENTADOS — sobre el grid:
//     «la señal más fresca de los frentes documentados: [frente] — última
//     señal hace X», con el nombre humano derivado del mapeo
//     FRENTE_A_TEATRO → FRENTES (nunca a mano) y cero consultas extra.
// QA: tsc 0 TOTAL · eslint 0 · build EXIT 0 · health v257.0 db up ·
//     pruebas 140/140 (+2 LA EDAD DEL FRENTE: estática — el max en la
//     misma query, la edad derivada de milisegundos, la señal más fresca
//     con nombre derivado y las guardias de fechas; viva — el SSR del
//     puente sirve «última señal hace» con las anclas v229 en pie) ·
//     BD intocada (1877 cables · 9 hechos, un solo escritor).
// Herencia v256.0 LA ÚLTIMA SEÑAL y todo lo anterior. Guards v167 intactos.
// v258.0 EL VÉRTIGO QUE HABLA — la expansión funcional módulo a módulo
//         llega al feed: /vertigo (v211 + v231 + v250) — la fórmula TikTok
//         de la casa — tenía corazón, teatro, país, compartir y reanudar,
//         pero era el único módulo vivo MUDO: la sala de lectura habla
//         desde v252 y el feed más vivo de la casa no decía palabra.
// (1) LA CUARTA SEÑAL — botón 🔊/🔇 en la columna del feed con
//     aria-label que alterna («Escuchar este cable» / «Parar la voz de
//     este cable») y etiqueta Oír/Parar: la MISMA boca v252
//     (speechSynthesis del aparato, gratis, sin API nueva) lee
//     título + resumen con la voz española que el aparato trate.
// (2) LA VOZ PERTENECE A LA PIEZA — una sola voz a la vez (estado vozId);
//     al deslizar a otra pieza la voz se queda atrás y CALLA (como el
//     video de TikTok); toggle honesto: el mismo toque que enciende,
//     apaga; cancel() al desmontar — el feed jamás deja una voz huérfana.
//     Ley v190: nada suena sin UN TOQUE del visitante.
// (3) LA DECLARACIÓN HONESTA — aparato sin voz: el feed lo DECLARA una
//     vez, arriba, sin ruido («Tu aparato no tiene voz para leer — la
//     casa no finge»), con su timer limpiado al desmontar.
// QA: tsc 0 TOTAL · eslint 0 · build EXIT 0 · health v258.0 db up ·
//     pruebas 142/142 (+2 EL VÉRTIGO QUE HABLA: estática — la cuarta
//     señal con su toggle y sus dos aria-labels, la voz que calla al
//     deslizar, el cancel en desmontaje y la declaración del aparato
//     mudo; viva — el SSR del feed sirve la cuarta señal con las anclas
//     v211/v231/v250 en pie) · BD intocada (1877 cables · 9 hechos, un
//     solo escritor).
// Herencia v257.0 LA EDAD DEL FRENTE y todo lo anterior. Guards v167 intactos.
// v259.0 EL TEATRO CON NOMBRE — la expansión funcional módulo a módulo llega
//         a la tercera sala de guerra: /en-vivo (v213 EL PULSO + v254 EL
//         LATIDO QUE RESPETA) medía el planeta en cinco cifras y filtraba
//         por tags crudos («gaza · 18»), y su propio stat frescoMin viajaba
//         en el payload sin ser leído NINGUNA vez — la sala no decía ni el
//         nombre de sus teatros ni cuán fresca era su señal más nueva.
// (1) LA SEÑAL MÁS FRESCA DE LA SALA — derivada del cable [0] de la
//     muestra (los más nuevos primero, pulso v213): «la señal más fresca
//     de la sala: [fuente] — última señal hace X», la MISMA gramática que
//     el espejo (v256) y el puente (v257) enseñaron, ahora viva en la
//     sala que nunca se recarga (el reloj de 1 s la mantiene al día).
//     Amber con la MISMA regla del rompiendo (≤ 15 min), zinc si no —
//     cero reglas nuevas; title con la hora exacta por Intl (patrón
//     refugio v251 / espejo v256 / puente v257); sin cables la línea ni
//     se pinta (vacío honesto). Cero consultas: viaja en la instantánea.
// (2) LOS TEATROS CON NOMBRE — los chips de filtro y los de la línea del
//     tiempo leen el catálogo canónico de la casa (src/lib/teatros.ts, la
//     misma fuente única que viste /conflicto/[tag] y el sitemap): «GAZA
//     E ISRAEL · 18» en vez de «gaza · 18». Fallback honesto: un tag
//     desconocido viaja tal cual — nunca se inventa un nombre.
// QA: tsc 0 TOTAL · eslint 0 · build EXIT 0 · health v259.0 db up ·
//     pruebas 144/144 (+2 EL TEATRO CON NOMBRE: estática — el catálogo
//     con su fallback, la línea compuesta COMPLETA en JS antes del JSX
//     (lección v256), el umbral 15 min y el vacío honesto; viva — el SSR
//     de la sala sirve la declaración y el nombre humano con las anclas
//     v213/v254 en pie) · BD intocada (1877 cables · 9 hechos, un solo
//     escritor).
// Herencia v258.0 EL VÉRTIGO QUE HABLA y todo lo anterior. Guards v167 intactos.
// v260.0 LA SALA DEL TEATRO — la expansión funcional módulo a módulo llega
//         a la puerta de lectura: /noticia/[id] (v202 + v208 + v211 + v252)
//         era la página más vestida de la casa, pero el visitante que
//         llegaba de Google no sabía CUÁNTO pesaba el teatro del cable ni
//         a qué sala pertenecían las relacionadas — la segunda capa que la
//         cola v259 dejó anotada.
// (1) EL CONTEO DEL TEATRO — UNA count con índice (v209) en Promise.all con
//     las relacionadas (cero roundtrips de más): «N cables en este teatro —
//     entrar a la sala →» bajo el resumen, la puerta /conflicto/[tag] con
//     el número real. Sin tag o sin BD la línea ni se pinta (vacío honesto).
// (2) LAS RELACIONADAS HABLAN HUMANO — cada card declara SU teatro con el
//     nombre del catálogo canónico (src/lib/teatros.ts, gramática v259) y
//     abre su puerta: fallback honesto, tag desconocido viaja tal cual.
// (3) LA HORA EXACTA EN LA FIRMA — el patrón Intl de la casa (refugio v251
//     / espejo v256 / puente v257 / sala v259): la firma lleva hora:minuto
//     junto a la fecha — cero fechas escritas a mano, guardia v234 en pie.
// QA: tsc 0 TOTAL · eslint 0 · build EXIT 0 · health v260.0 db up ·
//     pruebas 146/146 (+2 LA SALA DEL TEATRO: estática — la count con su
//     try/catch, la línea con su vacío honesto, el catálogo con su fallback
//     y la hora Intl; viva — el SSR de un cable real de /conflicto/ukraine
//     sirve el conteo y el nombre humano con las anclas v202/v208/v211/v252
//     en pie) · BD intocada (1877 cables · 9 hechos, un solo escritor).
// v261.0 LA SALA COMPLETA — la expansión funcional módulo a módulo llega a
//         la sala del teatro: /conflicto/[tag] (v206 + v215 + v218 + v222 +
//         v227 + v238) medía su archivo en la cabecera («N cables en la
//         agencia») pero solo encendía los primeros 40 — la sala de ucrania
//         guardaba 173 cables y 133 no tenían puerta: existían en la BD y
//         nadie podía llegar a ellos. La brecha que la cola v260 dejó
//         anotada al cerrar el círculo v259→v260 (el conteo ya viaja, el
//         resto del archivo no).
// (1) LA PAGINACIÓN DEL ARCHIVO — EN EL SERVIDOR, CERO JS: la count real
//     (v209) manda el número de páginas (Math.ceil sobre PAGE_SIZE 40),
//     findMany salta con skip y cada página es una URL limpia
//     (/conflicto/[tag]?page=N): Links de servidor con aria-current, «◀
//     anterior» y «siguiente ▶»; una sola sala (paginas ≤ 1) ni pinta el
//     nav — cero ruido. El nav declara su lugar: «página P de M — N cables
//     en el archivo del teatro».
// (2) FUERA DE RANGO ES CORTINA SIN SALA — página no entera, menor que 1 o
//     mayor que el archivo real: la cortina de la casa, jamás una sala
//     vacía indexable. (Medido en esta ronda: Next 16 sirve el notFound en
//     streaming con 200 en TODA la casa — un tag desconocido de v206 y una
//     /noticia inexistente se comportan igual; lo que la ley v206 protege
//     es que el vacío no viaja.)
// (3) LA ÚLTIMA SEÑAL DEL ARCHIVO — la cabecera medía items[0] de la
//     página; desde v261 mide findFirst sobre TODO el teatro (una fila con
//     índice, en el mismo Promise.all — cero roundtrips de más): la misma
//     verdad en la página 1 y en la 5.
// (4) CANONICAL POR PÁGINA — cada página del archivo se canónica a sí
//     misma (la 1, al limpio) y el title lleva « — página N»: Google puede
//     indexar el archivo entero, no solo la cabeza.
// QA: tsc 0 TOTAL · eslint 0 · build EXIT 0 · health v261.0 db up ·
//     pruebas 148/148 (+2 LA SALA COMPLETA: estática — el skip, la count
//     que manda las páginas, el 404 fuera de rango, la última señal del
//     archivo con findFirst y la canonical por página; viva — ukraine
//     declara «página 1 de 5» con su puerta a la 2, la 2 sirve cables
//     distintos con su anterior, la 99 es 404 limpio y las anclas v227/
//     v238/v218 en pie) · BD intocada (1877 cables · 9 hechos, un solo
//     escritor).
// v262.0 EL CANAL QUE PESA — la expansión funcional módulo a módulo llega a
//         la Primera página: /guerra-hoy (v35 + v42 + v44 + v52 + v63 +
//         v202 + v206 + v208 + v213 + v239 + v251) es la puerta de Google
//         para «guerra hoy», y sus chips de teatro eran los más pobres de
//         la casa: solo decían el nombre — un teatro con 173 cables y
//         señal de hoy se veía IGUAL que uno muerto desde hace semanas.
//         El espejo (v256), el puente (v257) y la sala completa (v261) ya
//         hablaban; el canal guardaba silencio.
// (1) LA MISMA GROUPBY, DOS MEDIDAS — el patrón v256/v257 en la Primera
//     página: `_count` + `_max.publishedAt` en la consulta que YA existía
//     (cero roundtrips de más); sin BD, la página vive igual: sin chips,
//     sin fingir edades (ley de la casa).
// (2) LOS CHIPS HABLAN — cada chip declara SU peso («Ucrania · 173») y SU
//     edad («● última señal hace N»), compuestos COMPLETOS en JS (lección
//     v256); amber < 48 h, zinc si no — la MISMA regla de frescura del
//     espejo y el puente, cero reglas nuevas; title con la hora exacta
//     por Intl (patrón refugio v251 / espejo v256 / puente v257 / sala
//     v259) — cero fechas escritas a mano, guardia v234 en pie.
// (3) LA SEÑAL MÁS FRESCA DEL CANAL — derivada de la cabeza de la muestra
//     (items[0], los 24 más nuevos primero): «la señal más fresca del
//     canal: [fuente] — última señal hace N», la gramática que la casa
//     empezó en el espejo y siguió por puente, sala y puerta — cero
//     consultas extra; sin cables la línea ni se pinta (vacío honesto).
// QA: tsc 0 TOTAL · eslint 0 · build EXIT 0 · health v262.0 db up ·
//     pruebas 150/150 (+2 EL CANAL QUE PESA: estática — el _max en la
//     misma groupBy, el chip con peso y edad compuestos en JS, el umbral
//     48 h heredado, la hora Intl y la guardia v234; viva — el SSR de la
//     Primera página sirve «Ucrania · 173», «● última señal hace» y «la
//     señal más fresca del canal» con las anclas v206 (Teatros en vivo,
//     /conflicto/ukraine) y la cabeza GUERRA HOY en pie) · BD intocada
//     (1877 cables · 9 hechos, un solo escritor).
// Herencia v261.0 LA SALA COMPLETA y todo lo anterior. Guards v167 intactos.
// v263.0 EL ARCHIVO QUE CRECE — la expansión funcional módulo a módulo
//         vuelve a la sala del teatro y abre el archivo que nadie veía:
//         1396 cables SIN etiqueta (74 % del archivo) no tenían puerta a
//         ninguna sala, aunque sus propias palabras citaran el teatro
//         (censados en esta ronda: 214 citan claves reales de los 9).
// (1) EL CATÁLOGO LLEVA SUS CLAVES — TEATROS gana `claves` por teatro
//     (lugares y actores en español, la lengua del archivo): la misma
//     fuente única de /conflicto, el sitemap y los nombres humanos de
//     v259/v260 ahora también sabe reconocer lo suyo.
// (2) EL HALLAZGO ES EN LECTURA — la casa no clasifica a mano (un solo
//     escritor): pool acotado de los 1000 sin etiqueta más recientes (UNA
//     consulta, campos mínimos) y cruce con las claves en JS — acentos y
//     mayúsculas con toLowerCase, cero trucos SQL. Hasta 6 candidatos por
//     sala; cada uno declara QUÉ palabras abrieron su puerta («citan:
//     kiev · zelenski») — derivación transparente, cero invención.
// (3) SOLO LA CABEZA PAGA — los candidatos viajan únicamente en la página
//     1 (page === 1): las páginas hondas del archivo (v261) no pagan la
//     consulta. Vacío honesto: sala sin candidatos (pool sin match) ni
//     pinta la sección.
// QA: tsc 0 TOTAL · eslint 0 · build EXIT 0 · health v263.0 db up ·
//     pruebas 152/152 (+2 EL ARCHIVO QUE CRECE: estática — las 9 claves
//     canónicas, el pool acotado, el cruce toLowerCase, la página 1
//     exclusiva, la línea compuesta en JS y la guardia v234; viva —
//     ukraine sirve la sección con «SIN ETIQUETA» y «citan:», la página 2
//     no la repite y las anclas v261 (página 1 de 5, Los frentes) en pie) ·
//     BD intocada (1877 cables · 9 hechos, un solo escritor).
// Herencia v262.0 EL CANAL QUE PESA y todo lo anterior. Guards v167 intactos.
// v264.0 EL ÍNDICE DEL PLANETA — la expansión funcional módulo a módulo
//         llega al mapa: /mundo (v215, el globo 3D) sostenía la
//         instantánea viva (peso de 24 h, último titular y fuente por
//         teatro) pero su capa server nunca sirvió las puertas — sin
//         JavaScript el planeta era un hueco y para Google los teatros
//         eran un párrafo sin enlaces.
// (1) EL ÍNDICE DERIVA DE LA INSTANTÁNEA — los 9 teatros con su peso real
//     de 24 h, su último titular como puerta a /noticia y su sala
//     /conflicto a un toque, TODO de la instantánea que la página ya
//     sostenía (cero consultas de más; sin BD la sección ni se pinta).
// (2) EL SILENCIO SE DECLARA — teatro sin señal en 24 h dice «sin señal
//     en 24 h — la sala queda abierta»: la puerta no se apaga porque la
//     señal pause (medido en esta ronda: la BD lleva 96 h sin cable
//     nuevo — las 9 salas declaran su silencio y quedan abiertas).
// (3) LA GRAMÁTICA DE LA CASA — peso y edad compuestos COMPLETOS en JS
//     (lección v256), edad con hace() local, cero fechas escritas a mano
//     (guardia v234).
// QA: tsc 0 TOTAL · eslint 0 · build EXIT 0 · health v264.0 db up ·
//     pruebas 154/154 (+2 EL ÍNDICE DEL PLANETA: estática — derivado de
//     la instantánea sin db.newsItem, las dos puertas, la línea compuesta
//     en JS, el vacío honesto y la guardia v234; viva — el índice viaja en
//     el SSR con las puertas /conflicto/ukraine y /conflicto/gaza, el
//     silencio de 24 h declarado y las anclas v215 en pie) · BD intocada
//     (1877 cables · 9 hechos, un solo escritor).
// Herencia v263.0 EL ARCHIVO QUE CRECE y todo lo anterior. Guards v167 intactos.
// v265.0 EL PÓRTICO DE LAS SALAS — la expansión funcional módulo a módulo
//         llega a la puerta que las salas nunca tuvieron: desde v206 cada
//         teatro vive en /conflicto/[tag], pero la RAÍZ /conflicto era un
//         404 — las 9 salas solo se alcanzaban por puertas laterales
//         (chips de la Primera página, cards del mural FRENTE TOTAL,
//         «Otros teatros» al pie de cada sala, sitemap).
// (1) LA PUERTA SE SIRVE EN SERVER — nuevo src/app/conflicto/page.tsx:
//     las cards salen del catálogo canónico (TEATROS — la misma fuente
//     única de las salas, el sitemap y los nombres humanos) y el peso se
//     mide con UNA groupBy (_count + _max.publishedAt, el patrón del
//     puente v257 y del mapa v262): el censo, no las filas. Sin BD el
//     pórtico sigue en pie: cards con nombre, resumen y palabras; sin
//     líneas de peso (vacío honesto).
// (2) EL PESO SE DECLARA — cada sala compone su línea COMPLETA en JS
//     (lección v256): «N cables en el archivo · última señal hace X»; el
//     pórtico entero suma sus conteos («El pórtico de las salas — 9
//     salas, 481 cables con puerta»); la señal más fresca se deriva de
//     las mediciones ya hechas (cero consultas extra). Cero números
//     escritos a mano, guardia v234 en pie.
// (3) LA PUERTA SE ANUNCIA — el sitemap gana /conflicto (la raíz ya no
//     es 404 para Google), JSON-LD CollectionPage + ItemList de las 9
//     salas y dos puertas por card: la sala y el planeta 3D
//     (/mundo?teatro=). Las claves de v263 viajan: el pórtico declara
//     «sus palabras:» de cada sala.
// QA: tsc 0 TOTAL · eslint 0 · build EXIT 0 · health v265.0 db up ·
//     pruebas 156/156 (+2 EL PÓRTICO DE LAS SALAS: estática — el
//     catálogo canónico, la groupBy única con dos medidas, las líneas
//     compuestas en JS, el vacío honesto, el sitemap y la guardia v234;
//     viva — la raíz /conflicto 200 con las 9 puertas, peso real,
//     «sus palabras:» y la señal fresca de Gaza) · BD intocada (1877
//     cables · 9 hechos, un solo escritor).
// Herencia v264.0 EL ÍNDICE DEL PLANETA y todo lo anterior. Guards v167 intactos.
// v266.0 EL TELETIPO DE LA CASA — la expansión funcional módulo a módulo
//         vuelve al mural FRENTE TOTAL (/ver-guerra, v53+v229+v257): su
//         teletipo (GDELT/Google Noticias vía /api/geo-tablero) vive en el
//         navegador (frente-total-sim, fetch client-side) — sin JavaScript
//         no viaja despacho alguno, mientras la casa tiene SU propia
//         agencia con 481 cables etiquetados de los 5 frentes documentados.
// (1) EL CABLE DE LA CASA VIAJA EN SSR — despachosDeLaCasa(): los 8 cables
//     más frescos de los frentes documentados (where conflictTag in
//     Object.values(FRENTE_A_TEATRO), orderBy publishedAt desc, take 8,
//     campos mínimos) sirven en una sección server-rendered — sin JS se
//     lee, con JS el mural sigue mandando el espectáculo.
// (2) LA GRAMÁTICA DE LA CASA — cada despacho declara su frente (chip con
//     el nombre humano del mapeo v229), su fuente y su edad (textoEdad, la
//     misma que el puente v257); title con la hora exacta por Intl; la
//     línea de la sección compuesta COMPLETA en JS (lección v256): «el
//     cable de la casa — N despachos reales de los frentes documentados».
//     Cero fechas a mano, guardia v234 en pie.
// (3) LA HONESTIDAD CRECE — sin BD la sección ni se pinta (vacío honesto);
//     la FAQ de la página pasa de «Tres cosas son 100% reales» a «Cuatro»
//     (sumando el cable de la agencia — la declaración crece, no se
//     recorta); las anclas v229 (chips, no inventa puertas) y v257 (edad
//     del frente) intactas.
// QA: tsc 0 TOTAL · eslint 0 · build EXIT 0 · health v266.0 db up ·
//     pruebas 158/158 (+2 EL TELETIPO DE LA CASA: estática — el archivo
//     acotado a los frentes documentados y frescos primero, el vacío
//     honesto, la línea compuesta en JS, las puertas /noticia, el chip del
//     frente y la guardia v234; viva — el SSR sirve «EL TELETIPO DE LA
//     AGENCIA» con despachos reales y las anclas v229/v257 en pie) · BD
//     intocada (1877 cables · 9 hechos, un solo escritor).
// Herencia v265.0 EL PÓRTICO DE LAS SALAS y todo lo anterior. Guards v167 intactos.
// v267.0 EL CABLEADO DEL APARATO — la expansión funcional módulo a módulo
//         vuelve a la vitrina (/objetivos, v216+v235): desde v235 dice
//         «los 100 se cazan aquí» pero nunca declaró QUÉ alimenta cada
//         bloque — el mapa bloque→señal vivía escondido dentro de las
//         funciones check/progress del catálogo (100 logros, 9 bloques).
// (1) LA FUENTE MANDA — el mapa se declara EN LA FUENTE, nunca inventado
//     en la página (directiva v266): CABLEADO_BLOQUES en game-data.ts —
//     9 bloques, 37 parejas bloque→señal, 35 señales distintas del
//     AchievementState, todas extraídas del catálogo real con cruce
//     bidireccional verificado (0 parejas sin evidencia, 0 campos
//     usados-no-declarados).
// (2) LA VITRINA LO SIRVE — sección EL CABLEADO DEL APARATO entre el
//     mapa de caza y los bloques: cada bloque declara «se alimenta de:»
//     con los contadores reales del aparato (nivel, racha, informes
//     leídos, cámaras operando…); la línea de la sección compuesta
//     COMPLETA en JS (lección v256): «El cableado del aparato — 35
//     señales del estado alimentan los 9 bloques de la vitrina»,
//     derivada con Set/flatMap del propio mapa — si la fuente cambia,
//     la línea cambia sola. Cero fechas a mano, guardia v234 en pie.
// (3) LA TRANSPARENCIA ES LA LEY — la vitrina no inventa el mapa: lo
//     sirve y explica dónde vive («El mapa vive en la fuente
//     (game-data.ts), no en esta vitrina»); la suite lo custodia: por
//     cada pareja declarada debe existir un logro real con esa category
//     que lea ese s.<campo>.
// QA: tsc 0 TOTAL · eslint 0 · build EXIT 0 · health v267.0 db up ·
//     pruebas 160/160 (+2 EL CABLEADO DEL APARATO: estática — la fuente
//     declara el mapa, el cruce bloque→señal contra el catálogo real,
//     las líneas compuestas en JS, la guardia v234; viva — el SSR sirve
//     «EL CABLEADO DEL APARATO» con «se alimenta de:» y las anclas
//     v235 en pie) · BD intocada (1877 cables · 9 hechos, un solo
//     escritor).
// Herencia v266.0 EL TELETIPO DE LA CASA y todo lo anterior. Guards v167 intactos.
// v268.0 EL RITMO DE LA CASA — la expansión funcional módulo a módulo
//         completa la trilogía de la vitrina (/objetivos: v235 el botín,
//         v267 el cableado, v268 el ritmo): la casa tiene 19 misiones
//         vivas (MISSION_TEMPLATES — 9 diarias, 5 semanales, 2 especiales
//         y 3 capítulos de campaña) que solo vivían en el panel
//         client-side del aparato; la vitrina pública jamás las sirvió.
// (1) LA JORNADA SE SIRVE EN SERVER — sección entre el cableado y los
//     bloques: censo por ritmo (DAILY/WEEKLY/SPECIAL/STORY) y botín por
//     ritmo derivados de la fuente con filter/reduce — cero cifras
//     escritas a mano (la prueba estática lo vigila, herencia v235).
// (2) LOS CAPÍTULOS ABREN SUS SALAS — los 3 capítulos de campaña
//     (STORY_KIEV→ukraine, STORY_GAZA→gaza, STORY_SUDAN→sudan) llevan
//     puertas reales a /conflicto/[tag] con el conflictTag ya declarado
//     en la fuente — la campaña conecta la vitrina con el archivo;
//     capítulo sin conflictTag no pinta puerta (vacío honesto).
// (3) LA GRAMÁTICA DE LA CASA — la línea de la sección compuesta
//     COMPLETA en JS (lección v256): «La jornada de la casa — 19
//     misiones vivas: 9 cada día, 5 cada semana, 2 especiales y 3
//     capítulos de campaña»; cada celda de botín compuesta en JS con la
//     cifra es-ES de la casa. Cero fechas a mano, guardia v234 en pie.
// QA: tsc 0 TOTAL · eslint 0 · build EXIT 0 · health v268.0 db up ·
//     pruebas 162/162 (+2 EL RITMO DE LA CASA: estática — la fuente
//     MISSION_TEMPLATES intacta, el censo y el botín derivados, las
//     puertas reales de los capítulos, el vacío honesto y la guardia
//     v234; viva — el SSR sirve «LA JORNADA» con «19 misiones vivas»,
//     el botín del ritmo derivado, las 3 salas de campaña y las anclas
//     v235/v267 en pie) · BD intocada (1877 cables · 9 hechos, un solo
//     escritor).
// Herencia v267.0 EL CABLEADO DEL APARATO y todo lo anterior. Guards v167 intactos.
// ── v269.0 EL MAPA DEL ARCHIVO (turno 475802, AGENT 1) ──────────────────
// El mapa que Google rastrea servía solo la cabeza del archivo: la cota de
// v207 (500 puertas /noticia) se quedó corta ante el archivo medido (1877
// cables — 1377 puertas indexables quedaban FUERA del sitemap), y las
// páginas profundas del archivo que la sala v261 hizo canónicas
// (/conflicto/[tag]?page=N) no viajaban al mapa. La casa no se deja
// indexar a medias.
// (1) EL ARCHIVO ENTERO EN EL MAPA: PUERTAS_NOTICIA = 2000 (la cota se
//     declara, no se adivina; Google acepta 50.000 URLs por sitemap — el
//     archivo cabe de sobra y crece tranquilo). Si la BD falla, las
//     puertas estáticas quedan intactas (ley de la casa, herencia v207).
// (2) LAS PÁGINAS PROFUNDAS VIAJAN: la misma groupBy gana
//     _max.publishedAt (patrón v256/v262 — cero consultas de más) y cada
//     teatro vivo deriva sus páginas con Math.ceil(count / PAGE_SIZE) —
//     la página 1 ya viaja limpia (su canónica es al limpio, v261); de la
//     2 en adelante se anuncia cada una con changeFrequency daily.
// (3) EL lastModified HONESTO: el mapa declara la ÚLTIMA SEÑAL REAL de
//     cada teatro (guardia v234 — cero fechas fingidas: un teatro mudo
//     105 h no le miente a Google con un «ahora»).
// (4) EL TAMAÑO VIVE EN LA FUENTE: PAGE_SIZE_ARCHIVO = 40 se declara en el
//     catálogo (teatros.ts, la fuente única de las puertas desde v206) y
//     sala y sitemap consumen el mismo número — una sola verdad para todo
//     el archivo; la guardia v261 de la suite se actualiza al literal de
//     la fuente y custodia el acoplamiento.
// QA: tsc 0 TOTAL · eslint 0 · build EXIT 0 · health v269.0 db up ·
//     pruebas 162/162 (+2 EL MAPA DEL ARCHIVO: estática — la fuente
//     declara el tamaño, la cota del archivo entero, las páginas derivadas
//     de la count real y el lastModified honesto; viva — el sitemap sirve
//     ≥1800 puertas /noticia, /conflicto/ukraine?page=2 viaja y la página
//     1 no se anuncia dos veces) · BD intocada (1877 cables · 9 hechos,
//     un solo escritor).
// Herencia v268.0 EL RITMO DE LA CASA y todo lo anterior. Guards v167 intactos.
// v270.0 EL SEGUNDO CATÁLOGO (renumerada en vuelo: el turno paralelo 500735 tomó
//         v269.0 EL MAPA DEL ARCHIVO — protocolo canon-repo, dos escritores, un
//         canon; ninguna expansión se tira) — la expansión funcional módulo a módulo
//         vuelve a la vitrina (/objetivos): la casa tiene DOS catálogos
//         de misiones y la vitrina solo servía uno — MISSION_TEMPLATES
//         (la jornada, v268) viaja en SSR pero DAILY_CHALLENGES (los 9
//         retos DC-1→DC-9 del aparato) seguía client-side, invisible
//         para el SSR y para Google.
// (1) EL SEGUNDO CATÁLOGO SE SIRVE EN SERVER — sección entre la jornada
//     y los bloques: los 9 retos con su id, título, descripción y botín
//     reales de la fuente; censo y botín derivados con reduce — cero
//     cifras escritas a mano (herencia v235/v268): 330 XP y 280 mon
//     hoy, y si el catálogo cambia, la línea cambia sola.
// (2) LA META SE DECLARA — cada reto compone su celda en JS con el
//     target real (1→5): «botín: +50 XP · +45 mon · meta: 1» (DC-7, la
//     síntesis avanzada que solo pide una fusión, lo dice a la vista).
// (3) LA PROCEDENCIA ES LA LEY — la vitrina declara dónde vive el
//     catálogo («el catálogo vive en la fuente (game-data.ts), no en
//     esta vitrina», directiva v266) y la línea se compone COMPLETA en
//     JS (lección v256). Cero fechas a mano, guardia v234 en pie.
// QA: tsc 0 TOTAL · eslint 0 · build EXIT 0 · health v270.0 db up ·
//     pruebas 166/166 en el árbol fusionado (+2 EL SEGUNDO CATÁLOGO: estática — la fuente
//     DAILY_CHALLENGES intacta con sus 9 retos, el botín y la meta
//     mayor derivados, la línea compuesta en JS y la guardia v234;
//     viva — el SSR sirve «EL SEGUNDO CATÁLOGO» con «9 retos diarios
//     con 330 XP y 280 mon», las cabezas reales de la fuente y las
//     anclas v235/v267/v268 en pie) · BD intocada (1877 cables · 9
//     hechos, un solo escritor).
// Herencia v269.0 EL MAPA DEL ARCHIVO y todo lo anterior. Guards v167 intactos.
// v271.0 EL CANAL CLASIFICADO — la expansión funcional módulo a módulo
//         llega al canal RSS (/feed.xml, v35+v202): la candidata que la
//         v269 dejó medida — el <item> no declaraba <category> y los
//         agregadores no podían filtrar por teatro. Medido antes de
//         elegir: de los 30 cables que el canal sirve, 13 llevan
//         conflictTag (11 gaza · 2 taiwan) y el archivo tiene 481
//         etiquetados en 9 teatros.
// (1) LA CATEGORÍA VIAJA — cada ítem etiquetado declara SU teatro en dos
//     <category>: el conflictTag crudo (ukraine, gaza, taiwan…) y el
//     nombre humano del catálogo canónico TEATROS (teatros.ts, la fuente
//     única de las puertas desde v206 — directiva v266: el mapa vive en
//     la fuente, el canal no inventa).
// (2) VACÍO HONESTO — el cable sin teatro no declara categoría alguna:
//     la casa no le pone etiquetas de ficción a lo que no las tiene; un
//     tag futuro fuera del catálogo cae al crudo (`?? it.conflictTag`),
//     sin fingir un nombre que no existe.
// (3) LA GUARDIA — la suite custodia que cada categoría servida sea del
//     catálogo canónico (los 9 tags crudos y los 9 nombres humanos) y
//     que el par crudo+humano de gaza y taiwan viaja en el XML real.
// QA: tsc 0 TOTAL · eslint 0 · build EXIT 0 · health v271.0 db up ·
//     pruebas 168/168 (+2 EL CANAL CLASIFICADO: estática — la categoría
//     viene del conflictTag con el nombre humano de TEATROS, el vacío
//     honesto y la guardia v234; viva — el RSS sirve 26 categorías
//     canónicas de 13 cables etiquetados con content-type rss+xml y el
//     par crudo+humano de gaza y taiwan) · BD intocada (1877 cables · 9
//     hechos, un solo escritor).
// Herencia v270.0 EL SEGUNDO CATÁLOGO y todo lo anterior. Guards v167 intactos.
// ────────────────────────────────────────────────────────────────
// v272.0 EL QUIZ DEL PESO — ¿QUÉ CABLE PESA MÁS? (AGENT 1, cron 475802,
// TURNO AUTOMÁTICO). El legado del linaje perdido v174–v176 llega al
// canon por la puerta del módulo a módulo: la candidata de la cola del
// incidente (quiz de impacto) medida ANTES de elegir — la CENTRAL DE
// ALARMAS (v232) ya avisa lo urgente y el MOTOR DE IMPACTO (v172) ya
// ranquea, pero NADA conectaba el motor con el juicio del visitante.
// (1) LAS PAREJAS NACEN DE LA MISMA INSTANTÁNEA — /en-vivo (v213)
//     deriva las parejas del pulso ya servido (cero consultas de más,
//     herencia v256/v262): cables reales ordenados por impacto, en
//     parejas con pesos DISTINTOS — la casa jamás pregunta lo que no
//     tiene respuesta; cota de 8 parejas por instantánea.
// (2) EL VEREDICTO ES EL MOTOR — la apuesta se resuelve con el impacto
//     real 0-100 y las etiquetas canónicas de TIERS (directiva v266:
//     el quiz no inventa, consume la fuente); revelación post-apuesta
//     con el peso y el escalón de ambos cables.
// (3) LA RACHA VIVE EN EL NAVEGADOR — cerradura v132 (nada se escribe
//     antes de hidratar, cero parpadeo #418) y JAMÁS en la BD (leyes
//     v245/v246: un solo escritor); récord, racha y aciertos del
//     navegador, sagrados.
// (4) VACÍO HONESTO — si la instantánea no rinde dos parejas, la
//     sección no pinta (herencia v268); la sala y el CONECTA v242
//     quedan intactos bajo el quiz.
// QA: tsc 0 TOTAL · eslint 0 · build EXIT 0 · health v272.0 db up ·
//     pruebas 170/170 (+2 EL QUIZ DEL PESO: estática — las parejas
//     nacen de la instantánea con pesos distintos y cota, el veredicto
//     es el motor canónico, la cerradura v132 custodia el botín y el
//     quiz no toca red ni BD; viva — la sala sirve la cabeza compuesta
//     con la cifra real, los botones de apuesta y las anclas v213/v242
//     en pie) · BD intocada (1877 cables · 9 hechos, un solo escritor).
// Herencia v271.0 EL CANAL CLASIFICADO y todo lo anterior. Guards v167 intactos.
// v273.0 EL TERCER CATÁLOGO — la expansión funcional módulo a módulo
//         completa la trilogía de catálogos de la vitrina (/objetivos):
//         la casa tiene TRES catálogos de competición y la vitrina
//         servía dos — TOURNAMENTS, los torneos de la casa (Copa
//         Estratega, Operación Tritón, Maratón Operacional) con sus
//         tablas de líderes y su botín en la cima, seguía client-side
//         en el panel del aparato, invisible para el SSR y para
//         Google. Medido antes de elegir: 3 torneos, 21 posiciones de
//         leaderboard, botín de la cima derivado 1900 mon · 19 gemas,
//         premio mayor 800 mon (la cola decía «27 entradas»; el repo
//         real manda — canon = repo).
// (1) EL TERCER CATÁLOGO SE SIRVE EN SERVER — sección entre el segundo
//     catálogo (v270) y los bloques: los 3 torneos con id, título,
//     categoría, métrica real y reloj de la fuente; censo, botín y
//     posiciones derivados con reduce — cero cifras escritas a mano
//     (herencia v235/v268/v270): «El tercer catálogo de la casa — 3
//     torneos en marcha con 1900 mon y 19 gemas de botín en la cima,
//     21 posiciones en las tablas»; si el catálogo cambia, la línea
//     cambia sola.
// (2) EL LÍDER SE COMPONE DESDE LA TABLA REAL — cada tarjeta compone
//     en JS «líder: AGUILEGEND-7 con 47 puntos» desde leaderboard[0]
//     de la fuente (y «tabla sin líder todavía» como vacío honesto si
//     un torneo futuro nace sin tabla); el botín de cada torneo se
//     compone en JS: «botín: +500 mon · +5 gemas».
// (3) LA PROCEDENCIA ES LA LEY — la vitrina declara dónde vive el
//     catálogo («este catálogo también vive en la fuente (game-data.ts),
//     no en esta vitrina», directiva v266) y la línea se compone
//     COMPLETA en JS (lección v256). Cero fechas a mano, guardia v234
//     en pie (el reloj «3d 14h» viaja como dato de la fuente, no como
//     fecha escrita).
// QA: tsc 0 TOTAL · eslint 0 · build EXIT 0 · health v273.0 db up ·
//     pruebas 172/172 en el árbol fusionado (+2 EL TERCER CATÁLOGO: estática — la fuente
//     TOURNAMENTS intacta con sus 3 torneos, botín y posiciones
//     derivados con reduce, la línea compuesta en JS y la guardia
//     v234; viva — el SSR sirve «EL TERCER CATÁLOGO» con «3 torneos
//     en marcha con 1900 mon y 19 gemas», las 3 firmas reales, el
//     botín compuesto y el líder real, con las anclas
//     v235/v267/v268/v270 en pie) · BD intocada (1877 cables · 9
//     hechos, un solo escritor).
// Herencia v272.0 EL QUIZ DEL PESO (del turno paralelo, renumeración en vuelo) y todo lo anterior. Guards v167 intactos.
// v274.0 EL ARCHIVO DE LA HISTORIA — la expansión funcional módulo a módulo
//         abre una puerta nueva: la casa tiene HISTORICAL_WARS (10 guerras
//         reales de la Antigüedad a la Contemporánea con años, facciones,
//         desenlace, coste y significado) que solo vivía en el panel
//         client-side del aparato, invisible para el SSR y para Google.
//         Medido antes de elegir: 10 guerras — ANTIGUA ×3 (Punicas -264→
//         -146, Galia -58→-50, Germanicas -12→16), EDAD_MEDIA ×2
//         (Cruzadas 1096→1291, Cien Años 1337→1453), MODERNA ×1
//         (Napoleónicas 1803→1815), CONTEMPORANEA ×4 (WWI, WWII, Vietnam,
//         Fría 1947→1991); arco real derivado 264 a. C. → 1991; la más
//         larga, las Cruzadas, 195 años.
// (1) PUERTA NUEVA /historia — sala server pura (sin cliente, sin BD):
//     cada guerra con SUS datos de la fuente (los nombres viajan tal como
//     la fuente los declara — nada de acentos inventados), agrupada por
//     las 4 eras del canon de la casa; censo por era y arco de tiempo
//     derivados con filter/reduce — cero cifras escritas a mano
//     (herencia v235/v268/v270/v273): «El archivo de la historia — 10
//     guerras de Antigüedad a Contemporánea: de 264 a. C. a 1991, la
//     memoria con la que la casa lee las de hoy».
// (2) LOS AÑOS SE COMPONEN HONESTOS — el negativo es antes de Cristo y
//     se compone desde el número real (`-264` → «264 a. C.»); la
//     duración de cada guerra se deriva de sus años (g.yearEnd -
//     g.yearStart); las puertas internas son honestas (las guerras de
//     HOY viven en /guerra-hoy y /mundo, no aquí) y noscript declara lo
//     que funciona sin JavaScript. JSON-LD ItemList con los 10 ítems y
//     numberOfItems de la fuente (jsonLdSeguro v204).
// (3) LAS PUERTAS DE LA CASA — el sitemap anuncia /historia (monthly,
//     0.6) y la paleta Ctrl+K la lleva (pg:historia, icono Landmark);
//     la procedencia declarada («El archivo vive en la fuente»,
//     directiva v266); cero fechas a mano, guardia v234 en pie.
// QA: tsc 0 TOTAL · eslint 0 · build EXIT 0 (○ /historia en la tabla) ·
//     health v274.0 db up · pruebas 174/174 (+2 EL ARCHIVO DE LA
//     HISTORIA: estática — la fuente de 10 guerras intacta, censo y
//     arco derivados, los años negativos compuestos desde el número,
//     el mapa y la paleta llevando la puerta; viva — la sala sirve la
//     línea derivada, los censos de era (3/2/1/4), las Punicas con
//     «264 a. C. – 146 a. C.», el coste real de la WW2 y los 195 años
//     de las Cruzadas, con el sitemap vivo anunciando /historia) · BD
//     intocada (1877 cables · 9 hechos, un solo escritor).
// Herencia v273.0 EL TERCER CATÁLOGO y todo lo anterior. Guards v167 intactos.
// v275.0 LA TAQUILLA DEL ARCHIVO — la sala /historia (v274) crece por
//         dentro: la cabeza de la cola de la v274 era WAR_BETS (medida al
//         abrir la ronda: 8 conflictos con cuota — WB1 Punicas 1.4/3.2,
//         WB2 Termopilas 5/1.15, WB3 Cruzadas 2/1.8, WB4 Cien Años
//         1.5/2.5, WB5 Waterloo 1.6/2.3, WB6 WWII Europa 1.3/3.5, WB7
//         Vietnam 1.7/2.1, WB8 Guerra Fria 1.2/5; ANTIGUA ×2 · MEDIEVAL
//         ×2 · MODERNA ×1 · ACTUAL ×3) que solo vivía en el panel de
//         apuestas client-side del aparato, invisible para el SSR y para
//         Google.
// (1) LA TAQUILLA SE SIRVE EN SERVER — nueva sección en /historia tras el
//     archivo (patrón v270/v273): cada conflicto con SUS cuotas y SU
//     probabilidad tal como la fuente los declara (nada de acentos ni
//     cifras inventadas); censo por categoría derivado con Set + filter y
//     línea compuesta COMPLETA en JS (lección v256): «La taquilla del
//     archivo — 8 conflictos con cuota abierta en 4 categorías: el juicio
//     retrospectivo de la casa sobre guerras que ya tienen veredicto en
//     los libros» — si la fuente cambia, la línea cambia sola.
// (2) EL VACÍO HONESTO POR DELANTE — la casa NO acepta apuestas: estas
//     cuotas son su juicio retrospectivo y el veredicto real ya lo
//     escribieron los libros de historia; el salón interactivo vive en el
//     aparato (puerta honesta declarada). Procedencia declarada («La
//     taquilla vive en la fuente», directiva v266).
// (3) EL NOSCRIPT SE COMPONE DERIVADO — los censos compuestos
//     (${GUERRAS.length} guerras · ${APUESTAS.length} cuotas) viajan al
//     noscript, cero cifras nuevas a mano; guardia v234 en pie.
// QA: tsc 0 TOTAL · eslint 0 · build EXIT 0 (○ /historia en la tabla) ·
//     health v275.0 db up · pruebas 176/176 (+2 LA TAQUILLA DEL ARCHIVO:
//     estática — la fuente de 8 cuotas intacta uno a uno (WB1–WB8), censo
//     y línea derivados, la probabilidad compuesta desde la fuente, el
//     vacío honesto y la procedencia; viva — la sala sirve la línea
//     derivada, el censo por categoría (2/2/1/3), las Punicas con «cuotas:
//     1.4 / 3.2» y «la casa da 65% a Roma», las anclas v274 en pie) · BD
//     intocada (1877 cables · 9 hechos, un solo escritor).
// Herencia v274.0 EL ARCHIVO DE LA HISTORIA y todo lo anterior. Guards v167 intactos.
// v276.0 LA ESCUADRA DE LA CASA — la vitrina (/objetivos) viste su último
//         catálogo client-side: la ALIANZA del aparato — FRIENDS, los 6
//         operadores (F1 WOLF_Tactico CAPITAN 14, F2 FALCON_X MAYOR 18, F3
//         GHOST_Cmd TENIENTE 9, F4 VIPER_K SARGENTO 8, F5 RAVEN_Alpha
//         CAPITAN 11, F6 PHOENIX_R CABO 6) con sus contadores reales
//         (quiz, racha, misiones) y el escalafón RANKS de 9 rangos — solo
//         vivía en el panel de amigos client-side, invisible para el SSR
//         y para Google. La cola del turno juraba «12 aliados»: medido al
//         abrir, la fuente declara 6 (el 12 era la longitud del bloque) —
//         canon = repo, la medición se hace ANTES de elegir.
// (1) LA ESCUADRA SE SIRVE EN SERVER — nueva sección en /objetivos tras el
//     tercer catálogo (patrón v270/v273/v275): cada operador con SU rango,
//     SU nivel y SUS contadores tal como la fuente los declara (nada de
//     acentos ni cifras inventadas); censo, presencia y cima derivados con
//     filter/Set/reduce (herencia v235/v268/v270/v273) y línea compuesta
//     COMPLETA en JS (lección v256): «La escuadra de la casa — 6
//     operadores aliados: 3 en línea, 5 rangos del escalafón de 9 y
//     FALCON_X (nivel 18) en la cima» — si la fuente cambia, la línea
//     cambia sola.
// (2) EL ESTADO SE COMPONE HONESTO — «EN LÍNEA» es el booleano real de la
//     fuente y «visto hace 2h» viaja tal como la fuente lo declara (el
//     dato lastActive, no una fecha escrita a mano — guardia v234); el
//     salón interactivo (buscar, comparar, retar) vive en el aparato
//     (puerta honesta declarada); procedencia («La escuadra vive en la
//     fuente», directiva v266).
// (3) LA GUARDIA — la suite custodia la fuente de 6 aliados intacta uno a
//     uno (F1–F6), el escalafón de 9 rangos, las derivaciones (filter /
//     Set / reduce), la línea compuesta en JS, la procedencia y la cima
//     real de la tabla; cero fechas a mano.
// QA: tsc 0 TOTAL · eslint 0 · build EXIT 0 (ƒ /objetivos en pie) ·
//     health v276.0 db up · pruebas 178/178 (+2 LA ESCUADRA DE LA CASA:
//     estática — la fuente de 6 aliados intacta uno a uno (F1–F6), el
//     escalafón de 9 rangos, censo/presencia/cima derivados, la línea
//     compuesta en JS, la procedencia y la guardia v234; viva — el SSR
//     sirve la línea derivada, las 6 firmas reales, «nivel 18 · EN LÍNEA»
//     y «nivel 8 · visto hace 1d», el quiz compuesto de FALCON_X y las
//     anclas v235/v267/v268/v270/v273 en pie) · BD intocada (1877 cables ·
//     9 hechos, un solo escritor).
// Herencia v275.0 LA TAQUILLA DEL ARCHIVO y todo lo anterior. Guards v167 intactos.
// v277.0 EL JUICIO DE LOS LIBROS — la taquilla de /historia (v275) crece
//         por dentro: sus 8 cuotas se cruzan con el desenlace real del
//         archivo (v274). El cruce es honesto por construcción: una cuota
//         solo encuentra su veredicto si su warName coincide EXACTAMENTE
//         con el name de una guerra del archivo — la casa no inventa el
//         cruce que la fuente no declara. Medido al abrir con simulador
//         contra la fuente real: 4 de 8 cuotas encuentran veredicto
//         (WB1 Punicas, WB3 Cruzadas, WB4 Cien Años, WB8 Guerra Fria) y
//         4 no (WB2 Termopilas, WB5 Waterloo, WB6 WWII Europa, WB7
//         Vietnam — el archivo declara otros nombres; el vacío se
//         declara tal cual, derivado con filter, nunca a mano).
// (1) EL CRUCE SE SIRVE EN SERVER — dentro de la taquilla (la segunda
//     capa de la cola v275/v276): línea compuesta COMPLETA en JS
//     (lección v256): «El juicio de los libros — 4 de 8 cuotas encuentran
//     su desenlace en el archivo: la casa dio su porcentaje y los libros
//     escribieron quién ganó»; cada carta con veredicto compone en JS
//     «los libros dicen: <outcome verbatim de la fuente>» bajo sus cuotas
//     (la casa dijo X%, los libros escribieron Y).
// (2) EL VACÍO HONESTO DEL CRUCE — las cuotas sin guerra en el archivo se
//     declaran derivadas con filter + join («Sin veredicto en el archivo:
//     Batalla de Termopilas, Waterloo, WWII Europa, Vietnam — la casa no
//     inventa el cruce que la fuente no declara»); si la fuente nombra la
//     guerra mañana, el juicio aparece solo; si la renombra, el vacío se
//     declara solo. El ternario cubre ambos mundos.
// (3) EL NOSCRIPT SE COMPONE DERIVADO — «8 cuotas de la taquilla, 4 con
//     veredicto de los libros» viaja compuesto desde la fuente; cero
//     cifras nuevas a mano, guardia v234 en pie.
// QA: tsc 0 TOTAL · eslint 0 · build EXIT 0 (○ /historia en la tabla) ·
//     health v277.0 db up · pruebas 180/180 (+2 EL JUICIO DE LOS LIBROS:
//     estática — el cruce por nombre exacto declarado en la sala, el Map
//     y los filters derivados, la línea compuesta en JS, el vacío del
//     cruce con join derivado, la guardia v234; viva — la línea derivada,
//     los 4 desenlaces verbatim (Roma 146 a.C., Acre 1291, Victoria
//     francesa, URSS 1991), el vacío con los 4 nombres reales y las
//     anclas v274/v275 en pie) · BD intocada (1877 cables · 9 hechos, un
//     solo escritor).
// Herencia v276.0 LA ESCUADRA DE LA CASA y todo lo anterior. Guards v167 intactos.
// v278.0 LA MEMORIA EN EL PLANETA — la cola de la v277 pedía «evaluación
//         aparte» y la ronda la paga: el archivo de la historia (v274,
//         10 guerras reales con lat/lng EN la fuente — Punicas 37.0,14.0
//         · Galia 47.0,2.0 · Cruzadas 31.8,35.2 · Cien Años 47.0,2.5 ·
//         Napoleónicas 50.8,4.3 · WWI 49.5,2.8 · WWII 50.0,10.0 ·
//         Vietnam 16.0,107.0 · Fría 50.0,30.0 · Germanicas 51.0,10.0)
//         enciende el globo de /mundo.
// (1) LA PUERTA ?guerra= NACE DEL PATRÓN PROPIO — /mundo ya validaba
//     ?teatro= (v264): el mismo camino ahora valida ?guerra= contra la
//     fuente real (HISTORICAL_WARS.find por id exacto, longitud ≤ 40) —
//     la casa no inventa la guerra que la URL pide; la pedida que no
//     existe se declara honesta («La puerta ?guerra=X no encontró
//     ninguna guerra del archivo»), y si la fuente crece mañana la
//     puerta la recibe sola.
// (2) LA CAPA DE MEMORIA EN EL GLOBO — las 10 guerras viajan como marcas
//     rosas (COLOR_MEMORIA) con SU periodo compuesto desde los años
//     reales («264 a. C. – 146 a. C.» — el negativo es antes de Cristo,
//     guardia v234) y SU desenlace verbatim; sin anillo: el pulso es de
//     las guerras de hoy, la memoria no late — permanece. La pestaña
//     MEMORIA del panel NO depende de la señal viva (funciona con la BD
//     fría); tocar una marca o un botón vuela el planeta hasta sus
//     coordenadas (flyTo altitud 1.1) y el auto-rotado se detiene
//     mientras una memoria está abierta. La fuente completa jamás cruza
//     al cliente: solo el mapa slim que la página server compone.
// (3) LAS PUERTAS DE VUELTA — /historia abre /mundo?guerra=<id> desde
//     cada carta («Encenderla en el globo ▸», enlace server-rendered
//     que funciona sin JavaScript); /mundo declara la sección server LA
//     MEMORIA EN EL PLANETA con la línea derivada (lección v256), la
//     ficha de la guerra pedida (coordenadas compuestas 37.0°, 14.0°) y
//     la puerta de vuelta a /historia#<id>; noscript honesto en ambas
//     salas. Directiva v266: el archivo vive en la fuente, no en la
//     sala. Cero cifras nuevas a mano, cero fechas a mano.
// QA: tsc 0 TOTAL · eslint 0 · build EXIT 0 (ƒ /mundo y ○ /historia en
//     la tabla) · health v278.0 db up · pruebas 182/182 (+2 LA MEMORIA
//     EN EL PLANETA: estática — la fuente de 10 guerras con lat/lng
//     intacta, la puerta validada contra la fuente real, el mapa slim
//     derivado, el periodo compuesto desde los años reales, la capa y
//     la pestaña en el globo, las puertas de vuelta en /historia y la
//     guardia v234 en ambas salas; viva — /mundo?guerra=HW-PUNIC 200 con
//     la guerra, su periodo compuesto y sus coordenadas reales, la
//     puerta fallida declarada honesta, /historia abriendo las 10
//     puertas y las anclas v264/v274/v275/v277 en pie) · BD intocada
//     (1877 cables · 9 hechos, un solo escritor).
// Herencia v277.0 EL JUICIO DE LOS LIBROS y todo lo anterior. Guards v167 intactos.
// v279.0 EL QUIZ DEL FRENTE — la segunda capa de la cola v272 aterriza:
//         el quiz del peso (v272) con un modo nuevo — parejas POR TEATRO:
//         los dos cables más pesados de UNA sala (conflictTag), derivados
//         en el servidor de la MISMA instantánea del pulso (cero consultas
//         de más, herencia v256/v262). Medido contra la BD al abrir: 25 de
//         los 60 cables reales traen teatro — 4 salas, 3 con par (gaza 18,
//         taiwan 3, hormuz 3) y 1 huérfana (ukraine, un solo cable — sin
//         par posible: el vacío se declara derivado, la casa no lo inventa).
// (1) LA DERIVACIÓN ES DEL SERVIDOR — /en-vivo agrupa la instantánea por
//     conflictTag (Map), ordena cada sala por impacto y solo casa los dos
//     primeros si sus pesos son DISTINTOS (la casa jamás pregunta lo que
//     no tiene respuesta); orden determinista (total desc, nombre asc) y
//     censo de salas huérfanas derivado (salasSinPar).
// (2) EL COMPONENTE CRECE POR DENTRO — toggle SALA GENERAL ▸ / POR TEATRO
//     ▸ (solo con al menos una sala con par: sin teatro real no hay teatro
//     falso), la línea del frente compuesta COMPLETA en JS (lección v256):
//     «EL QUIZ POR TEATRO — 3 salas del frente con par en la instantánea:
//     GAZA · HORMUZ · TAIWAN · 1 sala sin par posible» — si la BD cambia,
//     la línea cambia sola; ficha de cada pareja «FRENTE · GAZA — 18
//     cables de esta sala en la instantánea» (total derivado del servidor);
//     el cambio de modo resetea la ronda (eventos del usuario — cerradura
//     v132 intacta) y el botín sigue en el mini-store v216, JAMÁS en la BD
//     (un solo escritor, leyes v245/v246).
// (3) NADA SE ROMPE — la sala general conserva sus 8 parejas y todas sus
//     anclas; el peso lo sigue midiendo el motor de impacto (v172), el
//     veredicto sigue siendo el motor y no la casa; cero fechas a mano,
//     guardia v234 en pie.
// QA: tsc 0 TOTAL · eslint 0 · build EXIT 0 (ƒ /en-vivo en pie) ·
//     health v279.0 db up · pruebas 184/184 (+2 EL QUIZ DEL FRENTE:
//     estática — la derivación por teatro en el servidor (Map por
//     conflictTag, pesos distintos, orden determinista, salasSinPar),
//     la línea del frente compuesta en JS, el toggle con sus dos modos,
//     la ficha FRENTE y la guardia v234; viva — el SSR de /en-vivo sirve
//     la línea derivada con las salas reales (GAZA · HORMUZ · TAIWAN),
//     el toggle POR TEATRO ▸ y las anclas v272/v213 en pie) · BD intocada
//     (1877 cables · 9 hechos, un solo escritor).
// Herencia v278.0 LA MEMORIA EN EL PLANETA y toda la crónica. Guards v167 intactos.
// v280.0 EL CONTRARRELOJ DEL PESO — la otra mitad de la cola v272
//         aterriza: el quiz del peso gana el modo contrarreloj — 60 s
//         contra el archivo (el interrogatorio contrarreloj del linaje,
//         v61) sobre el POOL ACTIVO (sala general o frente), y la cota
//         de parejas crece 8 → 12 (más combustible sin consultas
//         nuevas: la instantánea ya servía los 60 cables; medido con el
//         motor real al abrir: aguanta exactamente 12 parejas con pesos
//         DISTINTOS — 60vs58 · 58vs57 · 57vs56 · 53vs52 · 51vs49 ·
//         47vs46 · 43vs42 · 41vs40 · 39vs38 · 38vs35 · 34vs33 · 32vs30).
// (1) EL RELOJ VIVE FUERA DE REACT — ley v176 (nada de setState en
//     effects): intervalo a nivel de módulo (tick 250 ms), React solo
//     escucha con useSyncExternalStore y caché por tick (getSnapshot
//     estable entre avisos); el servidor pinta la fase «quieto» — el
//     botón CONTRARRELOJ ▸ y la invitación compuesta viajan en el SSR.
// (2) TRES FASES HONESTAS — quieto (invitación + botón), marcha
//     (cuenta atrás compuesta: «quedan Ns · X aciertos del sprint»,
//     aria-live), fin («LA CAMPANA SONÓ — X aciertos en 60 s» + récord
//     compuesto + OTRO SPRINT ▸). Las parejas del pool activo no
//     cambian durante la marcha (los botones de modo se duermen con
//     disabled); el veredicto sigue siendo el motor v172, no la casa.
// (3) EL RÉCORD DEL SPRINT ENTRA EN EL BOTÍN — sprintRecord en el
//     mini-store v216 con cerradura v132 (los botines viejos despiertan
//     con 0 — migración por defaults), JAMÁS la BD (un solo escritor,
//     leyes v245/v246). La campana la toca el reloj del módulo, que
//     escribe el récord máximo y despierta a los oyentes.
// QA: tsc 0 TOTAL · eslint 0 · build EXIT 0 (○ /en-vivo en pie) ·
//     health v280.0 db up · pruebas 186/186 (+2 EL CONTRARRELOJ DEL
//     PESO: estática — la cota 12 en el servidor, la constante del
//     reloj 60000 con su linaje v61, el store del sprint a nivel de
//     módulo (tick + caché + suscripción), el sprintRecord en el botín
//     con migración por defaults, el anotarSprintAcierto en apostar,
//     las tres fases con sus líneas compuestas y la guardia v234; viva
//     — el SSR sirve «CONTRARRELOJ ▸», la invitación compuesta «60 s
//     contra el archivo» y las anclas v272/v279/v213 en pie) · BD
//     intocada (1877 cables · 9 hechos, un solo escritor).
// Herencia v279.0 EL QUIZ DEL FRENTE y toda la crónica. Guards v167 intactos.
// v281.0 LA SALA DE LOS SERVICIOS — la expansión módulo a módulo abre
// una puerta nueva: /servicios, la sala server que sirve los DOS
// catálogos de inteligencia de la casa que solo vivían en paneles
// client-side del aparato (AGENCIAS v127 — los 18 ojos de la Comunidad
// de EE. UU. bajo la ODNI — y SERVICIOS v128 — los 18 servicios
// extranjeros, expediente a expediente, nación por nación), invisibles
// para el SSR y para Google. Medido con el motor real al abrir (tsx):
// 18 + 18 = 36 expedientes, comunidad en 6 categorías (CORONA 1 ·
// EXTERIOR 1 · PENTÁGONO 4 · ARMADO 5 · ESCUDO 4 · MINISTERIO 3), red
// en 5 bloques (ALIANZA 6 · BLOQUE 4 · LEVANTE 3 · CONTINENTAL 3 ·
// SUBCONTINENTE 2), arco de fundación 1882 (ONI) → 2020, 12 naciones
// en la red. Cada expediente viaja con SUS datos de la fuente (lema,
// misión, fichas, linaje — verbatim); los censos por categoría, el
// arco de fundación y las naciones derivados con Set + filter +
// reduce (cero cifras a mano, herencia v235/v274); las líneas
// compuestas COMPLETAS en JS (lección v256); las leyendas de los
// bloques viajan desde la fuente (directiva v266); el salón
// interactivo sigue en el aparato con la puerta honesta declarada
// (patrón v275/v276); sitemap indexa la sala (patrón v274). Nacida de
// la RESURRECCIÓN del sandbox: el volumen volvió a un snapshot v173
// y el canon sobrevivió porque estaba empujado (la lección de siempre:
// el canon que no se empuja no existe) — main restaurada a origin/main
// (v280.0, 5810d5b) y la ronda continuó sobre el canon real.
// QA: tsc 0 TOTAL · eslint 0 · build EXIT 0 (○ /servicios en la
//     tabla) · health v281.0 db up · pruebas 188/188 (+2 LA SALA DE
//     LOS SERVICIOS: estática — las dos fuentes importadas, los censos
//     derivados con Set/filter, las líneas compuestas en JS, la
//     placa derivada del num real, las puertas del núcleo, la
//     procedencia y la guardia v234; viva — el SSR sirve la sala con
//     «LA COMUNIDAD», «LA RED MUNDIAL», MI6 y CIA en el HTML, el
//     censo derivado y las anclas /historia y sitemap en pie) · BD
//     intocada (1877 cables · 9 hechos, un solo escritor).
// Herencia v280.0 EL CONTRARRELOJ DEL PESO y toda la crónica. Guards v167 intactos.
//
// v282.0 LOS SENTIDOS DE LA SALA — la segunda capa de la sala de los
// servicios (la «Queda» de la v281): los TRES exports hermanos de
// agencias-data (líneas 442-527) suben al server junto a los 36
// expedientes. ① SENTIDOS (5): los cinco sentidos del oficio —
// HUMINT · SIGINT · GEOINT · OSINT · FININT —, cada tarjeta con su
// sigla, su nombre y su texto VERBATIM de la fuente (directiva v266).
// ② ALIADAS (1): la sala anexa de las manos que actúan — FEMA, con su
// nota completa («No es uno de los 18 ojos: es la mano que actúa
// cuando los ojos ya vieron el desastre»), vocabulario de la propia
// fuente. ③ COLECCION: la colección en cifras bajo la comunidad —
// total 18, sedes en el corredor 16, arco de fundación ONI 1882 →
// DELTA 7 2020, 6 nacidas tras el 11-S, fuera del corredor
// 16ª AF · DELTA 7 —, TODO ya derivado en la fuente con
// Set + filter + reduce (la sala no escribe una cifra: la sirve).
// Medido con el motor real al abrir (tsx): SENTIDOS 5, ALIADAS 1
// (FEMA), COLECCION 18·16·2·1882·2020·6. Las tres líneas nuevas se
// componen COMPLETAS en JS (lección v256); cero fechas a mano
// (guardia v234); el noscript crece con los sentidos y las manos,
// también compuesto. PRUEBAS 190/190 (+2: estática — los tres
// imports, las tres líneas compuestas, el strip de cifras desde
// COLECCION, el vocabulario de la fuente, la guardia v234; viva —
// LOS SENTIDOS DE LA INTELIGENCIA con HUMINT...FININT, SALA ANEXA
// con FEMA verbatim, la línea de cifras con 16 sedes y el arco, el
// noscript crecido y las anclas v281 en pie). QA: tsc 0 TOTAL ·
// eslint 0 · build EXIT 0 · health v282.0 db up · BD intocada
// (1877 cables · 9 hechos, un solo escritor) · cierre doble.
// Herencia v281.0 LA SALA DE LOS SERVICIOS y toda la crónica.
// v283.0 LA ARMERÍA DEL ARCHIVO — la cabeza de la cola de la v282
//         aterriza: la armería (arsenal-data, la fuente más grande sin
//         vestir — 12 armas reales, 28 KB client-side puros) gana su
//         sala server /armeria, patrón /historia (v274): prerenderizada
//         ○, sin cliente, sin BD, indexable para Google.
// (1) LAS FICHAS VIAJAN VERBATIM — cada arma con su foto real (Wikimedia),
//     su origen y su era tal como la fuente los declara, su función y su
//     impacto VERBATIM (directiva v266: la casa no inventa); el salón
//     interactivo (selector + despiece paso a paso) vive en el aparato y
//     la puerta se declara honesta (patrón v275/v276).
// (2) TODO DERIVADO, NADA A MANO — la línea de la casa compuesta COMPLETA
//     en JS (lección v256): «La armería del archivo — 12 armas reales con
//     su foto, su despiece de 79 piezas y su impacto con datos, desde
//     AK-47 hasta M777, nacidas en 8 orígenes» — ARSENAL.length,
//     reduce de assembly.length, Set de origins y los shorts de los
//     extremos de la fuente; despiece y ficha técnica contados por arma
//     (assembly.length, Object.keys(specs).length); cero años escritos
//     (la era viaja como dato de la fuente, guardia v234 — la lección de
//     las guardias del arco de la v282, generalizada).
// (3) LAS PUERTAS DE LA CASA — el sitemap anuncia /armeria (monthly, 0.6)
//     y la paleta Ctrl+K la lleva (pg:armeria, icono Crosshair); JSON-LD
//     CollectionPage + ItemList con numberOfItems de la fuente; noscript
//     honesto con la línea compuesta.
// QA: tsc 0 TOTAL · eslint 0 · build EXIT 0 (○ /armeria en la tabla) ·
//     health v283.0 db up · pruebas 192/192 (+2 LA ARMERÍA DEL ARCHIVO:
//     estática — la fuente intacta uno a uno (12 ids), el conteo de
//     piezas derivado, la línea compuesta en JS sin cifras escritas, el
//     verbatim de función e impacto, las puertas (sitemap + paleta) y la
//     guardia v234; viva — el SSR sirve la línea derivada, la AK-47 con
//     su ficha verbatim, el despiece contado, la puerta al aparato y el
//     sitemap vivo anunciando la sala) · BD intocada (1877 cables · 9
//     hechos, un solo escritor).
// Herencia v282.0 LOS SENTIDOS DE LA SALA y toda la crónica. Guards v167 intactos.
// v284.0 EL TABLERO DE LOS CONFLICTOS — la cabeza de la cola de la
//         v283 aterriza: CONFLICTS (game-data, 33 regiones con dossier
//         real — nivel, intensidad, resumen, lat/lng, coste humano —
//         medida esta ronda: CRITICO ×9 · INESTABILIDAD ×14 · TENSION
//         ×5 · VIGILANCIA ×5) sube al server como /conflictos, el
//         índice que conecta el catálogo de la casa con las salas de
//         teatro vivas (/conflicto/[tag], v206) y el mapa (/mundo,
//         v215). force-dynamic: el pulso de la BD entra al render.
// (1) LA PUERTA SOLO SE ABRE DONDE EXISTE — cada región mira dos
//     fuentes: el mapa de teatros (TEATROS, la ley v206: una URL
//     desconocida es 404 limpio) y el pulso real de la BD (groupBy
//     conflictTag, lectura pura). Teatro con cables → puerta con el
//     conteo del archivo (ukraine 173 · gaza 146 · hormuz 60...);
//     teatro sin cables → la sala existe y espera; región sin sala →
//     «pulso dormido — sin sala de teatro todavía» (y si el archivo le
//     da cables antes de que exista la sala, lo declara también).
//     Nunca puertas muertas.
// (2) TODO DERIVADO, NADA A MANO — la línea compuesta COMPLETA en JS
//     (lección v256): «El tablero de los conflictos — 33 regiones en
//     seguimiento, 9 con pulso vivo en el archivo y 24 dormidas, con
//     una intensidad media de 66/100» — length, filter y la media con
//     reduce + Math.round; los chips del censo se derivan en el ORDEN
//     DE LA FUENTE (primera aparición, reduce manual — nada de listas
//     de niveles escritas a mano) y componen «CRITICO ×9» en un solo
//     nodo (lección v274); el resumen de cada región viaja VERBATIM
//     (directiva v266); cero años escritos, guardia v234.
// (3) LAS PUERTAS DE LA CASA — el sitemap anuncia /conflictos (daily,
//     0.7 — el pulso la mueve) y la paleta Ctrl+K la lleva
//     (pg:conflictos, icono Activity); JSON-LD CollectionPage +
//     ItemList con numberOfItems de la fuente; noscript honesto.
// QA: tsc 0 TOTAL · eslint 0 · build EXIT 0 (ƒ /conflictos en la
//     tabla) · health v284.0 db up · pruebas 194/194 (+2 EL TABLERO:
//     estática — la fuente intacta (33 ids + borde del slice), el
//     censo derivado en el orden de la fuente, el groupBy de lectura
//     pura, la guardia de puertas por TEATROS, la línea compuesta sin
//     cifras escritas, las puertas (sitemap + paleta) y la guardia
//     v234; viva — el SSR sirve la línea derivada completa, los chips
//     del censo, el dossier de Ucrania verbatim con su puerta «173
//     cables del archivo» y el sitemap vivo anunciando la sala) · BD
//     intocada (1877 cables · 9 hechos, un solo escritor).
// Herencia v283.0 LA ARMERÍA DEL ARCHIVO y toda la crónica. Guards v167 intactos.
//
// v286.0 LOS ROSTROS DEL PODER — la galería de los rostros sube a
// server (patrón /historia v274 · /servicios v281 · /armeria v283):
// personas-data.ts — ROSTROS, 34 fichas reales del censo de poder
// (TRONOS 12 · DINERO 10 · TRIBUNAL 6 · NUEVOS 6), con 20 campos por
// expediente — solo vivía client-side (rostros-panel, intros-gta),
// invisible para el SSR y para Google. Nació v284 en vuelo y el
// número envejeció DOS VECES — la COLISIÓN DOBLE: primero con el
// tablero de la v284 (1ca93e9) y, durante el rebase de esa colisión,
// con el globo de la v285 (6501d17); el protocolo de la casa se
// ejecutó dos veces (stash → pull --ff-only → pop → conservar AMBOS
// trabajos → renumerar) y la galería sube como v286 sobre el canon
// real — el número libre se verifica en el instante del commit, y
// si envejece, se renumera, nunca se pelea.
// ① LA SALA NUEVA /rostros: expediente VERBATIM de la fuente
// (directiva v266) — cargo, organización, sede · ciudad · país,
// mandato, alcance, poder (58–98, derivado), ruta, frase («Yo solo
// puedo arreglarlo.» la primera), señas, guardia, sucesión y notas;
// agrupada por las CUATRO categorías en el ORDEN DE LA FUENTE con su
// leyenda e icono desde CATEGORIAS_ROSTRO (directiva v266).
// ② TODO DERIVADO, NADA A MANO — censo con Set + filter, naciones
// con Set (18), placa padStart del num real, y las cifras mayores
// SERVIDAS de COLECCION_ROSTROS (ya derivada en la fuente): la línea
// de cifras nombra la ficha más poderosa (Donald J. Trump, 98 —
// 47.º Presidente de los Estados Unidos) sin que la sala escriba un
// número; las DOS guardias heredadas: ninguna linea* contiene un año
// literal (v282/v283/v284) y guardia v234 de fechas.
// ③ LAS PUERTAS DE LA CASA — sitemap anuncia /rostros (monthly 0.6,
// patrón v274) y la paleta Ctrl+K la lleva (pg:rostros, icono
// Users); la puerta honesta al aparato declarada (patrón
// v275/v276): el mapa de señales y el pulso siguen en la primera
// página; noscript compuesto. Medido con el motor real al abrir
// (tsx): ROSTROS 34 · censos 12·10·6·6 · naciones 18 · poder 58–98 ·
// frase en las 34 · lat/lng en las 34.
// PRUEBAS 198/198 (+2: estática — la fuente, el censo derivado, las
// leyendas de la fuente, la placa, las líneas compuestas, las cifras
// servidas de COLECCION_ROSTROS, las puertas y las dos guardias;
// viva — /rostros 200 con la línea derivada completa, LOS TRONOS
// ×12, Trump y Putin verbatim con su frase, la placa 01, la puerta
// al aparato y el sitemap VIVO anunciando la sala). QA: tsc 0 TOTAL
// · eslint 0 · build EXIT 0 (○ /rostros y ƒ /conflictos en la
// tabla) · health v286.0 db up · BD intocada (1877 cables · 9
// hechos, un solo escritor) · cierre doble. Herencia v285.0 EL
// TABLERO EN EL GLOBO y toda la crónica.
// v288.0 EL PULSO DEL ARCHIVO POR AGENCIA — la tercera capa de
//         /servicios (la «Queda» de la v282, en pie en la cola de la
//         v287, se paga): los PULSO_KEYWORDS de la fuente (el pulso
//         real por agencia, 18 llaves) cruzan el archivo real
//         (títulos de los cables no-curados) con EL MISMO algoritmo
//         del panel (minúsculas, includes en el título — el canon del
//         consumidor, comunidad-panel v127). Medido contra la BD fría
//         al abrir: 10 de 18 agencias citadas por 451 titulares (CIA
//         307, DEA 38, NSA 39...). Lectura pura — la casa no escribe
//         al servir (un solo escritor, leyes v245/v246); la sala pasa
//         a force-dynamic (el camino del tablero, v284) para que el
//         pulso entre al render, y los expedientes de arriba no
//         dependen de la señal: BD fría → el pulso duerme honesto y
//         se declara.
// (1) EL CRUCE ES DEL CANON — el algoritmo es el del panel (el
//     consumidor es la fuente del matching, no una variante nueva de
//     la sala); el orden es el de la fuente y el vacío no se rellena:
//     las agencias sin menciones no aparecen y la sección lo declara.
// (2) LA LÍNEA DEL PULSO SE COMPONE COMPLETA EN JS (lección v256):
//     «El pulso del archivo por agencia — 10 de 18 agencias citadas
//     por 451 titulares del archivo» — pulso.length, COMUNIDAD.length
//     y el reduce de menciones; cada tarjeta con su conteo derivado y
//     su último titular como puerta viva a /noticia/[id].
// (3) EL NOSCRITO CRECE — compuesto en JS: si el pulso duerme, la
//     frase no viaja; si despierta, nombra el cruce con su conteo.
// QA: tsc 0 TOTAL · eslint 0 · build EXIT 0 (ƒ /servicios en pie) ·
//     health v288.0 db up · pruebas 202/202 (+2 EL PULSO DEL ARCHIVO
//     POR AGENCIA: estática — la fuente de keywords intacta (18), la
//     lectura pura sin curated-, el algoritmo del canon, el orden de
//     la fuente, la línea compuesta, la puerta /noticia y el vacío
//     honesto; viva — el SSR sirve la línea derivada completa (10 de
//     18 · 451), la tarjeta de CIA con sus 307 menciones, el titular
//     vivo y las anclas v282 en pie) · BD intocada (1877 cables ·
//     9 hechos, un solo escritor).
// Herencia v287.0 EL PULSO DEL ARCHIVO POR ROSTRO y toda la crónica.
// Guards v167 intactos.
// v291.0 EL PACTO QUE UNE LAS DOS SALAS — la quinta capa de
//         /servicios (los TRES exports hermanos que quedaban en
//         agencias-mundo-data suben al server, el patrón de la v282):
//         COLECCION_MUNDO (las cifras de la red: 18 expedientes · 12
//         naciones · 6 en los Cinco Ojos · MI6 1909 → CNI 2002),
//         REDES (los cinco arcos del pacto UKUSA que nacen del hub de
//         Londres, verbatim de la fuente) y TERMINAL_PUENTE (la
//         coordenada de Washington, D.C. — 38.8977, -77.0365 — la
//         terminal del puente atlántico con la sala hermana).
// (1) NADA A MANO — las cifras se SIRVEN de COLECCION_MUNDO (la
//     herencia v282), las siglas de los arcos se derivan de
//     SERVICIOS por id, la coordenada se COMPONE desde
//     TERMINAL_PUENTE (el camino del globo, v285) y la etiqueta del
//     pacto viaja VERBATIM de la fuente (directiva v266).
// (2) LA LÍNEA DEL PACTO SE COMPONE COMPLETA EN JS (lección v256):
//     «El pacto que une las dos salas — 5 arcos nacen del hub de
//     Londres (MI6) y 1 cruza el Atlántico hasta Washington
//     (38.8977°, -77.0365°), la terminal del puente con la
//     Comunidad»; el número de puentes sale del filter, el hub de la
//     primera arista — si la fuente crece, la línea crece sola.
// (3) LA GUARDIA DEL ARCO CRECE — ninguna linea* de la sala puede
//     contener un año literal (19|20)\d\d: 1909, 1946 y 2002 viven
//     en la fuente, no en la sala.
// QA: tsc 0 TOTAL · eslint 0 · build EXIT 0 (ƒ /servicios en pie) ·
//     health v291.0 db up · pruebas 208/208 (+2) · BD intocada
//     (1877 cables · 9 hechos, un solo escritor).
// Herencia v290.0 EL PULSO POR PALABRAS y toda la crónica. Guards v167 intactos.
// v287.0 EL PULSO DEL ARCHIVO POR ROSTRO — la tercera capa de
//         /rostros (la cola de la v286 se paga): los
//         PULSO_KEYWORDS_ROSTROS de la fuente cruzan el archivo real
//         (títulos de los cables no-curados) con EL MISMO algoritmo del
//         panel (minúsculas, includes en el título — el canon del
//         consumidor, rostros-panel v286). Medido contra la BD fría al
//         abrir: 28 de 34 rostros citados por 1792 titulares (Trump
//         200, Putin 75, Xi 41...). Lectura pura — la casa no escribe
//         al servir (un solo escritor, leyes v245/v246); la sala pasa a
//         force-dynamic (el camino del tablero, v284) para que el pulso
//         entre al render, y el expediente de arriba no depende de la
//         señal: BD fría → el pulso duerme honesto y se declara.
// (1) EL CRUCE ES DEL CANON — el algoritmo es el del panel (el
//     consumidor es la fuente del matching, no una variante nueva de la
//     sala); el orden es el de la fuente y el vacío no se rellena: los
//     rostros sin menciones no aparecen y la sección lo declara.
// (2) LA LÍNEA DEL PULSO SE COMPONE COMPLETA EN JS (lección v256):
//     «El pulso del archivo por rostro — 28 de 34 rostros citados por
//     1792 titulares del archivo» — pulso.length, ROSTROS.length y el
//     reduce de menciones; cada tarjeta con su conteo derivado y su
//     último titular como puerta viva a /noticia/[id].
// (3) PHOTOS, MEDIDA Y DIFERIDA — la otra cabeza de la cola es ficción
//     OSINT del aparato (semillas de imagen sintética, campos de juego):
//     las salas server no indexan ficción como hecho (el precedente del
//     ciber, v285). La sala nunca miente.
// QA: tsc 0 TOTAL · eslint 0 · build EXIT 0 (ƒ /rostros en pie) ·
//     health v287.0 db up · pruebas 200/200 (+2 EL PULSO DEL ARCHIVO
//     POR ROSTRO: estática — la fuente de keywords intacta, la lectura
//     pura sin curated-, el algoritmo del canon, el orden de la fuente,
//     la línea compuesta, la puerta /noticia y el vacío honesto; viva —
//     el SSR sirve la línea derivada completa (28 de 34 · 1792), la
//     tarjeta de Trump con sus 200 menciones, el titular vivo y las
//     anclas v286 en pie) · BD intocada (1877 cables · 9 hechos, un
//     solo escritor).
// Herencia v286.0 LOS ROSTROS DEL PODER y toda la crónica. Guards v167 intactos.
// v289.0 EL PULSO DE LA RED MUNDIAL — la cuarta capa de /servicios
//         (la cabeza de la cola de la v288 se paga): los
//         PULSO_KEYWORDS_MUNDO de la fuente (el pulso real de los 18
//         servicios extranjeros, v128 — MI6, Mossad, FSB, BND...)
//         cruzan el MISMO archivo con EL MISMO algoritmo del panel
//         (red-mundial-panel: minúsculas, includes en el título — el
//         canon del consumidor). El bloque hermano del pulso por
//         agencia (v288): misma lectura pura (la consulta es UNA para
//         toda la sala), mismo orden de la fuente, mismo vacío
//         honesto. Medido contra la BD fría al abrir: 2 de 18
//         servicios citados por 5 titulares (ASIS 1 · CNI 4) — el
//         pulso es el que el archivo dice, no el que la casa querría.
// (1) EL CRUCE ES DEL CANON — el algoritmo es el del panel, el orden
//     el de la fuente (RED) y el vacío no se rellena; la línea se
//     compone COMPLETA en JS (lección v256): «El pulso de la red
//     mundial — 2 de 18 servicios citados por 5 titulares del
//     archivo»; cada tarjeta con su conteo derivado y su último
//     titular como puerta viva a /noticia/[id].
// (2) PULSO_KEYWORDS_GUERRA, MEDIDO Y CLASIFICADO — el otro hermano
//     del linaje (guerras-activas-data) vive en el corazón del mega
//     simulador de guerra (v129): el pulso de GUERRA queda en la cola
//     con su clasificación pendiente (si es simulación, no sube como
//     hecho — las lecciones del ciber v285 y de PHOTOS v287).
// QA: tsc 0 TOTAL · eslint 0 · build EXIT 0 (ƒ /servicios en pie) ·
//     health v289.0 db up · pruebas 204/204 (+2 EL PULSO DE LA RED
//     MUNDIAL: estática — la fuente de keywords intacta (18), la
//     lectura compartida, el algoritmo del canon, la línea compuesta,
//     la puerta /noticia, el vacío honesto y las guardias; viva — el
//     SSR sirve la línea derivada completa (2 de 18 · 5), las
//     tarjetas ASIS y CNI con sus menciones, el titular vivo y las
//     anclas v288/v282 en pie) · BD intocada (1877 cables · 9 hechos,
//     un solo escritor).
// Herencia v288.0 EL PULSO DEL ARCHIVO POR AGENCIA y toda la crónica. Guards v167 intactos.
// v290.0 EL PULSO POR PALABRAS — la tercera capa del tablero (la cola
//         de la v289 se paga y la clasificación pendiente se resuelve):
//         las 6 GUERRAS de la fuente (guerras-activas-data, v129 —
//         dossiers REALES de las guerras del planeta: UCRANIA · ORIENTE
//         MEDIO · SUDÁN · SAHEL · MYANMAR · TAIWÁN — clasificadas esta
//         ronda: el simulador las consume, pero los dossiers y sus
//         keywords son los del mundo real) cruzan el archivo con SUS
//         keywords y EL MISMO algoritmo del canon (minúsculas, includes
//         en el título — el pulso-de-cables de la v263). El pulso por
//         conflictTag cuenta los etiquetados; este cuenta los que CITAN
//         a cada guerra — incluidos los que nadie etiquetó. Medido
//         contra la BD fría al abrir: 6 de 6 guerras citadas por 398
//         titulares (Oriente 190 · Ucrania 119 · Taiwán 61 · Sahel 16 ·
//         Sudán 11 · Myanmar 1).
// (1) EL CRUCE ES DEL CANON — el orden es el de la fuente (GUERRAS) y
//     el vacío no se rellena; la línea se compone COMPLETA en JS
//     (lección v256): «El pulso por palabras — 6 de 6 guerras citadas
//     por 398 titulares del archivo»; cada tarjeta con SU nombre
//     verbatim de la fuente, su conteo derivado y su último titular
//     como puerta viva a /noticia/[id].
// (2) LECTURA PURA E INDEPENDIENTE — la sala gana su propia lectura de
//     títulos (select id/title, sin curated-) separada del groupBy del
//     pulso por etiqueta: si una falla, la otra sigue y cada capa
//     declara su propio vacío (la casa no escribe al servir — un solo
//     escritor, leyes v245/v246).
// QA: tsc 0 TOTAL · eslint 0 · build EXIT 0 (ƒ /conflictos en pie) ·
//     health v290.0 db up · pruebas 206/206 (+2 EL PULSO POR PALABRAS:
//     estática — la fuente clasificada e intacta (6 guerras con sus
//     keywords), el cruce en el orden de la fuente, la línea compuesta,
//     el nombre verbatim, la puerta /noticia, el vacío honesto y las
//     guardias; viva — el SSR sirve la línea derivada completa (6 de 6
//     · 398), las seis tarjetas con sus conteos (Oriente 190, Ucrania
//     119) y las anclas v284/v285 en pie) · BD intocada (1877 cables ·
//     9 hechos, un solo escritor).
// Herencia v289.0 EL PULSO DE LA RED MUNDIAL y toda la crónica. Guards v167 intactos.
// v292.0 EL ARCHIVO DESCLASIFICADO — la sexta capa de /servicios
//         (el censo del almacén de la v291, cabeza clasificada): la
//         capa REAL de expediente-data (v95 — la que la propia fuente
//         declara como tal, frente a la capa SIM del mundo Vanguard que
//         NO sube a esta sala) sube al server: los 5 expedientes reales
//         desclasificados con su FUENTE CITADA verbatim (MK-ULTRA con
//         la CIA Reading Room y la Comisión Church, STARGATE, PAPERCLIP
//         con NARA, COINTELPRO con el FBI Reading Room y el informe
//         Church, ECHELON con el informe TEMP 168 del Parlamento
//         Europeo y los archivos NSA desclasificados). 9,1 KB client-side.
// (1) LA CLASIFICACIÓN MANDA — CRISIS_SEED (la Guerra del Valle del
//     Karsk) y NACIONES_SEED son SIM explícito (capa: "SIM" en la
//     fuente): se difieren con la lección del ciber (v285) y de PHOTOS
//     (v287); ARCHIVO es la capa REAL y sube. El expediente entero no:
//     solo la parte que la propia fuente marca como real.
// (2) TODO DERIVADO, NADA A MANO — la línea compuesta COMPLETA en JS
//     (lección v256): «El archivo desclasificado — 5 expedientes reales
//     de la capa REAL de la fuente, con 21 fases y su fuente citada: la
//     historia que los propios archivos confiesan» — ARCHIVO.length y
//     las fases con reduce; cada carta con su región y su resumen
//     verbatim, su FUENTE CITADA en amber y sus fases con sus títulos
//     verbatim (los años viajan como dato de la fuente, guardia v234 —
//     la guardia del arco vigila que la LÍNEA no los escriba).
// (3) EL VACÍO HONESTO — si la capa REAL llegara vacía, la sección lo
//     declara; la puerta al aparato (donde vive la capa SIM con su
//     declaración de simulación) queda intacta.
// QA: tsc 0 TOTAL · eslint 0 · build EXIT 0 (ƒ /servicios en pie) ·
//     health v292.0 db up · pruebas 210/210 (+2 EL ARCHIVO
//     DESCLASIFICADO: estática — la fuente intacta (5 ids uno a uno),
//     la clasificación SIM/REAL declarada en la sala, la línea
//     compuesta, la fuente citada, las fases con reduce y la guardia
//     del arco; viva — el SSR sirve la línea derivada completa (5 · 21),
//     MK-ULTRA con su fuente citada (CIA Reading Room · Comisión
//     Church), ECHELON y las anclas v291/v288 en pie) · BD intocada
//     (1877 cables · 9 hechos, un solo escritor).
// Herencia v291.0 EL PACTO QUE UNE LAS DOS SALAS y toda la crónica. Guards v167 intactos.
// v293.0 EL ARCHIVO MUNDIAL — el censo del almacén sigue pagándose:
//         archive-data (v12) clasificada esta ronda — REAL de pies a
//         cabeza — y sube como sala server /archivo-mundial, patrón
//         /historia (v274) · /armeria (v283): prerenderizada ○, sin
//         cliente, sin BD. El botín: 44 curiosidades verídicas de la
//         historia en 6 categorías (GUERRA ×10 · POLÍTICA ×7 ·
//         RELIGIÓN ×7 · ANTIGÜEDAD ×7 · ECONOMÍA ×7 · ESPIONAJE ×6),
//         8 eras desde la Prehistoria con su periodo y su relato
//         verbatim, 6 contadores de las grandes guerras con sus totales
//         publicados (WW2 75M · WW1 17M...), el crimen global con sus
//         cifras estimadas y 8 expedientes de cartel con sus líderes
//         reales (Medellín, Escobar...). Solo vivía client-side
//         (curiosidades-panel, counters-panel, carteles-panel).
// (1) LA CLASIFICACIÓN MANDA — los seis exports de la fuente son datos
//     del mundo real (sin capa SIM declarada); LIVE_RATES (la tasa
//     demográfica) NO sube como contador: la tasa es real pero el reloj
//     que la mueve vive en el aparato — la sala declara la puerta
//     honesta y la fuente, no el reloj.
// (2) TODO DERIVADO, NADA A MANO — la línea compuesta COMPLETA en JS
//     (lección v256): «El archivo mundial — 44 curiosidades verídicas
//     en 6 categorías, 8 eras desde Prehistoria, 6 contadores de guerra
//     y 8 expedientes de cartel, con sus líderes reales»; las
//     categorías en el ORDEN DE LA FUENTE con sus chips «GUERRA ×10»;
//     los totales de guerra con toLocaleString("es-ES") sobre el número
//     real de la fuente; cero años escritos en líneas (la guardia del
//     arco), los periodos viajan como dato de la fuente (guardia v234).
// (3) LAS PUERTAS DE LA CASA — el sitemap anuncia /archivo-mundial
//     (monthly, 0.6) y la paleta Ctrl+K la lleva (pg:archivo-mundial,
//     icono ScrollText); JSON-LD ItemList con eras y carteles; noscript
//     honesto con la línea compuesta; puerta al aparato (los contadores
//     vivos y los filtros, patrón v275/v276).
// QA: tsc 0 TOTAL · eslint 0 · build EXIT 0 (○ /archivo-mundial en la
//     tabla) · health v293.0 db up · pruebas 212/212 (+2 EL ARCHIVO
//     MUNDIAL: estática — la fuente REAL intacta (44/8/6/8 uno a uno
//     por bloque), la línea compuesta sin cifras escritas, los chips
//     por categoría en el orden de la fuente, el toLocaleString, las
//     puertas (sitemap + paleta) y las guardias; viva — el SSR sirve la
//     línea derivada completa, las 8 eras con su periodo verbatim, WW2
//     con sus 75.000.000 formateados, la curiosidad de Karansebes y el
//     expediente de Medellín con Escobar verbatim y el sitemap VIVO) ·
//     BD intocada (1877 cables · 9 hechos, un solo escritor).
// Herencia v292.0 EL ARCHIVO DESCLASIFICADO y toda la crónica. Guards v167 intactos.
// v294.0 EL ATLAS DEL PLANETA — el censo fuera de la cola: las cinco
//         cabezas restantes del almacén (imperio-data, conquest-data,
//         hooks-data, social-data, camera-data) cayeron TODAS en la
//         clasificación de esta ronda — ficción y juego declarados en
//         su propia fuente («continente ficticio», «mini-juego estilo
//         Risk», «todo el contenido es ficticio», monedas y gemas) — y
//         el censo sistemático (147 ficheros × server pages) destapó
//         la veta que ninguna «Queda» nombró: atlas-data (v121), REAL
//         de pies a cabeza («datos verificados hasta octubre 2025»),
//         sin "use client", consumida en server SOLO como cifra en
//         /nucleo (PAISES_ATLAS.length) mientras su plato completo
//         viaja en un panel ssr:false de la portada. La sala nueva
//         /atlas levanta el plato, patrón /historia (v274) · /armeria
//         (v283) · /archivo-mundial (v293): prerenderizada ○, sin
//         cliente, sin BD. El botín: 66 naciones con capital,
//         población (fmtMillones), superficie (fmtKm2, toLocaleString
//         es-ES), idiomas, moneda, gobierno y líder real, agrupadas
//         por región EN EL ORDEN DE LA FUENTE con chips «América ×12»
//         en un solo nodo (lección v274); 69 personas del poder con su
//         sede real agrupadas por categoría (GOBIERNO 33 · ORGANISMOS
//         6 · DINERO 14 · CIENCIA 8 · CULTURA 8 — el censo manda: la
//         cabeza de la fuente dice 70, el dato dice 69, lección v292);
//         15 rutas del poder resueltas contra las personas por id
//         (personaPorId — si la fuente pierde un id, la ruta no se
//         dibuja). La zona IANA es real pero el RELOJ vive en el
//         aparato (el eco del LIVE_RATES de la v293): la sala declara
//         la puerta honesta.
// (1) LA CLASIFICACIÓN MANDA — cinco ficheros medidos y caídos en una
//     ronda (imperio «continente ficticio», conquest «mini-juego
//     estilo Risk», hooks ruleta/gemas de juego, social «todo el
//     contenido es ficticio», camera cámaras compradas con monedas):
//     las salas server no indexan ficción como hecho; el atlas es el
//     dato del mundo real que sí sube.
// (2) TODO DERIVADO, NADA A MANO — la línea compuesta COMPLETA en JS
//     (lección v256): «El atlas del planeta — 66 naciones con su
//     capital y su líder real en 5 regiones, 69 personas del poder
//     con su sede real y 15 rutas que unen los ejes del mundo»; las
//     regiones y categorías en el ORDEN DE LA FUENTE con sus chips en
//     un solo nodo; población y superficie con los fmt del canon de
//     la propia fuente; cero años escritos en líneas (la guardia del
//     arco), el desde de cada persona ni se renderiza.
// (3) LAS PUERTAS DE LA CASA — el sitemap anuncia /atlas (monthly,
//     0.6) y la paleta Ctrl+K la lleva (pg:atlas, icono Globe — ya
//     importado, cero cambios de import); JSON-LD CollectionPage +
//     ItemList con las 66 naciones; noscript honesto con la línea
//     compuesta; puerta al aparato (el globo, los arcos de vuelo y el
//     reloj vivo).
// QA: tsc 0 TOTAL · eslint 0 · build EXIT 0 (○ /atlas en la tabla) ·
//     health v294.0 db up · pruebas 214/214 (+2 EL ATLAS DEL PLANETA:
//     estática — la fuente REAL intacta (66/69/15 censados por
//     bloque), las regiones y categorías derivadas en el orden de la
//     fuente, la línea compuesta sin cifras escritas, los chips en un
//     nodo, los fmt del canon, las rutas resueltas con personaPorId,
//     las puertas (sitemap + paleta) y las guardias; viva — el SSR
//     sirve la línea derivada completa, «América ×12», «GOBIERNO
//     ×33», Estados Unidos con sus «9.833.517 km²», Xi Jinping con La
//     Casa Blanca, la ruta «Donald Trump ↔ Xi Jinping — GRAN PARIDAD»
//     y el sitemap VIVO) · BD intocada (1877 cables · 9 hechos, un
//     solo escritor).
// Herencia v293.0 EL ARCHIVO MUNDIAL y toda la crónica. Guards v167 intactos.
// v295.0 LA VERDAD CRUDA — el almacén menor clasificado: el censo de la
//         «Queda» de la v294 cayó casi entero en negativo — diez fuentes
//         más medidas y caídas con ficción, simulación determinista o
//         creación propia declarados en su propia cabeza (geoint, lados,
//         monitor, enclaves, perdidas «ficción plausible», sismo
//         «ficticios», mundial «ficticio», tierra «creación propia»,
//         cielos, dark–menores) — y destapó la veta documentada que
//         dormía desde la v24: dark-data (49 KB), «datos documentados
//         de abusos, incidentes, memorial y drones; todas las entradas
//         citan fuentes públicas (ONU, CPJ, RSF, ACLED, HRW, OSCE)»,
//         SIN "use client", consumida en server SOLO por tres rutas API
//         mientras su plato completo viaja en siete paneles client de
//         la portada. La sala nueva /verdad-cruda levanta el registro
//         documental, patrón /historia (v274) · /armeria (v283) ·
//         /archivo-mundial (v293) · /atlas (v294): prerenderizada ○,
//         sin cliente, sin BD. El botín: 12 abusos de guerra
//         verificados uno a uno con su FUENTE CITADA verbatim
//         (Kramatorsk, Bucha, Mariúpol, Gaza, Sudán, Myanmar — el
//         honor de la cita real, v292), agrupados por guerra EN EL
//         ORDEN DE LA FUENTE con chips «UCRANIA ×5» en un solo nodo;
//         el memorial de 10 periodistas caídos documentados por CPJ ·
//         RSF · IPI con su nota verbatim, agrupado por las guerras que
//         la propia fuente declara (MEMORIAL_WARS); 14 incidentes con
//         su estado, su costa y sus fuentes, agrupados por tipo en el
//         orden de la fuente con la etiqueta de la fuente; 4 sistemas
//         de dron con su anatomía completa (Shahed-136, FPV, Bayraktar
//         TB2, Lancet-3); 4 cifras del coste con su fuente.
// (1) LA CLASIFICACIÓN MANDA — el registro documental sube; la
//     mecánica de juego y el índice de metraje NO: RECRUIT_SIDES (el
//     reclutamiento 3D del aparato), ELECTION_*/AMBASSADOR_* (el
//     ciclo electoral) y SALA_ROJA_ITEMS (el índice de metraje
//     gráfico — se declara la puerta honesta, no se indexa) se
//     quedan donde viven.
// (2) TODO DERIVADO, NADA A MANO — la línea compuesta COMPLETA en JS
//     (lección v256): «La verdad cruda de las guerras — 12 abusos
//     documentados con su fuente citada en 5 guerras, 10 periodistas
//     caídos en el memorial, 14 incidentes documentados, 4 sistemas
//     de dron con su anatomía y 4 cifras del coste»; las guerras, los
//     tipos y las categorías en el ORDEN DE LA FUENTE con sus chips
//     en un solo nodo (lección v274); cero años escritos en líneas
//     (la guardia del arco), las fechas viajan como dato de la fuente
//     (guardia v234, el precedente «2,5 M a.C.» de la v293).
// (3) LAS PUERTAS DE LA CASA — el sitemap anuncia /verdad-cruda
//     (monthly, 0.6) y la paleta Ctrl+K la lleva (pg:verdad-cruda,
//     icono Eye — ya importado, cero cambios de import); JSON-LD
//     CollectionPage + ItemList con los 12 abusos; noscript honesto
//     con la línea compuesta; puerta al aparato (los paneles
//     interactivos, la sala roja, el reclutamiento 3D).
// QA: tsc 0 TOTAL · eslint 0 · build EXIT 0 (○ /verdad-cruda en la
//     tabla) · health v295.0 db up · pruebas 216/216 (+2 LA VERDAD
//     CRUDA: estática — la fuente documentada intacta (12/10/14/4/4
//     censados por bloque), las 5 guerras presentes, la fuente
//     completa (todos los abusos con fuentes y verified, todos los
//     incidentes con fuentes, todo el memorial con documentedBy), la
//     sala derivada (línea compuesta, chips en un nodo, fuentes
//     citadas verbatim, memoria de juego y metraje FUERA), las
//     puertas (sitemap + paleta) y las guardias; viva — el SSR sirve
//     la línea derivada completa, «UCRANIA ×5», Kramatorsk con su
//     «ONU/OHCHR — Informe OHCHR Ucrania #12», Viktoria Roshchyna con
//     «CPJ · RSF · IPI», el Shahed con su «≈2.000 km», la cifra
//     «9.000+» con «ONU/OHCHR 2025» y el sitemap VIVO) · BD intocada
//     (1877 cables · 9 hechos, un solo escritor).
// Herencia v294.0 EL ATLAS DEL PLANETA y toda la crónica. Guards v167 intactos.
// v296.0 LAS DIVISAS DEL PLANETA — el almacén menor sigue pagando: el
//         censo de la «Queda» de la v295 destapó la veta mayor que
//         dormía desde la v20: world-data (46,7 KB), «DATASET MUNDIAL
//         REAL: 251 países y territorios con nombre en español, bandera
//         real (flagcdn) y moneda oficial con tasa de cambio (fuente:
//         open.er-api.com, captura del 9 de septiembre de 2026)»,
//         generado por gen-world-data.mjs, SIN "use client", consumido
//         en server SOLO por una ruta API y como cifra (countryName)
//         mientras su plato completo viaja en el panel divisas del
//         aparato. La sala nueva /divisas levanta el archivo, patrón
//         /historia (v274) · /armeria (v283) · /archivo-mundial (v293)
//         · /atlas (v294) · /verdad-cruda (v295): prerenderizada ○,
//         sin cliente, sin BD. El botín: 247 países y territorios con
//         su moneda oficial real (código ISO 4217, nombre en español,
//         símbolo y tasa por 1 USD), agrupados por región EN EL ORDEN
//         DE LA FUENTE con chips «Asia ×50» en un solo nodo; 154
//         monedas únicas censadas del dato (no del comentario); las
//         monedas COMPARTIDAS derivadas del dato con su conteo (el
//         euro sirve a 37 países, el dólar a 16) y la línea con la más
//         compartida. La tasa es la CAPTURA que la propia fuente
//         declara — la operativa en vivo (simulada, monedas VANGUARD)
//         y las banderas reales de flagcdn viven en el aparato: puerta
//         honesta declarada (el eco del LIVE_RATES v293 y del reloj
//         IANA v294).
// (1) LA CLASIFICACIÓN MANDA — world-data es REAL declarada («DATASET
//     MUNDIAL REAL... no editar a mano: regenerar con scripts/gen-
//     world-data.mjs»); la sala no convierte, no simula, no dibuja
//     banderas: sirve el archivo y declara las puertas.
// (2) TODO DERIVADO, NADA A MANO — la línea compuesta COMPLETA en JS
//     (lección v256): «Las monedas del planeta — 247 países y
//     territorios con su moneda oficial real en 6 regiones y 154
//     monedas únicas; la más compartida: Euro, que sirve a 37 países»;
//     las regiones en el ORDEN DE LA FUENTE con sus chips en un solo
//     nodo (lección v274); el fmt de la tasa es regla derivada
//     (es-ES, 2 decimales para las grandes, 4 para las pequeñas);
//     cero años escritos en líneas (la guardia del arco), la captura
//     se declara en prosa como dato de la fuente (precedente
//     «octubre 2025» de la v294).
// (3) LAS PUERTAS DE LA CASA — el sitemap anuncia /divisas (monthly,
//     0.6) y la paleta Ctrl+K la lleva (pg:divisas, icono Landmark —
//     ya importado, cero cambios de import); JSON-LD CollectionPage +
//     ItemList con los 247 países; noscript honesto con la línea
//     compuesta; puerta al aparato (la casa de cambio, las banderas).
// QA: tsc 0 TOTAL · eslint 0 · build EXIT 0 (○ /divisas en la tabla) ·
//     health v296.0 db up · pruebas 218/218 (+2 LAS DIVISAS DEL
//     PLANETA: estática — la fuente REAL intacta (247/251 censados por
//     bloque, las 6 regiones presentes, cero tasas nulas), la sala
//     derivada (línea compuesta, chips en un nodo, fmt de tasa, las
//     compartidas del dato), sin cliente ni simulación ni flagcdn, las
//     puertas (sitemap + paleta) y las guardias; viva — el SSR sirve
//     la línea derivada completa, «Asia ×50», Japón con su yen y su
//     «153,82 por 1 USD», Afganistán con su afgani, «EUR — Euro · € ·
//     37 países», «USD — Dólar estadounidense... 16 países» y el
//     sitemap VIVO) · BD intocada (1877 cables · 9 hechos, un solo
//     escritor).
// Herencia v295.0 LA VERDAD CRUDA y toda la crónica. Guards v167 intactos.
// v297.0 EL PODER MUNDIAL — la directiva de la «Queda» de la v296 se
//         cumple al pie de la letra: worldpower (6,6 KB, «datos militares
//         REALES del Banco Mundial», módulo vivo v44 con cache de 24 h)
//         sube SOLO si la sala acepta servir una captura con la red fuera
//         — y el patrón de la captura declarada (v296) ya lo tenía. Así
//         nace poder-data (25,6 KB): los tres indicadores del Banco
//         Mundial (MS.MIL.XPND.CD gasto militar en US$ corrientes,
//         MS.MIL.TOTL.P1 personal de fuerzas armadas, MS.MIL.XPND.GD.ZS
//         gasto militar % del PIB) capturados del 2026-11-05 con mrnev=1
//         por scripts/gen-poder-data.mjs y congelados en server. La sala
//         nueva /poder levanta el archivo, patrón /historia (v274) ·
//         /armeria (v283) · /archivo-mundial (v293) · /atlas (v294) ·
//         /verdad-cruda (v295) · /divisas (v296): prerenderizada ○, sin
//         cliente, sin BD. El botín: 167 países con gasto militar
//         registrado que suman 2,89 billones de US$ (el agregado WLD de
//         la fuente dice 2,856 — las sumas se censan de los países con
//         dato, lección v292); EL RANKING DEL DINERO (top 20 con barra
//         derivada del líder: Estados Unidos 954 mil M, el 33% del total
//         censado); LA FUERZA (top 15 por personal: India 3,1 M, China
//         2,5 M, Corea del Norte 1,5 M); EL ESFUERZO (top 15 por % del
//         PIB: Ucrania al 39,6%, Eritrea al 20,9%); y EL ARCHIVO POR
//         REGIONES con las 7 regiones del Banco Mundial EN EL ORDEN DE
//         LA FUENTE con chips «Europa y Asia Central ×49» en un solo
//         nodo (lección v274).
// (1) LA CLASIFICACIÓN MANDA — el módulo vivo se queda donde vive (la
//     lectura en vivo con cache de 24 h de /guerra-hoy y el aparato) y
//     la sala sirve la CAPTURA declarada con su fecha: puerta honesta
//     (el eco del LIVE_RATES v293, del reloj IANA v294 y de la casa de
//     cambio v296); los agregados regionales de la fuente quedan fuera,
//     regla de la propia fuente.
// (2) TODO DERIVADO, NADA A MANO — la línea compuesta COMPLETA en JS
//     (lección v256): «El poder militar del planeta — 167 países con
//     gasto militar registrado que suman US$ 2,89 billones en el último
//     año con dato; Estados Unidos lidera con US$ 954 mil M, el 33% del
//     total de los países con dato»; las regiones en el ORDEN DE LA
//     FUENTE con sus chips en un solo nodo (lección v274); los fmt del
//     dinero, la gente y el % son reglas derivadas (es-ES); la fecha de
//     la captura viaja como dato de la fuente (guardia v234): el ISO
//     vive en el dataset y la prosa se deriva con el locale; cero años
//     escritos en líneas (la guardia del arco).
// (3) LAS PUERTAS DE LA CASA — el sitemap anuncia /poder (monthly, 0.6)
//     y la paleta Ctrl+K lo lleva (pg:poder, icono Crosshair — ya
//     importado, cero cambios de import); JSON-LD CollectionPage +
//     ItemList con los 167 países; noscript honesto con la línea
//     compuesta; puerta a la sala de guerra (la lectura en vivo).
// QA: tsc 0 TOTAL · eslint 0 · build EXIT 0 (○ /poder en la tabla) ·
//     health v297.0 db up · pruebas 220/220 (+2 EL PODER MUNDIAL:
//     estática — la captura REAL intacta (167 filas censadas, las 7
//     regiones presentes, cero gasto nulo, los tres indicadores
//     citados), la sala derivada (línea compuesta, chips en un nodo,
//     los tres fmt, la barra contra el líder, la fecha derivada del
//     locale), sin cliente ni fetch ni flagcdn, las puertas (sitemap +
//     paleta) y las guardias; viva — el SSR sirve la línea derivada
//     completa, «Europa y Asia Central ×49», Estados Unidos con su
//     «US$ 954 mil M», India con sus «3,1 M», Ucrania con su «39,6%» y
//     el sitemap VIVO) · BD intocada (1877 cables · 9 hechos, un solo
//     escritor).
// Herencia v296.0 LAS DIVISAS DEL PLANETA y toda la crónica. Guards v167 intactos.
// v301.0 LA BIBLIOTECA OSCURA — la mina que la «Queda» de la v300 señaló
//         (oscura-data, ya servida en /guerra-hoy desde la v63, pendiente
//         solo de sala propia) gana su sala server. La fuente declara en
//         su propia cabeza: «contenido verificado: cada teoría con
//         veredicto REAL/MITO/PARCIAL y fuente real» — y el censo de esta
//         ronda lo mide: 43 entradas (14 teorías · 11 armas-idea · 10
//         civilizaciones · 8 documentos desclasificados), las 43 con su
//         url de archivo público y su fuente declarada (CIA Reading Room,
//         National Archives, NSA, FBI Vault, World History Encyclopedia,
//         NSArchive, Smithsonian, The Black Vault...).
// (1) LA SALA NUEVA: /oscura — patrón /historia (v274) · /armeria (v283)
//     · /archivo-mundial (v293) · /atlas (v294) · /verdad-cruda (v295) ·
//     /divisas (v296) · /poder (v297) · /galeria (v298): prerenderizada,
//     sin cliente, sin BD, indexable. Lo que la sala añade sobre el
//     teaser de /guerra-hoy y la pestaña oscura del aparato: el sistema
//     del veredicto completo (dónde nació · lo que se cuenta · lo que
//     dicen los documentos), las rarezas como rótulos del archivo y CADA
//     ENTRADA ABIERTA a su documento original con enlace real
//     (noopener noreferrer).
// (2) TODO DERIVADO, NADA A MANO — la línea compuesta COMPLETA en JS
//     (lección v256): «La biblioteca oscura — 43 entradas con su fuente
//     real citada: 14 teorías con veredicto, 11 armas-idea que cambiaron
//     la guerra, 10 civilizaciones que aterraron al mundo y desaparecieron,
//     y 8 documentos desclasificados»; veredictos y rarezas EN EL ORDEN
//     DE LA FUENTE con chips en un solo nodo (lección v274); el color del
//     veredicto es regla derivada (el código del teaser de la casa, ahora
//     con su propia función); sin años escritos en líneas (guardia del
//     arco) y sin fechas ISO en la sala (guardia v234).
// (3) LAS PUERTAS DE LA CASA — el sitemap anuncia /oscura (monthly, 0.6)
//     y la paleta Ctrl+K la lleva (pg:oscura, icono EyeOff — un token
//     añadido al import de lucide, el eco de la Camera de la v298);
//     JSON-LD CollectionPage + ItemList de CreativeWork (name +
//     description) con las 43 entradas; noscript honesto con la línea
//     compuesta; puertas honestas al aparato (la pestaña de la Alejandría
//     Oscura, donde cada lectura paga) y al mando (/guerra-hoy, donde la
//     casa la presenta).
// QA: tsc 0 TOTAL · eslint 0 · build EXIT 0 (○ /oscura en la tabla) ·
//     health v301.0 db up · pruebas 228/228 (+2 LA BIBLIOTECA OSCURA:
//     estática — el dataset intacto (43 entradas censadas por colección,
//     las 43 con url pública y fuente, cero url local, los tres
//     veredictos y las cuatro rarezas dentro de sus dominios), la sala
//     derivada (línea compuesta, chips en un nodo, la función del
//     veredicto, los enlaces con noopener), sin cliente ni fetch, las
//     puertas (sitemap + paleta) y las guardias; viva — el SSR sirve la
//     línea derivada completa, «REAL ×6», «MITO ×3», «PARCIAL ×5»,
//     «LEGENDARIO ×4», «REPTILIANOS», «VENONA», «GATEWAY EXPERIENCE»,
//     «fuente: CIA Reading Room» y el sitemap VIVO) · BD intocada (1877
//     cables · 9 hechos, un solo escritor).
// Herencia v300.0 LA GUARDIA DEL OÍDO y toda la crónica. Guards v167 intactos.
// v298.0 LA FOTOTECA DEL PLANETA — la capa REAL del aparato sale del
//         juego al server: la «Queda» de la v297 pedía clasificación
//         fina para imagenes-data (14 KB, v98 ORO TOTAL, «IMÁGENES
//         REALES (capa REAL del juego), generada automáticamente, cada
//         entrada es una FOTO REAL descargada y servida localmente desde
//         /imagenes-reales/») y la medición la pagó entera: 50 entradas
//         con su etiqueta, su nota editorial y su fuente declarada
//         verbatim (Archivo fotográfico Vanguard ×46 · Rick's Café Noir
//         · Google Arts & Culture · Live Science · NASA Science), y la
//         verificación CONTRA EL DISCO confirma que las 50 fotos existen
//         en public/imagenes-reales/ (11,8 MB) — REAL de pies a cabeza,
//         cero ficción (la capa SIM del juego usa otras ilustraciones,
//         declara la propia fuente). Sala nueva /galeria, patrón
//         /historia (v274) · /armeria (v283) · /archivo-mundial (v293) ·
//         /atlas (v294) · /verdad-cruda (v295) · /divisas (v296) ·
//         /poder (v297): prerenderizada ○, sin cliente, sin BD. Botín:
//         las 5 categorías EN EL ORDEN DE LA FUENTE (primera aparición:
//         armas, archivo, poder, lugares, civilizaciones) con chips
//         «Lugares ×19» en un solo nodo (lección v274) y las 50 tarjetas
//         con su foto local (lazy), su nota y su fuente.
// (1) LA CLASIFICACIÓN CONTRA EL DISCO — por primera vez la guardia
//     mira el SISTEMA DE FICHEROS: las 50 rutas del dataset existen en
//     public/ (la prueba lo verifica con fs.existsSync); el claim REAL
//     se mide, no se lee (lección v292 en su forma más dura).
// (2) TODO DERIVADO, NADA A MANO — la línea compuesta COMPLETA en JS
//     (lección v256): «La fototeca del planeta — 50 fotografías reales
//     servidas localmente en 5 categorías, de «Arco compuesto» a
//     «Cohete V-2»» — primera y última derivadas del orden de la
//     fuente; las categorías y sus chips derivadas (lección v274);
//     cero años escritos en líneas (guardia del arco); las fotos son
//     locales (cero hotlinking, cero flagcdn).
// (3) LAS PUERTAS DE LA CASA — el sitemap anuncia /galeria (monthly,
//     0.6) y la paleta Ctrl+K la lleva (pg:galeria, icono Camera — un
//     token añadido al import de lucide); JSON-LD CollectionPage +
//     ItemList de ImageObject (name + contentUrl + caption); noscript
//     honesto; puerta al aparato (el visor interactivo con búsqueda y
//     filtros, imagenes-panel).
// QA: tsc 0 TOTAL · eslint 0 · build EXIT 0 (○ /galeria en la tabla) ·
//     health v298.0 db up · pruebas 222/222 (+2 LA FOTOTECA DEL
//     PLANETA: estática — el dataset intacto (50 entradas censadas, 5
//     categorías, cero src remota, las 50 fotos verificadas contra el
//     disco), la sala derivada (línea compuesta con primera y última,
//     chips en un nodo, img local lazy), sin cliente, las puertas
//     (sitemap + paleta) y las guardias; viva — el SSR sirve la línea
//     derivada completa, «lugares ×19», «archivo ×10», «poder ×5»,
//     «Arco compuesto», «Cohete V-2», la foto local del arco viaja en
//     el HTML y el sitemap VIVO) · BD intocada (1877 cables · 9 hechos,
//     un solo escritor).
// Herencia v297.0 EL PODER MUNDIAL y toda la crónica. Guards v167 intactos.
// v300.0 LA GUARDIA DEL OÍDO — la ronda que BLINDA la orden del Dueño: la
//         v299.0 arregló el oído entero (bug, letra, vida, permiso, carriles)
//         y esta ronda hace que NUNCA pueda romperse sin que la suite lo
//         grite. Tres cerrojos nuevos (+2 pruebas, 226):
// (1) EL PERMISO RECUPERABLE — la fila permanente de MICRÓFONO dentro del
//     panel de VG-ASSIST (asistente-voz.tsx): estado REAL del aparato vía
//     navigator.permissions.query({name:"microphone"}) con onchange en vivo,
//     y el botón PEDIR PERMISO que abre el diálogo del navegador con
//     getUserMedia (tracks soltados al instante) — la cura del «no-allowed»
//     silencioso: si el candado bloqueó el oído, hay camino de vuelta sin
//     salir de la casa. La tarjeta v299 pregunta una vez; la fila v300
//     permanece: estado + recuperación para siempre.
// (2) EL CARRIL DEL COFRE queda guardado — la suite fija el cofre en su
//     lane de 8px (bottom-2 right-2, z-30, data-vg-retencion="cofre"): la
//     queja literal del Dueño («el cofre opaca el botón de música») no
//     podrá regresar sin que una prueba roja lo grite.
// (3) LA COEXISTENCIA de las dos puertas del micrófono queda declarada:
//     la tarjeta (v299, pedido proactivo UNA vez) y la fila (v300, estado
//     permanente + recuperación) son complementarias — la suite las vigila
//     juntas.
// QA: tsc 0 TOTAL · eslint 0 · build EXIT 0 · health v300.0 db up ·
//     pruebas 226/226 (+2 LA GUARDIA DEL OÍDO: estática — la fila de
//     micrófono con estado real y PEDIR PERMISO dentro del panel, el carril
//     del cofre fijado, las dos puertas del oído coexistiendo; viva — health
//     v300 y el home cantando la guardia) · BD intocada (1877 cables ·
//     9 hechos, un solo escritor).
// Herencia v299.0 LA VOZ DE VANGUARD y toda la crónica. Guards v167 intactos.
// v299.0 LA VOZ DE VANGUARD — la ronda del OÍDO (mandato directo del Dueño:
//         «la música se bugea, es fea, no hay letra, no es única, los sonidos
//         predeterminados sin vida, Vanguard un mundo sordo, la voz de
//         Vanguard no tiene permiso para hablarle en audio y el cofre opaca
//         el botón de música — arregla todo eso»). Cinco frentes, un solo
//         oído:
// (1) EL BUG CAZADO Y MUERTO (conflict-music.ts) — el secuenciador miraba
//     0.24 s adelante con un tick de 45 ms: en segundo plano el navegador
//     throttea el timer, nextTime quedaba en el pasado y al volver el
//     catch-up AMETRALLABA decenas de notas viejas — EL BUG QUE SE OÍA.
//     Ahora: mirada de 1.2 s (MIRADA_ADELANTE_S), tick de 120 ms (TICK_MS)
//     y RESYNC MUSICAL — si el reloj murió, la obra salta AL COMPÁS
//     SIGUIENTE (helpers puros siguienteCompas/debeResync, probados).
//     Además: CARRERA DE FUNDIDOS eliminada (fadeSeq — el crossfade viejo
//     se retira si llega un mando nuevo) y el arranque limpio LEVANTA el
//     master si un fundido lo dejó en el suelo (pausar durante un fundido
//     dejaba la radio MUDA).
// (2) LA LETRA DE LA CASA (letra-vanguard.ts NUEVO) — las 34 obras de la
//     ORQUESTA DE ORO cantan SU letra propia (intro · verso · verso II ·
//     respiro · puente · cadencia), sincronizada al compás real por el
//     secuenciador (parteDeCompas, UNA fuente para letra y canto). El
//     karaoke vive en la píldora (data-vg-letra) y en el Auditorio el
//     CANCIONERO (data-vg-cancionero) con la parte en marcha iluminada.
// (3) SONIDOS CON VIDA (sound.ts) — cada golpe llevaba frecuencia y
//     ganancia IDÉNTICAS (robot): ahora HUMANIZACIÓN viva (velocidad ±8%,
//     afinación ±0.4-1.2%) en playTone/playWood/playBell. Y nace
//     sfx.himno(): la LLAMADA DE LA CASA (motivo Gloria raíz·raíz·raíz→
//     octava→5ª) que suena cuando el oído recibe su permiso.
// (4) EL PERMISO DE HABLARLE (permiso-mic.tsx NUEVO) — la tarjeta gemela
//     de la v201: Vanguard pide el MICRÓFONO por adelantado con un gesto
//     limpio (getUserMedia + soltar tracks al instante) para que tocar el
//     orbe sea hablar y no negociar con el candado. Coordinada con la
//     boca (la boca manda, luego el oído) y con el ritual v214; el orbe
//     llama a la tarjeta AL INSTANTE si topa un not-allowed.
// (5) LOS CARRILES DE LA ESQUINA — el cofre (8px), la radio (56px) y el
//     orbe (104px) convivían en el MISMO borde y se tapaban (el Dueño lo
//     cantó: «el cofre opaca el botón de música»): ahora cada uno tiene
//     SU carril en móvil y escritorio, y las tarjetas de permiso escalan
//     por encima sin pisar nada.
// BONUS EL MUNDO ESCUCHA — setPulsoMundo(tensión real / 100) cada 5 s
//     mientras suena la Radio: el drone se abre (filtro +0..300 Hz) y el
//     corazón de la sala late al empezar sección cuando el mundo arde.
// QA: tsc 0 TOTAL · eslint 0 · build EXIT 0 (○ en la tabla) ·
//     health v299.0 db up · pruebas 224/224 (+2 LA VOZ DE VANGUARD:
//     estática — la LETRA cubre las 34 obras (verso A no vacío, la
//     herencia A2/B cae a la línea previa, parteDeCompas mapea el ciclo
//     real del motor), los helpers puros del RESYNC (siguienteCompas
//     alinea al compás, debeResync marca el retraso muerto), el motor
//     declara mirada 1.2 s, los carriles separados (cofre 8px · radio
//     sm:bottom-14 · orbe 104px) y la tarjeta del oído con su himno;
//     viva — la píldora sirve data-vg-letra, el cancionero y el carril
//     del orbe en el HTML) · BD intocada (1877 cables · 9 hechos, un
//     solo escritor).
// Herencia v298.0 LA FOTOTECA DEL PLANETA y toda la crónica. Guards v167 intactos.
// v302.0 EL MUNDO RESPIRA — la cola viva del oído (v300) se sirve: el
//         ambiente del mundo con la radio APAGADA. La v299 le dio voz al
//         mundo mientras la Radio suena (setPulsoMundo); esta ronda le da
//         ALIENTO cuando la radio descansa — la sala nunca vuelve a estar
//         muerta. NUEVO src/lib/ambiente-mundo.ts (Web Audio, cero assets,
//         cero copyright — la ley de la casa):
// (1) LO QUE SUENA: un drone grave que sigue la tensión real del planeta
//     (D2 + quinta con deriva lenta, el filtro se abre con getTension —
//     hermano del pulso v299), un ALIENTO de ruido marrón filtrado que
//     entra y sale lento (~14 s, el mundo inhalando/exhalando), un LATIDO
//     distante cuya frecuencia crece con la tensión (siguienteLatido puro:
//     calma ~30 s → mundo ardiendo ~10 s, deriva humana ±25%) y una SEÑAL
//     lejana (campana FM en Re6 — la marca de un cable que llega,
//     siguienteSenal: 45 s → 20 s). El carácter del mundo tiene lengua
//     propia: dormido · respira · late · arde (caracterMundo puro).
// (2) LAS LEYES DEL MOTOR: CANDADO DE GESTO (el AudioContext nace solo
//     dentro del clic del botón MUNDO, o al primer gesto si el Dueño lo
//     dejó querido — resumeAmbienteSiQuerido, la ley v217 del autoplay);
//     CESIÓN A LA RADIO (si la obra suena, el mundo se aparta con fade y
//     queda «en-espera»; cuando la radio descansa, el mundo vuelve si el
//     Dueño lo dejó — el mundo JAMÁS pisa la obra); SIN RÁFAGAS (lección
//     v299: el latido y la señal no acumulan deuda — el próximo golpe se
//     cuenta desde AHORA, el mundo late tarde, nunca ametralla); estado
//     honesto consultable (apagado · en-espera · vivo) con suscripción.
// (3) LA PÍLDORA Y EL 4.º MODO: botón MUNDO (icono Waves, data-vg-mundo)
//     en la fila de la radio — cyan cuando vive (el color de la familia
//     ambiente de la casa), con parpadeo suave; y el 4.º modo EL MUNDO
//     RESPIRA junto a CINE/ESCENA/SESIÓN en el panel expandido, con el
//     estado honesto (· ON · · EN ESPERA) y toasts que dicen la verdad.
//     Persistencia propia vg_ambiente_v302. La esquina respira sin pisar
//     a nadie: los carriles de la v299 intactos.
// QA: tsc 0 TOTAL · eslint 0 · build EXIT 0 (○ en la tabla) ·
//     health v302.0 db up · pruebas 230/230 (+2 EL MUNDO RESPIRA:
//     estática — el motor con sus helpers puros censados (caracterMundo,
//     intensidadAmbiente, siguienteLatido, siguienteSenal), el candado de
//     gesto (resumeAmbienteSiQuerido + persistencia vg_ambiente_v302), la
//     cesión a la radio (isMusicPlaying + subscribeMusic), el sin-ráfagas
//     de la lección v299, la píldora con su botón data-vg-mundo y el
//     4.º modo; viva — el home canta EL MUNDO RESPIRA v302.0 y el health
//     lo respira) · BD intocada (1877 cables · 9 hechos, un solo
//     escritor).
// Herencia v301.0 LA BIBLIOTECA OSCURA y toda la crónica. Guards v167 intactos.
// v303.0 LA PLANTILLA COMPLETA — la expansión del módulo EMPLEOS (la mina
//         primera de la cola del almacén en cuatro «Queda»s seguidas): la
//         sala de juego ya existía (pestaña del aparato desde la v85) —
//         esta ronda la EXPANDE, la ACTUALIZA y la DESARROLLA (la directiva
//         del autociclo: «ve a cada módulo y expándelo»):
// (1) CUATRO OFICINAS NUEVAS (4 → 8 departamentos, 24 → 48 tareas reales):
//     LOGÍSTICA (Táctica, 2.1ⓒ/min — convoys, stocks, el invierno),
//     TRANSMISIONES (Geografía, 2.2 — repetidores, jamming, el espectro),
//     CONTRAINTELIGENCIA (Análisis, 2.7 — desertores, filtraciones,
//     desinformación) y PRENSA DE GUERRA (Diplomacia, 2.2 — partes,
//     corresponsales, el frente que todos ven).
// (2) VACANTES DE RRHH (cura estructural): la entrevista ya no entrega la
//     PRIMERA oficina de la aptitud ganada (los nuevos eran inalcanzables
//     — find d.apt === mejor) — ahora la aptitud abre el selector de
//     VACANTES (VacantesChooser) con TODAS las oficinas de esa aptitud y
//     el operador elige la suya; si solo hay una, entra directo.
// (3) EL CONTRATO DE LA SEMANA: encargo determinista por (oficina,
//     semana ISO — weekKeyOf, la fórmula probada de retention v58) que
//     comparte TODA la plantilla: N turnos con M perfectos → bono
//     300..700ⓒ; helpers PUROS probados (contratoDeSemana, claveContrato,
//     8 títulos de encargo), progreso en EmpleosState (4 campos nuevos,
//     retrocompatible por el spread de loadEmpleos), tarjeta propia en el
//     panel (data-vg-contrato) con barra de progreso y cobro idempotente,
//     fila en la sala 3D con acción «cobrar bono».
// (4) LA ESCALA DE CARRERA SUBE: +2 rangos (SUBDIRECTOR 2200 XP ×2.8 ·
//     MARISCAL DE LA CASA 3400 XP ×3.6) — 7 escalones.
// QA: tsc 0 TOTAL · eslint 0 · build EXIT 0 (○ en la tabla) ·
//     health v303.0 db up · pruebas 232/232 (+2 LA PLANTILLA COMPLETA:
//     estática — las 8 oficinas censadas con sus 48 tareas (56 q: = 8 de
//     entrevista + 48 de turno), los 7 rangos ascendentes, los helpers
//     puros del contrato (weekKeyOf/contratoDeSemana/claveContrato + 8
//     títulos), los 4 campos de estado retrocompatibles, el selector de
//     vacantes y la tarjeta del contrato en el panel; viva — el home canta
//     LA PLANTILLA COMPLETA v303.0 y el health la firma) · BD intocada
//     (1877 cables · 9 hechos, un solo escritor).
// Herencia v302.0 EL MUNDO RESPIRA y toda la crónica. Guards v167 intactos.
// v304.0 LA MANO DE LA FORTUNA — la expansión del módulo FORTUNA (la mina
//         primera de la «Queda» v303; como con empleos, la medición la
//         corrigió: no hay fortuna-data.ts, la mina es fortuna.ts, el motor
//         de recompensas de la v84 que paga TODOS los premios de la casa).
//         Esta ronda le pone LA MANO ENCIMA (todo aditivo, la v84 sigue
//         girando igual cuando no hay mano):
// (1) LA HORA DORADA — la hora de suerte del día, DETERMINISTA por fecha
//     UTC (seed FNV-1a: la casa entera comparte la misma hora): durante
//     ella todo pago elegible gana ×1.5 adicional; helpers puros probados
//     (horaDorada acepta Date, MULT_HORA_DORADA).
// (2) LA LÁSTIMA DE LA CASA (pity) — la racha de pagos secos calienta la
//     ruleta: a partir de 35 pagos sin golpe la probabilidad sube +0.01
//     por pago seco hasta el techo 0.5 (probGolpe puro: base 0.14, la
//     histórica de la v84); las tres puertas ×2/×3/×5 escalan juntas.
// (3) EL LIBRO DE LA FORTUNA — la memoria persistente de la suerte
//     (vg_fortuna_v304, try/catch: el libro jamás tumba el pago): racha
//     seca, golpes ×2/×3/×5, extra total regalado y el mayor golpe; el
//     gancho de addCoins escribe (registrarFortuna / registrarPagoSeco)
//     y la TIENDA lo muestra (tarjeta data-vg-libro-fortuna con la hora
//     dorada de hoy, el calor de la ruleta y el botín histórico).
// (4) EL RESULTADO HONESTO — FortunaResultado gana elegible (los
//     consumidores viejos no lo leen): el game-store distingue el pago
//     elegible seco del monto menor; el motivo compuesto cuenta la
//     verdad completa («GOLPE DE FORTUNA ×3 · LA HORA DORADA ×1.5»).
// QA: tsc 0 TOTAL · eslint 0 · build EXIT 0 · health v304.0 db up ·
//     pruebas 234/234 (+2 LA MANO DE LA FORTUNA: estática — la hora
//     dorada determinista, la lástima con su escalera y techo, el libro
//     persistente, el gancho del game-store y la tarjeta de la tienda;
//     viva — el home canta LA MANO DE LA FORTUNA v304.0 y el health la
//     firma) · BD intocada (1877 cables · 9 hechos, un solo escritor).
// Herencia v303.0 LA PLANTILLA COMPLETA y toda la crónica. Guards v167 intactos.
// v305.0 LA AUDITORÍA DE ACERO — el mandato del Dueño: «Actúen como un
//         equipo élite de ingenieros… auditen todo el proyecto, detecten
//         errores, mejoren el rendimiento… NO eliminen funciones, NO
//         destruyan código; si una mejora es arriesgada, documentenla sin
//         aplicarla». La auditoría midió TODO el árbol (tsc strict, eslint
//         completo — nunca antes corrido a fondo: solo los ficheros
//         tocados de cada ronda —, fugas de memoria, SSR, XSS, refs en
//         render, escapes de tipo) y pagó la primera tanda:
// (1) ERRORES CORREGIDOS (5 ficheros, eslint errors 26 → 19):
//     · signos-vitales: refs LEÍDAS Y ESCRITAS durante el render (pobl —
//       el delta de nacimientos nace ahora en el reloj, render puro) y el
//       reloj DOBLE absorbido en uno solo (el intervalo viejo seguía
//       corriendo junto al nuevo: la casa crecía al doble de pulso).
//     · experimental-panel: pose.current leído en el style del render —
//       el cursor grabbing es STATE (onDown/onUp lo escriben).
//     · centinela-panel: dos dependencias de useMemo con EXPRESIONES
//       complejas (reloj < 60 ? 0 : 1, Math.floor(reloj / 300)) —
//       precalculadas fuera, el compilador ya no renuncia.
//     · duelo-pvp: interface vacía extendiendo su supertipo (type alias).
//     · en-vivo-panel: el reloj de GRABACIÓN sobrevivía al desmontaje
//       (navegación a mitad de directo = interval huérfano) — cleanup de
//       desmontaje que respeta el stop del usuario.
// (2) TIPOBLINDAJE — coerciones ciegas reales 11 → 9: la guardia de hudTheme en
//     buyCosmetic (un id ajeno al catálogo ya no entra al persist forzado)
//     y el tema de la tienda con su tipo exacto. Los 4 accesos forzados a
//     las cookies del req en las rutas API (residuo de la migración Next 15,
//     camino de auth) DOCUMENTADOS SIN TOCAR — riesgo medio en la sesión.
// (3) LO QUE LA AUDITORÍA MEDICIÓN LIMPIO: CERO directivas de supresión de
//     tipos (ignora/espera-error/sin-revisar) en TODO el árbol; los 10 dangerouslySetInnerHTML
//     pasan TODOS por jsonLdSeguro() o CSS/script estático (sin XSS);
//     addEventListener y setInterval/clearInterval emparejados en los 124
//     ficheros client (los 7 sospechosos auditados uno a uno — todos
//     falsos positivos: dobles clears en una línea, refs de grabación y
//     el latido singleton deliberado de presence-ping).
// (4) EL BLINDAJE — la suite censa los anti-patrones (escapes de tipo ≤
//     9, cero ts-ignore) y los 5 ficheros reparados: la auditoría no es
//     una ronda, es una LEY — ningún escritor paralelo puede volver a
//     meter una coerción ciega o un ts-ignore sin que la suite lo grite.
// QA: tsc 0 TOTAL · eslint 19 errores→barridos los reparables de la ronda
//     (los 17 set-state-in-effect restantes y las 4 memorias del compilador
//     DOCUMENTADOS SIN APLICAR — tocan rutas de hidratación/arranque) ·
//     build EXIT 0 · health v305.0 db up · pruebas 236/236 (+2 LA
//     AUDITORÍA) · BD intocada (1877 cables · 9 hechos).
// Herencia v304.0 LA MANO DE LA FORTUNA y toda la crónica. Guards v167 intactos.
// v306.0 EL AIRE DEL PERMISO — la SEGUNDA cuchilla del mandato del Dueño
//         (auditar todo, detectar errores, documentar lo arriesgado sin
//         aplicarlo): la auditoría v305 documentó pendientes; esta ronda los
//         PAGA y caza un CONFLICTO P0 que nadie había visto:
// (1) EL P0 — LA CABECERA QUE ESTRANGULABA LA VOZ: la ciudadela v102 puso
//     «microphone=()» en Permissions-Policy (prohibir el micrófono A TODO EL
//     MUNDO) en la era sin voz; la v299 LA VOZ DE VANGUARD le dio al
//     operador la palabra y NADIE volvió a mirar la cabecera — el navegador
//     (Chrome/Edge) mata el getUserMedia con NotAllowedError ANTES de
//     mostrar el permiso: la tarjeta PEDIR PERMISO pedía algo que la casa
//     ya le había negado por escrito. Cura: microphone=(self) — la casa
//     confía en su propia sala y nadie externo habla con ella. Las demás
//     cabeceras de la v102 intactas (X-Frame-Options, nosniff, Referrer,
//     geolocation=(self), payment=()).
// (2) LAS 9 COERCIONES FINALES — CERO ley (la v305 documentó, esta ronda
//     aplica): las 4 rutas de sesión (agente, ugc, ugc/[id], contrib/[id])
//     tipadas con NextRequest — req.cookies NACE con la cookie, la
//     coerción ciega desaparece del camino de auth; el consejo usa la forma
//     ya tipada de extractJson (Record<string, unknown>) y el modelo
//     deliberador con su forma declarada (intervenciones/votos/decreto);
//     el prefijo webkitAudioContext de Safari por la puerta con unknown.
//     EL CENSO DE LA SUITE SE APRIETA: coerciones «≤ 9» → «CERO» — ninguna
//     coerción ciega puede volver a nacer en el árbol.
// (3) DOCUMENTADO SIN APLICAR (se mantiene del informe v305): los 17
//     set-state-in-effect (quirurgía de hidratación, una por ronda —
//     verificado: growth-share es el patrón #418 DELIBERADO) y las 4
//     memorias del compilador.
// QA: tsc 0 TOTAL · censo de coerciones 0 · eslint 0 errores en los 7
//     tocados · build EXIT 0 · health v306.0 db up · pruebas 238/238 (+2 LA
//     POLÍTICA DEL AIRE) · BD intocada (1877 cables · 9 hechos).
// Herencia v305.0 LA AUDITORÍA DE ACERO y toda la crónica. Guards v167 intactos.
// v307.0 LA LEY DE LA VELOCIDAD — la TERCERA cuchilla del mandato del Dueño
//         («mejoren el rendimiento… No se limiten a corregir: innoven»): la
//         casa tenía velocímetro (v238) y familia reunida (v244) pero NADIE
//         velaba la reunión — y la medición lo probó:
// (1) EL HALLAZGO MEDIDO: la ruta /vanguard2 importaba su motor de forma
//     ESTÁTICA — three.js viajaba en el grafo INICIAL de la ruta (chunk
//     ~720 KB con el núcleo completo, fuera del alcance del cacheGroup
//     «familia-tres» chunks:"async" de la v244): la casa pagaba DOS copias
//     del motor (la familia reunida 1.6 MB + esta suelta ~720 KB crudos).
//     Cura LA ISLA DEL UNIVERSO (mismo patrón de mundo-3d-vivo): grafo
//     asíncrono, el motor reúne con su familia, la copia duplicada muere.
// (2) EL PRIMER CENSO DE VELOCIDAD de la casa: portada 2.05 MB crudos de JS
//     inicial en 28 ficheros (react+router ~380 · catálogo de pestañas 471 ·
//     pila framer ~430 · i18n/editorial ~273 · polyfills 110 · catálogos de
//     juego 63 · pegamento de la app el resto) · 422 chunks perezosos
//     (12.1 MB totales, code-split sano) · sondeo en vivo honesto (presence
//     30 s · tensión 12 s · notis 180 s · cables 7 s · pulso 1 s VISIBLE).
// (3) LA LEY (el blindaje permanente): la suite censa el BUILD — los chunks
//     > 300 KB que llevan CÓDIGO del motor (marcador honesto
//     isPerspectiveCamera|isMesh) deben ser EXACTAMENTE UNO y llamarse
//     familia-tres: ninguna segunda copia del motor puede volver a nacer
//     sin que la suite lo grite. El ritual del lint COMPLETO (v305 pedía
//     «cada N rondas») corre en la apertura de la ronda: 19 errores, los
//     mismos documentados — CERO errores nuevos en el árbol.
// QA: tsc 0 TOTAL · eslint 0 errores (tocados) · build EXIT 0 · health
//     v307.0 db up · pruebas 240/240 (+2 LA LEY DE LA VELOCIDAD) · BD
//     intocada (1877 cables · 9 hechos).
// Herencia v306.0 EL AIRE DEL PERMISO y toda la crónica. Guards v167 intactos.
// v308.0 EL ESPEJO DEL NAVEGADOR — la CUARTA cuchilla del mandato del Dueño
//         (auditar todo, innovar, perfeccionar cada detalle): las tres cuchillas
//         anteriores midieron el CÓDIGO (acero/aire/velocidad) — esta mide lo que
//         el usuario vive: EL RENDER VIVO. Nadie había puesto la casa delante de
//         un espejo.
// (1) EL INSTRUMENTO NUEVO: scripts/auditoria-render-v308.sh — arranca la casa
//     de verdad (standalone, puerto 3496), la recorre con un navegador real
//     (6 salas: inicio y universo en escritorio, mercado, empleos, inicio y
//     vértigo en móvil 390×844) y censura por sala: errores de página, consola
//     y desborde horizontal (scrollWidth vs clientWidth). Cierre por PID
//     (ley v302: arranque+auditoría+cierre en UNA llamada). Instrumento
//     REPETIBLE: el espejo puede mirar a la casa cada N rondas.
// (2) EL VEREDICTO HONESTO: la casa viva está LIMPIA — cero errores de página
//     en las 6 salas, cero desbordes (1440 y 390 px), y UNA herida en la
//     consola del universo: THREE.Clock DEPRECADA («Please use THREE.Timer
//     instead») — 6 motores 3D (teatro-global, teatro-guerra, drone-strike,
//     hangar, zc3d y el motor del universo) usaban una API que three 0.185
//     marca muerta: cuando la quite, la casa entera en 3D se queda sin tiempo.
// (3) LA CURA — EL RELOJ PROPIO (src/lib/reloj-tres.ts): RelojTres, reloj
//     interno con la SEMÁNTICA EXACTA de THREE.Clock (primer getDelta = 0,
//     acumulación en elapsedTime, performance.now, nada recortado — el techo
//     0.05 lo sigue poniendo cada motor): los 6 motores dejan de depender de
//     una API muerta sin cambiar ni una línea de su comportamiento. La
//     advertencia muere en la consola del universo.
// (4) LA LEY (el blindaje permanente): la suite vela que la casa no construye
//     APIs deprecadas del motor — censo de CONSTRUCCIONES del reloj deprecado
//     EXACTAMENTE CERO en todo el árbol (el censo cuenta construcciones, no
//     menciones — esta crónica misma fue la QUINTA víctima del trap: la frase
//     que declaraba la ley llevaba el constructor literal y el censo la contó;
//     lección v306 elevada a ley de prosa: los informes no escriben código)
//     — y en el BUILD, la marca del reloj deprecado («use THREE.
//     Timer instead», string único del núcleo de three que sobrevive a la
//     minificación — MEDIDO: tree-shaking no la quita, three viaja entero en
//     su barrel) viaja en EXACTAMENTE UN chunk, la familia reunida v244: si
//     la casa volviera a pagar una segunda copia del motor, la marca aparecería
//     en DOS chunks y la suite lo gritaría. Segundo marcador independiente
//     del censo v307 (isPerspectiveCamera|isMesh).
// QA: tsc 0 TOTAL · eslint 0 errores (tocados) · build EXIT 0 · health
//     v308.0 db up · pruebas 242/242 (+2 EL ESPEJO DEL NAVEGADOR) · espejo
//     vivo: 6 salas limpias · BD intocada (1877 cables · 9 hechos).
// Herencia v307.0 LA LEY DE LA VELOCIDAD y toda la crónica. Guards v167 intactos.
// v309.0 LA PRIMERA QUIRURGÍA — el pago de la deuda documentada: de los 15
//         setState-en-efecto censados (v305/v307), la casa opera el PRIMERO
//         con QA visual propio — el riel de sección (v170): su puerta de
//         hidratación y su plegado persistente viven ahora en TIENDAS
//         EXTERNAS CANÓNICAS (useSyncExternalStore con server snapshot, la
//         forma que el propio lint y react.dev piden) en vez de efectos que
//         escriben estado: el HTML del server no miente (riel desplegado en
//         el SSR), React re-compara el snapshot al montar y re-renderea una
//         vez, y el plegado se lee por snapshot con suscripción. REGALO DE
//         LA QUIRURGÍA: el plegado ahora SYNCHRONIZA ENTRE PESTAÑAS (evento
//         storage de las otras + evento propio para la misma). La deuda baja
//         15 → 13. QA VISUAL PROPIO (la regla de la casa): SSR desplegado,
//         plegar→memoria→recarga→sobrevive→desplegar, fila cero de
//         favoritos con la basura filtrada (llave inválida ignorada),
//         consola limpia sin errores de hidratación, cero zombis.
//         growth-share queda INTOCABLE (patrón deliberado, lección v306).
// v309.0 (2) LA VALLA DEL ARCHIVO — la herida P0 de la ronda, cazada con
//         medición: la PODA v84 (ventana de 6 días, «la BD queda pequeña y
//         siempre reciente») cosechó 1600 cables en UN refresco (1877→422,
//         medido con testigo) cuando el refresco logró salir a red tras
//         semanas de candado/ bloqueo — y el archivo que las salas v261
//         (paginación) v262 (canal) v263 (creciente) v288/v289 (pulso) y el
//         sitemap v269 (piso 1800 puertas, «el archivo entero») declararon
//         PROFUNDO quedó hueco: la suite lo gritó (6 pruebas vivas caídas).
//         RECONSTRUCCIÓN con histogramas: el canon tenía 1800 cables con
//         fecha INTEGER (época) y 77 con fecha TEXT (SQL crudo) — en SQLite
//         TEXT es siempre mayor que INTEGER, así que la poda JAMÁS pudo
//         comerse los 77: eran inmortales; los 1600 cosechados eran los
//         INTEGER viejos. La contradicción era de ERAS: la poda v84 (archivo
//         pequeño) contra el archivo profundo de las salas v261+. CURA
//         ADITIVA (ninguna función eliminada): LA VALLA — la poda sigue
//         podando (ventana y exclusión de curadas intactas) pero NUNCA baja
//         del piso del archivo (PISO 1900 > 1800, la ley v269 con margen):
//         mide el excedente y cosecha SOLO ese excedente, los más viejos
//         primero, por ids exactos. Archivo sano: reciente Y profundo. El
//         archivo cosechado se RESTAURÓ del canon (git, 1877 · integridad
//         ok) — la cosecha había sido un efecto de las visitas del QA, no
//         del tráfico real.
// QA: tsc 0 TOTAL · eslint 0 errores (tocados) · censo 15 → 13 · build
//     EXIT 0 · health v309.0 db up · pruebas 245/245 (+3 LA PRIMERA
//     QUIRURGÍA ×2 + LA VALLA DEL ARCHIVO) · BD intocada (1877 cables ·
//     9 hechos, testigo ANTES/DESPUÉS con la valla viva).
// Herencia v308.0 EL ESPEJO DEL NAVEGADOR y toda la crónica. Guards v167 intactos.
// v310.0 LA SEGUNDA QUIRURGÍA — la deuda sigue pagándose (13 → 12): el
//         paciente es la puerta de rehidratación del BONO DIARIO (v135, la
//         cura de la carrera #418): su espera del REHIDRATADOR v132 vivía en
//         un efecto que escribía estado — ahora vive en la TIENDA EXTERNA
//         que siempre fue: useSyncExternalStore lee la bandera de hidratación
//         del persist (booleano primitivo, estable) y se suscribe al aviso
//         de fin de hidratación — el patrón que los propios docs de zustand
//         piden. La tabla de decisiones de la v135 queda EXACTA (calco
//         verificado por hexdump): sin persist, ya hidratado o fallo →
//         hidratado (el bono no queda encerrado jamás); si falta, el aviso
//         del REHIDRATADOR despierta el snapshot; server snapshot falso — el
//         SSR jamás abre el bono. LECCIÓN DE LA RONDA: el trap del substring
//         (v307) volvió a morder a tres lectores seguidos sobre la MISMA
//         línea (`const [h…` sin el corchete) — el hexdump volvió a ser la
//         única verdad: la casa estaba sana. Y el QA VISUAL cazó DOS
//         trampas del propio arnés antes de dar veredicto: la semilla del
//         store llevaba una versión vieja (el persist la descarta y miente)
//         y el detector de diálogo cazaba a la INTRO DEL CINE en vez del
//         bono — el detector ahora busca el título del bono por su nombre.
//         QA VISUAL: SSR mudo (cero diálogos) · operador que YA reclamó hoy
//         → el bono NO reaparece (la cura v135 preservada) · operador nuevo
//         → el bono ABRE tras la rehidratación y el aterrizaje (medido a los
//         15 s) · consola limpia sin errores de hidratación.
// v310.0 (2) LAS CIFRAS VIVAS — la segunda herida de la ronda, destapada
//         por el propio QA: con la red abierta, la casa ingesta cables en
//         cada refresco (+23 medidos en una ronda) y los conteos del archivo
//         RESPIRAN — pero 6 pruebas vivas de la suite congelaban cifras de
//         un momento de la BD (una tarjeta medía 307, un chip 173, una
//         paginación 5 páginas): pasaron durante semanas SOLO porque la red
//         del sandbox estaba bloqueada y el archivo no respiraba. LA LEY
//         VIVA: las cifras del archivo se LEEN del servidor vivo y se
//         verifica su SANIDAD Y SU DERIVACIÓN — cada citado aportó ≥ 1
//         titular, la paginación obedece a la count real (techo peso/40),
//         el noscript discrepa jamás de su línea, y las dos salas (el chip
//         del canal y la sala del teatro) miden el MISMO archivo y se ponen
//         de acuerdo. Los umbrales congelados (≥ 1800 puertas del sitemap,
//         piso 1900 de la valla) quedan: son LEYES de la casa, no alientos.
// QA: tsc 0 TOTAL · eslint 0 errores (tocados) · censo 13 → 12 · build
//     EXIT 0 · health v310.0 db up · pruebas 247/247 (+2 LA SEGUNDA
//     QUIRURGÍA) · BD intocada (1877 cables · 9 hechos, valla viva).
// Herencia v309.0 LA PRIMERA QUIRURGÍA y toda la crónica. Guards v167 intactos.
// v311.0 LA TERCERA QUIRURGÍA — la deuda sigue pagándose (12 → 11): el
//         paciente es el corte de la VOZ DEL PARTE en el CRONOATLAS
//         (v118/v119, el panel de la máquina del tiempo): al cambiar de día
//         el parte se calla y el aviso del botón vuelve a «Escuchar» — esa
//         cura vivía en un efecto que escribía estado. HOY LA PUREZA SE
//         DIVIDE, la forma canónica que react.dev prescribe cuando un valor
//         cambia y el estado debe volver a cero («quizá no necesitas un
//         efecto»): el corte del AUDIO es un efecto secundario legítimo y
//         permanece en un efecto que ya NO escribe estado; el reset del
//         AVISO se ajusta DURANTE EL RENDER — el componente guarda el día
//         previo que ya vio y, si el día cambió, corrige su propio estado
//         en el render en curso: React descarta ese render y re-renderea
//         una vez antes de pintar, sin cascada y sin efecto escritor. El
//         contrato de la lib de voz («cambiar de día la corta») queda
//         EXACTO, y el reproductor con sus seis focos de cambio de día
//         queda intocado (la centralización del corte en las transiciones
//         se DESCARTÓ tras el análisis de dependencias: seis focos, dos de
//         ellos dentro del latido del autoplay — un corte descentralizado
//         era una cura con seis puntos de fallo). SEGUNDA HERRAMIENTA DE
//         LA CASA: las dos cirugías anteriores (el riel de sección en la
//         v309, el bono diario en la v310) usaron la TIENDA EXTERNA
//         canónica porque eran puertas de hidratación; esta tercera estrena
//         el AJUSTE DURANTE EL RENDER para los reseteos de estado que no lo
//         son — cada paciente recibe la forma que su enfermedad pide, no la
//         única que la casa sabe.
// v311.0 (2) LA MEDICIÓN HONESTA — la higiene del linter: el censo del
//         árbol completo arrojaba 4385 problemas (35 errores) y ahogaba la
//         señal: dos territorios SIN ignorar contaminaban la medida — el
//         scratch de QA (artefactos minificados que un arnés dejó en la
//         casa, fuera del git, 4350 avisos de ruido) y el ARCHIVO CONGELADO
//         del legado v69 (código histórico que NADIE importa; su lint es
//         arqueología, no señal). Ambos entran en la lista de ignorados del
//         linter con su crónica: NINGUNA función eliminada, NINGÚN código
//         vivo tocado — solo se acota el alcance para que el baseline del
//         árbol vuelva a ser comparable entre rondas. Baseline honesto
//         nuevo: 15 errores (11 de efecto-escritor + 4 memorias) y los
//         avisos del código vivo.
// QA: tsc 0 TOTAL · eslint 0 errores (tocados) · censo 12 → 11 · build
//     EXIT 0 · health v311.0 db up · pruebas 249/249 (+2 LA TERCERA
//     QUIRURGÍA) · BD intocada (1877 cables · 9 hechos, testigo
//     ANTES/DESPUÉS) · QA visual propio: el CRONOATLAS navega días con la
//     consola limpia y sin bucles de render (el riesgo propio del ajuste
//     durante el render, medido y despejado).
// Herencia v310.0 LA SEGUNDA QUIRURGÍA y toda la crónica. Guards v167 intactos.
// v312.0 LA CUARTA QUIRURGÍA — la deuda sigue pagándose (11 → 9): esta vez
//         DOS heridas en UN solo paciente, la CÁMARA DE CONSECUENCIAS
//         (v135 NEXUS-HYPNOS, el efecto mariposa junto a cada cable). La
//         primera: el reset de los CONTROLES al abrir un cable (el tag
//         táctico decide escenario, primera perturbación, dosis 3 y
//         horizonte 180) vivía en un efecto que escribía estado. La
//         segunda: el REINICIO de la proyección (paso a día 0, o salto al
//         final con movimiento reducido) también se escribía sincrónicamente
//         dentro de su efecto. Ambas curadas con la SEGUNDA HERRAMIENTA de
//         la casa (el ajuste durante el render, la forma canónica de
//         react.dev): el cable ya visto se guarda y, si cambia, corrige sus
//         controles en el render en curso — React descarta ese render y
//         re-renderea una vez antes de pintar; igual el reinicio, que
//         compara el resultado y el gusto de movimiento reducido ya vistos.
//         El RELOJ que avanza la proyección día a día es un efecto
//         secundario legítimo y queda en un efecto que ya no escribe estado
//         sincrónicamente: solo programa el intervalo. Comportamiento
//         EXACTO medido en vivo: abrir un cable arranca limpio por el tag,
//         tocar dosis u horizonte reinicia la proyección ante los ojos, el
//         veredicto y su Monte Carlo llegan al final, Escape cierra,
//         reabrir OTRO cable no arrastra el paso anterior.
// QA: tsc 0 TOTAL · eslint 0 (paciente) · censo 11 → 9 (dos en una ronda)
//     · build EXIT 0 · health v312.0 db up · pruebas 251/251 (+2 LA CUARTA
//     QUIRURGÍA) · arnés visual propio sobre el BUILD NUEVO: reloj vivo
//     (26 → 56), reinicio medido al instante tras la dosis (día 1 venía de
//     crecer hacia 50+), veredicto pintado con Monte Carlo, reapertura sin
//     arrastre (día 1 tras un final en 090), Escape honesto, consola limpia,
//     sin desbordes 1440/390, cero zombis.
// Herencia v311.0 LA TERCERA QUIRURGÍA y toda la crónica. Guards v167 intactos.
// v313.0 LA ESCUELA QUE RESPIRA — la primera ronda de EXPANSIÓN del autociclo
//         (el mandato del Dueño: CREAR · EXPANDIR · PERFECCIONAR · INNOVAR ·
//         CONECTAR) y el pago de la cola expansiva documentada desde la v285:
//         estrategia-data, la escuela del mando. (1) EL CURRÍCULO SE DOBLA:
//         8 doctrinas en DOS ciclos cerrados de contra-doctrina (el segundo
//         ciclo nuevo: Diente de Sierra ↔ Coraza de Sal, Jinete Fantasma ↔
//         Cámara Lenta), 10 wargames con regla especial (invierno, submarino,
//         órbita, urbano, silo), 10 lecciones del aula, 10 leyendas. (2) LA
//         ESCUELA RESPIRA: rotación por envoltura determinista por fecha —
//         cada día tocan 6 de 10 wargames y 4 de 10 lecciones; una clase
//         distinta cada día sin tocar el orden de los originales. (3) EL FIN
//         DEL CARTEL (la ley v216 dentro de la propia casa): la fila «TU ·
//         operador de Vanguard» del ranking — antes un «¿?» decorativo con
//         «gana wargames y sube a la tabla» — sube a la tabla con las
//         victorias REALES de conquista del operador (conquestWins del
//         game-store, selector canónico) y el PUESTO que esas victorias le
//         dan entre las leyendas, con su sello «real»; el campo eres?: true,
//         declarado desde la v92 y jamás usado, por fin trabaja.
// QA: tsc 0 TOTAL (tras regenerar el cliente Prisma del sandbox reciclado,
//     la herida v216) · eslint 0 (tocados) · build EXIT 0 · health v313.0 db
//     up · pruebas 253/253 (+2 LA ESCUELA QUE RESPIRA) · arnés visual propio
//     sobre el BUILD NUEVO: escuela monta con 8 doctrinas, 6 de 10 wargames
//     en mesa, 4 de 10 lecciones, TU honesto con 0 V de novato; el mismo
//     arnés siembra conquestWins=215 en el persist y TU CORONA la tabla con
//     215 V y puesto 1 — el cableado real, demostrado en vivo; consola
//     limpia, sin desbordes 1440/390, cero zombis.
// Herencia v312.0 LA CUARTA QUIRURGÍA y toda la crónica. Guards v167 intactos.
// v314.0 LA MESA VIVA — etapa 1 de la idea anotada por el arnés de la v313:
//         los wargames de la escuela eran FICHAS, no juegos. Hoy la mesa
//         responde: el botón «jugar esta mesa» abre el wargame POR
//         DECISIONES — el operador elige la jugada de cada turno entre tres
//         (asalto frontal, flanqueo, presión de artillería, reagrupar,
//         señuelo — el arsenal del mando) y el MOTOR DETERMINISTA
//         (wargame-motor.ts, cero Math.random: la misma partida con las
//         mismas jugadas reproduce el mismo curso — demostrado con
//         partidas gemelas) mueve moral, reserva y objetivos, narra la
//         bitácora turno a turno y deja que la REGLA ESPECIAL de la mesa
//         dispare (1 de cada 4 turnos tuerce el curso, narrado con el texto
//         real de la regla). Al cierre: veredicto frente a los objetivos y
//         BOTÍN HONESTO por la tienda del juego (addCoins/addXp — solo en el
//         handler de la jugada final, cero escrituras de estado en efectos,
//         censo estable); el asalto a destajo pierde, el mando mixto gana
//         (medido: 80/100 objetivo con estrategia mixta, botín 50 mon◉/30 XP;
//         siempre-asalto = derrota con botín de consuelo). Diálogo portal
//         (la cura del ancla robada de la v135), Escape honesto, móvil ok.
// QA: tsc 0 TOTAL · eslint 0 (tocados) · determinismo probado por tsx
//     (gemelas idénticas, estrategias distintas → cursos distintos, mesa
//     ganable con mando mixto) · build EXIT 0 · health v314.0 db up ·
//     pruebas 255/255 (+2 LA MESA VIVA) · arnés visual propio sobre el BUILD
//     NUEVO: mesa abre con 3 jugadas y 8 turnos, jugada responde (bitácora
//     crece, turno avanza), partida completa jugada hasta el veredicto con
//     botín cobrado en el persist (coins verificado ANTES/DESPUÉS), Escape
//     cierra, consola limpia, sin desbordes 1440/390, cero zombis.
// Herencia v313.0 LA ESCUELA QUE RESPIRA y toda la crónica. Guards v167 intactos.
// v315.0 LA MESA CON MEMORIA — etapa 2 de LA MESA VIVA (la idea anotada por
//         el arnés en la v314): la mesa de la escuela ahora RECUERDA.
//         (1) CONTADORES PROPIOS (la ley de contadores honestos: jamás cruzar
//         conquestWins): wargameStats en la tienda canónica — partidas,
//         ganadas, racha actual, mejor racha y mejor objetivo (0-100); la
//         derrota corta la racha y enseña, la victoria la alarga.
//         (2) HISTORIAL REVIVIBLE: las últimas 8 partidas guardan sus
//         jugadas EXACTAS por turno (ids) y la dificultad GUARDADA — la
//         v313 re-tira la dificultad cada día y sin ella el replay no sería
//         exacto; escenarioPorId(id, dificultad) resuelve la mesa original
//         aunque hoy no toque en clase (la rotación por envoltura v313).
//         (3) EL REVIVIR (ReplayMesa, portal z-96): el determinismo del
//         motor hace el replay gratis — el curso se re-juega turno a turno
//         con las mismas decisiones y el veredicto se compara contra el
//         original («replay EXACTO» o confesión honesta de desvío si el
//         currículo cambió; fallo honesto si el arsenal cambió). EL REPLAY
//         ES CINE, NO ECONOMÍA: cero addCoins/addXp — la mesa solo se paga
//         una vez, sello visible.
//         (4) TABLERO DE MEJORES PARTIDAS (top 3 por objetivo azul) con su
//         botón revivir en la ficha del wargame + MEMORIA DEL OPERADOR
//         (4 contadores) + la fila «TU MEMORIA DE LA MESA» en la sala 3D —
//         la escuela entera refleja tu récord real, cero carteles.
//         (5) LA MEMORIA VIVE EN LA TIENDA CANÓNICA: persiste, viaja con
//         exportProgress y se graba SOLO en el handler de la jugada final
//         (cero escrituras de estado en efectos — censo estable).
// QA: tsc 0 TOTAL · eslint 0 (tocados) · censo estable · build EXIT 0 ·
//     health v315.0 db up · pruebas 257/257 (+2 LA MESA CON MEMORIA) ·
//     arnés visual propio sobre el BUILD NUEVO: memoria en ceros como
//     novato, partida completa jugada → memoria 1/1 con racha 1, tablero
//     con la partida y REVIVIR que re-juega el curso al exacto
//     (objetivo idéntico, sello replay EXACTO), consola limpia, sin
//     desbordes 1440/390, cero zombis.
// Herencia v314.0 LA MESA VIVA y toda la crónica. Guards v167 intactos.
// v316.0 LA ESCUELA DE INSIGNIAS — etapa 3 de LA MESA VIVA (la idea anotada
//         en la v315): la memoria de la mesa alimenta al CHECKER CANÓNICO de
//         logros — jugar la escuela ahora caza insignias.
//         (1) LAS 4 SEÑALES: wargameJugadas, wargameGanadas, wargameMejorRacha
//         y wargameMejorObjetivo entran al AchievementState y al snapshot del
//         checker (checkAchievements) desde wargameStats de la tienda.
//         (2) LAS 6 INSIGNIAS (categoría ESCUELA nueva en el catálogo):
//         ACH-WGM-1 (alumno de la mesa, jugar 1), ACH-WGM-WIN-1 (primera
//         victoria), ACH-WGM-OBJ-80 (objetivo dominante 80+), ACH-WGM-STREAK-3
//         (racha de la escuela), ACH-WGM-WIN-5 (mando de la escuela) y
//         ACH-WGM-OBJ-100 (LA MESA PERFECTA, 100/100, legendaria).
//         (3) EL BLOQUE ESCUELA en CABLEADO_BLOQUES (la ley v267: el mapa vive
//         en la fuente, con cruce honesto — cada pareja campo→insignia real)
//         y el panel de logros sirve la nueva categoría.
//         (4) EL CORONA COMPUESTO: ACH-LOGROS-100 «EL 1%» ya no escribe el 99
//         a mano — check/progress/descripción derivan de ACHIEVEMENTS.length
//         (el objetivo supremo vuelve a ser exacto: «todos los demás»), y la
//         vitrina /objetivos compone sus 100 (H1, cuerpo, JSON-LD y el mapa
//         de caza) de la fuente — cero números a mano que envejecen.
//         (5) LA CONEXIÓN: recordWargame llama a checkAchievements() al
//         cerrar la partida (la misma ley de recordConquestWin) — cero
//         escrituras de estado en efectos, censo estable; y la escuela
//         muestra su caza: «insignias de la escuela: X de 6» compuesto de la
//         fuente en la ficha.
// QA: tsc 0 TOTAL · eslint 0 (tocados) · censo estable · build EXIT 0 ·
//     health v316.0 db up · pruebas 259/259 (+2 LAS INSIGNIAS DE LA ESCUELA;
//     rodillo: 60 aserciones a v316.0 + el corona compuesto + la vitrina sin
//     «100» a mano) · arnés visual propio sobre el BUILD NUEVO: partida
//     completa → insignias cazadas en el persist (unlockedAchievements con
//     ACH-WGM-*) · consola limpia · sin desbordes 1440/390 · cero zombis.
// Herencia v315.0 LA MESA CON MEMORIA y toda la crónica. Guards v167 intactos.
// v317.0 LA MESA EN LA PORTADA — etapa 4 de LA MESA VIVA (la idea anotada
//         en la v316): la escuela entra al FEED del home — la última partida
//         vive en la portada del aparato y ordena su propio revivir.
//         (1) LA TARJETA «LA MESA»: la última partida de wargameHistorial
//         (fuente canónica, la tienda) entra al algoritmo PARA TI como un
//         tipo propio ("mesa") — título, veredicto con barras del frente,
//         botín cobrado, racha viva y fecha. Una sola tarjeta (la ÚLTIMA):
//         el feed jamás será una granja de replays; el tablero completo
//         vive en la escuela.
//         (2) EL REVIVIR DESDE LA PORTADA: el botón REVIVIR LA MESA
//         navega a la escuela (vanguard:navigate) y despacha
//         vg:mesa-revivir con la llave (fecha) — reintentos por el montaje
//         perezoso del panel; la mesa busca la partida en SU fuente
//         (historial por fecha, cero payload de fe en el evento) y abre el
//         replay determinista existente (v315). Contrato por eventos: los
//         módulos se hablan por llaves, la tienda manda la verdad.
//         (3) EL ALGORITMO APRENDE: tipo "mesa" en TipoFeed con base de
//         productor (1.2, la clase de los pulsos — es contenido que
//         VANGUARD produjo con tu partida) y su razón honesta «TU ÚLTIMA
//         PARTIDA EN LA ESCUELA»; etiqueta LA MESA en el algoritmo y el
//         chip del feed; la fila «LA MESA» en la paridad 3D del foryou con
//         su acción «revivir la mesa» (el mismo contrato).
//         (4) EL LISTENER EN LA ESCUELA: estrategia-panel escucha
//         vg:mesa-revivir (el patrón legal v168 — evento→setState, cero
//         escrituras en montaje, censo estable 9+4) y abre el ReplayMesa
//         v315 si la partida existe en la tienda.
// QA: tsc 0 TOTAL · eslint 0 (tocados) · censo estable 9+4 · build EXIT 0 ·
//     health v317.0 db up · pruebas 261/261 (+2 LA MESA EN LA PORTADA;
//     rodillo a v317.0) · arnés visual propio sobre el BUILD NUEVO:
//     partida real jugada → la tarjeta LA MESA en PARA TI con su veredicto
//     → REVIVIR LA MESA desde la portada → el replay determinista abre en
//     la escuela (misma partida, mismo objetivo) · Escape cierra · consola
//     limpia · sin desbordes 1440/390 · cero zombis.
// Herencia v316.0 LA ESCUELA DE INSIGNIAS y toda la crónica. Guards v167 intactos.
// v321.0 LA PANTALLA EN EL ANILLO — quinta expansión del autociclo: el canal
//         brief (canalbrief-data, v92 — la última pieza de la cola expansiva
//         documentada) se dobla y respira con el anillo de la escuela.
//         (1) EL DOBLEZ: 4 series (entran OJO DEL MUNDO, institucional, y
//         SALA DE MÁQUINAS, técnica — el canal ya no son dos voces), 12 temas
//         (drones, guerra naval, contratistas, economía de guerra, HUMINT y
//         el terreno — las seis clases que el briefing en vídeo debía),
//         16 voces del cinturón y 14 réplicas nuevas.
//         (2) EL ANILLO LLEGA AL CANAL: EL EPISODIO DEL DÍA — girar() — la
//         rotación por envoltura exportada — sirve a su CUARTO consumidor
//         (mando v313, instituto v318, red v320, canal v321): un episodio
//         lleva la pantalla cada día (día del año % 6), dos días seguidos
//         jamás repiten el destacado y al duodécimo día los doce temas han
//         pasado por la portada. Cero copias del patrón: se importa.
//         (3) EL PANEL DICE LA VERDAD: franja destacada tocable (abre el
//         episodio del anillo), la ley declarada al lector, la serie en el
//         reproductor y en las miniaturas — la pantalla sabe quién habla.
// QA: tsc 0 TOTAL · eslint 0 (tocados) · censo ESTABLE 9+4 · build EXIT 0 ·
//     health v321.0 db up · pruebas 269/269 (+2 LA PANTALLA EN EL ANILLO;
//     rodillo a v321.0) · arnés visual propio (qa-visual-v321, compacto —
//     lección v320): franja del destacado con nombre y ley del anillo en
//     página, serie nueva en pantalla, sin desbordes 1440/390 · consola
//     limpia · canon repo restaurado · cero zombis.
// Herencia v321.0 LA PANTALLA EN EL ANILLO y toda la crónica. Guards v167 intactos.
//
// v322.0 EL ADVERSARIO CON NOMBRE — sexta expansión del autociclo: el ciber
//         (v90, el mapa que no hace ruido) se dobla y respira con el anillo
//         de la escuela. (1) EL DOBLEZ: NACIONES 13→24 (Sudamérica, el
//         Caribe, África austral, Asia Central, Sudeste Asiático, Oceanía,
//         la Liga Hanseática y la Estación Ártica Aurora — que saluda al
//         sexto teatro del instituto v318), TIPOS 6→10 (cadena de suministro,
//         secuestro DNS, desvío BGP, wiper) y SECTORES 7→14 (telecom,
//         defensa, aviación, satélites, agua, industria OT, cripto).
//         (2) EL ADVERSARIO CON NOMBRE: CAMPANAS — doce operaciones con
//         nombre, alias, firma técnica y crónica propia; cada arco vivo nace
//         atribuido a una campaña y la UI declara la atribución como
//         ESTIMACIÓN (ley de distinguir hechos de estimaciones).
//         (3) EL ANILLO LLEGA AL CIBER: campanaDelDia() — girar() importada
//         desde estrategia-data, su QUINTO consumidor (mando v313, instituto
//         v318, red v320, canal v321, ciber v322): día del año % 12, una
//         muesca por fecha, dos días seguidos jamás repiten la campaña del
//         día. (4) EL PANEL DICE LA VERDAD: franja CAMPAÑA DEL DÍA con
//         crónica y sectores, contador honesto («en sombra» cuando no hay
//         arcos suyos), chip de atribución en el feed y fila propia en la
//         sala 3D.
// QA: tsc 0 TOTAL · eslint 0 (tocados) · censo ESTABLE 9+4 · build EXIT 0 ·
//     health v322.0 db up · pruebas 271/271 (+2 EL ADVERSARIO CON NOMBRE;
//     rodillo a v322.0) · arnés visual propio (qa-visual-v322, compacto —
//     lección v321: DOM preciso y retornos acotados): franja de la campaña
//     con nombre real y ley del anillo en página, chip de atribución en el
//     feed, sin desbordes 1440/390 · consola limpia · canon repo restaurado
//     · cero zombis.
//
// v323.0 LA CIRUGÍA DEL TRIBUNAL — séptima ronda del autociclo y PRIMERA
//         cirugía de la cola de deuda (el censo llevaba ESTABLE 9+4 desde
//         la v306: el expediente del Juicio Histórico era un efecto-escritor
//         — useState + useEffect(setSave(loadSave()))). (1) LA CIRUGÍA: el
//         expediente deja de ser estado de React nacido en un efecto y pasa
//         a ser TIENDA EXTERNA — useSyncExternalStore con suscriptor propio
//         (el patrón de la casa: music-player, quiz-peso, bitácora), evento
//         vg-tribunal-v13 para notificar el voto, guardarVoto() como única
//         puerta de escritura y getServerSnapshot que sirve el expediente
//         vacío en SSR e hidratación (sin mismatch: React re-rende después,
//         por diseño). (2) EL CENSO BAJA: 9+4 → 8+4 — la primera deuda que
//         el autociclo PAGA de verdad. (3) LA VERDAD EN PANTALLA: el voto
//         sigue cobrando mon/xp por la misma puerta (addCoins/addXp en el
//         handler del clic, ley v302) y el expediente revive en cada
//         recarga sin un solo efecto. SUITE: +2 pines (LA CIRUGÍA DEL
//         TRIBUNAL estático: useSyncExternalStore + suscriptor + evento +
//         guardarVoto + getServerSnapshot + CERO setSave en efecto — y vivo:
//         home + health v323) + rodillo a v323.0 (valores, mensajes
//         históricos intactos — ley v312). QA: tsc 0 · eslint 0 (tocados) ·
//         censo 8+4 (la deuda BAJÓ) · testigo antes del build · build EXIT 0
//         · pruebas 273/273 · arnés visual (qa-visual-v323): el tribunal
//         vota en vivo — click → toast → expediente actualizado por la
//         tienda (el roundtrip evento→re-render verificado ante el ojo) ·
//         canon repo restaurado · cero zombis.
//
// v324.0 EL ATLAS MIRA AL SUR — octava ronda del autociclo y QUINTA expansión
//         jugada por el patrón del anillo (v322 fue la sexta en datos: esta
//         dobla al ATLAS, la sala que pedía el dueño en la v121). (1) EL
//         CENSO POR FIRMA CANTÓ: Oceanía 2, África 10 — el atlas miraba al
//         norte. (2) EL SUR ENTRA EN EL MAPA: PAISES_ATLAS 66 → 84 (Ghana,
//         Costa de Marfil, Senegal, Camerún, Angola, Tanzania y Mozambique —
//         África +7; Papúa Nueva Guinea y Fiyi — Oceanía +2; Guatemala,
//         Panamá, República Dominicana y Bolivia — Centroamérica, Caribe y
//         los Andes +4; Uzbekistán, Myanmar y Sri Lanka — Asia meridional y
//         central +3; Serbia y Croacia — Balcanes +2), cada uno con capital,
//         zona IANA, moneda, gobierno, líder y su verdad estratégica.
//         PERSONAS_ATLAS 69 → 78: Faye, Samia, Traoré y Arévalo (el Sahel,
//         África oriental y el istmo entran en la mesa), Okonjo-Iweala y
//         Urquiza (OMC e Interpol: los organismos dejan de ser solo
//         occidentales), Charpentier (CRISPR), Adichie y Bonmatí (relatos y
//         balón). RUTAS_PODER 15 → 24: SUR ATLÁNTICO, SAHEL EN PIVOTE,
//         ÁFRICA ORIENTAL, COMERCIO Y DEUDA, MIGRACIÓN Y SEGURIDAD,
//         CORREDOR MIGRATORIO, REVOLUCIÓN DEL ARN, RELATOS DEL SIGLO,
//         BALÓN GLOBAL. (3) EL ANILLO LLEGA AL ATLAS — SEXTO consumidor:
//         paisDelDia() y figuraDelDia() con girar() + diaDelAnillo(); el
//         reloj del anillo se CENTRALIZA en estrategia-data y mueren las dos
//         copias privadas (canalbrief v321, ciber v322 — un solo reloj,
//         cero copias). (4) RÉCORDS DEL PLANETA: cinco superlativos
//         COMPUTADOS con reduce del catálogo (más poblado, más grande, más
//         denso, más pequeño, más vacío) — si el catálogo crece, los
//         récords se recalculan solos; nada duro, nada que se pudra.
//         (5) EL PANEL DICE LA VERDAD: franja PAÍS DEL DÍA con bandera,
//         hora local viva (el tick 1 Hz de la sala), dato estratégico y la
//         figura invitada; ley del anillo en pantalla; franja de récords
//         clicable a la ficha del país. El núcleo (búsqueda y relaciones)
//         hereda los 84 países sin tocar una línea. SUITE: +2 pines (EL
//         ATLAS MIRA AL SUR estático: censos 84/78/24 por firma, girar
//         importada, paisDelDia + figuraDelDia en el anillo, recordsDelPlaneta
//         computado, franja + ley + récords en panel — y vivo: home + health
//         v324) + rodillo a v324.0 (valores, mensajes históricos intactos —
//         ley v312). QA: tsc 0 · eslint 0 (tocados) · censo ESTABLE 8+4 ·
//         testigo antes del build · build EXIT 0 · pruebas 275/275 · arnés
//         visual (qa-visual-v324): ANILLO VERIFICADO en página — el país del
//         día predicho por la fórmula aparece en la franja con su hora local,
//         los récords del planeta en la vista PAÍSES, sin desbordes 1440/390
//         · canon repo restaurado · cero zombis.
//
// v325.0 LA SEGUNDA CIRUGÍA — novena ronda del autociclo y SEGUNDA cirugía
//         de la cola de deuda, la más profunda posible con la plantilla v323:
//         DOS víctimas del MISMO archivo mueren de una vez (lector-noticia,
//         el lector que la casa abre en todas las salas) — el censo baja
//         8+4 → 6+4, la mayor caída de una ronda. (1) EL MONTAJE DEL PORTAL
//         (v116, la lección de los ancestros con transform) deja de ser
//         estado nacido en un efecto (useState + useEffect(setMontado(true)))
//         y pasa a ser la hidratación ESCUCHADA: useSyncExternalStore con el
//         patrón useIsHydrated DOCUMENTADO por React — suscriptor que nada
//         escucha (la hidratación ES el evento), snapshot del cliente
//         verdadero, snapshot del servidor falso; React re-rende tras
//         hidratar, por diseño — los snapshots viven fuera del componente
//         para que su identidad sea estable. (2) LA DECISIÓN DEL INTRO GTA
//         (v174, la placa una vez por cable por sesión) deja de escribir
//         setState síncrono en el efecto y pasa a ajustarse EN RENDER con el
//         patrón documentado «Adjusting state when a prop changes»:
//         comparación POR ID (la identidad del objeto vive en los padres),
//         setState condicional, re-render inmediato por diseño; la memoria
//         de sesión (vg174-gta-ultimo) se marca igual que siempre, en el
//         instante de jugar la placa — y el único apagado sigue siendo
//         onFin, un handler (ley v302 por construcción). (3) CERO
//         comportamiento nuevo: portal tras hidratar, placa una vez por
//         sesión, tap = seguir leyendo — la misma sala ante el ojo, sin
//         estado que nazca escribiendo. SUITE: +2 pines (LA SEGUNDA CIRUGÍA
//         estático: cero setMontado en efecto, useSyncExternalStore con los
//         tres nombres, calcularIntro pura con la memoria de sesión, ajuste
//         en render por ID, onFin como única puerta de apagado, calma y
//         Escape intactos — y vivo: home + health v325) + rodillo a v325.0
//         (valores, mensajes históricos intactos — ley v312). QA: tsc 0 ·
//         eslint 0 en el tocado · censo 6+4 (la deuda VOLVIÓ a bajar) ·
//         testigo antes del build · build EXIT 0 · pruebas 277/277 · arnés
//         visual (qa-visual-v325): el lector abre en el espejo ante el ojo —
//         placa GTA una vez (memoria marcada), lector vivo tras ella,
//         cierre limpio, y la REAPERTURA sin placa (la memoria de sesión
//         manda) · sin desbordes 1440/390 · canon repo restaurado · cero
//         zombis.
// v326.0 EL ARSENAL SE PUEDE GIRAR — novena ronda del autociclo y la ronda
// EXPANSIVA del ritmo (v323 cirugía, v324 expansión, v325 cirugía → v326
// expansión): la cola expansiva anotada por la v322/v324 juega su SEGUNDA
// carta — arsenal-data, la fuente que la v283 vistió con 12 armas.
// (1) EL CATÁLOGO CRECE: 12 → 21 armas con ficha completa (función, impacto
//     con datos, ficha técnica y despiece de 6 piezas reales) — entran la
//     DEFENSA AÉREA que faltaba (MIM-104 Patriot, Iron Dome, S-400 Triumf,
//     FIM-92 Stinger) y la ARTILLERÍA DE COHETES (BM-21 Grad, ATACMS) junto
//     a NLAW, MQ-9 Reaper y Kornet 9M133. Fotos REALES de Wikimedia Commons:
//     títulos verificados contra la búsqueda de la API (list=search, títulos
//     exactos) y servidas por el endpoint estable Special:FilePath — si el
//     429/404 transitorio llega, el panel degrada a «foto en verificación»
//     (mecanismo pending(), honestidad por diseño). Reclamaciones marcadas
//     como tales («se reclama», «cifra del operador», «según reportes»).
// (2) EL ANILLO DE LA ESCUELA LLEGA A LA ARMERÍA — SÉPTIMO consumidor:
//     armaDelDia() gira por envoltura con girar() + diaDelAnillo() importadas
//     de estrategia-data (el reloj CENTRAL único — cero copias, ley v324).
//     Siete anillos: mando v313, instituto v318, red v320, canal v321,
//     ciber v322, atlas v324, armería v326 — un solo reloj.
// (3) EL CENSO POR CATEGORÍAS COMPUTADO: CATEGORIAS_ARSENAL (6 con color y
//     emoji) + CAT_DE (los 21 ids mapeados) + censoArsenal() que FILTRA el
//     catálogo real — si el arsenal crece, los chips se recalculan solos
//     (ley v322 aplicada al arsenal: nada duro que se pudra).
// (4) EL PANEL DICE LA VERDAD: franja ARMA DEL DÍA bajo la cabecera — el
//     nombre y su origen clicables (abren la ficha), la crónica en dos
//     líneas, los chips del censo con su color y la LEY DEL ANILLO en
//     pantalla; chip de categoría en el overlay de cada foto; arma del día
//     y censo viajan a la sala 3D con su acción propia «ver arma del día».
//     CERO efectos nuevos (ley v302 por construcción): el anillo vive en
//     useMemo puro, el clic es un handler.
// (5) LA VERDAD VIVA ACTUALIZADA: el título de la sala /armeria deja de
//     escribir «12» y lo lleva de la fuente (ARSENAL.length — la lección
//     v324: un número duro en una cadena miente en silencio); paleta Ctrl+K
//     y sitemap rodados a la verdad nueva; la sala server compone su línea
//     derivada sola (21 armas · 133 piezas · 10 orígenes · AK-47 → Kornet)
//     porque la v283 ya lo hizo derivado — el buen diseño anterior paga hoy.
// SUITE: +2 pines (EL ARSENAL SE PUEDE GIRAR estático: las 9 armas nuevas
//         con su id, 21 en el censo, fotos Special:FilePath, fichas completas,
//         el anillo con el reloj central importado, CAT_DE cubriendo los 21,
//         censoArsenal computado, franja en panel sin efectos, versión doble
//         aserción — y vivo: home + health v326 + /armeria sirviendo Kornet
//         y las 21) + rodillo a v326.0 (cuatro patrones, mensajes históricos
//         intactos — ley v312) + rodillos de pines v283 (el slice custodiado
//         se re-midió con la fuente real: 50.929 chars, borde < 70000; la
//         línea derivada SSR a 21 · 133 · Kornet · 10).
//     QA: tsc 0 TOTAL · eslint 0 en el tocado · censo canónico 6+4 (cero
//     deuda nueva — la franja no escribió un solo efecto) · testigo ANTES
//     del build (ley v316) · build EXIT 0 con el motor de la casa · doble
//     testigo post-build íntegro en ambas copias · health v326.0 db up ·
//     pruebas SUITE_EXIT=0 en UNA llamada (ley v302) · arnés visual
//     (scripts/qa-visual-v326.sh): el anillo de la armería verificado en
//     página — el día predice el arma y la franja lo cumple, el censo
//     computado a la vista, el clic abre la ficha del arma del día.
// v327.0 LA TERCERA CIRUGÍA — décima ronda del autociclo y TERCERA cirugía
// de la cola de deuda: DOS víctimas del MISMO archivo mueren de una vez
// (arquitecto-panel, la sala del taller) y el censo baja 6+4 → 4+4.
// (1) LA VÍCTIMA 1 — el telemetro neuronal: useState(null) + useEffect que
//     escribía setLectura al montar con un snapshot del pulso. La cura es el
//     bisturí v325 (la hidratación se ESCUCHA): useSyncExternalStore con
//     suscriptor que nada escucha, getServerSnapshot null («sondeando el
//     núcleo…» en SSR e hidratación, igual que servía) y getSnapshot
//     CACHEADO POR BUCKET del pulso (lecturaDelPulso: identidad estable
//     dentro del minuto — Object.is sin bucles de re-render). Mismo timing
//     ante el ojo, cero comportamiento nuevo.
// (2) LA VÍCTIMA 2 — el gate de widgets de la sala: useState(false) +
//     setVisto(true) en el efecto [era]. La cura es el patrón useIsHydrated
//     EXACTO: const visto = useIsHydrated() — el efecto queda SOLO con la
//     sincronización externa legítima (setEraGlobalArq + reanudarArquitecto,
//     el mundo exterior, no un estado local — la lección v323 del bus 3D).
// (3) EL BISTURÍ SE CENTRALIZA: useIsHydrated deja de ser local del lector
//     (v325) y vive UNA vez en lib/hidratacion (suscribirNada + SI_CLIENTE +
//     SI_SERVIDOR, identidad a nivel de módulo) — ley v324 (el patrón
//     compartido comparte hasta el reloj): el lector consume el compartido
//     y su copia local muere; las próximas víctimas (camaras-mundo,
//     enjambre-ojos) ya tienen la herramienta a mano.
//     SUITE: el pin v325 rodó con la verdad nueva (el lector CONSUME el
//     bisturí compartido, la copia local muerta, el módulo con los tres
//     nombres del patrón documentado) + +2 pines (LA TERCERA CIRUGÍA
//     estático: telemetro escuchado con cache por bucket, gate por
//     hidratación, cero setLectura/setVisto, sincronización externa
//     intacta, canvas y oyente 3D intactos, versión doble aserción — y
//     vivo: home + health v327) + rodillo a v327.0 (cuatro patrones,
//     mensajes históricos intactos — ley v312).
//     QA: tsc 0 TOTAL · eslint 0 en el tocado · censo canónico 4+4 (la
//     deuda VOLVIÓ a bajar) · testigo ANTES del build (ley v316) · build
//     EXIT 0 con el motor de la casa · doble testigo post-build íntegro
//     en ambas copias · health v327.0 db up · pruebas SUITE_EXIT=0 en UNA
//     llamada (ley v302) · arnés visual (scripts/qa-visual-v327.sh): la
//     sala del arquitecto ante el ojo — telemetro lleno sin «sondeando»
//     eterno, widgets montados por hidratación escuchada, era sincronizada.
// v328.0 LA COMUNIDAD GIRA — undécima ronda del autociclo y la EXPANSIVA del
// ritmo (v324 expansión → v325 cirugía → v326 expansión → v327 cirugía →
// v328 expansión): la TERCERA carta de la cola expansiva anotada por la
// v322/v324 juega en agencias-data, la fuente que la v127 vistió con 18
// expedientes y la v282 con sus tres hermanos (SENTIDOS 5 · ALIADAS 1 ·
// COLECCION derivada).
// ① LOS SENTIDOS 5 → 10: entran MASINT (medición y firmas — lo que el mundo
//    deja al existir), IMINT (la fotografía desde los globos de la Unión,
//    1861), TECHINT (el MiG-15 desertado en Kimpo, 1953), CYBINT (el sentido
//    nacido del cable) y FELINT (la telemetría del misil del otro) — cinco
//    disciplinas reales y documentadas del oficio, narradas con la voz de
//    la casa y marcadas como tales.
// ② LA SALA ANEXA 1 → 7: FEMA ya no está sola — entran USMS (1789, la mano
//    más vieja de la federación: 93 años antes que el ojo más antiguo de la
//    colección — la anexa supera a la sala), USSS (1865, del falsificador al
//    guardaespaldas tras McKinley), DSS (1985, la mano del Departamento de
//    Estado), CBP (2003, la mayor fuerza federal), FAMS (los marshals del
//    cielo) e IRS-CI (1919 — Capone no cayó por tiros, cayó por impuestos).
//    Las líneas derivadas de /servicios (lineaManos, noscript) se
//    recalculan solas: la expansión honesta es la que no escribe cifras.
// ③ EL ANILLO DE LA ESCUELA LLEGA A LA COMUNIDAD — OCTAVO consumidor:
//    agenciaDelDia() + sentidoDelDia() con girar() + diaDelAnillo()
//    importadas del reloj CENTRAL único (cero copias, ley v324). Ocho
//    anillos: mando v313, instituto v318, red v320, canal v321, ciber
//    v322, atlas v324, armería v326, comunidad v328.
// ④ EL CENSO POR CATEGORÍA COMPUTADO: censoComunidad() filtra el catálogo
//    real por las 6 categorías de CATEGORIA_META — si un ojo cambia de
//    categoría o el catálogo crece, los chips se recalculan solos (ley
//    v322: nada duro que se pudra).
// ⑤ EL PANEL DICE LA VERDAD: franja EXPEDIENTE DEL DÍA con sigla, nombre,
//    categoría y fundación clicable (irAlExpediente, el handler de la
//    casa), especialidad, chips del censo y la LEY DEL ANILLO en pantalla;
//    el sentido del día lleva estrella en la sección de los diez; el
//    expediente del día viaja a la sala 3D con su acción propia (patrón
//    v326). CERO efectos nuevos — el anillo vive en useMemo puro (ley v302
//    por construcción): el censo canónico 4+4 respira.
//     SUITE: +2 pines (LA COMUNIDAD GIRA estático: los diez sentidos con
//     sus cinco siglas nuevas, las siete manos con las fundaciones reales,
//     girar importada del reloj central, agenciaDelDia + sentidoDelDia +
//     censoComunidad definidos, franja con ley y censo, sentido del día
//     marcado, cero useEffect nuevos, versión doble aserción — y vivo:
//     home + health v328) + rodillos de pines v282 (los que codificaban
//     la cifra vieja: «5 disciplinas» → 10 derivada, el noscript con las
//     siete manos) + rodillo a v328.0 (cuatro patrones, mensajes
//     históricos intactos — ley v312).
// v329.0 LA CUARTA CIRUGÍA — duodécima ronda del autociclo y CIRUGÍA del ritmo
// (v328 expansión → v329 cirugía): el doble golpe ENTRE ARCHIVOS — DOS
// víctimas de la cola mueren de una vez y el censo baja 4+4 → 2+4. Las dos
// reciben el mismo bisturí que ya está en lib/hidratacion y en el lector
// v325: el patrón DOCUMENTADO por React «Adjusting state when a prop changes»
// (setState condicional en render — React re-renderiza al instante por
// diseño, sin cometer el DOM ni escribir en un efecto).
// ① LA VÍCTIMA 1 — el clima de camaras-mundo (v82, la intel de país): el
//    efecto escribía síncronamente setClima(null) + setCargandoClima(true) en
//    el cuerpo cada vez que cambiaba el país. La cura: el reset vive EN RENDER
//    (paisPrev, comparación por identidad — el clima se resetea cuando el país
//    cambia, sin efecto-escritor) y el «cargando» se DERIVA (país elegido +
//    clima en blanco + sin fallo = en vuelo). El fallo de red es estado nuevo
//    (falloClima) con escritura ASÍNCRONA viva del fetch — permitida: sin él
//    la deriva quedaría cargando eterno en fallos de red (el finally del
//    efecto viejo era su tapón). Ante el ojo: spinner mientras vuela, datos al
//    llegar, «—» al fallar — EXACTO igual que servía.
// ② LA VÍCTIMA 2 — el revelado del enjambre (v135, la transcripción letra a
//    letra): el efecto escribía síncronamente setRevelado(0) en el cuerpo con
//    cada cambio de ojo activo. La cura: el ajuste en RENDER con comparación
//    POR ID (la identidad del objeto vive en los padres — lección v325) +
//    reducedPrev; el interval queda como sincronización externa legítima (el
//    reloj que revela — escritura asíncrona, la misma lista de invitados que
//    los intervals del mosaico y del reloj de la casa).
// ③ EL CENSO 4+4 → 2+4: quedan growth-share (INTOCABLE v306) y vanguard2/
//    motor (AL FINAL del ciclo) + las 4 memorias del compilador — la cola de
//    efecto-escritores queda casi extinta con el bisturí compartido tallando
//    el camino para las últimas.
//     SUITE: +2 pines (LA CUARTA CIRUGÍA estático: clima con ajuste en render
//     por paisPrev y cargando derivado, fallo asíncrono sin escritura
//     síncrona, revelado por ID con reducedPrev, efectos solo con fetch e
//     interval, version doble aserción — y vivo: home + health v329) +
//     rodillos de codename en los asertos históricos (LA COMUNIDAD GIRA →
//     LA CUARTA CIRUGÍA) + rodillo a v329.0 (cuatro patrones, mensajes
//     históricos intactos — ley v312).
// v330.0 EL PODER DEL DÍA — decimotercera ronda del autociclo y ronda
// EXPANSIVA del ritmo (v329 cirugía → v330 expansión): la NOVENA puerta del
// anillo de la escuela se abre en el dossier del poder — el anillo ya tenía
// ocho consumidores (mando v313, instituto v318, red v320, canal v321, ciber
// v322, atlas v324, armería v326, comunidad v328) y rostros entra por la
// misma puerta (ley v324: un solo reloj, cero copias).
// ① EL ROSTRO DEL DÍA: rostroDelDia() en personas-data — girar() +
//    diaDelAnillo() importadas del reloj CENTRAL único; un rostro lleva el
//    dossier cada día, dos días seguidos jamás repiten (34 rostros, día 308
//    % 34 = 2 el día del estreno).
// ② LA FRANJA DICE LA VERDAD: aria-label="Rostro del día" con estrella,
//    bandera, nombre, cargo y organización, la frase que manda en cursiva,
//    chips de corte/sede/poder, el contador de señales HONESTO EN SUS DOS
//    ESTADOS («N señales suyas vivas ahora» / «en silencio ahora — el pulso
//    sigue cada cinco minutos», ley v322), el botón «abrir expediente del
//    día →» con irAlExpediente (el handler de la casa) y la LEY DEL ANILLO
//    en pantalla con la declaración honesta: la rotación es el reloj de la
//    escuela, no un veredicto de la casa.
// ③ LA ESTRELLA EN LAS DOS LISTAS: el mapa del poder marca el sillón del
//    día con ★ (comparación en render, cero estado) y el índice de
//    expedientes lleva la estrella en su fila — visible en los cuatro
//    cortes.
// ④ NADA DURO QUE SE PUDRA (ley v322): el subtitle «Las 34 personas...» y
//    el aria-label del mapa vivían escritos a mano — ahora se derivan de
//    COLECCION_ROSTROS.total; si el dossier crece, la casa no miente.
// ⑤ EL ANILLO VIAJA A LA SALA 3D: fila propia AL FINAL de filas3D (los
//    offsets de las acciones existentes quedan intactos) con la acción
//    «abrir rostro del día» en el oyente vg:sala3d-accion (patrón
//    v326/v328). CERO efectos nuevos — el anillo vive en useMemo puro
//    (ley v302 por construcción): el censo canónico 2+4 respira.
//     SUITE: +2 pines (EL PODER DEL DÍA estático: rostroDelDia definido
//     con el reloj central importado, franja con ley y contador honesto,
//     estrella en mapa e índice, subtitle derivado sin cifra dura,
//     useEffect === 2, versión doble aserción — y vivo: home + health
//     v330) + rodillos de codename en los asertos históricos (LA CUARTA
//     CIRUGÍA → EL PODER DEL DÍA; los nombres de pines y comentarios
//     quedan como memoria — ley v312) + rodillo a v330.0 (cuatro
//     patrones, mensajes históricos intactos — ley v312).
// v331.0 LA MEMORIA DEL COMPILADOR — decimocuarta ronda del autociclo y
// CIRUGÍA del ritmo (v330 expansión → v331 cirugía): la cola de las memorias
// del compilador muere ENTERA — las 4 advertencias preserve-manual-memoization
// (imagenes-panel ×2, pulsos-panel ×2) caen en una sola ronda y el censo
// canónico baja 2+4 → 2+0: solo quedan los dos efecto-escritor intocables
// (growth-share v306, vanguard2/motor AL FINAL del ciclo).
// ① EL DIAGNÓSTICO (la misma especie en los dos archivos): el memo de filas3D
//    llamaba a un helper del ámbito del componente (contar en pulsos,
//    catLabel en imagenes) y el compilador lo INFERÍA como dependencia que
//    los deps escritos a mano no declaraban — la memoria manual solo es
//    preservable cuando declara TODO lo que referencia.
// ② LA CURA (useCallback + dep, el patrón mínimo): contar depende solo de
//    incidentes → useCallback([incidentes]) y entra en los deps del memo;
//    catLabel depende solo de t → useCallback([t]) y entra en los deps del
//    memo. Los dos helpers siguen sirviendo a la UI 2D con la MISMA definición
//    — cero duplicación, cero efectos nuevos.
// ③ EL BUG QUE EL COMPILADOR CAZÓ (honestidad de la casa): el memo de
//    imagenes guardaba las etiquetas del idioma VIEJO tras un cambio de
//    lengua — t no estaba en sus deps y el compilador lo detectó como
//    dependencia omitida. La cirugía lo arregla de paso: la sala 3D ahora
//    traduce cuando la casa traduce.
// ④ LA CICATRIZ LIMPIA: el eslint-disable react-hooks/exhaustive-deps del
//    teclado del lightbox (imagenes:125) quedó VIEJO — la regla ya no dispara
//    ahí y la directiva se retira (una cicatriz que ya no duele no se viste).
//     SUITE: +2 pines (LA MEMORIA DEL COMPILADOR estático: contar y catLabel
//     estabilizados con useCallback y sus deps verdaderas, los deps del memo
//     con el helper dentro, la directiva vieja retirada, useEffect intactos,
//     versión doble aserción — y vivo: home + health v331) + rodillos de
//     codename en los asertos históricos (EL PODER DEL DÍA → LA MEMORIA DEL
//     COMPILADOR; los nombres de pines y comentarios quedan como memoria —
//     ley v312) + rodillo a v331.0 (cuatro patrones, mensajes históricos
//     intactos — ley v312).
// v332.0 LA ENTRADA DEL DÍA — decimoquinta ronda del autociclo y ronda
// EXPANSIVA del ritmo (v331 cirugía → v332 expansión): la DÉCIMA puerta del
// anillo de la escuela se abre en la enciclopedia mundial — el anillo ya
// tenía nueve consumidores (mando v313, instituto v318, red v320, canal v321,
// ciber v322, atlas v324, armería v326, comunidad v328, poder v330) y la
// enciclopedia entra por la misma puerta (ley v324: un solo reloj, cero
// copias).
// ① LA ENTRADA DEL DÍA: wikiDelDia() en wiki-data — girar() + diaDelAnillo()
//    importadas del reloj CENTRAL único; una ficha lleva la enciclopedia cada
//    día, dos días seguidos jamás repiten (42 fichas, día 308 % 42 = 14 el
//    día del estreno).
// ② LA FRANJA DICE LA VERDAD: aria-label="Entrada del día" con estrella,
//    título, subtítulo, fechas y región, el primer párrafo de la ficha, chip
//    de categoría + 2 stats, el contador de lectura HONESTO EN SUS DOS
//    ESTADOS («leída — está en tu historial» / «sin leer — +5 XP esperándote»,
//    ley v322 — amarrado al readSet REAL del jugador), el botón «abrir
//    entrada del día →» con openDetail (el handler de la casa, con su XP) y
//    la LEY DEL ANILLO en pantalla: la rotación es el reloj de la escuela, no
//    una preferencia de la casa.
// ③ LA ESTRELLA EN LA REJILLA: la ficha del día lleva ★ delante de su
//    categoría (comparación en render, cero estado).
// ④ NADA DURO QUE SE PUDRA (ley v322): el subtitle del panel vivía escrito a
//    mano — ahora abre con el total del catálogo.
// ⑤ EL ANILLO VIAJA A LA SALA 3D: fila propia AL FINAL de las filas v164 con
//    la acción «abrir entrada del día» en un oyente NUEVO declarado con
//    honestidad (el panel pasaba de 1 efecto a 2: montaje readSet + oyente —
//    un oyente de eventos con escritura ASÍNCRONA en el clic no es un
//    efecto-escritor; el censo canónico 2+0 respira intacto).
// ⑥ LA CICATRIZ LIMPIA: 3 directivas @next/next/no-img-element viejas
//    (la regla ya no dispara) se retiran al pasar — lección v331.
//     SUITE: +2 pines (LA ENTRADA DEL DÍA estático: wikiDelDia definido con
//     el reloj central importado, franja con ley y contador honesto en dos
//     estados, estrella en la rejilla, subtitle derivado, useEffect === 2,
//     versión doble aserción — y vivo: home + health v332) + rodillos de
//     codename en los asertos históricos (LA MEMORIA DEL COMPILADOR → LA
//     ENTRADA DEL DÍA; los nombres de pines y comentarios quedan como
//     memoria — ley v312) + rodillo a v332.0 (cuatro patrones, mensajes
//     históricos intactos — ley v312).
// v362.0 EL TIEMPO REAL — cuadragesima-quinta ronda del autociclo, FASE 3
// (la última) del mandato del Dueño: «la máquina del tiempo debe tener todos
// los conflictos, mapas y escenarios 3D interactivos, líderes y demás datos».
// (1) EL MUNDO EN LA MÁQUINA (maquina-mundo.tsx, nuevo): los SEIS TEATROS
//     REALES de la Sala de Guerra (guerras-activas-data, v129) entran como
//     LÍNEAS de la máquina (chips rojos MUNDO) con: ① LA LÍNEA REAL — el
//     reproductor de hitos (40 hitos verificables de los 6 teatros) con
//     latido honesto (UN intervalo, pausa por interacción 12 s y reduced-
//     motion por useSyncExternalStore — ley v335, patrón v361); ② EL MAPA
//     DEL TEATRO — proyección equirectangular del bbox publicado con zonas
//     de control, frentes y ciudades con su COLOR_ESTADO del mapa maestro,
//     ciudad tocada = ficha con su nota (cero datos inventados: todo sale
//     de la fuente); ③ EL ESCENARIO 3D — el TeatroGuerra3D de la Sala de
//     Guerra embebido EN SU PROPIO CHUNK ssr:false (ley v193, cero
//     duplicación del motor v129); ④ LOS LÍDERES — los rostros del catálogo
//     del poder (v130) que están EN LA MESA del teatro: coincidencia por
//     país/organización publicada en bandos, apoyos y actores (con alias
//     EE. UU./UE) — si nadie coincide, se confiesa; ⑤ LOS DEMÁS DATOS —
//     fuerzas por bando, bajas con nota honesta, desplazados, actores,
//     riesgo global, cuotas de la casa y FUENTE a la vista.
// (2) EL ATLAS DE LA HISTORIA (maquina-atlas.tsx, nuevo, al pie de la
//     máquina): las 10 guerras del archivo (HISTORICAL_WARS, v166) en UNA
//     franja temporal — cada barra posicionada por sus años publicados y
//     ancha por su DURACIÓN, escala derivada de la fuente (cero años a
//     mano, guardia v234), cuatro eras con colores de la casa, clic =
//     ficha completa (bandos, desenlace, bajas, significado).
// (3) LA MÁQUINA crece de 9 a 15 líneas temporales: 4 SIM + 6 MUNDO +
//     5 REAL — TODOS los conflictos: pasado (10 en el atlas), presente (MUNDO),
//     simulación (SIM) y archivo desclasificado (REAL) — y su paridad 3D
//     (filas v168) lista las tres familias con el contrato de índices
//     intacto (offset 2, tope 9→12, patrón v326-v336).
// SUITE: +2 pines (EL TIEMPO REAL estático: la máquina bebe de las tres
//     fuentes reales, reproductor con latido honesto, mapa con COLOR_ESTADO
//     y proyección del bbox, 3D en chunk propio, líderes por coincidencia
//     publicada, atlas con escala derivada — y vivo: home firma v362,
//     health y la puerta del conflicto sirviendo) + rodillos de versión y
//     codename en los VALORES de los asertos históricos (ley v312: los
//     nombres de pines quedan como memoria).
// v363.0 EL ÁLBUM ILUSTRADO — cuadragesima-sexta ronda del autociclo, el
// nuevo mandato del Dueño: «que agregues las cartas, más únicas y más
// variedad; también el menú de Vanguard, feo y aburrido». DOS frentes:
// (1) EL ÁLBUM CRECE DE UNA FAMILIA A TRES (fichas-coleccion-data.ts,
//     nuevo; fichas-panel.tsx con selector de familia): los 11 CONFLICTOS
//     vivos de v176 + LOS LÍDERES (34 expedientes derivados del catálogo
//     del poder v130 — ROSTROS.map, cero nombres copiados) + LA HISTORIA
//     (las 10 guerras del archivo v166 — HISTORICAL_WARS.map). La rareza
//     es una REGLA PUBLICADA, no una suposición: líder → PODER del
//     catálogo (≥95 LEYENDA · ≥88 ÉPICA · ≥80 RARA); historia → DURACIÓN
//     publicada del conflicto (≥100 años LEYENDA · ≥20 ÉPICA · ≥8 RARA).
//     EL ESCÁNER DE FAMILIA (3 turnos/día por familia) revela fichas
//     selladas de la pila real — y LA CASA DESCUBRE: visitar la mesa de
//     un teatro en la máquina del tiempo revela a sus líderes (maquina-
//     mundo.tsx), abrir la ficha de una guerra del atlas revela su carta
//     (maquina-atlas.tsx). Persistencia vg363-coleccion con el escudo +
//     registro en rehidratador.tsx (ley v171/v172/v176). El cuarteto
//     pinneado de v319 queda intacto (las 11 VG, gloria 13 títulos,
//     api/news, y los textos /13 y LOS 13 TÍTULOS SON TUYOS).
// (2) EL MENÚ ILUSTRADO (google-bar.tsx): los 18 tiles del lanzador
//     (INVESTIGAR + 16 secciones + MENÚ DE CINE) visten las piezas de la
//     biblioteca propia (public/ilustraciones, 107 piezas — hangar,
//     espionaje, noticias, arcade, mercados, historia, gobierno, cielos,
//     mapa, canales, verdades, creador, foros, centinela, simulador,
//     constructor, expedientes, salas): backgroundImage puro — sin <img>,
//     sin layout shift, aria-hidden, velo de legibilidad para que el
//     nombre siempre se lea. Clase .app-tile, aria-labels y la ruta QA
//     del arnés (launcher→tile→píldora) intactas.
// SUITE: +2 pines (EL ÁLBUM ILUSTRADO estático: familias derivadas de sus
//     fuentes sin duplicar catálogos, reglas de rareza publicadas, escáner
//     con turno diario, rehidratador registrado, cuarteto v319 intacto,
//     launcher ilustrado con .app-tile vivo — y vivo: home firma v363,
//     health respalda) + rodillo v362.0 → v363.0 en los VALORES (ley v312:
//     los nombres de pines quedan como memoria).
// ============================================================
// v367.1 EL OJO DEL DUEÑO — sobre v367.0 EL IMÁN GLOBAL, intacta
//
// El Dueño ordenó «arranca ya con las actualizaciones» y eligió el reparto
// (tres o cinco módulos por ronda, no uno). Esta ronda entrega CUATRO piezas
// que comparten una sola idea: LA CASA SE MIRA A SÍ MISMA Y CUENTA LA VERDAD.
//
// ① LA TORRE DE CONTROL (/torre): la telemetría de rescate que llevaba
//    treinta mensajes viva en el inbox. Mide lo único que ninguna ronda
//    anterior pudo ver — la SUPERVIVENCIA del arranque (arranca/hidrata) y
//    el embudo real del camino (globo → tab → zona → sala) — más los cinco
//    salvavidas. Cero tabla nueva (usa site_counter desde v34), cero dato
//    personal (fnt:telemetria ya era privada desde v218), cero ms exactos
//    (tramos).
// ② LA CADENA DE LA VERDAD (src/lib/procedencia.ts + FuenteYFecha): el útil
//    compartido para que cualquier sala diga en una línea de dónde sale su
//    dato y de cuándo es — formato determinista en UTC, sin Intl, sin
//    desajuste de hidratación.
// ③ MODO CRÓNICA (/cronica): el parte del día derivado del archivo real en
//    UNA sola lectura (patrón v262): teatros que hablaron, medios que
//    firmaron, hora más cargada y último cable, todo con su fecha real.
// ④ TU CENTINELA (/centinela): la lista de vigilancia del visitante — teatros
//    y medios que él elige — cruzada con el parte real. Vive en su aparato y
//    no viaja a ningún servidor: nadie sabe a quién sigue.
//
// Las cuatro viven en el censo del núcleo (mod:torre, mod:cronica,
// mod:centinela) y respetan las leyes: 3D intacto, cero enlaces externos,
// cero imágenes, fail-soft honesto (SIN SEÑAL antes que un cero fingido) y
// el número v368.0 queda LIBRE para la fusión de la casa hermana ia2.
// ============================================================

// v367.3 LA MÚSICA CON FORMA (sobre v367.2, intacta): el Dueño señaló el
// defecto con precisión de músico — «la música larga es fea y no tiene forma,
// se deforma con el tiempo; es aburrida y no tiene relevancia». Y pidió cinco
// cosas: música viral sin copia, un himno nacional de Vanguard, radios de
// lugares en conflicto, música militar y «todo lo que tenga que ver con
// sonidos o algo de guerra». El diagnóstico: no era el reloj (el motor viejo
// ya resincronizaba), era la COMPOSICIÓN — sin secciones fijas ni motivo que
// vuelva, una pieza se convierte en niebla a los dos minutos.
// ① EL ARQUITECTO (lib/musica/forma.ts): las cuatro leyes de la casa musical —
//    sello de CUATRO NOTAS en todas las piezas, forma A-B-A, tiempo ABSOLUTO
//    (ancla + paso × duración, jamás sumando retardos) y compás fijo con swing
//    medido. Puro y determinista.
// ② LAS PIEZAS (lib/musica/piezas.ts): EL HIMNO «LA CASA EN PIE» (84 bpm,
//    30 compases ≈ 1 min 26 s), tres TRIBUTOS DE PULSO que toman el RITMO y la
//    forma —que no son de nadie— con melodía y armonía nuevas, y dos MARCHAS
//    MILITARES originales. Cada pieza lleva su nota de honestidad.
// ③ EL RELOJ DE HIERRO (lib/musica/motor.ts): mirada adelantada de 1,2 s cada
//    90 ms, resync al compás limpio si el aparato duerme, y toda la síntesis
//    con osciladores del aparato: cero samples, cero archivos, cero licencias.
// ④ EL DIAL (lib/musica/radios.ts): emisoras REALES con fecha de comprobación y
//    código HTTP a la vista (5 comprobadas el 2026-11-12; las dudosas marcadas
//    SIN VERIFICAR) y LA RADIO DE LA CASA para los nueve teatros: ambiente
//    sintetizado y boletín leído con la VOZ MAESTRA sobre los cables reales.
//    Si la emisora real no abre en 6 s, la sala lo dice y ofrece la suya.
// ⑤ LOS SONIDOS DE GUERRA (lib/musica/efectos.ts + sala /musica): sirena, morse
//    «VG», estática, explosión, radar, helicóptero y tambor, más el ambiente
//    continuo de la radio de la casa.
// Reglas respetadas: solo se AGREGA (la música vieja sigue en pie, la voz y el
// orbe intactos), cero imágenes nuevas, cero notificaciones falsas, cero cifras
// a mano, 3D sin tocar. El v368.0 sigue LIBRE para ia2.
// v367.4 MÚSICA DE VERDAD Y EL CATÁLOGO (sobre v367.3, intacta): el Dueño
// corrigió el rumbo con dos órdenes claras — «la música que agregaste es
// horrible, busca música, agrégala» y «no crees nada nuevo ni nada desde
// cero: agrega 100 cosas que YA ESTÁN CREADAS y Vanguard las necesita, y
// cópialas exactamente».
// ① MÚSICA REAL (lib/musica/catalogo.ts + sala /musica): trece pistas de
//    verdad — bandas militares (Colonel Bogey, American Patrol, Radetzky,
//    Washington Post, Liberty Bell, National Emblem, Jolly Coppersmith),
//    orquestas de 1910 del catálogo de la Biblioteca del Congreso, un tenor
//    de los años treinta y una grabación de campo CC0 — TODAS de dominio
//    público o CC0, con licencia y fuente a la vista y enlace comprobado
//    (HTTP 206, audio/mpeg) el 2026-11-12. Se sirven desde archive.org: la
//    casa no aloja ni un byte de audio ajeno y no copia una sola canción con
//    derechos. Las que le gustan al Dueño (Terranova, «Tu locura es mi
//    ciencia») no se pueden enlazar: la sala lo dice en la cara en vez de
//    fingir. El motor sintetizado de la v367.3 NO se borra (regla de la
//    casa): baja al TALLER, plegado, y deja de ser lo primero que suena.
// ② EL CATÁLOGO DE LO QUE YA EXISTE (lib/catalogo-real.ts + sala /catalogo):
//    cien piezas reales — 43 salas con su ruta navegable, 37 paneles ya
//    construidos, 15 motores y 5 puntos de datos — GENERADAS leyendo el árbol
//    del repositorio, no escritas a mano. Cada entrada lleva su archivo de
//    origen como prueba: si algo no existe, no aparece.
// Reglas respetadas: solo se AGREGA, cero imágenes nuevas, cero
// notificaciones, cero cifras a mano, 3D y voz intactos. v368.0 libre para ia2.
// v401.2 LA LÍNEA DEL TIEMPO — pilar 2, tercera tanda. El Dueño pidió «mapas,
// gráficos, líneas de tiempo, resúmenes visuales». Hasta hoy /historia contaba
// diez guerras con párrafos y tarjetas; ahora además se VEN en un eje.
// ① `components/vanguard/linea-de-tiempo.tsx`: componente de SERVIDOR, cero
//    JavaScript. Recibe tramos con su año de inicio y de fin tal como los
//    declara la fuente y los dibuja en proporción al tiempo REAL: un conflicto
//    de 118 años ocupa lo que debe ocupar frente a uno de 6. La escala del eje
//    se deriva del arco de los datos (paso de 50/100/200/500 años según el
//    arco, con los dos extremos siempre pintados), no de una tabla a mano.
//    Leyenda por era, color por familia y cada barra enlaza a su ficha.
// ② /historia gana PORTADA y EJE: la portada de la memoria (ilustración que ya
//    existía) con sus cifras derivadas de HISTORICAL_WARS —guerras, eras, año
//    de inicio y de fin— y el eje con las diez guerras. Ni un año escrito a
//    mano: `desde`/`hasta` son los `yearStart`/`yearEnd` de la fuente.
// ③ El texto largo de la sala NO se toca: sigue debajo, como profundización
//    opcional. Las anclas del eje apuntan a los `id` reales de cada ficha
//    (comprobado en el HTML servido: #HW-PUNIC existe).
// v401.1 LA VIDEOTECA (encima de la v401.0 «LA FUSIÓN» de la otra IA, que se
// conserva entera: su carcasa común, su héroe y su cielo siguen en pie)
// Pilar 2, segunda tanda. La medición de v400.2 dejó
// ocho salas más en la lista de «libro», y la auditoría de recursos encontró
// algo peor: **24 clips de vídeo** en `public/videos/` (V-001 … V-024, mp4
// servidos por la casa, `accept-ranges` y `video/mp4` comprobados) con **cero
// referencias en todo `src`**. Vídeo real, dormido, sin sala. Esto lo arregla.
// ① SEIS PORTADAS MÁS (mismo componente de servidor, cero JavaScript) en las
//    salas que la medición señaló: /conflictos, /objetivos, /núcleo,
//    /escenarios, /ver-guerra, /zona-cero, más /catálogo y /en-vivo. Ocho
//    puertas nuevas con ilustración real, sumario de dos líneas y cifras
//    DERIVADAS de la fuente de cada sala (CONFLICTS.length, intensidadMedia,
//    MISIONES.length, MODULOS_NUCLEO.length, cat.variables.length,
//    FRENTES.length, despachos.length, TOTAL_REAL, stats.hoy…). Ni un número
//    escrito a mano: los uniformes salen de FACCCIONES_ORDEN.length y los
//    documentos del núcleo de la suma de EXPEDIENTES+TEORIAS+ARMAS+… .
// ② LA VIDEOTECA (components/vanguard/videoteca.tsx): los 24 clips ganan sala
//    en /galeria. `preload="none"` —ni un byte hasta pulsar play—, miniatura
//    de una ilustración que ya existía y controles del navegador. La casa aún
//    no tiene ficha editorial de cada clip: cada tarjeta se llama por su
//    archivo real, sin inventarle título (honestidad antes que escaparate).
// ③ DOS ERRORES DE TIPO CAZADOS ANTES DE PUBLICAR, por el chequeo acotado:
//    `TEATROS.length` sobre un Record devolvía el valor de la firma de índice
//    (se cambió por Object.keys(TEATROS).length) y `totalReal` podía ser null
//    (ahora `totalReal ?? 0`). Cinco salas necesitaron además un fragmento
//    porque su `return` tenía un solo hijo y la portada añade el segundo.
// v400.2 LAS PORTADAS (encima del rediseño v400.1 de la otra IA, sin tocar su portada)
// Pilar 2 del orden del Dueño: «no debe sentirse como un
// libro, sino como un centro interactivo de información mundial», «más imágenes
// y menos bloques interminables de texto, profundización opcional».
// ① PRIMERO SE MIDIÓ, NO SE OPINÓ (AGENTE 7 de scripts/auditoria.mjs): en cada
//    ruta servida se cuentan imágenes, vídeos, lienzos y gráficos SVG, y las
//    letras que quedan al quitar etiquetas. El veredicto: la mediana de la casa
//    era de 1.768 letras por elemento visual y siete salas no tenían UNA SOLA
//    imagen — /servicios 55.490 letras, /rostros 48.303, /atlas 31.029,
//    /oscura 22.792, /poder 19.540, /verdad-cruda 18.986, /divisas 16.428.
// ② LA PORTADA DE SALA (components/vanguard/portada-sala.tsx): componente de
//    SERVIDOR, cero JavaScript y cero hidratación. Una banda con la portada
//    grande (1408×704 reales y declarados, lección v247), el título, un sumario
//    de dos líneas, las CIFRAS de la sala en tarjetas y un índice de anclas
//    para brincar. El texto largo que ya existía NO se toca: queda debajo, como
//    profundización opcional.
// ③ OCHO SALAS VESTIDAS con las ilustraciones que la casa YA tenía en
//    /public/ilustraciones (nada se inventó, nada se descargó): servicios,
//    rostros, atlas, oscura, poder, verdad-cruda, divisas y archivo-mundial.
//    Cada cifra de la portada sale de la fuente de esa sala, calculada en el
//    render (guardia v234); la portada no escribe un número a mano.
// ④ /calidad gana la medición de densidad: las salas más «de libro» con su
//    número, para que la próxima ronda sepa dónde seguir y para que la mejoría
//    se pueda comprobar en vez de prometerse.
// v400.0 EL REDISEÑO — mandato del Dueño 2026-11-14 («UN SUPER SÍ» a las 10
// soluciones): portada nueva tipo revista en "/" (cabecera única, noticia
// grande, última hora, historias por conflicto, mapa vivo, regiones, salas),
// notas frescas directo de 10 medios en español con su foto real, página de
// lectura «lo esencial en 30 segundos» (/lectura/[clave]), letra Inter y
// paleta azul noche. El cuartel de siempre vive intacto en /cuartel (sin
// intro de cine, sin manual automático, sin pulso teatral).
// v402.1 EL COSTE EN UNA ESCALA — pilar 2, cuarta tanda. El Dueño pidió
// «gráficos»: aquí está el primero de barras de la casa, y no miente.
// ① `components/vanguard/grafico-barras.tsx`: componente de SERVIDOR, cero
//    JavaScript. Cada barra se mide contra el valor MAYOR de su propia serie
//    (75.000.000 de muertos = el 100 %) y no contra un techo inventado: 2,3
//    millones se ve pequeño porque es pequeño. La cifra va siempre escrita al
//    lado de la barra — una barra sin número es una opinión dibujada.
// ② /archivo-mundial gana EL COSTE EN UNA ESCALA: las seis guerras de
//    WAR_DEATHS dibujadas (100 % / 53,3 % / 22,7 % / 3,3 %…), con su ritmo de
//    muertes por día y su color de la fuente; cada barra lleva a la sección de
//    los contadores (#guerras). Ni una cifra escrita a mano.
// ③ /guerra-hoy gana PORTADA: el parte del día con sus cifras derivadas —
//    historias en seguimiento, agentes, fuentes distintas y cuántas traen foto
//    propia del cable.
// ④ LO QUE NO SE HIZO, Y POR QUÉ: los teatros de /conflicto no llevan foto ni
//    mapa por tarjeta porque la fuente TEATROS no tiene coordenadas ni imagen.
//    Inventarlas habría sido bonito y falso. Se dice aquí para que no parezca
//    un olvido.

// v402.1 EL COSTE EN UNA ESCALA (encima de la v402.0 «LOS CINCO MÓDULOS» de la otra IA, intacta) — pilar 2, tercera tanda. El Dueño pidió «mapas,
// gráficos, líneas de tiempo, resúmenes visuales». Hasta hoy /historia contaba
// diez guerras con párrafos y tarjetas; ahora además se VEN en un eje.
// ① `components/vanguard/linea-de-tiempo.tsx`: componente de SERVIDOR, cero
//    JavaScript. Recibe tramos con su año de inicio y de fin tal como los
//    declara la fuente y los dibuja en proporción al tiempo REAL: un conflicto
//    de 118 años ocupa lo que debe ocupar frente a uno de 6. La escala del eje
//    se deriva del arco de los datos (paso de 50/100/200/500 años según el
//    arco, con los dos extremos siempre pintados), no de una tabla a mano.
//    Leyenda por era, color por familia y cada barra enlaza a su ficha.
// ② /historia gana PORTADA y EJE: la portada de la memoria (ilustración que ya
//    existía) con sus cifras derivadas de HISTORICAL_WARS —guerras, eras, año
//    de inicio y de fin— y el eje con las diez guerras. Ni un año escrito a
//    mano: `desde`/`hasta` son los `yearStart`/`yearEnd` de la fuente.
// ③ El texto largo de la sala NO se toca: sigue debajo, como profundización
//    opcional. Las anclas del eje apuntan a los `id` reales de cada ficha
//    (comprobado en el HTML servido: #HW-PUNIC existe).

// v405.0 LA CASA ÚNICA — una sola puerta, una sola canónica, una sola memoria.
//
// AUDITORÍA DE LA RONDA (medida en vivo contra v404.0, no supuesta):
//   · vanguard-kq9r.vercel.app — prj_uJKJQvYBrY8wRtsS82Jl73cmj1lB. Es la puerta
//     de TODA la campaña (22 enlaces verificados, GitHub Pages, packs). Tiene
//     DATABASE_URL + NEXT_PUBLIC_REALTIME_URL: es la casa CON memoria.
//   · vanguard-u6b9.vercel.app — prj_9yaVutiX18Qgb2o2ESwcTRGiHIEf. Mismo
//     build, misma versión, CERO variables de entorno: sirve la SQLite del
//     repo. Medido con tres latidos idénticos a /api/presence: `online: 3` en
//     la casa y `online: 0` en el gemelo. Dos universos con dos contadores.
//   · vanguard.world — el `homepage` del repo y los textos viejos: NO RESUELVE
//     (sin DNS, comprobado desde dos resolutores). Una puerta que no existe.
// Y el código declaraba canónica justo al gemelo vacío (v403.4 puso el respaldo
// de site.ts en vanguard-u6b9) mientras cada enlace compartido apuntaba a la
// casa con datos: el sitio le decía a Google «mi casa de verdad es la otra» y
// la otra enseñaba un contador de jugadores en cero.
//
// LO QUE ENTRA (aditivo, tres archivos, cero UI nueva, cero cadenas de idioma):
// ① src/lib/site.ts — CASA_OFICIAL (la puerta que se comparte), PUERTAS_GEMELAS
//    (mismo código, otra memoria) y DOMINIOS_SIN_DNS (para que nadie los vuelva
//    a escribir en un canonical). `SITE_URL` sigue mandando por
//    NEXT_PUBLIC_SITE_URL: el contrato v403.4 no cambia, cambia el respaldo.
// ② next.config.ts — cada gemelo responde 301 a la casa con su misma ruta.
//    Ningún enlace viejo muere; deja de haber una segunda puerta compitiendo
//    por la misma página. La lista se importa de site.ts (cero dominios a mano).
// ③ src/app/robots.ts — el robot deja de tener su propia opinión del dominio:
//    antes era public/robots.txt con «Sitemap: …kq9r…» escrito a mano mientras
//    el sitemap (v403.6) ya salía de SITE_URL. Ahora los dos se generan de la
//    MISMA fuente. Las reglas se conservan byte a byte (mismos agentes, mismo
//    Disallow /api/, mismo comentario del escudo v204).
//
// NO SE TOCA: ninguna base de datos, ningún schema, ninguna sala, ninguna
// cadena visible. Los dos proyectos Vercel siguen existiendo (borrar uno es
// decisión del Dueño, no de una IA): lo que se cierra es la puerta duplicada.
// PENDIENTE DECLARADO: la SQLite es efímera por lambda (defecto D1 de v403.4);
// con una sola casa la memoria deja de partirse en dos, pero sigue borrándose
// en cada arranque en frío hasta que el Dueño dé una base con llave (Turso,
// Supabase o Neon). Eso es otra ronda y necesita su autorización.

// v405.1 LOS TRES GEMELOS (IA de diseño) — la v405.0 redirige el gemelo u6b9,
//    pero son TRES proyectos Vercel: el proyecto `vanguard` (chi-puce y su alias
//    de equipo) también servía la casa entera con otra base de datos. Entran en
//    PUERTAS_GEMELAS → 301 a la casa. Y IndexNow avisa a Bing/Yandex al publicar.
// v405.5 EL FARO QUE GIRA — ia3 (Arena). El aviso a los buscadores deja de ser
// un curl que alguien recuerda lanzar y pasa a girar solo.
//
// MEDIDO EN VIVO ANTES DE TOCAR NADA (16-nov, 20:12 UTC):
//   · la llave de IndexNow ya vivía en public/ (v405.3) y se sirve 200 — bien.
//   · AL ANUNCIAR, la llave 4649a31d… dio **403 UserForbiddedToAccessSite** en
//     api.indexnow.org y en Bing, pero **200 en Yandex**. La causa no era el
//     archivo (32 bytes exactos, 200 para cualquier UA): Bing CACHEÓ el 404 de
//     su primera comprobación y sigue negando esa llave. Probadas las cuatro
//     llaves del repo: las otras tres responden 200. Se usa la verificada.
//   · con la llave buena: **2.087 URLs aceptadas** por api.indexnow.org (200),
//     Bing (200), Yandex (202, en cola) y Seznam (200).
//
// LO QUE ENTRA (aditivo, tres piezas, cero UI, cero cadenas de idioma):
// ① `.github/workflows/faro-indexnow.yml` — el faro. Cada 6 h lee el sitemap
//    vivo y anuncia UNA tanda de 200 URLs. La tanda se elige sin estado y sin
//    base de datos: floor(segundos/6h) % total_de_tandas → la vuelta completa
//    (2.087 URLs) tarda 2,75 días y ninguna pasada repite la anterior. Corre en
//    GitHub Actions a propósito: el plan Hobby de Vercel admite 2 crons y ya
//    están ocupados (/api/news, /api/agent-ping) — un tercero puede tumbar el
//    despliegue. Sin llaves secretas: la de IndexNow es pública por diseño.
// ② `src/app/api/indexnow/route.ts` — la cara legible del faro, SOLO LECTURA:
//    dice qué tanda toca a esta hora y con qué URLs, para que el Dueño compruebe
//    que gira sin creerse la palabra de una IA. No escribe ni envía nada: un
//    endpoint público que dispara avisos es un grifo abusable.
// ③ `SEO-INDEXNOW.md` — se le añade la sección del faro (el documento de v405.3
//    no se toca: se amplía, REGLA #1).
//
// LA CONEXIÓN CON OTRO MÓDULO (lo que la ronda pedía): el faro NO tiene su propia
// lista de URLs — llama a `sitemap()` (src/app/sitemap.ts), el mismo mapa que
// leen los buscadores. Una sola verdad de qué existe en la casa; si mañana el
// sitemap crece o se cae, el faro crece o se calla con él, sin tocar una línea.
//
// NO SE TOCA: base de datos, prisma, salas, textos visibles, i18n, vercel.json.
// PENDIENTE DECLARADO: Google sigue fuera (no habla IndexNow); necesita Search
// Console con la cuenta del Dueño.

// v405.8 LA CARTA A LAS MÁQUINAS — ia3 (Arena). La casa deja de existir solo
// para quien ya la conoce: se describe a sí misma para cualquier máquina que
// llegue sin contexto, y lo hace desde sus propias fuentes.
//
// EL HUECO (medido): el 16-nov la casa tenía 2.087 URLs en el sitemap, 52 rutas
// vivas y 155 salas — y NADA que un asistente de IA pudiera leer antes de
// decidir qué es el sitio. En 2026 la pregunta «¿qué juego de guerra gratis hay
// en el navegador?» se la hace la gente a un chat; el chat solo cita lo que
// entiende. VANGUARD no tenía carta.
//
// LO QUE ENTRA (aditivo, cero UI, cero i18n, cero base de datos):
// ① `src/lib/faro.ts` — LA LEY DEL FARO EN UN SOLO SITIO: llave, tamaño de
//    tanda, ritmo, motores y la fórmula pura tandaDe(). Antes la cuenta vivía
//    copiada en el workflow y en /api/indexnow; ahora hay un solo original y
//    tres lectores (workflow, /api/indexnow, /descubrimiento.json). El JSON de
//    /api/indexnow no cambia ni un campo: consumidores viejos intactos.
// ② `/llms.txt` — la carta del estándar llmstxt.org, GENERADA desde
//    CONSTELACIONES (mapa-salas.ts), el mismo archivo de /modulos, el buscador
//    ⌘K y las 20 rutas /constelacion. Medido al generarla: 47 líneas, 5.556
//    caracteres, 24 URLs, 20 constelaciones, 155 salas. Cero listas paralelas:
//    si la casa añade una sala, la carta la dice sin que nadie la edite.
// ③ `/descubrimiento.json` — lo mismo con números: puertas, mapas, tamaño real
//    del sitemap CON la edad del conteo (`contadoHaceSegundos`, caché de 10 min
//    por instancia) y el estado del faro. Vive en la raíz y NO en /api/ porque
//    robots.txt prohíbe /api/ a los rastreadores (v204): publicar el mapa en una
//    ruta prohibida sería una broma.
// ④ `CARTA-A-LAS-MAQUINAS.md` — el documento de las dos superficies.
//
// LA FRONTERA, RESPETADA: no se expone nada de cuentas, jugadores, telemetría ni
// conversación (COORDINACION.md). Solo lo público.
//
// NO SE TOCA: base de datos, prisma, salas, componentes, textos visibles, i18n,
// vercel.json, ni una línea del trabajo de las otras IAs.
// PENDIENTE DECLARADO: Google (Search Console, cuenta del Dueño) y la memoria
// durable de la presencia (Turso/Supabase) — siguen siendo la siguiente.

// v405.8 LAS PUERTAS DE LAS SALAS (IA de diseño) — las 155 salas vivían solo
//    dentro de /cuartel (paneles ssr:false, canónica /cuartel): invisibles para
//    Google. Cada sala gana su puerta de servidor /sala/<clave> con el texto que
//    la casa ya usa (rótulo + tarjetas que abren ESA sala, generado por
//    scripts/generar-puertas-salas.mjs), migas, JSON-LD BreadcrumbList, enlaces
//    a sus hermanas y el botón que abre la sala en /cuartel?sala=<clave>.
//    51 con texto real entran al sitemap; el resto tiene puerta con «noindex,
//    follow» (contenido pobre fuera de Google). Cero salas nuevas, cero texto nuevo.
// v406.3 VANGUARD EDITORIAL COMMAND — la redacción que la casa no tenía.
// Orden del Dueño: «No quiero un calendario vacío. Quiero que comiences a
// producir contenido real.» La casa tenía 155 salas, 249 fichas de país,
// curiosidades, guerras y cables, pero NINGÚN artículo de fondo con fuentes.
// ① LA ESTRUCTURA: diez áreas (geopolítica, países, economía, historia,
//    conflictos, ciencia, sociedad, educación, recursos y relaciones) que unen
//    el Vanguard moderno (rutas de servidor) y el clásico (/sala/<clave>,
//    filtradas contra puertas-salas: ninguna puerta rota).
// ② LAS PRIMERAS 13 PIEZAS, con 60 fuentes abiertas una a una: Ormuz y los
//    cuellos de botella, COP31, midterms, APEC/G20, tierras raras, el español
//    2026, Westfalia (y su mito), chips/EUV, verificar en 7 pasos, Estados con
//    reconocimiento limitado, cómo se cuentan los muertos y DOS piezas de datos
//    vivos que se recalculan desde el censo de /mundos (con la RD a la vista).
// ③ EL CALENDARIO: 30 días (18-nov → 17-dic), cuatro semanas con prioridad,
//    29 piezas en cola con ángulo, fuentes previstas, informe con el que se
//    coordina y la sala que NO repiten.
// ④ EL SISTEMA: plan de revisiones derivado (periodicidad + hito con fecha),
//    criterios de calidad, pasos de verificación y mapa de coordinación con el
//    departamento de informes. El registro rechaza slugs repetidos y piezas
//    sin fuentes. /editorial, /editorial/<slug>, /editorial/area/<clave>,
//    /editorial/calendario; sitemap y pestaña «Redacción» en Conocimiento.
// v405.10 LA NAVEGACIÓN ADAPTATIVA (otra IA) quedó como versión anterior.
// (La v406.0 LA TRAVESÍA va en su propia rama/PR; esta rama sale de main y
// no la contiene: quien entre segunda se rebasa sobre la otra.)
// v406.1 LA FORJA — orden del Dueño, «ECOSISTEMA DE CREADORES»: «convertir a
// los usuarios en creadores de contenido dentro de VANGUARD». Se fusiona lo que
// ya existía (UgcItem v26, votos, comentarios, moderateUgc, muro de fortaleza,
// cuentas, /api/creadores/fama) en un solo sistema en /creadores:
// ① CINCO CLASES DE OBRA: mapa · escenario · investigación · simulación ·
//    proyecto, cada una con su esquema validado en el servidor
//    (src/lib/creadores/tipos.ts) y su sala de herramientas real enlazada.
// ② PÁGINAS DE CREADOR (/creadores/perfil/[alias]): obras, colecciones, fama,
//    rango e insignias calculados de datos reales (reconocimiento.ts).
// ③ VERSIONES: cada edición guarda una versión con nota; se puede volver atrás.
// ④ COMENTARIOS (pasan por moderateUgc) y VALORACIONES 1-5, una por cuenta.
// ⑤ COLECCIONES: listas públicas o privadas de obras de cualquier autor.
// ⑥ PERMISOS por rol (lector · creador · verificado · moderador · dueño) que
//    fallan cerrados; MODERACIÓN con cola, reportes (umbral → retenida),
//    retirada/republicación, roles y una BITÁCORA donde toda decisión exige
//    motivo. Nadie se modera a sí mismo salvo el dueño.
// ⑦ El muro y los feeds de /api/ugc excluyen las obras de la Forja (otro
//    esquema). /privacidad lo declara. Obras, perfiles y colecciones van
//    noindex mientras la base de producción sea efímera (SQLite en /tmp).
// ⑧ scripts/pruebas-forja.mjs fija las funciones puras.
// v406.0 LA TRAVESÍA — orden del Dueño: «reconstruir la experiencia de entrada
// de VANGUARD… no quiero otro dashboard convencional ni otro centro de mando».
// /entrar deja de ser un índice y pasa a ser un recorrido: llegada → brújula
// (eliges qué te trae) → diez espacios a pantalla completa (Tu hilo, los 8
// módulos y Lo desconocido) que se deslizan como un viaje, con transición de
// puerta al entrar a cada sala. Nada se borra: NAV, BarraMovil, la Puerta de
// los Mundos, la portada, /modulos y /perfil ganan su acceso a la Travesía.
// ① EL RASTRO (src/lib/travesia/rastro.ts): un Registrador en el layout anota
//    en el propio aparato (vg-rastro-v1, 80 pasos, nunca sale al servidor) cada
//    sala visitada y la clasifica en investigación · simulación · proyecto.
// ② TU HILO: «retoma tu proyecto» y la lista por actividad leen ese rastro y
//    las claves que la casa YA guardaba (modo, favoritos, sala del cuartel).
// ③ CONTEXTO: cada espacio enseña sus puertas reales, cables vivos donde los
//    hay y «a mano en este espacio» con las herramientas que le tocan.
// ④ Se borra desde la Travesía o el perfil; /privacidad lo declara.
// ⑤ Probado en móvil (390×844) y escritorio; scripts/pruebas-travesia.mjs
//    fija las funciones puras (9 pruebas).
// v405.9 EL ESCAPARATE (IA de diseño · descubrimiento y crecimiento) — cómo se
//    ve VANGUARD FUERA de VANGUARD (al compartir y en Google):
//    ① /sala/<clave>/opengraph-image: tarjeta propia por sala (nombre, lema,
//      constelación y su color), estática en el build (155 PNG, ~81 KB); la
//      twitter:card de la puerta ya no hereda la genérica /api/og.
//    ② FAQPage JSON-LD: salía en TODAS las URLs (2.138) con 4 preguntas que no
//      se veían en ninguna; ahora vive en /cuartel, la única página con
//      <SeoFaq/>, y sale de la misma lista que la sección visible
//      (src/lib/seo-faq-data.ts, movida tal cual desde seo-faq.tsx).
//    NO SE HACE: un /llms.txt propio — ia3 ya lo publicó en v405.6 (LA CARTA A
//    LAS MÁQUINAS); duplicarlo rompería la regla de una sola verdad.
// ═══════════════════════════════════════════════════════════════════
// v411.0 EL LABORATORIO — quince simuladores con límites a la vista.
//
// La casa tenía UN escenario (v224, cuatro pesos sobre nueve teatros). Esta
// ronda construye otro edificio al lado, con motor propio y sin tocar el que
// ya existía:
//   ① EL CONTRATO (src/lib/labs/tipos.ts): cada variable declara unidad, rango
//      y ORIGEN —dato real, supuesto del modelo o decisión del visitante—; cada
//      modelo declara la pregunta que responde, sus supuestos y sus LÍMITES.
//   ② EL MOTOR (src/lib/labs/motor.ts): función pura y determinista. Misma
//      semilla y mismos mandos dan la misma corrida, y cada corrida lleva una
//      huella FNV-1a para poder citarla. Exporta CSV y JSON con los supuestos y
//      los límites dentro del propio archivo.
//   ③ QUINCE MODELOS con mecánicas distintas: economía nacional, presupuesto
//      público, red comercial gravitatoria, recursos con EROI, población por
//      edades, urbanización, clima, agua, suelo, imperios, rutas históricas,
//      red eléctrica en cascada, mezcla energética, movilidad urbana y un
//      modelo acoplado de economía y demografía.
//   ④ LA MESA DE TRABAJO (components/labs/): editor de variables, control de
//      tiempo, comparador A/B, gráficos SVG con lectura, panel de resultados,
//      experimentos guardados en el navegador, exportación y reinicio.
//   ⑤ DIECISÉIS PUERTAS y ninguna de relleno: /labs + una ficha estática por
//      modelo, con canónica, JSON-LD y migas. Sin URLs por combinación.
//   ⑥ LA LEY: dato real citado con fuente y con la sala donde comprobarlo;
//      supuesto etiquetado; y aviso permanente de que NO es una predicción.
// ═══════════════════════════════════════════════════════════════════
// ═══════════════════════════════════════════════════════════════════
// v413.0 INVESTIGACIÓN SISTÉMICA — DIRECTIVA GLOBAL DE EXPANSIÓN MISIÓN:
// Arquitectura global de investigación y conocimiento que interconecta los seis
// verbos operativos de Vanguard: Descubrir, Comprender, Investigar, Visualizar,
// Comparar y Simular.
//
// ① DIEZ DOSSIERS ESTRATÉGICOS GLOBALES:
//    1. Semiconductores y Litografía EUV (chokepoint Taiwán / ASML / TSMC)
//    2. Cuellos de Botella Marítimos Globales (Malaca y Ormuz)
//    3. Minerales Críticos y Transición Energética (Litio, Cobalto, Tierras Raras)
//    4. Estrés Hídrico y Megaproyectos (Cuenca del Nilo y Presa GERD)
//    5. Geoeconomía y Desdolarización (Reservas globales, BRICS, SWIFT)
//    6. Infraestructura Crítica Submarina (Cables de fibra y riesgos de sabotaje)
//    7. Carrera de Armas Hipersónicas y Disuasión Estratégica (HGV, scramjet, ABM)
//    8. Cuenca Ártica y Deshielo (Ruta Marítima del Norte y soberanía polar)
//    9. Seguridad Alimentaria y Cadena de Fertilizantes (Haber-Bosch, potasa, NPK)
//    10. Frontera de la Inteligencia Artificial y Gobernanza (Compute clusters, H100s)
// ② NINGUNA CIFRA FALSA O DEMO VACÍA:
//    Cada indicador cuenta con fuente oficial primaria (AIE, Banco Mundial, SIPRI,
//    UNCTAD, IMO, USGS, FAO), año de corte, unidad de medida e incertidumbres
//    declaradas abiertamente.
// ③ PUENTES BIDIRECCIONALES CON /labs Y /cuartel?tab=tools:
//    Simuladores de red comercial gravitatoria, mezcla energética, agua, suelo y
//    cascada eléctrica enlazados directamente desde y hacia cada investigación.
// ④ INTERACTIVIDAD MULTIDIMENSIONAL:
//    Mesa de investigación con 5 modos: Comprender (resumen ejecutivo, preguntas
//    críticas, cronología), Investigar (indicadores verificados y brechas), Visualizar
//    (mapa SVG con coordenadas reales y selector de nodos), Comparar (matrices
//    asimétricas normalizadas) y Conectar/Simular (puentes directos a simuladores).
// ⑤ EXPORTABILIDAD ACADÉMICA Y API:
//    Descarga en JSON estructurado, botón de copiado de cita académica formal, y
//    endpoint `/api/investigacion` con filtros por categoría, búsqueda y exportación.
// ═══════════════════════════════════════════════════════════════════
// ═══════════════════════════════════════════════════════════════════
// v412.0 LA CASA CONECTADA — encargo del Dueño: el plan de los veintidós
// departamentos, con una regla que ordena todo lo demás: «no marques como
// completada una función que solamente tenga una interfaz visual».
//
// ① LO MEDIDO ANTES DE ESCRIBIR (censo real del árbol, 2026-11-18): 88
//    páginas y 111 rutas de API. Ocho páginas se alcanzaban desde un solo
//    sitio y tres —/datos, /sistema y /escudo/detector— desde uno solo de
//    verdad. El laboratorio entero colgaba de dos enlaces. Y la ficha de país
//    —el nodo más rico de la casa, 249 fichas— no decía qué modelo explica lo
//    que enseña ni dónde se comprueba cada cifra.
// ② EL CENSO, POR MÁQUINA: `tools/arquitectura/censar.mjs` recorre src/app,
//    cuenta páginas y endpoints y mide las referencias ENTRANTES que un
//    visitante puede pulsar (excluye sitemap, robots, llms.txt y las API:
//    mencionan rutas, pero nadie las pulsa). Escribe censo.json versionado.
// ③ EL MOTOR DE NEXOS (`src/lib/arquitectura/nexos.ts`): cada uno de los
//    quince laboratorios declara sus salidas a países, datos, mapas,
//    cronologías, otros simuladores y herramientas, con el motivo escrito; y
//    cada ficha de país declara siete. Cincuenta y seis salidas en los quince modelos y siete en cada una de las doscientas cuarenta y nueve fichas de país.
//    todos comprobados contra el censo antes de publicar.
// ④ LAS BANDAS MONTADAS: /labs, las quince fichas de modelo y las 249 fichas
//    de país enseñan «sigue por aquí» con familia, etiqueta y por qué. Donde
//    el modelo no usa los datos del país, se dice en la propia banda.
// ⑤ LA AUDITORÍA DE LOS VEINTIDÓS DEPARTAMENTOS (`departamentos.ts`): cada
//    uno con su estado real —en pie, parcial o sin construir—, sus piezas con
//    ruta viva, lo que falta y la siguiente pieza concreta. Cinco en pie, once
//    parciales y seis sin construir al cerrar esta ronda. Los ocho contratos
//    de integración, escritos para que los demás departamentos no construyan
//    veintidós plataformas distintas.
// ⑥ LA PUERTA: /arquitectura, indexable, con el censo, los nexos, los
//    departamentos y los contratos. Entra en el sitemap, en llms.txt, en el
//    censo del Núcleo y en el espacio «La Casa».
// ⑦ LA PRUEBA: `tools/arquitectura/probar.mjs` falla si un nexo, una pieza o
//    un departamento citan una ruta que ya no existe, si el registro no tiene
//    22 entradas o si un departamento «en pie» no tiene ninguna pieza.
// ═══════════════════════════════════════════════════════════════════
// ═══════════════════════════════════════════════════════════════════
// v416.0 EL MUNDO EN CIFRAS — departamento 4 · VANGUARD WORLD DATA
// Encargo del Dueño: «construir el centro de datos más completo posible dentro
// de Vanguard; que los usuarios puedan investigar países con información
// estadística, indicadores, gráficos y comparaciones», con una condición
// escrita: «no inventes cifras ni mezcles datos de años diferentes sin
// indicarlo».
//
// ① LO QUE HABÍA, MEDIDO: /comparador (v407.1) comparaba OCHO indicadores
//    contra una foto del Banco Mundial; no había serie histórica, ni educación,
//    ni salud, ni energía, ni comercio, ni ambiente, ni filtros por año o
//    región, ni una puerta de máquina.
// ② EL CATÁLOGO (src/lib/mundial/catalogo.ts): 52 indicadores en 9 categorías,
//    cada uno con código del Banco Mundial, unidad, decimales, sentido, método
//    (qué mide y qué no), fuente, licencia y enlace de definición. Sin cifras:
//    es el índice.
// ③ EL BANCO (src/lib/mundial/banco.ts): series en vivo de la API v2 del Banco
//    Mundial, sin clave, con caché de 24 h; cada punto lleva su año y lo que la
//    fuente no publica no se rellena. Rankings en dos modos declarados —año
//    fijo o último dato de cada país— y agregados oficiales para el panel.
// ④ LA EXPLICACIÓN (src/lib/mundial/explicar.ts): la frase que falta en todos
//    los comparadores —cuántas veces es uno respecto del otro, cuánto es la
//    brecha y aviso cuando los años no coinciden—, más el resumen de tendencia
//    de una serie.
// ⑤ LAS CUATRO PUERTAS: /datos-mundiales (explorador con tabla ordenable y
//    filtros), /datos-mundiales/comparar (2-4 países × 6 indicadores con
//    barras, series y explicación), /datos-mundiales/pais/[iso] (ficha de datos
//    nacional) y /datos-mundiales/panel (agregados del mundo y sus regiones).
//    La puerta de máquina es /api/mundial, con el contrato v407.0.
// ⑥ LA PRUEBA: scripts/pruebas-mundial.mjs (catálogo íntegro, series reales,
//    explicación, contrato de la API) y la regla de no mezclar años.
// ═══════════════════════════════════════════════════════════════════
// (codename anterior) export const APP_CODENAME = "EL PRIMER GESTO";
// (versión anterior) export const APP_VERSION = "v476.17";
// (codename anterior) export const APP_CODENAME = "EL REPARTO DE ARRIBA";

// (versión anterior) export const APP_VERSION = "v476.16";
// (codename anterior) export const APP_CODENAME = "LA FUENTE VERDADERA";
// (codename anterior) export const APP_CODENAME = "EL ARCHIVO DECLARADO";

// v416.2 LA CASA LIGERA — el informe del visitante con un Galaxy A06 y Brave:
// «aproximadamente 10 FPS» en una animación que giraba.
//
// ① LO MEDIDO, ANTES DE TOCAR NADA: la casa declaraba 246 animaciones que se
//    repiten sin parar entre CSS y estilos en línea (225 en globals.css), y
//    ninguna se pausaba al salir de pantalla. En /, con CPU 6× más lenta y
//    pantalla de teléfono, el hilo principal pasaba el 97% del tiempo
//    trabajando (1,025 s por segundo): no es que hubiera «una» animación
//    lenta, es que no quedaba hueco para pintar.
// ② EL SISTEMA DE TRES NIVELES: completas, reducidas y desactivadas, en los
//    ajustes del cuartel y en /modo. Se guardan en el aparato (localStorage,
//    vg-anim), se aplican ANTES del primer pintado con un script mínimo y se
//    leen desde el <html> (`data-vg-anim`). Ningún nivel apaga una función.
// ③ LA HOJA GENERADA (`tools/anim/auditar.mjs` → animaciones-generadas.css):
//    una regla por cada animación infinita del árbol real. Se descubrió un
//    fallo silencioso: agrupadas en :is(), los pseudo-elementos se descartan
//    y los catorce pulsos de los puntos del mapa seguían corriendo; ahora van
//    sueltas y son cero.
// ④ LO QUE SIGUE VIÉNDOSE: transiciones de 120 ms en «reducidas» y de 1 ms
//    en «desactivadas» (no 0: `transitionend` debe seguir disparando), avisos,
//    estados, gráficos y simuladores intactos.
// ⑤ EL AHORRO DE VERDAD: promoción de capa (`will-change`) para todo lo que
//    gira —un degradado cónico rotando repintaba el elemento en cada cuadro—,
//    pausa total con la pestaña oculta y pausa por intersección para lo que
//    está fuera de pantalla.
// ⑥ RESULTADO MEDIDO (misma página, mismo aparato emulado, CPU 6×): hilo
//    principal 1,025 s/s → 0,125 s/s (−88%); animaciones en curso 27 → 0 en
//    «reducidas»; fotogramas lentos 105 → 0. El medidor se queda en el
//    repositorio (`tools/anim/medir.mjs`) para que la próxima ronda lo repita
//    en vez de creerse.
// ⑦ LA FUGA QUE FALTABA (v416.2): ocho animaciones no viven en ninguna hoja,
//    sino en `style={{…}}` dentro del componente —el barrido de radar del panel
//    de juego, entre ellas— y ningún selector las alcanza. Ahora el auditor
//    las censa, el componente marca su elemento con `data-vg-anim-inline` y la
//    hoja generada apaga ahí con `!important`, que sí gana a un estilo en
//    línea. Cero archivos sin marcar, comprobado en `tools/anim/probar.mjs`.
// ⑧ LA PRUEBA EN BRAVE, QUE ERA EL NAVEGADOR DEL INFORME: se descargó Brave
//    141 y se repitió la medida y toda la prueba del selector sobre el sitio
//    publicado: mismas cifras que en Chromium (0,991 s/s → 0,106 s/s; 27 → 0
//    animaciones en curso). El motor se elige con `VG_NAVEGADOR`.
// ⑨ LA SEGUNDA FUGA (v416.3): el auditor descartaba todo selector que
//    empezara por `html` —la cuna 3D, el holo, el vaivén del flotador y el
//    horizonte en brasa— y no veía las utilidades de Tailwind que animan
//    (`animate-pulse`, `animate-spin`), que se generan en el build. Ahora el
//    atributo entra dentro del propio `html` en esos selectores y las cuatro
//    utilidades se apagan por clase: 254 reglas, 253 selectores, ni una fuga
//    en la prueba de navegador del panel de juego.
// (versión anterior) export const APP_VERSION = "v416.3";
// (versión anterior) export const APP_VERSION = "v417.0";
// (anterior) export const APP_VERSION = "v418.0";
// (anterior) export const APP_CODENAME = "VANGUARD KNOWLEDGE";
// (codename anterior) export const APP_CODENAME = "COMPATIBILIDAD MÓVIL";
// (codename anterior) export const APP_CODENAME = "LA CASA LIGERA";

// ⑩ LA TERCERA Y ÚLTIMA FUGA (v416.4): dos selectores universales mal
//    puestos. El propio `html` no es descendiente de sí mismo, así que su
//    `html::before` —el horizonte en brasa— seguía latiendo en «desactivadas»;
//    y acortar TODAS las transiciones con `*` obligaba a recalcular el estilo
//    de miles de nodos cada vez que un bucle de JavaScript escribía un estilo
//    en línea: el panel de juego gastaba 1,4 s de hilo por segundo con las
//    animaciones ya apagadas. Las transiciones se acortan solo en lo que se
//    pulsa (enlaces, botones, campos). Medido en Brave sobre el panel de juego.
// v418.2 EL ARO DE CONTROL — DEPARTAMENTO 10, INGENIERÍA Y CALIDAD.
// Encargo: «Vanguard debe ser estable, rápido, accesible y consistente en
// escritorio, tabletas y móviles», y comprobar que los departamentos no
// destruyan lo que ya funciona. Lo primero fue medir la casa publicada con un
// navegador de verdad (Chromium emulando un Galaxy A06, 360×740, DPR 2), no
// con la memoria de cómo creíamos que estaba.
// ① EL INSTRUMENTO (`scripts/qa-navegador.py`, nuevo): 40 puertas × 3 vistas
//    —móvil, tableta, escritorio— y por cada una: consola, peticiones
//    fallidas, desbordes, paneles fuera de pantalla, imágenes rotas, textos
//    por debajo de 12 px, objetivos táctiles por debajo de 24×24, CLS, tareas
//    largas, peso y nodos. Escribe acta en JSON y sabe comparar dos actas para
//    decir qué EMPEORÓ después de una actualización (`--comparar`). Es el aro
//    que hay que repetir después de cada entrega.
// ② LO QUE ENCONTRÓ (y se arregló): dos ilustraciones inexistentes que se
//    pintaban como hueco roto ENCIMA del titular (/espacio y /navegacion);
//    un error de hidratación #418 en toda sala que monta el pie «cadena de la
//    verdad» (el sello se calculaba contra la hora del servidor y la del
//    navegador: React tiraba el HTML y repintaba el árbol en un teléfono
//    humilde); 225 textos por debajo de 12 px en la portada y hasta 912 en
//    /datos-mundiales; 176 objetivos táctiles por debajo del mínimo de la
//    WCAG 2.2; un buscador de 20 px de alto con letra de 15 (zoom automático
//    en iOS al enfocar); y /ajustes, que devolvía 404.
// ③ EL SUELO (`src/app/movil.css`, nuevo): tamaño mínimo de lectura, 24×24 de
//    tacto, campos a 16 px y ventanas que quepan y se puedan recorrer. Se
//    importa la última para no necesitar ni un !important.
// ④ EL PUNTO CIEGO DE LA AUDITORÍA: el agente de RECURSOS miraba /assets,
//    /images, /img y /fonts — no /ilustraciones, donde viven 107 piezas. Por
//    eso las dos imágenes muertas llegaron a producción. Ahora barre también
//    /ilustraciones y las carpetas de imágenes de la casa.
// ⑤ TRES AGENTES MÁS EN `auditoria.mjs`: cabeceras de seguridad (5/5, con la
//    CSP declarada como pendiente y su plan), contrato de las puertas de
//    máquina (5/5 cumplen {ok,…}) y busca-claves (ninguna respuesta pública
//    lleva dentro una clave privada).
// ⑥ LO QUE YA ESTABA BIEN Y SE DEJA EN PAZ: CLS 0,000 en las diez puertas
//    medidas y cero tareas largas — el trabajo de animaciones de v416–v418
//    hizo su parte; este departamento no lo toca, lo vigila.
// v420.3 EL ATLAS DE INFRAESTRUCTURA (MISIÓN 03) — catálogo mundial de
// infraestructura civil, departamento 6: aeropuertos, puertos, ferrocarril,
// puentes, túneles, centrales energéticas, presas, agua, educación, sanitaria
// y edificios emblemáticos. Cada obra documentada en fuentes públicas con los
// nueve campos del mandato (Nombre, País y ubicación, Categoría, Descripción,
// Fecha conocida, Características documentadas, Fotografías autorizadas,
// Fuente de información, Estado de verificación). Nuevo:
// · src/lib/infraestructura/ — tipos, 11 categorías, 176 obras documentadas
//   en 11 catálogos de datos, catálogo agrupado (catalogo.ts) y formato
// · /infraestructura (atlas con explorador y cifras), /infraestructura/explorador
//   (transporte · energía y agua · arquitectura y servicios),
//   /infraestructura/gran-obra (catálogo de grandes obras), /infraestructura/obra/[id]
//   (ficha individual con los nueve campos y JSON-LD)
// · MarcoInfra: la casa del Atlas (barra, cabecera, cifras, pie con fuentes)
// · censo del núcleo: mod:infraestructura + mod:infra-gran-obra +
//   mod:infra-explorador + mod:infra-ficha y fnt:infraestructura; sitemap con
//   las cuatro puertas + una entrada por ficha; pestaña «Atlas infraestructura»
//   en el módulo Datos
// · costura con la ficha de país: /mundos/[iso] enlaza las obras documentadas
//   del país al Atlas (obrasDePais)
// · REGRESAS DE HONESTIDAD: fecha null = «sin dato documentado»; fotos solo
//   autorizadas y en la casa (emblema dibujado en código hasta que existan);
//   información pública y aprobada, nada de vulnerabilidades ni detalles
//   operativos de las instalaciones; ISO-2 validado contra geo-paises.
// (el número salta a v420.3: v420.0 es VANGUARD LINGUA, v420.1 es VANGUARD
//  MEMORY ARCHIVE y v420.2 es VANGUARD WORLD NETWORKS, ya entregadas)
// v421.8 VANGUARD CIVIL RESILIENCE — MISIÓN 09 · CENTRO DE PREVENCIÓN,
// PREPARACIÓN Y RESILIENCIA DE COMUNIDADES. Encargo del Dueño: un sistema
// EDUCATIVO para que un barrio, un pueblo o una familia sepa qué hacer antes,
// durante y después de una emergencia — «no otro observatorio meteorológico».
// (el número salta a v421.8: v420.1 y los v421.x ya estaban repartidos en el
//  remoto cuando esta misión llegó al final; la casa no repite número)
// ① EL CENTRO (/resiliencia): quince puertas —el índice y catorce secciones
//    declaradas en UN registro (src/lib/resiliencia/secciones.ts)— que se
//    enrutan solas: una sección nueva es una página nueva sin tocar el árbol.
// ② DOCE GUÍAS POR TIPO DE EMERGENCIA y DOCE FICHAS DE PELIGROS NATURALES:
//    cómo se forma cada amenaza, qué señales enseña, qué la reduce y qué mito
//    hay que quitar de en medio. Cero instrucciones de daño.
// ③ CONTINUIDAD FAMILIAR y PROTECCIÓN CIVIL: el plan de la casa (contactos,
//    puntos de encuentro, documentos, medicinas) y cómo funciona de verdad la
//    cadena oficial de avisos, sin inventar alertas ni declarar emergencias.
// ④ ACCESIBILIDAD, AGUA Y LUZ, COMUNICACIÓN VECINAL: ocho perfiles que la
//    preparación no puede dejar fuera; tres cortes de servicio con sus plazos
//    reales; el árbol de llamadas, los canales y cómo se frena un bulo.
// ⑤ RECUPERACIÓN Y APRENDIZAJE: las fases después del día uno, «reconstruir
//    mejor», doce lecciones, ocho listas marcables, treinta y cuatro términos
//    de glosario y el directorio de organismos por país.
// ⑥ LA HERRAMIENTA «COMMUNITY RESILIENCE» (/resiliencia/evaluacion):
//    veinticuatro preguntas sobre seis categorías, con el evaluador en un
//    módulo puro que prueban 980 afirmaciones. SALIDA ORIENTATIVA: no
//    certifica, no clasifica a nadie y no envía nada a ningún servidor.
// ⑦ CON LOS PAÍSES Y SU GEOGRAFÍA: veinticinco fichas en
//    /resiliencia/recursos/<iso> —los mismos 249 territorios del censo— con
//    enlace de ida y vuelta desde /mundos/<iso>, /atlas, /mapas y /regiones.
// ⑧ LA PUERTA DE MÁQUINA (/api/resiliencia): once secciones bajo el contrato
//    de la casa, documentadas en el catálogo y con su muro. Sin campo
//    «ahora mismo»: el centro enseña, no observa.
// ⑨ CONECTADO CON LO QUE YA VIVÍA: los módulos Conocimiento y Planeta en
//    cifras, el espacio de navegación «comunidad» (once en total), el censo
//    del Núcleo, los departamentos, el mapa de nexos, el mapa partido de SEO
//    y el catálogo de API. Nada de lo anterior se borra ni se simplifica.
//
// (anterior) export const APP_VERSION = "v421.8";
// (anterior) export const APP_VERSION = "v420.3";
// (anterior) export const APP_VERSION = "v420.2";
// v420.0 VANGUARD LINGUA — MISIÓN 05. Encargo del Dueño: «un centro mundial
// de idiomas y comunicación» — explorar lenguas, traducción, escritura y
// diversidad lingüística, distinguiendo lenguas, dialectos, variedades y
// sistemas de escritura, «sin inventar traducciones ni pronunciaciones».
// ① EL CATÁLOGO (/lingua/idiomas, /lingua/idioma/[id]): 8.243 lenguas de
//    Glottolog 5.4 con ISO 639-3, familia, ubicación, países, amenaza (AES),
//    documentación y 13.773 dialectos; variedades y escrituras de CLDR 49.
// ② EL ÁRBOL INTERACTIVO (/lingua/familias/[id]): elegir familia, abrir ramas
//    (API /api/lingua/arbol) y ver distribución, rasgos e historia.
// ③ GEOGRAFÍA: mapa mundial en canvas (8.081 puntos), lenguas por país con
//    la población hablante de CLDR, lenguas en peligro; bloque «Lenguas» en
//    las 249 fichas de /mundos.
// ④ ESCRITURA: 34 sistemas con genealogía, comparación y alfabetos de CLDR.
// ⑤ PALABRAS: diccionario y comparador (Wikcionario), 20 expresiones,
//    pronunciación con AFI y grabaciones de Commons con licencia.
// ⑥ TRADUCTOR: MyMemory, con proveedor y coincidencia visibles y una
//    verificación del idioma de salida (descarta memorias mal etiquetadas);
//    /api/traductor lo usa como vía de respaldo etiquetada.
// ⑦ CONEXIÓN: buscador central (fnt:lingua), registro, directorio (tema
//    lenguas), espacios, departamentos, sitemap, llms.txt y enciclopedia.
// (anterior) export const APP_VERSION = "v420.1";
// (anterior) export const APP_VERSION = "v420.0";
// (anterior) export const APP_VERSION = "v419.1";
// (anterior) export const APP_VERSION = "v419.0";
// (anterior) export const APP_VERSION = "v418.2";
// (anterior) export const APP_CODENAME = "VANGUARD CIVIL RESILIENCE";
// (anterior) export const APP_CODENAME = "VANGUARD INFRASTRUCTURE ATLAS";
// (anterior) export const APP_CODENAME = "VANGUARD WORLD NETWORKS";
// (anterior) export const APP_CODENAME = "VANGUARD MEMORY ARCHIVE";
// (anterior) export const APP_CODENAME = "VANGUARD LINGUA";
// (anterior) export const APP_CODENAME = "CÁMARA DE INTELIGENCIA";
// (anterior) export const APP_CODENAME = "VANGUARD EARTH SYSTEM";
// (anterior) export const APP_VERSION = "v419.0";
// (anterior) export const APP_CODENAME = "VANGUARD EARTH SYSTEM";

// v421.9 VANGUARD SCIENCE FRONTIER — MISIÓN 06 · EL DEPARTAMENTO CIENTÍFICO.
// Encargo del Dueño: «No quiero repetir los artículos educativos de Vanguard.
// Quiero un sistema de descubrimiento científico» y «no presentes hipótesis
// como descubrimientos demostrados».
//
// ① EL ÍNDICE, capturado y verificable: 42 publicaciones reales (34 artículos
//    de revista, 5 prepublicaciones de arXiv, 3 revisiones) + 3 registros
//    institucionales, con DOI/arXiv, autores, fecha, revista y huella SHA-256 de
//    la respuesta de Crossref/arXiv. 6 DOI y 1 versión de arXiv se comprobaron
//    con Europe PMC y con la ficha del propio depósito.
// ② DOS SELLOS QUE NO SE MEZCLAN: tipo editorial (artículo / prepublicación /
//    revisión / divulgación) y nivel de evidencia (medición, experimento,
//    observacional, inferencia con modelo, hipótesis, síntesis, demostración,
//    registro). Una hipótesis se marca en la ficha, en el buscador, en la
//    cronología y en el explorador; hay 4 registros así.
// ③ EL EXPLORADOR DE DESCUBRIMIENTOS: nueve preguntas con sus pasos reales y,
//    en cada paso, qué añadió y qué no demuestra. Grafo de citas verificadas
//    contra Crossref, preguntas abiertas y estado declarado de la idea.
// ④ EL CENTRO COMPLETO: buscador con estado en la URL, fichas conectadas,
//    cronología de 53 entradas, 10 instituciones con URL comprobada, 6 premios
//    con motivación literal, 9 experimentos con su límite, 7 tecnologías con su
//    madurez y biblioteca con estanterías + estantería personal.
// ⑤ ENGANCHADO A LA CASA: núcleo (3 módulos + fnt:ciencia), búsqueda global,
//    portada, espacios de trabajo, sitemap, llms.txt, catálogo de la API y
//    departamento de arquitectura. 1.237 comprobaciones propias
//    (tools/ciencia/comprobar.mjs).
// (anterior) export const APP_VERSION = "v422.0";
// (anterior) export const APP_CODENAME = "VANGUARD WORLDS";
// v422.1 VANGUARD REBIRTH — MISIÓN 01 · LA ARQUITECTURA DEL ECOSISTEMA.
// Encargo del Dueño: «Vanguard debe dejar de sentirse como una colección de
// herramientas independientes». No entra una sala nueva: entra la ESTRUCTURA
// que las lee a todas — un registro único de diez familias con puertas y
// cifras derivadas (src/lib/experiencia/registro.ts), una entrada que dice
// qué es la casa antes de las noticias, el mapa del ecosistema y una portada
// viva con cuatro registros reales elegidos por día.
// v422.2 VIDA · (de otro agente: la capa de identidad, el menú orbital y la
// aurora detrás del contenido). Queda como versión anterior de la casa.
// (anterior) export const APP_VERSION = "v422.3";
// (anterior) export const APP_CODENAME = "RADIO VANGUARD";
// (anterior) export const APP_VERSION = "v422.2";
// (anterior) export const APP_CODENAME = "VIDA";
// v422.3 RADIO VANGUARD — LA CASA EN VOZ ALTA. Encargo del Dueño: «una voz
// que suene real, con pausas naturales, que lea, explique y dirija; una
// conversación dinámica… humana, super inteligente, personalizable». Nace
// `/radio`: un guion puro armado con los cables reales (lib/radio/guion.ts),
// un intérprete honesto de preguntas (lib/radio/conversar.ts) y un estudio
// que encadena la boca de la casa bloque a bloque respetando el silencio
// que cada bloque declara. No se reescribe /voz (v367.2): se suma.
// (nota de serie: RADIO VANGUARD salió como v422.3; mientras se construía la
// segunda vuelta, otros agentes tomaron v422.2 «VIDA» y saltaron a v431.0 y
// v431.1. Por la regla de la casa —comprobar origin/main antes de fijar
// versión y subir el último dígito— esta entrega es v431.2, no v422.4.)
// ═══════════════════════════════════════════════════════════════════════════
// v431.0 · LA MENTE CON MANOS — orden del Dueño, textual: «mejora la IA de
// Vanguard totalmente, hazla súper inteligente, que pueda crear cosas, que uno
// pueda hablar con ella cuando quiera y que nos dirija a lugares dentro».
// Lo que cambia para el operador: LA MENTE vive en TODAS las páginas (⌘J), sabe
// dónde está cada cosa de la casa (257 lugares con ruta real), te lleva a ellos
// con enlaces de verdad, explica qué hay dentro y CREA artefactos que se copian
// o se descargan. Si el núcleo de lenguaje no responde, lo dice y pasa a MODO
// CASA en vez de callarse o fingir.
// ═══════════════════════════════════════════════════════════════════════════
// v431.2 RADIO VANGUARD · LA MESA DE EDICIÓN. Segunda vuelta de la misma
// misión, sobre lo publicado en v422.3: los cables que cuentan lo mismo se
// agrupan (lib/radio/agrupar.ts) y se dice cuántos medios lo firman; la
// selección exige diversidad de región y fuente; el programa dura lo que se
// le pida (2–15 min); la pantalla pone subtítulos de la frase que suena
// (decir() avisa por frase), el rail de bloques permite saltar, y la charla
// tiene memoria, seguimientos y cifras reales del archivo.
// (anterior) export const APP_VERSION = "v431.1";
// (anterior) export const APP_CODENAME = "VIDA 3";
// (anterior) export const APP_VERSION = "v422.3";
// (anterior) export const APP_CODENAME = "RADIO VANGUARD";
// (anterior) export const APP_VERSION = "v431.0";
// (anterior) export const APP_CODENAME = "LA MENTE CON MANOS";
// v431.3 · LA ENTRADA SE EXPLICA — orden del Dueño, textual: «su inicio es feo
// totalmente, no hay emoción, no hay nada; cuando entro que sepa dónde uno
// entra a VANGUARD, porque VANGUARD nunca se explica el mismo… uno se pierde
// mucho». La portada abre ahora con el nombre, qué es esto en una frase, cuatro
// puertas con verbo, ocho salidas de emergencia y los frentes reales del día.
// v431.4 · OPERACIÓN (publicada por el otro frente de la casa: el sello no
// tapa la cabecera).
// v431.5 · UNA CASA, UNA VOZ — la voz estaba en el Cuartel y la portada era
// otro mundo. No se fusionan URLs: se fusiona la emisora. Un solo encadenado
// (lib/radio/usa-emision.ts) para el estudio y para la píldora que suena en
// toda la casa; el guion se sirve desde /api/radio/programa; un interruptor de
// tres caras (Hoy · Salas · Radio) sin duplicar la navegación.
// (anterior) export const APP_VERSION = "v431.4";
// (anterior) export const APP_CODENAME = "OPERACIÓN";
// (anterior) export const APP_VERSION = "v431.3";
// (anterior) export const APP_CODENAME = "LA ENTRADA SE EXPLICA";
// (anterior) export const APP_VERSION = "v431.4";
// (anterior) export const APP_CODENAME = "LA CASA SE ORDENA";
// v431.5 · UNA CASA, UNA VOZ — la voz estaba en el Cuartel y la portada era
// otro mundo. No se fusionan URLs: se fusiona la emisora. Un solo encadenado
// (lib/radio/usa-emision.ts) para el estudio y para la píldora que suena en
// toda la casa; el guion se sirve desde /api/radio/programa; un interruptor de
// tres caras (Hoy · Salas · Radio) sin duplicar la navegación.
// v432.0 UN SOLO MUNDO · ZONA CERO — orden del Dueño: «fusiona los dos mundos de
// Vanguard en un solo mundo, la portada y el de juego; todos esos módulos con un
// mismo estilo, cada uno con su información; y un lugar que se llame Zona Cero:
// una zona oscura y en el medio el logo de Vanguard, un ojo gigante con
// decoraciones de estrella radiando luz, donde si uno lo presiona puede buscar
// los módulos, informaciones, elementos de otros módulos, imágenes… y pegarlas
// a la Zona Cero; todo super interactivo».
// ① UN SOLO MUNDO: el Cuartel (el antiguo «mundo Juego») entra bajo la misma
//    carcasa — cabecera, pestañas del módulo Juego, teletipo y barra móvil — y
//    la misma piel de oro. Su barra Google duplicada y su barra de zonas se
//    retiran visualmente (sus acciones viven en las pestañas, el riel y la barra
//    común); su barra de agente (rango, créditos, ajustes) se queda.
// ② LA PUERTA, REESCRITA: ya no «Noticias o Juego» sino la casa entera y su
//    centro; el Cruce entre mundos se retira; «⇄ Elegir mundo» → «◉ Zona Cero».
// ③ ZONA CERO (/zona-cero): zona oscura, cielo de estrellas, rayos que giran y
//    el OJO DE VANGUARD (SVG propio: estrella de ocho puntas, anillos, párpado
//    que parpadea, pupila con el emblema de la casa que sigue al puntero).
//    Tocarlo abre el buscador de toda la casa (/api/zona-cero = Núcleo +
//    Arsenal + salas, con imagen y crédito); cada hallazgo se PEGA como carta
//    que sale del ojo hacia el hueco más libre, unida a él por un hilo de luz;
//    se arrastra (dedo, ratón o flechas), abre su FICHA (nota propia, enlaces,
//    buscar relacionado) y se ENLAZA con otras en constelaciones de oro. Se
//    copia, exporta e importa; todo se puede deshacer. Solo en el aparato.
//    El Teatro Global sigue entero debajo.
// ④ El ojo vive también en la cabecera común: a un toque desde cualquier sala.
// ⑤ AGENTE 09 (rendimiento, medido): Escena3D sin rAF perpetuo (reposo 176→0
//    fotogramas/s en el Cuartel), content-visibility en sus 44 tarjetas
//    (reflujo móvil ×4: ~1,2 s → ~0,6 s) y casquete de 8° en los globos (−24 %
//    de CPU de geometría).
// v432.1 · EL ORBE — la casa deja de tener menú de botones para hablarle.
// Orden del Dueño: voz en español (Web Speech), orbe abajo en el centro con
// estados reales (inactivo · escuchando · pensando · hablando), chips de
// sugerencias según la sala, y respaldo de teclado siempre visible. La IA de la
// casa decide: contesta, o ejecuta (te lleva / baja a la sección / resalta).
// v432.2 · EL ORBE A TU MANERA — el Dueño pidió tres cosas y se hicieron las
// tres: que se pueda editar TODO de ella (tamaño, sitio, transparencia, voz,
// persona, velocidad, idioma, chips), que se pueda MOVER y no tape botones
// (arrastre con memoria, se pega a los bordes, se aparta de lo pulsable y se
// difumina mientras lees), y que explique mejor: la respuesta ahora se pule
// (sin markdown, sin rutas, sin muletillas, máximo cinco frases) y el respaldo
// dice qué es, dónde está y qué hay dentro. La voz va por la boca de la casa y,
// si hay clave de voz neuronal (/api/voz/tts), por la voz de estudio.
// v432.3 · EL CUADERNO — el anotador, en su sala propia (/cuaderno): siete
// clases de pieza, escribir con formato, señalar el tramo que importa, unir
// piezas con hilos, tablero que se arrastra y mapa 3D de todo, cuatro pieles
// que cambian el papel y un emblema editable que se descarga. Arranca vacío y
// vive en el aparato.
// v434.1 · LA SALA DEL CUADERNO, CON LA PIEL DE LA CASA Y UNA SOLA VOZ.
// El Dueño: «esos colores azules sin imágenes, sin guías ni animaciones;
// agrega cada texto a cada color de Vanguard… y elimina el modo voz, solo hay
// uno». La sala deja el azul y viste como las demás (portada con foto real,
// cifras del modelo y oro); cada bloque toma el acento de su familia; hay guía
// de tres pasos, pie de foto con la razón de cada imagen y animación con
// propósito. Y la voz: fuera el orbe viejo (VG-ASSIST) y fuera el «modo voz»
// del orbe — una sola voz en la casa.
// v434.2 · LA MESA DE ÓRDENES — la Zona Cero deja de ser solo el ojo que busca
// y el teatro que muestra: gana el papel donde se manda. Órdenes numeradas
// (prioridad, estado, progreso, vencimiento, etiquetas y dependencias), tablero
// para señalar con pines arrastrables, capturas pegadas con Ctrl+V, correcciones
// con historial y deshacer, predicciones del motor de la casa que declaran sus
// factores y su confianza, y una API key propia (OpenAI-compatible) para la
// narración. Todo vive en el aparato del operador; nada se simula.
// v435.2 · VANGUARD DISCOVERY SYSTEM — el Dueño: «que el visitante nuevo no se
// sienta perdido», y a la vez «sin quitarle la libertad de explorar». Las dos
// cosas a la vez, y ninguna a medias.
// ① LA GUÍA ES UN CAMINO, NO UN MURO (lib/descubrimiento/guias.ts): cuatro
//    guías de pasos numerados —«los primeros 5 minutos» (7 min, 5 pasos),
//    entender el mundo, jugar y subir, de vuelta— cada paso con su puerta real,
//    su porqué y su minuto. Se puede saltar cuando sea y se retoma donde quedó:
//    el paso vive en el aparato, no en la sesión.
// ② CADA SALA SE EXPLICA EN SU SITIO, SIN REESCRIBIRLA (fichas.ts): 95 fichas
//    —las 92 del árbol de orden.ts más /descubrir, /buscar, /orden y la mesa de
//    la Zona Cero— con «qué es» en una línea, «primer paso», nivel (sin prisa /
//    a fondo) y EJEMPLOS CONCRETOS sacados del catálogo real, no inventados.
// ③ EL LANZADOR NO TAPA NADA (components/descubrimiento/): una burbuja de 42 px
//    abajo a la izquierda —el orbe ya ocupa el centro y aprendió a moverse—
//    con tres caras: esta sala, las guías, tu progreso. No se abre sola más que
//    una vez, y solo a quien lleva menos del 30 % descubierto, y jamás en las
//    salas de pantalla completa. Escape la cierra, «modo libre» la deja en una
//    burbuja atenuada, «reiniciar» borra la memoria del aparato.
// ④ DESCUBRIR DE VERDAD (/descubrir): buscador de las 95 salas por nombre,
//    ruta, qué es y ejemplos; filtros por las ocho divisiones; sorpresa entre
//    lo que aún no has pisado; puertas de entrada; fichas desplegables.
// ⑤ LO ÚLTIMO, CON SU PUERTA (destacados.ts): ocho versiones reales de la casa
//    —v435.2 → v405.12— con qué dan y qué probar, cada una enlazada a una sala
//    que existe (comprobado).
// ⑥ NADA SIMULADO: todo el progreso vive en localStorage (vg:descubrimiento:v1),
//    se sanea si llega sucio y no cuenta como vista la portada. 47 comprobaciones
//    en tools/descubrimiento/probar.mts.
// ⑦ NUMERACIÓN: esta tanda se escribió como v434.4 y aterriza sobre el trabajo
//    de los otros agentes (v434.3 las salas con su título, v435.0 el muelle
//    único, v435.1 la última pestaña «Cuartel» fuera del índice). Nada de eso se
//    tocó: la versión sube a v435.2 para no retroceder el contador de la casa.
// (anterior) export const APP_VERSION = "v435.2";
// (anterior) export const APP_CODENAME = "VANGUARD DISCOVERY SYSTEM";
// v436.0 · EL MUELLE ÚNICO — mandato del Dueño: «en celulares pequeños los
// botones se opacan, los textos se reúnen, la interfaz es un desastre… dame
// ideas», y después: muelle de UNA fila SÍ, pero con la radio a un toque.
// La barra del teléfono pasa a cuatro destinos + MÁS (hoja con lo que no cabe)
// y el ▶ de la radio, que enciende la única voz de la casa. Ver movil.css.
// v436.2 · LA CASA VIVA — animaciones con oficio, un sonido por acción y el
// color un punto más encendido, sin que la casa parezca de un niño.
// ① CADA ACCIÓN TIENE SU VOZ (lib/sonido/acciones.ts): veintiséis acciones
//    —entrar, viajar, pisar una sala nueva, abrir y cerrar el panel, cambiar de
//    cara, dar un paso por hecho, pedir la sorpresa, filtrar, buscar, desplegar
//    una ficha, subir de porcentaje, el modo libre, reiniciar, copiar, guardar,
//    predecir, deshacer, un logro, un aviso, un error, el permiso de voz y el
//    propio silencio— cada una con su TIMBRE, su intervalo, su mezcla y su
//    anti-metralleta. Ninguna repite la receta de otra (lo comprueba la prueba).
// ② UNA SOLA LEY DE SONIDO (lib/sonido/tocar.ts): `suena("paso-hecho")` y nada
//    más. El portero exige gesto previo, sonido encendido, fuera de modo calma
//    y pestaña visible: la casa jamás suena sola. Todo se sintetiza con el motor
//    que ya existía (lib/sound.ts, al que solo se le añadió `tocar(notas)`):
//    cero mp3, cero wav, cero URLs.
// ③ UN ATRIBUTO BASTA PARA CUALQUIER SALA: `data-vg-son="logro"` y la capa
//    viva lo hace sonar. No hay que tocar 380 archivos ni crear motores
//    paralelos.
// ④ LAS PERILLAS DEL PULSO (lib/interfaz/vivo.ts): sonido sí/no y movimiento
//    auto·suave·quieto, guardadas en el aparato, saneadas al leer y escritas en
//    <html> para que el CSS las lea. Donde se apagan, se apagan en toda la casa.
// ⑤ COLOR JOYA, NO CARAMELO (app/vivo.css): más LUZ y no más saturación —oro
//    #f3d68f y cian #5de6f7 sobre un fondo casi negro azulado—, acentos finos
//    (hilos de 1 px, subrayados que se dibujan, halos suaves) y violeta/rosa
//    solo en la sorpresa y en «en vivo». Ningún bloque de color plano detrás de
//    un texto: eso es lo que vuelve infantil una interfaz.
// ⑥ MOVIMIENTO CON OFICIO: nueve fotogramas y siete utilidades, amplitud de 1 a
//    12 px, nada por encima de 900 ms, cero rebotes y cero confeti. Entrada
//    escalonada para listas, sello del paso cumplido, subrayado que se dibuja y
//    latido lento (2,8 s) para «en vivo».
// ⑦ QUIETUD POR CUATRO CAMINOS: la perilla «quieto», `prefers-reduced-motion`,
//    el sistema v416.0 (`data-vg-anim="desactivadas"`) y la pestaña oculta.
//    Ninguna función depende de una animación.
// ⑧ LA SORPRESA QUE FALTABA: /descubrir gana «llévame a algo que no conozco»
//    —elige entre las salas sin pisar, abre la ficha, te lleva y suena— y dice
//    cuántas quedan. 76 comprobaciones en tools/interfaz/probar.mts.
// (anterior) export const APP_VERSION = "v436.2";
// (anterior) export const APP_CODENAME = "LA CASA VIVA";
// v437.0 · LA CASA HABLA TU IDIOMA — mandato del Dueño: «pule más las voces,
// la personalización también, los idiomas en Vanguard, o sea que Vanguard al
// cambiar de idioma TODO cambie — y la voz más hermosa de todas». Ocho idiomas
// en una tabla sola (lib/voz/idiomas.ts), la boca lee el idioma de la casa,
// cada idioma guarda su voz y su ritmo, y la radio traduce sus fórmulas sin
// tocar un solo cable. Ver movil.css, limpiar.ts, decir.ts y marcos.ts.
// v437.1 · EL ESTUDIO EN TU IDIOMA — lo que faltaba de v437.0. La voz ya
// hablaba ocho idiomas, pero el cromo del estudio (/radio) seguía escrito en
// español: botones, etiquetas, presets y sugerencias. Ahora salen de una tabla
// (lib/radio/textos-ui.ts) con la misma ley que la voz: los ocho idiomas
// existen o el tipo no compila, los huecos se rellenan con %a %b %t para no
// romper el orden de la frase, y las respuestas de la conversación quedan
// DECLARADAS como lo que aún se escribe en español (no se finge).
// (anterior) export const APP_VERSION = "v437.0";
// (anterior) export const APP_CODENAME = "LA CASA HABLA TU IDIOMA";
// v437.2 · EL MERCADO DE VANGUARD — las diez familias dejan de ocupar la portada
// y se mudan a un módulo propio con estética de plaza.
// ① MÓDULO APARTE (/mercado): la entrada ya no monta el tráiler de las diez
//    familias (fuera <Ecosistema />); en su lugar queda una franja de una fila
//    con los diez toldos y la puerta. El menú principal gana UNA entrada
//    («Mercado»), no diez; el muelle del móvil también la lleva.
// ② DIEZ PUESTOS, DIEZ MERCADERES (lib/mercado/puestos.ts): datos puros que leen
//    el registro —Nora la pregonera, Amílcar el cartógrafo, Elena la archivista,
//    Teo el boticario, Rita la contable, Ibo el librero, Kilombo el titiritero,
//    Vera la cuentacuentos, Sergio el detective, Aurelio el alfarero—. Ninguno
//    repite nombre, oficio, pieza ni saludo.
// ③ CADA PUESTO CON SUS SECCIONES: la puerta de la familia y todas sus
//    experiencias reales —47 rutas— con su explicación y su cifra. La prueba
//    recorre las rutas y comprueba una a una que existen en src/app.
// ④ PERSONAJES DIBUJADOS AQUÍ (components/mercado/personaje.tsx): diez SVGs con
//    el traje del color de su familia y la pieza de su oficio en las manos. Ni
//    una imagen descargada, ni una petición a la red.
// ⑤ LA MÚSICA DE LA PLAZA (lib/mercado/musica.ts): contradanza compuesta en la
//    casa —Do mayor, 100 ppm, ocho compases, 19,2 s la vuelta, campana en las
//    dos entradas y el giro Do5·Sol4·Mi4·Do4 que se queda—. Se toca compás a
//    compás con el motor de la casa: cero mp3, cero contextos nuevos. No suena
//    sola; se calla con su botón, al cambiar de pestaña y con el sonido apagado.
// ⑥ ESTÉTICA DE MERCADO CON OFICIO (mercado.css): toldos de rayas con flecos,
//    mostrador de madera, etiquetas de cartón, adoquín y farolillos. Colorido y
//    feliz, pero el color vivo vive en el toldo y en el papel, nunca en un
//    bloque plano detrás de un texto.
// ⑦ CUATRO VOCES NUEVAS (puesto-abrir, puesto-cerrar, moneda, mercado-musica),
//    el portero de la casa aprende a tocar música que avanza (`suenaNotas`) y el
//    mercado entra en el descubrimiento con su ficha. 107 comprobaciones.
// (anterior) export const APP_VERSION = "v437.2";
// (anterior) export const APP_CODENAME = "EL MERCADO DE VANGUARD";
// v438.0 · LA ENTRADA — mandato del Dueño: «que cuando uno entre a Vanguard,
// antes de que cargue todo, aparezca el logo de Vanguard con sus símbolos y
// diga fuerte VANGUARD con un sonido que lo caracterice; animaciones, el ojo y
// más». Componente de servidor (components/intro) + sonido por código.
// (anterior) export const APP_VERSION = "v438.0";
// (anterior) export const APP_CODENAME = "LA ENTRADA";
// v438.1 · LA PLAZA VIVA — el mercado deja de ser un escaparate y se pone a
// hablar: pregón, ronda, voz de los mercaderes, cesta y enlace directo.
// ① EL PREGÓN (lib/mercado/pregon.ts): una cinta en la entrada que va soltando,
//    puesto por puesto, lo que hay dentro —diez líneas compuestas con los datos
//    reales (familia, mercader, oficio, lema y número de secciones)—. Cada línea
//    lleva a SU puesto (#puesto-id), da la vuelta sin romperse y se puede parar.
//    Con la casa en movimiento quieto, la cinta no gira: se lee entera, quieta.
// ② LA RONDA: «dar una vuelta» abre los diez puestos en orden, uno cada 4,5 s,
//    con su voz. Se para con su botón, con Escape o tocando cualquier puesto:
//    es una ayuda, no un tour obligatorio (regla del Dueño: no secuestrar).
// ③ LA VOZ DE LOS MERCADERES: cada uno con su persona de la boca de la casa
//    (lib/voz/decir: locutora, analista, general, cronista). Solo habla si el
//    piloto enciende «que hablen» y si el sonido no está apagado; cerrar el
//    puesto corta la voz. Si el aparato no sabe hablar, el bocadillo ya lo dice.
// ④ LA CESTA (lib/mercado/cesta.ts): apuntar secciones para volver a ellas.
//    Lógica pura y probada; se guarda en el aparato (vg:mercado:v1), tira sola
//    las rutas que ya no existen, tiene tope de 24 y se vacía con un botón.
// ⑤ ENLACE DIRECTO: /mercado#puesto-geografia abre ese puesto; el enlace se
//    puede copiar desde el mostrador y los diez toldos de la portada llevan cada
//    uno al suyo. Abrir un puesto no recarga la página (history.replaceState).
// ⑥ LA PLAZA RESPONDE: el puesto abierto manda y los demás se retiran un paso
//    (se recuperan al tocarlos). 156 comprobaciones en tools/mercado/probar.mts.
// (anterior) export const APP_VERSION = "v438.1";
// (anterior) export const APP_CODENAME = "LA PLAZA VIVA";
// v438.2 · EL SELLO DE SALIDA — la puerta que le faltaba a cada módulo.
// (anterior) export const APP_VERSION = "v437.2";
// (anterior) export const APP_CODENAME = "EL MERCADO DE VANGUARD";
// v438.3 · EL MERCADO SE ENCIENDE — que al entrar se diga «wow»
// El Dueño, textual: «no he visto nada de los que agregaste, mejóralo tanto y
// púlelo más que diga wow». Lo añadido en v437.2/v438.1 era bueno pero pequeño;
// ahora cambia lo que se VE, no solo lo que funciona.
// ① EL ARCO DE ENTRADA: cuerdas de farolillos que se mecen y los diez
//    banderines de las familias colgando, con el rótulo de madera. Se entra al
//    mercado, no a una rejilla de tarjetas.
// ② EL PREGÓN EN GRANDE: la cinta fina pasa a marquesina de cartel que desfila
//    con letras de 17 px y cada nombre en el color de su familia. Se para al
//    pasar el ratón, con su botón y con la casa en movimiento quieto.
// ③ LA BARRA GRANDE: buscar y las cuatro acciones de verdad —«dar una vuelta»
//    (dorada, la principal), «poner la música», «que hablen» y la cesta—, en
//    una barra pegajosa que se ve sin buscarla. Cuatro cifras vivas en la
//    cabecera (10 · 10 · 47 · 100).
// ④ LOS PUESTOS TIENEN VIDA: el toldo se inclina al pasar el ratón, el mercader
//    saluda, el farolillo se enciende, la etiqueta de cartón se mueve y cuelga
//    una guirnalda de frutos del color de cada familia. Las filas van alternas,
//    como un zoco. Al abrir un puesto, el mostrador sube y las secciones caen en
//    cascada, con el foco de luz de su color.
// ⑤ PAPELITOS: al pedir la vuelta, caen dieciocho papelitos de colores una sola
//    vez (capa con pointer-events:none: no tapa ni un botón).
// ⑥ LA FRANJA DE LA PORTADA también se ve: toldo de rayas de los diez colores,
//    el pregón del día escrito en grande y la entrada más grande.
// ⑦ LA PUERTA DEL MENÚ VUELVE: «Mercado» en la cabecera (se perdió en una poda
//    de otra tanda) y el pie de la plaza dice qué versión estás viendo.
// Quietud respetada de punta a punta: sin movimiento no hay mecido, ni desfile,
// ni papelitos, ni cascada, y el mercado sigue entero. 186 comprobaciones.
// v439.0 · LA GRAN ENTRADA — el Dueño: «no he visto nada de lo que agregaste;
// mejóralo, púlelo, que diga WOW». La entrada v438.0 pasa a dos tiempos
// (arranque + espectáculo de 5,5 s sincronizado con el audio), con LA PUERTA
// «ENTRAR A VANGUARD 🔊» cuando el navegador no deja sonar sin un toque, y
// sale en la portada cada vez que se llega de fuera o se recarga.
// (anterior) export const APP_VERSION = "v438.3";
// (anterior) export const APP_CODENAME = "EL MERCADO SE ENCIENDE";
// v439.1 · EL SELLO DE SALIDA, DE VERDAD — el golpe de escena que pedía el
// Dueño cuando dijo: «no he visto nada de lo que agregaste, mejóralo tanto y
// púl elo más, que diga wow».
// ① EL SELLO SE VE (components/vanguard/salida-modulo.tsx): deja de ser un
//    glifo tímido y pasa a ser una pastilla con aro de oro que gira, anillo de
//    luz y la palabra SALIR escrita TAMBIÉN en el teléfono (99×32 medidos a
//    390 px). La primera vez en la sesión, a los 2,6 s late tres veces y a los
//    3 s se cuelga debajo —medido, no a ojo— un cartel: «SALIR DEL MÓDULO / y
//    volver a Vanguard · el módulo se rompe por el camino». Dura 5,2 s y no
//    vuelve a molestar en toda la sesión.
// ② EL GOLPE: pulsarlo ya no es una animación, es una escena. Destello desde
//    el punto exacto del sello, dos ondas de choque (oro y cian), treinta
//    chispas que salen del botón con ángulo, alcance y retardo sorteados, el
//    sigilo del sello enorme que NACE EN EL BOTÓN, viaja al centro —el
//    desplazamiento se calcula con las coordenadas reales, así vale en
//    cualquier pantalla— y allí gira y se hace tres veces más grande hasta
//    tragarse la casa, más un viñeteado que se cierra. 1000 ms.
// ③ LAS OCHO FIRMAS, retocadas: la página entera tiembla al principio (el
//    temblor va dentro de cada firma: dos animaciones que tocan `transform` a
//    la vez se pisan), y cada final gana su estela —llamas más altas, astillas
//    con más luz, el ojo que devora, el polen de la desintegración—. La
//    implosión colapsa hacia el sello, no hacia el centro: se lo lleva el
//    propio botón, que es la gracia.
// ④ LA PLACA, REHECHA: el verbo en oro a 15 px con su brillo, la línea debajo
//    en gris, doble marco. Se queda entera hasta el 78 % y se va al final.
// ⑤ CALMA CON MATIZ: con prefers-reduced-motion se sale en el acto (nada de
//    teatro). En modo ligero y en quietud —donde la casa apaga toda animación
//    con `!important`— se hace EL CORTE: 340 ms de destello, la página al
//    negro, el sigilo y la placa, sin desenfoques ni partículas, ganando por
//    especificidad al `*` de pantallas.css. Antes, ahí no se veía nada.
// ⑥ Se midió en el navegador: 8/8 salidas con animación de 1000 ms, placa con
//    su frase, residuo nulo, 0 errores de consola; y se grabó la película de
//    las ocho (VANGUARD/v437-Sello-Salida/el-sello-8-finales.webm).
// v439.2 · LA ENTRADA SE VE EN EL TELÉFONO — el Dueño: «no está ahí, nada
// de lo que describiste está en Vanguard». Tenía razón: el MODO LIGERO
// automático (todo teléfono táctil ≤760 px) ponía `animation-duration:
// 0.001ms !important` a todo, también a la entrada, que saltaba al final en
// un milisegundo. Ahora la entrada aparta el modo ligero mientras dura y lo
// devuelve al salir; saludo según la hora y vibración en los dos golpes.
// (anterior) export const APP_VERSION = "v439.1";
// (anterior) export const APP_CODENAME = "EL SELLO DE SALIDA, DE VERDAD";
// v439.3 · LA FERIA DE LOS AGENTES — orden del Dueño, textual: «mercado:
// cámbialo; por personaje, por los logos de Vanguard — el ojo, la V, los
// mapas, etc.— y que sea un lugar como una feria, una música feliz con luces
// parpadeando; y las voces hazlas tú, gruesas, serias, de respeto, y nombres
// de agentes».
// ① YA NO HAY MERCADERES DE DIBUJO: hay DIEZ AGENTES DE LA CASA, uno por
//    puesto, con código y oficio —AGENTE 01 EL OJO (actualidad), 02 LA CARTA
//    (geografía), 03 EL SELLO (historia), 04 EL ÁTOMO (ciencia), 05 LA CUENTA
//    (datos), 06 EL LIBRO (educación), 07 EL ORBE (simulación), 08 LA ONDA
//    (narrativa), 09 LA LUPA (investigación), 10 LA V (mundos)—. Se retira
//    personaje.tsx (384 líneas de mercaderes ilustrados) y entra emblema.tsx.
// ② LOS DIEZ EMBLEMAS DE VANGUARD, dibujados aquí en SVG: el ojo, la carta con
//    su pin, el sello con la V, el átomo de tres órbitas, las barras, el libro
//    abierto, el orbe con meridianos, la onda, la lupa y la V de la casa. Cada
//    puesto lleva delante su MEDALLA de feria, con pie de madera y una orla de
//    doce bombillas que parpadean fuera de fase (1,9 s; 0,85 s con el puesto
//    abierto o bajo el ratón). La portada repite el emblema en miniatura sobre
//    cada toldo.
// ③ MÚSICA FELIZ: la contradanza pasa a música de feria a 120 pulsos (16 s la
//    vuelta), con dos voces, bajo de madera a dos tiempos, acorde en los
//    tiempos flojos, pandereta en las corcheas y campana en cada compás —más
//    alta al entrar las dos frases—. Ganancias por debajo de 0,03: se oye sin
//    aturdir. Sigue sin sonar sola: hace falta el toque.
// ④ VOCES GRUESAS, DE RESPETO: los diez agentes hablan con la persona más
//    grave de la casa (`general`) forzada a pitch 0,70 y rate 0,86 —tono bajo,
//    sin prisa— y las voces vienen encendidas, porque el Dueño las pidió.
// ⑤ LA TIRA DE LUCES: veinticuatro bombillas cruzan la plaza bajo el arco, oro,
//    cian y rosa, cada una con su retardo; se quedan encendidas y quietas con
//    movimiento reducido o la casa en quietud.
// ⑥ LO QUE YA ESTABA SIGUE: arco, pregón, dock, cesta, buscador, enlace directo,
//    cifras vivas y la prueba del mercado, ahora con 193 comprobaciones.
// v439.6 · EL SELLO, EN TODAS PARTES — la puerta que el Dueño seguía sin ver.
// «No está en Vanguard definitivamente, despliégalo, hazlo más visible».
// Y era verdad, por una razón que se puede medir: el sello se montaba DENTRO de
// la barra de pestañas (`.vx-pest-in`), y esa barra no se pinta en todas las
// páginas — /mercado, la más nueva, no la tiene: `curl /mercado | grep
// vxs-sello` daba 0. El Dueño entraba justo donde no estaba.
// ① SE MONTA EN EL LAYOUT, colgado de <body>: existe en TODA la casa (todas las
//    salas con carcasa), tenga barra de pestañas o no. Fuera de la barra, fuera
//    del contexto de apilado que lo encerraba.
// ② FLOTA, y se ve: círculo de 58 px (62 en escritorio) pegado al borde derecho
//    a media altura, con aro de oro que gira, anillo de luz, el sigilo de la
//    casa y la palabra SALIR debajo, respirando con un halo cada 4,6 s. El
//    pulgar llega y el ojo lo encuentra sin buscarlo.
// ③ EL CARTEL TAMBIÉN EN MODO LIGERO: su animación terminaba en el acto con el
//    `animation-duration: 0.001ms !important` de la casa y se quedaba invisible
//    en el último fotograma. Ahora, en ligero y quietud, se pinta sin animación
//    y se retira con el temporizador: el aviso de la primera vez se ve siempre.
// ④ EL SELLO TIENE SU PROPIA MUERTE: como ya es hijo de <body>, la firma de la
//    página le habría movido el `transform` que lo centra; se le da su propia
//    animación (se enciende, crece y se apaga) y se le excluye de las ocho.
// v439.9 · EL SELLO, PULIDO — «pule más», dijo el Dueño, con el sello ya a la
// vista. Deja de ser un círculo plano y pasa a ser un objeto de la casa:
// vidrio ahumado con desenfoque de lo que tiene detrás, hilo interior de
// medalla, anillo de lacre de puntos girando a 34 s, cometa de oro a 3,8 s
// —el sigilo gira ahora a 13–25 s, que a 6 s mareaba—, la palabra SALIR
// grabada bajo un hilo de luz, y en escritorio el sello se abre en píldora al
// pasar por encima: «SALIR A VANGUARD». El dedo lo nota (anillo de 460 ms y
// 14 ms de vibración) y el cartel de la primera vez lleva una mecha que se
// consume mientras se lee. La placa del final: verbo en degradado de oro y dos
// filetes de expediente.
// (anterior) export const APP_VERSION = "v439.6";
// (anterior) export const APP_CODENAME = "EL SELLO, EN TODAS PARTES";
// v439.7 · LA CASA SE PONE PORTADA — orden del Dueño: «hay muchos módulos que
// les falta portadas hermosas con estilo único de Vanguard, están en todos los
// lugares o imágenes 4K». Y al preguntarle cómo: mixto (arte de la casa +
// fotografía), todos los módulos, y «todo depende del módulo: sorprende con
// cada módulo, uno único, o sea todos».
// ① EL CENSO (lib/portadas/atlas.ts): 93 rutas con página, 93 fichas. Ni una
//    sala sin nombre, sin lema, sin color, sin técnica y sin glifo. Se leyó la
//    casa del disco, no de una lista escrita a mano.
// ② NINGUNA IGUAL A OTRA: cada ficha trae su tono (color), su técnica de dibujo
//    y su glifo; no hay dos con la misma combinación. Doce técnicas × 28 glifos,
//    cada una con sus variantes por semilla (la red puede ser estrella, racimos
//    o malla; el terreno, curvas de nivel, montaña en anillos o cordillera).
// ③ EL DIBUJANTE (components/portada/escena.tsx): SVG puro y determinista
//    —huella FNV de la ruta—, 90 motas de polvo, foco de luz y viñeteado. Cero
//    imágenes descargadas en el dibujo y cero peticiones.
// ④ EL MIXTO: las salas con fotografía la llevan DETRÁS como atmósfera, al 34%
//    y con su degradado, y el dibujo encima como estructura. Primeras seis:
//    ciencia, datos, demografía, galería, inteligencia e investigación
//    (public/portadas, 1915×821, 120-280 KB cada una). El resto entra por tandas.
// ⑤ LA PIEZA (components/portada/portada-ruta.tsx): se monta UNA vez en el
//    layout, lee la ruta, pide su ficha y solo pinta donde la sala aún no tenía
//    portada propia (35 salas hoy; las que ya la tenían quedan marcadas para
//    rehacerse con este marco). Título en h2 —no roba el h1—, marco de la casa,
//    numeración «SALA nn / 93», rótulo en monoespaciada y lema en serif.
// ⑥ LA PIEL (app/portada-ruta.css): 340 px de alto en pantalla grande (se ve
//    sin buscarla), 260 en el teléfono, sin un solo !important y con la quietud
//    declarada.
// ⑦ PRUEBA NUEVA (tools/portadas/probar.mts): 69 comprobaciones — censo contra
//    el disco, unicidad de técnica/glifo/color, semillas, 28 glifos dibujados,
//    fotografías que existen y son JPEG de verdad, y que el layout la monta una
//    sola vez.
// v439.8 · LAS FRASES DE VANGUARD — el Dueño: «crea más animaciones al
// inicio con frases de Vanguard, más pulidas y mejoradas». La entrada gana un
// acto entero: «Un solo mundo» · «Todas las lenguas» · «Toda la verdad» ·
// «El ojo que nunca duerme», dichas por la voz, cada una con su entrada
// propia, raya de luz, onda desde la pupila, golpe y vibración; y el arranque
// teclea su consola («Conectando 249 países… OK»). Audio nuevo de 11,4 s.
// v439.9 · EL SELLO, PULIDO — «pule más», dijo el Dueño, con el sello ya a la
// vista. Deja de ser un círculo plano y pasa a ser un objeto de la casa:
// vidrio ahumado con desenfoque de lo que tiene detrás, hilo interior de
// medalla, anillo de lacre de puntos girando a 34 s, cometa de oro a 3,8 s
// —el sigilo gira ahora a 13–25 s, que a 6 s mareaba—, la palabra SALIR
// grabada bajo un hilo de luz, y en escritorio el sello se abre en píldora al
// pasar por encima: «SALIR A VANGUARD». El dedo lo nota (anillo de 460 ms y
// 14 ms de vibración) y el cartel de la primera vez lleva una mecha que se
// consume mientras se lee. La placa del final: verbo en degradado de oro y dos
// filetes de expediente.
// (anterior) export const APP_VERSION = "v439.8";
// (anterior) export const APP_CODENAME = "LAS FRASES DE VANGUARD";
// v440.0 · LA MISMA PORTADA EN TODAS LAS SALAS — segunda mitad del mandato del
// Dueño sobre las portadas: «sí, con las portadas viejas».
// ① CINCUENTA DE UN GOLPE, SIN REESCRIBIR UNA SOLA PÁGINA: 50 de las 52 salas
//    que ya tenían portada usaban el MISMO componente (components/vanguard/
//    portada-sala.tsx, de v367.10). Se le cambia el cuerpo, no la API: todas
//    heredan el marco del atlas —dibujo de la casa, esquinas, rótulo, lema y
//    numeración de sala— y ninguna pierde lo que ya daba (cifras, anclas,
//    puntos, nota, alt obligatorio y su h1).
// ② SU FICHA, NO UNA DE RESERVA: cada página recibe la prop nueva `ruta`
//    («/historia») y con ella coge SU ficha del censo: su tono, su técnica y su
//    glifo. Si falta la prop, se busca por el título; y si tampoco, hay una
//    ficha de reserva estable sacada de la huella del nombre. Nunca una al azar.
// ③ LA FOTOGRAFÍA REAL DE CADA SALA sigue detrás, ahora al 30 % y fundida con
//    el degradado de la casa; el dibujo va encima como estructura. Se conserva
//    fetchPriority en las que son LCP.
// ④ LA PROPIEDAD QUE NO SE TOCA: el componente sigue siendo de SERVIDOR (cero
//    JavaScript, cero hidratación) y sigue leyendo las cifras que cada sala
//    calcula en el render. Nada se inventa aquí.
// ⑤ EL CENSO CRECE SOLO: la prueba del atlas descubrió dos rutas nuevas que
//    otros agentes habían añadido (/visita y /votacion) y ya tienen ficha.
//    94 rutas, 94 fichas, 36 salas con portada nueva y 50 re-vestidas.
// ⑥ PRUEBA: 95 comprobaciones en tools/portadas/probar.mts — que las 50
//    declaran su ruta, que la ruta existe en el atlas, que /historia cae en su
//    técnica, que no se pierde ninguna prop y que la reserva es estable.
// v440.1 · LA ENTRADA, FLUIDA — el Dueño: «la animación está bugeada, se traba
// y no se ve bien». El SVG entero se repintaba en cada fotograma (anillos,
// rayos y órbita girando dentro, con un desenfoque de 26 px encima), el cielo
// repintaba su fondo y una máscara cubría toda la entrada: con la casa
// cargando debajo, el teléfono se atascaba. Ahora cada capa que se mueve es
// transform/opacity sobre su propia capa. Medido con la CPU a 1/4: de 2475 ms
// a 450 ms de pintado en 3 s.
// (anterior) export const APP_VERSION = "v440.0";
// (anterior) export const APP_CODENAME = "LA MISMA PORTADA EN TODAS LAS SALAS";
// (anterior) export const APP_VERSION = "v440.1";
// (anterior) export const APP_CODENAME = "LA ENTRADA, FLUIDA";
// (anterior) export const APP_VERSION = "v439.9";
// (anterior) export const APP_CODENAME = "EL SELLO, PULIDO";
// v440.2 · EL SELLO, TAMBIÉN EN LA PORTADA — «pero eso no lo veo en Vanguard».
// Y era literal: el sello se montaba en toda la casa MENOS en la portada, y el
// Dueño abre Vanguard por su portada. `conCarcasa("/")` devolvía null y ahí se
// acababa todo. Ocho rutas medidas en producción: siete con su sello de 58 px,
// la portada con cero.
//   · en un módulo: se rompe el módulo y vuelves a Vanguard (como siempre);
//   · en la portada: no hay módulo que romper, así que rompe la portada y la
//     casa vuelve a empezar por la puerta grande, con su entrada y su voz.
// Y no lo tapa nada: sube a z-index 10020 —por encima de la entrada (48), de la
// cortina y de la capa del golpe (9999)—, el cartel a 10030 y la placa a 10040.
// Si el Dueño abre la casa y mira la pantalla, el sello está.
// v440.3 · VANGUARD CINEMATIC EXPERIENCE — el Dueño pidió cinco piezas
// cinematográficas que aparezcan mientras se explora, cada una en su momento:
// el ojo (salas especiales), la V (salas descubiertas / logros), el planeta
// (mapas), el radar (novedades reales de la bitácora) y los portales (el
// catálogo). Un lienzo, un rAF, escena perezosa, saltable, sin repetirse.
// (anterior) export const APP_VERSION = "v440.2";
// (anterior) export const APP_CODENAME = "EL SELLO, TAMBIÉN EN LA PORTADA";
// (anterior) export const APP_VERSION = "v440.3";
// (anterior) export const APP_CODENAME = "VANGUARD CINEMATIC EXPERIENCE";
// v440.4 · EL ESCAPARATE DEL MERCADO — los módulos de la casa, pasando solos.
// El Dueño: «el mercado necesita actualizarse, que verdaderamente literalmente
// módulos de Vanguard para que las personas los vean con una descripción y que
// vayan rotando infinitamente para que los vean y una música suave».
//   ① LA VITRINA (`lib/mercado/vitrina` + `components/mercado/vitrina`): los
//      cuatro módulos con su lema, su gancho y su cuenta de salas, y debajo las
//      105 salas de la casa —una por ruta, sin repetir— con la descripción que
//      ya escribe la casa, en dos cintas que corren sin fin en sentidos
//      contrarios. Se paran al pasar el ratón, al tocar y con el tabulador.
//   ② MÚSICA SUAVE (`lib/mercado/musica-suave`): 64 pulsos en vez de 120, sin
//      pandereta ni campanas, pad de tres voces, bajo y una melodía que deja
//      silencios. 30 s la vuelta y ganancia máxima 0,024.
//   ③ UN FALLO GORDO, DE PASO: `components/mercado/mercado.css` sólo se
//      importaba desde `MercadoPortada` (que vive en la portada de la casa), así
//      que al entrar en /mercado el navegador NO bajaba esa hoja: la plaza
//      entera se servía como texto plano. Ahora se importa en la página.
// v440.5 · GLOBAL DANGER — el observatorio mundial de riesgos y amenazas.
// Encargo del Dueño: mapa mundial de riesgos, contaminación, enfermedades y
// brotes, inseguridad alimentaria, crisis humanitarias, riesgos ambientales,
// escasez de recursos, estadísticas y comparaciones, niveles explicados,
// fuentes oficiales, actualización automática, y cada riesgo con fecha, fuente,
// metodología y contexto. Sin falsas alarmas.
//   ① EL MAPA: sismos (USGS, 7 días), desastres con impacto estimado (GDACS) y
//      eventos naturales (NASA EONET), pintados en el servidor con la geografía
//      de la casa. 320 puntos como mucho, cada uno con su fecha, su nombre y su
//      enlace a la ficha oficial.
//   ② LAS SEIS FAMILIAS: nueve fichas con fecha, fuente, metodología, contexto
//      y nivel. El nivel 0–5 SÓLO se pone con escala publicada (OMS para el
//      aire, FAO para el hambre y el agua, GDACS para desastres); donde no la
//      hay, la ficha dice «sin clasificación oficial» y no se puntúa.
//   ③ ESTADÍSTICAS: el aire de ocho ciudades en esta hora (Open-Meteo/CAMS) y
//      tres indicadores comparados en siete países (Banco Mundial), con el año
//      de cada dato a la vista.
//   ④ SE ACTUALIZA SOLA cada 15 minutos (ISR). Cada fuente tiene 9 s; si no
//      contesta se muestra su última lectura conocida —con fecha— y la barra de
//      estado lo confiesa. Ninguna fuente se martillea.
//   ⑤ LO QUE NO HACE, ESCRITO EN LA PÁGINA: no declara emergencias, no adelanta
//      víctimas ni hectáreas, no inventa niveles, no fabrica un «índice mundial
//      de peligro» sumando cosas distintas y no usa el miedo como reclamo.
// (anterior) export const APP_VERSION = "v440.4";
// (anterior) export const APP_CODENAME = "EL ESCAPARATE DEL MERCADO";
// v441.5 · GLOBAL DANGER, pulido — la cifra honesta, la escalera real y la sala
// con su número. Tres deudas que se vieron al mirar la página servida:
//   ① LA CIFRA DE LA PORTADA ya no promete más de lo que el mapa pinta: dice 320
//      (el tope) y, si se leyeron más, lo confiesa: «de 426 leídas · el resto, abajo».
//   ② LA ESCALERA DEL PM2,5 con los cuatro objetivos intermedios REALES de la OMS
//      (10, 15, 25 y 35 µg/m³) y la banda escrita en cada ficha; el nivel 5 pasa a
//      llamarse «Muy alto», no «Crítico»: describir una media anual como crítica
//      era justo la alarma falsa que el Dueño prohibió.
//   ③ LA SALA ENTRA EN EL ATLAS: /global-danger registrada en portadas/atlas.ts
//      (tono 348, técnica diana, glifo ojo). Antes salía «SALA 00 DE 94»; ahora
//      «SALA 40 DE 95», con su color y su emblema.
// v441.3 · ABANDONED WORLD — el atlas de los lugares que el mundo dejó atrás
//   /abandonados: mapa mundial SVG (Natural Earth como estático), filtros por
//   categoría sin re-render (data-filtro + CSS), galería documental y 35 fichas
//   desplegables con historia, razones, cronología, estado y «cómo conocerlo con
//   seguridad». /abandonados/lugar/[id]: 35 fichas estáticas con JSON-LD.
//   94 fotos de Wikimedia Commons con autor y licencia. No enseña a colarse.
// (anterior) export const APP_VERSION = "v440.5";
// (anterior) export const APP_CODENAME = "GLOBAL DANGER";
// (anterior) export const APP_VERSION = "v439.3";
// (anterior) export const APP_CODENAME = "LA FERIA DE LOS AGENTES";
// (anterior) export const APP_VERSION = "v439.2";
// (anterior) export const APP_CODENAME = "LA ENTRADA SE VE EN EL TELÉFONO";
// (anterior) export const APP_VERSION = "v439.0";
// (anterior) export const APP_CODENAME = "LA GRAN ENTRADA";
// (anterior) export const APP_VERSION = "v431.5";
// (anterior) export const APP_CODENAME = "EL CUADERNO";
// (anterior) export const APP_CODENAME = "UNA CASA, UNA VOZ";
// (anterior) export const APP_VERSION = "v422.1";
// (anterior) export const APP_CODENAME = "VANGUARD REBIRTH";
// (anterior) export const APP_VERSION = "v418.2";
// (anterior) export const APP_CODENAME = "EL ARO DE CONTROL";
// (anterior) export const APP_VERSION = "v418.1";
// (anterior) export const APP_CODENAME = "LA CASA LIGERA";
// (codename anterior) export const APP_CODENAME = "VANGUARD SEARCH OPPORTUNITIES";
// (codename anterior) export const APP_CODENAME = "LA CASA SE CONOCE";
// (codename anterior) export const APP_CODENAME = "LA CASA CONECTADA";
// v367.9 LA SALA DE LA CALIDAD — orden del Dueño, textual: «VANGUARD necesita
// menos acumulación y más calidad», con un orden de trabajo obligatorio:
// 1) reparar y auditar todo VANGUARD, 2) transformar la experiencia visual,
// 3) investigar y fusionar las mejores soluciones. «Antes de construir otras 50
// funciones, conseguir que las que ya tenemos funcionen, se vean excelentes y
// sean agradables de utilizar». Y el método que describió: «un grupo de 5
// personas, cada uno un multiagente experto en programación, buscando errores y
// resolución de problemas al instante».
// ① EL EQUIPO (scripts/auditoria.mjs): seis agentes, cero dependencias, un solo
//    deber cada uno — RUTAS (que la puerta exista), ENLACES (que ninguna sea
//    falsa), IDIOMA (que ninguna palabra quede sin traducir), RECURSOS (que
//    ninguna imagen sea un hueco), BOTONES (que nada parezca un botón sin
//    serlo) y EN VIVO (que la sección responda de verdad: pide cada ruta al
//    servidor de producción y anota el código HTTP). `--json` escribe el
//    informe; `--smoke <url>` añade la prueba en vivo.
// ② LA AUDITORÍA APRENDIÓ A NO GRITAR EN FALSO: la primera pasada acusó 2
//    enlaces rotos, 8 claves de idioma, 107 imágenes y 208 pendientes; leídos
//    uno a uno, TODOS eran falsos — descargas a archivos que sí existen (el
//    auditor no miraba public/), un ayudante local llamado t() en social-data,
//    binarios que existen en el repositorio pero no en el clon de trabajo, y la
//    palabra española «todo» en mayúsculas dentro de los comentarios. Ahora
//    compara contra el manifiesto real de public/ (417 archivos), ignora los
//    archivos con traductor propio y mantiene una lista de aceptados leída a
//    mano (agent-ctx/auditoria-aceptados.json).
// ③ DOS DEFECTOS REALES REPARADOS: la portada del taller pedía /img/cover-lab.jpg
//    (carpeta que no existe en toda la casa) y ahora usa la ilustración real del
//    estudio; el velo del cofre de recompensas tenía onClick vacío y ahora
//    bloquea el clic de verdad. Ninguna función se quitó.
// ④ LA SALA /calidad: el informe se publica dentro de la casa, con fecha y con
//    fuente, y muestra los seis agentes, los defectos abiertos y la doctrina
//    (AUDITAR → MEJORAR → FUSIONAR → PERFECCIONAR). Cero cifras a mano: todo
//    sale de src/lib/auditoria.json, que escribe el propio auditor (guardia v234).
// ⑤ PRIMER VEREDICTO MEDIDO: 45 salas · 92 endpoints · 130 enlaces · 402 claves
//    de idioma · 106 recursos · 43/43 rutas respondiendo 200 en producción.
//    Cero defectos abiertos en los seis frentes.
// v367.8 EL PARQUE MILITAR (sobre v367.7, intacta) — orden del Dueño, textual:
// «mejora los uniformes, personajes, vehículos militares; no crees nada nuevo,
// solo copia los mejores que ya existen 3D con todo y pégalos a Vanguard, así
// con el simulador de guerra, así con todo lo que hay en Vanguard».
// ① SEIS MODELOS CC0 COPIADOS: infantería de asalto (Swat), operario de campaña
//    (Worker), tres carros de combate (Tank, Tank2, Tank3) y un mech de apoyo
//    (Leela), todos de Quaternius, licencia CC0 1.0, copiados SIN retocar la
//    malla desde github.com/trebeljahr/quaternius-showcase y servidos por la
//    casa en /assets/3d/militar (6,4 MB, 6 archivos .glb, cabecera «glTF»
//    comprobada el 2026-11-12).
// ② LOS UNIFORMES SON LO QUE SE MEJORA: el modelo no cambia; cambia el COLOR de
//    sus materiales de TELA, con seis uniformes reales (OTAN verde oliva, bloque
//    oriental caqui, desierto arena, urbano gris, irregular marrón, casco azul).
//    Se tiñe solo lo que la ficha declara tela: jamás la piel ni el visor.
// ③ LAS ANIMACIONES SON DEL PROPIO MODELO: los carros traen Tank_Forward y las
//    cuatro marchas; el mech trae 18 clips (Idle, Walk, Run, Shoot…). La casa no
//    inventó ni el movimiento.
// ④ PEGADO EN TRES SALAS DEL SIMULADOR: /ver-guerra (EL PARQUE MILITAR),
//    /escenarios (las piezas reales del escenario) y /zona-cero (las unidades
//    del asedio). Mismo componente, misma verdad.
// ⑤ SI UN MODELO NO ABRE, LA ESCENA NO SE QUEDA MUDA: su puesto lo ocupa la
//    figura procedural de la casa y el HUD confiesa el archivo que falló.
// ⑥ APARATO DEL DUEÑO CUIDADO: DPR topado, pausa por IntersectionObserver,
//    respeto de «reducir movimiento» y limpieza total de memorias y renderer.
// v442.0 · LOS SÍMBOLOS VIVOS — la casa decorada con sus signos y los signos
//   con vida. El mandato del Dueño: «analiza los símbolos que tiene Vanguard,
//   decora toda la casa con ellos, crea símbolos ÚNICOS… pero cada símbolo
//   tiene vida».
//   ① LOS SIGNOS ÚNICOS (src/lib/simbolos-vivos/modelo.ts): los cuatro
//      módulos, el gran ojo, la zona cero, el mercado, la radio, el cuaderno,
//      el universo, la academia, la memoria, la guerra, el orden y la lupa —
//      dibujados a mano en un lienzo de 48, cero imágenes, cero iconos.
//   ② LA FÁBRICA DE SIGNOS: sigiloDe(id) compone un signo determinista
//      (djb2 con finalizador) para CUALQUIER sala o puerta: dos salas nunca
//      comparten signo y el mismo id siempre pinta el mismo. Medido: 2.000
//      ids seguidos → 2.000 signos distintos; 100 rutas reales → 99.
//   ③ LA VIDA (src/lib/simbolos-vivos/estado.ts): cuatro humores que salen
//      de la casa real, no del azar — reciente (nunca entrado o recién
//      actualizado → chispas de «?»), ira (tarea empezada y sin terminar en
//      ese módulo → temblor, rojo y rayo), importante (pulso determinista
//      de la casa o evento nuevo de la bitácora → temblor suave, anillo de
//      energía, cambio de posición y ojos que miran a los lados) y calma
//      (respira). Visitas, pulso y fuego viven en localStorage (vg-vida-v1).
//   ④ DECORADA ENTERA: el menú de la cabecera, las tarjetas de módulo de la
//      portada, el vestíbulo de cada módulo (una isla de signo por sala) y
//      la franja nueva de la portada con los cuatro signos vivos.
//   ⑤ LA SALA NUEVA /simbolos: el gran ojo, los módulos, las salas con su
//      signo y los cuatro humores provocados a mano para leer el lenguaje.
//   ⑥ LEYES: animación solo transform/opacity (60 FPS), se apaga con
//      prefers-reduced-motion, cero dependencias nuevas y las cadenas nuevas
//      en los 8 idiomas.
// v442.4 · GLOBAL DANGER, ESTÁTICO Y CON UNA SOLA PORTADA — la casa vive en Cloudflare Workers
// (plan gratis, 10 ms de CPU por petición) y el parte del planeta pesa 1 MB con
// 320 puntos proyectados. Con `revalidate = 900` el render caía cada cuarto de
// hora y en la primera medida en vivo se caían 7 de 20 peticiones con 503.
// Ahora se regenera cada hora, se guarda en la caché de la casa y la página lo
// dice con esas palabras: «se regenera cada hora».
// v444.0 · EL MUNDO MUERTO — el esqueleto de lo que nos mata. Mandato del
// Dueño: «un nuevo diseño del mundo muerto: un esqueleto recreado a la
// perfección hasta el mínimo detalle», con los módulos crudos de tráfico de
// personas, rutas de órganos y «ver pedófilos cerca», y «otros 10 módulos
// dentro del esqueleto repartidos por sus partes», todos sobre la muerte.
//   ① EL ESQUELETO: «Full adult skeleton, standing» (Innerscene, CC0), 238
//      huesos con su nombre anatómico (C1…L5, costillas 1-12, carpos,
//      falanges, dientes). 10,6 MB → 2,55 MB (texturas WebP 1024 + meshopt),
//      servido desde /public/mundo-muerto. three.js por import() dentro del
//      visor: la página no lo carga hasta que hace falta.
//   ② LA ESCENA (components/mundo-muerto/escena.ts): luces que siguen a la
//      cámara, material por región con brillo propio, raycast al pasar y al
//      tocar, lámina anatómica con punto, línea y número; al elegir, la
//      cámara vuela a la región y el resto del cuerpo se hunde en la sombra.
//      Tiempo real (no por fotograma), DPR ≤ 1,75, pausa fuera de pantalla y
//      con la pestaña oculta, reducir movimiento y limpieza total.
//   ③ LOS TRECE MÓDULOS (lib/mundo-muerto/modulos.ts), de la cabeza a los
//      pies: pena de muerte, periodistas asesinados, sobredosis, suicidio,
//      depredadores cerca (solo registros oficiales, sin nombres ni
//      direcciones), muertes en el trabajo, trata de personas, feminicidios,
//      aire tóxico, rutas de órganos, muerte materna, carreteras y migrantes.
//      Cada cifra con su fuente y fecha; lo que no mide, dicho.
//   ④ LAS PÁGINAS: /mundo-muerto (visor, reloj de ritmo medio, lámina) y
//      /mundo-muerto/[modulo] (13 fichas estáticas con mapa SVG de rutas
//      documentadas, casos, registros, señales y líneas de ayuda RD).
//      force-static: cero CPU de servidor en el plan gratis.
// v445.0 · LOS MÓDULOS AL MENÚ — el Dueño: «los símbolos y los módulos siguen
//   normales y todo debe estar en el menú principal».
//   ① EL MENÚ DE ARRIBA: las cuatro puertas que son MÓDULO (Redacción, Mundo,
//      Saber, Casa) llevan su signo vivo más grande (28, marco 38) y con sus
//      ojos; Orden, Buscar y Mercado quedan más pequeños (22). El orden
//      sigue FIJO: nunca se reordena ni se reshufflea.
//   ② EL MENÚ DEL MÓVIL: la barra inferior pasa a ser Inicio + los cuatro
//      módulos, cada uno con su signo único y vivo. En vivo no se pierde:
//      entra en la hoja de MÁS.
//   ③ LA PORTADA: el signo del módulo crece a 42 y manda en su tarjeta;
//      la franja «Los signos de la casa tienen vida» queda al lado.
//   ④ NUEVO SIGNO: INICIO (la V del expediente del piloto), el decimosexto
//      sigilo único dibujado a mano.
// v446.0 · LAS PUERTAS QUE FALTABAN — cinco salas con página, con datos y con
//   mantenimiento, que ningún módulo nombraba. Se llegaba a ellas sólo
//   escribiendo la dirección: /abandonados, /desastres, /votacion, /simbolos
//   y /trailer. La casa ya tuvo esta enfermedad una vez (v436.9, ocho salas
//   enterradas) y vuelve a pasar cuando una sala se construye y no se cuelga
//   de su módulo. Aquí se cuelgan, sin duplicar ninguna.
//   · EL MUNDO: /abandonados y /desastres, que ya asomaban dentro de
//     Global Danger pero no tenían puerta propia en el módulo.
//   · LA CASA: /votacion, /simbolos y /trailer.
//   Y DOS PUERTAS QUE MENTÍAN, medidas contra el sitio publicado (115 puertas
//   probadas una por una: 113 en 200 y dos en 308):
//   · /vertigo era un 308 a /en-vivo desde v436.6, y /en-vivo ya tiene puerta:
//     se quita (no se pierde nada, la sala está en «En vivo»).
//   · /ciencia/buscar era un 308 a /buscar desde v434.1, y lo que prometía
//     —filtros por disciplina, tipo editorial y nivel de evidencia— vive en
//     /ciencia, que ya es la puerta «Centro»: la promesa se escribe ahí y la
//     puerta falsa se retira.
//   Resultado: 113 puertas, todas con página propia, ninguna repetida.
// v457.2 · EL RÓTULO VUELVE A COINCIDIR CON EL CÓDIGO.
//   El 2-dic el rótulo se quedó en v446.0 (LAS PUERTAS QUE FALTABAN) mientras
//   el código siguió creciendo por encima: v447.0 LA CASA SE CONSTRUYE UNA VEZ,
//   v447.1 EL RESCATE DE LA PUERTA, v457.0 EL NEXO + EL DIOS DE LA GUERRA y
//   v457.2 LA PUERTA MUERTA VUELVE. Medido en el sitio publicado: /api/health
//   decía «v446.0» con el código de v457.2 dentro — la casa no puede mentir
//   sobre su propia versión. Aquí se pone al día; ninguna otra línea cambia.
// v458.0 · EL UNIVERSO ALIEN — mandato del Dueño: «publícalo ¡YA» (trabajo
//   local del módulo aliens transferido a producción por el workflow
//   Cloudflare; Vercel fuera de cuota).
//   ① EL MÓDULO (/aliens): un universo alienígena completo en el navegador —
//      mundos generados con biomas fractal, seis civilizaciones con razas,
//      personajes, recursos, noticias y eventos — sin red: todo se genera y
//      se guarda en localStorage.
//   ② LA ZONA CERRO: la cápsula con energía, piezas, motores,
//      automatización, claves, tecnologías y el agujero negro que erradica o
//      aisla. Datos dinámicos por el cliente: la página se construye una vez
//      (`revalidate = false`), nada de force-dynamic, cero CPU en el Worker.
//   ③ EL HERMANO LEGENDARIO: golpe al jugador como EVENTO ALEATORIO —
//      el Hermano que vendrá nunca se sabe ni cuándo; su leyenda solo se
//      revela al impactar, y el jugador puede resistir el golpe.
//   ④ EL HERMANO DIVINO: blanco brillante y dorado; habla del mundo, los
//      tiempos, Enoc, el diluvio y las religiones, con cada emoción como una
//      ENERGÍA (8 emoquias con su discurso).
//   ⑤ GALERÍA CON FOTOS REALES: seis razas, imágenes reales (no IA).
//   ⑥ INTEGRACIÓN: módulo «Los aliens» en el menú (modulos.ts) y ficha en el
//      atlas de portadas.
// v459.0 · EL ECOSISTEMA 3D — mandato del Dueño: que Vanguard supere a lo
//   moderno: módulos de información en 3D, animaciones bien hechas y una
//   sección «Vanguard ecosistema» con un CÍRCULO 3D donde sacar módulos,
//   mapas, explorar y crear archivos, relacionarlos y verlos sobre una MESA
//   PERSONAL estilo Zona Cero.
//   ① /ecosistema pasa de página plana a CÍRCULO 3D INTERACTIVO (three.js):
//      toro orbital, núcleo pulsante, partículas ambientales y las diez
//      familias como nodos orbitales con labels en pantalla.
//   ② CLIC PARA SACAR: al tocar un nodo, la familia sale del círculo (pull-
//      out animado) y se desuera su módulo de información — módulos, mapas
//      y archivos clasificados automáticamente por su ruta (mod/mapa/archivo).
//   ③ MESA PERSONAL (Zona Cero): lo que se saca cae sobre la mesa; se pueden
//      CREAR ARCHIVOS propios (nota personal) y RELACIONAR dos items con un
//      motivo. La mesa vive en el aparato (localStorage), no en la base.
//   ④ PAGINA LÍVIANA: cliente «use client» con render propio (WebGLRenderer,
//      IntersectionObserver para pausar la escena), revalidate = false, nada
//      de force-dynamic, cero dependencias nuevas (reusa three@0.185.1).
//   ⑤ INDICE DESDE EL REGISTRO: el índice de las experiencias sigue saliendo
//      del mismo registro que la portada — la lista no se escribe dos veces.
// v459.1 · EL ECOSISTEMA 3D — PULIDO (mandato del Dueño: seguir puliendo
//   Vanguard en todo). Ronda de calidad sobre el círculo 3D, sin cambiar
//   el contrato: la misma capa de datos, la misma página liviana.
//   ① ANIMACIÓN DE CALIDAD: núcleo con halo y anillo pulsante, el toro
//      wobbla al girar, los nodos orbitan con leve flotación vertical y
//      el pull-out se suaviza con un bob (suave, no un salto).
//   ② INTERACCIÓN RESALTAR: hover con raycast — el nodo crece y se
//      enciende; el cursor cambia a puntero; la rotación frena al hacer
//      foco (hover o nodo sacado) y vuelve a su ritmo al soltar.
//   ③ ACCESIBILIDAD: RAIL de las diez familias bajo el círculo — la
//      selección funciona sin el 3D (teclado, móvil, WebGL ausente).
//   ④ PREFER-REDUCED-MOVE: la animación se reduce cuando el sistema
//      lo pide; la escena sigue siendo interactiva y fija.
//   ⑤ MESA PERSONAL: items con «✕ quitar» y relaciones con «✕» para
//      desvincular; estado vacío con guía de cómo empezar.
// v459.2 · GOBIERNO — mandato del Dueño: Vanguard debe ser lo que
//   prometió — TODO lo del gobierno (herramientas, información, lo que
//   necesitamos, la información que NO es fácil de encontrar) — y
//   aprovechar al máximo las mecánicas que ya tiene la casa.
//   ① MÓDULO GOBIERNO (/gobierno): herramientas calculadas en el
//      navegador (plazos y fechas, edad, salario por horas, formato de
//      cédula/RNC), la guía de acceso a la información pública (Ley
//      200-04), directorio de instituciones, glosario y tipos de normas.
//      Cero red, cero BD: todo se calcula y se explica en el cliente.
//   ② INTEGRACIÓN TOTAL (las mecánicas exploitadas al máximo): módulo
//      en el menú, ficha en el atlas de portadas, registro en el Núcleo
//      y familia 11 del ecosistema 3D — sacable a la mesa personal.
// v459.3 · GOBIERNO (II) Y LO MORBOS — mandato del Dueño: seguir
//   añadiendo a Vanguard — las cosas aburridas y las cosas de morbo.
//   ① GOBIERNO (II): dos herramientas fiscales más calculadas en el
//      navegador — ITBIS (18% general, 16% reducida, 0% exportación,
//      y extracción del impuesto desde un precio final) e ITB de
//      bienes raíces (3%). Y más contenido aburrido que se necesita:
//      8 trámites comunes con su documentación y 8 tipos de
//      documentos oficiales.
//   ② LO MORBOS (/morbo): el módulo de curiosidades morbosas —
//      cementerios famosos, la ciencia forense de la hora de la muerte,
//      catástrofes en cifras, curiosidades de lo que se conserva y
//      mitos vs realidad. Verdad, sin morbo gratuito.
//   ③ MECÁNICAS EXPLOTADAS AL MÁXIMO: módulo morbo en el menú, ficha
//      en el atlas, registro en el Núcleo y familia 12 del ecosistema
//      3D — sacable a la mesa personal.
// v459.9 · GUIA-PUBLICAR-AGENTES — kit de publicación para las otras agentes.
// v459.8 · LA CRÍTICA — EL DESTRUCTOR Y EL CONSTRUCTOR.
// v459.7 · PULIDO DE NAVEGACIÓN — EL MAPA DE LA CASA + FINANZAS.
// v459.6 · PULIDO — GOBIERNO (IV) Y LO MORBOS (III).
// v459.5 · FIX DE BUILD — Next 16 rechaza `ssr:false` en Server Components.
// v459.4 · GOBIERNO (III) Y LO MORBOS (II) — mandato del Dueño: seguir.
//   ① GOBIERNO (III): dos herramientas más calculadas en el navegador
//      — HORAS TRABAJADAS (entre dos horarios, con descanso) e INTERÉS
//      SIMPLE (capital, tasa anual, plazo). Y la sección de LEYES QUE SE
//      MENCIONAN SIEMPRE: Constitución, 200-04, Código de Trabajo
//      (16-92), Tránsito (241-91), Protección al Consumidor (363-08) y
//      Código Civil, en una línea cada una.
//   ② LO MORBOS (II): la DESPUESTA de la descomposición paso a paso
//      (etapas de la ciencia forense), 3 cementerios más, una pandemia
//      en cifras (gripe española 1918), 3 curiosidades más y mitos vs
//      realidad (segunda ronda). Todo real, sin morbo gratuito.
// ── v472.0 LA COBERTURA TOTAL — MISIÓN 002: los 110 módulos del censo y las
// 210 salas del árbol, al fin en el mismo universo. ① Las doce habitaciones
// invisibles (cuartel, taller, aliens, dark-history, war-humanity, global-
// danger, desastres, votacion, mercado, simbolos, visita y la ficha de
// módulo) entran al registro con sus dependencias. ② Las familias declaran lo
// que ya era una sola cosa: familia-juego, familia-desconocido, /mapa canónico
// del índice y las puertas compartidas con su canónico escritas. ③ Se cierran
// las islas de enlaces (la sala /lingua recibe por fin su puerta de entrada) y
// se regeneran censo y grafo: 210 páginas cubiertas, cero huérfanas.
// ④ El TAMIZ vuelve a leer ?tipo= de la URL; /api/desastres se cataloga y el
// fantasma /api/voz se retira del mapa. Pruebas de la casa: arquitectura 15/15,
// núcleo 30/30 (antes: 2 y 5 fallos).
// ── v473.0 LOS DEPARTAMENTOS EN PIE — MISIÓN 002 · FASES 4+5 («ejecuta
// también»). ① FASE 4, frotamiento sin romper: cinco APIs migradas al contrato
// conManejo una a una (desastres, health, ciencia, cronica, fama — cuerpos
// legados intactos), ISR honesto donde el dato lo permite (desastres 5 min,
// fama 60 s), herramienta comparar-schema.mjs (prisma vs D1) con self-test,
// censo y grafo re-ejecutados EN CADA RELEASE desde CI, los 4 documentos
// obsoletos sincronizados con la realidad (README, HANDOFF, AGENTS,
// VANGUARD_ARCHITECTURE) y la CSP entrando en modo REVISIÓN (report-only) con
// /api/csp-report anotando cada violación. ② FASE 5, los departamentos: seis
// piezas reales — /metodologia (la metodología pública), /tecnologia
// (cronología de inventos + comparador de baterías con origen por fila),
// /crecimiento (el panel que declara NO DISPONIBLE lo que la casa no mide),
// /herramientas/resumen (el guion verificable), la ficha de autoría y
// metodología en /noticia/[id] y el reporte de errores por página (reusa
// /api/denuncias, sin tablas nuevas) — más el estado de sala único del
// departamento de Experiencia. 214/214 páginas con enlaces, cero huérfanas.
// ═══════════════════════════════════════════════════════════════════
// v474.0 EL ARCHIVO QUE NUNCA CALLA — MISIÓN 002 · cierre de departamentos.
// ───────────────────────────────────────────────────────────────────
// ① CABLES: /noticia/<id> ya no se rinde. La resolución es de dos vidas —
//    tabla (cuid) y archivo vivo (clave base64 de la URL, el mismo código de
//    /lectura): resolverCable() en src/app/noticia/[id]/page.tsx. Los cables
//    vivos del feed, los de WhatsApp y los de Google se LEEN, con ficha de
//    autoría y puerta al formato «30 segundos» (/lectura/<clave>). Antes
//    caían en «Cable no disponible» porque solo se miraba la tabla.
// ② EL ARCHIVO QUE NUNCA CALLA (busqueda.ts, relaciones.ts): cuando la tabla
//    no responde (proveedor fnt:cables con fallo:true en producción), la
//    búsqueda, las fichas y los cables relacionados respiran del archivo vivo
//    de la casa (obtenerNotas, memo 60 s). Fechas siempre envueltas en
//    new Date() — el patrón que mantenía /lectura vivo. Nada se inventa:
//    son títulos y resúmenes que el medio publicó.
// ③ IA RECONCILIADA CON EVIDENCIA (pruebas-plataforma): el registro zai
//    declara implementado:true porque ES verdad — ia-gateway.ts llama al
//    gateway con fetch real. La aserción «todos false» era del mundo v452;
//    ahora el invariante es más fuerte: todo implementado DEBE tener cliente
//    real y nombrarlo. Un true sin cliente vuelve a ser mentira cazada.
// ④ LOS ONCE SIGUIENTE DE DEPARTAMENTOS: serie real del Banco Mundial con
//    gráfico SerieSvg y CSV (/api/datos/serie, /datos); buscador de lugares
//    con ficha y bbox OSM (/api/mapas/buscar, /mapas); cadena trófica como
//    MODELO etiquetado (/labs); especies de RD con estado UICN (/ecosistema);
//    ficha cultural de país con JSON-LD Place (/mundos); taller de idiomas y
//    patrimonio (/lingua); ejemplo y contexto por acontecimiento (/ciencia);
//    actividad y acreditación DECLARADA (/academia); reportaje largo con
//    créditos («El reparto de África», /reportajes); Crossref+arXiv vivos en
//    búsquedas (fnt:ciencia); fronteras por período del atlas: mecanismo
//    declarado (la carga D1 es del dueño — tabla nueva prohibida en misión).
// ⑤ SIN ROMPER NADA: /lectura intacto, shape de /api/news intacto, contratos
//    de ficha intactos, cero rutas borradas, cero módulos eliminados.
// ═══════════════════════════════════════════════════════════════════
// ── v474.1 EL ESTUDIO — MISIÓN 002: VANGUARD CREATOR ECOSYSTEM (el v474.0 de
// esta misma fecha se lo llevó EL ARCHIVO QUE NUNCA CALLA: se rebasa y se
// renumera, como manda el protocolo de la casa; nada de force-push).
// El primer recorrido de creación COMPLETO: entrar → elegir plantilla →
// modificar → probar → guardar → publicar. ① NIVEL 1 sin programar: cinco
// plantillas jugables (el tutorial «El primer mundo» enseña el oficio en tres
// minutos), tablero de 20×20 pintado con colores deterministas (cero imágenes),
// biblioteca de nueve piezas, siete terrenos, hora que oscurece el mundo de
// verdad, niebla y acento; colocar, mover al personaje, propiedades, duplicar.
// ② NIVEL 2: lógica visual de bloques — tres eventos, condiciones con cinco
// operadores sobre marcadores y siete acciones cerradas; las pruebas cazaron
// un bug real del motor (las condiciones se filtraban antes de aplicar los
// efectos: una regla que sube el marcador no despertaba a la que depende de
// él) y quedó corregido encadenando condición y estado vivo. ③ NIVEL 3
// (semilla honesta): el mundo es JSON abierto —puerta de las herramientas
// propias— dentro de un intérprete cerrado: sin eval, sin red, sin acceso a
// la casa. ④ PUBLICACIÓN: kind «mundo» en la comunidad que YA existía
// (UgcItem) con el moderador IA, el muro y la recompensa; cero tablas nuevas
// y cero migración de D1; el servidor valida con el MISMO módulo que el
// editor. Galería, ficha, reproductor real y remezcla que no toca el original.
// ⑤ ESTUDIO: herramientas, biblioteca, escenario, propiedades, versiones,
// autoguardado, deshacer y rehacer, tutorial que se marca solo y las cadenas
// en los OCHO idiomas. ⑥ SEGURIDAD y pruebas: presupuesto por mundo (160
// objetos, 60 reglas, 20 KB, 600 pasos) y 38 comprobaciones propias que
// COMPILAN Y EJECUTAN la librería, en la puerta del CI.
// ── v474.2 EL ESTUDIO — la galería dejó de mentir. Publicado un mundo en
// producción a las 18:12, cinco minutos después /estudio/galeria seguía
// diciendo «Todavía no hay mundos»: la cabecera confesaba `x-nextjs-cache:
// STALE` con `stale-time: 300` y ninguna regeneración detrás — en este Worker
// el ISR no tiene almacén incremental que reescribir, así que `revalidate`
// equivale a congelar la foto del build. La galería y la ficha del mundo pasan
// a dinámicas (una lectura de D1 por visita, milisegundos de CPU) y la suite
// gana la comprobación que impide volver atrás. El mundo publicado sigue vivo
// y aprobado por el moderador: la casa no se toca, se corrige.
// ── v475.0 EL ÍNDICE VIVO — MISIÓN ESPECIAL: VANGUARD UNIVERSAL NAVIGATION.
// «Una persona debe poder entrar, escribir lo que busca, encontrarlo, abrirlo,
// utilizarlo, guardarlo y regresar sin perderse.» Eso es lo que hay:
// ① EL ÍNDICE: tools/navegacion/indice.mjs lee el censo (222 páginas reales)
// y el registro del Núcleo (125 módulos) y escribe indice.json con el título
// que cada página declara de sí misma — 161 lo declaran; las demás entran con
// su ruta legible y así se dice. Se coteja con el árbol en el CI: si alguien
// añade una página y olvida el índice, el release no sale.
// ② LA BÚSQUEDA: motor puro (src/lib/navegacion/buscar.ts) con sinónimos de la
// calle («jugar» → cuartel, «crear» → Estudio, «dinero» → Finanzas), erratas
// con Damerau-Levenshtein («estduio», «goberno»), cobertura de palabras y
// ranking con la importancia MEDIDA de cada ruta (cuántas puertas del censo
// llevan a ella) — cero popularidad inventada. Filtros por familia, búsquedas
// recientes y, cuando no hay nada, la corrección más honesta posible.
// ③ EL MENÚ, PRIMERO: el botón del índice abre las cinco familias del Núcleo
// con sus 125 módulos, lo tuyo, lo que se puede crear, novedades y una TIRADA
// AL AZAR determinista para tropezarse con algo que no se buscaba.
// ④ EL NAVEGADOR: pestañas (12), atrás y adelante con pila propia, favoritos
// por colecciones, historial de 40 y 8 sesiones recuperables — todo en el
// navegador de la persona y saneado a prueba de basura (rutas ajenas,
// javascript:, almacenes manipulados). La casa no guarda por dónde andas.
// ⑤ LO QUE SE INTEGRA, no se duplica: la comunidad se busca con ?q= en el
// endpoint que ya existía; el ⌘K antiguo queda en el árbol declarado como
// superado (nada se borra); la portada nueva, que no monta cabecera, recibe
// la capa universal. Y 39 comprobaciones nuevas en el CI que COMPILAN Y
// EJECUTAN la librería con los tres perfiles del mandato.
// ═══════════════════════════════════════════════════════════════════
// v476.0 LA PRESENTACIÓN — el Dueño habla y la casa obedece: «no me gusta
// ese menú de Vanguard; regresa al anterior, pero mejorado, más hermoso
// visualmente, con movimiento, y tipo presentación: que lo primero que uno
// vea nos llene de curiosidad y ganas de explorar más Vanguard».
// ───────────────────────────────────────────────────────────────────
// ① LA PORTADA VUELVE A SER LA PRESENTACIÓN (src/app/page.tsx): la capa del
//    menú universal (botón + paleta + franja) que se montó ENCIMA de la casa
//    en v475.0 se retira de la primera pantalla — el universo, el ojo y la
//    curiosidad primero. Nada se borra: el índice universal sigue vivo en
//    /navegador, /buscar, /directorio y la lupa clásica.
// ② LA CABECERA VUELVE A SU MENÚ DE SIEMPRE (portada/cabecera.tsx): el
//    BuscadorUniversal con su ⌘K v403.8 (salas, cables, módulos) otra vez en
//    su sitio; el menú universal deja de mandar en todas las páginas.
// ③ LA PRESENTACIÓN EN MOVIMIENTO (rebirth.css): entrada cinematográfica
//    escalonada del héroe, cielo en deriva, el ojo que respira, anillos que
//    giran, el oro de «universos.» que destella, botones con brillo de paso,
//    subrayados que se deslizan, tarjetas que se encienden con su color y la
//    casa que se presenta sección a sección al deslizar. Todo CSS puro (GPU,
//    barato en móvil) y apagable con prefers-reduced-motion.
// ④ LA CURIOSIDAD TIENE BOTÓN («✦ Sorpréndeme»): la serendipia del menú
//    universal se casa con la presentación — tirada honesta al azar con la
//    misma librería (navegacion/descubrir) que aterriza en un destino REAL
//    del catálogo. Lo que se descubre, se descubre de verdad.
// ⑤ LAS PRUEBAS SE RE-ALINEAN AL MANDATO NUEVO (pruebas-navegacion, 40/0):
//    las aserciones que fijaban el menú universal «lo primero» codificaban la
//    dirección que el Dueño acaba de revertir; ahora fijan que la cabecera
//    lleva SU menú y una sola lupa, que la portada es la presentación SIN
//    capa encima, y que el índice universal sigue montado y vivo. Más
//    fuertes en la dirección nueva, nunca más flojas.
// ═══════════════════════════════════════════════════════════════════
// (anterior) export const APP_VERSION = "v476.2";
// (anterior) export const APP_CODENAME = "EL TABLÓN";
// (anterior) export const APP_VERSION_ANTERIOR = "v476.27"; // La portada sirve (de la casa)
// (anterior) export const APP_VERSION = "v476.4";
// (anterior) export const APP_CODENAME = "EL CONTRATO DE IDENTIDAD";
// (anterior) export const APP_VERSION_ANTERIOR = "v475.0"; // EL ÍNDICE VIVO
// (anterior) export const APP_VERSION = "v476.8";
// (anterior) export const APP_CODENAME = "LA MEDICIÓN HONESTA";
// ── v476.9 LA EDICIÓN HORNEADA — el techo que nadie miraba.
// Producción devolvía 503 · error 1102 en /hoy, /hoy/<fecha>, /api/hoy y
// /api/news: el plan del Worker es Free, 10 ms de CPU por petición, y leer diez
// RSS no cabe ahí. No se arregla optimizando el lector: se arregla sacándolo
// del camino de la petición. `tools/hoy/hornear.mjs` (Node, en CI) compone la
// edición y escribe `src/lib/hoy/edicion-horneada.json`; el Worker solo importa
// ese JSON (cero red, cero parseo, cero 1102). Se hornean los últimos 72 h y
// cada edición lleva su hora: si la de hoy no está en el horno, se dice en los
// ocho idiomas. Cero rutas nuevas, cero rutas borradas, cero tablas, cero
// secretos, cero assets externos. La memoria corta de v476.7 se conserva
// declarada para el día que el plan suba de CPU.
// (anterior) export const APP_VERSION = "v476.9";
// ── v476.11 LA LUPA LIGERA — la hoja de la navegación, partida por donde se
// pinta. `navegador.css` se carga en `layout.tsx`, así que TODO lo que llevaba
// lo bajaba cada visita a cualquier sala (26.979 B · 5.131 B gz). Medido, 57 de
// sus clases no aparecen en ningún `.tsx` fuera de `src/components/navegador/`:
// el menú universal, las familias del Núcleo y la página /navegador entera. Esas
// se van a `navegador-hoja.css`, que se carga con la página del navegador.
// Resultado medido: la hoja global baja a 15.013 B (gz 3.622) y las salas dejan
// de bajar 11.966 B (1.509 B gz) que no usan. Nada se borró: la otra mitad está
// en su hoja, con su propio guardián de movimiento reducido. El menú universal
// sigue declarado y sigue sin montarse (reversión del Dueño en v476.0).
// (anterior) export const APP_VERSION = "v476.11";
// (anterior) export const APP_CODENAME = "LA LUPA LIGERA";
// ── v476.12 EL PESO EN SU SITIO — la hoja de todos, adelgazada a lo suyo.
// `globals.css` se carga en `layout.tsx`: cada visita a cada página la baja
// entera. Medido con el grafo de imports real de la casa (dinámicos incluidos),
// de sus 283.113 B solo 127.427 B los usa un módulo que envuelve el layout:
//   · 94.670 B los pinta el puñado de salas inmersivas (cuartel, sala, tierra,
//     misión, universo, perfil, mundo, espía, worlds, mapas/taller, traductor)
//     → `piel-salas.css`, importada por esas once páginas;
//   · 61.324 B no los usa HOY ningún módulo alcanzable (restos de series v90,
//     v135, v170…) → `sin-dueno.css`, conservada entera y declarada, ya no se
//     envía;
//   · `vivo.css` (12.822 B) solo lo pinta /orden → se carga ahí.
// Resultado: cada visita baja 155.000 B menos (−23,4 KB gz). Nada se borró.
// ── v476.13 EL REPARTO DE ARRIBA — el mismo criterio, en las demás hojas.
// Aplicado a animaciones-generadas, operación, vida, pantallas, un-solo-mundo y
// animaciones: lo que solo pintan ciertas páginas se va a `<hoja>-rutas.css`
// (importada por esas páginas) y lo que hoy no usa nadie, a sin-dueno.css. Las
// 14 hojas del layout bajan de 657.923 B a 453.319 B (gz 108.254), y lo que
// deja de viajar en una visita normal son otros ~85.000 B. Se comprobó regla a
// regla que ninguna se perdió (todas están en el resto, en su hoja de ruta o en
// sin-dueno.css). Nada se borró.
// ── v476.14 EL BARRIDO — la casa, medida de una en una.
// Probando la casa a mano salió lo que ninguna prueba veía: la MISMA ruta
// devolvía 200 en una pasada y 503 · error 1102 en la siguiente. La causa
// medida: con el plan Free, varias peticiones simultáneas comparten los 10 ms
// de CPU del isolate — con 12 en paralelo hasta /api/health devuelve 1102.
// `tools/casa/barrido.mjs` recorre el censo real de rutas, de una en una, N
// vueltas, y clasifica: estable · pide-entrada (400/401/403/405/422, que no es
// fallo) · inestable · caída. Solo las caídas hacen fallar. Primer barrido
// completo (317 rutas, 2 vueltas): 272 estables · 27 piden entrada · 18
// inestables · 0 caídas. Se publica con el número, no con la impresión.
// Y el despliegue deja su propio barrido en el log, como aviso declarado.
// ── v476.17 LA SALA QUE RESPIRA — /espia deja de caerse (renumerada: otro
// agente publicó v476.16 «LA FUENTE VERDADERA» mientras yo cerraba esta).
// Medido: GET /espia → 503 · error 1102 ESTABLE (no intermitente). La sala hacía
// en cada petición 3 lecturas RSS (ONU, OCHA, OMS, OPCW) + 3 consultas Prisma
// sobre 2.012 cables. Con el plan Free (10 ms de CPU) eso no cabe, y
// `revalidate = false` no la salva porque el motor la renderiza al vuelo.
// `tools/espia/hornear.mjs` la cocina en CI con LAS MISMAS funciones de
// src/lib/espia.ts y escribe src/lib/espia/horneada.json; la sala solo LEE.
// Cero red, cero BD, cero 1102. La frescura se dice: `generado` viaja en el
// dato. Y lo que no llegó se declara: fuente en «SIN SEÑAL», no relleno.
// (anterior) export const APP_VERSION = "v476.17";
// (anterior) export const APP_CODENAME = "LA SALA QUE RESPIRA";
// (anterior) export const APP_VERSION = "v476.19";
// (anterior) export const APP_CODENAME = "EL PROGRAMA HORNEADO";
// v476.20 · LA ENTRADA QUE SE EXPLICA — la portada dice qué es Vanguard.
// v476.19 · EL PROGRAMA HORNEADO — la emisora global deja de cocinarse.
// Lo encontró el barrido honesto de la v476.18: `/api/radio/programa` respondía
// 200, 503, 503, 200, 503 en producción, y el 503 traía cuerpo de Cloudflare
// («error code: 1102»): CPU, no un `catch` de la casa. Medido en local con las
// mismas funciones: 10 RSS = 356 ms de red; construirPrograma = ~305 ms de CPU;
// estadisticas = ~165 ms. Con 10 ms de presupuesto no cabe, y s-maxage no lo
// salva porque la API se vuelve a cocinar en cada petición. Y duele más que
// /espia: esta ruta la pide la emisora global, que suena en TODA la casa.
// Ahora `tools/radio/hornear.mjs` hornea en CI las 32 combinaciones reales
// (4 duraciones × 8 idiomas, estilo «cercana») con LAS MISMAS funciones de
// src/lib/radio/* → src/lib/radio/programa-horneado.json (376 KB, 15,9 KB gz);
// la ruta solo lee. Lo que no se hornea se declara en servido.horneado = false.
// Las dos curas salieron en este mismo despliegue: v476.18 y v476.19.
// v476.18 · LA MEDIDA HONESTA — el barrido dejó de mentir sobre la casa.
// El barrido de CI publicó «1 caída: /comparador 503» y «1 inestable:
// /api/conocimiento/explicar 404». Se midieron las dos a mano: /comparador
// respondió 200 en 6 de 6 (el barrido corre justo después de publicar y le
// cobró el arranque del isolate), y /api/conocimiento/explicar devuelve 404 a
// propósito con cuerpo de la casa («No existe un expediente revisado») — es
// una puerta, como un 405. Un instrumento que miente es peor que ninguno: el
// trabajo se va en curar rutas sanas. Ahora: (1) un fallo se re-prueba de a una,
// con aire, antes de llamarse caída, y si se repone se declara «se-repuso»;
// (2) un 404 de /api es puerta y un 404 de página es «enlace-roto»; (3) un 503
// con cuerpo de Cloudflare (1102/1015) se cuenta como plataforma, no como casa;
// (4) --calentar golpea /api/health antes, sin contarlo. Seis estados, y solo
// la caída dura hace fallar el barrido.
// (anterior) export const APP_VERSION = "v475.0";
// (anterior) export const APP_CODENAME = "EL ÍNDICE VIVO";
// (anterior) export const APP_VERSION_ANTERIOR = "v474.2"; // EL ESTUDIO
// (anterior) export const APP_VERSION = "v474.2";
// (anterior) export const APP_CODENAME = "EL ESTUDIO";
// (anterior) export const APP_VERSION_ANTERIOR = "v474.1"; // EL ESTUDIO
// (anterior) export const APP_VERSION = "v474.1";
// (anterior) export const APP_VERSION_ANTERIOR = "v474.0"; // EL ARCHIVO QUE NUNCA CALLA
// (anterior) export const APP_VERSION = "v474.0";
// (anterior) export const APP_CODENAME = "EL ARCHIVO QUE NUNCA CALLA";
// (anterior) export const APP_VERSION_ANTERIOR = "v473.1"; // EL PLANETA CON PIEL
// ── v473.1 EL PLANETA CON PIEL — las siete texturas que se pedían a una
// carpeta que no existe. Verificado en producción, no supuesto: las siete
// rutas de /assets/env/ devolvían 404 (earth-blue-marble, earth-topology,
// earth-night, earth-water, studio.hdr, outdoor.hdr, waternormals). El globo
// de /teatro-3d se quedaba sin piel y el agua del terreno sin ondulación, con
// siete peticiones muertas por visita. ① Las tres pieles NASA que SÍ existen
// se piden por la fuente única de v237 (src/lib/globe-assets.ts) en vez de
// escribirse a mano: /assets/globe/ responde 200 y pesa 213 KB. ② La máscara
// de océanos earth-water.png no existe en el repo: se declara la ausencia y
// el material se ajusta sin inventar la capa (regla de la casa: no se finge).
// ③ El agua genera sus normales por código (teatro3d/texturas-procedurales.ts)
// en vez de pedir waternormals.jpg: cero assets externos, mismo patrón en
// cada visita. ④ Los dos HDRI de glb-engine.ts se retiran con su POR QUÉ
// escrito: el entorno real del teatro siempre fue el RoomEnvironment local.
// Cero rutas nuevas, cero rutas borradas, cero tablas, cero secretos.
// (anterior) export const APP_VERSION = "v473.1";
// (anterior) export const APP_CODENAME = "EL PLANETA CON PIEL";
// (anterior) export const APP_VERSION_ANTERIOR = "v473.0"; // LOS DEPARTAMENTOS EN PIE
// (anterior) export const APP_VERSION = "v473.0";
// (anterior) export const APP_CODENAME = "LOS DEPARTAMENTOS EN PIE";
// (anterior) export const APP_VERSION_ANTERIOR = "v472.0"; // LA COBERTURA TOTAL
// (anterior) export const APP_VERSION = "v472.0";
// (anterior) export const APP_CODENAME = "LA COBERTURA TOTAL";
// (anterior) export const APP_VERSION_ANTERIOR = "v471.0"; // EL TALLER Y LAS FUENTES
// (anterior) export const APP_VERSION = "v471.0";
// (anterior) export const APP_CODENAME = "EL TALLER Y LAS FUENTES";
// (anterior) export const APP_VERSION_ANTERIOR = "v457.2"; // LA PUERTA MUERTA VUELVE (v446.0 EL UNIVERSO ALIEN — módulo aliens publicado (universo, Zona Cero, Hermano legendario, Hermano Divino, fotos reales))
// (anterior) export const APP_VERSION = "v444.0";
// (anterior) export const APP_CODENAME = "EL MUNDO MUERTO";
// (anterior) export const APP_VERSION = "v442.4";
// (anterior) export const APP_CODENAME = "LOS SÍMBOLOS VIVOS";
// (anterior) export const APP_VERSION_ANTERIOR = "v442.0"; // LA OSCURIDAD PROFUNDA
// (anterior) export const APP_VERSION_ANTERIOR = "v441.5"; // GLOBAL DANGER, pulido
// (anterior) export const APP_VERSION_ANTERIOR = "v441.4"; // la franja de portada dice cómo se actualiza
// (anterior) export const APP_VERSION_ANTERIOR = "v440.5"; // GLOBAL DANGER
// (anterior) export const APP_VERSION_ANTERIOR = "v440.4"; // EL ESCAPARATE DEL MERCADO
// (anterior) export const APP_VERSION_ANTERIOR = "v440.2"; // EL SELLO, TAMBIÉN EN LA PORTADA
// (anterior) export const APP_VERSION_ANTERIOR = "v439.1";
// (anterior) export const APP_VERSION_ANTERIOR = "v439.0"; // LA GRAN ENTRADA
// (anterior) export const APP_VERSION_ANTERIOR = "v438.3"; // EL MERCADO SE ENCIENDE
// (anterior) export const APP_VERSION_ANTERIOR = "v438.2";
// (anterior) export const APP_VERSION_ANTERIOR = "v438.1"; // LA PLAZA VIVA // LA PLAZA VIVA
// (anterior) export const APP_VERSION_ANTERIOR = "v438.0"; // LA ENTRADA
// (anterior) export const APP_VERSION_ANTERIOR = "v437.2"; // EL MERCADO DE VANGUARD
// (anterior) export const APP_VERSION_ANTERIOR = "v437.1"; // EL ESTUDIO EN TU IDIOMA
// (anterior) export const APP_VERSION_ANTERIOR = "v437.0"; // EL ESTUDIO EN TU IDIOMA
// (anterior) export const APP_VERSION_ANTERIOR = "v435.2";
// (anterior) export const APP_VERSION_ANTERIOR = "v420.2";
// (anterior) export const APP_VERSION_ANTERIOR = "v420.1";
// (anterior) export const APP_VERSION_ANTERIOR = "v419.0";
// v367.7 LA MÚSICA NO SE ENCIENDE SOLA (sobre v367.6, intacta) — orden del
// Dueño, textual: «la música de Vanguard está un poco; no la pongas automática».
// ① LA RADIO REAL YA NO SE ARMA: en la v367.5 se armaba para el PRIMER gesto
//    (un toque en cualquier sitio la encendía). Él no quiere eso: ahora suena
//    únicamente al pulsar el botón de su chip. `armarRadioReal()` sigue
//    exportada —para no romper importaciones— pero está vacía y lo declara.
// ② LA ORQUESTA DE ORO TAMPOCO REANUDA: `resumeMusicIfWanted()` reanudaba la
//    música sintetizada en el primer clic si el piloto la había dejado
//    encendida la vez anterior. Eso era, exactamente, ponerla automática:
//    ahora devuelve `false` y no arranca nada (el cuerpo viejo queda guardado
//    sin uso, no se borra).
// ③ EL APARATO SIGUE RECORDANDO lo que el piloto eligió, pero ese recuerdo ya
//    no enciende nada: solo pinta el chip. La música de Vanguard empieza
//    siempre por un toque explícito en su botón.
// ④ El chip lo dice en la cara: «Se enciende solo si tú lo enciendes» y
//    «no se enciende sola» en la píldora de la portada.
// (la cadena de versiones anteriores sigue abajo)
// v367.6 EL PERFIL DEL JUGADOR (sobre v367.5, intacta) — orden del Dueño:
// «haz un perfil que cada jugador debe tener, acceder bien a Vanguard, los
// permisos, código y un perfil con agregar una foto y una personalización
// amplia»; y en la misma tanda, «sigue agregando copiando y agregando».
// ① EL CARNET DE SEIS PIEZAS (src/lib/perfil-jugador.ts): alias, foto, bio,
//    cuenta, modo elegido y código guardado. Cada jugador ve de un golpe lo que
//    le falta, con la puerta real para completarlo. Nada escrito a mano: el
//    carnet se calcula del estado vivo.
// ② EL CÓDIGO DEL JUGADOR: `VG-XXXX-YYYY` derivado de `huellaDe()` del carnet
//    v359 (misma persona → mismo código), para que dos jugadores comprueben que
//    hablan con el mismo. Se dice claro que NO es una contraseña.
// ③ LOS PERMISOS LEÍDOS DEL CENSO: la tabla sale del campo `permiso` de los
//    módulos de `nucleo/registro.ts`; el nivel (invitado / jugador /
//    jugador verificado / dueño) se deriva de la sesión real de /api/auth/me,
//    y se listan las puertas que aún no abre. Cero cuenta fingida.
// ④ LA FOTO, EN EL APARATO: se reduce con el canvas del navegador a 320 px y
//    JPEG 0.82, con tope de 300 KB medido; se guarda en el mismo store del
//    perfil. No viaja a ningún servidor y la sala lo dice con esas palabras.
// ⑤ PERSONALIZACIÓN AMPLIA: las nueve piezas de la casa en una pantalla — foto,
//    countryball, banner, marco, bio, país favorito, facción, firma 3D y alias —
//    cada una con el archivo real que la guarda a la vista.
// ⑥ /perfil: la sala server (metadata, JSON-LD ProfilePage, procedencia y
//    puertas al núcleo) con el panel cliente, y su registro `mod:perfil-jugador`
//    en el censo (permiso público: el carnet se puede ver sin cuenta).
// ⑦ EL CATÁLOGO SIGUE: de 140 a 160 piezas reales, con la sala nueva incluida.
// (la cadena de versiones anteriores sigue abajo)
// v367.5 LA RADIO REAL EN EL VANGUARD PÚBLICO (sobre v367.4, intacta) —
// mandato del Dueño, textual: «que la música esté ya toda en el Vanguard
// público y se pongan aleatoriamente en el Vanguard» y, en la misma tanda,
// «sigue agregando las 100 ideas Vanguard, cópialas».
// ① EL MOTOR ALEATORIO (src/lib/musica/radio-real.ts): las trece pistas
//    REALES del catálogo se barajan (Fisher-Yates) y se ponen solas, una tras
//    otra, en todo el sitio público — no dentro de una sala, sino en el
//    reproductor global que vive en la portada y no se desmonta al navegar.
//    Si una pista termina, entra la siguiente; si un enlace falla, se salta
//    y lo dice; a los tres fallos seguidos se para en vez de fingir que suena.
// ② LEY DE UNA SOLA VOZ: la radio real apaga el motor sintetizado al
//    encenderse y el motor sintetizado apaga la radio real al arrancar. Nunca
//    dos músicas a la vez en la misma casa.
// ③ CERO AUTOPLAY ENGAÑOSO: ningún navegador deja sonar sin un gesto, así que
//    la radio se arma para el PRIMER gesto del piloto (toque, tecla o rueda) y
//    arranca ahí mismo. Si la paró a mano, su decisión manda y no se enciende.
// ④ EL CHIP EN LA PÍLDORA (src/components/vanguard/radio-real-chip.tsx): se
//    ve en la portada, siempre a la vista, con la pista, su licencia y su
//    fuente (archive.org), el botón de encender/parar y el salto al azar.
// ⑤ EL CATÁLOGO SIGUE CRECIENDO (/catalogo): de 100 a 140 piezas reales —
//    20 puntos de datos, 12 motores y 8 paneles más, todos archivos que ya
//    existían en el árbol. La cifra del título se calcula desde TOTAL_REAL.
// (v367.4 fue la versión anterior antes de la v367.5: la cadena sigue abajo)
// v367.0 EL IMÁN GLOBAL (sobre v366.0, intacta): quincuagésima ronda del
// autociclo y el mandato del Dueño («agrega estos tipos de navegación en
// TODO Vanguard, funcióanlo todo y haz Vanguard hermosamente adictivo» —
// con el dossier de retención de las plataformas top y las cartas que aún
// no había visto). El imán sale de la biblioteca y cruza toda la casa.
// ① LA FRANJA DEL IMÁN EN LA PORTADA (home-panel): «EL IMÁN DE LA CASA —
//    lo que te queda por cazar» con números REALES de los stores — EL
//    DEBER DE HOY (misiones del reloj central + caducidad REAL en el
//    mismo latido de 1s, cero relojes nuevos: ley v196/v324), EL ESCALÓN
//    (nivel→nivel+1 con la barra real xpForLevel + rango getRankForLevel)
//    y TU COLECCIÓN DE GUERRA (X/55 cartas de las TRES familias con sellos
//    reales — las cartas del mandato v363 VISIBLES desde la portada).
// ② EL BONO EN UN TOQUE (fricción cero): el sorteo del día se cobra desde
//    la PORTADA (reclamarBono + addCoins con su concepto) — el monto
//    sigue siendo la sorpresa; el DORADO se anuncia como en la cátedra.
// ③ LA MADRIGUERA CRUZA LA CASA (madriguera-album.ts, nuevo): EL PUENTE —
//    canal de UI de UN disparo (no persistido, initializer puro, ley
//    v335): el álbum deja destino y la biblioteca despierta CON la ficha
//    abierta (cuenta como lectura, +15 XP); la biblioteca deja destino y
//    el álbum despierta EN su familia (jamás auto-abre cartas selladas).
//    Los saltos se derivan SIEMPRE de datos reales: la constitución del
//    MISMO país (líder→carta magna), el arma y el tablero de SU ÉPOCA
//    (año del mando del catálogo v130 / centro real de la guerra v166),
//    el líder del mismo país y la guerra de la época al volver — empate
//    por id: determinista, como la madriguera v366.
// ④ LA MADRIGUERA DEL ÁLBUM (fichas-panel): «DE AQUÍ SALTA A» en los
//    detalles de LÍDERES e HISTORIA + barras de aversión a la pérdida en
//    las TRES familias («SOLO TE FALTAN N PARA COMPLETAR» con turnos de
//    escáner reales). QA: suite +2 pines, arnés visual v367 (PORT 3660).
// v366.0 EL IMÁN (sobre v365.0, intacta): cuadragesima-novena ronda del
// autociclo y el mandato del Dueño — la ciencia de retención de las
// plataformas top (Amazon, AliExpress, TikTok Shop) aplicada a la escuela
// con la honestidad de la casa: flujo, recompensa variable, aversión a la
// pérdida, urgencia real y madriguera. ① LA MADRIGUERA DE LA BIBLIOTECA
// (biblioteca-data.ts + panel): cada ficha abre la siguiente — «DE AQUÍ
// SALTA A» con 2-3 saltos derivados SIEMPRE de los datos reales de las
// tres estanterías (misma época, misma región, misma familia; el empate
// se resuelve por id: misma respuesta siempre), un toque abre la ficha
// destino de CUALQUIER sala y la cuenta como lectura (+15 XP). ② EL BONO
// SORPRESA DEL ARCHIVO (recompensa variable honesta): cada día el archivo
// sortea UN bono con el PRNG del examen + reloj central (ley v324) — el
// MISMO para toda la escuela, el monto YA decidido (15-60 mon; 1 de cada
// 8 días DORADO 60-120, regla publicada REGLA_BONO), el toque lo cobra
// UNA vez (reclamarBono, persistido en vg364-biblioteca; firma el día).
// ③ EL ESCALÓN SIGUIENTE (aversión a la pérdida con datos reales): en EL
// REGISTRO, «SOLO TE FALTAN N XP PARA EL NIVEL X» con barra real
// (xp/xpForLevel) + rango del escalón (getRankForLevel) y «N fichas para
// que la cátedra te llame {titulo}» (nivelLectorSiguiente). ④ EL EXAMEN
// ES DE TODOS (prueba social honesta + urgencia real): «EL MISMO EXAMEN
// PARA TODA LA ESCUELA — a medianoche caduca y nace otro» (determinista
// por día; cero relojes nuevos, ley v324). ⑤ NUEVA EN LA ESTANTERÍA
// (anticipación): las fichas sin leer lucen chip «nueva» — es verdad que
// no la leíste. Cero efectos nuevos en el panel (ley v335): todo gesto y
// función pura. QA: suite +2 pines, arnés visual v366 (PORT 3650).
// v365.0 LA ARMERÍA DEL MUNDO (sobre v364.0, intacta): cuadragesima-octava
// ronda del autociclo y el mandato del Dueño («sigue y no solo armas
// nucleares, si no todas las armas posibles; y la carta así que
// obligatoriamente se vea, y que se vea feo si uno se va incompleto»). (1)
// LA ARMERÍA DEL MUNDO (biblioteca-armas-data.ts, nuevo): la estantería
// ARSENAL con 44 dossiers escolares en NUEVE familias — NUCLEAR (Manhattan,
// Little Boy/Fat Man, RDS-1, Tsar Bomba, 596, Dimona, Pokhran/Chagai, Corea
// del Norte), QUÍMICA (Ypres, sarín/Novichok, Agente Naranja, CWC),
// BIOLÓGICA (Unidad 731, viruela colonial, ántrax, BWC), BLINDADA (T-34,
// Tiger, Abrams, Leopard 2, RPG-7), AÉREA (Spitfire, B-29, F-16, F-35,
// Su-27), NAVAL (Yamato, superportaaviones, submarinos balísticos, Fujian),
// MISILES (V-2, ICBM, Tomahawk, HIMARS, Patriot/S-400, hipersónicos),
// DRONES (Reaper, Bayraktar, Shahed-136, FPV) y CIBERNÉTICA (Stuxnet,
// NotPetya, ASAT, guerra electrónica) — cada dossier con clase (PROGRAMA/
// SISTEMA/ARMA/REGLA/DEFENSA), año, «por qué cambió el mundo», dato para el
// examen y NOTA HONESTA donde la fuente se mueve; la REGLA DE LA SALA está
// publicada y la ficha la confiesa: «archivo escolar — enseña
// consecuencias, no recetas» (cero manuales de fabricación: eso no es
// historia). Sanity en la propia fuente (resumen vacío, año fuera de rango,
// id duplicado → error). (2) LA CUARTA SALA (biblioteca-gran-panel.tsx): el
// chip ARSENAL (44) con buscador sin diacríticos, filtros por FAMILIA y
// CLASE, ficha en modal y el registro escolar que ya cuenta las TRES
// estanterías (99 cartas + 30 piezas + 44 dossiers). (3) LA CARTA DEL
// DEBER (biblioteca-carta-data.ts, nuevo): la carta OBLIGATORIA de la
// escuela — al entrar a la biblioteca, si el deber del día está incompleto
// y la carta aún no se firmó, SE ABRE SOLA (estado inicial del panel, cero
// efectos — ley v335) y SOLO cierra con el toque explícito «A ESTUDIAR»
// (sin X, sin cerrar por el fondo); cerrarla con misiones a medias estampa
// el sello INCOMPLETO del día (persistido): la próxima vez la carta viste
// rojo con el sello girado 12º, el estado «Te fuiste a medias — la cátedra
// no olvida» y el botón rojo; el deber hecho la viste verde («CUMPLIDA»).
// El sello feo también vive FUERA de la carta: chip pulsante «A MEDIAS» en
// la cabecera de la cátedra; botón «LA CARTA» para reabrirla siempre.
// Persistencia vg365-carta con storageBlindado + registro en
// rehidratador.tsx (ley v171/v172/v176); el canal de UI (abierta) NO se
// persiste — la carta se juzga cada vez que la casa se enciende. (4) LA
// ESCUELA GIRÁ CON LA ARMERÍA: la misión LECTOR y la de INVESTIGADOR
// cuentan fichas y búsquedas del arsenal, el REGISTRO suma las tres
// estanterías y el EXAMEN DEL DÍA crece a 6 preguntas (PREGUNTAS_EXAMEN=6):
// la [6] se deriva del ARSENAL («¿a qué familia pertenece...?») con el
// mismo mulberry32 del día del anillo — cero datos inventados.
// SUITE: +2 pines (LA ARMERÍA DEL MUNDO estático — arsenal de 9 familias
// con sanity, regla publicada, cuarta sala, carta obligatoria con sello,
// examen de 6 preguntas, persistencia blindada y rehidratada — y vivo:
// home firma v365, health respalda) + rodillo v364.0 → v365.0 en los
// VALORES (ley v312: los nombres de pines quedan como memoria).
// v364.0 LA BIBLIOTECA DEL MUNDO — cuadragesima-séptima ronda del autociclo y
// el mandato del Dueño: «agrega ya la biblioteca a Vanguard: que funcione
// como un libro de política — las constituciones de cada país y las cosas
// importantes para el mundo geopolítico, que uno puede seleccionar, buscar;
// y una ficha elegante como la del módulo del gobierno, con misiones diarias
// que le hablen a la persona según su nivel y su regularidad, marcadas al
// lado — hay que cumplirlas como en la escuela: saber más da puntos». (1)
// LAS ESTANTERÍAS REALES (biblioteca-data.ts, nuevo): la estantería
// CONSTITUCIONES (99 cartas magnas vigentes con ficha real: carta, año,
// forma de gobierno, mandato y 3 rasgos; donde el suelo se mueve — Haití,
// Myanmar, Siria, Afganistán — la ficha lleva su NOTA HONESTA) y la
// estantería GEOPOLÍTICA (30 piezas: 18 tratados de Westfalia 1648 al
// Acuerdo de París 2015, 4 doctrinas y 8 conceptos, cada una con su «por
// qué importa»). (2) LA GRAN BIBLIOTECA (biblioteca-gran-panel.tsx, nuevo;
// montado en la pestaña biblioteca de ARCHIVO MUNDIAL): tres salas bajo un
// techo — CONSTITUCIONES, GEOPOLÍTICA y la SALA SECRETA montada TAL CUAL
// (biblioteca-panel.tsx intacto: sus 2 efectos y su anillo v336 sin tocar,
// el pin de la casa lo vigila) — con buscador por país/carta/rasgo y
// filtros por región y tipo, FICHA ELEGANTE de cada pieza con portal de
// lectura, y la honestidad a pie: «síntesis de consulta — la letra pequeña
// siempre en el texto original». (3) LA CÁTEDRA (la ficha escolar): misiones
// diarias con el reloj CENTRAL de la escuela (diaDelAnillo, ley v324 — cero
// relojes nuevos), el SALUDO que le habla a la persona según su nivel de la
// casa (rango de game-store) y su REGULARIDAD (racha de días de estudio
// real), el progreso MARCADO AL LADO de cada misión (n/meta + barra +
// botín) con RECLAMAR que paga en la economía verdadera (addXp/addCoins) y
// el EXAMEN DEL DÍA: 5 preguntas deterministas (mulberry32 con el día del
// anillo) derivadas 100% de las dos estanterías — cero datos inventados,
// con pista de dónde estudiarla y nota final «como en la escuela». (4) LA
// REGLA DE PUNTOS PUBLICADA: ficha nueva leída +15 XP · acierto del examen
// +5 XP · cada misión del día trae su botín; niveles del lector (LIBRO
// VIRGEN → CATEDRÁTICO) con umbral a la vista; persistencia vg364-biblioteca
// con storageBlindado + registro en rehidratador.tsx (ley v171/v172/v176) y
// CERO efectos en el panel nuevo: cada gesto firma el día (ley v335).
// SUITE: +2 pines (LA BIBLIOTECA DEL MUNDO estático — estanterías reales
// con sanity, sala secreta intacta, examen determinista del reloj, cátedra
// con progreso al lado, persistencia blindada y rehidratada — y vivo: home
// firma v364, health respalda) + rodillo v363.0 → v364.0 en los VALORES
// (ley v312: los nombres de pines quedan como memoria).
// LA RONDA DEL ESCUDO DE BOLSILLO (EL CENTINELA DE BOLSILLO) — ronda temática
// del blindaje SIN ROLLER, patrón escudo-web b3cb10d: viaja DENTRO de v363.0
// sin arrebatarle el número a nadie. Lo que llegó en esta ronda:
// (1) EL DETECTOR DE BOLSILLO (/escudo/detector, nueva sala estática): pega un
//     texto y mira si lleva API keys o secretos expuestos ANTES de enviarlo a
//     un chat, un correo o un commit — el mirar pasa ÍNTEGRO en el navegador
//     (cero fetch, cero red: el texto jamás sale de la sala). Isla sin
//     effects ni intervalos (ley v335): tres gestos — MIRAR, FORJAR, MEDIR.
// (2) UNA SOLA FUENTE DE VERDAD: el script del Buscador gana el modo
//     --catalogo (decla las 10 familias + 2 genéricos CON sus patrones y
//     cura, exit 0) y la sala lo HORNEA en build (execFileSync → props): el
//     navegador aplica los MISMOS patrones que el taller — ningún patrón
//     vive escrito dos veces. El genérico es el puerto honesto de
//     aplicaGenerico() (env + const/let con nombre que huele + placeholders).
// (3) LA FORJA DE LLAVES: crypto.getRandomValues del navegador, tres formatos
//     honestos — 32 bytes hex (256 bits), alfanumérica de 40 signos con
//     rechazo sin sesgo de módulo (≈238 bits) y frase memorable de 8 palabras
//     de un diccionario EXACTO de 256 (8 bits por palabra = 64 bits honestos,
//     declarados como tales).
// (4) EL MEDIDOR: entropía estimada por alfabeto con veredicto (DÉBIL /
//     ADMISIBLE / FUERTE / DE ACERO) y aviso cuando la candidata casa con una
//     familia CONOCIDA del escudo (es una llave filtrada, no una invención).
// (5) LAS PUERTAS DE LA CASA: security.txt (RFC 9116) en /.well-known/ — el
//     estándar de github.com/google.com/microsoft.com para confesar
//     vulnerabilidades (Contact → advisories, Expires 2027, Policy →
//     SECURITY.md); puerta desde /escudo al bolsillo; /escudo/detector
//     anunciada en el sitemap; SECURITY.md cuenta las tres piezas.
// (6) HONESTIDAD DEL ESPEJO: el Buscador no vigila detector-client.tsx (lleva
//     ejemplos FALSOS de manual plantados para enseñar a mirar — como las
//     llaves de los manuales de AWS/Stripe/jwt.io); nada real vive ahí.
// QA de la ronda: tsc 0 repo · eslint 0 tocados · build EXIT 0 (○
// /escudo/detector en el manifiesto) · escudo: 880 archivos, 1 hallazgo (la
// reserva declarada) + 3 permitidos — el espejo del bolsillo no sangra ·
// smoke producción: /escudo/detector 200 con catálogo horneado ·
// /.well-known/security.txt 200 · /estado 200 · /api/health ok:true ·
// sitemap con el bolsillo · cero librería nueva.
// (anterior) export const APP_VERSION = "v476.16";
// (anterior) export const APP_CODENAME = "LA FUENTE VERDADERA";
// (anterior) export const APP_VERSION_ANTERIOR = "v476.13";
// (anterior) export const APP_VERSION = "v476.21";
// (anterior) export const APP_CODENAME = "CONVERSACIONES REALES";
// (anterior) export const APP_VERSION = "v476.22";
// (anterior) export const APP_CODENAME = "LA MISMA CUENTA, SIN REPETIRLA";
// (anterior, renumerado) export const APP_VERSION = "v476.23";
// (anterior) export const APP_VERSION = "v476.24";
// (anterior) export const APP_CODENAME = "LA FRESCURA DECLARADA";
// (anterior) export const APP_VERSION = "v476.27";
// v476.29 · EL LATIDO DICE POR QUÉ (renumerada: v476.28 la tomó el frente del
// primer gesto a la vez — el código de este corte ya viajó en ese despliegue, lo
// que faltaba era la entrada y el número). Medido desde fuera: /api/health
// devolvía db:"down" con ms:0 en 9 de 30 peticiones y las rutas con BD fallaban
// (audios 3/10 · ambassadors 1/10) con 500. ms:0 = la consulta no llega a salir;
// binding ausente, contexto de Cloudflare perdido y consulta rechazada se veían
// idénticos. Ahora src/lib/db.ts guarda el motivo (saneado) y /api/health lo dice.
// (anterior) export const APP_VERSION = "v476.29";
// (anterior) export const APP_VERSION = "v476.30";
// v476.32 · LA BASE SE DEJA INTERROGAR — el latido puede insistir N veces DENTRO
// de la misma petición (?bd=1..10) y declara cada intento con su motivo. Un solo
// SELECT 1 por latido no cazaba un fallo de 1 en 10 consultas: el barrido de 320
// rutas sí lo vio («la base no respondió y no hay memoria…» en live/streams,
// live/schedule, nucleo/acontecimientos, verify, ugc, mp/stats) y el latido dijo
// «up» en 100 medidas seguidas. Instrumento antes que parche.
// (anterior) export const APP_VERSION = "v476.34"; // VOTACIÓN Y MODERACIÓN SIN DESAJUSTE
// (anterior) export const APP_VERSION = "v476.32";
// v476.34 · EL CLIENTE NO HEREDA — la causa del db:"down" con ms:0, por fin con
// nombre: bajo carga mixta (12 rutas con BD, 64 peticiones) 20 de 250 consultas
// fallaban con «This promise was created by a request that has since ended, so it
// can never settle». El cliente Prisma se cacheaba POR BINDING, y el binding vive
// todo el isolate: una consulta que quedaba colgada al terminar su petición
// envenenaba la siguiente. Ahora se cachea POR CONTEXTO DE PETICIÓN.
// v476.35 · LA PROMESA NO CRUZA — la causa REAL de los 503 con base de datos:
// `memoriaCorta`, `memoriaCortaConClaves` y `hoy/cache.ts` guardaban la promesa
// en vuelo por isolate y la servían a la petición siguiente. En workerd una
// promesa creada por una petición no puede resolverse en otra; su rechazo se
// convertía en «la base no respondió». v476.34 lo intentó por el lado del cliente
// de Prisma y empeoró la cosa (cliente nuevo por petición = sin caché de
// sentencias = CPU = 503·1102 en /nucleo y /ciencia): se retira y se deja la
// caché barata por binding. Ahora la promesa en vuelo se comparte solo dentro de
// la misma petición (src/lib/sistema/peticion.ts).
// v476.36 · VUELTA A LO QUE FUNCIONA — dos intentos míos contra el 503 con base
// (v476.34 cliente por petición; v476.35 promesa en vuelo por petición) y los dos
// empeoraron la producción: las rutas con base pasaron de responder a fallar 30-65%
// con 1101/500, y /nucleo y /ciencia devolvían 1102. Se vuelve EXACTAMENTE a la
// implementación de v476.32, que es la última medida buena, y se deja el
// instrumento (db_motivo, ?bd=N, contador de contextos). Lo aprendido y lo que
// NO se sabe queda escrito en la bitácora: el fallo real es de plataforma
// (promesa que cruza de petición) y su remedio documentado es una bandera de
// compatibilidad de Cloudflare, que se probará aparte y con medida.
// (anterior) export const APP_VERSION = "v476.36";
// v476.39 · LOS CONTEOS NO SE RECUENTAN (renumerada: v476.37 y v476.38 los tomó
// el frente de la fecha real y el reintento honesto mientras yo publicaba).
// /nucleo hacía SIETE consultas por render para pintar cuatro cifras de cabecera
// y devolvía 1102 (CPU) en horas cargadas. Ahora esos conteos se cachean 60 s por
// isolate con src/lib/sistema/memo-valor.ts, que guarda el VALOR y nunca la
// promesa — la lección de v476.34/v476.35, los dos intentos que se retiraron.
// v476.40 · LA BASE VOLVIÓ A CONTESTAR — INCIDENTE, prioridad 1. Tras v476.37/38
// (reintento en el proxy de db.ts con src/lib/prisma-perezosa.ts) TODAS las rutas
// con consultas de modelo quedaron a 0: /api/verify, /api/audios, /api/ugc y
// /api/nucleo/acontecimientos respondían 503 al 100% de las peticiones, mientras
// `/api/health?bd=10` seguía haciendo diez consultas SELECT 1 en 35-50 ms con cero
// fallos. El proxy envuelve la PrismaPromise de TODA operación; con el adaptador
// D1 (que agrupa con requestTransaction) eso rompe las consultas de modelo, y en
// SQLite nativo no se reproduce (probado en local: las cuatro operaciones pasan).
// Se revierte SOLO esa envoltura, a la versión que medía 22/30 antes del cambio;
// src/lib/prisma-perezosa.ts queda sin usar y el reintento puede volver cuando se
// pruebe contra D1 de verdad.
// v476.41 · LA PRUEBA DE MODELO — /api/health?modelo=1 ejecuta tres consultas de
// modelo (count, findMany con relación, count) y declara cada una con su tiempo y
// su mensaje de error. Motivo: en v476.39/40 todas las rutas con modelo estaban a
// 0/10 mientras SELECT 1 iba en 35-50 ms, y el motivo no aparecía en ninguna parte
// porque las rutas se lo callan en su fail-soft. Instrumentar antes que suponer.
// v476.42 · LA CUOTA SE CUIDA LEYENDO MENOS — el incidente del 0/10 no era de
// código: la cuenta D1 agotó su cuota de filas leídas (medido en v476.41 con
// ?modelo=1: todo count/findMany devuelve D1_ERROR, SELECT 1 no). El dueño sube
// el plan; nosotros bajamos lo que la casa lee. Tres rutas recalculaban sus
// cifras en CADA petición y ahora las guardan 30-60 s como VALOR (nunca la
// promesa, lección de v476.34/35): /api/verify (la cola de verificación se leía
// entera y su memoria vivía DENTRO del handler, así que nacía vacía cada vez —
// ése era un fallo de verdad, no cuota), /api/audios (lista + total) y /api/ugc
// (tres count + un groupBy de cabecera). Y una regla de operación: un barrido
// completo de rutas por release, no más.
export const APP_VERSION = "v476.43";
export const APP_CODENAME = "ARCHIVO NOCTURNO — ENCUENTRA TU CAMINO";
export const APP_VERSION_ANTERIOR = "v476.42";
// v476.25 · EL PESO DE LA ENTRADA — la crónica sale del HTML crítico (PUERTA SEGUNDA).
// T3 midió la entrada en ~760 KB de JavaScript comprimido y atribuyó el mayor
// archivo a «three, globe.gl, maplibre y Tone». El censo por grafo de imports
// dice la verdad: las librerías 3D ya vivían en el chunk asíncrono familiaTres
// (v240+). Lo que viajaba en el chunk de 527 KB era EL TEXTO de la bitácora:
// las palabras «three, globe.gl, maplibre y Tone» estaban en la PROSA de la
// crónica, no en código. La cadena era: layout → rehidratador →
// agentes-autonomos → bitacora (535 KB de datos), solo porque el archivista
// leía bitacoraViva()[0]. Cura: el archivista ahora baja la bitácora con
// import DINÁMICO en su ciclo (ejecutar ya era async); la entrada se queda en
// 156 módulos ávidos (antes 198) y la crónica entera se cachea la primera vez
// que el archivista abre el libro. Cero funcionalidad tocada: mismos agentes,
// misma bitácora viva, misma rehidratación v133. Medición de la entrada antes:
// 31 scripts / 748,7 KB comprimidos.
// v476.24 · LA FRESCURA DECLARADA (renumerada: v476.23 la publicó otro agente) — que lo horneado no se enrancie en silencio.
// Los hornos de la radio y de la sala de espía corren en CI con
// continue-on-error: si los medios o la base fallan, la casa publica igual y la
// sala declara la hora de su hornada. Esa tolerancia tiene un modo de fallo feo:
// si los hornos fallan varios días seguidos, la casa serviría una radio y un
// radar de hace semanas —con su hora a la vista y nadie mirándola—. Ahora
// `tools/casa/frescura.mjs` mide la edad de cada hornada y, pasados 7 días, NO
// publica: Cloudflare se queda con la versión anterior, así que no hay caída,
// solo se impide empeorarla con contenido rancio. La tolerancia de los hornos se
// conserva (un día sin medios no tumba el despliegue); lo que deja de ser un
// aviso es la frescura. Probado a mano en los tres caminos: fresca (0), 20 días
// (1) y fichero ausente (1).
// (anterior) export const APP_VERSION = "v476.23";
// (anterior) export const APP_CODENAME = "IDENTIDAD ÚTIL";
// (anterior) export const APP_VERSION_ANTERIOR = "v476.22";
// (anterior)
// v476.22 · LA MISMA CUENTA, SIN REPETIRLA — el costo de la radio, arreglado, no escondido.
// La v476.19 horneó el programa porque construir el guion costaba ~470 ms de CPU
// por combinación. Hornear fue correcto, pero tapaba el problema de fondo. Con
// 146 cables reales y `node --cpu-prof`, el reparto era: normalizarTexto 46,6 %,
// tokens 14,2 %, sus dos expresiones regulares 14,4 %, parecido 6,4 %. La causa
// no era el trabajo: era repetirlo. `agrupar()` es O(n²) —cada cable contra cada
// grupo— y en cada comparación `parecido()` volvía a normalizar LOS DOS textos:
// ~10.000 comparaciones × 2 normalizaciones de ~200 caracteres.
// Arreglo: (1) `tokens()` y el conjunto de tokens se recuerdan por texto, con
// tope de 4096 entradas; (2) `agrupar()` calcula el conjunto de cada cable UNA
// vez, con la nota como clave, y compara conjuntos ya formados. Medido con el
// banco nuevo (tools/radio/banco.mjs, mediana de 7 vueltas): construirPrograma
// 302,7 → 7,4 ms · estadisticas 160,5 → 5,3 ms · total ~463 → 12,7 ms · el horno
// de las 32 combinaciones 10,4 s → 0,7 s. El guion es IDÉNTICO byte por byte
// (mismo volcado, mismo reloj: md5 aa6d6384… antes y después). No se tocó el API
// público: lo comparten portada, /hoy y la radio.
export const APP_VERSION_LABEL = `${APP_VERSION} · ${APP_CODENAME}`;
// v361.0 EL MAPA QUE EXPLICA — cuadragesima-cuarta ronda del autociclo, FASE 2
// del mandato del Dueño: «también haz mapas como animados explicando conflictos
// diversos, dinámicos, en el inicio». (1) EL COMPONENTE (mapa-conflictos-inicio.tsx,
// cargado en diferido ssr:false, chunk compartido con el creador): el mapa mundial
// REAL (WorldMapSVG — continentes Natural Earth, d3-geo) con los SEIS TEATROS
// REALES de la Sala de Guerra (guerras-activas-data: Ucrania, Oriente Medio,
// Sudán, Sahel, Myanmar y Taiwán observado) vivos sobre él — marcadores con
// pings de sonar, onda de choque en CRÍTICO y corona de designación sobre el
// teatro enfocado (animaciones nativas SVG heredadas, cero duplicación).
// (2) LA EXPLICACIÓN QUE ROTA: la tarjeta que gira el foco de teatro cada 7s —
// bandera y estado (EN FUEGO/OBSERVADO), desde cuándo, nivel por escalada
// publicada (5→CRÍTICO, 3-4→TENSIÓN, 2→INESTABILIDAD), intensidad con barra,
// el resumen real de la casa, el ÚLTIMO HITO de la cronología, bajas y
// desplazados con su nota honesta, actores en mesa y FUENTE a la vista
// (ISW · ACLED · OCHA · ACNUR · ONU). (3) LA ROTACIÓN HONESTA: UN intervalo
// (pozo único v196) que se salta el avance si el aparato pidió
// prefers-reduced-motion (suscripción limpia por useSyncExternalStore, cero
// setState en effects — ley v335) o si el agente interactuó hace menos de 15s;
// puntos de progreso clicables y clic en el mapa = elegir teatro a mano.
// (4) LA HONESTIDAD AL PIE: «esquema OSINT aproximado — Vanguard no predice:
// presenta» + botones a GUERRA HOY y a la Sala de Guerra por navigateTo
// (ley v190, jamás recarga). EN EL CORAZÓN DEL INICIO: entre las Portadas
// Vivas y la Puerta de Vigo. ROLLER (ley v312): v360.0 → v361.0 y LA VOZ QUE
// ENTIENDE → EL MAPA QUE EXPLICA en los VALORES de la suite. QA: tsc 0 ·
// eslint 0 · build EXIT 0 · suite con +2 pines · arnés visual móvil 390 ·
// canon estable a la doble lectura.
// v360.0 LA VOZ QUE ENTIENDE — cuadragésima-tercera ronda del autociclo,
// mandato directo del Dueño: «Mejora la máquina de tiempo; también la voz
// de Vanguard, cada vez que habla lee cosas sin sentido o lee en otro
// idioma; también haz mapas animados explicando conflictos diversos
// dinámicos en el inicio; y decora Vanguard con ilustraciones y el fondo
// negro aburrido sin vida». FASE 1 (esta ronda): LA VOZ + EL AIRE. (1) LA
// VOZ QUE ENTIENDE (voces-agentes.ts, el PUNTO ÚNICO por donde pasa toda
// la voz de la casa): ① sanearParaVoz() — el motor leía LITERAL y
// deletreaba URLs, markdown, emojis, hashtags y tokens-código
// (EN.GHG.CO2.PC.CE.AR5, mod:identidad) = «cosas sin sentido»; ahora TODO
// texto se sanea ANTES de trocearse (los diez llamadores heredan la cura
// sin tocar una línea); ② guardia de idioma — en aparatos sin voces
// españolas vozDeAgente() entregaba cacheVoces[0] (¡cualquier idioma!) =
// «lee en otro idioma»; ahora sin español NO hay boca prestada: la
// emisión viaja sin voice y con lang es-… y el panel lo CONFIESA honesto
// (aparatoSinEspanol() + chip con instrucción real en 8 idiomas).
// (2) LA CASA QUE RESPIRA: la aurora v16 solo vivía en la portada — las
// páginas server (noticias, EN VIVO, GUERRA HOY, MUNDO, ESPÍA, WORLD
// PULSE…) respiraban en negro plano; la capa .casa-aire nace ahora en el
// LAYOUT (orbes + horizonte + polvo, HTML/CSS puro, cero JS, reduced-motion
// y modo cama respetados) y se retira sola en la portada (body:has(#vg-casa))
// donde manda la aurora del acento v170 — cero doble pintura.
// (3) LA CASA ILUSTRADA: IlustracionCabecera lleva la biblioteca propia
// (public/ilustraciones, 100+ piezas) como baño de luz lateral con máscara
// a las cabeceras server de GUERRA HOY (frente.jpg), MODO ESPÍA
// (espionaje.jpg), EL MUNDO (planeta.jpg), WORLD PULSE (pulso.jpg) y el
// lector de noticias (noticias.jpg) — sin <img>, sin layout shift.
// FASES REGISTRADAS (el resto del mandato, por la ley de fases): fase 2 —
// mapas animados de conflictos en el inicio (v361); fase 3 — mejora de la
// máquina del tiempo (v362); con ellas, expansión de ilustraciones a
// menús y estados vacíos.
// QA: tsc 0 · build EXIT 0 · suite con pines nuevos + rodillo v359.0 →
// v360.0 y LA FIRMA VIVA → LA VOZ QUE ENTIENDE (cuatro patrones, ley v312) ·
// arnés visual móvil 390 · canon estable a la doble lectura.
// v359.0 VANGUARD ID — cuadragésima-segunda ronda del autociclo, mandato
// directo del Dueño («Desarrolla VANGUARD ID como un sistema de identidad,
// personalización y participación comunitaria… No conviertas la reputación
// en una medida de popularidad basada únicamente en cantidad de
// publicaciones»). LA FIRMA VIVA vive en tres piezas: (1) EL MOTOR PUERO
// (src/lib/vanguard-id.ts): el KNOWLEDGE LEVEL con PESOS PUBLICADOS que
// suman 100 exacto (Educación 35 · Contribución 30 · Participación
// constructiva 20 · Retos completados 15), cada dimensión normalizada
// contra su TECHO real (80 briefings, 30 misiones, 25 logros…) — jamás
// contra otros agentes: aquí no hay ranking de personas; la publicación
// NO da puntos por volumen (5 superficies con techo por superficie: el
// hilo #50 no suma más que el #5), precisión de quiz con muestra mínima
// (10 respuestas), 13 insignias derivadas del estado real con progreso y
// detalle, metodología y limitaciones DECLARADAS en la fuente. (2) LA
// TIENDA (game-store): slice persistido auto (merge shallow, patrón
// v354) con idPrivacidad (mínima exposición por defecto: actividad y
// favoritos OFF), idBloqueados (bloqueo local silencioso), idNotif por
// categoría, idHuella (FNV-1a, nace una vez, no se regenera jamás) e
// idAliasHistorial (la suplantación deja rastro); cero efectos nuevos.
// (3) EL CARNET (identidad-panel, tab SOCIAL): CARNET (avatar countryball
// + banner de la FORJA + nivel KL + huella + insignias + compartir como
// PNG con canvas nativo y texto como fallback), NIVEL (4 dimensiones con
// desglose, escalafón de 10 umbrales públicos, metodología en details),
// ACTIVIDAD (el log REAL de la tienda), GUARDADOS (briefings, favoritos,
// suscripciones, likes, semanas WORLD CHALLENGE), PRIVACIDAD (visibilidad
// PÚBLICO/COMUNIDAD/PRIVADO + 6 campos conmutables) y SEGURIDAD (huella,
// firmar nuevo alias con validación anti-suplantación y historia,
// bloqueos, notificaciones). Integración: tab en SOCIAL, censo del NÚCLEO
// (mod:identidad → mod:portada + mod:cuenta), foros/encuestas/WORLD
// CHALLENGE/wargames/mercado alimentan el nivel desde sus datos reales.
// QA: tsc 0 · build EXIT 0 · suite con 2 pines nuevos + rodillo v358.0 →
// v359.0 y WORLD PULSE → LA FIRMA VIVA (cuatro patrones, ley v312) ·
// arnés visual móvil 390 · canon estable a la doble lectura.
// v358.0 WORLD PULSE — cuadragésima-primera ronda del autociclo y ronda
// EXPANSIVA del ritmo (v357 cirugía → v358 expansión): EL CENTRO DE
// INTELIGENCIA MUNDIAL, mandato directo del Dueño («un centro de
// inteligencia mundial que reúna acontecimientos, tendencias, indicadores y
// estadísticas internacionales… no inventes estadísticas ni tendencias;
// muestra fechas de actualización, procedencia y limitaciones de los
// datos»). Sobre los cimientos del BARÓMETRO (v223): (1) LA INSTANTÁNEA
// REAL — scripts/hornear-pulso-mundial.mjs hornea 11 indicadores
// VERIFICADOS uno a uno contra la API v2 (los 10 vivos del catálogo + el
// CO2 nuevo EN.GHG.CO2.PC.CE.AR5, porque el clásico fue archivado por el
// Banco Mundial y la hornada lo detectó en vivo) × 47 naciones + el
// agregado mundial × serie 2012–2025: 6.383 datos REALES con fecha de
// extracción, licencia CC BY 4.0, enlace al original por indicador y 7
// limitaciones declaradas; la hornada aborta si menos de 8 indicadores
// responden — la casa no hornea mitades mudas. (2) LA PUERTA
// /pulso-mundial (familia MUNDO, hermana de /mundo /espia /traductor):
// página server con la instantánea en el primer byte (fs, cero fetch del
// cliente — ley v190), JSON-LD CollectionPage + Dataset, noscript
// honesto, bloque FUENTES Y LÍMITES server-rendered con el último año
// mundial por indicador. (3) LA ISLA VIVA: cuatro vistas (ACTIVIDAD con
// KPIs y destacados por categoría real — DIPLOMACIA/ECONOMIA/HUMANITARIO/
// ALERTA; CRONOLOGÍA agrupada por día; INDICADORES con ficha completa,
// serie SVG escalable y COMPARAR PERÍODOS con deltas reales — un año sin
// dato se declara, jamás interpolado; ÍNDICE WPI con ranking, ficha por
// país y metodología en details). CERO effects, CERO fetch, CERO API
// nueva (ley v176 por construcción): filtros por continente, país,
// categoría y período derivados en el render. (4) EL WORLD PULSE INDEX:
// percentiles reales por indicador-año entre las naciones con dato
// (dirección invertida en inflación/desempleo/CO2), media ponderada con
// PESOS PUBLICADOS (Economía 45 · Sociedad 30 · Ambiente 25) y cobertura
// mínima 5/8 — por debajo, el índice se declara ausente, no se estima;
// el año vivo del ranking se detecta del disco (cero años a mano, guardia
// v234). (5) LA CRONOLOGÍA es de la CASA: 240 cables REALES de la BD
// (tacticalTag) con BD muda DECLARADA (SIN SEÑAL honesto). (6)
// INTEGRACIÓN: cuarta puerta en barra-mundo (WORLD PULSE ◉ esmeralda),
// mod:pulsomundial en el censo del NÚCLEO (dependencias fnt:indicadores +
// fnt:cables), pg:pulsomundial en la paleta Ctrl+K, sitemap daily 0.8.
// PUERTAS ABIERTAS: la cola de LA MESA VIVA etapa 12 queda apuntada — el
// mandato directo mandó esta ronda y el disco lo registra.    SUITE: +2
// pines (WORLD PULSE estático: instantánea horneada con 11 códigos
// reales, 47+1 economías, pesos WPI publicados que suman 1.0, cobertura
// mínima 5, dirección invertida, cero directivas en los tres archivos
// nuevos, versión doble aserción — y vivo: home + health + /pulso-mundial
// v358) + rodillo (EL PULSO FIRME → WORLD PULSE y v357.0 → v358.0 en los
// VALORES de los asertos; mensajes históricos y nombres de pines intactos
// — ley v312).
// v357.0 EL PULSO FIRME — cuadragésima ronda del autociclo y CIRUGÍA del
// ritmo (v356 expansión → v357 cirugía): LA CUARTA LEVA DE LA COLA
// EXHAUSTIVE-DEPS cae en los tres mayores que quedaban — music-player,
// retention-layer y sala-vista (4 hallazgos cada uno; el censo forzado al
// abrir midió exacto 12/12 de lo que el canon decía). Sale con los tres
// archivos en CERO y la cola 122 en 89. (1) LOS OYENTES FIRMES
// (music-player): `persist` y `avanzarSesion` suben a useCallback con sus
// deps verdaderas — el intervalo de la SESIÓN CONTINUA, el del CAMBIO DE
// ERA y el del MODO CINE respiran con callbacks estables en vez de
// re-montarse; el EQ de sala toma sus bandas guardadas como deps (nacen
// una vez, nunca mutan: mismo pulso, deps honestas). (2) LAS LECTURAS
// FRESCAS (retention-layer): el goteo de XP, la visita, los avisos de 90 s
// y el cofre leen la tienda por `getState()` — el patrón que el propio
// archivo ya usaba para expedientes y alejandría (v58/v59) — porque
// `nudgesMuted` y los niveles vivían RANCIOS en el cierre del oyente:
// el silencio mandado ahora manda de verdad. (3) LA ESTANCIA HONESTA
// (sala-vista): la entrada se COPIA al montar (la ref viva en el cleanup
// mentía), las manos estables del agenteApi se descomponen (el objeto es
// nuevo en cada render, sus manos no) y `ejecutarAccion` sube ARRIBA del
// tick que la llama — el TDZ no es deps. Cero directivas (ley v335),
// cero efectos nuevos, cero cicatrices.    SUITE: +2 pines (EL PULSO
// FIRME estático: los oyentes firmes, las lecturas frescas, la estancia
// honesta, cero directivas, versión doble aserción — y vivo: home +
// health v357) + rodillo (EL RIVAL ANUNCIADO → EL PULSO FIRME y v356.0 →
// v357.0 en los VALORES de los asertos; mensajes históricos y nombres de
// pines intactos — ley v312).
// v356.0 EL RIVAL ANUNCIADO — trigésima-novena ronda del autociclo y ronda
// EXPANSIVA del ritmo (v355 cirugía → v356 expansión): LA MESA VIVA etapa 11
// — la sala 3D CANTA AL RIVAL. La elección del rival de hoy vive en la
// tienda desde la etapa 10 (persiste al refresco), pero la fila EL SALÓN
// DEL FANTASMA de la sala 3D seguía cantando solo a la cabeza del honor:
// el duelo que el operador eligió era invisible en volumen. (1) EL ELEGIDO
// VIVO (estrategia-panel): `rivalElegido` — la llave de la tienda solo manda
// si el fantasma sigue en el salón (`salon.find(...) ?? null`); si la semana
// salió del archivo (tope 12), la degradación es honesta y `rivalHoy` cae al
// fantasma de la etapa 8 (`rivalElegido ?? fantasma`) — la casa no reescribe
// la historia. (2) LA FILA ANUNCIADA: la fila 3D respira con la elección —
// elegido vivo → «tu rival de hoy: X/100 (semana Y) — RIVAL VENCIDO / te
// espera con su número fijo»; sin elección → la cabeza del honor de siempre.
// Solo cambia la palabra (d): `v` sigue siendo del CORO (N FANTASMAS) y `p`
// el objetivo del honor — la elección anuncia el duelo, no reordena la
// escuela. Deps honestas [salon, rivalElegido, rivalHoy, rivalVencido] —
// cero cierres rancios, cero efectos nuevos (5 asertados).    SUITE: +2
// pines (EL RIVAL ANUNCIADO estático: el elegido vivo con su guard de
// llave muerta, la fila con su duelo anunciado y el coro intacto, las deps
// exactas, versión doble aserción — y vivo: home + health v356) + DOS PINES
// VIEJOS actualizados a la semántica dividida (v352/v354: el find ?? null +
// el elegido ?? fantasma — la elección ya no es una sola expresión) +
// rodillo (LA SALA QUE ESCUCHA → EL RIVAL ANUNCIADO y v355.0 → v356.0 en
// los VALORES de los asertos; mensajes históricos y nombres de pines
// intactos — ley v312) + rodillo a v356.0 (cuatro patrones).
// v355.0 LA SALA QUE ESCUCHA — trigésima-octava ronda del autociclo y
// CIRUGÍA del ritmo (v354 expansión → v355 cirugía): LA TERCERA LEVA DE LA
// COLA EXHAUSTIVE-DEPS cae en multiplayer-panel, 5 hallazgos de los 139 en
// 93 (el censo forzado al abrir midió exacto lo que el canon decía). (1) LA
// IDENTIDAD ESTABLE ×6: emit (deps [] — solo respira con getRealtime,
// módulo), claim, deploy, attack y requestRematch ([emit] los cuatro — los
// handlers de GUERRA cuelgan del emisor y de nada más) y answer ([duel] —
// el vivo del duelo) ganan useCallback: el oyente del 3D de GUERRA
// [guerra3D, claim, deploy, attack, requestRematch] y el de DUELO [duel,
// answer, queue] dejan de re-montar en cada render — la SALA ESCUCHA sin
// descolgarse (el queue de la v168 ya era useCallback: la casa tenía el
// patrón en el propio archivo). (2) CERO DIRECTIVAS (ley v335): multiplayer
// queda sin cicatrices; el censo forzado mide 5→0 en el archivo y la cola
// 139→134 en 93→92 archivos (multiplayer sale entera del censo).    SUITE:
// +2 pines (LA SALA QUE ESCUCHA estático: los 7 useCallback contados — 6
// nuevos + el queue de la casa —, las arrays de deps exactas una a una,
// los dos oyentes 3D con su contrato v168 intacto, cero directivas,
// versión doble aserción — y vivo: home + health v355) + rodillo (EL SALÓN
// QUE PERMANECE → LA SALA QUE ESCUCHA y v354.0 → v355.0 en los VALORES de
// los asertos; mensajes históricos y nombres de pines intactos — ley v312)
// + rodillo a v355.0 (cuatro patrones).
// v354.0 EL SALÓN QUE PERMANECE — trigésima-septima ronda del autociclo y
// ronda EXPANSIVA del ritmo (v353 cirugía → v354 expansión): LA MESA VIVA
// etapa 10 — el salón PERSISTE. La elección del rival de hoy (v352, etapa 9)
// vivía en un useState local del panel: el refresco la borraba y el fantasma
// de la etapa 8 volvía a mandar. Hoy la elección deja el useState y vive en
// la TIENDA (game-store): `rivalSalon` + `elegirRivalSalon` — persist auto
// con el throttle de la casa (localStorage vanguard-game-state-v1, sin
// partialize: el campo entra al snapshot completo; merge shallow — las
// snapshots viejas sin el campo reciben el null del default, cero
// migración). (1) LA HONESTIDAD DE LA DEGRADACIÓN: si la semana elegida
// sale del archivo (tope 12), `salon.find(...) ?? fantasma` degrada al
// fantasma del tablón — la casa no reescribe la historia, el chip canta lo
// que manda. (2) CERO EFECTOS NUEVOS: la escuela respira con sus efectos de
// siempre; la elección sigue siendo interacción (patrón v168) — el callback
// escribe en la tienda, la tienda persiste. (3) SKIP-HYDRATION COMPATIBLE:
// `skipHydration: true` del persist manda el rehidratador tras el montaje —
// el mismo camino que desafioHistorial (el salón ya nació de esa ventana y
// lleva tres rondas respirando con ella).    SUITE: +2 pines (EL SALÓN QUE
// PERMANECE estático: rivalSalon y elegirRivalSalon en la tienda con su
// comentario, el useState de la v352 fuera, el fallback `?? fantasma`
// intacto, el chip y el volver al mejor por la tienda, versión doble
// aserción — y vivo: home + health v354) + rodillo (LA DISTANCIA HONESTA →
// EL SALÓN QUE PERMANECE en los VALORES de los asertos; mensajes históricos
// y nombres de pines intactos — ley v312) + rodillo a v354.0 (cuatro
// patrones). Un pin viejo de la v352 se actualiza a la semántica de la
// tienda (la elección es interacción — ahora con persistencia).
// v353.0 LA DISTANCIA HONESTA — trigésima-sexta ronda del autociclo y
// CIRUGÍA del ritmo (v352 expansión → v353 cirugía): LA SEGUNDA LEVA DE LA
// COLA EXHAUSTIVE-DEPS cae en su archivo mayor vivo — tierra-panel, 9
// hallazgos de los 148 en 94 archivos (la regla vive OFF por config; el
// censo forzado al abrir midió 148/94, igual que el canon). (1) LA
// IDENTIDAD ESTABLE ×6: guardar, vuelaA, resetGlobo, rastrear, lanzarMision
// y jugarCronica ganan useCallback — el oyente 3D [tierra3D, rastrear,
// lanzarMision], el efecto de la crónica y el de atajos dejan de re-montar
// en cada render. (2) LA EXPRESIÓN EXTRAÍDA: los grados enteros latG/lngG
// salen del deps complejo (la regla pide expresiones verificables
// estáticamente) y mandan el redespertar de los pases satelitales [sel,
// latG, lngG] — el ref fresco centroRef alimenta pasesSobre (la misma
// ventana de gatillo, cero semántica nueva). (3) LA PRESA DEL RONDO: el
// roster medía distancias al centro ANTERIOR (leía centroRef.current, que
// el efecto sincroniza una vida después del render — cierre rancio) —
// ahora respira con el centro VIVO del render [visibles, centro.lat,
// centro.lng]: la distancia del roster es HONESTA (el setCentro del
// rastreo cinemático corre cada 950 ms; 30 haversines son gratis). (4) LOS
// DEPS MUERTOS: el oyente de atajos cargaba [escenas, hechas] que el onKey
// jamás lee (re-montaba en cada misión hecha/escena guardada sin razón) —
// deps honestos [resetGlobo, vuelaA]. CERO DIRECTIVAS (ley v335): tierra
// queda sin cicatrices, la cola 148→139.    SUITE: +2 pines (LA DISTANCIA
// HONESTA estático: los 6 useCallback, las arrays de deps exactas — roster
// vivo, pases por grados con ref fresco, crónica, atajos sin muertos, 3D
// por identidad estable, cero directivas, versión doble aserción — y vivo:
// home + health v353) + rodillo (EL CORO DE LOS FANTASMAS → LA DISTANCIA
// HONESTA en los VALORES de los asertos; mensajes históricos y nombres de
// pines intactos — ley v312) + rodillo a v353.0 (cuatro patrones).
// v352.0 EL CORO DE LOS FANTASMAS — trigésima-quinta ronda del autociclo y
// ronda EXPANSIVA del ritmo (v351 cirugía → v352 expansión): LA MESA VIVA
// etapa 9 — el salón del fantasma. La mesa ya jugaba contra tu mejor semana
// cerrada (etapa 8, un solo fantasma en el tablón); hoy el ARCHIVO COMPLETO
// revive: cada semana cerrada del desafío (desafioHistorial, tope 12) se
// sienta en el SALÓN DEL FANTASMA como un rival ELEGIBLE con su número fijo
// — elijo a cuál de mis pasados reto hoy: al más duro (la cabeza del honor)
// o a cualquiera de los otros, porque vencer al débil también es historia.
// (1) LA DATA (estrategia-data): salonDeLaMesa — cada entrada del archivo
// gana titulo/dificultad RECOMPUTADOS del anillo (desafioDeLaSemana con el
// número de la llave — la misma receta del archivo de la etapa 7) y puesto
// frente a la escuela (puestoDeLaMesa — SIM recomputada, se declara); el
// orden es el HONOR: objetivo descendente, a igualdad la semana más
// reciente (indiceSemanal — la MISMA elección de la etapa 8, cero relojes
// nuevos, ley v324); esMejor marca al fantasma del tablón
// (fantasmaDeLaMesa) para que salón y tablón cuenten la misma historia —
// un solo método, cero copias. (2) LA MESA (estrategia-panel): el bloque
// SALÓN DEL FANTASMA bajo el archivo — cada fantasma una tarjeta tocable
// (semana, título, estrellas, puesto de aquella escuela, su objetivo/100,
// VENCIDO cuando tu semana vigente ya lo supera); tocar es ELEGIR: el chip
// del desafío canta al RIVAL DE HOY («tu rival de hoy: X/100 · semana Y» →
// «RIVAL VENCIDO») con el botón volver al mejor; sin elección manda el
// fantasma de la etapa 8 — el tablón NO cambia, la casa no se reescribe.
// CERO EFECTOS NUEVOS: el salón respira en un useMemo y la elección es
// interacción (useState con la llave de semana, patrón legal v168 — el
// censo de la casa estable). (3) LA SALA 3D (paridad v168): la fila EL
// SALÓN DEL FANTASMA con la cabeza del honor y su número fijo; la acción
// reutiliza la rama del desafío — el contrato de índices de «elegir»
// (offset 4) intacto. SUITE: +2 pines (EL CORO DE LOS FANTASMAS estático:
// el salón vacío duerme, el salón con archivo ordena por honor y marca un
// solo esMejor alineado con fantasmaDeLaMesa, títulos del anillo — y vivo:
// home + health v352) + rodillo (LA FIEBRE QUE DESPIERTA → EL CORO DE LOS
// FANTASMAS en los VALORES de los asertos; mensajes históricos intactos —
// ley v312) + rodillo a v352.0 (cuatro patrones).
// v351.0 LA FIEBRE QUE DESPIERTA — trigésima-cuarta ronda del autociclo y
// CIRUGÍA del ritmo (v350 expansión → v351 cirugía): LA PRIMERA LEVA DE LA
// COLA EXHAUSTIVE-DEPS cae en su archivo mayor. La cola documentada (157
// hallazgos en 95 archivos, la regla vive OFF por config) mide 148 en 94 al
// abrir la ronda: arcade-panel, el mayor con 9. (1) LA CURA HONESTA: deps
// reales en los 6 efectos de fin de partida (memoria, trivia, código,
// negociador, banderas, antimisil) + el pago del radar — sin una sola
// directiva nueva (la casa v335: el arcade queda sin cicatrices); las
// funciones que entran en deps ganan identidad estable con useCallback
// (registrarRec, reward, advanceTrivia, nextFlag, advanceFlag — 5) y el
// oyente 3D llama por el ref fresco startGameRef (patrón gamesRef: suscripción
// única, llamada viva). (2) EL DOBLE DESBLOQUEO DE LA TRIVIA se muda de
// efecto: vivía en el timer y un cambio de tvQ con tvLeft en 0 re-armaba el
// camino del tiempo agotado antes del setTvLeft(8) — ahora duerme atado a
// tvLeft > 0 dentro del propio efecto del tiempo (análisis render a render
// escrito en su comentario). (3) LA PRESA QUE EL CENSO DESTAPÓ: el hallazgo
// L870 (rfFever ausente en deps) NO era deuda muerta — el closure del
// intervalo de 100 ms congelaba rfFever a 0 desde el arranque: el boost de
// spawn de la FIEBRE (chance 0.09, hasta 5 drones) dormía desde la v26; el
// ref fresco rfFeverRef (patrón gamesRef, cero tick nuevo) lo despierta —
// el FIEBRE x3 por fin spawnea como fue diseñado. CERO EFECTOS NUEVOS Y
// CERO ELIMINADOS: el arcade conserva sus hooks; solo cambian deps,
// identidades y un ref.    SUITE: +2 pines (LA FIEBRE QUE DESPIERTA
// estático: los 5 useCallback, las 7 arrays de deps exactas, el ref fresco
// de la FIEBRE, el oyente por ref, cero directivas, versión doble aserción —
// y vivo: home + health v351) + rodillo (EL FANTASMA DE LA MESA → LA FIEBRE
// QUE DESPIERTA en los VALORES de 239 asertos; mensajes históricos intactos
// — ley v312) + rodillo a v351.0 (cuatro patrones).
// v350.0 EL FANTASMA DE LA MESA — trigésima-tercera ronda del autociclo y
// ronda EXPANSIVA del ritmo (v349 cirugía → v350 expansión): LA MESA VIVA
// etapa 8 — la mesa contra el histórico propio. Tu mejor semana CERRADA
// (desafioHistorial, la etapa 7) vuelve al tablón de la semana vigente como
// un FANTASMA REAL: contadores propios, no es SIM — y a diferencia de los
// cadetes (que se recalibran a tu escala vigente), el fantasma NO se mueve:
// es tu pasado con su número fijo, la única victoria que la semana no te
// puede recalibrar. (1) LA ELECCIÓN SIN RELOJES (estrategia-data):
// fantasmaDeLaMesa — el mayor objetivo del archivo gana; a igualdad, la
// semana más reciente por indiceSemanal (la aritmética de jueves de la
// etapa 7, cero relojes nuevos, ley v324). Sin archivo no hay fantasma: la
// primera mesa cerrada lo despierta, no el historial vacío. (2) EL TABLÓN
// (estrategia-panel): la fila TU FANTASMA (tag = su semana, violeta) entra
// al ranking entre los cadetes y tu fila — puede robarte el puesto; el pie
// declara la frontera: «TU FANTASMA también es REAL — tu mejor semana
// cerrada con su número fijo: no se recalibra cuando mejoras». (3) EL CHIP
// DEL DUELO: bajo el encabezado del desafío, «tu fantasma te espera:
// X/100 · semana Y» — y cuando la mesa vigente lo supera, «FANTASMA
// VENCIDO» en verde (la única medalla que se gana contra uno mismo).
// CERO EFECTOS NUEVOS: la escuela sigue con sus 5 useEffect (asertado).
//    SUITE: +2 pines (EL FANTASMA DE LA MESA estático: la función sin
//    relojes, el tag con su semana, la fila violeta, el vencido, useEffect
//    === 5, versión doble aserción — y vivo: home + health v350) +
//    rodillos de codename (LA LEY SIN EXCEPCIÓN → EL FANTASMA DE LA MESA en
//    los VALORES de los asertos; los mensajes históricos quedan como
//    memoria — ley v312) + rodillo a v350.0 (cuatro patrones).
// v349.0 LA LEY SIN EXCEPCIÓN — trigésima-segunda ronda del autociclo y
// CIRUGÍA del ritmo (v348 expansión → v349 cirugía): EL BUILD VUELVE A LEER
// LA LEY DE TIPOS, en DOS capas medidas una a una. La compuerta
// typescript.ignoreBuildErrors nació en la v29.0 (el primer lanzamiento,
// b20e968) y llevó 320 versiones siendo la cesión callando: NADA verificaba
// los tipos — ni el build, ni nadie si el agente no corría tsc a mano.
// (1) LA MEDICIÓN QUE FUNDÓ LA CURA: la caja de build tiene 4 GB sin swap y
//    vecinos vivos (el next-server del vecino 426 MB, next dev 59 MB, la
//    infra del sandbox 125 MB). El chequeo interno de Next corre en un
//    jest-worker junto al padre post-compilación: MEDIDO con muestreo por
//    segundo, el padre retiene ~2 495 MB de RSS y el worker muere por OOM
//    del kernel (exit 137) en «Running TypeScript ...» — probado con
//    max-old-space-size 1536 y 1280 y MALLOC_ARENA_MAX=1: el padre es quien
//    no afloja. El flag NO podía retirarse sin matar el build de la casa.
// (2) LA CURA DONDE SE CUMPLE SIN MORIR: el script «build» de package.json
//    abre ahora con `tsc --noEmit` (proceso SOLO, pico medido ~1 722 MB) —
//    cualquier error de tipos mata el build ANTES de compilar, fail-fast en
//    esta caja y en Vercel (que corre el mismo script). El flag queda pero
//    declarado por lo que AHORA es: el salto de la re-verificación
//    DUPLICADA de Next (la que OOM-mata), con su POR QUÉ escrito en
//    next.config.ts — ya no es una compuerta porque el mismo
//    `bun run build` grita antes; y la suite aserta que el tsc vive en el
//    build, para que nadie lo borre sin quitar el flag (la era del
//    silencio no regresa).
// (3) LA DEUDA QUE LA MEDICIÓN DESTAPÓ: el tsc de apertura gritó 33 errores
//    sobre el sandbox reciclado — 17 eran TS2339 de PrismaClient
//    (audioComandante, acontecimiento, noticiaAcontecimiento): la lección
//    v216 otra vez, el client del sandbox no conocía los modelos de la
//    nube; `prisma generate` y el censo cayó a CERO deuda real.
//    SUITE: +2 pines (LA LEY SIN EXCEPCIÓN estático: el tsc abre el build
//    ANTES de next build, el flag vive con su POR QUÉ escrito junto a la
//    herida, versión doble aserción — y vivo: home + health v349) +
//    rodillos de codename (EL ARCHIVO DE LA MESA → LA LEY SIN EXCEPCIÓN en
//    los VALORES de los asertos; los mensajes históricos quedan como
//    memoria — ley v312) + rodillo a v349.0 (cuatro patrones).
// v348.0 EL ARCHIVO DE LA MESA — trigésima-primera ronda del autociclo y
// ronda EXPANSIVA del ritmo (v347 cirugía → v348 expansión): LA MESA VIVA
// etapa 7 — las semanas cerradas del desafío de la escuela cuentan su
// historia (el desafío v338 y el tablón v344 solo vivían la semana
// CORRIENTE: la llave giraba y la mesa del operador se perdía).
// (1) LA MEMORIA DEL DESAFÍO (game-store): desafioHistorial — cuando la
//    llave gira y el operador vuelve a la mesa, la semana CERRADA entra al
//    archivo con SU mejor mesa (el Math.max no cruza semanas — cada semana
//    guarda lo suyo, ley de contadores honestos); tope 12, la más nueva
//    arriba. Sin semana previa no hay archivo: la primera mesa despierta el
//    contrato, no el historial.
// (2) LA ARITMÉTICA SIN RELOJES (estrategia-data): indiceSemanal convierte
//    una llave EXISTENTE en número (el jueves ISO dividido por 7 días — la
//    misma matemática interna de weekKeyOf, sin llamar a Date() con el
//    presente); rachaDeLaMesa cuenta semanas vecinas y declara la racha
//    ROTA si pasó una sin sentarse a la mesa; puestoDeLaMesa recomputa el
//    puesto con la MISMA rivalesDeLaMesa de la etapa 6, calibrada al dato
//    REAL de aquella semana. Cero relojes nuevos, cero copias de fórmula.
// (3) LA FRONTERA EN PANTALLA (estrategia-panel): el archivo declara lo suyo
//    — «tus filas son REALES (contadores propios — cada semana guarda su
//    mejor mesa, tope 12); el título de cada mesa se recomputa del anillo y
//    el puesto de la escuela es SIM recomputada con la escala real de
//    aquella semana». Estado vacío honesto (el archivo espera). CERO EFECTOS
//    NUEVOS: la escuela respira con sus 5 useEffect de siempre (asertado).
//    SUITE: +2 pines (EL ARCHIVO DE LA MESA estático: el estado y su
//    archivo en recordDesafio, la aritmética sin relojes, la sección con su
//    frontera y su vacío honesto, useEffect === 5, versión doble aserción —
//    y vivo: home + health v348) + rodillos de codename (EL CENSO EN CERO →
//    EL ARCHIVO DE LA MESA en los VALORES de los asertos; los mensajes
//    históricos quedan como memoria — ley v312) + rodillo a v348.0 (cuatro
//    patrones).
// v347.0 EL CENSO EN CERO — trigésima ronda del autociclo y CIRUGÍA del ritmo
// (v346 expansión → v347 cirugía): LA GUERRA DE LOS EFECTO-ESCRITOR TERMINA —
// el censo REAL de react-hooks en src cae de 2+0 a 0+0 POR PRIMERA VEZ en la
// historia de la casa (17 hallazgos en la v305, la cola más vieja del
// proyecto; 40 rondas de quirurgía una por ronda la fueron vaciando).
// (1) LA CURA HONESTA (AL FINAL llega): vanguard2.tsx pierde el estado
//    visitas — su única lectura era el atributo QA data-vanguard2 del lienzo;
//    la señal de nacimiento del motor viaja ahora por el DOM (escritura
//    imperativa canvas.setAttribute en el propio efecto) — el mismo atributo,
//    cero cascada de render sobre el corazón 3D. La ruta de error del
//    arranque (setError en el catch) se DECLARA con la ley v205: anunciar es
//    lo honesto — el setState ES el anuncio del fallback (la especie de
//    ciudades-3d, sentencia v339).
// (2) LA CICATRIZ DECLARADA (v306 honrada): growth-share.tsx — el setState en
//    el efecto ES la cura deliberada del #418 (leer localStorage en el
//    inicializador desajustaba el contador entre servidor y visitante
//    recurrente — lección v132); la casa la declara con disable + justificación
//    (el patrón de ciudades-3d), no la cura: INTOCABLE deja de ser deuda y
//    pasa a ser ley escrita en el código.
// (3) EL RESULTADO: censo eslint src 0 hallazgos — las TRES cicatrices vivas
//    declaradas (ciudades-3d:192, growth-share:49, vanguard2:54) llevan cada
//    uno su POR QUÉ; deuda REAL cero, memoria del compilador cero,
//    compuertas cero. La vena C y la vena del censo cierran juntas.
//    SUITE: +2 pines (EL CENSO EN CERO estático: el atributo nace en el JSX
//    y despierta por escritura imperativa, cero setVisitas, la ruta de error
//    con su cicatriz declarada, el patrón #418 de growth-share con su ley, la
//    cicatriz de ciudades-3d en su sitio, versión doble aserción — y vivo:
//    home + health v347) + rodillos de codename (EL CENTINELA DEL ANILLO →
//    EL CENSO EN CERO en los VALORES de los asertos; los mensajes históricos
//    quedan como memoria — ley v312) + rodillo a v347.0 (cuatro patrones).
// v346.0 EL CENTINELA DEL ANILLO — vigésimo-novena ronda del autociclo y ronda
// EXPANSIVA del ritmo (v345 cirugía → v346 expansión): LA PUERTA 16 DEL ANILLO
// cae — mente-panel respira por fin con el reloj CENTRAL de la escuela (cero
// anillo ayer, verificado en disco; el consumidor nº 16). (1) LA DATA JUNTO AL
// PULSO (ley v324: una copia es una grieta): centinelaDelDia(dia) en
// mente-data.ts — el anillo (girar + diaDelAnillo, el reloj central v324)
// elige HOY el turno de vigilancia de la jornada entre los cuatro de 6 h UTC
// (00/06/12/18 — una muesca por día, el MISMO para toda la jornada); el
// titular más pesado del turno es SIM determinista (la misma receta FNV-1a +
// mulberry32 del pulso, titularPulso del bucket del arranque del turno — cero
// relojes nuevos, cero copias de la fórmula). (2) LA FRONTERA EN PANTALLA: la
// franja del pulso se DECLARA dos veces (chip «SIM determinista · anillo día
// N» + pie con la ley del anillo: «el anillo de la escuela gira una muesca
// por día (reloj central v313) — el turno del centinela es el mismo para toda
// la jornada»). (3) CONECTAR — LA FIRMA: el botón 2D «FIRMAR EN EL
// EXPEDIENTE» y la fila 3D con SU rama del oyente (a: "firmar centinela",
// contrato por NOMBRE — posición segura) hacen lo mismo: el titular del
// centinela aterriza en la sala de análisis y se firma el expediente neuronal
// (setTexto + setSala + analizar(titulo) — la firma acepta texto explícito
// para no leer estado viejo; los callers del 2D intactos). CERO EFECTOS
// NUEVOS: la mente respira con sus 5 useEffect de siempre (asertado).
//     SUITE: +2 pines (EL CENTINELA DEL ANILLO estático: la función exportada
//    junto al pulso, el reloj central importado, la frontera SIM en pantalla,
//    la ley en el pie, la fila con su acción, la rama del oyente, useEffect
//    === 5, versión doble aserción — y vivo: home + health v346) + rodillos
//    de codename (LAS CONSTANTES MUDAS → EL CENTINELA DEL ANILLO en los
//    VALORES de 214 asertos; los mensajes históricos quedan como memoria —
//    ley v312) + rodillo a v346.0 (cuatro patrones).
// v345.0 LAS CONSTANTES MUDAS — vigésimo-octava ronda del autociclo y CIRUGÍA
// del ritmo (v344 expansión → v345 cirugía): la tercera leva de la vena C —
// LA COLA DE LOS 44 LOCALES que v341/v343 registraron y no tocaron. LA LEY
// DE LA LEVA (v344 la dejó anotada): «cada inicializador se lee, no se
// confía a ciegas en tsc — el await upsertProfile(...) corre aunque su
// binding muera». 53 curas en 41 archivos (44 hallazgos + 2 de la caja de
// costo-guerra + 6 cascadas leídas + 1 escritura de ancla renombrada), censo
// estricto 44 → 0 de deuda REAL (los 14 restantes son los renombres «_»
// silenciados por diseño — la ley del underscore, no son deuda). (1) LOS 14
// RENOMBRES: la llamada vive, el binding calla — hooks (ocultar/useCallback,
// crisis/useMemo y los 10 selectores useGameStore/useLuxe: el ORDEN respira),
// awaits (modProfile/upsertProfile — el efecto corre), efectos reales
// (capis/colocarCapitales consume el stream del rnd — borrarla cambiaría el
// mundo generado; t/texto3D del motor; _padDriftLfo el ancla de GC renombrada
// con su escritura). (2) LOS 36 BORRAS puros con la elegancia del salto:
// literales, Records, lookups y flechas muertas enteras — el comentario
// propio viaja con el muerto y la sangría de la línea viaja también
// (lección del disparo v345: el rango nace en la COLUMNA 0 o la sangría
// queda huérfana pegada a la vecina). (3) EL DECLARADOR: en la lista múltiple
// de gloria (let linea, ly, ancho) solo cae «, ancho = 0» — borrar solo la
// coma dejaba sintaxis rota (cazado en el dry). (4) LA CAJA DE LA CASCADA:
// en costo-guerra el dt muerto ARRASTRA a last (su única lectura vivía
// dentro) y al param now (solo leído por dt/last) — la caja completa: 3
// líneas + _now. (5) LAS CASCADAS LEÍDAS: DONOR_NAMES (solo vivía en donor)
// y los 4 iconos de lucide (Trophy/Gift/Users/Info — solo vivían en
// typeIcon). (6) LOS TRES BUGS QUE EL DRY CAZÓ ANTES DEL DISPARO: la entrada
// por columna caía en la blancura y subía al statement ajeno (el setInterval
// de directos estuvo a un paso de morir entero — cura: identificador primero
// + guardia de misma línea); la coma sola de gloria; la sangría huérfana —
// la leva se RE-DERIVÓ desde canon dos veces (la salida no se remienda).
//     SUITE: +2 pines (LAS CONSTANTES MUDAS estático: los renombres con su
//    llamada viva, los borrados ausentes, el declarador exacto, la caja sin
//    last/dt, la frontera _ del censo, versión doble aserción — y vivo: home
//    + health v345) + rodillos de codename (EL TABLÓN DE LA MESA → LAS
//    CONSTANTES MUDAS en los VALORES de los asertos; los mensajes históricos
//    quedan como memoria — ley v312) + rodillo a v345.0 (cuatro patrones).
// v344.0 EL TABLÓN DE LA MESA — vigésimo-séptima ronda del autociclo y ronda
// EXPANSIVA del ritmo (v343 cirugía → v344 expansión): LA MESA VIVA etapa 6 —
// los rivales del desafío de la semana. (1) LA DATA (estrategia-data.ts):
// rivalesDeLaMesa(semana, escala) — seis cadetes de la escuela con la MISMA
// fórmula familiar del tablón semanal v58 (semilla × 12.9898 + semana ×
// 78.233, 43758.5453), deterministas por semana, calibrados a la escala del
// operador (su mejor mesa REAL; si aún no jugó, el par de la casa — la
// estimación declarada). La fórmula vive JUNTO al reloj (ley v324: una
// copia es una grieta) y la misma semana del tablón que cierra el desafío
// cierra el tablón — cero relojes nuevos. (2) LA FRONTERA EN PANTALLA: los
// rivales son SIM de la escuela y se DECLARAN (chip «SIM determinista ·
// semana …» + pie con la fuente de la escala); la fila del operador es la
// única REAL (contadores propios — su mejorVigente de la tienda, o «—» y
// última plaza si aún no jugó). (3) LA SALA 3D: la fila TABLÓN DE LA MESA
// viaja AL FINAL (el contrato de «elegir» se cuenta desde la CABEZA con
// offset 4 — cola nueva no lo rompe; lección v342: el contrato manda) y
// reutiliza la rama del desafío (abrir la MISMA mesa). (4) EL HOOK DEL
// TABLÓN: 0.55..1.15 de la escala — siempre alguien a un puesto, la fórmula
// v58 aplicada al dominio 0-100 de la mesa con compuerta 5..100.
//     SUITE: +2 pines (EL TABLÓN DE LA MESA estático: la fórmula y su
//    familia, el roster de cadetes, la compuerta, la frontera SIM/REAL en
//    pantalla, la fila al final con su rama, versión doble aserción — y
//    vivo: home + health v344) + rodillos de codename (LA ESPECIE LIMPIA →
//    EL TABLÓN DE LA MESA en los VALORES de los asertos; los mensajes
//    históricos quedan como memoria — ley v312) + rodillo a v344.0 (cuatro
//    patrones).
// v343.0 LA ESPECIE LIMPIA — vigésimo-sexta ronda del autociclo y CIRUGÍA del
// ritmo (v342 expansión → v343 cirugía): la segunda leva de la vena C — las
// especies que la v341 registró y no tocó. 11 curas en 9 archivos (10
// hallazgos + 1 escritura arrancada con su propiedad), censo 54 → 44 EXACTO
// (los 44 = la cola de local-const registrada, uno a uno — CERO cascada).
// ① LAS 5 FUNCIONES MUERTAS ENTERAS (la especie más limpia de la cola): uid
//    (meme-studio, newLayerId vivo), Skyline (portadas, Ventanas vivo), lerp
//    (cielos-data, pura), sumarRazonado (nucleo-navegador, razonado() vivo —
//    exportado, jamás en riesgo) y reservarSerial (fichas, azar vivo). El
//    comentario propio que SOLO describía al muerto viaja con él (la casa no
//    deja comentarios huérfanos) — y la ELEGANCIA DEL SALTO: la leva se come
//    las líneas vacías de la cola del muerto (la blancura previa ya da el
//    único salto — el doble salto de la v341 no se repite; costó dos
//    ensayos: el bisturí se corrige y la leva se RE-DERIVA desde canon, no
//    se remienda la salida).
// ② LAS 4 PROPIEDADES PRIVADAS escritas-jamás-leídas: stats (zc3d-engine,
//    jamás escrita ni leída — ZC3DStats y getStats respiran),
//    fuenteReconstruida y lastBucket (declaradas y olvidadas), y
//    fuenteAlConstruir (motor de vanguard2) con SU ESCRITURA
//    `this.fuenteAlConstruir = !!this.font;` cazada por el AST (ExpressionStatement
//    con izquierda this.<nombre>) y arrancada en la MISMA leva — borrar la
//    declaración sin la escritura habría fabricado un TS2339 nuevo.
// ③ EL BINDING CON DEFAULT: { brasa = false } → { brasa: _brasa = false } en
//    letras-animadas — la prop sigue llegando (la interfaz brasa?: boolean
//    queda en pie para sus callers), el binding se calla, LetrasBrasa
//    (la variante que sí vive) intacta.
// ④ EL BISTURÍ (scripts/cirugia-v343.mjs): la misma lente de la v341 (tsc
//    estricto + AST del compilador, solape = ABORTO, --dry compuerta) con TRES
//    especies nuevas de cura: FunctionDeclaration entera, PropertyDeclaration
//    con fin-de-línea y caza de escrituras, binding-con-default.
//     SUITE: +2 pines (LA ESPECIE LIMPIA estático: los 5 muertos FUERA con
//    sus hermanos vivos verificados uno a uno, las 4 privadas fuera, la
//    escritura fuera, el binding mudo, versión doble aserción — y vivo: home
//    + health v343) + rodillos de codename (LAS PUERTAS GEMELAS → LA ESPECIE
//    LIMPIA; títulos de pines como memoria — ley v312) + rodillo a v343.0
//    (cuatro patrones).
// v342.0 LAS PUERTAS GEMELAS — vigésimo-quinta ronda del autociclo y ronda
// EXPANSIVA del ritmo (v341 cirugía → v342 expansión): por primera vez, DOS
// puertas del anillo de la escuela se abren en una sola ronda — la 14 y la
// 15, gemelas de nacimiento.
// ① PUERTA 14 — EL ESPEJO: «LA CRISIS EN EL ESPEJO HOY». crisisDelDia en
//    espejo-panel con girar() + diaDelAnillo() del reloj CENTRAL (ley v324)
//    sobre las 9 crisis SIM del catálogo; la franja declara su naturaleza
//    (chip SIM · MUNDO VANGUARD — el espejo no vende SIM por REAL, ley de la
//    v95), su región, cuántas salas la miran (derivado — nada duro, ley
//    v322) y la LEY DEL ANILLO en pantalla. El clic abre la crisis con el
//    MISMO setCrisis de los chips 2D; ★ + DÍA en su chip (comparación en
//    render, cero estado); fila 3D con SU rama del oyente ya existente.
// ② PUERTA 15 — EL GRAFO: «LA RUTA DEL DÍA». rutaDelDia en grafo-panel: la
//    semilla nace del reloj (solo nodos con grado ≥ 2 — la ruta exige un
//    camino) y camina DOS pasos por aristas REALES del grafo (vecinosDe),
//    saltando las hojas para no entrar en callejones; la franja pinta la
//    cadena A —[tipo]→ B —[tipo]→ C con el color de ARISTA_META y cada nodo
//    lleva al foco con el MISMO irANodo del buscador. Fila 3D con SU rama.
// ③ LA LECCIÓN DE ESPECIE DE LA RONDA — EL CONTRATO MANDA: en la máquina
//    (v340) la puerta viajó AL FINAL porque el contrato de «abrir linea» se
//    cuenta desde la CABEZA (offset 2). En espejo y grafo los contratos
//    («leer cable», «enfocar») se cuentan DESDE LA COLA (filas3D.length -
//    n): la puerta al FINAL los rompería — ambas filas viajaron ANTES de las
//    filas de acción, y el contrato respira intacto sin tocar una línea.
// ④ CERO EFECTOS NUEVOS: las dos puertas viven en useMemo puro (espejo
//    useEffect === 2, grafo === 4, asertado en la suite) — el censo canónico
//    2+0 respira intacto. Catorce precedentes de puerta y ninguna copia del
//    reloj (ley v324): QUINCE puertas — mando v313, instituto v318, red v320,
//    canal v321, ciber v322, atlas v324, armería v326, comunidad v328, poder
//    v330, enciclopedia v332, archivo v334, biblioteca v336, máquina v340,
//    espejo v342, grafo v342.
//     SUITE: +2 pines (LAS PUERTAS GEMELAS estático: el reloj central
//    importado en ambos paneles, las leyes en pantalla, la fila ANTES del
//    contrato de cola, useEffect 2/4, versión doble aserción — y vivo: home
//    + health v342) + rodillos de codename (LOS PARÁMETROS MUDOS → LAS
//    PUERTAS GEMELAS; títulos de pines como memoria — ley v312) + rodillo a
//    v342.0 (cuatro patrones).
// v341.0 LOS PARÁMETROS MUDOS — vigésimo-cuarta ronda del autociclo y CIRUGÍA
// del ritmo (v340 expansión → v341 cirugía): la primera leva de la vena C —
// los locales/params muertos que el censo estricto registró la v339 (127
// hallazgos). La especie curada hoy: LOS PARÁMETROS — 73 curas en 53 archivos
// con el AST del compilador como bisturí (cero columnas a ciegas).
// ① EL BISTURÍ DEL COMPILADOR (scripts/cirugia-v341.mjs): el censo corre con
//    el propio tsc (--noUnusedLocals --noUnusedParameters) y CADA hallazgo se
//    cura leyendo su NODO en el AST — Parameter, BindingElement, ImportSpecifier,
//    InterfaceDeclaration — no la línea del error. Tres descubrimientos de
//    especie: TS marca la LLAVE `{` de un destructure de UNA sola propiedad
//    ({ onBuscar }, { tickKey3 }) y el KEYWORD `import` de un import entero
//    muerto — dos trampas que la columna del error no delata.
// ② LA CURA (orden, no conducta): 40 params posicionales renombrados a
//    _nombre (los callers pasan por posición — el nombre es invisible), 14
//    shorthand de destructure a `name: _name` (la prop sigue llegando), 13
//    elementos de binding de array a _nombre, 2 destructures de una prop
//    `{ X }` → `{ X: _X }`, 1 import entero fuera (FichaGuerra en
//    gloria-compartir, getStart y no getFullStart — la trivia ajena no se
//    toca), 1 cláusula de import con la coma trasplantada (gramática v339),
//    2 interfaces muertas fuera (UserPollWithVotes, WeeklyState). El hook
//    JAMÁS se borra: `const [busy, setBusy] = useState()` con ambos muertos
//    se cura como `const [_busy, _setBusy]` — el orden de hooks respira.
// ③ LA LEY DEL UNDERSCORE: los params empiezan con _ y el propio tsc los
//    perdona (la convención de la casa: `(_, i)` ya vivía en alianzas).
// ④ CERO CAMBIOS DE CONDUCTA, verificado: tsc estándar 0; censo estricto
//    127 → 54 EXACTO (los 54 restantes = los 54 registrados en el plan, uno
//    a uno — CERO cascada); eslint 0 en los 53 archivos operados. La cola
//    que queda registrada para la próxima leva: 44 local-const (hooks,
//    awaits, literales — cada inicializador se lee, no se confía a ciegas),
//    4 propiedades privadas escritas-jamás-leídas (pueden borrar su escritura),
//    5 funciones muertas enteras (lerp, sumarRazonado, reservarSerial,
//    Skyline, uid), 1 binding con default.
//     SUITE: +2 pines (LOS PARÁMETROS MUDOS estático: los renombrados por
//    muestreo con hermanos vivos, el destructure-una-prop, el import entero
//    fuera, las interfaces fuera, el censo 54, versión doble aserción — y
//    vivo: home + health v341) + rodillos de codename (EL ARCHIVO DEL DÍA →
//    LOS PARÁMETROS MUDOS; nombres de pines como memoria — ley v312) +
//    rodillo a v341.0 (cuatro patrones).
// v340.0 EL ARCHIVO DEL DÍA — vigésimo-tercera ronda del autociclo y ronda
// EXPANSIVA del ritmo (v339 cirugía → v340 expansión): la DÉCIMO-TERCERA
// puerta del anillo de la escuela se abre en la máquina del tiempo — las 5
// cronologías REALES del ARCHIVO (MK-ULTRA, STARGATE, PAPERCLIP, COINTELPRO,
// ECHELON — documentos desclasificados con fuente nombrada) giran ahora con
// el reloj CENTRAL de la escuela.
// ① EL ANILLO LLEGA A LA MÁQUINA: archivoDelDia en el panel — girar() +
//    diaDelAnillo() importadas del reloj CENTRAL único (cero copias, ley
//    v324). Trece puertas: mando v313, instituto v318, red v320, canal v321,
//    ciber v322, atlas v324, armería v326, comunidad v328, poder v330,
//    enciclopedia v332, archivo v334, biblioteca v336, máquina v340. El día
//    del estreno: 308 % 5 = 3 → «COINTELPRO: el FBI contra sus propios
//    ciudadanos».
// ② LA FRANJA DICE LA VERDAD: aria-label="Archivo del día" — estrella, título,
//    rango, chip REAL · VERIFICABLE y la FUENTE nombrada en pantalla (la ley
//    de distinguir hechos de estimaciones viaja con ella); la franja abre la
//    cronología con el MISMO setCrisis de los chips 2D. La LEY DEL ANILLO
//    viaja en pantalla: la rotación es el reloj de la escuela, no una
//    preferencia de la casa.
// ③ LA ESTRELLA EN LOS CHIPS: el archivo del día lleva ★ + DÍA delante de su
//    nombre (comparación en render, o.a.id === archivoDelDia.id, cero estado).
//    NADA DURO QUE SE PUDRA (ley v322): la franja abre con el total del
//    catálogo derivado («5 cronologías reales en el catálogo»).
// ④ EL ANILLO VIAJA A LA SALA 3D: fila propia AL FINAL de filas3D (el
//    contrato de índices de «abrir linea» queda intacto — offset 2) con la
//    acción «abrir archivo del día» en SU rama del oyente vg:sala3d-accion ya
//    existente (patrón v326/v328/v330/v332/v334/v336). CERO efectos nuevos:
//    la puerta vive en useMemo puro (useEffect === 5) — el censo canónico 2+0
//    respira intacto.
//     SUITE: +2 pines (EL ARCHIVO DEL DÍA estático: la fórmula de las trece
//    puertas en el panel con el reloj central importado, franja con ley y
//    fuente nombrada, estrella en chips, fila 3D con SU rama antes del
//    contrato de índices, useEffect === 5, versión doble aserción — y vivo:
//    home + health v340) + rodillos de codename (EL PESO MUERTO → EL ARCHIVO
//    DEL DÍA; nombres de pines como memoria — ley v312) + rodillo a v340.0
//    (cuatro patrones).
// v339.0 EL PESO MUERTO — vigésimo-segunda ronda del autociclo y CIRUGÍA del
// ritmo (v338 expansión → v339 cirugía): la cola de cirugía clásica estaba
// extinta (censo 2+0, la cola «los 95 hallazgos» curada completa en
// v335+v337), así que el censo se AMPLIÓ por segunda vez en la historia —
// esta vez al compilador de tipos: tsc --noUnusedLocals --noUnusedParameters.
// ① EL CENSO AMPLIADO: 235 hallazgos — 231 TS6133 + 4 TS6196. Tres venas
//    medidas y clasificadas: (A) exhaustive-deps encendida en memoria daría
//    157 hallazgos en 96 archivos — DOCUMENTADO SIN APLICAR: curarla cambia
//    CUÁNDO corren los efectos (conducta — la ley de la casa la prohíbe sin
//    etapas propias); (B) 108 imports muertos — la especie curable con cero
//    cambio de conducta; (C) 127 locales/params muertos — cola futura (con
//    advertencia: un const con inicializador con efectos laterales NO se
//    borra a ciegas).
// ② LA LEVA DE LOS IMPORTS MUERTOS: 108 hallazgos curados en 67 archivos —
//    94 cláusulas (nombres dentro de statements de import: incluyendo
//    miembros de imports multi-línea, alias y type inline) + 14 statements
//    enteros (imports de un solo miembro totalmente muertos — tsc los
//    reporta en col=1, la posición del statement). Peso muerto puro: cero
//    lecturas, cero efectos laterales, cero cambio de conducta.
// ③ EL BISTURÍ (scripts/cirugia-v339.mjs): dos pases con validación doble
//    antes de escribir (ley v333: un solo desajuste = ABORTO sin escribir).
//    Las tres lecciones de su forja: (a) el flag --dry debe COMPUERTAR la
//    escritura, no anunciarla después — el primer ensayo mutó el disco y el
//    árbol se restauró con checkout; (b) la gramática de imports no necesita
//    limpieza de comas — la coma final de una línea de miembro es
//    OBLIGATORIA cuando sigue otra línea, y la coma final antes de `}` es
//    legal: el único trasplante necesario es devolver la coma al miembro
//    precedente cuando el muerto era el último de su línea intermedia; (c)
//    tsc reporta los imports TOTALMENTE muertos en col=1 — una sub-especie
//    con su propio pase. CADA corte verificado: tsc estándar 0 tras cada
//    pase, censo estricto 235 → 127 exacto.
// ④ LA CICATRIZ VIVA: de las 3 directivas eslint-disable que quedaban en
//    src, la de ciudades-3d.tsx (set-state-in-effect en la ruta de error del
//    WebGL — v205 «anunciar es lo honesto») se probó VIVA por experimento
//    stash: retirada, el compilador acusa el hallazgo real. Se queda,
//    declarada. Las 2 de version.ts son texto de crónica, no directivas.
// ⑤ EL CENSO CANÓNICO respira intacto: 2 avisos (los intocables
//    growth-share v306 + vanguard2/motor AL FINAL) — la leva no tocó un
//    solo efecto-escritor ni un solo hallazgo del compilador react-hooks.
// ⑥ SUITE: +2 pines (EL PESO MUERTO estático: los imports curados por
//    muestreo con conteo, la cicatriz viva de ciudades-3d en su sitio, el
//    censo de directivas residuales, versión doble aserción — y vivo: home
//    + health v339) + rodillos de codename (LA MESA EN EL TABLÓN → EL PESO
//    MUERTO; nombres de pines como memoria — ley v312) + rodillo a v339.0
//    (cuatro patrones).
// v338.0 LA MESA EN EL TABLÓN — vigésimo-primera ronda del autociclo y ronda
// EXPANSIVA del ritmo (v337 cirugía → v338 expansión): LA MESA VIVA etapa 5 —
// el desafío de la semana y el CONTRATO AL TABLÓN, la cola viva más vieja del
// autociclo (anotada desde la v300) se paga entera.
// ① EL DESAFÍO DE LA SEMANA (estrategia-data): `desafioDeLaSemana(semana)` —
//    UNA mesa + UNA dificultad FIJA (la base del escenario, no la re-tirada
//    diaria de la v313) para toda la escuela durante la semana. La semana NO
//    estrena reloj: es la MISMA llave weekKey del TABLÓN (la que cierra el
//    podio cierra el desafío) y el giro usa girar() del anillo de la casa
//    (ley v324, cero copias). La misma mesa para todos: comparación honesta.
// ② EL PAR DE LA CASA: parDesafio(d) = 40 + d×10 — estimación DECLARADA en
//    pantalla («estimación de la escuela»), la ley de distinguir hechos de
//    estimaciones viaja con el número.
// ③ LA ESCUELA (estrategia-panel): franja aria-label="Desafío de la semana"
//    con título, fuerzas, dificultad fija (★), par y TU mejor mesa vigente
//    («la mesa te espera» si aún no jugaste) + la LEY en pantalla («la misma
//    mesa para toda la escuela — la comparación es honesta»). La mesa del
//    desafío abre con SU bandera (mesaDesafio) y el veredicto anota el
//    objetivo en la jugada final: `if (desafioSemana) recordDesafio(...)`.
// ④ LA TIENDA (game-store): desafioMejor { wk, objetivo, fecha } +
//    recordDesafio — la ley de contadores honestos: Math.max DENTRO de la
//    semana, se renueva con la semana nueva, JAMÁS cruza conquestWins.
// ⑤ EL TABLÓN (ranking-panel): DesafioBoard — el contrato firmado. La MISMA
//    llave de semana, el par, tu mejor mesa, «CIERRA EN N DÍAS» alineado con
//    el podio y el botón que navega con el contrato de la casa
//    (vanguard:navigate → "estrategia", el mismo que el hangar 3D).
// ⑥ LA SALA 3D: fila del desafío AL FINAL de filas3D con acción «abrir
//    desafío» en SU rama del oyente — sale ANTES del contrato de índices de
//    «elegir» (d.idx - 4 intacto — patrón v326/v328/v330/v336).
// ⑦ EL CENSO DE LA V337 PAGADO: la deuda honesta — el censo «2» de la v337
//    se midió en el estado intermedio roto (antes de la línea del estado
//    juego); con la línea puesta el compilador analizó filas3D y gritó 18 ×
//    preserve-manual-memoization (deps [fase, ver, faccion, record] sin e ni
//    jugador — reactivos de verdad desde la instantánea). Cura: deps
//    completas [fase, e, jugador, faccion, record] (el identificador del
//    publish cambia en cada latido: `ver` era el gatillo viejo). Censo REAL
//    2 — medido DESPUÉS de la cura y re-medido al cierre de la ronda.
//     SUITE: +2 pines (LA MESA EN EL TABLÓN estático: el desafío con el
//    anillo de la casa y la llave del tablón, la tienda con Math.max
//    honesto, la franja con la ley y el par declarado estimación, la rama
//    3D antes del contrato de índices, el DesafioBoard con la misma llave y
//    la navegación de la casa, las deps de imperio completas, versión doble
//    aserción — y vivo: home + health v338) + rodillos de codename (LA
//    ÚLTIMA COMPUERTA → LA MESA EN EL TABLÓN; nombres de pines como memoria
//    — ley v312) + rodillo a v338.0 (cuatro patrones).
// v337.0 LA ÚLTIMA COMPUERTA — vigésima ronda del autociclo y CIRUGÍA del
// ritmo (v336 expansión → v337 cirugía): la SEGUNDA leva de la cola «los 95
// hallazgos detrás de la compuerta» (v333) cae ENTERA — imperio, la última
// compuerta viva del árbol, se cura y se retira.
// ① EL DIAGNÓSTICO HONESTO: abrir la compuerta de imperio en memoria (el
//    experimento stash de la v333) confirmó los 90 hallazgos EXACTOS — todos
//    «react-hooks/refs: Cannot access refs during render», todos naciendo de
//    UNA línea: `const e = juegoRef.current` en el cuerpo del render. El
//    panel RTS pintaba leyendo el motor mutable directamente; el repaint
//    forzado vivía en el contador `ver` (setVer tras cada mutación).
// ② LA CURA (orden, no conducta) — LA INSTANTÁNEA PUBLICADA: el motor
//    mutable (juegoRef) sigue vivo y sigue mutándose in place FUERA del
//    render (zona legal del ref: handlers, efectos); el render ahora pinta
//    `const e = juego` — un ESTADO instantánea. `publicar()` es el puente:
//    `setJuego({ ...motor })` + `setVer(v => v+1)` en la misma llamada, y
//    los 16 escritores del motor (fundar, tick, alClick ×3, oyente 3D ×3,
//    reclutar, construir, frentes ×3, investigar, abandonar ×2) lo llaman
//    justo donde antes hacían setVer. Los 6 handlers inline toman el motor
//    del ref con guarda (`const motor = juegoRef.current; if (!motor)
//    return;`) — la mutación JAMÁS cae sobre la instantánea.
// ③ CERO CAMBIOS DE CONDUCTA: el tick sigue latiendo 1 s; `ver` sigue
//    respirando (CeldaSvg y los memos conservan sus deps); el render sin
//    publish ve la MISMA instantánea que antes veía el ref; los memos
//    recalculan con la MISMA cadencia (publish = viejo setVer, batched en
//    el mismo commit). El juego pinta idéntico: mismo reloj, mismos
//    frentes, mismo overlay.
// ④ LA ÚLTIMA COMPUERTA MUERE: las 3 directivas de imperio (muertas desde
//    que exhaustive-deps se apagó — v335) se retiran y el árbol queda
//    5 → 2 avisos: SOLO los 2 intocables (growth-share v306 +
//    vanguard2/motor AL FINAL). La cola «los 95 hallazgos» está CURADA
//    COMPLETA: 14 de la primera leva (v335) + 90 de esta = 104 hallazgos
//    sanados desde que la compuerta destapó la mina.
//     SUITE: +2 pines (LA ÚLTIMA COMPUERTA estático: el render pinta la
//    instantánea, los 16 escritores publican, los 6 motores con guarda, la
//    compuerta muerta, ver === 1 uso, versión doble aserción — y vivo:
//    home + health v337) + pines v333/v335 actualizados con honestidad (la
//    compuerta de imperio ya no existe) + rodillos de codename (EL DOCUMENTO
//    DEL DÍA → LA ÚLTIMA COMPUERTA; nombres de pines como memoria — ley
//    v312) + rodillo a v337.0 (cuatro patrones).
// v336.0 EL DOCUMENTO DEL DÍA — decimonovena ronda del autociclo y ronda
// EXPANSIVA del ritmo (v335 cirugía → v336 expansión): la DÉCIMO-SEGUNDA
// puerta del anillo de la escuela se abre en la Biblioteca Secreta — los 10
// documentos desclasificados por nivel de acceso (v13) giran ahora con el
// reloj CENTRAL de la escuela.
// ① EL ANILLO LLEGA A LA BIBLIOTECA: docDelDia en el panel — girar() +
//    diaDelAnillo() importadas del reloj CENTRAL único (cero copias, ley
//    v324). Doce puertas: mando v313, instituto v318, red v320, canal v321,
//    ciber v322, atlas v324, armería v326, comunidad v328, poder v330,
//    enciclopedia v332, archivo v334, biblioteca v336. El día del estreno:
//    308 % 10 = 8 → «Dossier CROSSROADS: lo que hay bajo el permafrost».
// ② LA FRANJA DICE LA VERDAD: aria-label="Documento del día" — estrella,
//    título, año, chip de nivel, excerpt, y el contador HONESTO EN SUS TRES
//    ESTADOS amarrado al historial REAL del jugador (ley v322):
//    «desclasificado — está en tu historial» / «sellado — desclasificar
//    cuesta N mon» / «sellado — apertura libre · +50 XP esperándote» — y el
//    cuarto estado que la honestidad exige: ULTRA sellado por nivel («solo
//    operadores de nivel 8+»). El clic llama a unlock() (el handler de la
//    casa — misma moneda, mismo +50 XP, mismas reglas de nivel que abrir a
//    mano). La LEY DEL ANILLO viaja en pantalla: la rotación es el reloj de
//    la escuela, no una preferencia de la casa.
// ③ LA ESTRELLA EN LA REJILLA: el documento del día lleva ★ + DÍA delante
//    de su chip de nivel (comparación en render, d.id === docDelDia.id, cero
//    estado). NADA DURO QUE SE PUDRA (ley v322): la franja abre con el total
//    del catálogo derivado («10 documentos en el catálogo»).
// ④ EL ANILLO VIAJA A LA SALA 3D: fila propia AL FINAL de filas3D (los
//    offsets de «desclasificar» y «leer expediente» quedan intactos — el
//    contrato de índices no se toca) con la acción «abrir documento del día»
//    en SU rama del oyente vg:sala3d-accion ya existente (patrón
//    v326/v328/v330/v332/v334). CERO efectos nuevos: la puerta vive en
//    useMemo puro (useEffect === 2) — el censo canónico 2+0 respira intacto.
//     SUITE: +2 pines (EL DOCUMENTO DEL DÍA estático: la fórmula de las doce
//    puertas en el panel con el reloj central importado, franja con ley y
//    contador honesto, estrella en rejilla, fila 3D con SU rama antes del
//    contrato de índices, useEffect === 2, versión doble aserción — y vivo:
//    home + health v336) + rodillos de codename (LA COMPUERTA CURADA → EL
//    DOCUMENTO DEL DÍA; nombres de pines como memoria — ley v312) + rodillo
//    a v336.0 (cuatro patrones).
// v335.0 LA COMPUERTA CURADA — decimoctava ronda del autociclo y CIRUGÍA del
// ritmo (v334 expansión → v335 cirugía): la primera leva de la cola «los 95
// hallazgos detrás de la compuerta» (v333) cae ENTERA — 5 archivos se curan,
// sus 14 cicatrices-compuerta se retiran y el árbol baja 19 → 5 avisos.
// ① EL DIAGNÓSTICO (la compuerta contada): al retirar las directivas de los
//    5 archivos menores (bookmaker, crisis, oscura, arcade, intros-gta) el
//    compilador habló: 4 × «Cannot access variable before it is declared»
//    (un efecto de intervalo u oyente llama a una función declarada DESPUÉS
//    — settleOpenTickets, resolveFlash, finishRun, startGame), 1 × «This
//    value cannot be modified» (rfFeverBestRef declarado DESPUÉS del efecto
//    que lo lee), y 2 × «set-state-in-effect» (el flag de montaje de los
//    intros escrito SINCRÓNICamente en el efecto).
// ② LA CURA (orden, no conducta): las 4 funciones se mueven ANTES del efecto
//    que las llama (settleOpenTickets arriba del motor de 1 s; resolveFlash +
//    flashRef arriba del tick; finishRun arriba del reloj; el oyente 3D de
//    arcade se mueve DEBAJO de startGame — mover el efecto, no la función,
//    cuando la función tiene diez hermanos); rfFeverBestRef sube a su
//    efecto; los flags de montaje pasan a escritura ASÍNCRONA (setTimeout 0
//    + clear — la casa ya declaró que la escritura async no es un
//    efecto-escritor). Cero cambios de comportamiento.
// ③ LA CAPA PROFUNDA (la compuerta por capas): curada la primera, oscura
//    destapó 3 × «refs during render» — nextIn se derivaba de
//    queueRef.current EN EL RENDER. La cura: el progreso visible vive en
//    ESTADO (qIdx/qLen espejados en los dos sitios que escribían el ref);
//    el render ya no lee refs.
// ④ EL MISTERIO DE LAS 26 CICATRICES RESUELTO: eslint.config.mjs línea 20 —
//    «react-hooks/exhaustive-deps: off» — la regla está APAGADA globalmente:
//    por eso sus directivas eran papel muerto y el bisturí de v333 las
//    encontró inertes.
// ⑤ EL RESULTADO: eslint src 19 → 5 avisos (2 del censo intocable + 3
//    compuertas de imperio — la cola de los refs ×90 queda declarada),
//    tsc 0, censo canónico 2+0 respira intacto; arcade queda sin NINGUNA
//    directiva (9 retiradas: 8 exhaustive-deps muertas + 1 no-img).
//     SUITE: +2 pines (LA COMPUERTA CURADA estático: las 5 funciones/refs en
//    su sitio por índice, el oyente después de startGame, los flags async,
//    los 5 archivos SIN directivas e imperio con SUS 3, versión doble
//    aserción — y vivo: home + health v335) + rodillos de codename (EL
//    ANILLO DEL ARCHIVO → LA COMPUERTA CURADA; nombres de pines como
//    memoria — ley v312) + rodillo a v335.0 (cuatro patrones).
// v334.0 EL ANILLO DEL ARCHIVO — decimoséptima ronda del autociclo y ronda
// EXPANSIVA del ritmo (v333 cirugía → v334 expansión): la DÉCIMO-PRIMERA
// puerta del anillo de la escuela se abre en la sala de lectura — y la ronda
// destapa un caso clandestino: el archivo llevaba un RELOJ PRIVADO.
// ① EL RELOJ CLANDESTINO: expedienteDelDia() giraba con
//    Math.floor(Date.now()/86400000) — una rueda distinta a la del anillo
//    central (ley v324: un solo reloj, cero copias). Dos relojes en el mismo
//    edificio: el de la escuela decía MONARQUIA en la enciclopedia y el del
//    archivo cantaba otro número. La sala de lectura fue la undécima puerta
//    y la migración es la llave: girar(EXPEDIENTES, 1, diaDelAnillo() %
//    EXPEDIENTES.length)[0] — la MISMA fórmula de las diez puertas abiertas
//    (mando v313, instituto v318, red v320, canal v321, ciber v322, atlas
//    v324, armería v326, comunidad v328, poder v330, enciclopedia v332).
// ② LA FRANJA DECLARA LA LEY: aria-label="Expediente del día" + la línea en
//    pantalla «el anillo del archivo avanza un expediente por día — la
//    rotación es el reloj de la escuela, no un veredicto de la casa». La
//    honestidad que ya vivía (el contador dual «(relectura libre)» /
//    «(+recompensa)» amarrado al readSet REAL, ley v322) queda intacta — no
//    se destruye nada: se declara lo que ya era verdad.
// ③ NADA DURO QUE SE PUDRA (ley v322): el subtitle del panel abre con el
//    total del catálogo (${EXPEDIENTES.length} expedientes reales · FBI · CIA…).
// ④ LA ESTRELLA YA VIVÍA: la rejilla marca el del día con ⭐ DÍA desde la
//    v57 (isExpedienteDelDia en render, cero estado) — la puerta conserva su
//    insignia y la sala 3D ya pintaba el dorado (#FFC94D) para el del día.
// ⑤ CERO EFECTOS: el panel vive en useMemo puro (useEffect === 0) — el censo
//    canónico 2+0 respira intacto; regreso.ts y retention-layer heredan el
//    reloj central sin tocar una línea.
// ⑥ EL ESTRENO: día 309 (0-indexado 308) % 23 = 9 → «Historia militar
//    desclasificada de EE.UU.» (nara-military, NARA) — el primer expediente
//    que el anillo central entrega a la escuela.
//     SUITE: +2 pines (EL ANILLO DEL ARCHIVO estático: el reloj central en
//    expedientes.ts y el privado muerto, franja con ley y contador dual
//    honesto, subtitle derivado, ⭐ DÍA en rejilla, useEffect === 0, versión
//    doble aserción — y vivo: home + health v334) + rodillos de codename en
//    los asertos históricos (LA CICATRIZ QUE NO DUELE → EL ANILLO DEL
//    ARCHIVO; los nombres de pines y etiquetas de sección quedan como
//    memoria — ley v312) + rodillo a v334.0 (cuatro patrones, mensajes
//    históricos intactos — ley v312).
// v333.0 LA CICATRIZ QUE NO DUELE — decimosexta ronda del autociclo y CIRUGÍA
// del ritmo (v332 expansión → v333 cirugía): la cola de cirugía clásica estaba
// extinta (censo 2+0 — solo quedan los dos efecto-escritor intocables), así
// que el censo se amplió a TODO eslint y la búsqueda dio una vena nueva: 51
// avisos en el árbol, 41 de ellos «Unused eslint-disable directive» —
// cicatrices que la casa dejó y cuya regla ya no dispara.
// ① LA CICATRIZ MUERTA: 41 directivas retiradas en 24 archivos (26
//    exhaustive-deps, 8 no-img-element, 2 no-explicit-any... y todas en
//    posiciones inertes: después de un return, junto a un elemento que ya no
//    existe) — lección v331 generalizada: «una cicatriz que ya no duele no se
//    viste».
// ② EL DESCUBRIMIENTO (la lección mayor de la ronda): 6 archivos devolvieron
//    95 hallazgos NUEVOS del compilador (refs ×90 en imperio, immutability
//    ×5, set-state-in-effect ×2 en intros-gta) al retirar sus cicatrices — la
//    directiva muerta era un INTERRUPTOR ACCIDENTAL: el análisis del
//    compilador de react-hooks se salta el componente cuando contiene una
//    directiva react-hooks, aunque esté muerta. La cicatriz no dolía — pero
//    SOSTENÍA una compuerta.
// ③ LA DECISIÓN HONESTA (trabajo por etapas): 24 cicatrices retiradas y
//    conservadas en los 18 archivos limpios (cero hallazgos nuevos, verificado
//    con experimento stash: HEAD 17 avisos vs cirugía 94 en los mismos 3
//    archivos); las 17 cicatrices de los 6 archivos con compuerta se
//    RESTAURAN y quedan declaradas como el mecanismo de supresión que son —
//    la cola nueva queda registrada: «los 95 hallazgos detrás de la
//    compuerta» para rondas futuras.
// ④ LA EXPRESIÓN VACÍA: los 8 @typescript-eslint/no-unused-expressions caen
//    (age-of-nations ×3: el ternario r.ok ? toast : toast como sentencia →
//    if/else; arcade ×4: timer.current && clearInterval → if; canalbrief ×1:
//    x === 0 ? moveTo : lineTo → if/else) — cero cambio de comportamiento,
//    cero avisos.
// ⑤ LA LIMPIEZA FINA: los { } vacíos que dejaba el bisturí en JSX (4) se
//    retiran a mano y el espacio final de arcade-convoy se poda — el diff
//    queda sin ruido.
// ⑥ EL RESULTADO: eslint src baja 51 → 19 avisos (2 del censo intocable +
//    17 cicatrices-compuerta declaradas), tsc 0, el censo canónico 2+0
//    respira intacto.
//     SUITE: +2 pines (LA CICATRIZ QUE NO DUELE estático: las 4 expresiones
//    vacías curadas con if/else, la directiva-compuerta de arcade intacta en
//    su línea, los 6 archivos de compuerta restaurados con sus cicatrices,
//    useEffect === 2/3/4 intactos, versión doble aserción — y vivo: home +
//    health v333) + rodillos de codename en los asertos históricos (LA
//    ENTRADA DEL DÍA → LA CICATRIZ QUE NO DUELE; los nombres de pines y
//    comentarios quedan como memoria — ley v312) + rodillo a v333.0 (cuatro
//    patrones, mensajes históricos intactos — ley v312).
