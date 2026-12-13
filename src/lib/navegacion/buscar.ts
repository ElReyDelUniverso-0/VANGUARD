// ══════════════════════════════════════════════════════════════════════
// v475.0 · EL MOTOR DE BÚSQUEDA UNIVERSAL
//
// Un buscador que entiende cómo habla la gente, no cómo se llaman los
// módulos por dentro. Tres ideas, ninguna decorativa:
//
//   ① SINÓNIMOS: quien escribe «juego» quiere el cuartel; quien escribe
//      «crear» quiere el Estudio; quien escribe «noticias» quiere la
//      Redacción. El diccionario está abajo, a la vista, y solo apunta a
//      términos que EXISTEN en el índice.
//   ② ERRATAS: distancia de Damerau-Levenshtein sobre las palabras del
//      título y los alias. «estduio» encuentra «Estudio»; «goberno»
//      encuentra «Gobierno». Y si no hay nada, se dice qué se parecía más
//      («¿Quizá «estudio»?») en vez de una lista vacía.
//   ③ IMPORTANCIA MEDIDA: las rutas del índice traen cuántas puertas de la
//      casa llevan a ellas (censo). Una página a la que apuntan 140
//      enlaces no pesa lo mismo que una huérfana de un enlace: el ranking
//      usa ese dato REAL, no una popularidad inventada.
//
// Módulo puro: sin React, sin red, sin DOM. Se prueba en Node tal cual
// (scripts/pruebas-navegacion.mjs) y se usa igual en el cliente.
// ══════════════════════════════════════════════════════════════════════
import type { Categoria, EntradaIndice, EntradaPagina, Indice, Resultado, RespuestaBusqueda } from "./universal";

