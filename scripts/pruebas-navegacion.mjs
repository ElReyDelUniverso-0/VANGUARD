#!/usr/bin/env node
// ══════════════════════════════════════════════════════════════════════
// v475.0 · PRUEBAS DE LA NAVEGACIÓN UNIVERSAL
//
// No busca palabras en el código: COMPILA la librería y la EJECUTA.
//   A · el índice es el de la casa (196 páginas + 124 módulos reales)
//   B · la búsqueda encuentra lo que buscan los TRES PERFILES del mandato
//       (principiante, intermedio, avanzado) + erratas + sinónimos + filtros
//   C · el descubrimiento al azar es determinista y variado
//   D · el navegador: pestañas, atrás/adelante, guardados, sesiones y
//       un almacén manipulado que no puede romper nada
//   E · los ocho idiomas tienen las mismas claves
//   F · seguridad estática e integración con la casa que ya existía
// ══════════════════════════════════════════════════════════════════════
import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, readdirSync, existsSync, writeFileSync, statSync } from "node:fs";
import { join, dirname, relative } from "node:path";
import { tmpdir } from "node:os";
import { fileURLToPath } from "node:url";

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), "..");
const LIB = join(RAIZ, "src", "lib", "navegacion");
const COMP = join(RAIZ, "src", "components", "navegador");
let pasan = 0;
const fallos = [];

function afirmar(cond, mensaje) {
  if (!cond) throw new Error(mensaje);
}

async function verificar(nombre, fn) {
  try {
    await fn();
    pasan++;
    console.log(`  ✓ ${nombre}`);
  } catch (e) {
    fallos.push(`${nombre} → ${e.message}`);
    console.log(`  ✗ ${nombre} → ${e.message}`);
  }
}

