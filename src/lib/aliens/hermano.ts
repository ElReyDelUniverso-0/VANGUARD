// ═══════════════════════════════════════════════════════════════════
// VANGUARD ALIENS · HERMANO LEGENDARIO (hermano.ts)
//
// Entre las estrellas hay HERMANOS legendarios: seres antiguos que
// pueden cruzar el vacío para golpear un universo. El Hermano que
// vendrá nunca se sabe y su aparición es un EVENTO ALEATORIO: a veces
// impacta en un mundo, a veces en la red o en la Zona Cero.
// ═══════════════════════════════════════════════════════════════════

export type HermanoDef = {
  id: string;
  nombre: string;
  titulo: string;
  descripcion: string;
  leyenda: string;
  tono: "amber" | "red" | "green" | "blue";
  peligrosidad: number;
  golpe: string;
};

export type EventoHermano = {
  id: string;
  tick: number;
  evento: "hermano";
  nombre: string;
  descripcion: string;
  tono: string;
  afectados: string[];
  hermanoId: string;
  defensa: boolean;
};

/* ── Los Hermanos legendarios ───────────────────────────────────── */

export const HERMANOS_DEF: HermanoDef[] = [
  {
    id: "hermano-tormenta",
    nombre: "El Hermano de la Tormenta",
    titulo: "Soberano de los vientos negros",
    descripcion:
      "Carga el cielo con tormentas de partículas extradimensionales que destrozan lo que tocan. Su llegada se anuncia con vientos extraños.",
    leyenda:
      "Las antiguas crónicas hablan de un Hermano que nació de las tormentas del vacío: ondea el cielo y, donde pasa, las ciudades pierden su energía y sus campos se aniquilan.",
    tono: "blue",
    peligrosidad: 5,
    golpe: "Atormenta un mundo con tormentas que arrasan construcciones y reducen la población.",
  },
  {
    id: "hermano-silencio",
    nombre: "El Hermano del Silencio",
    titulo: "El que escucha y no responde",
    descripcion:
      "Se materializa sin sonido y suprime toda energía a su alrededor. Lo toca se vuelve invisible, frío y sin respuesta.",
    leyenda:
      "Ningún relato explica su origen. Los ancianos dicen que el Hermano del Silencio fue uno de los primeros, y que su paciencia es tan larga como la noche entre las estrellas.",
    tono: "green",
    peligrosidad: 4,
    golpe: "Apaga nodos de la red energética y deja las estructuras sin energía durante un ciclo.",
  },
  {
    id: "hermano-llama",
    nombre: "El Hermano de la Llama",
    titulo: "Herencia del sol agonizante",
    descripcion:
      "Llega como una lluvia de fuego estelar. Encendiendo cielos y reservas, consume todo recurso combustible a su paso.",
    leyenda:
      "Las leyendas lo llaman la Herencia del Sol Agoniante: cuando un sol muere, este Hermano nace de su fuego y exige tributo a los mundos que sobreviven.",
    tono: "red",
    peligrosidad: 5,
    golpe: "Incendia recursos de las civilizaciones y reduce el stock acumulado de un mundo.",
  },
  {
    id: "hermano-sombras",
    nombre: "El Hermano de las Sombras",
    titulo: "Señor de los umbrales",
    descripcion:
      "Se desliza por los umbrales entre los mundos. Ni los sensores ni las barreras lo detienen: donde está, todo se desvanece.",
    leyenda:
      "Nadie ha visto su rostro. Se cuenta que el Hermano de las Sombras guarda los umbrales del universo, y que golpea aquel que se acerca demasiado a sus puertas.",
    tono: "amber",
    peligrosidad: 4,
    golpe: "Arranca una construcción de un mundo y la desvanece, junto con sus recursos.",
  },
  {
    id: "hermano-deshielo",
    nombre: "El Hermano del Deshielo",
    titulo: "El frío que viene del vacío",
    descripcion:
      "Trae el frío del espacio profundo: congela ecosistemas, aguas y sistemas. Lo que se congela, deja de producir.",
    leyenda:
      "Los mundos helados le cantan para calmar su frío: se dice que el Hermano del Deshielo fue uno de los guardianes de las franjas heladas del universo.",
    tono: "blue",
    peligrosidad: 3,
    golpe: "Congela los ecosistemas de un mundo, deteniendo su producción de recursos y población.",
  },
  {
    id: "hermano-despertar",
    nombre: "El Hermano del Despertar",
    titulo: "El que despierta a los mundos",
    descripcion:
      "Su golpe no es destrucción, sino de despertar: sacude la conciencia de los mundos y provoca reacciones inestables en sus habitantes.",
    leyenda:
      "Es el más incierto de todos: algunos dicen que su golpe es una advertencia, otros que es un despertar brutal. Nadie lo sabe hasta que viene.",
    tono: "amber",
    peligrosidad: 3,
    golpe: "Despierta a los mundos con sacudidas que alteran su población y recursos.",
  },
];