// ── NORMALIZACIÓN (la misma idea que usa la casa desde v221) ────────
export function normalizar(s: string): string {
  return s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9ñü\s/-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

const PALABRAS_VACIAS = new Set([
  "de","la","el","los","las","un","una","unos","unas","y","o","que","como","para","por","con","sin","en","al","del","a","mi","mis","tu","tus","su","sus","es","son","hay","donde","esta","quiero","busco","ver","abrir","ir","me","se","lo",
]);

/** «EL ESTUDIO» empieza por «estudio»: el artículo no cuenta. */
function sinArticulo(t: string): string {
  return t.replace(/^(el|la|los|las|un|una)\s+/, "");
}

const PALABRAS_BASURA = new Set(["null", "undefined", "true", "false", "nan", "http", "https", "www", "com", "html"]);

function palabras(q: string): string[] {
  return normalizar(q)
    .split(/[\s/]+/)
    .filter((p) => p.length > 1 && !PALABRAS_VACIAS.has(p));
}

// ── SINÓNIMOS: de las palabras de la gente a las palabras de la casa ──
// Solo se apunta a términos que existen en el índice. Una entrada por
// palabra normalizada; los valores son términos de búsqueda (con tilde
// incluida cuando la casa la usa, que el normalizador quita).
export const SINONIMOS: Record<string, string[]> = {
  juego: ["cuartel", "simulacion", "juegos"],
  jugar: ["cuartel", "simulacion"],
  juegos: ["cuartel", "simulacion"],
  game: ["cuartel", "simulacion"],
  games: ["cuartel", "simulacion"],
  play: ["cuartel", "jugar"],
  simulador: ["simulacion", "cuartel"],
  simular: ["simulacion"],
  mapa: ["mapas", "atlas", "geo"],
  mapas: ["geo", "atlas"],
  map: ["mapas", "atlas"],
  noticia: ["redaccion", "cables"],
  noticias: ["redaccion", "cables", "lectura"],
  news: ["redaccion", "noticias"],
  periodico: ["redaccion", "lectura"],
  actualidad: ["redaccion", "guerra hoy"],
  crear: ["estudio", "taller"],
  creacion: ["estudio", "galeria"],
  creaciones: ["estudio", "galeria", "ugc"],
  editor: ["estudio", "taller"],
  studio: ["estudio"],
  make: ["crear", "estudio"],
  curso: ["academia", "academy", "cursos"],
  cursos: ["academia", "academy", "aprender"],
  aprender: ["academia", "academy", "conocimiento"],
  estudiar: ["academia", "conocimiento"],
  learn: ["academia", "conocimiento"],
  clase: ["academia", "cursos"],
  dinero: ["finanzas", "calculadora"],
  money: ["finanzas"],
  calcular: ["calculadora", "herramientas"],
  calculadora: ["calculadoras", "herramientas"],
  salud: ["salud", "medicina"],
  medico: ["salud", "medicina"],
  ley: ["gobierno", "normas"],
  gobierno: ["transparencia", "instituciones"],
  tramite: ["gobierno", "procedimientos"],
  pais: ["paises", "mundo"],
  paises: ["mundo", "atlas"],
  mundo: ["mundos", "planeta"],
  mundos: ["mundo", "planeta"],
  espacio: ["astronomia", "universo"],
  universo: ["astronomia", "cosmos"],
  galaxia: ["astronomia", "espacio"],
  historia: ["historia", "memoria"],
  ciencia: ["ciencia", "investigacion"],
  ia: ["inteligencia artificial", "modelos"],
  inteligencia: ["ia", "modelos"],
  inteligenciaartificial: ["ia", "modelos"],
  ai: ["ia", "modelos"],
  radio: ["emisora", "audio"],
  musica: ["musica", "audio", "emisora"],
  video: ["videos", "cine"],
  cine: ["teatro", "videos"],
  pelicula: ["cine", "videos"],
  persona: ["creadores", "perfil", "gente"],
  personas: ["creadores", "gente"],
  creador: ["creadores", "estudio"],
  creadores: ["comunidad", "perfil"],
  ugc: ["galeria", "creaciones", "estudio"],
  galeria: ["galeria", "creaciones", "mundos"],
  publicar: ["estudio", "publicar", "creadores"],
  mis: ["espacio", "navegador"],
  proyectos: ["espacio", "estudio"],
  mios: ["espacio", "mi universo"],
  perfil: ["cuenta", "espacio"],
  cuenta: ["perfil", "sesion"],
  favoritos: ["navegador", "guardados", "espacio"],
  guardado: ["navegador", "espacio"],
  historial: ["navegador", "recientes"],
  buscar: ["navegador", "buscar"],
  buscaralgo: ["navegador"],
  ayuda: ["guia", "empezar", "tutorial"],
  tutorial: ["empezar", "guia", "estudio"],
  empezar: ["empezar", "guia"],
  primera: ["empezar", "guia"],
  "3d": ["teatro", "tres dimensiones"],
  tres: ["teatro", "3d"],
  teatro: ["escena", "3d"],
  casa: ["mi universo", "espacio"],
  indice: ["orden", "mapa", "navegador"],
  todo: ["orden", "indice"],
  cambiar: ["configuracion", "ajustes"],
  ajustes: ["configuracion"],
  idioma: ["ajustes", "configuracion"],
  clima: ["tiempo", "meteorologia"],
  tiempo: ["clima", "reloj"],
  guerra: ["conflicto", "redaccion"],
  conflicto: ["guerra", "conflictos"],
  economia: ["planeta", "finanzas"],
  datos: ["planeta", "estadisticas"],
  transparencia: ["gobierno"],
};

function expandir(tokens: string[]): { token: string; alias: string[] }[] {
  return tokens.map((token) => {
    const sing = token.replace(/(es|s)$/, "");
    const alias = SINONIMOS[token] ?? SINONIMOS[sing] ?? [];
    return { token, alias: alias.map(normalizar) };
  });
}

// ── DISTANCIA (Damerau-Levenshtein, con corte temprano) ─────────────
export function distancia(a: string, b: string, tope = 3): number {
  if (a === b) return 0;
  if (Math.abs(a.length - b.length) > tope) return tope + 1;
  const m = a.length;
  const n = b.length;
  let prev2: number[] | null = null;
  let prev: number[] = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) {
    const act: number[] = [i];
    let mejor = act[0];
    for (let j = 1; j <= n; j++) {
      const coste = a[i - 1] === b[j - 1] ? 0 : 1;
      let v = Math.min(prev[j] + 1, act[j - 1] + 1, prev[j - 1] + coste);
      // transposición (estduio → estudio)
      if (prev2 && i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        v = Math.min(v, prev2[j - 2] + 1);
      }
      act[j] = v;
      if (v < mejor) mejor = v;
    }
    if (mejor > tope) return tope + 1;
    prev2 = prev;
    prev = act;
  }
  return prev[n];
}

/** Cuánto se perdona una errata: corto, una letra; largo, dos. */
function topeErrata(palabra: string): number {
  if (palabra.length < 4) return 0;
  if (palabra.length < 7) return 1;
  return 2;
}

// ── PUNTUACIÓN ──────────────────────────────────────────────────────
type Interno = { entrada: EntradaIndice; titulo: string; extra: string; ruta: string };

function internoDe(e: EntradaIndice): Interno {
  if (e.g === "modulo") {
    return { entrada: e, titulo: normalizar(e.t), extra: normalizar(`${e.a} ${e.d ?? ""} ${e.r}`), ruta: normalizar(e.r) };
  }
  return { entrada: e, titulo: normalizar(e.t), extra: normalizar(`${e.d ?? ""} ${e.n.join(" ")}`), ruta: normalizar(e.r) };
}

