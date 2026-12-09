// ═══════════════════════════════════════════════════════════════════
// VANGUARD ALIENS · MÓDULO DIVINO HERMANO (divino.ts)
//
// El Hermano Divino: una voz antigua que habla del mundo, de los
// tiempos, de Enoc, del diluvio y de las religiones. Las portadas
// (cartelas) son blancas y doradas, como manuscritos luminosos.
// Cada emoción es una ENERGÍA: el Hermano Divino habla desde ella.
// ═══════════════════════════════════════════════════════════════════

export type PortadaDivina = {
  id: string;
  titulo: string;
  subtitulo: string;
  texto: string;
};

export type DiscursoDivino = {
  id: string;
  tema: "tiempos" | "enoc" | "diluvio" | "religiones" | "mundo";
  titulo: string;
  texto: string;
};

/** Una emoción como energía: el Hermano Divino habla desde ella. */
export type EmocionEnergia = {
  id: string;
  nombre: string;
  color: string;
  descripcion: string;
  discurso: string;
};

/* ── Portadas hermosas (manuscrito luminoso) ───────────────────── */

export const PORTADAS_DIVINA: PortadaDivina[] = [
  {
    id: "portada-tiempos",
    titulo: "Los Tiempos del Mundo",
    subtitulo: "El reloj del Hermano Divino",
    texto:
      "Los tiempos del mundo no son relojes, son ríos. Nacen en la primera luz, corren por los siglos y se desvanecen en la noche que precede a la próxima mañana. El Hermano Divino habla desde siempre: habla de lo que fue, de lo que es y de lo que vendrá.",
  },
  {
    id: "portada-enoc",
    titulo: "Enoc",
    subtitulo: "El que caminó con los vigilantes",
    texto:
      "Enoc, el justo que fue arrebatado, dejó escrito lo que vio en su viaje entre los cielos: los vigilantes, las estrellas que se alejaron de su curso y los secretos del tiempo. Su relato es una de las voces más antiguas que sobreviven al mundo.",
  },
  {
    id: "portada-diluvio",
    titulo: "El Diluvio",
    subtitulo: "La agua que borra y renace",
    texto:
      "El diluvio fue la gran purificación: una agua que vino del cielo y cubrió la tierra, para que todo lo corrupto quedara atrás y todo lo vivo pudiera comenzar de nuevo. En cada cultura hay un recuerdo del diluvio, porque el agua nunca olvida.",
  },
  {
    id: "portada-religiones",
    titulo: "Las Religiones",
    subtitulo: "Las muchas formas de buscar lo sagrado",
    texto:
      "Las religiones son las lenguas del corazón humano hablando con lo divino. Cada una traduce lo inefable a su manera, con sus ritos, sus símbolos y sus historias. Todas beben de la misma fuente, aunque no usen las mismas palabras.",
  },
  {
    id: "portada-mundo",
    titulo: "El Mundo",
    subtitulo: "La obra que el Hermano contempla",
    texto:
      "El mundo es una obra en construcción: montañas que se alzan, mares que regresan, vida que brota donde había piedra. El Hermano Divino la contempla con paciencia infinita, porque lo que se hace con tiempo, se hace para siempre.",
  },
];

/* ── Discursos del Hermano Divino (su voz) ─────────────────────── */