/* ── Helpers ────────────────────────────────────────────────────── */

function nuevoIdHermano() {
  return `HER-${Math.floor(Math.random() * 1e6).toString(36)}-${Date.now().toString(36)}`;
}

/**
 * Invoca a un Hermano al azar. La identidad se revela SOLO al golpear:
 * el jugador nunca sabe qué Hermano vendrá ni cuándo.
 */
export function invocarHermano(): HermanoDef {
  return HERMANOS_DEF[Math.floor(Math.random() * HERMANOS_DEF.length)];
}

/** Leyendas ya reveladas (Hermanos que ya golpearon al universo). */
export function leyendasReveladas(u: any): string[] {
  return Array.isArray(u.leyendasReveladas) ? u.leyendasReveladas : [];
}

/** Evento de Hermano activo (golpe no defendido). */
export function hermanoActivo(u: any): EventoHermano | null {
  const evs = Array.isArray(u.eventos) ? u.eventos : [];
  const vivo = evs.find((e: any) => e.evento === "hermano" && !e.defensa) as EventoHermano | undefined;
  return vivo ?? null;
}

/**
 * Golpe de un Hermano legendario sobre el universo.
 * Aplica daño realista (energía, mundos, recursos), registra evento,
 * noticia y revela la leyenda del Hermano involucrado.
 */
export function generarGolpeHermano(u: any, opts?: { invocado?: boolean }): { ok: boolean; evento?: EventoHermano; hermano: HermanoDef; error?: string } {
  if (!u || !Array.isArray(u.eventos)) return { ok: false, hermano: HERMANOS_DEF[0], error: "el universo no es válido" };
  const hermano = invocarHermano();
  const afectados: string[] = [];

  // 1. Golpe energético en la Zona Cero
  if (u.zona) {
    const cuenta = Math.min(u.zona.energia, 12 + hermano.peligrosidad * 7);
    u.zona.energia = Math.max(0, u.zona.energia - cuenta);
    afectados.push(`Zona Cero (-${Math.round(cuenta)} de energía)`);
  }

  // 2. Golpe en un mundo (si hay)
  const mundos = Array.isArray(u.mundos) ? u.mundos : [];
  const objetivo = mundos.length ? mundos[Math.floor(Math.random() * mundos.length)] : null;
  if (objetivo) {
    const perdidaPoblacion = Math.round((objetivo.poblacion ?? 0) * (0.08 + hermano.peligrosidad * 0.02));
    if (objetivo.poblacion !== undefined) {
      objetivo.poblacion = Math.max(0, objetivo.poblacion - perdidaPoblacion);
    }
    const construcciones = Array.isArray(objetivo.construcciones) ? objetivo.construcciones : [];
    if (construcciones.length) {
      const victimas = Math.min(2, construcciones.length);
      for (let i = 0; i < victimas; i++) {
        construcciones.splice(Math.floor(Math.random() * construcciones.length), 1);
      }
    }
    if (objetivo.recursos && typeof objetivo.recursos === "object") {
      for (const k of Object.keys(objetivo.recursos)) {
        if (objetivo.recursos[k] > 0) objetivo.recursos[k] = Math.max(0, objetivo.recursos[k] - Math.ceil(objetivo.recursos[k] * 0.15));
      }
    }
    afectados.push(`${objetivo.nombre} (-${perdidaPoblacion} habitantes, ${construcciones.length} construcciones, recursos mermados)`);
  } else {
    afectados.push("sin mundos (golpe sobre la energía y las estructuras)");
  }

  // 3. Golpe a una civilización (recursos)
  const civiles = Array.isArray(u.civilizaciones) ? u.civilizaciones : [];
  if (civiles.length) {
    const c = civiles[Math.floor(Math.random() * civiles.length)];
    if (c.recursos && typeof c.recursos === "object") {
      for (const k of Object.keys(c.recursos)) {
        if (c.recursos[k] > 0) c.recursos[k] = Math.max(0, Math.floor(c.recursos[k] * 0.85));
      }
    }
    afectados.push(`civilización ${c.id} (recursos mermados)`);
  }

  // 4. Evento + noticia + revelación de la leyenda
  const evento: EventoHermano = {
    id: nuevoIdHermano(),
    tick: u.tick ?? 0,
    evento: "hermano",
    nombre: hermano.nombre,
    descripcion: `${hermano.golpe} Golpe de ${hermano.nombre} — ${hermano.titulo}.`,
    tono: hermano.tono,
    afectados,
    hermanoId: hermano.id,
    defensa: false,
  };
  u.eventos.push(evento);
  if (Array.isArray(u.noticias)) {
    u.noticias.push({
      id: `N-${Date.now().toString(36)}`,
      tick: u.tick ?? 0,
      texto: `¡${hermano.nombre} ha golpeado el universo! ${hermano.golpe}`,
      tono: hermano.tono,
      leida: false,
    });
  }
  if (!u.leyendasReveladas) u.leyendasReveladas = [];
  if (!u.leyendasReveladas.includes(hermano.id)) u.leyendasReveladas.push(hermano.id);

  return { ok: true, evento, hermano };
}

