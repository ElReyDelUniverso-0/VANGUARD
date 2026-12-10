// ═══════════════════════════════════════════════════════════════════
// v459.3 · LO MORBOS — el módulo de las curiosidades morbosas de Vanguard.
//
// MANDATO DEL DUEÑO: seguir añadiendo a Vanguard — coas aburridas y
// cosas de morbo. Esto es la parte «de morbo»: lo macabro que interesa,
// pero con VERACIDAD y sin morbo gratuito. Nada de sangre ni sensacional:
// cementerios famosos, la ciencia forense de la hora de la muerte,
// catástrofes en cifras, curiosidades de lo que se conserva y los mitos
// que se repiten sobre los muertos.
//
// REGLAS:
//   · Todo es real y verificable; las cifras de catástrofes son
//     ESTIMACIONES históricas y se dicen como tales, con la aclaración
//     ("según la fuente").
//   · Puro, sin DOM, sin red: los datos se sirven como JSON del registro.
// ═══════════════════════════════════════════════════════════════════

/* ── Cementerios que son obras de arte ─────────────────────────── */

export type CentroDePaz = {
  nombre: string;
  lugar: string;
  queCurioso: string;
};

export const CENTROS_DEPAZ: CentroDePaz[] = [
  {
    nombre: "Cementerio de Père-Lachaise",
    lugar: "París, Francia",
    queCurioso: "La 'montaña' de los muertos famosa: Chopin, Balzac, Proust, Oscar Wilde y Jim Morrison reposan aquí entre avenidas de tilos.",
  },
  {
    nombre: "Cementerio de Highgate",
    lugar: "Londres, Reino Unido",
    queCurioso: "Tumbas de dos ikones aparte: Karl Marx, con su enorme busto, y Douglas Adams, autor de 'Guía del autoestopista galáctico'.",
  },
  {
    nombre: "Cementerio de la Recoleta",
    lugar: "Buenos Aires, Argentina",
    queCurioso: "Un laberinto de mausoleos en piedra: el de Eva Perón es el más conocido de los muchos que guardan nombres del país.",
  },
  {
    nombre: "Cementerio de Kensal Green",
    lugar: "Londres, Reino Unido",
    queCurioso: "El cementerio de las celebridades victorianas: tumbas ornamentadas que en su día fueron el parque de las familias ricas.",
  },
  {
    nombre: "Cementerio de Colón",
    lugar: "La Habana, Cuba",
    queCurioso: "Inaugurado en 1876, de estilo neoclásico: su mausoleo más conocido es el de José Martí, y los pasillos están llenos de estatuas.",
  },
];

/* ── La hora de la muerte: la ciencia forense ───────────────────── */

export type Forense = { titulo: string; queEs: string };

export const HORA_MUERTE: Forense[] = [
  {
    titulo: "Rigor mortis",
    queEs: "Los músculos se endurecen al perder energía y, horas después, vuelven a aflojarse. Su ritmo ayuda a fijar el intervalo.",
  },
  {
    titulo: "Livor mortis",
    queEs: "La sangre, sin latido, se asienta por gravedad: el color que toma la piel y dónde se concentra marcan el tiempo transcurrido.",
  },
  {
    titulo: "Temperatura corporal",
    queEs: "El cuerpo se enfría de manera predecible: midiendo su temperatura y la del ambiente, los forenses estiman cuánto hace que falleció.",
  },
  {
    titulo: "Insectos forenses",
    queEs: "Las moscas llegan en un orden fijo y sus larvas tienen un ritmo conocido: leer qué insectos hay y cuán desarrollados están permite datar la muerte.",
  },
  {
    titulo: "Lo que más se conserva",
    queEs: "Huesos, dientes, pelo y uñas son lo que más resiste: por eso un diente o un hueso puede contar una historia siglos después.",
  },
];

/* ── Catástrofes en cifras (estilos estimados, según la fuente) ── */

export type Catastrofe = { nombre: string; anio: string; cifra: string; detalle: string };

