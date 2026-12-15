import { NextResponse } from "next/server";
import { getCloudflareContext } from "@opennextjs/cloudflare";

// ═══════════════════════════════════════════════════════════════════════════
// v473.2 · MISIÓN 003 — LA MEDIDA AGREGADA (punto 7, la mitad que faltaba)
//
// El embudo local mide en el aparato de cada visitante. Para que el Dueño sepa
// si la gente encuentra lo que busca, hace falta SUMAR. Esto es la suma, y es
// lo más pequeña que puede ser:
//
//   · TABLA PROPIA Y MÍNIMA: m3_medida(dia, paso, n). Nada más. Ni una IP, ni
//     un aparato, ni un interés con nombre: solo «cuántas veces pasó esto tal
//     día». Se crea sola con CREATE TABLE IF NOT EXISTS (así no hace falta
//     migración a mano, que es justo lo que se rompe los domingos).
//   · ESCRITURAS CONTADAS: el cliente manda un lote como mucho cada 5 minutos;
//     aquí cada paso suma UNA fila con upsert. El presupuesto de D1 del plan
//     gratis (100.000 escrituras al día) no se toca con esto.
//   · FAIL-SOFT DE VERDAD: si D1 no está, si la tabla no se puede crear o si el
//     token no basta, se responde ok:false y la casa sigue igual. Esta ruta no
//     puede tumbar una página.
// ═══════════════════════════════════════════════════════════════════════════

const PASOS = new Set([
  "llega",
  "elige",
  "abre",
  "usa",
  "vuelve",
  "insignia",
  // v476.6 VN-3 MEDICIÓN — la búsqueda se mide HONESTA: solo «cuántas veces»
  // y si hubo resultado. El texto de lo buscado JAMÁS sale del aparato (sin
  // PII, sin intereses con nombre): «busca» = hubo resultados y «busca-vacia»
  // = buscaron y no encontraron — el hueco más valioso de la casa.
  "busca",
  "busca-vacia",
]);

// v476.0 LAS CINEMÁTICAS SE MIDEN — y se miden con la MISMA tabla, sin una
// tabla nueva: el paso es el nombre de la escena y su desenlace.
//   cine-ojo            la escena del ojo empezó a correr
//   cine-ojo-fin        llegó al final sola
//   cine-ojo-salta-3    la saltaron en el segundo 3
// Así el Dueño puede ver, sin añadir nada a D1, qué escena se aguanta y cuál
// se salta — que es la única pregunta honesta que se le hace a una cinemática.
const ESCENAS = new Set(["ojo", "costura", "nombres", "pulso", "camara", "forja", "telar", "antorchas"]);
const RE_CINE = /^cine(?:-(ojo|costura|nombres|pulso|camara|forja|telar|antorchas))?(?:-(fin|salta-\d{1,2}))?$/;

function esPasoCine(p: string): boolean {
  const m = RE_CINE.exec(p);
  if (!m) return false;
  // cine-salta-… y cine-fin exigen escena nombrada: la casa no manda genéricos
  if ((m[2] || "") && !m[1]) return false;
  if (m[1] && !ESCENAS.has(m[1])) return false;
  return true;
}

type D1Like = {
  prepare(sql: string): {
    bind(...v: unknown[]): { run(): Promise<unknown>; all<T = Record<string, unknown>>(): Promise<{ results?: T[] }> };
    all<T = Record<string, unknown>>(): Promise<{ results?: T[] }>;
    run(): Promise<unknown>;
  };
};

function db(): D1Like | null {
  try {
    const env = getCloudflareContext().env as unknown as { DB?: D1Like };
    return env.DB ?? null;
  } catch {
    return null; // fuera de Cloudflare (local, build): no hay D1 y no pasa nada
  }
}

async function asegurarTabla(d: D1Like): Promise<void> {
  await d
    .prepare(
      "CREATE TABLE IF NOT EXISTS m3_medida (dia TEXT NOT NULL, paso TEXT NOT NULL, n INTEGER NOT NULL DEFAULT 0, PRIMARY KEY (dia, paso))",
    )
    .run();
}

function hoy(): string {
  return new Date().toISOString().slice(0, 10); // YYYY-MM-DD en UTC
}

export async function POST(req: Request) {
  try {
    const d = db();
    if (!d) return NextResponse.json({ ok: false, motivo: "sin D1" }, { status: 200 });

    const cuerpo = (await req.json()) as { eventos?: { fila?: string; ts?: number }[] };
    const pasos = (cuerpo.eventos ?? [])
      .map((e) => String(e.fila ?? "").replace(/^m3-/, "").toLowerCase())
      .filter((p) => PASOS.has(p) || esPasoCine(p));

    if (!pasos.length) return NextResponse.json({ ok: true, aceptados: 0 });

    await asegurarTabla(d);
    const dia = hoy();
    let aceptados = 0;
    for (const paso of new Set(pasos)) {
      const veces = pasos.filter((p) => p === paso).length;
      await d
        .prepare("INSERT INTO m3_medida (dia, paso, n) VALUES (?, ?, ?) ON CONFLICT(dia, paso) DO UPDATE SET n = n + ?")
        .bind(dia, paso, veces, veces)
        .run();
      aceptados += veces;
    }
    return NextResponse.json({ ok: true, aceptados });
  } catch {
    return NextResponse.json({ ok: false, motivo: "no se pudo medir" }, { status: 200 });
  }
}

export async function GET() {
  try {
    const d = db();
    if (!d) return NextResponse.json({ ok: false, motivo: "sin D1", dias: [], total: {} }, { status: 200 });
    await asegurarTabla(d);
    const r = await d
      .prepare("SELECT dia, paso, n FROM m3_medida ORDER BY dia DESC LIMIT 400")
      .all<{ dia: string; paso: string; n: number }>();
    const filas = Array.isArray(r.results) ? r.results : [];

    // total por paso (todo el histórico que quepa en 400 filas)
    const total: Record<string, number> = {};
    for (const f of filas) total[f.paso] = (total[f.paso] ?? 0) + Number(f.n || 0);

    // últimos 7 días, agrupados
    const porDia = new Map<string, Record<string, number>>();
    for (const f of filas) {
      const d0 = porDia.get(f.dia) ?? {};
      d0[f.paso] = (d0[f.paso] ?? 0) + Number(f.n || 0);
      porDia.set(f.dia, d0);
    }
    const dias = [...porDia.entries()]
      .sort((a, b) => (a[0] < b[0] ? 1 : -1))
      .slice(0, 7)
      .map(([dia, pasos]) => ({ dia, pasos }));

    return NextResponse.json({ ok: true, dias, total });
  } catch {
    return NextResponse.json({ ok: false, motivo: "no se pudo leer", dias: [], total: {} }, { status: 200 });
  }
}