export type OpcionesBusqueda = {
  categoria?: Categoria | null;
  grupo?: "todos" | "pagina" | "modulo" | "plantilla";
  limite?: number;
  /** La ruta donde está el visitante: lo que empieza igual sube (v405.10 de la casa). */
  contexto?: string | null;
  /** Búsquedas de entradas externas (creaciones, cables) ya resueltas. */
  extras?: EntradaIndice[];
};

export function buscar(indice: Indice, consulta: string, opciones: OpcionesBusqueda = {}): RespuestaBusqueda {
  const limite = opciones.limite ?? 12;
  const q = normalizar(consulta);
  const tokens = palabras(consulta);
  const expansiones = expandir(tokens);
  const contexto = opciones.contexto ? normalizar(opciones.contexto) : null;

  const universo: EntradaIndice[] = [...(opciones.extras ?? []), ...indice.modulos, ...indice.paginas];
  const porRuta = new Map<string, Resultado>();

  for (const entrada of universo) {
    if (opciones.categoria && (entrada.g !== "modulo" || entrada.c !== opciones.categoria)) continue;
    if (opciones.grupo && opciones.grupo !== "todos") {
      if (opciones.grupo === "modulo" ? entrada.g !== "modulo" : entrada.g === "modulo") continue;
    }
    const it = internoDe(entrada);
    const titulo = it.titulo;
    const tituloCorto = sinArticulo(titulo);
    const palabrasTitulo = titulo.split(/[\s/]+/);
    const palabrasCortas = tituloCorto.split(/[\s/]+/);
    const palabrasRuta = it.ruta.split(/[\s/]+/).filter((p) => p.length > 2);

    let puntos = 0;
    let motivo: Resultado["motivo"] | null = null;
    const marcar = (p: number, m: Resultado["motivo"]) => {
      if (p > puntos) {
        puntos = p;
        motivo = m;
      }
    };

    // Sin consulta no hay resultados que dar: el arranque de la paleta
    // (recientes, descubrimiento, mejores puertas) lo pinta la interfaz con
    // datos que NO son resultados. Devolver aquí medio índice con bonus de
    // importancia sería fingir que la casa ha «encontrado» algo.
    if (!q) continue;

    {
      // ── el título entero, de golpe ───────────────────────────────
      if (titulo === q || tituloCorto === q) marcar(1000, "exacto");
      else if (tituloCorto.startsWith(q) || titulo.startsWith(q)) marcar(620, "empieza");
      else if (titulo.includes(q)) marcar(320, "titulo");

      // ── palabra por palabra: cada una aporta, y lo que aporta SUMA ──
      // (antes cada coincidencia pisaba a la anterior con Math.max, y tres
      //  módulos distintos empataban a 844 en «teatro 3d»: mentira pura)
      let cobertura = 0;
      let aporteTotal = 0;
      for (const { token, alias } of expansiones) {
        let aporte = 0;
        const subir = (v: number, m: Resultado["motivo"]) => {
          if (v > aporte) {
            aporte = v;
            marcar(Math.max(puntos, v), m);
          }
        };
        // literal, en el título
        if (palabrasCortas.includes(token) || palabrasTitulo.includes(token)) subir(300, "titulo");
        else if (palabrasCortas.some((p) => p.startsWith(token)) || palabrasTitulo.some((p) => p.startsWith(token))) subir(210, "empieza");
        else if (titulo.includes(token)) subir(160, "titulo");
        // literal, en la ruta (quien escribe «/gobierno» o «academia»)
        else if (palabrasRuta.includes(token)) subir(150, "ruta");
        else if (it.extra.includes(token)) subir(90, "descripcion");

        // sinónimos: llevan a algún sitio, pero no ganan a la palabra exacta
        for (const a of alias) {
          if (aporte < 200) {
            if (palabrasCortas.includes(a) || palabrasTitulo.includes(a) || titulo.includes(a)) subir(200, "alias");
            else if (palabrasRuta.includes(a)) subir(130, "alias");
            else if (it.extra.includes(a)) subir(80, "alias");
          }
        }

        // erratas: solo si la palabra exacta no dio nada
        const tope = topeErrata(token);
        if (aporte < 100 && tope > 0) {
          for (const p of [...palabrasTitulo, ...it.extra.split(/[\s/]+/)]) {
            if (p.length >= 4 && Math.abs(p.length - token.length) <= tope && distancia(token, p, tope) <= tope) {
              subir(180, "parecido");
              break;
            }
          }
        }

        if (aporte > 0) {
          cobertura++;
          aporteTotal += aporte;
        }
      }

      if (cobertura === 0) continue;

      // La cobertura multiplica: responder a TODAS las palabras de la
      // consulta vale mucho más que responder a una.
      const factor = tokens.length <= 1 ? 1 : cobertura >= tokens.length ? 1.7 : cobertura >= Math.ceil(tokens.length / 2) ? 1 : 0.55;
      puntos = Math.max(puntos, Math.round(aporteTotal * factor));
    }

    // ── señales de la CASA (medidas, no inventadas) ────────────────
    if (entrada.g === "modulo") {
      puntos += 30; // un módulo es una función que se puede usar
      if (entrada.e === "BETA") puntos -= 8; // se puede probar, y se dice
    } else {
      puntos += Math.min(Math.round(entrada.k / 3), 45); // puertas que llevan aquí
      if (entrada.g === "plantilla") puntos -= 40; // una ficha concreta no es una función
    }
    if (contexto && contexto !== "/" && it.ruta.startsWith(contexto)) puntos += 50;

    const previo = porRuta.get(entrada.r);
    if (previo && previo.puntos >= puntos) {
      if (entrada.g === "modulo" && !previo.enRuta.includes(entrada.t)) previo.enRuta.push(entrada.t);
      continue;
    }
    porRuta.set(entrada.r, {
      ruta: entrada.r,
      titulo: entrada.t,
      detalle: entrada.d ?? (entrada.g === "modulo" ? "" : entrada.n.join(" · ")),
      grupo: entrada.g,
      categoria: entrada.g === "modulo" ? entrada.c : null,
      estado: entrada.g === "modulo" ? entrada.e : null,
      puntos,
      motivo: motivo ?? "titulo",
      enRuta: entrada.g === "modulo" ? [entrada.t] : entrada.n,
    });
  }

  // Desempate honesto: a igual puntuación, el nombre más corto (el título
  // de verdad, no una frase que contiene la palabra buscada).
  const resultados = [...porRuta.values()].sort(
    (a, b) => b.puntos - a.puntos || a.titulo.length - b.titulo.length || a.titulo.localeCompare(b.titulo),
  );

  let sugerencia: string | null = null;
  if (q && resultados.length === 0) sugerencia = corregir(universo, tokens);

  return {
    resultados: resultados.slice(0, limite),
    sugerencia,
    miradas: universo.length,
  };
}