/**
 * Defensas contra el Hermano: motor de defensa, campo antigravedad
 * y nivel de la cápsula reducen el golpe. El jugador decide resistir.
 */
export function resistirGolpe(u: any, eventoId: string): { ok: boolean; exito: boolean; texto: string; error?: string } {
  const eventos = Array.isArray(u.eventos) ? u.eventos : [];
  const ev = eventos.find((e: any) => e.id === eventoId && e.evento === "hermano");
  if (!ev) return { ok: false, exito: false, texto: "", error: "ese evento no existe" };
  if (ev.defensa) return { ok: false, exito: false, texto: "", error: "ese golpe ya fue defendido" };

  const zona = u.zona ?? {};
  const motorDefensa = (Array.isArray(zona.motores) ? zona.motores : []).find((m: any) => m.tipo === "defensa" && m.activo);
  const antigravedad = Array.isArray(u.tecnologiasZona) && u.tecnologiasZona.includes("T-antigravedad");
  const proteccion = (motorDefensa ? motorDefensa.potencia ?? 12 : 0) + (antigravedad ? 15 : 0) + (zona.nivel ?? 1) * 3;
  const probabilidad = Math.min(0.85, proteccion / 40);
  const exito = Math.random() < probabilidad;

  ev.defensa = true;
  if (exito) {
    if (zona) zona.energia = Math.min(zona.capacidad ?? 999, zona.energia + 20);
    ev.descripcion += " Defensa acertada: el universo resistió el golpe.";
  } else {
    ev.descripcion += " La defensa falló: el golpe fue total.";
  }
  if (Array.isArray(u.noticias)) {
    u.noticias.push({
      id: `N-${Date.now().toString(36)}`,
      tick: u.tick ?? 0,
      texto: exito ? "Defensa contra el Hermano: el universo resistió el golpe." : "Defensa contra el Hermano: el golpe fue total.",
      tono: exito ? "green" : "red",
      leida: false,
    });
  }
  const texto = exito
    ? `Defensa acertada (${Math.round(probabilidad * 100)}% de protección). El universo resistió ${ev.nombre}.`
    : `Defensa fallida (${Math.round(probabilidad * 100)}% de protección). El golpe de ${ev.nombre} fue total.`;
  return { ok: true, exito, texto };
}
