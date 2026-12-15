import { CONCEPTOS as CONCEPTOS_GLOBALES } from "@/lib/conocimiento/indice";
import { buscarLingua } from "@/lib/lingua/servidor"; // v420.0
import { PUBLICACIONES as PUBLICACIONES_CIENCIA, TIPO_INFO as TIPO_INFO_CIENCIA } from "@/lib/ciencia/indice"; // v420.0
const ETIQUETA_TIPO_CIENCIA: Record<string, string> = {
  articulo: TIPO_INFO_CIENCIA.articulo.etiqueta,
  preprint: TIPO_INFO_CIENCIA.preprint.etiqueta,
  revision: TIPO_INFO_CIENCIA.revision.etiqueta,
  divulgacion: TIPO_INFO_CIENCIA.divulgacion.etiqueta,
};
import { ARTICULOS as ARTICULOS_ENCICLOPEDIA, categoriaDe as categoriaEnciclopedia } from "@/lib/enciclopedia/indice"; // v417.0
// ============================================================
// v218.0 EL NÚCLEO — BÚSQUEDA GLOBAL (server-only)
// v221.0 LA LUPA — la búsqueda entiende la pregunta:
//   · la parte en TÉRMINOS («ukraine drones» ya encuentra)
//   · PUNTÚA cada candidato: frase exacta > todos los términos >
//     algunos términos — y ordena lo mejor primero
//   · los CABLES se escanean en memoria con la normalización de
//     la casa: «artico» encuentra «ártico» (el LIKE de SQLite no
//     normaliza tildes — bug real verificado contra el archivo)
//   · los FRENTES de la sala de guerra (v220 EL CARTÓGRAFO) son
//     buscables: «bajmut» lleva al mapa, con su fuente OSINT citada
//   · filtro honesto por tipo de entidad (&tipo=noticia)
// Una pregunta → todos los proveedores públicos de la casa
// contestan EN PARALELO bajo el mismo contrato (ProveedorBusqueda).
//
// LEYES QUE CUMPLE (mandato del Dueño):
//   · «consulte únicamente las fuentes de datos disponibles y
//     autorizadas» — cada proveedor declara su fuente y la guarda
//     de frontera (esFuentePublica) lo admite o lo revienta.
//   · «No expongas información privada» — las fuentes privadas
//     (fnt:cuentas, fnt:jugadores, fnt:telemetría, fnt:conversación)
//     NO tienen proveedor: no existen para la búsqueda.
//   · «No generes datos ficticios» — todo resultado sale de la BD
//     real o de un catálogo real de la casa; si un proveedor
//     falla, se reporta como fallo, jamás se inventa.
// ============================================================

import { db } from "@/lib/db";
import { sanitizarLinea } from "@/lib/fortaleza";
import { TEATROS } from "@/lib/teatros";
import { PAISES_ATLAS } from "@/lib/atlas-data";
import { EXPEDIENTES } from "@/lib/expedientes-datos";
import { TEORIAS, ARMAS, CIVILIZACIONES, DOCS } from "@/lib/oscura-data";
import { MODULOS_NUCLEO } from "./registro";
import { puntosDelNucleo } from "./puntos";
import {
  FUENTES_PUBLICAS,
  esFuentePublica,
  type FuenteNucleo,
  type ProveedorBusqueda,
  type ResultadoNucleo,
} from "./fuentes";
import { idEntidad, normalizar, type TipoEntidad } from "./tipos";
// v476.6 VN-3 MEDICIÓN — el anillo vivo de la casa (sin PII).
import { anotar } from "@/lib/sistema/actividad";
import { obtenerNotas, type Nota } from "@/lib/portada/notas";
// v476.4 T1 LA CAMA DE DATOS — los cuatro catálogos locales que faltaban en
// la asamblea (antes declaraban fallo:true sin haber sido consultados).
import { INDICADORES } from "./indicadores";
import { ESCUCHAS_FUENTES } from "@/lib/espia";
import { CATALOGO_INFRA } from "@/lib/infraestructura/catalogo";
import { ZONAS_MUNDOS } from "@/lib/mundos-vivos/zonas";

// v474.0 EL ARCHIVO QUE NUNCA CALLA — respaldo del proveedor de cables: el
// mismo archivo vivo que /lectura y /cronica (cable de los medios de la casa
// + respaldo BD). Memo de 60 s: una búsqueda no puede costar diez RSS.
let archivoMemo: { t: number; notas: Nota[] } = { t: 0, notas: [] };
async function archivoCables(): Promise<Nota[]> {
  const ahora = Date.now();
  if (ahora - archivoMemo.t < 60_000) return archivoMemo.notas;
  try {
    const notas = await obtenerNotas();
    archivoMemo = { t: ahora, notas };
    return notas;
  } catch {
    return archivoMemo.notas;
  }
}