export const CATASTROFES: Catastrofe[] = [
  { nombre: "Tormenta de Galveston", anio: "1900", cifra: "8.000 – 12.000 muertes", detalle: "Un huracán que azotó la isla de Texas sin aviso: la estimación de víctimas varía según la fuente." },
  { nombre: "Ciclón de Bhola", anio: "1970", cifra: "alrededor de 500.000 muertes", detalle: "El ciclón tropical más mortífero registrado, sobre el actual Bangladesh; las cifras son estimaciones." },
  { nombre: "Terremoto de Tangshan", anio: "1976", cifra: "242.000 – 655.000 muertes", detalle: "Las estimaciones difieren ampliamente: es un caso donde las fuentes no coinciden, y así se dice." },
  { nombre: "Maremoto del océano Índico", anio: "2004", cifra: "alrededor de 227.000 muertes", detalle: "Un terremoto submarino cuya onda alcanzó llegó a más de una docena de países en minutos." },
  { nombre: "Terremoto de Haití", anio: "2010", cifra: "100.000 – 316.000 muertes", detalle: "Las estimaciones se fijan en rangos, no en una cifra única: el país no tenía registros completos de víctimas." },
  { nombre: "Huracán Mitch", anio: "1998", cifra: "11.000 – 18.000 muertes", detalle: "Azotó a Honduras y Nicaragua; las lluvias y las inundaciones hicieron el daño, y las cifras son estimaciones." },
];

/* ── Curiosidades morbosas (realidades) ─────────────────────────── */

export type Curiosidad = { titulo: string; queEs: string };

export const CURIOSIDADES: Curiosidad[] = [
  {
    titulo: "La flor cadáver",
    queEs: "La Amorphophallus titanum, cuando florece, despiende un olor penetrante a cadáver para atraer a sus polinizadores: la morbosidad es su estrategia de vida.",
  },
  {
    titulo: "Momias naturales de las Islas Faroe",
    queEs: "Enterramientos del siglo XVII conservados casi intactos por el clima húmedo y frío de las islas: la Naturaleza, no el ritual, hizo la momia.",
  },
  {
    titulo: "El cementerio de los elefantes",
    queEs: "Un mito: los elefantes no van a morir a un sitio fijo ni se reúnen para despedir a los suyos. La idea suena profunda, pero no se ha observado.",
  },
  {
    titulo: "El cuerpo, por partes",
    queEs: "No todo se descompone al mismo ritmo: en condiciones normales, lo más resistente es el esqueleto, los dientes, el pelo y las uñas.",
  },
  {
    titulo: "Cuerpos que se conservan",
    queEs: "En ambientes secos, fríos o sin oxígeno, la descomposición se frena: es por eso que se encuentran cuerpos años después, todavía reconocibles.",
  },
];

/* ── Mitos vs realidad ──────────────────────────────────────────── */

export type Mito = { mito: string; realidad: string };

export const MITIGOS: Mito[] = [
  { mito: "Que los elefantes van a morir a un cementerio propio.", realidad: "Mito: no existe un lugar fijo ni un comportamiento de despedida observado." },
  { mito: "Que los muertos pueden oír o ver a los vivos.", realidad: "No hay evidencia científica: el oído y la vista se apagan con la vida. Lo que perdura es la memoria de quienes quedan." },
  { mito: "Que las tumbas se abren o se mueven solas.", realidad: "No hay evidencia: lo que hay son condiciones del suelo, del clima o del tiempo que alteran las piedras." },
  { mito: "Que se puede morir de miedo de golpe.", realidad: "El estrés extremo tiene efectos reales sobre el cuerpo, pero el miedo por sí solo no se reconoce como causa de muerte." },
];

/* ── La descomposición en el tiempo (ciencia, sin gráfica) ───────── */

export type Etapa = { desde: string; quePasa: string };

export const ETAPAS_DECOMPOSICION: Etapa[] = [
  { desde: "Primeras horas", quePasa: "El cuerpo pierde calor (algor mortis), la sangre se asienta por gravedad (livor mortis) y los músculos empiezan a enflaquecerse." },
  { desde: "Horas a días", quePasa: "Los músculos se rigidizan (rigor mortis) y luego se aflojan; la piel cambia de color y empieza la putrefacción." },
  { desde: "Días a semanas", quePasa: "La descomposición avanza: el cuerpo se hincha, lose gases y los tejidos se liquifican; los insectos y las bacterias dividen el trabajo." },
  { desde: "Semanas a meses", quePasa: "Lo blando se consume; lo que queda es el esqueleto, los dientes, el pelo y las uñas: lo más resistente del cuerpo." },
  { desde: "Meses a años", quePasa: "Los huesos y los dientes son los últimos en desaparecer: pueden durar décadas, y a veces centuries, narrando la historia del que ya no está." },
];

/* ── Cementerios (segunda ronda) ─────────────────────────────────── */

