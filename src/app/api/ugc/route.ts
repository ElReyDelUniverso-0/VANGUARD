import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { memoValor } from "@/lib/sistema/memo-valor";
import { moderateUgc } from "@/lib/ai-moderate";
import { muro, claveCliente } from "@/lib/fortaleza";
import { verifySessionToken, SESSION_COOKIE, firmaBorrado, sesionDuenoReq } from "@/lib/auth-server";
import { validarJuego, esJuegoTaller } from "@/lib/juegos";
// v474.0 EL ESTUDIO: los mundos se publican como DATOS y el servidor los
// valida con el MISMO módulo que usa el editor. Si no pasa, no se guarda.
import { desdePaquete, requisitos, serializarPaquete } from "@/lib/estudio/publicar";

// v26 — COMUNIDAD CREADORA: todo lo sube la gente.
// GET  ?kind=&sort=recent|top|rating&author=&limit=   → lista + stats
// POST → crear contenido con AGENTE MODERADOR IA integrado:
//        LIMPIO→APROBADO · SOSPECHOSO→PENDIENTE · INAPROPIADO→ELIMINADO
// Anti-spam: 12 envíos/día por autor, 45s entre envíos, límites por tipo.
// v102.0 LA CIUDADELA: muro por IP (30 envíos/h) + los JUEGOS solo los
// publica una CUENTA FIRMADA (pasaporte) — así se llena el arcade de
// creadores verificables y no de anonimos.

export const dynamic = "force-dynamic";

// v27 ESTUDIOS CREADORES: + post, sticker, bandera, mapa
// v88 PRENSA LIBRE: + periodico (los operadores fundan SUS PROPIOS periódicos)
// v101 EL REGRESO — PILAR 3: + escenario (¿Y SI...? compartido del Laboratorio:
//      cualquiera lo explora, lo comenta y lo MEJORA con un remix en el Lab)
const KINDS = [
  "personaje", "arma", "juego", "musica", "noticia", "encuesta", "video",
  "post", "sticker", "bandera", "mapa", "periodico", "escenario",
  "mundo", // v474.0 EL ESTUDIO — experiencias creadas con el Creator Studio
];
const COMPO_KINDS = ["bandera", "mapa"]; // composición JSON re-renderizable
const LAB_CRISES_IDS = ["karsk", "vand", "zenit", "sarn"]; // crisis del Espejo
const LAB_PERTURBACIONES = [
  "capital-amenazada", "refuerzos-externos", "clave-cerrada", "proxy-cambia",
  "alto-fuego", "golpe-retaguardia", "movilizacion-total", "sanciones-totales",
];
const MAX_COMPO = 12_000; // JSON de composición de bandera/mapa
const MAX_JUEGO_SPECS = 24_000; // JSON del motor de juego del Taller (v102)
const MAX_PER_DAY = 12;
const GAP_MS = 45_000;
const MAX_PHOTOS = 6;
const MAX_PHOTO_BLOB = 900_000; // ~900KB por foto comprimida client-side
const MAX_AUDIO = 3_200_000; // ~3MB de audio
const MAX_GAME_HTML = 60_000; // HTML de juego propio, sandbox
const MAX_MUNDO_SPECS = 24_000; // paquete del Estudio (JSON de un mundo)

// v476.42 · los contadores del muro, cacheados 60 s por isolate (valor, no promesa).
const cabeceraEnMemoria = memoValor(async () => {
  const [total, today, pending, byKind] = await Promise.all([
    db.ugcItem.count({ where: { status: "APROBADO" } }),
    db.ugcItem.count({ where: { status: "APROBADO", createdAt: { gte: new Date(Date.now() - 24 * 3600_000) } } }),
    db.ugcItem.count({ where: { status: "PENDIENTE" } }),
    db.ugcItem.groupBy({ by: ["kind"], where: { status: "APROBADO" }, _count: { kind: true } }),
  ]);
  return { total, today, pending, byKind };
}, 60_000);