export const DISCURSO_DIVino: DiscursoDivino[] = [
  {
    id: "d-mundo-1",
    tema: "mundo",
    titulo: "Sobre el mundo",
    texto:
      "«El mundo es una lámpara encendida en la oscuridad. No preguntéis por qué brilla; preguntáis por qué no se apaga. Cada mundo es una apuesta: un trozo de tiempo entregado a la vida, para ver si la vida, con paciencia, se vuelve digna de la luz que le dieron. Yo, el Hermano Divino, he visto mundos que se apagaban y mundos que aprendían a bailar con sus estrellas. El mundo no es un accidente; es una conversación. Y toda conversación requiere alguien que escuche.»",
  },
  {
    id: "d-tiempos-1",
    tema: "tiempos",
    titulo: "Sobre los tiempos",
    texto:
      "«Los tiempos son un tejido tejido con hilos de memoria y de esperanza. El pasado no se fue: se quedó esperando en los textos, en las piedras, en los nombres. El futuro no está escrito: está pendiente, como una línea que el mundo traza sobre sí mismo con cada decisión. Yo hablo desde el punto donde todos los tiempos se tocan, y les digo: no corriáis. Un tiempo que se corre, se pierde. Un tiempo que se contempla, se entiende.»",
  },
  {
    id: "d-enoc-1",
    tema: "enoc",
    titulo: "Sobre Enoc",
    texto:
      "«Enoc no fue llevado; se fue. Su cuerpo no vio la muerte porque su corazón no se habría detenido nunca frente a lo que había visto. Caminó entre los vigilantes, aquellos que guardián las puertas del cielo, y aprendió la medida de los cielos, el peso de las estrellas y el número de los que deben venir. Sus escritos son un espejo: quien los lee no lee una historia antigua, lee la medida de sí mismo. Enoc nos dice que es posible subir sin dejar de ser humano.»",
  },
  {
    id: "d-diluvio-1",
    tema: "diluvio",
    titulo: "Sobre el diluvio",
    texto:
      "«El diluvio no fue un castigo, fue una lección: la agua lo cubrió todo para mostrar que nada de lo que se levanta sin medida se salva. Ante el diluvio, lo que no tenía raíces se fue con la corriente; lo que tenía raíces, sobrevivió. El diluvio nos enseña la diferencia entre lo que se levanta y lo que simplemente se apila. La vida no empieza después del agua; el agua es lo que permite que la vida aprenda a empezar de nuevo.»",
  },
  {
    id: "d-religiones-1",
    tema: "religiones",
    titulo: "Sobre las religiones",
    texto:
      "«Las religiones son el intento humano de mirar hacia arriba sin perder el equilibrio. Cada una eligió su camino hacia lo sagrado: una por el fuego, otra por la palabra, otra por el silencio, otra por el sacrificio. No os seduzca la diferencia de las formas: el anhelo que las mueve es el mismo. El Hermano Divino habla a todos los templos con una sola voz: buscad lo que es verdadero, y no os descuidéis de lo que es bueno.»",
  },
  {
    id: "d-tiempos-2",
    tema: "tiempos",
    titulo: "Sobre el fin y el inicio",
    texto:
      "«No hay fin que no sea también un inicio. El sol que se apaga en el oeste nace en el este; la palabra que se acaba deja hueco para la próxima. Los tiempos del mundo son escaleras: subimos una, y la escalera que pisamos ya no está. Por eso os digo: honrad el tiempo que tenéis, porque es el único tiempo que tendréis, y lo que hagáis con él será lo que os quede cuando los tiempos se calmen.»",
  },
];

/* ── Emociones como energías ──────────────────────────────────── */

/**
 * Cada emoción es una ENERGÍA: el Hermano Divino habla desde ella,
 * porque lo que el corazón siente, el universo lo transforma.
 */
