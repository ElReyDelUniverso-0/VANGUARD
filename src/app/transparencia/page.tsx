import type { Metadata } from "next";
import Link from "next/link";
import { APP_VERSION, APP_VERSION_LABEL } from "@/lib/version";
import { proveedoresDelNucleo } from "@/lib/nucleo/busqueda";
import { FuenteYFecha } from "@/components/vanguard/fuente-y-fecha";

// ═══════════════════════════════════════════════════════════════════════════
// v476.10 · TRANSPARENCIA — «NADA SE INVENTA» (VN-4 CONFIANZA VISIBLE)
//
// La promesa de la casa, publicada como orgullo y no como letra pequeña:
//   · Toda cifra tiene fuente y fecha. Toda predicción tiene registro.
//   · Todo hueco se declara en voz alta — un «no lo sé» honesto vale más que
//     un dato inventado. Los proveedores sin buscador propio aparecen AQUÍ
//     como lo que son, en vivo, salidos del propio código de la casa.
//   · La medición de visitantes es anónima y suma: solo «cuántas veces», sin
//     PII, sin identificadores, y el panel es público (/medida).
//
// Server-safe, cero JavaScript. El catálogo de fuentes NO está escrito a
// mano: sale de proveedoresDelNucleo() — si la casa miente sobre sus fuentes,
// esta página miente con ella, y las pruebas lo detectan.
// ═══════════════════════════════════════════════════════════════════════════

export const metadata: Metadata = {
  title: "Nada se inventa · Transparencia — VANGUARD",
  description:
    "Las reglas de honestidad de VANGUARD, el catálogo vivo de sus fuentes públicas, la medición sin PII y el registro de predicciones. Todo hueco se declara; nada se inventa.",
};

const REGLAS = [
  {
    titulo: "Nada se inventa",
    cuerpo:
      "Toda cifra, nombre, fecha y frontera que se enseña viene de una fuente pública citada. Si la fuente no existe, el dato no entra.",
  },
  {
    titulo: "Los huecos se declaran en voz alta",
    cuerpo:
      "Un «sin dato documentado» o un «esta fuente no tiene buscador propio» honesto vale más que una respuesta rellenada. La ausencia se muestra, no se disfraza.",
  },
  {
    titulo: "Toda cifra lleva fuente y fecha",
    cuerpo:
      "El pie «Fuente y Fecha» (el ojo del Dueño) viaja con cada dato: de dónde salió y de cuándo es. Server-safe, sin JavaScript, imposible de olvidar por accidente.",
  },
  {
    titulo: "Toda predicción tiene registro",
    cuerpo:
      "Las predicciones entran en la Lista con su fecha y su apuesta, y se juzgan después — con «Borrón y cuenta nueva» para los aciertos de pacotilla. Ver /escenarios.",
  },
  {
    titulo: "La medición respeta a quien entra",
    cuerpo:
      "El panel /medida solo muestra recuentos. Los eventos de medición de búsquedas indican si hubo resultados, sin incluir lo que escribiste.",
  },
];

