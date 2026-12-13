// ============================================================
// v474.0 EL ESTUDIO — LAS PLANTILLAS (nadie empieza en blanco)
//
// Cinco puntos de partida reales, no capturas: cada una devuelve un Mundo
// que ya se puede jugar, con sus reglas puestas. La primera enseña el
// oficio en tres minutos (el tutorial interactivo del NIVEL 1).
//
// Deterministas en su CONTENIDO (posiciones, colores, reglas): los ids son
// únicos por instancia, como debe ser.
// ============================================================

import {
  mundoNuevo,
  objetoNuevo,
  personajeNuevo,
  idNuevo,
  type Mundo,
  type Objeto,
  type Regla,
} from "./modelo";

export type ClavePlantilla = "primer-mundo" | "isla" | "ciudad" | "arena" | "vacio";

export type Plantilla = {
  clave: ClavePlantilla;
  nombre: string;
  lema: string;
  detalle: string;
  nivel: 1 | 2;
  crear: () => Mundo;
};

function regla(
  nombre: string,
  al: Regla["al"],
  objetoId: string,
  acciones: Regla["acciones"],
  condiciones: Regla["condiciones"] = []
): Regla {
  return { id: idNuevo(), nombre, al, objetoId, condiciones, acciones };
}

function poner(mundo: Mundo, tipo: Objeto["tipo"], x: number, y: number, nombre?: string): Objeto {
  const o = objetoNuevo(tipo, x, y, nombre);
  mundo.objetos.push(o);
  return o;
}

/** ① EL PRIMER MUNDO — el tutorial: recoge el cofre, abre la puerta, llega a la meta. */
function primerMundo(): Mundo {
  const m = mundoNuevo("El primer mundo", { terreno: "pradera", hora: 18, niebla: 15, acento: "f6c453" });
  m.personajes = [personajeNuevo(1, 1, "Tú")];
  const cofre = poner(m, "cofre", 4, 2, "Cofre de las monedas");
  const puerta = poner(m, "puerta", 6, 4, "La puerta cerrada");
  const meta = poner(m, "meta", 8, 6, "La meta");
  for (const [x, y] of [
    [3, 5],
    [7, 2],
    [5, 7],
    [9, 3],
  ] as const) {
    poner(m, "arbol", x, y);
  }
  poner(m, "antorcha", 2, 4, "Antorcha del camino");
  m.variables = [{ nombre: "monedas", valor: 0 }];
  m.reglas = [
    regla("Al tocar el cofre, suma una moneda", "tocar", cofre.id, [
      { tipo: "variable", variable: "monedas", valor: 1 },
      { tipo: "color", objetoId: cofre.id, valor: "#f6e05e" },
      { tipo: "texto", valor: "¡Encontraste una moneda!" },
    ]),
    regla(
      "Con 3 monedas, la puerta desaparece",
      "tocar",
      cofre.id,
      [
        { tipo: "ocultar", objetoId: puerta.id },
        { tipo: "texto", valor: "La puerta se abrió." },
      ],
      [{ variable: "monedas", op: ">=", valor: 3 }]
    ),
    regla("Al pisar la meta, se gana", "entrar", meta.id, [{ tipo: "ganar" }]),
    regla("Al empezar, te saluda", "iniciar", "", [
      { tipo: "texto", valor: "Toca el cofre tres veces y llega a la meta." },
    ]),
  ];
  return m;
}

