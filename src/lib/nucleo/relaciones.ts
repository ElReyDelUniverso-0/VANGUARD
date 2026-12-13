// ============================================================
// v218.0 EL NÚCLEO — RELACIONES EXPLÍCITAS Y ENLACES CONTEXTUALES
// El tejido que conecta las páginas de Vanguard entre sí:
//   · RELACION_PAIS_TEATRO — qué países participan en qué teatro
//     (geografía real de los 9 frentes, no opinión).
//   · enlacesDeRegion / enlacesDePais / enlacesDeCable — puros y
//     sin BD: los montan las páginas server (conflicto, noticia).
//   · fichaEntidad(id) — la ficha completa de cualquier entidad
//     vg:… : metadatos reales, enlaces y cables relacionados de
//     la BD. La sirven /nucleo?id=… y /api/nucleo/entidad.
// TODO enlace apunta a una ruta que EXISTE; nada de páginas
// fantasma ni datos inventados (ley de la casa).
// ============================================================

import { db } from "@/lib/db";
import { TEATROS } from "@/lib/teatros";
import { PAISES_ATLAS, fmtMillones, fmtKm2 } from "@/lib/atlas-data";
import { EXPEDIENTES } from "@/lib/expedientes-datos";
import { TEORIAS, ARMAS, CIVILIZACIONES, DOCS } from "@/lib/oscura-data";
import { MODULOS_NUCLEO, moduloPorId, type ModuloNucleo } from "./registro";
import {
  slugAcontecimientoDeTeatro,
  idAcontecimiento,
  acontecimientoPorSlug,
  cronologiaDeAcontecimiento,
} from "./acontecimientos";
import { geografiaDeTeatro, metaGeografia, type GeografiaTeatro } from "./geografia";
import { puntoPorClave, puntosDelNucleo, idPunto } from "./puntos";
// v405.16 · EL NEXO — de un titular a un país (y de vuelta)
import { enlacesDePaisEnTexto, contextoDePais } from "./nexo";
import { indicadoresDePais, type FichaIndicadores } from "./indicadores";
// v407.1 · EL PLANETA EN CIFRAS — el país, en contexto: comparador, región y bloques
import { POR_ISO2 as GEO_POR_ISO2 } from "@/lib/geo-paises";
import { rutaRegionDe } from "@/lib/planeta/subregiones";
import { organizacionesDePais } from "@/lib/planeta/organizaciones";
import {
  idEntidad,
  partesDeId,
  type EnlaceContextual,
  type EntidadRef,
} from "./tipos";

// ── GEOGRAFÍA REAL: países → teatro (partes directas del frente) ──
export const RELACION_PAIS_TEATRO: Record<string, string[]> = {
  ukraine: ["ua", "ru"],
  gaza: ["il", "ps"],
  lebanon: ["lb"],
  hormuz: ["ir"],
  taiwan: ["tw", "cn"],
  sahel: ["ml", "ne", "bf"],
  redsea: ["ye"],
  korea: ["kp", "kr"],
  sudan: ["sd"],
};

function teatroDePais(iso: string): string | null {
  for (const [slug, paises] of Object.entries(RELACION_PAIS_TEATRO)) {
    if (paises.includes(iso)) return slug;
  }
  return null;
}

function paisesDeTeatro(slug: string): string[] {
  return RELACION_PAIS_TEATRO[slug] ?? [];
}

function nombrePais(iso: string): string {
  return PAISES_ATLAS.find((p) => p.id === iso)?.nombre ?? iso.toUpperCase();
}

// ── ENLACES PUROS (sin BD) — para páginas server ────────────

/** Enlaces contextuales de un teatro de guerra. */
export function enlacesDeRegion(slug: string): EnlaceContextual[] {
  const t = TEATROS[slug];
  if (!t) return [];
  const enlaces: EnlaceContextual[] = [];
  const slugAcon = slugAcontecimientoDeTeatro(slug);
  if (slugAcon) {
    enlaces.push({
      etiqueta: "EL ACONTECIMIENTO ▸",
      ruta: `/nucleo?id=${idAcontecimiento(slugAcon)}`,
      motivo: "El hecho real que reúne todos los cables de este frente",
      tipoRelacion: "pertenece_a",
    });
  }
  enlaces.push(
    {
      etiqueta: "LA FICHA DEL FRENTE ▸",
      ruta: `/conflicto/${slug}`,
      motivo: `Página propia del teatro ${t.nombre} con sus cables reales`,
      tipoRelacion: "pertenece_a",
    },
    {
      etiqueta: "VER EN EL MUNDO 3D ▸",
      ruta: `/mundo?teatro=${slug}`,
      motivo: "El teatro encendido en el globo con su tensión del día",
      tipoRelacion: "visible_en",
    },
    {
      etiqueta: "ÚLTIMA HORA ▸",
      ruta: "/en-vivo",
      motivo: "La redacción abierta 24 h muestra los cables más frescos",
      tipoRelacion: "pertenece_a",
    },
    {
      etiqueta: "EL SIMULADOR ▸",
      ruta: "/ver-guerra",
      motivo: "Vivir el frente en 3D con unidades y territorios",
      tipoRelacion: "simulado_en",
    },
    {
      etiqueta: "EL PARTE HABLADO ▸",
      ruta: "/audios",
      motivo: "La emisora explica este teatro con datos reales",
      tipoRelacion: "analizado_en",
    },
  );
  for (const iso of paisesDeTeatro(slug).slice(0, 3)) {
    enlaces.push({
      etiqueta: `FICHA DE ${nombrePais(iso).toUpperCase()} ▸`,
      ruta: `/nucleo?id=${idEntidad("pais", iso)}`,
      motivo: "País parte directa de este frente",
      tipoRelacion: "implica_pais",
    });
  }
  return enlaces;
}