export async function GET(req: Request) {
  try {
    const url = new URL(req.url);
    const kind = url.searchParams.get("kind") || "";
    const sort = url.searchParams.get("sort") || "recent";
    const author = url.searchParams.get("author") || "";
    const mine = url.searchParams.get("mine") === "1";
    // v207.0 INFINITO: el feed entrega hasta 300 piezas por pedido — sin sed
    const limit = Math.min(parseInt(url.searchParams.get("limit") || "40", 10) || 40, 300);
    // v475.0 · LA CASA TAMBIÉN SE BUSCA EN LO QUE HIZO SU GENTE: la paleta
    // universal pregunta aquí para encontrar creaciones y creadores. Se
    // extiende ESTE endpoint en vez de crear otro buscador (regla de la
    // misión). LIKE sobre título, resumen y autor, con las dos cajas para
    // que la BD de D1 no distinga mayúsculas según su collation.
    const q = (url.searchParams.get("q") || "").trim().slice(0, 60);

    const where: Record<string, unknown> = {};
    // el feed público solo muestra APROBADO; "mis envíos" muestra todo (el autor revisa su cola)
    if (mine && author) where.author = author;
    else where.status = "APROBADO";
    if (kind && KINDS.includes(kind)) where.kind = kind;
    // v406.1 LA FORJA: las obras de creadores (specs.forja = 1) viven en
    // /creadores con su propio formato; el muro y los feeds no deben
    // intentar pintarlas como un mapa/escenario del Taller (otro esquema).
    //
    // v475.1 · MEDIDO EN PRODUCCIÓN, NO SUPUESTO: `NOT: { specs: { contains:
    // '"forja":1' } }` combinado con un `orderBy` de OBJETO hacía que el feed
    // público —el caso normal, sin `kind`— reventara en D1 y el catch devolviera
    // un feed VACÍO con total 0, mientras las consultas por `kind` funcionaban
    // (reproducido 6 de 6 veces). Un feed que se vacía en silencio es una
    // mentira; la Forja se descarta ahora en memoria, con el JSON parseado de
    // verdad, y el `orderBy` va siempre en ARRAY.
    if (q) {
      const variantes = [...new Set([q, q.toLowerCase(), q.toUpperCase(), q.charAt(0).toUpperCase() + q.slice(1)])];
      where.OR = variantes.flatMap((v) => [
        { title: { contains: v } },
        { summary: { contains: v } },
        { author: { contains: v } },
      ]);
    }

    // v475.1: SIEMPRE array. El objeto suelto + NOT era lo que rompía D1.
    const orderBy =
      sort === "top"
        ? [{ likes: "desc" as const }, { createdAt: "desc" as const }]
        : sort === "rating"
          ? [{ ratingSum: "desc" as const }, { createdAt: "desc" as const }]
          : sort === "plays"
            ? [{ plays: "desc" as const }, { createdAt: "desc" as const }]
            : [{ createdAt: "desc" as const }];
    /** Una pieza de la Forja se reconoce por su JSON, no por un substring. */
    const esForja = (specs: string) => {
      try {
        return (JSON.parse(specs) as { forja?: unknown })?.forja === 1;
      } catch {
        return false;
      }
    };

    // v475.1 · UN AUDIO DE 2,4 MB MATABA EL FEED ENTERO (medido en producción:
    // /api/ugc sin `kind` devolvía 503/ vacío mientras `kind=musica` traía la
    // pieza y `kind=decreto` moría igual). No es un fallo del filtro: es que una
    // sola fila con un campo enorme tumba la consulta. La salida NO es esconder
    // el fallo: es reintentar sin los campos que pueden pesar megas y DECIRLO
    // (`recortado: true`) para que la interfaz sepa que ese listado no trae
    // audio ni HTML de juego.
    const CAMPOS_LIGEROS = {
      id: true, kind: true, author: true, authorBall: true, title: true, summary: true,
      photos: true, country: true, specs: true, gameUrl: true, gamePlatform: true,
      audioGenre: true, pollOptions: true, videoUrl: true, sensitive: true, status: true,
      aiVerdict: true, aiReason: true, aiModerated: true, plays: true, likes: true,
      ratingSum: true, ratingCount: true, createdAt: true,
    } as const;
    let recortado = false;
    // v475.2 · LA CASA SE CURA A SÍ MISMA. El 503 de este feed no era tamaño:
    // era UNA fila con `createdAt` guardado como número entero (epoch ms) en vez
    // de texto ISO, y Prisma revienta al deserializarla («expected a string in
    // column 'createdAt', found 1789255968408») — una sola fila así vaciaba el
    // muro, la comunidad y la búsqueda de creaciones enteros. Tres pasos, del
    // menos invasivo al más: leer tal cual; si falla, NORMALIZAR la fecha torcida
    // y reintentar; si aun así falla, leer sin los campos que pesan y sin fecha
    // (y decírselo a quien consume).
    const curarFechas = async () => {
      try {
        await db.$executeRawUnsafe(
          `UPDATE "UgcItem" SET createdAt = strftime('%Y-%m-%dT%H:%M:%fZ', createdAt / 1000.0, 'unixepoch') WHERE typeof(createdAt) <> 'text'`,
        );
        return true;
      } catch {
        return false;
      }
    };
    const CAMPOS_SIN_FECHA = {
      id: true, kind: true, author: true, authorBall: true, title: true, summary: true,
      photos: true, country: true, specs: true, gameUrl: true, gamePlatform: true,
      audioGenre: true, pollOptions: true, videoUrl: true, sensitive: true, status: true,
      aiVerdict: true, aiReason: true, aiModerated: true, plays: true, likes: true,
      ratingSum: true, ratingCount: true,
    } as const;
    const traerFilas = async (): Promise<Record<string, unknown>[]> => {
      try {
        return await db.ugcItem.findMany({ where, orderBy, take: limit + 12 });
      } catch {
        if (await curarFechas()) {
          try {
            return await db.ugcItem.findMany({ where, orderBy, take: limit + 12 });
          } catch {
            /* sigue abajo */
          }
        }
        recortado = true;
        try {
          return await db.ugcItem.findMany({ where, orderBy, take: limit + 12, select: CAMPOS_LIGEROS });
        } catch {
          return await db.ugcItem.findMany({ where, orderBy, take: limit + 12, select: CAMPOS_SIN_FECHA });
        }
      }
    };

    // v476.42 · los cuatro contadores de cabecera no dependen de la petición y se
    // recalculaban en CADA visita (tres count + un groupBy): 60 s de memoria de
    // valor por isolate. La lista sí va fresca, que es lo que el visitante mira.
    const [crudos, cabecera] = await Promise.all([traerFilas(), cabeceraEnMemoria()]);
    const { total, today, pending, byKind } = cabecera;

    // El muro no pinta las obras de la Forja (su formato es otro): se
    // descartan aquí, con el JSON leído, y se recorta al límite pedido.
    const items = crudos
      .filter((i) => !esForja(String(i.specs ?? "")))
      .slice(0, limit);

    const kinds: Record<string, number> = {};
    byKind.forEach((g) => (kinds[g.kind] = g._count.kind));

    // v104.0 LA VITRINA — la tarjeta muestra cuántos comentarios tiene la obra
    // (una consulta grupal sobre SOLO los ids devueltos: barata siempre)
    let comentarios: Record<string, number> = {};
    if (items.length > 0) {
      const ids = items.map((i) => String(i.id));
      const grupos = await db.ugcComment.groupBy({
        by: ["itemId"],
        where: { itemId: { in: ids }, status: "APROBADO" },
        _count: { itemId: true },
      });
      grupos.forEach((g) => (comentarios[g.itemId] = g._count.itemId));
    }

    return NextResponse.json({ items, stats: { total, today, pending, kinds }, comentarios, recortado });
  } catch (e) {
    // v475.1 · UN FEED QUE FALLA NO SE DISFRAZA DE FEED VACÍO. Antes, cualquier
    // error de D1 devolvía {items:[], total:0} con un 200: la página decía «no
    // hay nada» cuando lo que había era un fallo. Ahora responde 503 con el
    // motivo, y las páginas que lo consumen enseñan su estado de error.
    console.error("ugc GET error", e);
    return NextResponse.json(
      {
        items: [],
        stats: { total: 0, today: 0, pending: 0, kinds: {} },
        error: "El archivo de la comunidad no respondió",
      },
      { status: 503 },
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    // v102 MURO DE ACERO — 30 envíos por IP y hora (además del anti-spam por autor)
    // v207.0 INFINITO: la sesión del DUEÑO cruza los muros — su rey no tiene topes
    const veredictoMuro = sesionDuenoReq(req)
      ? { permitido: true, espera: 0 }
      : muro(`ugc:${claveCliente(req)}`, 30, 3600_000);
    if (!veredictoMuro.permitido) {
      return NextResponse.json(
        { error: `Muro de la Ciudadela: demasiados envíos desde tu conexión — vuelve en ${Math.ceil(veredictoMuro.espera / 60)} min.` },
        { status: 429 }
      );
    }

    const body = await req.json();
    const kind = String(body.kind || "");

    // v102 PASAPORTE OBLIGATORIO para publicar JUEGOS: la sesión firma al autor
    let sesion: string | null = null;
    try {
      sesion = verifySessionToken(req.cookies.get(SESSION_COOKIE)?.value ?? null);
    } catch {
      sesion = null;
    }
    if (kind === "juego" && !sesion) {
      return NextResponse.json(
        { error: "Necesitas un PASAPORTE para publicar juegos — crea tu cuenta en la Ciudadela (es gratis).", necesitaPasaporte: true },
        { status: 401 }
      );
    }

    const author = kind === "juego" && sesion
      ? sesion // el autor de un juego ES la cuenta firmada — nada de suplantaciones
      : String(body.author || "ANÓNIMO").slice(0, 24);
    const title = String(body.title || "").trim().slice(0, 120);
    if (!KINDS.includes(kind)) return NextResponse.json({ error: "Tipo de contenido inválido" }, { status: 400 });
    if (!title || title.length < 3) return NextResponse.json({ error: "Ponle un título de al menos 3 letras" }, { status: 400 });

    const summary = String(body.summary || "").slice(0, 300);
    const info = String(body.body || "").slice(0, 6000);
    const country = String(body.country || "").slice(0, 2).toLowerCase();
    const authorBall = String(body.authorBall || country || "us").slice(0, 2).toLowerCase();

    // ---- validaciones por tipo ----
    let photos = Array.isArray(body.photos) ? body.photos : [];
    photos = photos.slice(0, MAX_PHOTOS).map((p: { src?: unknown; credit?: unknown }) => ({
      src: String(p.src || ""),
      credit: String(p.credit || "").slice(0, 80),
    }));
    if (photos.some((p: { src: string }) => p.src.length > MAX_PHOTO_BLOB))
      return NextResponse.json({ error: "Una foto pesa demasiado — usa una imagen más pequeña" }, { status: 413 });

    // v27: bandera/mapa guardan su composición JSON en `specs` (cap mayor)
    // v102: los juegos del Taller viajan en `specs` (motor quiz/ordena/vof)
    const specCap =
      kind === "juego" ? MAX_JUEGO_SPECS
      : kind === "mundo" ? MAX_MUNDO_SPECS
      : COMPO_KINDS.includes(kind) ? MAX_COMPO
      : 1200;
    let specs = typeof body.specs === "string" ? body.specs : JSON.stringify(body.specs ?? {});
    if (specs.length > specCap) specs = COMPO_KINDS.includes(kind) ? "{}" : "{}";

    // v27 validaciones por tipo nuevo
    if (kind === "sticker" && photos.length === 0)
      return NextResponse.json({ error: "Un sticker necesita al menos una imagen" }, { status: 400 });
    if (kind === "post" && !info && photos.length === 0)
      return NextResponse.json({ error: "Escribe algo o sube una foto para publicar en la comunidad" }, { status: 400 });
    if (COMPO_KINDS.includes(kind) && specs === "{}")
      return NextResponse.json({ error: "El diseño llegó vacío — rehusa el editor" }, { status: 400 });
    let assembly = Array.isArray(body.assembly) ? body.assembly.slice(0, 12) : [];
    assembly = JSON.stringify(
      assembly.map((a: { pieza?: unknown; desc?: unknown }) => ({
        pieza: String(a.pieza || "").slice(0, 60),
        desc: String(a.desc || "").slice(0, 300),
      }))
    );

    const gameUrl = String(body.gameUrl || "").slice(0, 500);
    const gameHtml = String(body.gameHtml || "");
    if (gameHtml.length > MAX_GAME_HTML)
      return NextResponse.json({ error: "El HTML del juego supera 60KB — simplifícalo" }, { status: 413 });
    if (gameUrl && !/^https:\/\//i.test(gameUrl))
      return NextResponse.json({ error: "La URL del juego debe empezar por https://" }, { status: 400 });

    const audioData = String(body.audioData || "");
    if (audioData.length > MAX_AUDIO)
      return NextResponse.json({ error: "El audio supera 3MB — sube una versión más corta" }, { status: 413 });

    let pollOptions = Array.isArray(body.pollOptions) ? body.pollOptions.slice(0, 6) : [];
    pollOptions = JSON.stringify(pollOptions.map((o: { label?: unknown }) => ({ label: String(o.label || "").slice(0, 80), votes: 0 })));
    if (kind === "encuesta" && JSON.parse(pollOptions).length < 2)
      return NextResponse.json({ error: "Una encuesta necesita al menos 2 opciones" }, { status: 400 });
    if (kind === "musica" && !audioData)
      return NextResponse.json({ error: "Sube el archivo de música (MP3/WAV/OGG hasta 3MB)" }, { status: 400 });
    if (kind === "juego" && !gameUrl && !gameHtml && !esJuegoTaller(specs))
      return NextResponse.json({ error: "Elige un motor del Taller, pega la URL del juego o escribe el HTML del juego propio" }, { status: 400 });
    // v102: si es un juego del Taller, el motor debe pasar la validación de acero
    if (kind === "juego" && esJuegoTaller(specs)) {
      const check = validarJuego(specs);
      if (!check.ok) return NextResponse.json({ error: check.error }, { status: 400 });
      specs = check.json; // normalizado y recortado por la Ciudadela
    }
    // v474.0 EL ESTUDIO: el mundo llega como paquete {estudio:1, mundo} y se
    // valida aquí, no en el navegador. Lo que no pasa el validador no entra.
    if (kind === "mundo") {
      if (specs.length > MAX_MUNDO_SPECS)
        return NextResponse.json({ error: "El mundo no cabe: quita objetos o acorta los textos" }, { status: 413 });
      const mundo = desdePaquete(specs);
      if (!mundo)
        return NextResponse.json({ error: "El mundo llegó corrupto o incompleto — publica de nuevo desde el Estudio" }, { status: 400 });
      const revision = requisitos(mundo);
      if (!revision.ok)
        return NextResponse.json({ error: `Al mundo le falta: ${revision.faltan.join(", ")}` }, { status: 400 });
      specs = serializarPaquete(mundo); // normalizado por la casa
    }
    if (kind === "noticia" && info.length < 80)
      return NextResponse.json({ error: "Una noticia necesita al menos 80 caracteres de información" }, { status: 400 });
    // v101: un escenario del Laboratorio llega en specs {crisisId, crisis,
    // perturbacion, dosis, horizonte, final, diaFin, ganador, mc[], frente}
    if (kind === "escenario") {
      try {
        const lab = JSON.parse(specs) as {
          crisisId?: unknown; perturbacion?: unknown; dosis?: unknown; horizonte?: unknown;
        };
        if (!LAB_CRISES_IDS.includes(String(lab.crisisId)))
          return NextResponse.json({ error: "Crisis desconocida — comparte desde el Laboratorio" }, { status: 400 });
        if (!LAB_PERTURBACIONES.includes(String(lab.perturbacion)))
          return NextResponse.json({ error: "Perturbación inválida" }, { status: 400 });
        const d = Number(lab.dosis);
        const h = Number(lab.horizonte);
        if (!Number.isFinite(d) || d < 1 || d > 5)
          return NextResponse.json({ error: "La dosis debe ir de 1 a 5" }, { status: 400 });
        if (![90, 180, 240].includes(h))
          return NextResponse.json({ error: "Horizonte inválido" }, { status: 400 });
        if (summary.length < 10)
          return NextResponse.json({ error: "Cuenta en el resumen qué pasa si... (10+ caracteres)" }, { status: 400 });
      } catch {
        return NextResponse.json({ error: "El escenario llegó corrupto — comparte de nuevo desde el Lab" }, { status: 400 });
      }
    }
    // v88: un periódico llega como JSON {logo, accent, articles:[{t,c,tone,b}]}
    if (kind === "periodico") {
      try {
        const paper = JSON.parse(info) as { articles?: { t?: unknown; b?: unknown }[] };
        const arts = Array.isArray(paper.articles) ? paper.articles : [];
        const validas = arts.filter((a) => typeof a.t === "string" && String(a.t).trim().length >= 4 && typeof a.b === "string" && String(a.b).trim().length >= 40);
        if (!paper || validas.length < 1)
          return NextResponse.json({ error: "Un periódico necesita al menos 1 artículo (titular + 40 caracteres)" }, { status: 400 });
      } catch {
        return NextResponse.json({ error: "La edición llegó corrupta — publica de nuevo" }, { status: 400 });
      }
    }

    const sensitive = body.sensitive === true;

    // ---- anti-spam ----
    const [last, dayCount] = await Promise.all([
      db.ugcItem.findFirst({ where: { author }, orderBy: { createdAt: "desc" } }),
      db.ugcItem.count({ where: { author, createdAt: { gte: new Date(Date.now() - 24 * 3600_000) } } }),
    ]);
    if (last && Date.now() - last.createdAt.getTime() < GAP_MS)
      return NextResponse.json({ error: "Espera 45s entre envíos — el agente está analizando" }, { status: 429 });
    if (dayCount >= MAX_PER_DAY)
      return NextResponse.json({ error: "Límite de 12 envíos por día alcanzado — mañana más" }, { status: 429 });

    // ---- AGENTE MODERADOR IA ----
    const mod = await moderateUgc({ kind, title, summary, body: info });
    const status = mod.verdict === "LIMPIO" ? "APROBADO" : mod.verdict === "SOSPECHOSO" ? "PENDIENTE" : "ELIMINADO";

    const item = await db.ugcItem.create({
      data: {
        kind,
        author,
        authorBall: authorBall || "us",
        title,
        summary,
        body: info,
        photos: JSON.stringify(photos),
        country,
        specs,
        assembly,
        gameUrl,
        gameHtml,
        gamePlatform: String(body.gamePlatform || "pc").slice(0, 8),
        audioData,
        audioGenre: String(body.audioGenre || "").slice(0, 40),
        pollOptions,
        videoUrl: String(body.videoUrl || "").slice(0, 500),
        sensitive,
        status,
        aiVerdict: mod.verdict,
        aiReason: mod.reason,
        aiModerated: mod.ai,
      },
    });

    // si fue eliminado por la IA, no lo dejamos en la base ensuciando:
    // borramos y devolvemos el veredicto para que el autor vea el motivo.
    if (status === "ELIMINADO") {
      await db.ugcItem.delete({ where: { id: item.id } });
      return NextResponse.json(
        { eliminated: true, verdict: mod.verdict, reason: mod.reason, ai: mod.ai, reward: 0 },
        { status: 202 }
      );
    }

    const reward =
      kind === "juego" ? 50
      : kind === "escenario" ? 35
      : kind === "periodico" ? 40
      : kind === "mundo" ? 40
      : 30;
    // v204 EL ESCUDO: el autor se lleva su permiso de borrado (tk) — sin él,
    // NADIE puede eliminar el contenido fingiendo ser el autor (antes bastaba
    // con pasar ?author=, que es público). El cliente lo guarda en su localStorage.
    return NextResponse.json({ item, verdict: mod.verdict, reason: mod.reason, ai: mod.ai, reward, tk: firmaBorrado(item.id) }, { status: 201 });
  } catch (e) {
    console.error("ugc POST error", e);
    return NextResponse.json({ error: "El estudio no pudo procesar el envío" }, { status: 500 });
  }
}
