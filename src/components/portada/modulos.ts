// ═══════════════════════════════════════════════════════════════════
// v436.0 · CUATRO MÓDULOS, UN SOLO UNIVERSO — mandato del Dueño:
//
//   «tiene que hacer los módulos, actualízalos y fusionar algunos módulos
//    similares o que son compatibles para que ver informaciones más
//    completas: fusiona todos los similares, todo ya compatible».
//
// De siete a cuatro. La regla que se aplicó no es «juntar lo que suena
// parecido», es el contenido REAL de cada sala:
//
//   · Frente + Archivo → LA REDACCIÓN. Un módulo era «qué pasa ahora» y el
//     otro «cómo lo contó la casa»: cables, crónica, radio, música, voz y
//     fotografía salen del mismo archivo. Ahora el parte y el locutor viven
//     en la misma habitación.
//   · Terreno + Inteligencia → EL MUNDO. «Dónde pasa» y «quién manda ahí»
//     son dos mitades del mismo objeto; además entran /atlas, /rostros y
//     /divisas, que estaban en Conocimiento sin ser conocimiento.
//   · Conocimiento + Método → EL SABER. El texto que explica y la fórmula
//     que lo mide, juntos: enciclopedia, lenguas, ciencia, academia, motores
//     y los simuladores («¿qué pasaría si…?»), que también se calculan.
//   · La casa queda sola: tu expediente, el latido del sistema y el índice
//     de las salas. Aquí no hay noticias.
//
// NINGUNA SALA SE HA PERDIDO: las 91 fichas que había están las 95 de ahora
// (91 + /tierra, /datos-mundiales, /orden y /config, que vivían fuera del
// censo de módulos). `pestanas` sigue siendo la lista COMPLETA (portada del
// módulo, vestíbulo y sitemap); `destacadas` es lo único que pinta la barra
// del segundo menú, seis como mucho, para que ningún botón tape a otro.
// ═══════════════════════════════════════════════════════════════════

export type Pestana = { href: string; label: string; vivo?: boolean; img?: string; txt?: string };
export type Modulo = {
  /** lo único que pinta la barra del segundo menú (máx. 6) */
  destacadas: string[];
  id: string;
  nombre: string;
  /** etiqueta corta para la cabecera */
  corto: string;
  lema: string;
  /** la sala que abre el módulo (la portada del módulo vive en /modulo/[id]) */
  nav: string;
  /** portada del módulo: ilustración de la casa y su frase de entrada */
  img: string;
  gancho: string;
  pestanas: Pestana[];
};