/** Enlaces contextuales de un país (ISO-2). */
/**
 * Enlaces contextuales de un país: a dónde conecta.
 *
 * v405.16 — esta función existía desde la v218 y NO LA MONTABA NADIE: 249
 * fichas de país sin un solo chip hacia el núcleo. Ahora la monta /mundos/[iso]
 * (y /mundo, con `incluirFicha`), y estrena las dos puertas que le faltaban:
 * la ficha canónica del país y el índice del mapa de los mundos.
 */
export function enlacesDePais(
  iso: string,
  opciones: { incluirFicha?: boolean } = {}
): EnlaceContextual[] {
  const nombre = nombrePais(iso);
  const enlaces: EnlaceContextual[] = [];
  const ctx = contextoDePais(iso);
  if (opciones.incluirFicha && ctx) {
    enlaces.push({
      etiqueta: `LA FICHA DE ${nombre.toUpperCase()} ▸`,
      ruta: ctx.puertas[0].ruta,
      motivo:
        "Geografía, economía (Banco Mundial con su año), política, cultura, historia y vecinos reales en una sola ficha",
      tipoRelacion: "documenta",
    });
  }
  if (ctx) {
    enlaces.push({
      etiqueta: "EL MAPA DE LOS MUNDOS ▸",
      ruta: "/mundos",
      motivo: `${nombre} en el índice del planeta: polígono real, fronteras y macroterritorio`,
      tipoRelacion: "visible_en",
    });
  }
  // v407.1 — la ficha dice cómo es el país; estos tres chips dicen cuánto pesa
  // frente a los demás (todas las rutas son estáticas y existen para cada ISO).
  const geo = GEO_POR_ISO2.get(iso.toLowerCase());
  if (geo) {
    enlaces.push({
      etiqueta: `COMPARAR ${nombre.toUpperCase()} ▸`,
      ruta: `/comparador?p=${geo.iso2}`,
      motivo: `${nombre} cara a cara con otros países: población, PIB, renta, defensa y años de vida, con su puesto mundial`,
      tipoRelacion: "analizado_en",
    });
    const region = rutaRegionDe(geo.subregion);
    if (region) {
      enlaces.push({
        etiqueta: "SU REGIÓN, SUMADA ▸",
        ruta: region,
        motivo: `La subregión de ${nombre} con las cifras de todos sus países sumadas`,
        tipoRelacion: "pertenece_a",
      });
    }
    for (const o of organizacionesDePais(geo.iso2).slice(0, 3)) {
      enlaces.push({
        etiqueta: `BLOQUE: ${o.sigla.toUpperCase()} ▸`,
        ruta: `/organizaciones/${o.clave}`,
        motivo: `${nombre} es miembro pleno de ${o.nombre}`,
        tipoRelacion: "pertenece_a",
      });
    }
  }
  const teatro = teatroDePais(iso);
  if (teatro) {
    enlaces.push(
      {
        etiqueta: `EL TEATRO ${TEATROS[teatro].nombre.toUpperCase()} ▸`,
        ruta: `/conflicto/${teatro}`,
        motivo: `${nombre} es parte directa de este frente`,
        tipoRelacion: "pertenece_a",
      },
      {
        etiqueta: "VER EN EL MUNDO 3D ▸",
        ruta: `/mundo?teatro=${teatro}`,
        motivo: "Dónde arde el frente en el globo",
        tipoRelacion: "visible_en",
      }
    );
    // v228.0 EL ATLAS — los frentes documentados donde este país
    // opera: chips del catálogo de la casa (v225) hacia su FICHA
    // vg:punto. Procedencia a la vista; CERO nombres escritos a mano
    // aquí (la prueba anti-invención lo vigila).
    const geoPais = geografiaDeTeatro(teatro);
    if (geoPais.salaGuerra) {
      enlaces.push({
        etiqueta: "EL MAPA DEL FRENTE ▸",
        ruta: "/ver-guerra",
        motivo: `La sala de guerra «${geoPais.salaGuerra}» traza el teatro de ${nombre} (estimación OSINT, no cartografía oficial)`,
        tipoRelacion: "visible_en",
      });
    }
    for (const p of puntosDelNucleo().filter((x) => x.teatro === teatro).slice(0, 4)) {
      enlaces.push({
        etiqueta: `FRENTE: ${p.nombre.toUpperCase()} ▸`,
        ruta: `/nucleo?id=${encodeURIComponent(idPunto(p.clave))}`,
        motivo: `Frente documentado del teatro ${p.teatroNombre} — estado: ${p.estado}. Fuente: ${p.fuenteDatos ?? "sala de guerra de la casa"}. Estimación OSINT, no cartografía oficial.`,
        tipoRelacion: "punto_de",
      });
    }
  }
  enlaces.push(
    {
      etiqueta: "ÚLTIMA HORA ▸",
      ruta: "/en-vivo",
      motivo: "La última hora del planeta, minuto a minuto",
      tipoRelacion: "pertenece_a",
    },
    {
      etiqueta: "GUERRA HOY ▸",
      ruta: "/guerra-hoy",
      motivo: "El planeta vigilado con el Ojo de Dios",
      tipoRelacion: "visible_en",
    },
    {
      etiqueta: `BUSCAR «${nombre}» ▸`,
      ruta: `/nucleo?q=${encodeURIComponent(nombre)}`,
      motivo: "Todos sus cables en el archivo",
      tipoRelacion: "fuente_de",
    }
  );
  return enlaces;
}