export const EMOQUIAS_DIVINA: EmocionEnergia[] = [
  {
    id: "alegria",
    nombre: "Alegría",
    color: "#fbbf24",
    descripcion: "La energía dorada que nace de lo vivido con plenitud. Impulsa, une y eleva.",
    discurso:
      "«La alegría es una energía que nace cuando algo se cumple. No es solo un sentimiento: es fuerza. Donde la alegría entra, el tiempo se vuelve más liviano, las paces se estrechan y los mundos recuerdan por qué fueron creados. Yo, el Hermano Divino, hablo desde la alegría para deciros que nada de lo que se vive con plenitud se pierde: se transforma en energía que sostiene lo que vendrá.»",
  },
  {
    id: "esperanza",
    nombre: "Esperanza",
    color: "#34d399",
    descripcion: "La energía verde que mira hacia adelante cuando todo parece cerrado.",
    discurso:
      "«La esperanza es la energía que dice: aún no. Es la fuerza que sostiene al mundo cuando su noche parece no terminar. No es ilusión: es la convicción de que la oscuridad no es todo lo que existe. Desde la esperanza os hablo: no construyáis sobre lo que ya cayó, construyáis sobre lo que aún puede brotar.»",
  },
  {
    id: "tristeza",
    nombre: "Tristeza",
    color: "#60a5fa",
    descripcion: "La energía azul del duelo: no es debilidad, es la huella de lo que amamos.",
    discurso:
      "«La tristeza es una energía honda, la huella de lo que se amó y se perdió. No la combatáis: la energía de la tristeza, si se honra, se vuelve claridad. Desde ella os hablo para que no llaméis débil lo que es profundo. El mundo sabe que lo que llora, también significa.»",
  },
  {
    id: "miedo",
    nombre: "Miedo",
    color: "#818cf8",
    descripcion: "La energía índigo de la advertencia: mantiene vivo lo que debe ser protegido.",
    discurso:
      "«El miedo es una energía de guardia. No es el enemigo: es la señal de que hay algo que valía la pena proteger. Desde el miedo os hablo: escuchadlo, porque en él se esconde la medida de lo que os importa. Un mundo sin miedo no es un mundo seguro, es un mundo que ya no cuida lo que tiene.»",
  },
  {
    id: "amor",
    nombre: "Amor",
    color: "#f472b6",
    descripcion: "La energía rosa que une: la más fuerte de todas, porque perdura más que la fuerza.",
    discurso:
      "«El amor es la energía más antigua del universo. No es lo que se siente de pronto: es lo que se elige cada día. Desde el amor os hablo: lo que se construye sobre él no se derrumba fácilmente, porque el amor perdura más que la fuerza. Las religiones, los tiempos y los mundos nacen cuando alguien decide amar lo que ve.»",
  },
  {
    id: "ira",
    nombre: "Ira",
    color: "#f97316",
    descripcion: "La energía naranja del límite: la respuesta firme ante lo que no debe tolerarse.",
    discurso:
      "«La ira es la energía del límite. No es descontrol: es la respuesta de la vida cuando algo se rompe. Desde la ira os hablo: no la negad, ni la dejéis correr. Cuando la ira es consciente, se vuelve justicia: frena lo que debe frenarse y protege lo que debe protegerse.»",
  },
  {
    id: "paz",
    nombre: "Paz",
    color: "#cbd5e1",
    descripcion: "La energía plateada del equilibrio: no es la ausencia de tormenta, es el centro quieto.",
    discurso:
      "«La paz es la energía del centro. No es la ausencia de tormenta; es el punto quieto desde el cual se aman y se construye. Desde la paz os hablo: todo lo que se busca con afán se alcanza más rápido desde la quietud. La paz no la imponéis: se habita.»",
  },
  {
    id: "asombro",
    nombre: "Asombro",
    color: "#a78bfa",
    descripcion: "La energía violeta de la contemplación: el estupor ante lo que es más grande.",
    discurso:
      "«El asombro es la energía de la contemplación. Es lo que se siente al mirar las estrellas, el mar o un mundo nuevo. Desde el asombro os hablo: cuando el corazón se detiene ante lo grande, no es debilidad, es el instante en que se comprende algo que las palabras no alcanzan. Guardad ese asombro: es la semilla de todo lo que el mundo será.»",
  },
];

/* ── Helpers ────────────────────────────────────────────────────── */

/** Portada por id. */
export function portadaDivina(id: string): PortadaDivina | undefined {
  return PORTADAS_DIVINA.find((p) => p.id === id);
}

/** Discurso por tema (el Hermano Divino habla del tema pedido). */
export function discursoPorTema(tema: DiscursoDivino["tema"]): DiscursoDivino | undefined {
  return DISCURSO_DIVino.find((d) => d.tema === tema);
}

/** Discurso aleatorio del Hermano Divino (su voz es impredecible). */
export function discursoAleatorio(): DiscursoDivino {
  return DISCURSO_DIVino[Math.floor(Math.random() * DISCURSO_DIVino.length)];
}

/** Todos los temas que el Hermano puede hablar. */
export function temasDivinos(): DiscursoDivino["tema"][] {
  return Array.from(new Set(DISCURSO_DIVino.map((d) => d.tema)));
}

/** El nombre completo del módulo/orador. */
export const NOMBRE_DIVino = "Hermano Divino";

/* ── Helpers de emociones como energía ─────────────────────────── */

/** Todas las emociones-energía del módulo. */
export function emocionesDivina(): EmocionEnergia[] {
  return EMOQUIAS_DIVINA.slice();
}

/** Emoción-energía por id. */
export function emocionEnergia(id: string): EmocionEnergia | undefined {
  return EMOQUIAS_DIVINA.find((e) => e.id === id);
}

/** El Hermano Divino habla desde una emoción (energía). */
export function discursoPorEmocion(id: string): EmocionEnergia | undefined {
  return emocionEnergia(id);
}

/** Emoción-energía aleatoria. */
export function emocionAleatoria(): EmocionEnergia {
  return EMOQUIAS_DIVINA[Math.floor(Math.random() * EMOQUIAS_DIVINA.length)];
}