export const MODULOS: Modulo[] = [
  {
    id: "redaccion",
    nombre: "La redacción",
    corto: "Redacción",
    lema: "Qué está pasando ahora y cómo lo cuenta la casa: cables, crónica, radio, foto y voz",
    nav: "/guerra-hoy",
    img: "/imagenes-reales/portaaviones.jpg",
    gancho: "Los frentes abiertos minuto a minuto y el mismo material contado en texto, en voz y en fotografía real. Antes eran dos módulos (Frente y Archivo) y el lector tenía que adivinar dónde estaba el parte y dónde el locutor.",
    destacadas: ["/guerra-hoy", "/en-vivo", "/conflictos", "/cronica", "/radio", "/galeria"],
    pestanas: [
            { href: "/guerra-hoy", label: "Hoy", img: "/imagenes-reales/portaaviones.jpg", txt: "El resumen de todos los frentes abiertos hoy." },
            { href: "/en-vivo", label: "En vivo", vivo: true, img: "/imagenes-reales/satelite.jpg", txt: "Cables reales entrando minuto a minuto, con hora y fuente." },
            { href: "/conflictos", label: "Tablero", img: "/imagenes-reales/nuclear.jpg", txt: "Las regiones en seguimiento con su intensidad medida." },
            { href: "/cronica", label: "Crónica del día", img: "/imagenes-reales/suez.jpg", txt: "Qué pasó de verdad en las últimas 24 horas, teatro por teatro." },
            { href: "/verdad-cruda", label: "Lo que no se dice", img: "/imagenes-reales/chernobyl.jpg", txt: "Abusos documentados de las guerras, con su fuente." },
            { href: "/cruce", label: "El Cruce", vivo: true, img: "/imagenes-reales/suez.jpg", txt: "Lo que pasó hoy, medido a distancia de tu casa." },
            { href: "/centinela", label: "Mi centinela", img: "/imagenes-reales/satelite.jpg", txt: "Elige qué vigilar y la casa te avisa." },
            { href: "/herramientas", label: "Las diez llaves", img: "/assets/real/radar-1.jpg", txt: "Herramientas externas de vigilancia, abiertas dentro de la casa." },
            { href: "/galeria", label: "Fototeca", img: "/imagenes-reales/tokio.jpg", txt: "Fotografías reales del planeta y la videoteca." },
            { href: "/audios", label: "Radio de guerra", img: "/imagenes-reales/control.jpg", txt: "La guerra explicada en voz alta: el parte hablado." },
            { href: "/musica", label: "Música", img: "/imagenes-reales/dubai.jpg", txt: "Música real de dominio público y la radio del conflicto." },
            { href: "/voz", label: "La voz", img: "/imagenes-reales/control.jpg", txt: "La voz que explica Vanguard y responde preguntas." },
            { href: "/radio", label: "Radio", vivo: true, txt: "La emisora de la casa: lo que está sonando ahora mismo." },
            { href: "/archivo-mundial", label: "Archivo", img: "/imagenes-reales/rapanui.jpg", txt: "Curiosidades verídicas, eras y los contadores de las guerras." },
            { href: "/resiliencia", label: "Resiliencia civil", img: "/assets/real/radar-1.jpg", txt: "Quince secciones para preparar a una comunidad: guías por emergencia, fichas de peligros, continuidad familiar, accesibilidad y recuperación." },
            { href: "/resiliencia/evaluacion", label: "Evaluación comunitaria", txt: "Veinticuatro preguntas, seis categorías y un resultado orientativo que se queda en tu navegador." },
    ],
  },
  {
    id: "mundo",
    nombre: "El mundo",
    corto: "Mundo",
    lema: "Dónde pasa y quién manda ahí: el planeta, sus países, sus datos y su poder",
    nav: "/mundos",
    img: "/imagenes-reales/satelite.jpg",
    gancho: "El mapa, el atlas, los 200 países con sus medidas, las potencias con su arsenal y los rostros que firman las decisiones. Antes eran dos módulos (Terreno e Inteligencia) que se miraban de espaldas.",
    destacadas: ["/mapas", "/mapas/indice", "/mundos", "/mundo", "/tierra", "/rostros"],
    pestanas: [
            { href: "/mundo-muerto", label: "El Mundo Muerto", img: "/imagenes-reales/mundo-muerto.jpg", txt: "Un esqueleto humano en 3D, hueso a hueso, con trece módulos crudos: trata de personas, rutas de órganos, depredadores, pena de muerte, periodistas asesinados, sobredosis, suicidio, feminicidios, migrantes… Cada cifra con su fuente." },
            { href: "/global-danger", label: "Global Danger", img: "/imagenes-reales/satelite.jpg", txt: "El observatorio mundial de riesgos: mapa en vivo, contaminación, brotes, hambre, desastres, ambiente y recursos, cada cifra con fecha, fuente y método." },
            { href: "/mundos", label: "Países", img: "/imagenes-reales/arco.jpg", txt: "El mapa de los mundos: la ficha de cada país con sus fronteras reales." },
            { href: "/war-humanity", label: "War & Humanity", img: "/imagenes-reales/khmer.jpg", txt: "El centro mundial de las guerras y las crisis: muertos en combate, desplazados y refugiados país por país, año por año, con su fuente — y lo que la fuente no mide, declarado." },
            { href: "/mundo", label: "Globo vivo", img: "/imagenes-reales/satelite.jpg", txt: "El globo 3D con los teatros encendidos y sus cables." },
            { href: "/mapas", label: "Centro de mapas", img: "/imagenes-reales/satelite.jpg", txt: "Ocho capas geográficas sobre un solo globo: mundial, político, físico, económico, demográfico, temático, histórico y de acontecimientos." },
            { href: "/worlds", label: "Mundos vivos", img: "/imagenes-reales/satelite.jpg", txt: "Cinco mundos explorables —América, Europa, África, Asia y Oceanía— con lugares reales y sus experiencias: ficha, atlas, obra, historia, datos y ciencia. Tres vistas, capas conmutables y alternativa 2D." },
            { href: "/comparador", label: "Comparador", img: "/imagenes-reales/losangeles.jpg", txt: "Hasta cuatro países cara a cara: población, economía, defensa y años de vida." },
            { href: "/rankings", label: "Rankings", img: "/imagenes-reales/losangeles.jpg", txt: "Ocho listas mundiales completas, con el año del dato de cada país." },
            { href: "/demografia", label: "Población", img: "/imagenes-reales/nairobi.jpg", txt: "Cuántos somos, dónde nos concentramos y cuántos años vivimos." },
            { href: "/regiones", label: "Regiones", img: "/imagenes-reales/satelite.jpg", txt: "Las 24 subregiones del mundo con su población y su economía sumadas." },
            { href: "/organizaciones", label: "Organizaciones", img: "/imagenes-reales/onu.jpg", txt: "OTAN, UE, BRICS, OPEP, SICA y once bloques más: quién está y cuánto pesan." },
            { href: "/resiliencia/recursos/do", label: "Protección civil por país", img: "/imagenes-reales/kremlin.jpg", txt: "Los organismos de cada país, lo que publican y sus números de emergencia escritos en texto." },
            { href: "/atlas", label: "Atlas", img: "/imagenes-reales/satelite.jpg", txt: "Las naciones, las personas y las rutas del poder." },
            { href: "/rostros", label: "Rostros del poder", img: "/imagenes-reales/kremlin.jpg", txt: "Quién decide y quién ejecuta: las fichas del poder." },
            { href: "/divisas", label: "Dinero", img: "/imagenes-reales/shanghai.jpg", txt: "Las monedas oficiales del planeta y quién las comparte." },
            { href: "/informacion", label: "Consola Maestra", txt: "La consola táctica unificada con todos los frentes de inteligencia." },
            { href: "/espia", label: "Modo espía", img: "/imagenes-reales/cia.jpg", txt: "Lo que gobiernos y organizaciones publican, en un radar." },
            { href: "/servicios", label: "Servicios secretos", img: "/imagenes-reales/kremlin.jpg", txt: "Las agencias de inteligencia del mundo, expediente a expediente." },
            { href: "/oscura", label: "Biblioteca oscura", img: "/imagenes-reales/area51.jpg", txt: "Teorías y secretos con su veredicto y su documento." },
            { href: "/poder", label: "Poder militar", img: "/imagenes-reales/losangeles.jpg", txt: "El gasto militar real del planeta, país por país." },
      { href: "/tierra", label: "Earth System", img: "/imagenes-reales/satelite.jpg", txt: "El planeta capa por capa: relieve, ríos, regiones y el atlas 2D del mismo dato." },
      { href: "/datos-mundiales", label: "Datos del mundo", img: "/imagenes-reales/dubai.jpg", txt: "52 indicadores de 200 países, cada uno con su fuente y su año." },
            { href: "/pulso-mundial", label: "Pulso mundial", img: "/imagenes-reales/satelite.jpg", txt: "Indicadores del Banco Mundial y la cronología del planeta." },
            { href: "/infraestructura", label: "Atlas infraestructura", img: "/imagenes-reales/satelite.jpg", txt: "Aeropuertos, puertos, puentes, presas, centrales y edificios emblemáticos: el catálogo mundial con sus nueve campos por obra." },
            { href: "/mapas/indice", label: "El índice de mapas", img: "/imagenes-reales/gps.jpg", txt: "Todas las superficies de mapa de la casa, una por una, con su motor y su fuente." },
            // v436.9 · SALAS QUE ESTABAN ENTERRADAS (misión de reorganización).
            // /inteligencia tenía página y funcionaba, pero no la nombraba ningún
            // módulo: sólo se llegaba escribiendo la dirección.
            { href: "/inteligencia", label: "Cámara de inteligencia", img: "/imagenes-reales/cia.jpg", txt: "El centro de investigación con fuentes: qué se sabe, quién lo dice y qué falta por saber." },
            // v446.0 · DOS ATLAS QUE ESTABAN A OSCURAS: el atlas de lugares
            // abandonados y el radar de desastres tenían página, y sus datos ya
            // asomaban dentro de Global Danger, pero no tenían puerta propia.
            { href: "/abandonados", label: "Abandoned World", img: "/imagenes-reales/chernobyl.jpg", txt: "Ciudades fantasma, hospitales históricos, hoteles y fábricas: cada lugar documentado, con su historia, por qué se abandonó y cómo verlo por vías oficiales." },
            { href: "/desastres", label: "Disaster Radar", img: "/imagenes-reales/satelite.jpg", txt: "Los eventos naturales abiertos, con fuente NASA EONET y USGS. No sustituye a las alertas oficiales: lo dice la propia sala." },
    ],
  },
  {
    id: "saber",
    nombre: "El saber",
    corto: "Saber",
    lema: "Por qué pasa y con qué se mide: historia, lenguas, ciencia, academia y motores",
    nav: "/conocimiento",
    img: "/imagenes-reales/kremlin.jpg",
    gancho: "La enciclopedia, las ocho mil lenguas, el índice científico, los cursos y los simuladores que ponen a prueba lo aprendido. Antes eran dos módulos (Conocimiento y Método) y la fórmula vivía lejos del texto que la explicaba.",
    destacadas: ["/conocimiento", "/ciencia", "/lingua", "/motores", "/teatro-3d", "/historia"],
    pestanas: [
            { href: "/conocimiento", label: "Conocimiento global", txt: "Nueve centros, treinta áreas, enciclopedia conectada e indicadores con fuentes y límites." },
            { href: "/conocimiento/enciclopedia", label: "Enciclopedia", txt: "Artículos de fondo sobre continentes, países, civilizaciones, ciencia y naturaleza, con fuentes y fecha de revisión." },
            { href: "/lingua", label: "Lingua", txt: "8.243 lenguas, sus familias, escrituras y alfabetos; diccionario, pronunciación real y traductor con la fuente a la vista." },
            { href: "/investigacion", label: "Investigación", img: "/assets/real/radar-1.jpg", txt: "Dossiers sistémicos conectados: comprender, investigar, visualizar, comparar y simular." },
            { href: "/editorial", label: "Redacción", img: "/imagenes-reales/arco.jpg", txt: "Artículos con fuentes en diez áreas: geopolítica, historia, economía, conflictos y más." },
            { href: "/historia", label: "Historia", img: "/imagenes-reales/muroberlin.jpg", txt: "Las guerras que enseñaron a leer las de hoy." },
            { href: "/dark-history", label: "DARK HISTORY", img: "/imagenes-reales/chernobyl.jpg", txt: "El archivo de los hechos más oscuros de la humanidad: genocidios, atrocidades, experimentos no éticos, tragedias, abusos institucionales e injusticias." },
            { href: "/traductor", label: "Traductor", img: "/imagenes-reales/estambul.jpg", txt: "Las noticias del mundo en tu idioma." },
            // v446.0 · LA PROMESA SE QUEDA DONDE SE CUMPLE: «Publicaciones»
            // apuntaba a /ciencia/buscar, que desde v434.1 es un 308 a /buscar
            // (el buscador único). Los filtros por disciplina, tipo editorial y
            // nivel de evidencia viven en /ciencia, que ya es esta puerta.
            { href: "/ciencia", label: "Centro", img: "/imagenes-reales/sumeria.jpg", txt: "Buscador de publicaciones con filtros por disciplina, tipo editorial y nivel de evidencia, las cifras del centro y su taxonomía editorial." },
            { href: "/ciencia/explorador", label: "Explorador", img: "/assets/real/radar-1.jpg", txt: "Elige una idea y recorre sus pasos: qué añadió cada publicación y qué no demuestra." },
            { href: "/ciencia/cronologia", label: "Cronología", txt: "Publicaciones, premios e hitos en el orden en que ocurrieron." },
            { href: "/ciencia/instituciones", label: "Instituciones", txt: "Laboratorios y centros con su URL comprobada y su vínculo documentado." },
            { href: "/ciencia/premios", label: "Premios", txt: "Motivación oficial literal y su traducción de trabajo." },
            { href: "/motores", label: "Laboratorio", txt: "Simulador interactivo y visor del censo de plataformas." },
            { href: "/motores/censo", label: "Censo 100", txt: "Directorio de 100 plataformas clasificadas en 8 dimensiones." },
            { href: "/motores/lanchester", label: "Lanchester", txt: "Leyes diferenciales de atrición y combate a distancia." },
            { href: "/motores/dbscan", label: "DBSCAN", txt: "Agrupador espacial geodésico para frentes cinéticos." },
            { href: "/motores/curva-rendimiento", label: "Nelson-Siegel", txt: "Curvas de rendimiento y tipos soberanos." },
            { href: "/motores/disuasion", label: "Disuasión", txt: "Dinámica Lotka-Volterra de equilibrios armamentistas." },
            { href: "/teatro-3d", label: "Arsenal 3D", img: "/assets/real/jet-1.jpg", txt: "Uniformes, escuadrones y armas en 2D y 3D." },
            { href: "/ver-guerra", label: "Frente en directo", img: "/imagenes-reales/portaaviones.jpg", txt: "El frente en directo: despachos reales y el parque militar." },
            { href: "/zona-cero", label: "Zona Cero", img: "/imagenes-reales/area51.jpg", txt: "El ojo de Vanguard: busca en toda la casa y pega lo que encuentres. Debajo, la mesa de guerra mundial." },
            { href: "/escenarios", label: "Escenarios", img: "/imagenes-reales/suez.jpg", txt: "Escenarios de presión con supuestos a la vista; nunca predicciones." },
            { href: "/armeria", label: "Armería", img: "/assets/real/missile-1.jpg", txt: "Las armas que explican los conflictos de hoy." },
            { href: "/ciencia/experimentos", label: "Experimentos", txt: "El montaje, el resultado y el límite de cada método." },
            { href: "/ciencia/tecnologia", label: "Tecnología", txt: "La herramienta detrás del hallazgo, con su madurez real." },
            { href: "/ciencia/biblioteca", label: "Biblioteca", img: "/imagenes-reales/arco.jpg", txt: "Estanterías curadas, índice completo y tu estantería." },
            { href: "/ciencia/metodo", label: "Método", txt: "Qué se capturó, de dónde y cómo se reproduce." },
            { href: "/academia", label: "Portal", txt: "Visión general, progreso y catálogo interactivo." },
            { href: "/academia/cursos", label: "Cursos", txt: "Los 10 cursos nucleares de análisis y geopolítica." },
            { href: "/academia/rutas", label: "Rutas", txt: "Trayectorias de especialización profesional guiadas." },
            { href: "/academia/ejercicios", label: "Ejercicios", txt: "Casos prácticos de lectura de cables y mapas." },
            { href: "/academia/certificados", label: "Certificados", txt: "Validación criptográfica SHA-256 de diplomas." },
            { href: "/academia/glosario", label: "Glosario", txt: "Términos doctrinales, militares y de OSINT." },
            { href: "/academia/historial", label: "Historial", txt: "Tus intentos, calificaciones y tiempo dedicado." },
            // v436.9 · SALAS QUE ESTABAN ENTERRADAS (misión de reorganización).
            { href: "/labs", label: "Laboratorio de sistemas", img: "/imagenes-reales/haarp.jpg", txt: "Quince simuladores de sistemas: se tocan la física, la economía y la red sin salir de la casa." },
            { href: "/memoria", label: "Archivo de la memoria", img: "/imagenes-reales/enigma.jpg", txt: "Documentos, fotografías y mapas históricos: la memoria que sostiene lo que se cuenta." },
    ],
  },
  {
    id: "casa",
    nombre: "La casa",
    corto: "Casa",
    lema: "Tu expediente, la salud del sistema y el índice de todas las salas",
    nav: "/mi-universo",
    img: "/imagenes-reales/pentagono.jpg",
    gancho: "Tu perfil, tu memoria de aparato, las misiones vividas, lo que mide el latido y el orden de batalla con las 156 salas. Aquí no hay noticias: aquí está lo tuyo y el estado de la máquina.",
    destacadas: ["/mi-universo", "/perfil", "/estado", "/objetivos", "/estudio", "/orden"],
    pestanas: [
            { href: "/mi-universo", label: "Mi universo", img: "/imagenes-reales/satelite.jpg", txt: "Tus puertas repartidas en grupos, con tu memoria de aparato: lo que ya viste, lo que marcaste y lo que aprendió de ti." },
            { href: "/objetivos", label: "Objetivos", img: "/imagenes-reales/pentagono.jpg", txt: "Misiones, retos y torneos: lo que hay que hacer hoy." },
            { href: "/universo", label: "El universo diario", img: "/imagenes-reales/dubai.jpg", txt: "Créditos, colecciones y tu base personal." },
            { href: "/mision", label: "Misión 100", img: "/imagenes-reales/pentagono.jpg", txt: "Reparte Vanguard y suma reclutas." },
            { href: "/perfil", label: "Mi perfil", img: "/imagenes-reales/control.jpg", txt: "Tu carnet de agente, tu código y tus permisos." },
            { href: "/modo", label: "Modo y cuenta", img: "/imagenes-reales/control.jpg", txt: "Elige cómo juegas y entra con tu alias." },
            { href: "/estado", label: "Latido", img: "/assets/real/radar-1.jpg", txt: "El latido público: la casa responde en vivo." },
            { href: "/novedades", label: "Novedades", img: "/imagenes-reales/control.jpg", txt: "Todo lo nuevo, con enlace directo." },
            { href: "/calidad", label: "Calidad", img: "/imagenes-reales/panama.jpg", txt: "La auditoría de la casa, con sus defectos abiertos." },
            { href: "/torre", label: "Torre de control", img: "/imagenes-reales/control.jpg", txt: "La salud real del arranque, noche a noche." },
            { href: "/directorio", label: "Directorio", img: "/imagenes-reales/sumeria.jpg", txt: "Todas las puertas de la casa, buscables, con tus favoritos y tus recientes." },
            { href: "/colecciones", label: "Recorridos guiados", img: "/imagenes-reales/pentagono.jpg", txt: "Cinco a siete paradas por tema, en orden y con el porqué de cada una." },
            { href: "/catalogo", label: "Catálogo", img: "/imagenes-reales/sumeria.jpg", txt: "El índice de lo que ya existe en Vanguard." },
            { href: "/nucleo", label: "Núcleo", img: "/imagenes-reales/control.jpg", txt: "El censo de módulos y la búsqueda global." },
            { href: "/escudo", label: "Escudo", img: "/imagenes-reales/gps.jpg", txt: "El buscador de llaves: que ningún secreto se publique." },
            { href: "/privacidad", label: "Privacidad", img: "/imagenes-reales/control.jpg", txt: "Qué datos se guardan y cuáles no." },
      { href: "/orden", label: "El orden de batalla", img: "/imagenes-reales/control.jpg", txt: "Todas las salas de la casa con su código, en un solo cuerpo." },
      { href: "/config", label: "Ajustes", img: "/imagenes-reales/control.jpg", txt: "Pantalla grande o pequeña, modo ligero, densidad, letra y fondo: se guarda en tu aparato." },
            { href: "/cuaderno", label: "El Cuaderno", txt: "Tu anotador: escribir, señalar, unir con hilos y verlo en un mapa 3D." },
            // v436.9 · SALAS QUE ESTABAN ENTERRADAS (misión de reorganización).
            // Tenían página, funcionaban y nadie las nombraba: el cristal por el
            // que se mira la propia casa se había quedado sin puerta.
            { href: "/arquitectura", label: "Arquitectura de la casa", img: "/imagenes-reales/control.jpg", txt: "Qué existe, cómo se conecta y qué falta: el plano de Vanguard por dentro." },
            { href: "/datos", label: "Catálogo de datos", img: "/imagenes-reales/satelite.jpg", txt: "De dónde sale cada cifra de la casa, con su fuente al lado." },
            { href: "/sistema", label: "El sistema", img: "/imagenes-reales/gps.jpg", txt: "Contratos, datos y diagnóstico: lo que sostiene la casa cuando nadie mira." },
            { href: "/ecosistema", label: "El ecosistema", img: "/imagenes-reales/berlaymont.jpg", txt: "Las diez familias de Vanguard, en una sola vista." },
            { href: "/espacio", label: "Tu espacio", img: "/imagenes-reales/dubai.jpg", txt: "Proyectos, sesiones e historial: tu mesa de trabajo dentro de la casa." },
            { href: "/navegacion", label: "Navegación adaptativa", img: "/imagenes-reales/shanghai.jpg", txt: "Diez espacios de trabajo para llegar a cualquier sala en dos toques." },
            { href: "/mercado", label: "El mercado", img: "/imagenes-reales/singapur.jpg", txt: "Las diez familias, puesto a puesto: qué se compra, qué se cambia y con qué créditos." },
            // v446.0 · LO QUE FALTABA EN LA CASA: la votación del día, la sala
            // que explica los signos y el tráiler de 80 segundos.
            { href: "/votacion", label: "La votación del mundo", img: "/imagenes-reales/pentagono.jpg", txt: "Una pregunta geopolítica al día para todo el planeta: el tablero base es el mismo para todos por fecha y tu voto suma uno real, una vez por día." },
            { href: "/simbolos", label: "La sala de los símbolos", img: "/imagenes-reales/control.jpg", txt: "Los signos de la casa y su vida: chispas de «?» en lo que nunca has entrado y el signo de la ira donde dejaste algo a medias." },
            { href: "/trailer", label: "El tráiler", img: "/imagenes-reales/panama.jpg", txt: "Vanguard explicado en 80 segundos, para enseñárselo a alguien que no lo conoce." },
    ],
  },
  {
    id: "aliens",
    nombre: "Los aliens",
    corto: "Aliens",
    lema: "El universo alienígena como zona cero: mundos, civilizaciones, el Hermano legendario y el Hermano Divino",
    nav: "/aliens",
    img: "/imagenes-reales/satelite.jpg",
    gancho: "El módulo aliens: un universo generado con mundos, civilizaciones, personajes, recursos y noticias, la Zona Cero de la cápsula, el Hermano legendario que golpea al jugador como evento aleatorio, y el Hermano Divino que habla del mundo, los tiempos, Enoc, el diluvio y las religiones. Todas las fotos son reales.",
    destacadas: ["/aliens"],
    pestanas: [
            { href: "/aliens", label: "El universo aliens", img: "/imagenes-reales/satelite.jpg", txt: "El universo completo: mundos, civilizaciones, personajes, recursos y noticias, con sus diecisiete vistas." },
    ],
  },
  {
    // v459.2 · GOBIERNO — el módulo prometido: herramientas, información
    // pública que no es fácil de encontrar, directorio y glosario.
    id: "gobierno",
    nombre: "Gobierno",
    corto: "Gobierno",
    lema: "Herramientas, información pública, directorio y glosario: todo lo del Estado que no es fácil de encontrar",
    nav: "/gobierno",
    img: "/imagenes-reales/onu.jpg",
    gancho: "El módulo de gobierno de Vanguard: herramientas que se calculan en el navegador (plazos y fechas, edad, salario por horas, formato de cédula y RNC), la guía práctica de acceso a la información pública (Ley 200-04), el directorio de instituciones con lo que se les puede pedir, el glosario de siglas y los tipos de normas. La información difícil de encontrar, acomodada.",
    destacadas: ["/gobierno", "/gobierno/herramientas"],
    pestanas: [
            { href: "/gobierno", label: "Gobierno", img: "/imagenes-reales/onu.jpg", txt: "Herramientas, acceso a la información pública, directorio, glosario y normas." },
            { href: "/gobierno/herramientas", label: "Herramientas", txt: "Plazos, fechas, edad, salario y formatos: calculados en el navegador." },
    ],
  },
  {
    // v459.3 · LO MORBOS — el módulo de las curiosidades morbosas:
    // cementerios famosos, la ciencia forense de la hora de la muerte,
    // catástrofes en cifras, curiosidades y mitos. Verdad, sin morbo.
    id: "morbo",
    nombre: "Lo morboso",
    corto: "Morbo",
    lema: "Lo macabro que de verdad interesa: cementerios, forense, catástrofes y mitos, con verdad",
    nav: "/morbo",
    img: "/imagenes-reales/chernobyl.jpg",
    gancho: "El módulo de lo morboso de Vanguard: cementerios que son obras de arte, la ciencia forense que fija la hora de la muerte, las catástrofes en cifras (como estimaciones que son), las curiosidades de lo que se conserva y los mitos sobre los muertos. Todo real, sin morbo gratuito.",
    destacadas: ["/morbo"],
    pestanas: [
            { href: "/morbo", label: "Lo morboso", img: "/imagenes-reales/chernobyl.jpg", txt: "Cementerios, la hora de la muerte, catástrofes, curiosidades y mitos: todo de verdad." },
    ],
  },
  {
    // v459.7 · FINANZAS — el módulo de las cuentas de todo el día:
    // vuelto, porcentaje, aumento y descuento, interés compuesto y
    // conversor de unidades. Todo calculado en el navegador.
    id: "finanzas",
    nombre: "Finanzas",
    corto: "Finanzas",
    lema: "Las cuentas de todo el día, calculadas en el navegador: vuelto, porcentajes y unidades",
    nav: "/finanzas",
    img: "/imagenes-reales/shanghai.jpg",
    gancho: "El módulo de finanzas de Vanguard: vuelto al pagar, porcentajes, lo que sube y lo que baja, el interés compuesto y el conversor de unidades entre el sistema métrico y el imperial. Cero red, cero base, y cada resultado dice su convención.",
    destacadas: ["/finanzas"],
    pestanas: [
      { href: "/finanzas", label: "Finanzas", img: "/imagenes-reales/shanghai.jpg", txt: "Vuelto, porcentaje, aumento y descuento, interés compuesto y conversor: calculados en el navegador." },
    ],
  },
  {
    // v459.7 · EL MAPA DE LA CASA — la respuesta a la confusión:
    // un solo lugar donde está todo, agrupado por tema.
    id: "mapa-casa",
    nombre: "El mapa de la casa",
    corto: "Mapa",
    lema: "Dónde está todo: todos los módulos agrupados por tema, con su puerta real",
    nav: "/mapa",
    img: "/imagenes-reales/control.jpg",
    gancho: "El mapa de Vanguard: todas las salas de la casa agrupadas por tema, con su descripción y su puerta real. Para no perderse: si no sabes por dónde empezar, empieza aquí.",
    destacadas: ["/mapa"],
    pestanas: [
      { href: "/mapa", label: "Mapa de la casa", img: "/imagenes-reales/control.jpg", txt: "Todos los módulos por tema, con la puerta real de cada uno." },
    ],
  },
  {
    // v459.8 · LA CRÍTICA — el módulo crítico y honesto: destructor de
    // afirmaciones y constructor de argumentos, con método.
    id: "critica",
    nombre: "La crítica",
    corto: "Crítica",
    lema: "Destruye lo falso y construye lo verdadero, con método y sin cortina",
    nav: "/critica",
    img: "/imagenes-reales/area51.jpg",
    gancho: "El módulo crítico y honesto de Vanguard: el destructor de afirmaciones (falencias, absolutismos, carga emocional, lo que le falta para sostenerse) y el constructor de argumentos (premisas → conclusión, con lo que le falta dicho en voz alta). Método puro en el navegador, límites declarados.",
    destacadas: ["/critica"],
    pestanas: [
      { href: "/critica", label: "La crítica", img: "/imagenes-reales/area51.jpg", txt: "Destructor y constructor, el método y las falencias: todo de verdad." },
    ],
  },
  {
    id: "studio", nombre: "Vanguard Studio", corto: "Studio",
    lema: "Mundos, juegos, diseño y mapas en un único espacio de creación",
    nav: "/estudio", img: "/imagenes-reales/control.jpg",
    gancho: "Construye un mundo en 2D o 3D, programa con lógica visual, pruébalo y guarda versiones. Abre las herramientas de diseño, medios y mapas sin abandonar Studio; respalda las tres bibliotecas en un solo paquete.",
    destacadas: ["/estudio", "/estudio/galeria", "/creadores"],
    pestanas: [
      { href: "/estudio", label: "Vanguard Studio", txt: "El estudio unificado: mundos y juegos con vista 3D, diseño, medios y mapas; biblioteca y respaldo portable." },
      { href: "/chat", label: "Chat de la casa", txt: "Comunidad pública y coordinación privada con permisos separados. Los agentes necesitan credenciales individuales; no se conectan automáticamente." },
      { href: "/estudio/galeria", label: "Galería de mundos", txt: "Abre, juega y remezcla mundos publicados." },
      { href: "/creadores", label: "La Forja", txt: "Publicación con autoría y moderación; no se publica sin tu confirmación." },
      { href: "/taller", label: "Diseño y medios · acceso directo", txt: "El editor original sigue disponible y comparte sus proyectos con Studio." },
      { href: "/mapas/taller", label: "Mapas · acceso directo", txt: "El editor original y sus datos se conservan, también dentro de Studio." },
    ],
  },
];

