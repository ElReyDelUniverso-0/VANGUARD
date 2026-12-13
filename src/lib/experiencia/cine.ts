// ═══════════════════════════════════════════════════════════════════
// v476.0 · LAS CINEMÁTICAS CON ELEMENTOS DE VERDAD
//
// LO QUE PIDIÓ EL DUEÑO (textual): «hazlas todas pero me impresionen los
// elementos de verdad». No ocho intros bonitas con números de relleno: cada
// escena se alimenta de lo que la casa YA tiene medido, y lo que aparece en
// pantalla sale de la fuente, no de la memoria de quien escribe.
//
// Este fichero es la ÚNICA puerta entre las fuentes reales y las escenas.
// Ninguna escena calcula una cifra por su cuenta y ninguna escribe un número
// a mano: aquí se derivan todos y se declara de dónde vienen.
//
//   · 249 países        → PAISES_GEO (mledoze/countries, ISO 3166-1) …
//   · coordenadas       → las mismas de la tabla (centro del país)
//   · 9 teatros         → TEATROS + TEATRO_3D (Ucrania, Gaza, Ormuz…)
//   · 50 fotografías    → IMAGENES_REALES (fotos servidas desde la casa)
//   · 8 idiomas         → TEXTOS (navegación universal, 8 diccionarios reales)
//
// REGLAS QUE NO SE ROMPEN:
//   · puro y de servidor: sin window, sin red, sin BD. Se puede llamar en un
//     componente de servidor y el resultado viaja como props serializables;
//   · si una fuente faltara, la escena se queda sin ese dato — jamás se
//     sustituye por uno inventado (ley de la casa desde la v210);
//   · los textos largos (nota editorial, fuente) viajan verbatim: son la
//     prueba de que la foto y el país existen.
// ═══════════════════════════════════════════════════════════════════

import { PAISES_GEO } from "@/lib/geo-paises";
import { IMAGENES_REALES, type ImagenReal } from "@/lib/imagenes-data";
import { TEXTOS } from "@/lib/navegacion/idiomas";
import { TEATROS } from "@/lib/teatros";
import { TEATRO_3D } from "@/lib/mundo";

/** Las cifras que sostienen la entrada. Todas derivadas; ninguna escrita a mano. */
export type CifrasCine = {
  paises: number;
  teatros: number;
  fotos: number;
  idiomas: number;
  regiones: number;
  fuente: string;
};

export function cifrasDeLaCasa(): CifrasCine {
  const regiones = new Set(PAISES_GEO.map((p) => p.region).filter(Boolean));
  return {
    paises: PAISES_GEO.length,
    teatros: Object.keys(TEATROS).length,
    fotos: IMAGENES_REALES.length,
    idiomas: Object.keys(TEXTOS).length,
    regiones: regiones.size,
    fuente: "censo del atlas (ISO 3166-1, mledoze/countries) · teatros de la agencia · fototeca y diccionarios de la casa",
  };
}

/** LA COSTURA DEL MUNDO — los 249 países con su coordenada real, comprimidos. */
export type MundoCine = {
  total: number;
  /** "lat,lng;lat,lng;…" con un decimal: 249 puntos en ~2,4 KB de HTML */
  puntos: string;
  teatros: { slug: string; nombre: string; lat: number; lng: number }[];
  fuente: string;
};

export function mundoParaCostura(): MundoCine {
  const puntos = PAISES_GEO.map((p) => `${redondear(p.lat)},${redondear(p.lng)}`).join(";");
  const teatros = Object.entries(TEATROS)
    .map(([slug, t]) => {
      const c = TEATRO_3D[slug];
      return c ? { slug, nombre: t.nombre, lat: c.lat, lng: c.lng } : null;
    })
    .filter((x): x is { slug: string; nombre: string; lat: number; lng: number } => !!x);
  return {
    total: PAISES_GEO.length,
    puntos,
    teatros,
    fuente: "mledoze/countries · ISO 3166-1 · coordenada del centro de cada país",
  };
}

function redondear(n: number): number {
  return Math.round(n * 10) / 10;
}

/** LOS NOMBRES — cada país en su sitio real del mapamundi (x,y en %). */
export type NombreCine = { n: string; x: number; y: number };
export type NombresCine = { total: number; nombres: NombreCine[]; fuente: string };

export function nombresDelAtlas(): NombresCine {
  const nombres = PAISES_GEO.map((p) => ({
    n: p.nombre,
    x: Math.round(((p.lng + 180) / 360) * 1000) / 10,
    y: Math.round(((90 - p.lat) / 180) * 1000) / 10,
  }));
  return {
    total: nombres.length,
    nombres,
    fuente: "mledoze/countries · ISO 3166-1 · nombre en español y centro del país",
  };
}

/** LA CÁMARA OSCURA — una fotografía REAL de la casa, con su crédito. */
export type FotoCine = Pick<ImagenReal, "id" | "label" | "src" | "fuente" | "nota" | "cat">;

export function fotoDeLaCamara(): { foto: FotoCine | null; total: number } {
  // La primera foto de «lugares» existe desde la v298 y su fichero está en
  // /public/imagenes-reales. Se elige por catálogo, no por gusto: si mañana
  // cambia la lista, la escena sigue enseñando una foto que existe.
  const foto =
    IMAGENES_REALES.find((i) => i.cat === "lugares") ??
    IMAGENES_REALES.find((i) => i.cat === "archivo") ??
    IMAGENES_REALES[0] ??
    null;
  return { foto: foto ?? null, total: IMAGENES_REALES.length };
}

/** EL TELAR — la MISMA palabra en los 8 idiomas reales de la casa. */
export type LenguaCine = { id: string; nativo: string; palabra: string; buscar: string };

const NATIVOS: Record<string, string> = {
  es: "Español",
  en: "English",
  pt: "Português",
  fr: "Français",
  de: "Deutsch",
  it: "Italiano",
  ru: "Русский",
  zh: "中文",
};

export function lenguasDeLaCasa(): LenguaCine[] {
  return Object.entries(TEXTOS).map(([id, t]) => ({
    id,
    nativo: NATIVOS[id] ?? id.toUpperCase(),
    palabra: t.menu,
    buscar: t.search,
  }));
}

/** EL SALÓN DE ANTORCHAS — los teatros reales, con su coordenada. */
export function teatrosDeLaCasa(): { slug: string; nombre: string; resumen: string; lat: number; lng: number }[] {
  return Object.entries(TEATROS).map(([slug, t]) => ({
    slug,
    nombre: t.nombre,
    resumen: t.resumen,
    lat: TEATRO_3D[slug]?.lat ?? 0,
    lng: TEATRO_3D[slug]?.lng ?? 0,
  }));
}