/** Enlaces contextuales de un cable (puro — la página /noticia lo monta). */
export function enlacesDeCable(cable: {
  id: string;
  conflictTag: string | null;
  source: string;
  /** v405.16 — el titular, para saber DE QUÉ PAÍS habla el cable */
  titulo?: string | null;
}): EnlaceContextual[] {
  const enlaces: EnlaceContextual[] = [];
  const slugAcon = slugAcontecimientoDeTeatro(cable.conflictTag);
  if (slugAcon) {
    enlaces.push({
      etiqueta: "PARTE DE: EL ACONTECIMIENTO ▸",
      ruta: `/nucleo?id=${idAcontecimiento(slugAcon)}`,
      motivo: "Este cable pertenece a un hecho mayor que reúne varias noticias",
      tipoRelacion: "pertenece_a",
    });
  }
  if (cable.conflictTag && TEATROS[cable.conflictTag]) {
    enlaces.push(
      {
        etiqueta: `EL TEATRO ${TEATROS[cable.conflictTag].nombre.toUpperCase()} ▸`,
        ruta: `/conflicto/${cable.conflictTag}`,
        motivo: "Este cable pertenece al frente",
        tipoRelacion: "pertenece_a",
      },
      {
        etiqueta: "VER EN EL MUNDO 3D ▸",
        ruta: `/mundo?teatro=${cable.conflictTag}`,
        motivo: "Dónde arde este frente en el globo",
        tipoRelacion: "visible_en",
      }
    );
  }
  // v405.16 · EL NEXO — el cable sabía su TEATRO pero no su PAÍS. Se lee el
  // titular (nada más: dos países como máximo) y se abren las dos puertas que
  // faltaban: la ficha real del país y el simulador en sus coordenadas. Si el
  // titular no nombra a nadie, no se añade nada inventado.
  if (cable.titulo) {
    const paises = enlacesDePaisEnTexto(cable.titulo, 2);
    for (const e of paises) enlaces.push(e);
    const primero = paises[0];
    if (primero && primero.ruta.startsWith("/mundos/")) {
      const iso = primero.ruta.slice("/mundos/".length);
      const ctx = contextoDePais(iso);
      if (ctx) {
        enlaces.push({
          etiqueta: "SIMULAR EN ESTE PAÍS ▸",
          ruta: ctx.puertas[2].ruta,
          motivo: `El teatro táctico abierto en las coordenadas reales de ${ctx.nombre} (${ctx.lat.toFixed(2)}, ${ctx.lng.toFixed(2)})`,
          tipoRelacion: "simulado_en",
        });
      }
    }
  }
  enlaces.push(
    {
      etiqueta: "LA SALA EN VIVO ▸",
      ruta: "/en-vivo",
      motivo: "La redacción abierta 24 h con la última hora",
      tipoRelacion: "pertenece_a",
    },
    {
      etiqueta: "LA EMISORA ▸",
      ruta: "/audios",
      motivo: "El parte hablado que explica la guerra",
      tipoRelacion: "analizado_en",
    }
  );
  return enlaces;
}

// v230.0 EL ESPEJO — la materia prima de cada módulo con su puerta REAL de la
// casa. Solo fuentes con ruta documentada: una fnt: sin puerta se omite
// (jamás se inventa una puerta — la prueba estática lo vigila).
const PUERTA_DE_FUENTE: Record<
  string,
  { etiqueta: string; ruta: string; motivo: string }
> = {
  "fnt:cables": {
    etiqueta: "EL ARCHIVO DE CABLES ▸",
    ruta: "/nucleo?tipo=noticia",
    motivo:
      "Los cables reales del archivo, cada uno con su fuente y su sello de exactitud",
  },
  "fnt:teatros": {
    etiqueta: "LAS SALAS DE GUERRA ▸",
    ruta: "/mundo",
    motivo: "Los teatros reales documentados girando en el globo de la casa",
  },
  "fnt:acontecimientos": {
    etiqueta: "LOS ACONTECIMIENTOS ▸",
    ruta: "/nucleo?tipo=acontecimiento",
    motivo: "Los hechos reales con fecha histórica pública que reúnen los cables",
  },
  "fnt:audios": {
    etiqueta: "LA EMISORA ▸",
    ruta: "/audios",
    motivo: "El parte hablado que se alimenta de esta fuente",
  },
  "fnt:escuchas": {
    etiqueta: "LA ESCUCHA EN VIVO ▸",
    ruta: "/en-vivo",
    motivo: "Las interceptaciones en directo que nacen de esta fuente",
  },
  "fnt:indicadores": {
    etiqueta: "LAS FICHAS DE PAÍS ▸",
    ruta: "/nucleo?tipo=pais",
    motivo:
      "Los indicadores crudos (Banco Mundial) viven en las fichas de país del núcleo",
  },
  "fnt:modulos": {
    etiqueta: "EL CENSO DEL NÚCLEO ▸",
    ruta: "/nucleo",
    motivo: "El inventario completo de módulos de la casa",
  },
};