// v474.0 ECONOMÍA — estudios públicos vivos (Crossref + arXiv). Público, sin
// clave, con citación honesta: cada resultado sale con su DOI o su arXiv.
// Si la red o el proveedor calla, devuelven [] y la búsqueda sigue: jamás se
// inventa un estudio ni se finge una conexión.
async function estudiosPublicos(q: string): Promise<ResultadoNucleo[]> {
  const salida: ResultadoNucleo[] = [];
  try {
    const r = await fetch(
      `https://api.crossref.org/works?query=${encodeURIComponent(q)}&rows=3&select=title,author,issued,DOI,publisher`,
      { signal: AbortSignal.timeout(4000) }
    );
    if (r.ok) {
      const j = (await r.json()) as {
        message?: { items?: Array<{ title?: string[]; author?: Array<{ given?: string; family?: string }>; issued?: { "date-parts"?: number[][] }; DOI?: string; publisher?: string }> };
      };
      for (const it of j.message?.items ?? []) {
        const titulo = it.title?.[0];
        if (!titulo || !it.DOI) continue;
        const autores = (it.author ?? [])
          .slice(0, 3)
          .map((a) => [a.given, a.family].filter(Boolean).join(" "))
          .join(", ");
        const anio = it.issued?.["date-parts"]?.[0]?.[0];
        salida.push({
          entidad: { id: idEntidad("documento", `doi-${it.DOI}`), tipo: "documento", nombre: titulo },
          titulo,
          subtitulo: `Crossref · ${it.publisher ?? "editorial"}${anio ? ` · ${anio}` : ""}${autores ? ` · ${autores}` : ""}`,
          ruta: `https://doi.org/${it.DOI}`,
          origen: "fnt:ciencia",
        });
      }
    }
  } catch {
    // Crossref calla: el índice curado responde solo
  }
  try {
    const r = await fetch(
      `https://export.arxiv.org/api/query?search_query=all:${encodeURIComponent(q)}&max_results=3`,
      { signal: AbortSignal.timeout(4000) }
    );
    if (r.ok) {
      const xml = await r.text();
      // troceo tolerante de <entry>…</entry> sin librerías (el runtime no tiene DOMParser)
      for (const entrada of xml.split("<entry>").slice(1, 4)) {
        const id = (entrada.match(/<id>([^<]+)<\/id>/) ?? [])[1]?.trim();
        const titulo = (entrada.match(/<title>([^<]+)<\/title>/) ?? [])[1]?.trim().replace(/\s+/g, " ");
        const publicado = (entrada.match(/<published>([^<]+)<\/published>/) ?? [])[1]?.trim().slice(0, 10);
        const autor = (entrada.match(/<name>([^<]+)<\/name>/) ?? [])[1]?.trim();
        if (!id || !titulo) continue;
        salida.push({
          entidad: { id: idEntidad("documento", `arxiv-${id.split("/").pop()}`), tipo: "documento", nombre: titulo },
          titulo,
          subtitulo: `arXiv${publicado ? ` · ${publicado}` : ""}${autor ? ` · ${autor}` : ""}`,
          ruta: id,
          origen: "fnt:ciencia",
        });
      }
    }
  } catch {
    // arXiv calla: el índice curado responde solo
  }
  return salida;
}

// ── LA LUPA: partir la pregunta y puntuar candidatos ────────

/** Los términos de la pregunta (≥ 2 letras; q ya llega normalizado). */
function terminosDe(q: string): string[] {
  return q.split(/\s+/).filter((t) => t.length >= 2);
}

/** Puntos con los que un texto responde a la pregunta. 0 = no pinta.
 *  el texto ES la frase          → 180 (match exacto)
 *  frase completa presente       → 120 (la pregunta textual)
 *  todos los términos            → 40 + 6 por término
 *  solo algunos términos         → 8 por término acertado
 * El orden canónico entre fuentes (ORDEN_ORIGEN) no cambia: esto
 * ordena DENTRO de cada fuente, nunca entre fuentes. */
function puntua(texto: string, frase: string, terminos: string[]): number {
  const t = normalizar(texto);
  if (!t) return 0;
  if (frase && t.includes(frase)) return t === frase ? 180 : 120;
  if (terminos.length === 0) return 0;
  const aciertos = terminos.filter((x) => t.includes(x)).length;
  if (aciertos === 0) return 0;
  return aciertos === terminos.length ? 40 + 6 * aciertos : 8 * aciertos;
}

/** Ordena por puntos (empate = orden de inserción, estable) y recorta. */
function mejores<T>(candidatos: { cosa: T; puntos: number }[], limite: number): T[] {
  return candidatos
    .sort((a, b) => b.puntos - a.puntos)
    .slice(0, limite)
    .map((c) => c.cosa);
}

// ── helpers ─────────────────────────────────────────────────

/** slug estable para nombres de medios: «Reuters» → reuters */
function slugMedio(s: string): string {
  return normalizar(s)
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48);
}

/** Lookup por id — jamás índices posicionales (el censo puede reordenarse). */
function fuentePublica(id: string): FuenteNucleo {
  const f = FUENTES_PUBLICAS.find((x) => x.id === id);
  if (!f) throw new Error(`fuente pública no declarada: ${id}`);
  return f;
}