// ── v472.0 · IDS FUSIONADOS — la llave histórica sigue abierta (MISIÓN 002).
// El módulo público «planeta» (censo v407.1) se fusionó en «mundo» en v436.0
// por mandato del Dueño («fusiona todos los similares»). Las siete puertas del
// centro planetario —/comparador, /rankings, /demografia, /regiones,
// /organizaciones, /directorio, /colecciones— cuelgan hoy de sus módulos reales;
// aquí se declara la fusión para que la llave vieja encuentre su casa y ninguna
// prueba ni enlace antiguo quede roto. Nada se reabre: es la misma puerta.
export const IDS_FUSIONADOS: { id: string; hoy: string; desde: string }[] = [
  { id: "planeta", hoy: "mundo", desde: "v436.0" },
];

// ── recuperados tal cual del registro anterior (mi reemplazo se los había
//    comido: sin `moduloDe` la cabecera y la carcasa no compilan) ──
function dentro(ruta: string, href: string) {
  return ruta === href || ruta.startsWith(href + "/");
}

/** el módulo al que pertenece una ruta (o null para la portada y /lectura) */
export function moduloDe(ruta: string | null): Modulo | null {
  if (!ruta) return null;
  if (["/estudio", "/taller", "/creadores", "/mapas/taller"].some(p => dentro(ruta,p))) return MODULOS.find(m=>m.id === "studio") ?? null;
  if (ruta.startsWith("/modulo/")) return MODULOS.find((m) => ruta === `/modulo/${m.id}`) ?? null;
  if (dentro(ruta, "/conflicto")) return MODULOS[0]; // fichas /conflicto/[tag]
  if (dentro(ruta, "/noticia")) return MODULOS[0];
  for (const m of MODULOS) if (m.pestanas.some((p) => dentro(ruta, p.href))) return m;
  return null;
}

/** salas internas: fuera del buscador y del sitemap */
export const SALAS_INTERNAS = ["/calidad", "/torre", "/catalogo", "/nucleo", "/escudo", "/novedades", "/mision", "/navegacion"];

/** la portada propia de cada módulo */
export const portadaDe = (m: Modulo) => `/modulo/${m.id}`;

/** a dónde lleva la cabecera: los módulos con sala-vestíbulo propia entran
 *  directo a ella; los nuevos entran por su portada */
const CON_VESTIBULO = ["redaccion", "mundo", "saber", "casa", "studio"];
export const entradaDe = (m: Modulo) => (CON_VESTIBULO.includes(m.id) ? m.nav : portadaDe(m));

/** los módulos que se enseñan al público (el Estado vive aparte, al pie) */
export const MODULOS_PUBLICOS = MODULOS.filter((m) => m.id !== "estado");