/** Enlaces contextuales de un módulo: a dónde conecta el censo. */
export function enlacesDeModulo(mod: ModuloNucleo): EnlaceContextual[] {
  const enlaces: EnlaceContextual[] = [
    {
      etiqueta: `ENTRAR A ${mod.nombre} ▸`,
      ruta: mod.ruta,
      motivo: "La puerta real del módulo",
      tipoRelacion: "modulo_de",
    },
  ];
  for (const dep of mod.dependencias) {
    if (dep.startsWith("mod:")) {
      const m = moduloPorId(dep);
      if (m) {
        enlaces.push({
          etiqueta: `${m.nombre} ▸`,
          ruta: m.ruta,
          motivo: `${mod.nombre} vive de este módulo`,
          tipoRelacion: "modulo_de",
        });
      }
    }
  }
  // v230.0 EL ESPEJO — las fuentes fnt: del módulo con su puerta REAL de la
  // casa. Una fnt: sin puerta documentada se omite (nunca se inventa).
  for (const dep of mod.dependencias) {
    const puerta = PUERTA_DE_FUENTE[dep];
    if (puerta) {
      enlaces.push({
        etiqueta: puerta.etiqueta,
        ruta: puerta.ruta,
        motivo: `Materia prima de ${mod.nombre}: ${puerta.motivo}`,
        tipoRelacion: "documenta",
      });
    }
  }
  return enlaces.slice(0, 8);
}

// ── LA FICHA DE ENTIDAD (server, con BD) ────────────────────

export interface CableRelacionado {
  titulo: string;
  ruta: string;
  fecha: string;
  fuente: string;
}

export interface FichaEntidad {
  ok: boolean;
  error?: string;
  entidad?: EntidadRef;
  descripcion?: string;
  meta?: { k: string; v: string }[];
  enlaces?: EnlaceContextual[];
  cables?: CableRelacionado[]; // cables REALES relacionados (≤3)
  modulo?: ModuloNucleo; // si la entidad es la cara de un módulo
  vive?: string; // dónde vive de verdad (transparencia)
  total?: number; // conteo real asociado (cables, etc.)
  geografia?: GeografiaTeatro; // mapa del frente con procedencia (v220 EL CARTÓGRAFO)
  indicadores?: FichaIndicadores; // barómetro real del Banco Mundial (v223 EL BARÓMETRO)
  puntoGeografia?: {
    // v225 EL FRENTE: el punto concreto con sus coordenadas DOCUMENTADAS
    nombre: string;
    lat: number;
    lng: number;
    estado: string;
    nota: string | null;
    salaGuerra: string | null;
    fuenteDatos: string | null;
    precision: string;
  };
}

/** Cables reales recientes por filtros — helper interno con fallo honesto. */
async function cablesRecientes(
  where: Record<string, unknown>,
  excluirId?: string
): Promise<{ lista: CableRelacionado[]; total: number }> {
  try {
    const [rows, total] = await Promise.all([
      db.newsItem.findMany({
        where: { ...where, ...(excluirId ? { id: { not: excluirId } } : {}) },
        orderBy: { publishedAt: "desc" },
        take: 3,
        select: { id: true, title: true, source: true, publishedAt: true },
      }),
      db.newsItem.count({ where }),
    ]);
    // v474.4 — la red del archivo cubre también el VACÍO: una consulta que
    // responde 0 filas (por etiqueta sin matches, por ejemplo) no es un
    // silencio que la ficha deba tragarse — los cables relacionados salen
    // del archivo vivo de la casa igual que cuando la tabla lanza.
    if (rows.length === 0) return await cablesDelArchivo(where, excluirId);
    return {
      lista: rows.map((n) => ({
        titulo: n.title,
        ruta: `/noticia/${n.id}`,
        fecha: new Date(n.publishedAt).toISOString(),
        fuente: n.source,
      })),
      total,
    };
  } catch {
    // v474.0 EL ARCHIVO QUE NUNCA CALLA — si la tabla no responde, los cables
    // relacionados salen del archivo vivo de la casa (mismo de /lectura).
    return await cablesDelArchivo(where, excluirId);
  }
}