// ── LOS PROVEEDORES PÚBLICOS (uno por fuente autorizada) ────

const PROVEEDORES: ProveedorBusqueda[] = [
  {
    fuente: fuentePublica("fnt:conocimiento"),
    // v417.0 · UN solo proveedor por fuente (porOrigen se indexa por fuente):
    // expedientes breves + artículos de la Enciclopedia, mezclados por puntos.
    // Del artículo se puntúan título (doble), bajada y palabras clave; el cuerpo
    // largo lo busca /conocimiento/enciclopedia/buscar.
    async buscar(q, limite) {
      const terms = terminosDe(q);
      const conceptos = CONCEPTOS_GLOBALES.map(c => ({cosa:{
        entidad:{id:idEntidad("documento",`conocimiento-${c.id}`),tipo:"documento" as const,nombre:c.titulo},
        titulo:c.titulo,subtitulo:`CONOCIMIENTO GLOBAL · ${c.area} · ${c.fuentes.length} fuentes`,
        ruta:`/conocimiento/tema/${c.id}`,origen:"fnt:conocimiento",
      } as ResultadoNucleo,puntos:puntua(`${c.titulo} ${c.resumen} ${c.mecanismo} ${c.contexto}`,q,terms)}));
      const articulos = ARTICULOS_ENCICLOPEDIA.map(a => ({cosa:{
        entidad:{id:idEntidad("documento",`enciclopedia-${a.slug}`),tipo:"documento" as const,nombre:a.titulo},
        titulo:a.titulo,subtitulo:`ENCICLOPEDIA · ${categoriaEnciclopedia(a.categoria)?.nombre ?? a.categoria} · ${a.fuentes.length} fuentes · revisado ${a.actualizado}`,
        ruta:`/conocimiento/enciclopedia/${a.slug}`,origen:"fnt:conocimiento",
      } as ResultadoNucleo,puntos:puntua(`${a.titulo} ${a.titulo} ${a.bajada} ${a.palabrasClave.join(" ")}`,q,terms)}));
      return mejores([...articulos, ...conceptos].filter(c=>c.puntos>0),limite);
    },
  },
  // v420.0 VANGUARD LINGUA — lenguas, familias y dialectos (Glottolog); el
  // tipo de languoide va en el subtítulo para no confundir lengua y dialecto.
  {
    fuente: fuentePublica("fnt:lingua"),
    async buscar(q, limite) {
      return buscarLingua(q, Math.min(limite, 8)).map((r) => ({
        entidad: { id: idEntidad("documento", `lingua-${r.id}`), tipo: "documento" as const, nombre: r.nombre },
        titulo: r.nombre,
        subtitulo: `LINGUA · ${r.tipo === "familia" ? "FAMILIA O RAMA" : r.tipo === "dialecto" ? "DIALECTO" : "LENGUA"} · ${r.detalle}`,
        ruta: r.tipo === "familia" ? `/lingua/familias/${r.id}` : `/lingua/idioma/${r.id}`,
        origen: "fnt:lingua",
      }));
    },
  },
  {
    fuente: fuentePublica("fnt:ciencia"),
    // v421.9 SCIENCE FRONTIER — artículos del índice científico. Se puntúa el
    // título (doble), los autores y la idea; la búsqueda fina (disciplina, tipo,
    // nivel) vive en /ciencia/buscar.
    // v474.0 ECONOMÍA — Crossref + arXiv VIVOS en la búsqueda (públicos, sin
    // clave, citados con su DOI/arXiv). Si los estudios del mundo no responden,
    // el índice curado de la casa sigue respondiendo solo: nada se rompe.
    async buscar(q, limite) {
      const terms = terminosDe(q);
      const curados = PUBLICACIONES_CIENCIA.map((p) => ({
        cosa: {
          entidad: { id: idEntidad("documento", `ciencia-${p.id}`), tipo: "documento" as const, nombre: p.titulo },
          titulo: p.titulo,
          subtitulo: `${p.medio} · ${p.anio} · ${ETIQUETA_TIPO_CIENCIA[p.tipo]} · ${p.nivelEtiqueta}`,
          ruta: `/ciencia/publicacion/${p.id}`,
          origen: "fnt:ciencia",
        } as ResultadoNucleo,
        puntos: puntua(`${p.titulo} ${p.tituloOriginal} ${p.autores.map((a) => a.nombre).join(" ")} ${p.lectura} ${p.medio}`, q, terms),
      }));
      const vivos = (await estudiosPublicos(q)).map((e) => ({
        cosa: e,
        puntos: puntua(`${e.titulo} ${e.subtitulo ?? ""}`, q, terms),
      }));
      return mejores(
        [...curados, ...vivos].filter((c) => c.puntos > 0),
        limite
      );
    },
  },
  // 1. MÓDULOS — la navegación primero: aterrizarte en la puerta correcta
  {
    fuente: fuentePublica("fnt:modulos"),
    async buscar(q, limite) {
      const terminos = terminosDe(q);
      return mejores(
        MODULOS_NUCLEO.map((m) => ({
          cosa: m,
          puntos: puntua(`${m.nombre} ${m.lema} ${m.descripcion} ${m.alias} ${m.ruta}`, q, terminos),
        })).filter((c) => c.puntos > 0),
        limite
      ).map((m) => ({
        moduloId: m.id,
        titulo: m.nombre,
        subtitulo: `${m.lema} — ${m.ruta}`,
        ruta: m.ruta,
        origen: "fnt:modulos",
      }));
    },
  },
  // 2. TEATROS — las regiones de guerra con página propia, más SUS
  //    FRENTES (v221): las ciudades que la sala de guerra (v129)
  //    documenta se vuelven buscables y llevan al mapa. La fuente
  //    OSINT se CITA en el subtítulo — procedencia a la vista.
  {
    fuente: fuentePublica("fnt:teatros"),
    async buscar(q, limite) {
      const terminos = terminosDe(q);
      const candidatos: { cosa: ResultadoNucleo; puntos: number }[] = [];
      for (const [slug, t] of Object.entries(TEATROS)) {
        const pTeatro = puntua(`${slug} ${t.nombre} ${t.resumen}`, q, terminos);
        if (pTeatro > 0) {
          candidatos.push({
            cosa: {
              entidad: { id: idEntidad("region", slug), tipo: "region" as const, nombre: t.nombre },
              titulo: `Teatro: ${t.nombre}`,
              subtitulo: t.resumen,
              ruta: `/conflicto/${slug}`,
              origen: "fnt:teatros",
            },
            puntos: pTeatro,
          });
        }
        // frentes documentados del teatro (geografía v220: cero
        // coordenadas inventadas — solo se proyecta la sala de la casa).
        // v225 EL FRENTE: cada punto es una ENTIDAD vg:punto con ficha
        // propia — la búsqueda lleva a la FICHA, y la ficha al mapa.
        for (const punto of puntosDelNucleo().filter((p) => p.teatro === slug)) {
          const p = puntua(`${punto.nombre} ${punto.estado}`, q, terminos);
          if (p > 0) {
            candidatos.push({
              cosa: {
                entidad: {
                  id: idEntidad("punto", punto.clave),
                  tipo: "punto" as const,
                  nombre: punto.nombre,
                },
                titulo: `Frente: ${punto.nombre} — ${punto.estado}`,
                subtitulo: `Punto del frente del teatro ${t.nombre} · mapa OSINT · fuente: ${punto.fuenteDatos ?? "sala de guerra de la casa"}`,
                ruta: `/nucleo?id=${encodeURIComponent(idEntidad("punto", punto.clave))}`,
                origen: "fnt:teatros",
              },
              puntos: p,
            });
          }
        }
      }
      return mejores(candidatos, limite);
    },
  },
  // 3. PAÍSES — el atlas de naciones
  {
    fuente: fuentePublica("fnt:atlas"),
    async buscar(q, limite) {
      const terminos = terminosDe(q);
      return mejores(
        PAISES_ATLAS.map((p) => ({
          cosa: p,
          puntos: puntua(`${p.nombre} ${p.capital} ${p.lider} ${p.gobierno}`, q, terminos),
        })).filter((c) => c.puntos > 0),
        limite
      ).map((p) => ({
        entidad: { id: idEntidad("pais", p.id), tipo: "pais" as const, nombre: p.nombre },
        titulo: p.nombre,
        subtitulo: `${p.capital} · ${p.gobierno}`,
        ruta: `/nucleo?id=${idEntidad("pais", p.id)}`,
        origen: "fnt:atlas",
      }));
    },
  },
  // 4. CABLES — el archivo real (BD), escaneado EN MEMORIA
  //    (v221 LA LUPA: normalizar() de la casa sobre título+resumen —
  //    «artico» encuentra «ártico», cosa que el LIKE de SQLite no hace;
  //    multi-término: los que citan TODOS los términos quedan arriba;
  //    y EL TÍTULO MANDA: el título puntúa doble frente al resumen —
  //    un cable que cita la pregunta en su titular es más relevante
  //    que uno que la menciona de pasada; a igualdad, el más reciente).
  {
    fuente: fuentePublica("fnt:cables"),
    async buscar(q, limite) {
      const terminos = terminosDe(q);
      let filas: {
        id: string;
        title: string;
        summary: string | null;
        source: string;
        publishedAt: Date | string | number;
        conflictTag: string | null;
      }[] = [];
      try {
        filas = await db.newsItem.findMany({
          orderBy: { publishedAt: "desc" },
          select: {
            id: true,
            title: true,
            summary: true,
            source: true,
            publishedAt: true,
            conflictTag: true,
          },
        });
      } catch {
        filas = []; // el archivo puede callar: abajo está el respaldo vivo
      }
      const deFilas = filas
        .map((n) => ({
          cosa: n,
          puntos:
            puntua(n.title, q, terminos) * 2 +
            puntua(n.summary ?? "", q, terminos),
        }))
        .filter((c) => c.puntos > 0);

      // v474.0 EL ARCHIVO QUE NUNCA CALLA — si la tabla no responde (o sus
      // filas no puntuaron), la búsqueda respira del MISMO archivo que
      // alimenta /lectura y /cronica: cable vivo de los medios de la casa.
      // Nada se inventa: son títulos y resúmenes que el medio publicó.
      let candidatos = deFilas;
      if (candidatos.length === 0) {
        const notas = await archivoCables();
        candidatos = notas
          .map((n) => ({
            cosa: {
              id: n.id,
              title: n.titulo,
              summary: n.resumen,
              source: n.fuente,
              publishedAt: n.fecha,
              conflictTag: n.conflicto,
            },
            puntos:
              puntua(n.titulo, q, terminos) * 2 +
              puntua(n.resumen, q, terminos),
          }))
          .filter((c) => c.puntos > 0);
      }

      return mejores(candidatos, limite).map((n) => ({
        entidad: { id: idEntidad("noticia", n.id), tipo: "noticia" as const, nombre: n.title },
        titulo: n.title,
        subtitulo: `${n.source}${n.conflictTag ? ` · ${n.conflictTag.toUpperCase()}` : ""}`,
        ruta: `/noticia/${n.id}`,
        fecha: new Date(n.publishedAt).toISOString(),
        origen: "fnt:cables",
      }));
    },
  },
  // 5. ACONTECIMIENTOS — los hechos reales que reúnen varias noticias
  //    (tabla Acontecimiento; LA LUPA puntuó también aquí: frase >
  //    todos los términos > algunos — «invasion rusa» sigue hallando
  //    «Invasión rusa» y ahora «rusa ucrania» también lo encuentra).
  {
    fuente: fuentePublica("fnt:acontecimientos"),
    async buscar(q, limite) {
      const terminos = terminosDe(q);
      const filas = await db.acontecimiento.findMany({
        select: { id: true, slug: true, titulo: true, resumen: true, estado: true, teatroTag: true, ocurridoDesde: true, busca: true },
      });
      return mejores(
        filas
          .map((a) => ({
            cosa: a,
            // el título manda (v221): doble peso frente al resumen
            puntos:
              puntua(a.titulo, q, terminos) * 2 +
              puntua(`${a.resumen} ${a.busca}`, q, terminos),
          }))
          .filter((c) => c.puntos > 0),
        limite
      ).map((a) => ({
        entidad: { id: a.id, tipo: "acontecimiento" as const, nombre: a.titulo },
        titulo: `Acontecimiento: ${a.titulo}`,
        subtitulo: `${a.estado.toUpperCase()} · desde ${a.ocurridoDesde?.toISOString().slice(0, 10) ?? "fecha sin precisión"}${a.teatroTag ? ` · teatro ${a.teatroTag}` : ""}`,
        ruta: `/nucleo?id=${encodeURIComponent(a.id)}`,
        fecha: a.ocurridoDesde?.toISOString(),
        origen: "fnt:acontecimientos",
      }));
    },
  },
  // 6. DOCUMENTOS — expedientes + alejandría oscura (catálogos reales),
  //    ambos catálogos compiten por puntos en una sola cola.
  {
    fuente: fuentePublica("fnt:documentos"),
    async buscar(q, limite) {
      const terminos = terminosDe(q);
      const candidatos: { cosa: ResultadoNucleo; puntos: number }[] = [];
      for (const e of EXPEDIENTES) {
        const p = puntua(`${e.titulo} ${e.agencia} ${e.cat} ${e.rareza}`, q, terminos);
        if (p > 0) {
          candidatos.push({
            cosa: {
              entidad: { id: idEntidad("documento", `exp-${e.id}`), tipo: "documento" as const, nombre: e.titulo },
              titulo: e.titulo,
              subtitulo: `ARCHIVO SECRETO · ${e.agencia} · ${e.year} · ${e.rareza}`,
              ruta: `/nucleo?id=${idEntidad("documento", `exp-${e.id}`)}`,
              origen: "fnt:documentos",
            },
            puntos: p,
          });
        }
      }
      const oscura = [
        ...TEORIAS.map((x) => ({ id: x.id, titulo: x.titulo, fuente: x.fuente, sala: "TEORÍAS" })),
        ...ARMAS.map((x) => ({ id: x.id, titulo: x.titulo, fuente: x.fuente, sala: "ARMAS" })),
        ...CIVILIZACIONES.map((x) => ({ id: x.id, titulo: x.titulo, fuente: x.fuente, sala: "CIVILIZACIONES" })),
        ...DOCS.map((x) => ({ id: x.id, titulo: x.titulo, fuente: x.fuente, sala: "DOCUMENTOS" })),
      ];
      for (const x of oscura) {
        const p = puntua(`${x.titulo} ${x.fuente}`, q, terminos);
        if (p > 0) {
          candidatos.push({
            cosa: {
              entidad: { id: idEntidad("documento", `osc-${x.id}`), tipo: "documento" as const, nombre: x.titulo },
              titulo: x.titulo,
              subtitulo: `ALEJANDRÍA OSCURA · ${x.sala} · ${x.fuente}`,
              ruta: `/nucleo?id=${idEntidad("documento", `osc-${x.id}`)}`,
              origen: "fnt:documentos",
            },
            puntos: p,
          });
        }
      }
      return mejores(candidatos, limite);
    },
  },
  // 7. ANÁLISIS — la verdad cruda (verificaciones de la comunidad),
  //    escaneo en memoria con la normalización de la casa.
  {
    fuente: fuentePublica("fnt:verificaciones"),
    async buscar(q, limite) {
      const terminos = terminosDe(q);
      const filas = await db.newsVerify.findMany({
        orderBy: { createdAt: "desc" },
        select: { id: true, headline: true, source: true, truth: true, resolved: true },
      });
      return mejores(
        filas
          .map((v) => ({
            cosa: v,
            puntos: puntua(`${v.headline} ${v.source}`, q, terminos),
          }))
          .filter((c) => c.puntos > 0),
        limite
      ).map((v) => ({
        entidad: { id: idEntidad("analisis", v.id), tipo: "analisis" as const, nombre: v.headline },
        titulo: v.headline,
        subtitulo: `VERDAD CRUDA · ${v.resolved ? `veredicto: ${v.truth || "sin resolver"}` : "en votación"} · ${v.source}`,
        ruta: `/nucleo?id=${idEntidad("analisis", v.id)}`,
        fecha: undefined,
        origen: "fnt:verificaciones",
      }));
    },
  },
  // 8. AUDIOS — el muro de la emisora (contenido público de la comunidad)
  {
    fuente: fuentePublica("fnt:audios"),
    async buscar(q, limite) {
      const terminos = terminosDe(q);
      const filas = await db.audioComandante.findMany({
        orderBy: { createdAt: "desc" },
        select: { id: true, autor: true, titulo: true, duracion: true, createdAt: true },
      });
      return mejores(
        filas
          .map((a) => ({
            cosa: a,
            puntos: puntua(`${a.titulo} ${a.autor}`, q, terminos),
          }))
          .filter((c) => c.puntos > 0),
        limite
      ).map((a) => ({
        entidad: { id: idEntidad("documento", `aud-${a.id}`), tipo: "documento" as const, nombre: a.titulo },
        titulo: a.titulo,
        subtitulo: `EMISORA · audio de ${a.autor} · ${a.duracion}s`,
        ruta: `/nucleo?id=${idEntidad("documento", `aud-${a.id}`)}`,
        fecha: a.createdAt.toISOString(),
        origen: "fnt:audios",
      }));
    },
  },
  // 9. MEDIOS — quién firma las noticias (fuentes reales del archivo,
  //    distintas en memoria y puntuadas con la lupa).
  {
    fuente: fuentePublica("fnt:fuentes"),
    async buscar(q, limite) {
      const terminos = terminosDe(q);
      const filas = await db.newsItem.findMany({ select: { source: true } });
      const unicos = [...new Set(filas.map((f) => f.source))];
      return mejores(
        unicos
          .map((s) => ({ cosa: s, puntos: puntua(s, q, terminos) }))
          .filter((c) => c.puntos > 0),
        limite
      ).map((r) => {
        const slug = slugMedio(r);
        return {
          entidad: { id: idEntidad("fuente", `med-${slug}`), tipo: "fuente" as const, nombre: r },
          titulo: r,
          subtitulo: "Medio que firma cables del archivo",
          ruta: `/nucleo?id=${idEntidad("fuente", `med-${slug}`)}`,
          origen: "fnt:fuentes",
        };
      });
    },
  },

  // ── v476.4 T1 LA CAMA DE DATOS — los cuatro buscadores que faltaban ──
  // Estas fuentes vivían en FUENTES_PUBLICAS pero sin PROVEEDOR: el motor
  // las marcaba «fallo:true» por omisión, mintiendo (nunca se las consultó).
  // Ahora cada una responde desde su catálogo LOCAL — cero red, cero CPU
  // de más — y el hueco restante se declara honesto (sinBuscador), no fallo.

  {
    fuente: fuentePublica("fnt:indicadores"),
    // El BARÓMETRO DEL BANCO MUNDIAL se busca por su catálogo real: códigos,
    // nombres y resúmenes PROPIOS de la casa. Los valores por nación siguen
    // vivos en la ficha vg:pais (v223) — aquí se encuentra el indicador.
    async buscar(q, limite) {
      const terminos = terminosDe(q);
      return mejores(
        INDICADORES.map((i) => ({
          cosa: i,
          puntos: puntua(`${i.nombre} ${i.descripcion} ${i.codigo} barometro banco mundial`, q, terminos),
        })).filter((c) => c.puntos > 0),
        limite
      ).map((i) => ({
        entidad: {
          id: idEntidad("documento", `indicador-${slugMedio(i.codigo)}`),
          tipo: "documento" as const,
          nombre: i.nombre,
        },
        titulo: i.nombre,
        subtitulo: `BARÓMETRO DEL BANCO MUNDIAL · ${i.codigo} · vive en la ficha de cada país`,
        ruta: "/nucleo",
        origen: "fnt:indicadores",
      }));
    },
  },
  {
    fuente: fuentePublica("fnt:escuchas"),
    // LAS ESCUCHAS OFICIALES: las cinco fuentes RSS verificadas (ONU, OMS,
    // ReliefWeb, OPCW) se encuentran por nombre y abren el MODO ESPÍA.
    async buscar(q, limite) {
      const terminos = terminosDe(q);
      return mejores(
        ESCUCHAS_FUENTES.map((f) => ({
          cosa: f,
          puntos: puntua(`${f.nombre} ${f.etiqueta} ${f.id} escuchas oficiales`, q, terminos),
        })).filter((c) => c.puntos > 0),
        limite
      ).map((f) => ({
        entidad: {
          id: idEntidad("documento", `escucha-${f.id}`),
          tipo: "documento" as const,
          nombre: f.nombre,
        },
        titulo: f.nombre,
        subtitulo: `ESCUCHAS OFICIALES · ${f.etiqueta} · RSS público verificado`,
        ruta: "/espia",
        origen: "fnt:escuchas",
      }));
    },
  },
  {
    fuente: fuentePublica("fnt:infraestructura"),
    // EL ATLAS DE INFRAESTRUCTURA se busca por obra: nombre, categoría,
    // ciudad y descripción. Cada resultado abre la ficha REAL de la obra
    // con sus nueve campos, su fuente y su estado de verificación.
    async buscar(q, limite) {
      const terminos = terminosDe(q);
      return mejores(
        CATALOGO_INFRA.map((o) => ({
          cosa: o,
          puntos: puntua(`${o.nombre} ${o.descripcion} ${o.categoria} ${o.ubicacion.ciudad} ${o.pais}`, q, terminos),
        })).filter((c) => c.puntos > 0),
        limite
      ).map((o) => ({
        entidad: {
          id: idEntidad("documento", `infra-${o.id}`),
          tipo: "documento" as const,
          nombre: o.nombre,
        },
        titulo: o.nombre,
        subtitulo: `INFRAESTRUCTURA · ${o.categoria} · ${o.ubicacion.ciudad} (${o.pais})${o.fecha ? ` · ${o.fecha}` : " · sin fecha documentada"}`,
        ruta: `/infraestructura/obra/${o.id}`,
        origen: "fnt:infraestructura",
      }));
    },
  },
  {
    fuente: fuentePublica("fnt:mundos-vivos"),
    // LOS MUNDOS VIVOS se buscan por lugar: cada POI real (coordenadas
    // documentadas) abre su mundo explorable por el país que lo contiene.
    async buscar(q, limite) {
      const terminos = terminosDe(q);
      const planos = ZONAS_MUNDOS.flatMap((z) => z.lugares.map((p) => ({ zona: z, poi: p })));
      return mejores(
        planos.map((x) => ({
          cosa: x,
          puntos: puntua(`${x.poi.nombre} ${x.poi.nota} ${x.poi.pais.nombre} ${x.zona.nombre}`, q, terminos),
        })).filter((c) => c.puntos > 0),
        limite
      ).map((x) => ({
        entidad: {
          id: idEntidad("documento", `mundo-${x.poi.id}`),
          tipo: "documento" as const,
          nombre: x.poi.nombre,
        },
        titulo: x.poi.nombre,
        subtitulo: `MUNDOS VIVOS · ${x.zona.nombre} · ${x.poi.pais.nombre} · ${x.poi.nota}`,
        ruta: `/mundos/${x.poi.pais.iso2.toLowerCase()}`,
        origen: "fnt:mundos-vivos",
      }));
    },
  },
];