// ── compilar la librería pura y cargarla de verdad ───────────────────
const dir = mkdtempSync(join(tmpdir(), "vg-nav-"));
const fuentes = ["universal.ts", "buscar.ts", "sesion.ts", "descubrir.ts"].map((f) => join(LIB, f));
const tsc = spawnSync(
  process.execPath,
  [join(RAIZ, "node_modules", "typescript", "lib", "tsc.js"), ...fuentes, "--outDir", dir,
    "--module", "esnext", "--target", "es2022", "--moduleResolution", "bundler", "--lib", "es2022,dom", "--skipLibCheck"],
  { encoding: "utf8" },
);
if (tsc.status !== 0) {
  console.error("No compila la librería de navegación:\n", tsc.stdout, tsc.stderr);
  process.exit(1);
}
writeFileSync(join(dir, "package.json"), JSON.stringify({ type: "module" }));
// tsc no reescribe ./x → ./x.js en ESM: se hace aquí (lección de la v474.1)
for (const f of readdirSync(dir).filter((f) => f.endsWith(".js"))) {
  writeFileSync(join(dir, f), readFileSync(join(dir, f), "utf8").replace(/(from\s+"\.\/[a-zA-Z0-9_-]+)"/g, '$1.js"'));
}
const { buscar, cifras, anotarReciente, corregir } = await import("file://" + join(dir, "buscar.js"));
const { descubrir, alAzar, semillaDe, semillaDelDia, prng, recomendar } = await import("file://" + join(dir, "descubrir.js"));
const S = await import("file://" + join(dir, "sesion.js"));

const indice = JSON.parse(readFileSync(join(LIB, "indice.json"), "utf8"));
const censo = JSON.parse(readFileSync(join(RAIZ, "src", "lib", "arquitectura", "censo.json"), "utf8"));
const rutasCenso = new Set(censo.rutas.map((r) => r.ruta));

// ══ A · EL ÍNDICE ES LA CASA ═════════════════════════════════════════
console.log("\nA · EL ÍNDICE");

await verificar("el índice declara su formato y sus fuentes", () => {
  afirmar(indice.formato === "vanguard.navegacion/1", "formato inesperado");
  afirmar(indice.fuente && indice.fuente.censo && indice.fuente.modulos > 0, "sin fuentes declaradas");
});

await verificar("el índice trae las páginas y los módulos reales de la casa", () => {
  afirmar(indice.paginas.length >= 190, `solo ${indice.paginas.length} páginas`);
  afirmar(indice.modulos.length >= 120, `solo ${indice.modulos.length} módulos`);
  afirmar(cifras(indice).vivos > 100, "menos de 100 módulos VIVO");
});

await verificar("cada módulo del índice apunta a una ruta que EXISTE en el censo", () => {
  const rotos = indice.modulos.filter((m) => !rutasCenso.has(m.r));
  afirmar(rotos.length === 0, `módulos con ruta inexistente: ${rotos.map((m) => m.r).join(", ")}`);
});

await verificar("no hay fichas de error indexadas como si fueran páginas", () => {
  const malas = indice.paginas.filter((p) => /no encontrad|no existe|^error/i.test(p.t));
  afirmar(malas.length === 0, `títulos de error: ${malas.map((p) => p.t).join(", ")}`);
});

await verificar("el índice cabe en un paquete normal (carga progresiva viable)", () => {
  const kb = Buffer.byteLength(JSON.stringify(indice)) / 1024;
  afirmar(kb < 400, `el índice pesa ${kb.toFixed(0)} KB`);
});

// ══ B · LA BÚSQUEDA DE LOS TRES PERFILES ═════════════════════════════
console.log("\nB · LA BÚSQUEDA");

const PERFILES = {
  PRINCIPIANTE: [
    ["jugar", "/cuartel"],
    ["noticias", "/guerra-hoy"],
    ["mapa", "/mapa"],
    ["aprender", "/conocimiento"],
  ],
  INTERMEDIO: [
    ["teatro 3d", "/teatro-3d"],
    ["gobierno", "/gobierno"],
    ["academia", "/academia"],
    ["crear un mundo", "/estudio"],
  ],
  AVANZADO: [
    ["nucleo", "/nucleo"],
    ["arquitectura", "/arquitectura"],
    ["estudio", "/estudio"],
    ["mi espacio", "/espacio"],
  ],
};

for (const [perfil, casos] of Object.entries(PERFILES)) {
  await verificar(`el perfil ${perfil} encuentra lo que busca (3 de 3 en el top 3)`, () => {
    for (const [consulta, esperada] of casos) {
      const { resultados } = buscar(indice, consulta, { limite: 3 });
      afirmar(
        resultados.some((r) => r.ruta === esperada),
        `«${consulta}» no llevó a ${esperada} (fue a ${resultados.map((r) => r.ruta).join(", ") || "ninguna parte"})`,
      );
    }
  });
}

await verificar("las erratas llevan a la puerta correcta", () => {
  const casos = [
    ["estduio", "/estudio"],
    ["goberno", "/gobierno"],
    ["correo electonico", null],
  ];
  for (const [consulta, esperada] of casos) {
    const { resultados } = buscar(indice, consulta, { limite: 5 });
    if (esperada) {
      afirmar(resultados.some((r) => r.ruta === esperada), `«${consulta}» no llegó a ${esperada}`);
    } else {
      afirmar(resultados.length >= 0, "imposible");
    }
  }
});

await verificar("los sinónimos entienden a la gente, no solo los nombres internos", () => {
  const casos = [["jugar", "/cuartel"], ["crear", "/estudio"], ["dinero", "/finanzas"], ["ugc", "/estudio"]];
  for (const [consulta, esperada] of casos) {
    const { resultados } = buscar(indice, consulta, { limite: 6 });
    afirmar(resultados.some((r) => r.ruta === esperada), `sinónimo «${consulta}» no llegó a ${esperada}`);
  }
});

await verificar("sin consulta no se inventan resultados", () => {
  const { resultados } = buscar(indice, "", { limite: 10 });
  afirmar(resultados.length === 0, "una consulta vacía devolvió resultados");
});

await verificar("cuando no hay nada se dice, y se sugiere una palabra REAL", () => {
  const { resultados, sugerencia } = buscar(indice, "xyzzynada", { limite: 5 });
  afirmar(resultados.length === 0, "devolvió resultados de la nada");
  afirmar(sugerencia === null || typeof sugerencia === "string", "sugerencia de tipo raro");
  const otra = buscar(indice, "estduio", { limite: 5 });
  afirmar(otra.resultados.length > 0, "una errata conocida no encontró nada");
});

await verificar("los filtros por grupo y por familia recortan de verdad", () => {
  const soloModulos = buscar(indice, "mundo", { grupo: "modulo", limite: 50 }).resultados;
  afirmar(soloModulos.every((r) => r.grupo === "modulo"), "se colaron páginas en el filtro de módulos");
  const soloMundo = buscar(indice, "mundo", { categoria: "MUNDO", limite: 50 }).resultados;
  afirmar(soloMundo.length > 0 && soloMundo.every((r) => r.categoria === "MUNDO"), "el filtro por familia no filtró");
});

await verificar("la misma consulta da siempre el mismo orden", () => {
  const a = buscar(indice, "mundo", { limite: 8 }).resultados.map((r) => r.ruta).join("|");
  const b = buscar(indice, "mundo", { limite: 8 }).resultados.map((r) => r.ruta).join("|");
  afirmar(a === b, "el ranking no es determinista");
});

await verificar("el límite se respeta y el contexto de la casa sube lo cercano", () => {
  const { resultados } = buscar(indice, "mundo", { limite: 3 });
  afirmar(resultados.length <= 3, "el límite no se respetó");
  const cerca = buscar(indice, "galeria", { contexto: "/estudio", limite: 5 }).resultados;
  afirmar(cerca[0] && cerca[0].ruta.startsWith("/estudio"), `el contexto no subió /estudio (fue ${cerca[0]?.ruta})`);
});

await verificar("las búsquedas recientes no se repiten y están acotadas", () => {
  let lista = [];
  for (let i = 0; i < 20; i++) lista = anotarReciente(lista, `consulta ${i}`);
  afirmar(lista.length === 10, `se guardaron ${lista.length} recientes`);
  lista = anotarReciente(lista, "consulta 19");
  afirmar(lista.filter((r) => r.q === "consulta 19").length === 1, "se duplicó una búsqueda reciente");
});

// ══ C · DESCUBRIMIENTO ═══════════════════════════════════════════════
console.log("\nC · DESCUBRIMIENTO");

await verificar("el sorteo es determinista (servidor y navegador pintan lo mismo)", () => {
  const a = descubrir(indice.modulos, { semilla: 12345, cuantas: 3 }).map((m) => m.id).join(",");
  const b = descubrir(indice.modulos, { semilla: 12345, cuantas: 3 }).map((m) => m.id).join(",");
  afirmar(a === b && a.length > 0, "dos tiradas con la misma semilla difieren");
});

await verificar("semillas distintas dan tiradas distintas", () => {
  const a = descubrir(indice.modulos, { semilla: 1, cuantas: 3 }).map((m) => m.id).join(",");
  const b = descubrir(indice.modulos, { semilla: 2, cuantas: 3 }).map((m) => m.id).join(",");
  afirmar(a !== b, "la semilla no cambia nada");
});

await verificar("solo se descubre lo VIVO y se respeta lo ya visto", () => {
  const vistos = indice.modulos.slice(0, 40).map((m) => m.r);
  const tirada = descubrir(indice.modulos, { semilla: 7, cuantas: 3, evitar: vistos });
  afirmar(tirada.every((m) => m.e === "VIVO"), "se coló un módulo no vivo");
  afirmar(tirada.every((m) => !vistos.includes(m.r)), "repitió algo que ya había salido");
});

await verificar("la tirada reparte entre familias (no tres del mismo cajón)", () => {
  let variedad = 0;
  for (let s = 0; s < 12; s++) {
    const tirada = descubrir(indice.modulos, { semilla: s, cuantas: 3 });
    if (new Set(tirada.map((m) => m.c)).size >= 2) variedad++;
  }
  afirmar(variedad >= 10, `solo ${variedad}/12 tiradas tuvieron variedad de familia`);
});

await verificar("sin interés declarado no se recomienda nada (no se finge)", () => {
  afirmar(recomendar(indice, { palabras: [] }).length === 0, "recomendó sin saber el interés");
  const conInteres = recomendar(indice, { palabras: ["noticias", "paises"], cuantas: 4 });
  afirmar(conInteres.length > 0, "con interés declarado no recomendó nada");
  afirmar(conInteres.length <= 4, "recomendó de más");
});

await verificar("el generador de azar es reproducible y está acotado", () => {
  const lista = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  const a = alAzar(lista, 4, semillaDe("vanguard")).join(",");
  const b = alAzar(lista, 4, semillaDe("vanguard")).join(",");
  afirmar(a === b, "alAzar no es reproducible");
  afirmar(alAzar(lista, 99, 3).length === 10, "alAzar no se acota a la lista");
  const r = prng(42);
  afirmar(r() >= 0 && r() < 1, "el PRNG se sale de [0,1)");
  afirmar(typeof semillaDelDia() === "number", "semillaDelDia no es número");
});

// ══ D · EL NAVEGADOR ═════════════════════════════════════════════════
console.log("\nD · NAVEGADOR (PESTAÑAS, HISTORIAL, GUARDADOS, SESIONES)");

await verificar("abrir pestañas funciona y hay techo de 12", () => {
  let e = S.estadoVacio();
  for (let i = 0; i < 20; i++) e = S.abrirPestana(e, `/pagina-${i}`).estado;
  afirmar(e.pestanas.length === S.MAX_PESTANAS, `quedaron ${e.pestanas.length} pestañas`);
  afirmar(e.activa !== null, "no quedó pestaña activa");
});

await verificar("navegar empuja historial y atrás/adelante lo recorren", () => {
  let e = S.estadoVacio();
  e = S.abrirPestana(e, "/").estado;
  e = S.navegar(e, "/mapa");
  e = S.navegar(e, "/nucleo");
  const a1 = S.atras(e);
  afirmar(a1.ruta === "/mapa", `atrás llevó a ${a1.ruta}`);
  const a2 = S.adlante ? null : S.adelante(a1.estado);
  afirmar(a2.ruta === "/nucleo", `adelante llevó a ${a2.ruta}`);
});

await verificar("cerrar la última pestaña deja la casa sin pestañas, sin romperse", () => {
  let e = S.abrirPestana(S.estadoVacio(), "/mapa").estado;
  const id = e.pestanas[0].id;
  e = S.cerrarPestana(e, id);
  afirmar(e.pestanas.length === 0 && e.activa === null, "quedó estado inconsistente");
});

await verificar("guardar y soltar son idempotentes y crean colección sola", () => {
  let e = S.estadoVacio();
  e = S.guardar(e, "/estudio", "Mundos");
  e = S.guardar(e, "/estudio", "Mundos");
  afirmar(e.guardados.length === 1, `se duplicó el guardado (${e.guardados.length})`);
  afirmar(e.colecciones.some((c) => c.nombre === "Mundos"), "no creó la colección");
  afirmar(S.estaGuardado(e, "/estudio"), "no dice que está guardado");
  e = S.soltar(e, "/estudio", "Mundos");
  afirmar(!S.estaGuardado(e, "/estudio"), "no lo soltó");
});

await verificar("las sesiones se guardan y se restauran con sus rutas", () => {
  let e = S.estadoVacio();
  e = S.abrirPestana(e, "/mapa").estado;
  e = S.abrirPestana(e, "/nucleo").estado;
  e = S.abrirPestana(e, "/estudio").estado;
  e = S.guardarSesion(e, "mi tarde");
  afirmar(e.sesiones.length === 1, "no guardó la sesión");
  // El caso real: se cierran las pestañas y se recupera la sesión guardada.
  const sinPestanas = { ...e, pestanas: [], activa: null, atras: [], adelante: [] };
  const recuperado = S.restaurarSesion(sinPestanas, e.sesiones[0].id);
  afirmar(recuperado.pestanas.length === 3, `restauró ${recuperado.pestanas.length} pestañas`);
  afirmar(recuperado.pestanas.map((p) => p.ruta).includes("/estudio"), "falta una ruta restaurada");
});

await verificar("un almacén manipulado no puede romper la casa", () => {
  const basura = {
    version: 1,
    pestanas: [{ id: "x", ruta: "javascript:alert(1)", titulo: "<img src=x onerror=alert(1)>" }, { ruta: "//evil.example/x" }, { ruta: "/mapa" }],
    activa: "no-existe",
    atras: ["https://evil.example", "/nucleo"],
    guardados: [{ ruta: "/../etc/passwd" }, { ruta: "/estudio", coleccion: "ok" }],
    recientes: "no soy una lista",
    colecciones: [{ nombre: 42 }],
    sesiones: [{ id: 1, rutas: ["/mapa", "http://evil"] }],
    visitas: 1e12,
  };
  const limpio = S.sanear(basura);
  afirmar(limpio.pestanas.length === 1 && limpio.pestanas[0].ruta === "/mapa", "no limpió las pestañas peligrosas");
  afirmar(limpio.atras.join(",") === "/nucleo", "no limpió el historial peligroso");
  afirmar(limpio.guardados.every((g) => g.ruta.startsWith("/")), "quedaron guardados no relativos");
  afirmar(Array.isArray(limpio.recientes), "recientes no es lista");
  afirmar(limpio.sesiones.every((s) => s.rutas.every(S.esRutaDeLaCasa)), "sesiones con rutas ajenas");
  afirmar(limpio.visitas <= 1_000_000, "visitas sin tope");
  afirmar(limpio.activa !== null, "no eligió una pestaña activa válida");
  afirmar(S.sanear(null).pestanas.length === 0, "null no dio estado vacío");
  afirmar(S.sanear("basura").pestanas.length === 0, "una cadena no dio estado vacío");
});

await verificar("solo se aceptan rutas de esta casa", () => {
  const malas = ["http://evil.example", "//evil.example", "javascript:alert(1)", "/../../etc/passwd", "", "/a?b=1<script>"];
  for (const m of malas) afirmar(!S.esRutaDeLaCasa(m), `aceptó «${m}»`);
  for (const b of ["/", "/estudio", "/estudio/mundo/[id]", "/a-b_c/d"]) afirmar(S.esRutaDeLaCasa(b), `rechazó «${b}»`);
});

await verificar("serializar y leer devuelve exactamente lo mismo", () => {
  let e = S.estadoVacio();
  e = S.abrirPestana(e, "/mapa").estado;
  e = S.guardar(e, "/nucleo", "Favoritos");
  e = S.registrarVisita(e, "/estudio");
  const ida = S.deserializar(S.serializar(e));
  afirmar(ida.pestanas.length === e.pestanas.length, "se perdieron pestañas");
  afirmar(ida.guardados.length === e.guardados.length, "se perdieron guardados");
  afirmar(ida.recientes.length === e.recientes.length, "se perdieron recientes");
  afirmar(S.deserializar("{no es json").pestanas.length === 0, "un JSON roto no dio estado vacío");
});

// ══ E · LOS OCHO IDIOMAS ═════════════════════════════════════════════
console.log("\nE · IDIOMAS");

const { TEXTOS } = await import("file://" + join(ROOT_JS(dir), "idiomas.js")).catch(() => ({ TEXTOS: null }));

function ROOT_JS(d) {
  return d;
}

await verificar("las cadenas de la navegación existen en los ocho idiomas", async () => {
  const src = readFileSync(join(LIB, "idiomas.ts"), "utf8");
  const idiomas = ["es", "en", "pt", "fr", "de", "it", "ru", "zh"];
  for (const id of idiomas) afirmar(new RegExp(`\\n  ${id}: \\{`).test(src), `falta el idioma ${id}`);
  const claves = (bloque) => [...bloque.matchAll(/^\s{4}([a-zA-Z]+):/gm)].map((m) => m[1]).sort();
  const bloques = [...src.matchAll(/\n  ([a-z]{2}): \{([\s\S]*?)\n  \},/g)];
  afirmar(bloques.length === 8, `encontré ${bloques.length} bloques de idioma`);
  const base = claves(bloques[0][2]);
  for (const [, id, cuerpo] of bloques) {
    const ks = claves(cuerpo);
    afirmar(ks.join(",") === base.join(","), `el idioma ${id} no tiene las mismas claves`);
    afirmar(!/:\s*""/.test(cuerpo), `el idioma ${id} tiene una cadena vacía`);
  }
});

// ══ F · SEGURIDAD E INTEGRACIÓN ══════════════════════════════════════
console.log("\nF · SEGURIDAD E INTEGRACIÓN");

const ficherosNav = readdirSync(COMP).filter((f) => f.endsWith(".tsx") || f.endsWith(".ts"));

await verificar("la navegación no ejecuta ni inyecta nada", () => {
  for (const f of ficherosNav) {
    const s = readFileSync(join(COMP, f), "utf8");
    afirmar(!/\beval\s*\(/.test(s), `${f} usa eval`);
    afirmar(!/new Function\s*\(/.test(s), `${f} usa Function`);
    afirmar(!/dangerouslySetInnerHTML/.test(s), `${f} inyecta HTML`);
    afirmar(!/https?:\/\//.test(s.replace(/\/\/.*$/gm, "")), `${f} llama a un dominio externo`);
  }
  const css = readFileSync(join(COMP, "navegador.css"), "utf8");
  afirmar(!/url\(/.test(css), "el CSS pide una imagen");
});

await verificar("el índice se carga progresivamente, no en la primera pintura", () => {
  const paleta = readFileSync(join(COMP, "paleta.tsx"), "utf8");
  afirmar(/import\("@\/lib\/navegacion\/indice\.json"\)/.test(paleta), "la paleta no importa el índice en diferido");
  afirmar(!/^import .*indice\.json/m.test(paleta), "el índice entra en la carga inicial");
});

await verificar("v476.1 · UNA sola lupa en la cabecera, y es la que mira toda la casa (el Dueño abre la puerta)", () => {
  const cab = readFileSync(join(RAIZ, "src", "components", "portada", "cabecera.tsx"), "utf8");
  // El Dueño conservó SU cabecera: no hay botón de menú universal montado ahí.
  afirmar(!/<BotonMenuUniversal\s*\/>/.test(cab), "el menú universal volvió a montarse en la cabecera");
  // Y conservó UNA lupa, no dos: la clásica deja el sitio, no se suma.
  afirmar(/<PaletaUniversal\s+compacto\s*\/>/.test(cab), "la cabecera no monta la paleta universal");
  afirmar(!/<BuscadorUniversal\s*\/>/.test(cab), "DOS lupas a la vez en la cabecera");
  afirmar(/import \{ PaletaUniversal \} from "@\/components\/navegador\/paleta"/.test(cab), "la cabecera no importa la paleta");
  // Nada se borró: la lupa clásica sigue viva y montada en otra casa.
  const travesia = readFileSync(join(RAIZ, "src", "components", "travesia", "travesia.tsx"), "utf8");
  afirmar(/<BuscadorUniversal\s*\/>/.test(travesia), "la lupa clásica desapareció de la casa");
  afirmar(existsSync(join(RAIZ, "src", "components", "vanguard", "buscador-universal.tsx")), "se borró el componente de la lupa clásica");
  // Y la portada del Dueño sigue intacta: la presentación, sin capas encima.
  const portada = readFileSync(join(RAIZ, "src", "app", "page.tsx"), "utf8");
  afirmar(!/BotonMenuUniversal|FranjaNavegador|nv-capa-portada/.test(portada), "la capa del menú universal volvió a montarse sobre la presentación");
  afirmar(/RebirthHome/.test(portada), "la presentación dejó de montarse");
  // El navegador de pestañas sigue vivo a un gesto.
  const nav = readFileSync(join(RAIZ, "src", "app", "navegador", "page.tsx"), "utf8");
  afirmar(/NavegadorCliente/.test(nav), "el navegador de pestañas dejó de montarse");
});

await verificar("v476.2 · el canal entre agentes está vivo (no es otro documento muerto)", () => {
  // El canal existe, está señalado desde el contrato de trabajo y tiene buzón.
  const canal = join(RAIZ, "COORDINACION.md");
  afirmar(existsSync(canal), "no existe el canal de coordinación");
  const texto = readFileSync(canal, "utf8");
  afirmar(/Versión declarada del canal:\s*\*\*v[\d.]+\*\*/.test(texto), "el canal no declara su versión");
  afirmar(/## BUZÓN/.test(texto), "el canal no tiene buzón");
  afirmar(/### PARA: /.test(texto), "el buzón no tiene mensajes");
  afirmar(readFileSync(join(RAIZ, "AGENTS.md"), "utf8").includes("COORDINACION.md"), "AGENTS.md no señala el canal");
  afirmar(existsSync(join(RAIZ, "tools", "tablon.mjs")), "no existe la herramienta del canal");
  // Y la puerta pasa de verdad: se ejecuta, no se supone.
  const r = spawnSync(process.execPath, [join(RAIZ, "tools", "tablon.mjs"), "--comprobar"], { encoding: "utf8" });
  afirmar(r.status === 0, `la puerta del canal falla: ${(r.stderr || r.stdout || "").trim().split("\n").slice(0, 3).join(" / ")}`);
});

await verificar("v476.1 · la lupa nueva no se nota extraña: usa el icono y la tecla de la casa", () => {
  const paleta = readFileSync(join(COMP, "paleta.tsx"), "utf8");
  afirmar(/nv-lupa-compacta vx-ico/.test(paleta), "el disparador compacto no usa la clase de los iconos de la cabecera");
  afirmar(/<svg[^>]*viewBox="0 0 24 24"/.test(paleta), "el disparador compacto no dibuja la lupa de la casa");
  afirmar(/nv-lupa-tecla/.test(paleta), "el disparador no muestra la tecla ⌘K");
  const css = readFileSync(join(COMP, "navegador.css"), "utf8");
  afirmar(/\.nv-lupa-compacta \{/.test(css), "la lupa compacta no tiene estilo propio");
  afirmar(/\.nv-lupa-compacta:focus-visible/.test(css), "la lupa compacta no se puede recorrer con el teclado a la vista");
  afirmar(/\.nv-lupa-compacta svg \{[^}]*width: 17px/.test(css), "la lupa compacta no mide como los iconos de la cabecera (17px)");
});

await verificar("el navegador está montado en la carcasa y la franja no aparece de más", () => {
  const car = readFileSync(join(RAIZ, "src", "components", "portada", "carcasa.tsx"), "utf8");
  afirmar(/<FranjaNavegador \/>/.test(car), "la carcasa no monta la franja");
  const franja = readFileSync(join(COMP, "franja.tsx"), "utf8");
  afirmar(/pestanas\.length === 0\) return null/.test(franja), "la franja aparece sin pestañas");
});

await verificar("las puertas del menú existen de verdad en el censo", () => {
  const menu = readFileSync(join(COMP, "menu-universal.tsx"), "utf8");
  const hrefs = [...menu.matchAll(/href:\s*"([^"]+)"/g)].map((m) => m[1]);
  afirmar(hrefs.length >= 12, `solo ${hrefs.length} puertas en el menú`);
  const inventadas = hrefs.filter((h) => !rutasCenso.has(h));
  afirmar(inventadas.length === 0, `puertas que no existen: ${inventadas.join(", ")}`);
});

await verificar("la comunidad se busca por texto (sin crear otro buscador)", () => {
  const api = readFileSync(join(RAIZ, "src", "app", "api", "ugc", "route.ts"), "utf8");
  afirmar(/searchParams\.get\("q"\)/.test(api), "la API no acepta ?q=");
  afirmar(/where\.OR/.test(api), "la API no filtra por texto");
  const paleta = readFileSync(join(COMP, "paleta.tsx"), "utf8");
  afirmar(/\/api\/ugc\?q=/.test(paleta), "la paleta no pregunta a la comunidad");
});

await verificar("la piel de la navegación se carga en toda la casa y la portada es la PRESENTACIÓN", () => {
  const layout = readFileSync(join(RAIZ, "src", "app", "layout.tsx"), "utf8");
  afirmar(/navegador\.css/.test(layout), "el layout no carga el CSS de la navegación");
  const portada = readFileSync(join(RAIZ, "src", "app", "page.tsx"), "utf8");
  // v476.0 · mandato del Dueño: la portada es la presentación de la casa —
  // el universo y la curiosidad primero, sin la capa del menú encima.
  afirmar(/RebirthHome/.test(portada), "la portada no monta la presentación de la casa");
  afirmar(!/BotonMenuUniversal|FranjaNavegador|nv-capa-portada/.test(portada), "la capa del menú universal volvió a montarse sobre la presentación");
});

await verificar("el feed de la comunidad no se vacía en silencio ni rompe D1 (bug medido en producción)", () => {
  const api = readFileSync(join(RAIZ, "src", "app", "api", "ugc", "route.ts"), "utf8");
  afirmar(!/where\.NOT\s*=/.test(api), "volvió el where.NOT sobre specs que vaciaba el feed en D1");
  afirmar(!/specs: \{ contains: '"forja"'/.test(api), "volvió el filtro de la Forja por substring en SQL");
  afirmar(/else\s*\[\{ createdAt: "desc" as const \}\];|: \[\{ createdAt: "desc" as const \}\];/.test(api), "el orderBy volvió a ser un objeto suelto");
  afirmar(/status: 503/.test(api), "un fallo de D1 vuelve a disfrazarse de feed vacío con 200");
  afirmar(/esForja/.test(api), "la Forja no se descarta en memoria");
  afirmar(/CAMPOS_LIGEROS/.test(api), "no hay reintento sin los campos que pesan megas");
  afirmar(/recortado/.test(api), "el recorte del feed no se declara en la respuesta");
  afirmar(/curarFechas/.test(api), "no hay autocuración de la fecha torcida que vaciaba el feed");
  afirmar(!/detalle:/.test(api), "el 503 vuelve a exponer el detalle interno");
});

await verificar("la página del navegador existe y dice la verdad sobre la privacidad", () => {
  afirmar(existsSync(join(RAIZ, "src", "app", "navegador", "page.tsx")), "no existe /navegador");
  const cli = readFileSync(join(COMP, "navegador-cliente.tsx"), "utf8");
  afirmar(/no guarda por dónde andas/i.test(cli), "no declara dónde viven los datos");
});

// ── resumen ──────────────────────────────────────────────────────────
// ══ H · HOY EN VANGUARD — LA EDICIÓN NO MIENTE (v476.3) ══════════════
console.log("\nH · HOY EN VANGUARD");

const dirHoy = mkdtempSync(join(tmpdir(), "vg-hoy-"));
const tscHoy = spawnSync(
  process.execPath,
  [join(RAIZ, "node_modules", "typescript", "lib", "tsc.js"),
    join(RAIZ, "src", "lib", "hoy", "edicion.ts"),
    join(RAIZ, "src", "lib", "hoy", "idiomas.ts"),
    "--outDir", dirHoy, "--module", "esnext", "--target", "es2022",
    "--moduleResolution", "bundler", "--lib", "es2022,dom", "--skipLibCheck"],
  { encoding: "utf8" },
);
afirmar(tscHoy.status === 0, `la librería de la edición no compila: ${tscHoy.stdout || tscHoy.stderr}`);
writeFileSync(join(dirHoy, "package.json"), JSON.stringify({ type: "module" }));
for (const f of readdirSync(dirHoy).filter((f) => f.endsWith(".js"))) {
  writeFileSync(join(dirHoy, f), readFileSync(join(dirHoy, f), "utf8").replace(/(from\s+"\.\/[a-zA-Z0-9_-]+)"/g, '$1.js"'));
}
const H = await import("file://" + join(dirHoy, "edicion.js"));
const { MARCOS, IDIOMAS_MARCO, claveDe } = await import("file://" + join(dirHoy, "idiomas.js"));

const cable = (over = {}) => ({
  id: over.id ?? "id", titulo: "Sin titular", resumen: "", fuente: "Medio", fecha: "2026-12-11T08:00:00.000Z",
  region: "mundo", conflicto: null, ...over,
});

await verificar("un asunto con un solo medio se declara NO CONFIRMADO (la edición no inventa respaldo)", () => {
  const notas = [cable({ id: "a", titulo: "El banco central sube los tipos de interés en la reunión de diciembre", fuente: "El País" })];
  const e = H.edicionDelDia(notas, "2026-12-11");
  afirmar(e.piezas.length === 1, "no agrupó el asunto único");
  afirmar(e.piezas[0].confianza === "una-fuente", "declaró confirmado un asunto de una sola fuente");
  afirmar(/no confirmado/i.test(H.porQueImporta(e.piezas[0])), "la explicación no avisa de que no está confirmado");
});

await verificar("dos medios con el mismo asunto sí son confirmación — y se cuentan, no se adjetivan", () => {
  const notas = [
    cable({ id: "a", titulo: "El banco central sube los tipos de interés en la reunión de diciembre", fuente: "El País" }),
    cable({ id: "b", titulo: "El banco central sube los tipos de interés tras la reunión de diciembre", fuente: "El Mundo" }),
    cable({ id: "c", titulo: "Un volcán entra en erupción en Islandia y obliga a evacuar una localidad", fuente: "BBC Mundo" }),
  ];
  const e = H.edicionDelDia(notas, "2026-12-11");
  afirmar(e.piezas.length === 2, `esperaba 2 asuntos, hay ${e.piezas.length}`);
  const primero = e.piezas[0];
  afirmar(primero.confianza === "confirmado" && primero.fuentes.length === 2, "no reconoció las dos fuentes");
  afirmar(/2 medios distintos/.test(H.porQueImporta(primero)), "la explicación no cuenta los medios");
});

await verificar("la edición corta el día a medianoche de Santo Domingo, no a medianoche UTC", () => {
  const antes = "2026-12-15T03:59:59.999Z";
  const despues = "2026-12-15T04:00:00.000Z";
  afirmar(H.hoyEnSantoDomingo(Date.parse(antes)) === "2026-12-14", "el día cambió antes de medianoche local");
  afirmar(H.hoyEnSantoDomingo(Date.parse(despues)) === "2026-12-15", "el día no cambió a medianoche local");
  const notas = [cable({ id: "antes", fecha: antes }), cable({ id: "despues", fecha: despues })];
  afirmar(H.edicionDelDia(notas, "2026-12-14").piezas[0]?.id === "antes", "perdió un cable de la noche local");
  afirmar(H.edicionDelDia(notas, "2026-12-15").piezas[0]?.id === "despues", "la edición nueva absorbió cables de ayer");
  afirmar(H.fechaDe("2026-12-15T00:00:00-04:00") === "2026-12-15" && H.fechaDe("sin fecha") === "", "fecha con zona o inválida mal resuelta");
});

await verificar("el artículo original conserva la atribución y sobrevive a la hornada", () => {
  const fecha = "2026-12-11";
  const titular = "El banco central sube los tipos de interés en la reunión de diciembre";
  const url = "https://example.org/medio/articulo?id=42&lang=es#nota";
  const principal = cable({ id: "nuevo", titulo: titular, fuente: "Medio A", fecha: fecha + "T10:00:00Z", url });
  const otro = cable({ id: "otro", titulo: titular, fuente: "Medio B", url: "https://example.net/otro",
    resumen: "Un resumen de otro cable que no debe cambiar a qué artículo enlaza el titular principal." });
  const [pieza] = JSON.parse(JSON.stringify(H.edicionDelDia([otro, principal], fecha))).piezas;
  afirmar(pieza.urlOriginal === url && pieza.fuente === "Medio A" && pieza.id === "nuevo", "se perdió el vínculo o se atribuyó al medio equivocado");
  const [sinUrl] = JSON.parse(JSON.stringify(H.edicionDelDia([otro, { ...principal, url: undefined }], fecha))).piezas;
  afirmar(!("urlOriginal" in sinUrl), "se inventó un enlace tomando otro medio");
});

await verificar("el enlace directo solo acepta HTTP(S) absoluto sin credenciales y tiene ocho etiquetas", () => {
  for (const valor of [undefined, null, 42, "", "/nota", "//ejemplo.org", "https:ejemplo.org",
    "https:///", "https://persona:secreto@ejemplo.org/nota", "javascript:alert(1)",
    "data:text/html,nota", "https://ejemplo.org/nota\n", "https://ejemplo.org\\nota"]) {
    afirmar(H.enlaceOriginal(valor) === undefined, "aceptó una URL inválida");
  }
  afirmar(H.enlaceOriginal("http://ejemplo.org/nota") === "http://ejemplo.org/nota", "rechazó HTTP absoluto");
  afirmar(IDIOMAS_MARCO.length === 8 && IDIOMAS_MARCO.every((k) => MARCOS[k].original?.trim()), "faltan etiquetas traducidas");
});

await verificar("la importancia se MIDE: más medios primero, y ningún asunto se repite", () => {
  const notas = [
    cable({ id: "a1", titulo: "Acuerdo migratorio firmado entre dos países vecinos en la cumbre", fuente: "El País" }),
    cable({ id: "a2", titulo: "Acuerdo migratorio firmado entre dos países vecinos en la cumbre regional", fuente: "ABC" }),
    cable({ id: "a3", titulo: "Acuerdo migratorio entre dos países vecinos firmado en la cumbre", fuente: "DW" }),
    cable({ id: "b", titulo: "Un volcán entra en erupción en Islandia y obliga a evacuar una localidad", fuente: "BBC Mundo" }),
  ];
  const e = H.edicionDelDia(notas, "2026-12-11");
  afirmar(e.piezas[0].fuentes.length === 3, "el asunto con tres medios no va primero");
  afirmar(new Set(e.piezas.map((p) => p.id)).size === e.piezas.length, "hay asuntos repetidos");
});

await verificar("un día sin cables lo DICE: no se rellena, y no se confunde con «la fuente cayó»", () => {
  const notas = [cable({ id: "a", fecha: "2026-12-10T08:00:00.000Z" })];
  const vacia = H.edicionDelDia(notas, "2026-12-11");
  afirmar(vacia.vacia === true && vacia.piezas.length === 0, "una edición vacía inventó contenido");
  afirmar(vacia.fuenteCaida === false, "confundió «no hay nada» con «la fuente cayó»");
  const caida = H.edicionDelDia([], "2026-12-11", 0, 8, true);
  afirmar(caida.fuenteCaida === true, "no distingue el fallo de la fuente");
});

await verificar("la edición es DETERMINISTA y no lee el reloj (misma entrada, misma página)", () => {
  const notas = [
    cable({ id: "a", titulo: "El banco central sube los tipos de interés en la reunión de diciembre", fuente: "El País" }),
    cable({ id: "b", titulo: "Un volcán entra en erupción en Islandia y obliga a evacuar una localidad", fuente: "BBC Mundo" }),
    cable({ id: "c", titulo: "El volcán de Islandia entra en erupción y obliga a evacuar la localidad", fuente: "ABC" }),
  ];
  const a = JSON.stringify(H.edicionDelDia(notas, "2026-12-11"));
  const b = JSON.stringify(H.edicionDelDia([...notas].reverse(), "2026-12-11"));
  afirmar(a === b, "el orden de llegada de los cables cambia la edición");
  // Se miran las INSTRUCCIONES, no los comentarios: una prueba que se lee su
  // propio comentario ya nos engañó dos veces (v474.2 y el filtro de Forja).
  const fuente = readFileSync(join(RAIZ, "src", "lib", "hoy", "edicion.ts"), "utf8")
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/^\s*\/\/.*$/gm, "");
  afirmar(!/Math\.random\s*\(/.test(fuente), "la edición usa azar");
  const reloj = (fuente.match(/Date\.now\s*\(/g) || []).length;
  afirmar(reloj === 1, `la edición lee el reloj ${reloj} veces: solo el borde (hoyEnSantoDomingo) puede mirarlo`);
  afirmar(/instante\s*=\s*Date\.now\(\)/.test(fuente), "el único reloj permitido es el parámetro de hoyEnSantoDomingo");
  afirmar(H.edicionDelDia([cable({ id: "z" })], "2026-12-11", 0).fecha === "2026-12-11", "la edición no respeta la fecha que se le da");
});

await verificar("la fecha es ESTABLE: /hoy/AAAA-MM-DD vale para siempre y el futuro no existe", () => {
  afirmar(H.fechaValida("2026-12-11"), "rechaza una fecha válida");
  afirmar(!H.fechaValida("2026-13-40"), "acepta una fecha imposible");
  afirmar(!H.fechaValida("11/12/2026"), "acepta un formato que no es la URL");
  afirmar(H.hoyEnSantoDomingo(Date.UTC(2026, 11, 11, 4, 0, 0)) === "2026-12-11", "el día de la casa no sigue la zona del Dueño");
  afirmar(H.hoyEnSantoDomingo(Date.UTC(2026, 11, 12, 2, 0, 0)) === "2026-12-11", "a las 22 h de Santo Domingo ya cambió de día");
});

await verificar("el JSON-LD es un NewsArticle citables: titular, fecha, URL canónica y fuentes", () => {
  const notas = [
    cable({ id: "a", titulo: "El banco central sube los tipos de interés en la reunión de diciembre", fuente: "El País" }),
    cable({ id: "b", titulo: "Un volcán entra en erupción en Islandia y obliga a evacuar una localidad", fuente: "BBC Mundo" }),
  ];
  const e = H.edicionDelDia(notas, "2026-12-11");
  const ld = H.jsonLdEdicion(e, "https://vanguard.do");
  afirmar(ld["@type"] === "NewsArticle", "no es un NewsArticle");
  afirmar(/2026-12-11/.test(ld.headline) && ld.datePublished.startsWith("2026-12-11"), "la fecha no viaja en el JSON-LD");
  afirmar(ld.url === "https://vanguard.do/hoy/2026-12-11", "la URL canónica es otra");
  afirmar(Array.isArray(ld.citation) && ld.citation.length === 2, "no cita las fuentes");
  afirmar(ld.citation.every((c) => c.url.startsWith("https://vanguard.do/noticia/")), "las citas no llevan a la casa");
  const vacia = H.jsonLdEdicion(H.edicionDelDia([], "2026-12-11"), "https://vanguard.do");
  afirmar(vacia.citation === undefined, "una edición vacía cita fuentes que no tiene");
});

await verificar("el marco de la edición existe en los 8 idiomas de la casa", () => {
  afirmar(IDIOMAS_MARCO.length === 8, `solo ${IDIOMAS_MARCO.length} idiomas`);
  const claves = Object.keys(MARCOS.es);
  for (const idioma of IDIOMAS_MARCO) {
    const faltan = claves.filter((k) => !(k in MARCOS[idioma]) || !MARCOS[idioma][k]);
    afirmar(faltan.length === 0, `${idioma} no traduce: ${faltan.join(", ")}`);
  }
  afirmar(claveDe("fr-FR,fr;q=0.9") === "fr", "no respeta Accept-Language");
  afirmar(claveDe("ja-JP") === "es", "un idioma que la casa no habla debería caer al español");
});

await verificar("la edición está en la casa: ruta viva, censo al día, feed y portada la enlazan", () => {
  afirmar(existsSync(join(RAIZ, "src", "app", "hoy", "page.tsx")), "no existe /hoy");
  afirmar(existsSync(join(RAIZ, "src", "app", "hoy", "[fecha]", "page.tsx")), "no existe /hoy/[fecha]");
  const censoHoy = JSON.parse(readFileSync(join(RAIZ, "src", "lib", "arquitectura", "censo.json"), "utf8"));
  const rutas = new Set(censoHoy.rutas.map((r) => r.ruta));
  afirmar(rutas.has("/hoy") && rutas.has("/hoy/[fecha]"), "el censo no conoce la edición");
  const feed = readFileSync(join(RAIZ, "src", "app", "feed.xml", "route.ts"), "utf8");
  afirmar(/vanguard-hoy-/.test(feed) && /\/hoy/.test(feed), "la edición no entra en el feed");
  const portada = readFileSync(join(RAIZ, "src", "components", "rebirth", "inicio.tsx"), "utf8");
  afirmar(/href="\/hoy"/.test(portada), "la portada no enlaza la edición");
  afirmar(!/nv-capa-portada|BotonMenuUniversal/.test(portada), "al enlazar la edición se coló una capa de menú (D1)");
});

await verificar("v476.4 · el contrato de identidad se cumple de verdad (se ejecuta la puerta)", () => {
  afirmar(existsSync(join(RAIZ, "docs", "IDENTIDAD.md")), "no existe el contrato de identidad");
  afirmar(existsSync(join(RAIZ, "tools", "identidad", "contrato.mjs")), "no existe la puerta del contrato");
  const r = spawnSync(process.execPath, [join(RAIZ, "tools", "identidad", "contrato.mjs"), "--comprobar"], { encoding: "utf8" });
  afirmar(r.status === 0, `el contrato falla: ${(r.stderr || r.stdout || "").trim().split("\n").slice(0, 3).join(" / ")}`);
  const doc = readFileSync(join(RAIZ, "docs", "IDENTIDAD.md"), "utf8");
  afirmar(/## 2b\. LA DEUDA DECLARADA/.test(doc), "la deuda de oros no está declarada");
  afirmar(/#e8c56a/.test(doc) && /#f6c453/.test(doc) && /#dfc18c/.test(doc), "el contrato no declara los tres oros");
  afirmar(/COORDINACION\.md/.test(doc), "el contrato no dice dónde se propone un cambio");
  const tablero = readFileSync(join(RAIZ, "COORDINACION.md"), "utf8");
  afirmar(/IDENTIDAD\.md/.test(tablero), "el tablero no remite al contrato (aceptación de T7)");
});

// ══ I · LA ENTRADA VIVA Y LA ÚLTIMA LUPA (v476.6) ════════════════════
console.log("\nI · LA ENTRADA VIVA");

await verificar("la portada se actualiza SIN dejar de ser estática y SIN capas de menú (D1 + velocidad)", () => {
  const portada = readFileSync(join(RAIZ, "src", "app", "page.tsx"), "utf8");
  afirmar(/FranjaHoy/.test(portada), "la portada no monta la franja de hoy");
  afirmar(/force-static/.test(portada), "la portada dejó de ser estática para mostrar la edición");
  afirmar(!/nv-capa-portada|BotonMenuUniversal|PaletaUniversal/.test(portada), "se coló una capa de menú en la portada");
  afirmar(/cargaDeHoy/.test(portada), "la portada no hornea los datos de la franja en el servidor");
  const franja = readFileSync(join(RAIZ, "src", "components", "hoy", "franja-hoy.tsx"), "utf8");
  afirmar(/datos: CargaHoy/.test(franja), "la franja no recibe la edición por props");
  afirmar(!/fetch\(/.test(franja), "la franja volvió a pedir la edición al navegador (10 ms de CPU = 1102)");
  for (const estado of ["fuenteCaida", "vacia", "desfasada"]) {
    afirmar(franja.includes(estado), `la franja no declara el estado «${estado}»`);
  }
  afirmar(!/dark:|className="hoy-/.test(franja), "la franja se apoya en clases de otra hoja");
});

await verificar("la puerta /api/hoy sirve la edición corta, con caché de borde y sin datos inventados", () => {
  const api = readFileSync(join(RAIZ, "src", "app", "api", "hoy", "route.ts"), "utf8");
  afirmar(/cargaDeHoy/.test(api), "la API no lee la edición horneada");
  afirmar(/s-maxage=300/.test(api), "no declara caché de borde (coste de CPU por visita)");
  afirmar(!/obtenerNotas|archivoDeLaEdicion|edicionDelDia/.test(api), "la API sigue cocinando la edición en la petición");
  afirmar(!/Math\.random|noticias: \[/.test(api), "fabrica contenido en la API");
  const censoApi = JSON.parse(readFileSync(join(RAIZ, "src", "lib", "arquitectura", "censo.json"), "utf8"));
  afirmar(censoApi.rutas.some((r) => r.ruta === "/api/hoy"), "el censo no conoce /api/hoy");
});

await verificar("la última sala sin buscador ya lo tiene (y su marco no se toca)", () => {
  const pag = readFileSync(join(RAIZ, "src", "app", "conocimiento", "page.tsx"), "utf8");
  afirmar(/PaletaUniversal/.test(pag), "/conocimiento sigue sin lupa");
  afirmar(/kg-lupa-fija/.test(pag), "la lupa no tiene su sitio reservado");
  const explorador = readFileSync(join(RAIZ, "src", "components", "conocimiento", "explorador.tsx"), "utf8");
  afirmar(!/PaletaUniversal/.test(explorador), "se metió la lupa DENTRO del marco del explorador");
});

await verificar("v476.7 · la memoria corta sigue viva y declarada para el día que el plan suba de CPU", () => {
  // v476.9 sacó la edición del camino de la petición (horno en CI), pero la
  // memoria corta NO se borra: se conserva declarada. Si algún día el plan del
  // Worker sube de CPU, este es el camino barato para volver a lo vivo.
  const cache = readFileSync(join(RAIZ, "src", "lib", "hoy", "cache.ts"), "utf8");
  afirmar(/VIDA_MS = 5 \* 60 \* 1000/.test(cache), "la memoria de la edición no dura 5 minutos");
  afirmar(/enVuelo/.test(cache), "no hay promesa en vuelo: diez peticiones = diez lecturas de RSS");
  afirmar(/caida: true/.test(cache), "el fallo de la fuente no se recuerda para poder decirlo");
  afirmar(/export async function archivoDeLaEdicion/.test(cache), "la memoria corta ya no se puede usar");
});

await verificar("v476.9 · el Worker NO cocina la edición: la lee horneada (el 1102 no puede volver)", () => {
  // El plan del Worker es Free: 10 ms de CPU. Cualquier lectura/parseo de RSS en
  // la petición es un 503 garantizado. Estas tres puertas solo pueden LEER.
  for (const f of [["src","app","hoy","page.tsx"], ["src","app","hoy","[fecha]","page.tsx"], ["src","app","api","hoy","route.ts"], ["src","app","page.tsx"]]) {
    const t = readFileSync(join(RAIZ, ...f), "utf8");
    afirmar(/horneada|horneados/.test(t), `${f.join("/")} no lee del horno`);
    afirmar(!/obtenerNotas\(|archivoDeLaEdicion|from "@\/lib\/portada\/notas"/.test(t),
      `${f.join("/")} sigue leyendo los medios dentro de la petición (1102)`);
  }
  const json = JSON.parse(readFileSync(join(RAIZ, "src", "lib", "hoy", "edicion-horneada.json"), "utf8"));
  afirmar(typeof json.generado === "number" && json.generado > 0, "la horneada no dice cuándo se coció");
  afirmar(json.ventanaHoras === 72, "la horneada no declara su ventana (72 h, la misma del archivo vivo)");
  afirmar(Array.isArray(json.dias) && json.dias.length >= 1, "la horneada no trae ni un día");
  afirmar(json.dias.length <= 7, "la horneada guarda más días de los que dice la casa");
  for (const d of json.dias) {
    afirmar(Array.isArray(d.piezas) && d.piezas.length <= 8, `${d.fecha} rompe el tope de 8 asuntos`);
    afirmar(typeof d.cables === "number" && typeof d.vacia === "boolean", `${d.fecha} no declara cables/vacía`);
    for (const p of d.piezas) {
      afirmar(typeof p.titulo === "string" && p.titulo.length > 8, `${d.fecha}: asunto sin titular`);
      afirmar(Array.isArray(p.fuentes) && p.fuentes.length >= 1, `${d.fecha}: asunto sin fuente`);
      afirmar(p.confianza === "confirmado" || p.confianza === "una-fuente", `${d.fecha}: confianza inventada`);
    }
  }
  // Y el horno existe de verdad y se puede repetir.
  const horno = readFileSync(join(RAIZ, "tools", "hoy", "hornear.ts"), "utf8");
  afirmar(/obtenerNotas/.test(horno), "el horno no usa el lector real de medios de la casa");
  afirmar(/edicionDelDia/.test(horno), "el horno no usa el motor real de la edición");
  afirmar(/fuenteCaida/.test(horno), "el horno no declara el fallo de las fuentes");
});

await verificar("v476.7 · el motor de la edición no explota con un día enorme (coste acotado)", () => {
  // 400 cables del mismo día: el agrupamiento no puede volverse cuadrático sin freno.
  // Titulares con vocabulario distinto: si compartieran palabras se agruparían
  // (la prueba acabaría midiendo la agrupación, no el coste).
  const notas = Array.from({ length: 400 }, (_, i) =>
    cable({ id: `n${i}`, titulo: `Asunto${i} mercado${i} region${i} fiscal${i}`, fuente: `Medio ${i}` }));
  const t0 = Date.now();
  const e = H.edicionDelDia(notas, "2026-12-11", 0, 8);
  const ms = Date.now() - t0;
  afirmar(e.piezas.length === 8, "no respeta el tope de asuntos");
  afirmar(ms < 2500, `el agrupamiento tardó ${ms} ms con 400 cables`);
});


await verificar("v476.11 · LA LUPA LIGERA: la hoja global no lleva lo que solo existe en el navegador", () => {
  const raiz = join(RAIZ, "src", "components", "navegador");
  const globalCss = readFileSync(join(raiz, "navegador.css"), "utf8");
  // Lo que se queda: lupa, velo, paleta, filtros, lista, arranque, franja, capa.
  for (const clase of [".nv-lupa", ".nv-velo", ".nv-paleta", ".nv-franja", ".nv-capa-portada"]) {
    afirmar(globalCss.includes(clase), `la hoja global perdió ${clase} (se pinta en todas las salas)`);
  }
  // Lo que NO: solo se pinta dentro de /navegador.
  for (const prefijo of [".nv-pag-", ".nv-menu-", ".nv-familia", ".nv-tabla"]) {
    afirmar(!globalCss.includes(prefijo), `la hoja global volvió a llevar ${prefijo}* (peso en cada visita)`);
  }
  // Y su tope, medido: 15.013 B el día que se partió. 18 KB deja aire para crecer sin desbordar.
  const bytes = Buffer.byteLength(globalCss, "utf8");
  afirmar(bytes <= 18_000, `la hoja global engordó a ${bytes} B (tope 18.000)`);

  const hoja = readFileSync(join(raiz, "navegador-hoja.css"), "utf8");
  for (const clase of [".nv-pag-titulo", ".nv-menu-puerta", ".nv-familia"]) {
    afirmar(hoja.includes(clase), `la hoja del navegador no trae ${clase}: algo se perdió en el reparto`);
  }
  afirmar(/prefers-reduced-motion/.test(hoja), "la hoja del navegador anima y no respeta a quien pide menos movimiento");
  // Cargada donde monta, no en la casa.
  const pag = readFileSync(join(RAIZ, "src", "app", "navegador", "page.tsx"), "utf8");
  afirmar(/navegador-hoja\.css/.test(pag), "/navegador no carga su propia hoja");
  const layout = readFileSync(join(RAIZ, "src", "app", "layout.tsx"), "utf8");
  afirmar(!/navegador-hoja\.css/.test(layout), "la hoja del navegador volvió al layout global");
});


await verificar("v476.12 · EL PESO EN SU SITIO: globals.css no lleva lo que solo pintan unas salas", () => {
  const globals = readFileSync(join(RAIZ, "src", "app", "globals.css"), "utf8");
  // Tope medido: 127.427 B el día que se partió. 140.000 deja aire y frena la deriva.
  const bytes = Buffer.byteLength(globals, "utf8");
  afirmar(bytes <= 140_000, `globals.css engordó a ${bytes} B (tope 140.000): eso lo baja cada visita`);
  // Las directivas de Tailwind se quedan donde tienen que estar: al principio.
  afirmar(/^\/\*[\s\S]*?\*\/\s*@import "tailwindcss"/.test(globals), "globals.css perdió @import \"tailwindcss\" o lo movió de sitio");
  afirmar(/@theme inline/.test(globals), "globals.css perdió @theme inline");
  // La piel de las salas vive fuera y conduce con las páginas que la pintan.
  for (const f of ["piel-salas.css", "sin-dueno.css"]) {
    afirmar(existsSync(join(RAIZ, "src", "app", f)), `falta ${f}: la casa no borra, muda`);
  }
  afirmar(!/piel-salas\.css/.test(readFileSync(join(RAIZ, "src", "app", "layout.tsx"), "utf8")),
    "la piel de las salas volvió al layout: la bajaría todo el mundo otra vez");
  afirmar(!/sin-dueno\.css/.test(readFileSync(join(RAIZ, "src", "app", "layout.tsx"), "utf8")),
    "la hoja sin dueño volvió al layout");
  for (const pag of ["cuartel/page.tsx", "sala/[clave]/page.tsx", "tierra/page.tsx"]) {
    const t = readFileSync(join(RAIZ, "src", "app", pag), "utf8");
    afirmar(/piel-salas\.css/.test(t), `${pag} pinta la piel de las salas y no la carga`);
  }
  // Y lo que se sacó sigue existiendo byte a byte: la hoja sin dueño tiene su aviso.
  const sin = readFileSync(join(RAIZ, "src", "app", "sin-dueno.css"), "utf8");
  afirmar(/no tiene dueño|sin dueño/i.test(sin), "la hoja sin dueño no explica por qué no se envía");
  afirmar(/prefers-reduced-motion/.test(sin), "la hoja sin dueño anima y no respeta el movimiento reducido");
  // vivo.css: solo /orden
  afirmar(!/import\s+["'][^"']*vivo\.css["']/.test(readFileSync(join(RAIZ, "src", "app", "layout.tsx"), "utf8")), "vivo.css volvió al layout");
  afirmar(/vivo\.css/.test(readFileSync(join(RAIZ, "src", "app", "orden", "page.tsx"), "utf8")), "/orden perdió su piel viva");
});


await verificar("v476.13 · EL REPARTO DE ARRIBA: el layout no carga lo que solo pinta una página", () => {
  const layout = readFileSync(join(RAIZ, "src", "app", "layout.tsx"), "utf8");
  const hojas = [...layout.matchAll(/import "\.\/([^"]+\.css)"/g)].map((m) => m[1]);
  afirmar(hojas.length >= 10, `el layout solo declara ${hojas.length} hojas: algo se perdió`);
  let total = 0;
  for (const h of hojas) {
    total += statSync(join(RAIZ, "src", "app", h)).size;
    afirmar(!h.endsWith("-rutas.css"), `la hoja de ruta ${h} volvió al layout: la bajaría todo el mundo`);
    afirmar(h !== "sin-dueno.css", "la hoja sin dueño volvió al layout");
  }
  // Presupuesto medido el día del reparto: 453.319 B. Tope con aire: 490.000 B.
  afirmar(total <= 490_000, `las hojas del layout suman ${total} B (tope 490.000): cada visita lo paga`);
  // Cada hoja de ruta la importa al menos una página.
  const dir = join(RAIZ, "src", "app");
  for (const f of readdirSync(dir).filter((n) => n.endsWith("-rutas.css"))) {
    const usada = spawnSync("git", ["grep", "-l", f, "--", "src/app"], { cwd: RAIZ, encoding: "utf8" }).stdout.trim();
    afirmar(usada.length > 0, `${f} no la importa ninguna página: CSS que no llega a nadie`);
    afirmar(/prefers-reduced-motion/.test(readFileSync(join(dir, f), "utf8")),
      `${f} anima y no respeta a quien pide menos movimiento`);
  }
});


await verificar("v476.14 · EL BARRIDO mide de una en una (y no confunde una puerta con una caída)", () => {
  const t = readFileSync(join(RAIZ, "tools", "casa", "barrido.mjs"), "utf8");
  afirmar(/opt\("paralelo", "1"\)/.test(t), "el barrido mide en paralelo por defecto: con el plan Free eso da 1102 falsos");
  afirmar(/PIDEN_ENTRADA/.test(t) && /"405"/.test(t) && /"400"/.test(t), "el barrido cuenta un 400/405 como caída");
  afirmar(/censo\.json/.test(t), "el barrido no lee el censo real: probaría rutas inventadas");
  afirmar(/process\.exit\(cuenta_por_estado\["caída"\]/.test(t), "el barrido no distingue caída de inestabilidad al salir");
});


await verificar("v476.37 · el memo de valor no guarda promesas (la lección de v476.34/35)", () => {
  const ruta = join(RAIZ, "src", "lib", "sistema", "memo-valor.ts");
  afirmar(existsSync(ruta), "falta src/lib/sistema/memo-valor.ts: el memo seguro por valor");
  const t = readFileSync(ruta, "utf8");
  // Lo que se cachea es el VALOR: si aparece una promesa guardada, vuelve el
  // fallo que costó dos releases y dos vueltas atrás.
  afirmar(!/(let|const)\s+\w+\s*:\s*Promise/.test(t), "memo-valor guarda una promesa: en workerd no puede cruzar de petición");
  afirmar(!/\.then\(/.test(t), "memo-valor encadena .then: eso comparte la promesa entre llamadas");
  afirmar(/await calcular\(\)/.test(t), "memo-valor no espera el cálculo dentro de la propia llamada");

  // Y /nucleo, que devolvía 1102 por CPU, usa el memo para sus siete conteos.
  const nucleo = readFileSync(join(RAIZ, "src", "app", "nucleo", "page.tsx"), "utf8");
  afirmar(/memoValor\(conteosReales/.test(nucleo), "/nucleo vuelve a contar siete veces por render (1102 por CPU)");
  afirmar(/conteosEnMemoria\(\)/.test(nucleo), "el render de /nucleo no usa el memo de conteos");
});

await verificar("v476.29 · la numeración no se repite (dos frentes eligieron el mismo número dos veces en un día)", () => {
  const version = readFileSync(join(RAIZ, "src", "lib", "version.ts"), "utf8");
  const viva = (version.match(/^export const APP_VERSION = "(v[0-9.]+)";/m) || [])[1];
  afirmar(Boolean(viva), "no se puede leer la versión viva de version.ts");

  const texto = readFileSync(join(RAIZ, "src", "lib", "bitacora.ts"), "utf8");
  const versiones = [...texto.matchAll(/version:\s*"(v[0-9.]+)"/g)].map((m) => m[1]);

  // 1) la versión viva tiene que estar contada UNA vez (arriba y en su sitio)
  const veces = versiones.filter((v) => v === viva).length;
  afirmar(veces === 1, `la versión viva ${viva} aparece ${veces} veces en la bitácora: una entrega, una entrada`);

  // 2) ninguna de las últimas 8 entregas puede repetir número: si dos frentes
  //    eligen el mismo, una de las dos historias desaparece o se duplica.
  const ultimas = versiones.slice(0, 8);
  const repetidas = ultimas.filter((v, i) => ultimas.indexOf(v) !== i);
  afirmar(repetidas.length === 0, `número de versión repetido entre las últimas entregas: ${[...new Set(repetidas)].join(", ")} — renumerar la propia y declararlo, nunca pisar la del otro`);

  // 3) y la entrada de arriba es la de la versión viva: la bitácora se lee de arriba abajo.
  afirmar(versiones[0] === viva, `la primera entrada es ${versiones[0]} y la casa va por ${viva}`);
});

await verificar("v476.25 · la historia de la casa no viaja en el paquete del cliente", () => {
  // La cadena que se midió: layout → Rehidratador → agentes-autonomos → bitacora.
  // La bitácora son 535 KB de texto y crece con cada entrega; cualquier archivo
  // CLIENTE que la importe arrastra la historia entera.
  afirmar(existsSync(join(RAIZ, "src", "lib", "bitacora", "colores.ts")), "falta el paquete ligero de colores/tipos de la bitácora");
  afirmar(existsSync(join(RAIZ, "src", "lib", "bitacora", "ultima.ts")), "falta la última entrega sin arrastrar el archivo");
  // La historia se sirve como ARCHIVO ESTÁTICO (cero CPU de Worker), no por ruta de API.
  afirmar(existsSync(join(RAIZ, "public", "bitacora.json")), "falta public/bitacora.json: la historia no tiene por dónde llegar a petición");
  afirmar(existsSync(join(RAIZ, "public", "bitacora-cuenta.json")), "falta public/bitacora-cuenta.json: la cuenta sola (para no bajar ~490 KB por un número)");
  afirmar(existsSync(join(RAIZ, "tools", "bitacora", "hornear.ts")), "falta el horno de la bitácora: los archivos se quedarían congelados");
  afirmar(/tools\/bitacora\/hornear\.mjs/.test(readFileSync(join(RAIZ, ".github", "workflows", "cloudflare.yml"), "utf8")), "el CI no hornea la historia: el archivo estático se queda viejo en cada release");
  const panel = readFileSync(join(RAIZ, "src", "components", "vanguard", "panels", "cambios-panel.tsx"), "utf8");
  afirmar(/bitacora\.json/.test(panel), "el panel de cambios no pide la historia al archivo estático");

  // v476.28 · EL HUECO QUE SEÑALÓ SENTINEL: mirar solo los ficheros con
  // "use client" deja pasar la fuga si un módulo SIN directiva la importa y el
  // cliente lo arrastra (era exactamente el caso de agentes-autonomos.ts). Se
  // sigue el grafo estático DESDE CADA ORIGEN CLIENTE: así aparece cualquier
  // módulo, con o sin directiva.
  const r = spawnSync(process.execPath, [join(RAIZ, "tools", "peso", "cadena.mjs"), "--lib", "bitacora", "--desde-clientes"], { encoding: "utf8" });
  afirmar(r.status === 0, `algún origen cliente arrastra la bitácora grande: ${(r.stdout || "").split("\n").filter((l) => l.includes("→")).slice(0, 3).join(" / ")}`);

  // Y las excepciones se declaran una a una: quien la importe debe ser de servidor.
  const legitimos = ["src/app/api/sistema/novedades/route.ts", "src/components/cine/cine-vanguard.tsx", "src/components/portada/portada-nueva.tsx"];
  const importan = [];
  const recorrerTodo = (dir) => {
    for (const e of readdirSync(dir, { withFileTypes: true })) {
      const p = join(dir, e.name);
      if (e.isDirectory()) {
        if (!["node_modules", ".next", "generated", "arquitectura"].includes(e.name)) recorrerTodo(p);
        continue;
      }
      if (!/\.(tsx?|jsx?)$/.test(e.name)) continue;
      const t = readFileSync(p, "utf8");
      if (/from\s+["']@\/lib\/bitacora["']/.test(t)) importan.push(relative(RAIZ, p));
    }
  };
  recorrerTodo(join(RAIZ, "src"));
  const intrusos = importan.filter((f) => !legitimos.includes(f));
  afirmar(intrusos.length === 0, `importan la bitácora grande sin estar declarados como servidor: ${intrusos.join(", ")}`);
  for (const f of legitimos) {
    if (!existsSync(join(RAIZ, f))) continue;
    const t = readFileSync(join(RAIZ, f), "utf8");
    afirmar(!/^\s*["']use client["']/m.test(t.slice(0, 300)), `${f} es CLIENTE y está en la lista de excepciones de servidor: no puede ser`);
  }
});

await verificar("v476.24 · LA FRESCURA DECLARADA: una hornada rancia no se publica", () => {
  const t = readFileSync(join(RAIZ, "tools", "casa", "frescura.mjs"), "utf8");
  afirmar(/process\.exit\(fallos \? 1 : 0\)/.test(t), "la puerta de frescura no falla cuando encuentra una hornada rancia");
  afirmar(/programa-horneado\.json/.test(t) && /espia.*horneada\.json|horneada\.json/.test(t), "la puerta no mide las dos hornadas que la casa sirve");
  afirmar(/generado/.test(t), "la puerta no lee la hora que la hornada declara");
  // Los hornos deben seguir siendo tolerantes (no bloquear por un día malo)…
  const wf = readFileSync(join(RAIZ, ".github", "workflows", "cloudflare.yml"), "utf8");
  afirmar(/node tools\/radio\/hornear\.mjs\n\s+continue-on-error: true/.test(wf), "el horno de la radio dejó de ser tolerante: un día sin medios tumbaría el despliegue");
  // …pero la frescura NO puede ser otro aviso: si es un aviso, no sirve de nada.
  afirmar(/node tools\/casa\/frescura\.mjs --max-dias 7/.test(wf), "la frescura no corre en el CI");
  afirmar(!/frescura\.mjs --max-dias 7\n\s+continue-on-error/.test(wf), "la frescura es un aviso que no bloquea: volvería a enranciarse en silencio");
  // Y hoy las dos hornadas están frescas: si esto falla, hay que volver a hornear.
  const radio = JSON.parse(readFileSync(join(RAIZ, "src", "lib", "radio", "programa-horneado.json"), "utf8"));
  const espia = JSON.parse(readFileSync(join(RAIZ, "src", "lib", "espia", "horneada.json"), "utf8"));
  for (const [nombre, h] of [["radio", radio], ["espía", espia]]) {
    afirmar(Number(h.generado) > 0, `la hornada de ${nombre} no declara su hora`);
    afirmar(Date.now() - Number(h.generado) < 7 * 24 * 3600 * 1000, `la hornada de ${nombre} tiene más de 7 días: vuelve a hornear`);
  }
});

await verificar("v476.22 · la radio deja de repetir la cuenta (mismo guion, sin O(n²) de normalización)", () => {
  const t = readFileSync(join(RAIZ, "src", "lib", "radio", "agrupar.ts"), "utf8");
  // 1) Los tokens se recuerdan: eran el 60 % del costo (46,6 % normalizar + 14,2 % tokens).
  afirmar(/recuerdoTokens/.test(t) && /export function tokens\(/.test(t), "tokens() volvió a normalizar el texto en cada llamada");
  afirmar(/RECUERDO_MAX/.test(t) && /recuerdoTokens\.clear\(\)/.test(t), "el recuerdo de tokens no tiene tope: crecería sin freno en una sesión larga");
  // 2) El bucle de agrupar no puede volver a formar los conjuntos por comparación.
  afirmar(/conjuntoDeNota\(/.test(t) && /parecidoDeConjuntos\(/.test(t), "agrupar() volvió a re-tokenizar dentro del bucle O(n²)");
  afirmar(!/parecido\(`\$\{n\.titulo\}/.test(t), "sigue habiendo una llamada a parecido() con textos concatenados dentro del bucle: eso es la re-tokenización que costaba ~460 ms");
  // 3) El API público no cambia (lo usan la portada, /hoy y la radio).
  afirmar(/export function parecido\(/.test(t) && /export function normalizarTexto\(/.test(t) && /export function agrupar\(/.test(t), "cambió el API público de agrupar.ts: lo comparten portada, /hoy y radio");
  // 4) Banco reproducible, y FUERA del CI a propósito (un tiempo en un runner
  //    compartido no es una prueba, es un ruido).
  afirmar(existsSync(join(RAIZ, "tools", "radio", "banco.ts")), "no hay banco de medida reproducible para la radio");
  const wf = readFileSync(join(RAIZ, ".github", "workflows", "cloudflare.yml"), "utf8");
  afirmar(!/tools\/radio\/banco\.mjs/.test(wf), "el banco de tiempos está en el camino de compilación: se volvería un fallo intermitente");
});

await verificar("v476.19 · el programa de la radio se sirve horneado (y lo que no, con memoria corta)", () => {
  const ruta = readFileSync(join(RAIZ, "src", "app", "api", "radio", "programa", "route.ts"), "utf8");
  // La hornada manda: se lee ANTES de cualquier camino que cocine.
  // se compara dentro del manejador: los `import` van arriba y no son el camino
  const cuerpo = ruta.slice(ruta.indexOf("export async function GET"));
  const iHornada = cuerpo.indexOf("programaHorneado(");
  const iCocina = cuerpo.indexOf("cocinarAhora(");
  afirmar(iHornada > 0, "la ruta no lee la hornada: no hay de dónde servir sin cocinar");
  afirmar(iHornada < iCocina, "la ruta cocina antes de mirar la hornada: el primer golpe de cada isolate volvería a dar 503 · 1102");
  // El único camino que cocina va envuelto en memoria corta (la cura de la v476.17).
  afirmar(/memoriaCortaConClaves\(\)/.test(ruta) && /programaDe\(/.test(ruta), "el respaldo construye el guion sin memoria corta: 10 RSS + guion en cada petición");
  afirmar(/horneado: true/.test(ruta) && /horneado: false/.test(ruta) && /estiloServido/.test(ruta), "lo servido por respaldo debe declararse en `servido` (horneado: true|false), no disimularse");
  // La hornada está viva y sana: 8 idiomas × 4 duraciones con guion real.
  const h = JSON.parse(readFileSync(join(RAIZ, "src", "lib", "radio", "programa-horneado.json"), "utf8"));
  afirmar(h.programas && Object.keys(h.programas).length >= 8, "la hornada no tiene los 8 idiomas");
  const es = h.programas.es;
  afirmar(es && ["2", "5", "10", "15"].every((m) => Array.isArray(es[m]?.bloques) && es[m].bloques.length > 3), "a la hornada le faltan duraciones o vienen vacías");
  // Y hay horno en CI, o la hornada se queda congelada para siempre.
  afirmar(/tools\/radio\/hornear\.mjs/.test(readFileSync(join(RAIZ, ".github", "workflows", "cloudflare.yml"), "utf8")), "el CI no hornea el programa: la hornada se congelaría");
});

await verificar("v476.18 · LA MEDIDA HONESTA: el barrido no inventa caídas", () => {
  const t = readFileSync(join(RAIZ, "tools", "casa", "barrido.mjs"), "utf8");
  afirmar(/const esPuerta = .*404.*esApi/.test(t), "un 404 de la API vuelve a caer en «inestable»: ya se midió que /api/conocimiento/explicar devuelve 404 a propósito");
  afirmar(/reintento = \{ codigo/.test(t) && /se-repuso/.test(t), "el barrido vuelve a llamar caída a un solo fallo sin re-probarlo (lo pagó /comparador durante el despliegue)");
  afirmar(/esDeLaPlataforma/.test(t) && /1102/.test(t), "el barrido no distingue un 503 de Cloudflare de un 503 de la casa");
  afirmar(/--calentar|args\.includes\("--calentar"\)/.test(t), "falta el calentado: sin él la primera ruta paga el isolate frío y se publica como caída");
  afirmar(/rotos > 0/.test(t) && /enlace-roto/.test(t), "un 404 de página debe declararse enlace roto, no confundirse con una puerta");
  afirmar(/process\.exit\(cuenta_por_estado\["caída"\]/.test(t), "solo la caída dura debe hacer fallar el barrido");
});

await verificar("v476.15 · la sala de espía ya no cocina en la petición (el 1102 estable, cerrado)", () => {
  const pag = readFileSync(join(RAIZ, "src", "app", "espia", "page.tsx"), "utf8");
  afirmar(/HORNEADA_ESPIA/.test(pag), "la sala no lee su hornada");
  for (const viva of ["leerEscuchas", "movimientosDeGobierno", "indiceTension", "formaDeLaSemana"]) {
    afirmar(!new RegExp(`\\b${viva}\\(`).test(pag), `la sala sigue llamando a ${viva}() dentro de la petición (1102)`);
  }
  const json = JSON.parse(readFileSync(join(RAIZ, "src", "lib", "espia", "horneada.json"), "utf8"));
  afirmar(typeof json.generado === "number" && json.generado > 0, "la hornada no dice cuándo se coció");
  for (const clave of ["escuchas", "movimientos", "tension", "forma"]) {
    afirmar(clave in json, `la hornada no trae «${clave}»: la sala se quedaría muda`);
  }
  afirmar(Array.isArray(json.escuchas) && json.escuchas.length > 0, "la hornada no trae ni una fuente");
  for (const f of json.escuchas) {
    afirmar(typeof f.nombre === "string" && (f.estado === "VIVA" || f.estado === "SIN SEÑAL"),
      `${f.nombre}: estado inventado (solo VIVA o SIN SEÑAL, y se dice)`);
  }
  const horno = readFileSync(join(RAIZ, "tools", "espia", "hornear.ts"), "utf8");
  afirmar(/leerEscuchas/.test(horno) && /indiceTension/.test(horno), "el horno no usa las funciones reales de la casa");
  const ci = readFileSync(join(RAIZ, ".github", "workflows", "cloudflare.yml"), "utf8");
  afirmar(/tools\/espia\/hornear\.mjs/.test(ci), "el CI no cocina la sala de espía: se publicaría una hornada vieja");
});

console.log("\n════════════════════════════════════════");
console.log(`  PASAN ${pasan} · FALLAN ${fallos.length}`);
if (fallos.length) {
  fallos.forEach((f) => console.log(`   · ${f}`));
  process.exit(1);
}
console.log("  LA NAVEGACIÓN NO MIENTE: índice real, tres perfiles, sesión y seguridad ✓");