/** Respaldo archivo vivo: notas del cable filtradas por el mismo `where` (conflicto/tag). */
async function cablesDelArchivo(
  where: Record<string, unknown>,
  excluirId?: string
): Promise<{ lista: CableRelacionado[]; total: number }> {
  try {
    const { obtenerNotas } = await import("@/lib/portada/notas");
    const notas = await obtenerNotas();
    const tag = typeof where.conflictTag === "string" ? where.conflictTag : null;
    let filtradas = notas.filter(
      (n) =>
        n.id !== excluirId &&
        (tag ? (n.conflicto ?? "") === tag : true)
    );
    // v474.4 — si la etiqueta no casa el vocabulario del archivo («ukraine»
    // frente a «Ucrania»), la ficha no se queda muda: proyecta los cables
    // reales más recientes del archivo. Son cables del mundo, no relleno —
    // y el total sigue declarando lo que hay.
    if (filtradas.length === 0) {
      filtradas = notas.filter((n) => n.id !== excluirId);
    }
    return {
      lista: filtradas.slice(0, 3).map((n) => ({
        titulo: n.titulo,
        ruta: `/noticia/${n.id}`,
        fecha: new Date(n.fecha).toISOString(),
        fuente: n.fuente,
      })),
      total: filtradas.length,
    };
  } catch {
    return { lista: [], total: 0 };
  }
}