// ── EL MOTOR: pregunta única, respuestas unificadas ─────────

export interface FuenteConsultada {
  id: string;
  nombre: string;
  n: number;
  /** Consultado y NO respondió (red/caída). Nunca significa «no existe». */
  fallo?: boolean;
  /** v476.4 T1 — hueco DECLARADO: fuente pública sin buscador propio.
   *  Distinto de fallo: aquí no se intentó nada, no se miente. */
  sinBuscador?: boolean;
}

export interface RespuestaBusquedaNucleo {
  ok: boolean;
  q: string;
  /** v221 LA LUPA: los términos en que se partió la pregunta. */
  terminos: string[];
  /** v221: filtro por tipo aplicado (null = sin filtro). */
  tipo: TipoEntidad | null;
  resultados: ResultadoNucleo[];
  fuentes: FuenteConsultada[]; // TODAS las públicas consultadas (honestidad)
  generado: string;
}

/** Orden canónico de resultados: navegar → entender → leer → oír. */
const ORDEN_ORIGEN = [
  "fnt:modulos",
  "fnt:conocimiento",
  "fnt:lingua",
  "fnt:ciencia", // v421.9 — el índice científico responde antes que los cables
  "fnt:teatros",
  "fnt:acontecimientos",
  "fnt:atlas",
  "fnt:cables",
  "fnt:documentos",
  "fnt:verificaciones",
  "fnt:audios",
  "fnt:fuentes",
  // v476.4 T1 — los cuatro que antes caían en «fallo:true» sin ser
  // consultados: ahora tienen buscador propio y su lugar en la asamblea.
  "fnt:indicadores",
  "fnt:escuchas",
  "fnt:infraestructura",
  "fnt:mundos-vivos",
];