export const CENTROS_DEPAZ_2: CentroDePaz[] = [
  {
    nombre: "Cementerio de Novodevichy",
    lugar: "Moscú, Rusia",
    queCurioso: "Fundado en 1524, declarado patrimonio: sus avenidas albergan a los grandes del siglo XX, entre mausoleos y esculturas monumentales.",
  },
  {
    nombre: "Cementerio de Glasnevin",
    lugar: "Dublin, Irlanda",
    queCurioso: "Un camposanto vivo con más de un millón y medio de entierros: la tumba de Michael Collins, figura de la independencia, es una de las más visitadas.",
  },
  {
    nombre: "Cementerio de Woodland",
    lugar: "Columbia, Estados Unidos",
    queCurioso: "Uno de los cementerios más grandes del país, con una sección histórica donde se encuentran figuras de la historia norteamericana.",
  },
];

/* ── Pandemia en cifras ───────────────────────────────────────────── */

export const PANDEMIAS: Catastrofe[] = [
  { nombre: "Gripe española", anio: "1918-1919", cifra: "25.000.000 – 50.000.000 muertes", detalle: "La pandemia que más muertes ha causado en la historia recent; las estimaciones varían mucho según la fuente y los países." },
];

/* ── Mitos (segunda ronda) ───────────────────────────────────────── */

export const MITIGOS_2: Mito[] = [
  { mito: "Que los cuerpos en los cementerios se levantan o se mueven.", realidad: "No hay evidencia: los cementerios son quietud, y lo que parece movimiento son condiciones del suelo o del clima." },
  { mito: "Que los muertos se 'van' a un lugar común donde todos llegan igual.", realidad: "No hay evidencia: cada cuerpo sigue su camino, y lo que perdura es lo que queda escrito y lo que conservan los vivos." },
];

/* ── Curiosidades (segunda ronda) ────────────────────────────────── */

export const CURIOSIDADES_2: Curiosidad[] = [
  {
    titulo: "De dónde viene la palabra «cementerio»",
    queEs: "Del latin coemere, 'enterrar juntos': el nombre ya dice su función — un lugar donde se depositan en común a los que se fueron.",
  },
  {
    titulo: "El libro de los muertos egipcio",
    queEs: "En el antiguo Egipto, los textos funerarios guiaban al difunto por el más allá: se enterraban con él para que no se perdiera el camino.",
  },
  {
    titulo: "El origen de la autopsia",
    queEs: "La costumbre de abrir un cuerpo para saber la causa de la muerte es antigua: se practicaba ya en el antiguo Egipto, milenios antes de la medicina moderna.",
  },
];

/* ── Cementerios (tercera ronda) ────────────────────────────────── */

export const CENTROS_DEPAZ_3: CentroDePaz[] = [
  {
    nombre: "Cementerio del Norte",
    lugar: "Santo Domingo, República Dominicana",
    queCurioso: "Uno de los cementerios más importantes del país: su entrada monumental y sus avenidas de mausoleos lo convierten en un documento en piedra de la historia dominicana.",
  },
  {
    nombre: "Cementerio Civil de Santiago",
    lugar: "Santiago de los Caballeros, República Dominicana",
    queCurioso: "Un camposanto histórico del Cibao: entre sus calles se cuentan personajes de la historia nacional, y el cuidado de sus tumbas es una tradición familiar de la ciudad.",
  },
];

/* ── Mitos (tercera ronda) ──────────────────────────────────────── */

export const MITIGOS_3: Mito[] = [
  { mito: "Que el embalsamamiento detiene la descomposición para siempre.", realidad: "No es una pausa: el proceso se frena y se retarda, pero la naturaleza sigue su curso a su ritmo." },
  { mito: "Que los cementerios más antiguos están siempre abandonados.", realidad: "No es así: muchos están cuidados y activos, y su mantenimiento sigue dependiendo de las familias y de la comunidad." },
];

/* ── Curiosidades (tercera ronda) ──────────────────────────────── */

export const CURIOSIDADES_3: Curiosidad[] = [
  {
    titulo: "La piedra que habla",
    queEs: "La lápida es el invento más antiguo de la comunicación post mortem: desde nombres y fechas hasta epitafios, lo que escribimos sobre los muertos es un mensaje dirigido a quienes llegan después.",
  },
  {
    titulo: "Los cementerios como jardín",
    queEs: "En el siglo XIX, los camposantos se diseñaron como jardines: avenidas de árboles, panteones ordenados y benches, para que visitar a los muertos fuera un paseo, no una pena.",
  },
  {
    titulo: "La hora de la muerte no es exacta",
    queEs: "La ciencia forense estima la hora del fallecimiento dentro de un rango: el cuerpo no tiene reloj, solo ritmos biológicos que se interpretan con paciencia.",
  },
];