export default function TransparenciaPage() {
  const fuentes = proveedoresDelNucleo();
  const conBuscador = fuentes.filter((f) => f.listo).length;
  const sinBuscador = fuentes.length - conBuscador;

  return (
    <main className="min-h-screen bg-black text-zinc-200 px-5 py-10 md:px-10">
      <p className="text-xs tracking-[0.35em] text-amber/80 uppercase">La casa, por dentro</p>
      <h1 className="mt-3 text-4xl md:text-6xl font-black text-amber">
        NADA SE INVENTA
      </h1>
      <p className="mt-4 max-w-2xl text-zinc-300 leading-relaxed">
        Esta es la promesa pública de VANGUARD, y se puede comprobar: las fuentes
        de abajo salen del propio código de la casa, la medición es anónima y las
        predicciones se juzgan a la vista de todos. Si algo aquí no cuadra con lo
        que se ve en pantalla, la culpa es nuestra y las correcciones son bienvenidas.
      </p>
      <p className="mt-2 text-xs text-zinc-500">
        {APP_VERSION_LABEL} · última revisión de esta página: 2026-12-15
      </p>

      {/* ── Las cinco reglas ── */}
      <section className="mt-12">
        <h2 className="text-lg tracking-[0.25em] text-cyan-hud uppercase">Las cinco reglas</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {REGLAS.map((r, i) => (
            <article
              key={r.titulo}
              className="rounded-lg border border-amber/25 bg-zinc-950/60 p-5"
            >
              <p className="text-xs text-amber/70">REGLA {i + 1}</p>
              <h3 className="mt-1 text-lg font-bold text-amber">{r.titulo}</h3>
              <p className="mt-2 text-sm text-zinc-300 leading-relaxed">{r.cuerpo}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ── El catálogo vivo de fuentes ── */}
      <section className="mt-12">
        <h2 className="text-lg tracking-[0.25em] text-cyan-hud uppercase">
          El catálogo vivo de fuentes públicas
        </h2>
        <p className="mt-3 max-w-2xl text-sm text-zinc-400">
          {fuentes.length} fuentes declaradas · {conBuscador} con buscador propio ·{" "}
          {sinBuscador} con el hueco declarado (sin buscador, y se dice). Esta lista
          se genera a partir del código de esta versión: no está escrita a mano.
        </p>
        <div className="mt-5 overflow-x-auto rounded-lg border border-amber/25">
          <table className="w-full text-left text-sm">
            <thead className="bg-zinc-950/80 text-xs uppercase tracking-wider text-amber/80">
              <tr>
                <th className="px-4 py-3">Fuente</th>
                <th className="px-4 py-3">Qué es</th>
                <th className="px-4 py-3">Publica</th>
                <th className="px-4 py-3">Estado honesto</th>
              </tr>
            </thead>
            <tbody>
              {fuentes.map((f) => (
                <tr key={f.fuente.id} className="border-t border-zinc-800/80 align-top">
                  <td className="px-4 py-3">
                    <span className="font-semibold text-amber">{f.fuente.nombre}</span>
                    <span className="ml-2 text-xs text-zinc-500">{f.fuente.id}</span>
                  </td>
                  <td className="px-4 py-3 text-zinc-300 max-w-md">{f.fuente.descripcion}</td>
                  <td className="px-4 py-3 text-zinc-400">{f.fuente.publica_tipo}</td>
                  <td className="px-4 py-3">
                    {f.listo ? (
                      <span className="text-emerald-400">Buscador propio ✓</span>
                    ) : (
                      <span className="text-amber/90">Sin buscador — hueco declarado</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-4">
          <FuenteYFecha
            fuente="proveedoresDelNucleo() de src/lib/nucleo/busqueda.ts — el registro central de la casa (src/lib/nucleo/fuentes.ts)"
            publicado="2026-12-15"
            nota="La lista se genera a partir del código; si una versión añade o retira una fuente, esta tabla cambia con ella. Los estados son los del motor de búsqueda de verdad, no una promesa escrita aquí."
          />
        </div>
      </section>

      {/* ── La medición sin ojos ── */}
      <section className="mt-12">
        <h2 className="text-lg tracking-[0.25em] text-cyan-hud uppercase">La medición, sin ojos</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <article className="rounded-lg border border-amber/25 bg-zinc-950/60 p-5">
            <h3 className="font-bold text-amber">Lo que SÍ se mide</h3>
            <p className="mt-2 text-sm text-zinc-300 leading-relaxed">
              Cuántas veces pasa algo, por día: llegaron, buscaron y hallaron,
              buscaron y NO hallaron, abrieron una sala, ganaron una insignia. Y
              qué cinemática se aguanta y en qué segundo se salta.
            </p>
          </article>
          <article className="rounded-lg border border-amber/25 bg-zinc-950/60 p-5">
            <h3 className="font-bold text-amber">Lo que JAMÁS entra en el panel</h3>
            <p className="mt-2 text-sm text-zinc-300 leading-relaxed">
              Los recuentos no incluyen IP, identificadores ni consultas. La búsqueda del
              Núcleo envía tu consulta al servidor de Vanguard para responderte. Esa consulta
              no se envía al sistema de medición. El panel es público:{" "}
              <Link href="/medida" className="text-cyan-hud underline underline-offset-2">
                /medida
              </Link>{" "}
              es para todos, no solo para la casa.
            </p>
          </article>
        </div>
      </section>

      {/* ── Predicciones, auditoría y correcciones ── */}
      <section className="mt-12">
        <h2 className="text-lg tracking-[0.25em] text-cyan-hud uppercase">Se puede comprobar</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          <Link
            href="/escenarios"
            className="rounded-lg border border-amber/25 bg-zinc-950/60 p-5 hover:border-amber/60 transition-colors"
          >
            <h3 className="font-bold text-amber">Las predicciones</h3>
            <p className="mt-2 text-sm text-zinc-300">
              La Lista de predicciones con su registro y su «Borrón y cuenta
              nueva». Se juzgan a la vista de todos.
            </p>
          </Link>
          <Link
            href="/calidad"
            className="rounded-lg border border-amber/25 bg-zinc-950/60 p-5 hover:border-amber/60 transition-colors"
          >
            <h3 className="font-bold text-amber">La auditoría</h3>
            <p className="mt-2 text-sm text-zinc-300">
              El informe de la Sala de la Calidad: seis agentes revisando la casa
              de punta a punta, con fecha, fuente y los números tal como salieron.
            </p>
          </Link>
          <a
            href="https://github.com/ElReyDelUniverso-0/VANGUARD/issues"
            className="rounded-lg border border-amber/25 bg-zinc-950/60 p-5 hover:border-amber/60 transition-colors"
          >
            <h3 className="font-bold text-amber">Las correcciones</h3>
            <p className="mt-2 text-sm text-zinc-300">
              ¿Un dato que no cuadra? Abre una issue en el repositorio público. Se
              corrige a la vista de todos y queda constancia.
            </p>
          </a>
        </div>
      </section>

      {/* ── El archivo declarado ── */}
      <section className="mt-12">
        <h2 className="text-lg tracking-[0.25em] text-cyan-hud uppercase">El archivo declarado</h2>
        <p className="mt-3 max-w-2xl text-sm text-zinc-400">
          Nada se borra en esta casa: lo superado se DECLARA. El inventario público
          de peso, vida y muerte vive en{" "}
          <a
            href="https://github.com/ElReyDelUniverso-0/VANGUARD/blob/main/docs/ARCHIVO.md"
            className="text-cyan-hud underline underline-offset-2"
          >
            docs/ARCHIVO.md
          </a>
          : qué pesa y cuánto (bundle medido: 49,81 de 64 MiB, 77,8 %), qué PARECE
          muerto y no lo es (con su evidencia), qué está declarado ARCHIVO (hoy:
          nada — y se dice) y qué está bajo vigilancia. La escoba es permanente:
          cada lunes se mide la casa y el workflow falla si el margen se estrecha.
        </p>
        <div className="mt-4">
          <FuenteYFecha
            fuente="docs/ARCHIVO.md y docs/PESO-DEL-WORKER.md — medidas del workflow «Peso — auditoría del bundle» (.github/workflows/peso.yml)"
            publicado="2026-12-15"
            nota="Los números son del build de auditoría reproducible; el grafo y el censo aportan las evidencias de vida y muerte. Nada se declara sin prueba."
          />
        </div>
      </section>

      <footer className="mt-12 border-t border-zinc-800 pt-6">
        <p className="text-xs text-zinc-500">
          VANGUARD · {APP_VERSION} · esta página es la promesa {""}
          y la prueba: las fuentes de arriba se generan del código vivo de la casa.
        </p>
      </footer>
    </main>
  );
}