/** ② LA ISLA — agua alrededor, antorchas y un cofre escondido. */
function isla(): Mundo {
  const m = mundoNuevo("La isla del tesoro", { terreno: "agua", hora: 20, niebla: 35, acento: "5ad1e6" });
  m.personajes = [personajeNuevo(9, 10, "Náufrago")];
  // anillo de arena: la isla se construye con objetos sólidos de arena
  for (let x = 4; x <= 15; x++) {
    for (let y = 4; y <= 15; y++) {
      if (x === 4 || x === 15 || y === 4 || y === 15) {
        const o = objetoNuevo("bloque", x, y, "Arena");
        o.color = "#f0d79a";
        m.objetos.push(o);
      }
    }
  }
  const cofre = poner(m, "cofre", 12, 9, "El cofre del capitán");
  poner(m, "antorcha", 6, 6, "Antorcha 1");
  poner(m, "antorcha", 13, 13, "Antorcha 2");
  poner(m, "bandera", 9, 7, "Bandera del náufrago");
  const meta = poner(m, "meta", 6, 13, "La balsa");
  m.variables = [
    { nombre: "tesoro", valor: 0 },
    { nombre: "antorchas", valor: 0 },
  ];
  m.reglas = [
    regla("Al tocar el cofre, carga el tesoro", "tocar", cofre.id, [
      { tipo: "variable", variable: "tesoro", valor: 1 },
      { tipo: "texto", valor: "El cofre cruje… algo hay dentro." },
    ]),
    regla("La balsa solo zarpa con tesoro", "entrar", meta.id, [{ tipo: "ganar" }], [
      { variable: "tesoro", op: ">=", valor: 1 },
    ]),
    regla("Sin tesoro, la balsa no se mueve", "entrar", meta.id, [
      { tipo: "texto", valor: "La balsa está vacía: busca el cofre del capitán." },
    ]),
    regla("Al empezar, sopla el viento", "iniciar", "", [
      { tipo: "texto", valor: "Estás en una isla. Encuentra el cofre y vuelve a la balsa." },
    ]),
  ];
  return m;
}

/** ③ LA CIUDAD BLOQUEADA — un laberinto de torres que se abre con un contador. */
function ciudad(): Mundo {
  const m = mundoNuevo("La ciudad bloqueada", { terreno: "ciudad", hora: 22, niebla: 30, acento: "38bdf8" });
  m.personajes = [personajeNuevo(0, 10, "Mensajero")];
  for (let x = 2; x <= 16; x += 2) {
    for (let y = 1; y <= 18; y++) {
      if (y % 5 === 0) continue; // los pasillos
      poner(m, "torre", x, y);
    }
  }
  const panel = poner(m, "puerta", 3, 10, "Panel de control");
  poner(m, "bandera", 17, 2, "Bandera de la casa");
  const meta = poner(m, "meta", 18, 18, "La azotea");
  m.variables = [{ nombre: "permisos", valor: 0 }];
  m.reglas = [
    regla("Al tocar el panel, ganas un permiso", "tocar", panel.id, [
      { tipo: "variable", variable: "permisos", valor: 1 },
    ]),
    regla(
      "Con 3 permisos, el panel se apaga",
      "tocar",
      panel.id,
      [{ tipo: "ocultar", objetoId: panel.id }, { tipo: "texto", valor: "Acceso concedido." }],
      [{ variable: "permisos", op: ">=", valor: 3 }]
    ),
    regla("En la azotea, se gana", "entrar", meta.id, [{ tipo: "ganar" }]),
    regla("Al empezar, el parte de la ciudad", "iniciar", "", [
      { tipo: "texto", valor: "Abre los tres permisos del panel y llega a la azotea." },
    ]),
  ];
  return m;
}

/** ④ LA ARENA — un juego de dos pulsadores y una carrera contra el marcador. */
function arena(): Mundo {
  const m = mundoNuevo("La arena de los pulsadores", { terreno: "roca", hora: 12, niebla: 10, acento: "e53e3e" });
  m.personajes = [personajeNuevo(2, 9, "Retador")];
  const rojo = poner(m, "antorcha", 5, 4, "Pulsador rojo");
  rojo.color = "#e53e3e";
  const azul = poner(m, "antorcha", 5, 14, "Pulsador azul");
  azul.color = "#3b82f6";
  const meta = poner(m, "meta", 15, 9, "El centro");
  m.variables = [
    { nombre: "rojo", valor: 0 },
    { nombre: "azul", valor: 0 },
  ];
  m.reglas = [
    regla("Pulsador rojo", "tocar", rojo.id, [
      { tipo: "variable", variable: "rojo", valor: 1 },
      { tipo: "color", objetoId: rojo.id, valor: "#f56565" },
    ]),
    regla("Pulsador azul", "tocar", azul.id, [
      { tipo: "variable", variable: "azul", valor: 1 },
      { tipo: "color", objetoId: azul.id, valor: "#60a5fa" },
    ]),
    regla("Gana quien pulse cinco veces", "tocar", rojo.id, [{ tipo: "ganar" }], [
      { variable: "rojo", op: ">=", valor: 5 },
    ]),
    regla("Gana quien pulse cinco veces (azul)", "tocar", azul.id, [{ tipo: "ganar" }], [
      { variable: "azul", op: ">=", valor: 5 },
    ]),
    regla("Llegar al centro también gana", "entrar", meta.id, [{ tipo: "ganar" }]),
    regla("Al empezar, las reglas", "iniciar", "", [
      { tipo: "texto", valor: "Pulsa cinco veces un pulsador o llega al centro." },
    ]),
  ];
  return m;
}