/** La corrección más honesta: la palabra REAL más cercana a lo que se escribió. */
export function corregir(universo: EntradaIndice[], tokens: string[]): string | null {
  const vocabulario = new Set<string>();
  for (const e of universo) {
    for (const p of normalizar(`${e.t} ${e.g === "modulo" ? e.a : ""}`).split(/[\s/]+/)) {
      if (p.length >= 4 && !PALABRAS_BASURA.has(p)) vocabulario.add(p);
    }
  }
  let mejor: { palabra: string; d: number } | null = null;
  for (const token of tokens) {
    if (token.length < 3) continue;
    for (const palabra of vocabulario) {
      if (Math.abs(palabra.length - token.length) > 3) continue;
      const d = distancia(token, palabra, 3);
      if (d <= 2 && (!mejor || d < mejor.d)) mejor = { palabra, d };
    }
  }
  return mejor?.palabra ?? null;
}

// ── LO QUE YA SE BUSCÓ (para no empezar de cero) ────────────────────
export type Reciente = { q: string; ts: number };
export const MAX_RECIENTES = 10;

export function anotarReciente(lista: Reciente[], q: string, ts = Date.now()): Reciente[] {
  const limpio = normalizar(q);
  if (limpio.length < 2) return lista;
  const sin = lista.filter((r) => normalizar(r.q) !== limpio);
  return [{ q: q.trim().slice(0, 80), ts }, ...sin].slice(0, MAX_RECIENTES);
}

// ── LO QUE LA CASA OFRECE EN TOTAL (para decirlo sin exagerar) ──────
export function cifras(indice: Indice) {
  return {
    paginas: indice.paginas.filter((p) => p.g === "pagina").length,
    plantillas: indice.paginas.filter((p) => p.g === "plantilla").length,
    modulos: indice.modulos.length,
    vivos: indice.modulos.filter((m) => m.e === "VIVO").length,
    categorias: indice.modulos.reduce<Record<string, number>>((acc, m) => {
      acc[m.c] = (acc[m.c] ?? 0) + 1;
      return acc;
    }, {}),
  };
}

/** Las páginas mejor conectadas de la casa: para «no sabes por dónde empezar». */
export function mejoresPuertas(indice: Indice, cuantas = 8): EntradaPagina[] {
  return [...indice.paginas]
    .filter((p) => p.g === "pagina")
    .sort((a, b) => b.k - a.k)
    .slice(0, cuantas);
}