export async function buscarEnNucleo(
  qRaw: string,
  limite = 24,
  tipoFiltro: TipoEntidad | null = null
): Promise<RespuestaBusquedaNucleo> {
  const q = sanitizarLinea(qRaw, 64);
  const norm = normalizar(q);
  const terminos = terminosDe(norm);
  const generado = new Date().toISOString();

  if (norm.length < 2) {
    return {
      ok: false,
      q,
      terminos,
      tipo: tipoFiltro,
      resultados: [],
      fuentes: [],
      generado,
    };
  }

  const asientos = FUENTES_PUBLICAS.map<FuenteConsultada>((f) => ({ id: f.id, nombre: f.nombre, n: 0 }));

  const asentados = await Promise.allSettled(
    PROVEEDORES.map(async (prov) => {
      // GUARDA DE FRONTERA — un proveedor sin fuente pública declarada
      // jamás llega a correr (defensa en profundidad).
      if (!esFuentePublica(prov.fuente.id)) {
        throw new Error(`fuente no autorizada: ${prov.fuente.id}`);
      }
      // v226 EL TAMIZ: con filtro por tipo, cada fuente aporta hasta el
      // límite completo — si no, el chip solo enseñaría lo que sobró del
      // reparto sin filtrar (el contrato v221 recortaba ANTES del tamiz).
      const res = await prov.buscar(norm, tipoFiltro ? limite : 8);
      return { prov, res };
    })
  );

  const porOrigen = new Map<string, ResultadoNucleo[]>();
  for (const r of asentados) {
    if (r.status === "fulfilled") {
      porOrigen.set(r.value.prov.fuente.id, r.value.res);
    }
  }

  // v476.4 T1 — qué fuentes tienen buscador de verdad (una por fuente).
  const conBuscador = new Set(PROVEEDORES.map((p) => p.fuente.id));

  // v476.6 VN-3 MEDICIÓN — el anillo vivo de la casa (actividad.ts): cuántas
  // búsquedas, cuántas sin resultado y qué proveedor falló. SIN el texto
  // buscado (sin PII): solo cuenta y tipo. anotar() nunca lanza.
  for (const a of asientos) {
    if (a.fallo) anotar("error", "busqueda.proveedor_fallo", { fuente: a.id });
  }

  for (const a of asientos) {
    const lista = porOrigen.get(a.id);
    if (lista) a.n = lista.length;
    else if (conBuscador.has(a.id)) a.fallo = true; // SÍ fue consultado y no respondió: se declara
    else a.sinBuscador = true; // v476.4 T1 — hueco declarado, jamás un falso fallo
  }

  let resultados: ResultadoNucleo[] = [];
  // v226 EL TAMIZ: si hay filtro, la asamblea NO recorta — el tamiz
  // recorta después (hasta el límite del tipo pedido, no del todo mixto).
  const tope = tipoFiltro ? Number.POSITIVE_INFINITY : limite;
  for (const origen of ORDEN_ORIGEN) {
    for (const r of porOrigen.get(origen) ?? []) {
      if (resultados.length >= tope) break;
      resultados.push(r);
    }
  }

  // v221 LA LUPA — filtro honesto por tipo: solo entidades de ese tipo
  // sobreviven. Los módulos del censo (sin entidad) solo pasan con
  // tipo=mapa, que es su publica_tipo declarado en fuentes.ts.
  // v226 EL TAMIZ: el recorte al límite va DESPUÉS del filtro.
  if (tipoFiltro) {
    resultados = resultados
      .filter(
        (r) =>
          r.entidad
            ? r.entidad.tipo === tipoFiltro
            : tipoFiltro === "mapa" && Boolean(r.moduloId)
      )
      .slice(0, limite);
  }

  // v476.6 VN-3 MEDICIÓN — búsqueda medida SIN el texto buscado (sin PII):
  // solo cuenta y tipo. La vacía es el hueco más valioso de la casa.
  if (resultados.length === 0) anotar("aviso", "busqueda.vacia", { tipo: tipoFiltro ?? "mixto" });
  else anotar("info", "busqueda", { n: resultados.length, tipo: tipoFiltro ?? "mixto" });

  return { ok: true, q, terminos, tipo: tipoFiltro, resultados, fuentes: asientos, generado };
}

/** Para el mapa de entidades de /nucleo: qué proveedores hay por fuente. */
export function proveedoresDelNucleo(): { fuente: FuenteNucleo; listo: boolean }[] {
  return FUENTES_PUBLICAS.map((f) => ({
    fuente: f,
    listo: PROVEEDORES.some((p) => p.fuente.id === f.id),
  }));
}