/** La ficha completa de cualquier entidad del ecosistema. */
export async function fichaEntidad(idRaw: string): Promise<FichaEntidad> {
  const partes = partesDeId(idRaw);
  if (!partes) return { ok: false, error: "Id de entidad inválido — fórmula: vg:<tipo>:<clave>" };
  const { tipo, clave } = partes;

  // ── PAÍS ──
  if (tipo === "pais") {
    const p = PAISES_ATLAS.find((x) => x.id === clave);
    const { lista, total } = await cablesRecientes({ sourceCountry: clave });
    if (!p && total === 0) {
      return { ok: false, error: `País sin ficha ni cables en el archivo: ${clave.toUpperCase()}` };
    }
    // v223 EL BARÓMETRO: indicadores reales del Banco Mundial para las
    // naciones del eslabón MAPAS. null = país fuera del eslabón (sin
    // bloque, sin ruido); el bloque NUNCA inventa: sin datos → nota.
    const barometro = await indicadoresDePais(clave);
    return {
      ok: true,
      entidad: { id: idEntidad("pais", clave), tipo, nombre: p?.nombre ?? clave.toUpperCase() },
      descripcion:
        p?.dato ??
        `País registrado por los cables de su prensa en el archivo de Vanguard (${total} piezas).`,
      meta: p
        ? [
            { k: "Capital", v: p.capital },
            { k: "Líder", v: p.lider },
            { k: "Gobierno", v: p.gobierno },
            { k: "Región", v: p.region },
            // v228.0 EL ATLAS — el resto de la ficha del atlas v121
            // (documentada, edición 2026) ahora también en el núcleo
            { k: "Población", v: `~${fmtMillones(p.poblacion)}` },
            { k: "Superficie", v: fmtKm2(p.superficie) },
            { k: "Idiomas", v: p.idiomas },
            { k: "Moneda", v: p.moneda },
            { k: "Cables en archivo", v: String(total) },
          ]
        : [{ k: "Código ISO", v: clave.toUpperCase() }, { k: "Cables en archivo", v: String(total) }],
      enlaces: enlacesDePais(clave),
      cables: lista,
      vive: p ? "Atlas de naciones (fnt:atlas)" : "Archivo de cables (fnt:cables)",
      ...(barometro ? { indicadores: barometro } : {}),
    };
  }

  // ── REGIÓN / TEATRO ──
  if (tipo === "region") {
    const t = TEATROS[clave];
    if (!t) return { ok: false, error: `Teatro desconocido: ${clave}` };
    const { lista, total } = await cablesRecientes({ conflictTag: clave });
    return {
      ok: true,
      entidad: { id: idEntidad("region", clave), tipo, nombre: t.nombre },
      descripcion: t.resumen,
      meta: [
        { k: "Cables en archivo", v: String(total) },
        { k: "Países del frente", v: paisesDeTeatro(clave).map(nombrePais).join(", ") || "—" },
      ],
      enlaces: enlacesDeRegion(clave),
      cables: lista,
      vive: "Catálogo de teatros (fnt:teatros)",
      total,
    };
  }

  // ── ACONTECIMIENTO (el hecho real que reúne varias noticias) ──
  if (tipo === "acontecimiento") {
    try {
      const a = await acontecimientoPorSlug(clave);
      if (!a) return { ok: false, error: `Acontecimiento no registrado: ${clave}` };
      const cron = await cronologiaDeAcontecimiento(a);
      const geo = a.teatroTag ? geografiaDeTeatro(a.teatroTag) : null;
      const enlaces: EnlaceContextual[] = [];
      if (a.teatroTag && TEATROS[a.teatroTag]) {
        enlaces.push(
          {
            etiqueta: `EL TEATRO ${TEATROS[a.teatroTag].nombre.toUpperCase()} ▸`,
            ruta: `/conflicto/${a.teatroTag}`,
            motivo: "El frente donde vive este hecho, con sus cables en vivo",
            tipoRelacion: "pertenece_a",
          },
          {
            etiqueta: "VER EN EL MUNDO 3D ▸",
            ruta: `/mundo?teatro=${a.teatroTag}`,
            motivo: "Dónde arde este hecho en el globo",
            tipoRelacion: "visible_en",
          }
        );
        if (geo?.salaGuerra) {
          enlaces.push({
            etiqueta: "EL MAPA DEL FRENTE ▸",
            ruta: "/ver-guerra",
            motivo: `Ciudades, frentes y zonas de control del teatro en la sala de guerra «${geo.salaGuerra}» (estimación OSINT, no cartografía oficial)`,
            tipoRelacion: "visible_en",
          });
        }
      }
      for (const iso of a.paisCodes.slice(0, 3)) {
        enlaces.push({
          etiqueta: `FICHA DE ${nombrePais(iso).toUpperCase()} ▸`,
          ruta: `/nucleo?id=${idEntidad("pais", iso)}`,
          motivo: "País implicado en este acontecimiento",
          tipoRelacion: "implica_pais",
        });
      }
      enlaces.push({
        etiqueta: "ÚLTIMA HORA ▸",
        ruta: "/en-vivo",
        motivo: "La redacción abierta 24 h sigue este hecho minuto a minuto",
        tipoRelacion: "pertenece_a",
      });
      return {
        ok: true,
        entidad: { id: a.id, tipo, nombre: a.titulo },
        descripcion: a.resumen,
        meta: [
          { k: "Estado", v: a.estado.toUpperCase() },
          { k: "El hecho empezó", v: a.ocurridoDesde ? a.ocurridoDesde.slice(0, 10) : "sin fecha precisa" },
          { k: "Noticias en el archivo", v: String(cron.total) },
          { k: "Países implicados", v: a.paisCodes.map(nombrePais).join(", ") || "—" },
          { k: "Precisión temporal", v: a.precisionTemporal ?? "—" },
          ...(geo ? metaGeografia(geo) : []),
        ],
        enlaces,
        cables: cron.lista,
        vive: "Registro de acontecimientos (fnt:acontecimientos)",
        total: cron.total,
        ...(geo ? { geografia: geo } : {}),
      };
    } catch {
      return { ok: false, error: "El registro de acontecimientos no responde" };
    }
  }

  // ── NOTICIA / CABLE (una fuente de información del archivo) ──
  if (tipo === "noticia") {
    try {
      const n = await db.newsItem.findUnique({
        where: { id: clave },
        select: {
          id: true,
          title: true,
          summary: true,
          source: true,
          publishedAt: true,
          conflictTag: true,
          sourceCountry: true,
        },
      });
      // v474.0 EL ARCHIVO QUE NUNCA CALLA — si la clave no está en la tabla
      // (cables vivos: clave = base64 de la URL), la ficha sale del mismo
      // archivo que /lectura. Nada se inventa: solo lo que el medio publicó.
      if (!n) {
        const { buscarNota } = await import("@/lib/portada/notas");
        const nota = await buscarNota(clave);
        if (!nota) return { ok: false, error: "Cable no encontrado en el archivo" };
        const relVivo = nota.conflicto
          ? await cablesRecientes({ conflictTag: nota.conflicto }, nota.id)
          : { lista: [], total: 0 };
        return {
          ok: true,
          entidad: { id: idEntidad("noticia", nota.id), tipo, nombre: nota.titulo },
          descripcion: nota.resumen || "Cable del archivo sin resumen — entra y lee la pieza completa.",
          meta: [
            { k: "Fuente", v: nota.fuente },
            { k: "Publicada", v: new Date(nota.fecha).toISOString().slice(0, 16).replace("T", " ") },
            ...(nota.conflicto ? [{ k: "Conflicto", v: nota.conflicto.toUpperCase() }] : []),
          ],
          enlaces: [],
          cables: relVivo.lista,
          vive: "Cable vivo de los medios de la casa (fnt:cables)",
        };
      }
      const rel = n.conflictTag
        ? await cablesRecientes({ conflictTag: n.conflictTag }, n.id)
        : { lista: [], total: 0 };
      return {
        ok: true,
        entidad: { id: idEntidad("noticia", n.id), tipo, nombre: n.title },
        descripcion: n.summary || "Cable del archivo sin resumen — entra y lee la pieza completa.",
        meta: [
          { k: "Fuente", v: n.source },
          { k: "Publicada", v: new Date(n.publishedAt).toISOString().slice(0, 16).replace("T", " ") },
          ...(n.conflictTag ? [{ k: "Conflicto", v: n.conflictTag.toUpperCase() }] : []),
          ...(n.sourceCountry ? [{ k: "País", v: nombrePais(n.sourceCountry) }] : []),
        ],
        enlaces: enlacesDeCable(n),
        cables: rel.lista,
        vive: "Archivo de cables (fnt:cables)",
      };
    } catch {
      return { ok: false, error: "El archivo de cables no responde" };
    }
  }

  // ── FUENTE (medio) ──
  if (tipo === "fuente") {
    if (!clave.startsWith("med-")) return { ok: false, error: "Fuente desconocida" };
    try {
      const medios = await db.newsItem.findMany({
        distinct: ["source"],
        select: { source: true },
        take: 800,
      });
      const { normalizar } = await import("./tipos");
      const nombre = medios
        .map((m) => m.source)
        .find((s) => normalizar(s).replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 48) === clave.slice(4));
      if (!nombre) return { ok: false, error: "Medio no encontrado en el archivo" };
      const { lista, total } = await cablesRecientes({ source: nombre });
      return {
        ok: true,
        entidad: { id: idEntidad("fuente", clave), tipo, nombre },
        descripcion: `Medio real que firma cables del archivo de Vanguard (${total} piezas con su sello).`,
        meta: [{ k: "Cables en archivo", v: String(total) }],
        enlaces: [
          {
            etiqueta: `BUSCAR «${nombre}» ▸`,
            ruta: `/nucleo?q=${encodeURIComponent(nombre)}`,
            motivo: "Todos sus cables en la búsqueda global",
            tipoRelacion: "fuente_de",
          },
          {
            etiqueta: "LA SALA EN VIVO ▸",
            ruta: "/en-vivo",
            motivo: "La última hora con el sello de credibilidad de cada fuente",
            tipoRelacion: "pertenece_a",
          },
        ],
        cables: lista,
        vive: "Archivo de cables · campo source (fnt:fuentes)",
        total,
      };
    } catch {
      return { ok: false, error: "El archivo de cables no responde" };
    }
  }

  // ── DOCUMENTO (exp- | osc- | aud-) ──
  if (tipo === "documento") {
    if (clave.startsWith("exp-")) {
      const e = EXPEDIENTES.find((x) => x.id === clave.slice(4));
      if (!e) return { ok: false, error: "Expediente no encontrado" };
      return {
        ok: true,
        entidad: { id: idEntidad("documento", clave), tipo, nombre: e.titulo },
        descripcion: `Expediente del ARCHIVO SECRETO de Vanguard, firmado por ${e.agencia}.`,
        meta: [
          { k: "Agencia", v: e.agencia },
          { k: "Año", v: String(e.year) },
          { k: "Rareza", v: e.rareza },
          { k: "Categoría", v: e.cat },
        ],
        enlaces: [
          {
            etiqueta: "ABRIR EL ARCHIVO SECRETO ▸",
            ruta: "/",
            motivo: "El expediente se lee en la Casa SPA · sección EXPEDIENTES",
            tipoRelacion: "documenta",
          },
        ],
        vive: "Catálogo editorial (fnt:documentos)",
      };
    }
    if (clave.startsWith("osc-")) {
      const c = clave.slice(4);
      const x =
        TEORIAS.find((t) => t.id === c) ??
        ARMAS.find((a) => a.id === c) ??
        CIVILIZACIONES.find((s) => s.id === c) ??
        DOCS.find((d) => d.id === c);
      if (!x) return { ok: false, error: "Documento de la oscura no encontrado" };
      return {
        ok: true,
        entidad: { id: idEntidad("documento", clave), tipo, nombre: x.titulo },
        descripcion: `Pieza de ALEJANDRÍA OSCURA · fuente: ${x.fuente}.`,
        meta: [{ k: "Fuente declarada", v: x.fuente }],
        enlaces: [
          {
            etiqueta: "ENTRAR A LA ALEJANDRÍA OSCURA ▸",
            ruta: "/",
            motivo: "La pieza se lee en la Casa SPA · sección OSCURA",
            tipoRelacion: "documenta",
          },
        ],
        vive: "Catálogo editorial (fnt:documentos)",
      };
    }
    if (clave.startsWith("aud-")) {
      try {
        const a = await db.audioComandante.findUnique({ where: { id: clave.slice(4) } });
        if (!a) return { ok: false, error: "Audio no encontrado en el muro" };
        return {
          ok: true,
          entidad: { id: idEntidad("documento", clave), tipo, nombre: a.titulo },
          descripcion: `Audio mandado a Vanguard por ${a.autor} desde la emisora de la casa.`,
          meta: [
            { k: "Autor", v: a.autor },
            { k: "Duración", v: `${a.duracion}s` },
            { k: "Recibido", v: a.createdAt.toISOString().slice(0, 16).replace("T", " ") },
          ],
          enlaces: [
            {
              etiqueta: "ESCUCHAR EL AUDIO ▸",
              ruta: `/api/media/${a.mediaId}`,
              motivo: "Los bytes del audio, servidos por la casa",
              tipoRelacion: "fuente_de",
            },
            {
              etiqueta: "LA EMISORA ▸",
              ruta: "/audios",
              motivo: "El muro donde vive con el resto de audios",
              tipoRelacion: "pertenece_a",
            },
          ],
          vive: "Muro de la emisora (fnt:audios)",
        };
      } catch {
        return { ok: false, error: "El muro de audios no responde" };
      }
    }
    return { ok: false, error: "Documento desconocido" };
  }

  // ── ANÁLISIS (verdad cruda) ──
  if (tipo === "analisis") {
    try {
      const v = await db.newsVerify.findUnique({ where: { id: clave } });
      if (!v) return { ok: false, error: "Análisis no encontrado" };
      return {
        ok: true,
        entidad: { id: idEntidad("analisis", v.id), tipo, nombre: v.headline },
        descripcion: `Titular puesto a prueba en LA VERDAD CRUDA: la comunidad vota si es real, falsa o dudosa.`,
        meta: [
          { k: "Fuente", v: v.source },
          { k: "Veredicto", v: v.resolved ? v.truth || "sin resolver" : "en votación" },
        ],
        enlaces: [
          {
            etiqueta: "ENTRAR A LA VERDAD CRUDA ▸",
            ruta: "/",
            motivo: "El análisis se debate en la Casa SPA",
            tipoRelacion: "analizado_en",
          },
          {
            etiqueta: "LA SALA EN VIVO ▸",
            ruta: "/en-vivo",
            motivo: "Compara con la última hora real",
            tipoRelacion: "pertenece_a",
          },
        ],
        vive: "La verdad cruda (fnt:verificaciones)",
      };
    } catch {
      return { ok: false, error: "La verdad cruda no responde" };
    }
  }

  // ── PUNTO DEL FRENTE (v225 EL FRENTE: una ciudad de la sala OSINT) ──
  // Coordenadas SOLO las documentadas en las salas de guerra de la
  // casa (v129), proyectadas por el cartógrafo (v220) — jamás
  // inventadas. La fuente OSINT se CITA, no se copia.
  if (tipo === "punto") {
    const p = puntoPorClave(clave);
    if (!p) {
      return { ok: false, error: "Punto del frente no encontrado en la geografía documentada de la casa" };
    }
    const geo = geografiaDeTeatro(p.teatro);
    const enlaces: EnlaceContextual[] = [
      {
        etiqueta: "LA FICHA DEL TEATRO ▸",
        ruta: `/conflicto/${p.teatro}`,
        motivo: `El teatro ${p.teatroNombre} entero, con sus cables reales`,
        tipoRelacion: "pertenece_a",
      },
    ];
    if (p.salaGuerra) {
      enlaces.push({
        etiqueta: "EL MAPA DEL FRENTE ▸",
        ruta: "/ver-guerra",
        motivo: `La sala de guerra «${p.salaGuerra}» donde este punto vive en el mapa (estimación OSINT — NO cartografía oficial)`,
        tipoRelacion: "visible_en",
      });
    }
    enlaces.push({
      etiqueta: "VER EN EL MUNDO 3D ▸",
      ruta: `/mundo?teatro=${p.teatro}`,
      motivo: "El teatro encendido en el planeta",
      tipoRelacion: "visible_en",
    });
    const slugAcon = slugAcontecimientoDeTeatro(p.teatro);
    if (slugAcon) {
      enlaces.push({
        etiqueta: "EL ACONTECIMIENTO ▸",
        ruta: `/nucleo?id=${idAcontecimiento(slugAcon)}`,
        motivo: "El hecho real que reúne los cables de este frente",
        tipoRelacion: "pertenece_a",
      });
    }
    for (const iso of paisesDeTeatro(p.teatro).slice(0, 3)) {
      enlaces.push({
        etiqueta: `FICHA DE ${nombrePais(iso).toUpperCase()} ▸`,
        ruta: `/nucleo?id=${idEntidad("pais", iso)}`,
        motivo: "País parte directa de este frente",
        tipoRelacion: "implica_pais",
      });
    }
    return {
      ok: true,
      entidad: { id: idEntidad("punto", p.clave), tipo, nombre: p.nombre },
      descripcion: `Punto del frente del teatro ${p.teatroNombre}: «${p.nombre}» con estado «${p.estado}» según el corte editorial de la sala de guerra de la casa${p.nota ? ` — ${p.nota}` : ""}.`,
      meta: [
        { k: "Estado", v: p.estado.toUpperCase() },
        { k: "Teatro", v: `${p.teatroNombre} (${p.teatro})` },
        { k: "Coordenadas documentadas", v: `${p.lat.toFixed(2)}°, ${p.lng.toFixed(2)}°` },
        ...(p.salaGuerra ? [{ k: "Sala de guerra", v: p.salaGuerra }] : []),
        ...(p.fuenteDatos ? [{ k: "Fuente del mapa", v: p.fuenteDatos }] : []),
        ...(p.nota ? [{ k: "Nota de la sala", v: p.nota }] : []),
        { k: "Precisión del mapa", v: geo.precision },
      ],
      enlaces,
      vive: "Salas de guerra de la casa (fnt:teatros · v129/v220)",
      puntoGeografia: {
        nombre: p.nombre,
        lat: p.lat,
        lng: p.lng,
        estado: p.estado,
        nota: p.nota,
        salaGuerra: p.salaGuerra,
        fuenteDatos: p.fuenteDatos,
        precision: geo.precision,
      },
    };
  }

  // ── MAPA / SIMULACIÓN (la cara de un módulo) ──
  if (tipo === "mapa" || tipo === "simulacion") {
    const mod =
      MODULOS_NUCLEO.find((m) => m.idEntidadComo === idRaw) ?? moduloPorId(`mod:${clave}`);
    if (!mod) return { ok: false, error: `Módulo no registrado: ${clave}` };
    return {
      ok: true,
      entidad: { id: idEntidad(tipo, clave), tipo, nombre: mod.nombre },
      descripcion: mod.descripcion,
      meta: [
        { k: "Categoría", v: mod.categoria },
        { k: "Estado", v: mod.estado },
        { k: "Permiso", v: mod.permiso },
        { k: "Ruta", v: mod.ruta },
      ],
      enlaces: enlacesDeModulo(mod),
      modulo: mod,
      vive: `Censo de módulos (${mod.id})`,
    };
  }

  return { ok: false, error: "Tipo de entidad sin ficha" };
}