function vacio(): Mundo {
  const m = mundoNuevo("Mundo en blanco", { terreno: "pradera", hora: 18, niebla: 15, acento: "f6c453" });
  const antorcha = poner(m, "antorcha", 10, 10, "Tu primera pieza");
  // la primera regla viene puesta: el creador ve el editor de bloques lleno
  // y el mundo ya se puede publicar sin tocar nada (los requisitos se cumplen)
  m.reglas = [
    regla("Estreno: al tocar la antorcha, un saludo", "tocar", antorcha.id, [
      { tipo: "texto", valor: "¡Tu mundo está vivo!" },
    ]),
  ];
  return m;
}

export const PLANTILLAS: Plantilla[] = [
  {
    clave: "primer-mundo",
    nombre: "El primer mundo",
    lema: "El tutorial: tu primera experiencia jugable en 3 minutos",
    detalle: "Cofre que suma monedas, puerta que se abre a las tres y meta que da la victoria. Trae 4 reglas escritas para que veas cómo se hace.",
    nivel: 1,
    crear: primerMundo,
  },
  {
    clave: "isla",
    nombre: "La isla del tesoro",
    lema: "Terreno de agua, isla de arena y un cofre escondido",
    detalle: "La balsa solo zarpa si llevas el tesoro: una condición real sobre una variable.",
    nivel: 1,
    crear: isla,
  },
  {
    clave: "ciudad",
    nombre: "La ciudad bloqueada",
    lema: "Laberinto de torres con panel de permisos",
    detalle: "Recorre pasillos, abre tres permisos y sube a la azotea. Ideal para entender el movimiento y las condiciones.",
    nivel: 2,
    crear: ciudad,
  },
  {
    clave: "arena",
    nombre: "La arena de los pulsadores",
    lema: "Dos pulsadores, un marcador y una victoria",
    detalle: "Dos variables que compiten y dos reglas de victoria. Base perfecta para un juego de reflejos.",
    nivel: 2,
    crear: arena,
  },
  {
    clave: "vacio",
    nombre: "Mundo en blanco",
    lema: "Tú y una antorcha",
    detalle: "Para quien ya sabe lo que quiere construir.",
    nivel: 1,
    crear: vacio,
  },
];

export function plantilla(clave: ClavePlantilla): Plantilla | null {
  return PLANTILLAS.find((p) => p.clave === clave) ?? null;
}

export function crearDesdePlantilla(clave: ClavePlantilla): Mundo {
  const p = plantilla(clave);
  if (!p) throw new Error("plantilla desconocida");
  return p.crear();
}

/** Los pasos del tutorial del NIVEL 1, en orden (se marcan solos al cumplirse). */
export const TUTORIAL: { clave: string; titulo: string; pista: string }[] = [
  { clave: "terreno", titulo: "Elige tu terreno", pista: "Pradera, arena, nieve… el suelo cambia el ánimo del mundo." },
  { clave: "colocar", titulo: "Coloca tres objetos", pista: "Elige una pieza de la biblioteca y toca una casilla." },
  { clave: "personaje", titulo: "Mueve tu personaje", pista: "Toca al personaje y luego una casilla libre." },
  { clave: "regla", titulo: "Escribe tu primera regla", pista: "En Lógica: «al tocar X → mostrar un texto»." },
  { clave: "probar", titulo: "Pruébalo", pista: "El botón PROBAR abre el mundo de verdad. Se juega con el teclado." },
  { clave: "publicar", titulo: "Publícalo", pista: "Con nombre, tres objetos y una regla, ya se puede publicar." },
];
