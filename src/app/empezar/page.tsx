import type { Metadata } from "next";
import Link from "next/link";
import { TOTAL_FICHAS } from "@/lib/descubrimiento/fichas";
import { GUIAS } from "@/lib/descubrimiento/guias";
import { INTERESES } from "@/lib/mision003/intereses";
import { INSIGNIAS } from "@/lib/mision003/embudo";
import { SITE_URL } from "@/lib/site";
import { EmpezarCliente } from "./empezar-cliente";
import "./empezar.css";

// ═══════════════════════════════════════════════════════════════════════════
// v473.1 · MISIÓN 003 — /empezar, LA PUERTA DE QUIEN LLEGA
//
// El mandato: «conseguir que una persona entre y encuentre algo que realmente
// quiera hacer». La casa tenía 214 páginas y ninguna que preguntara.
//
// Esta sala hace tres cosas y ninguna más: pregunta (una vez), recomienda
// salas REALES del catálogo, y enseña dónde está tu progreso. Sin registro,
// sin formularios, sin cuentas. El componente de servidor no sabe nada del
// visitante: la incorporación entera vive en su aparato.
// ═══════════════════════════════════════════════════════════════════════════

export const metadata: Metadata = {
  title: "Empezar en Vanguard — 30 segundos y ya sabes por dónde ir",
  description: `Una pregunta, ${INTERESES.length} formas de responder y tres salas recomendadas de las ${TOTAL_FICHAS} de la casa. Sin cuenta, sin registro, sin formularios: ${GUIAS.length} guías y ${INSIGNIAS.length} insignias honestas te esperan dentro.`,
  alternates: { canonical: `${SITE_URL}/empezar` },
  openGraph: {
    title: "Empezar en Vanguard",
    description:
      "Dinos qué te trae aquí y la casa te lleva a tres salas concretas, con su primer paso escrito.",
    url: `${SITE_URL}/empezar`,
  },
};

const ACCESOS = [
  { href: "/hoy", verbo: "Entérate", titulo: "La edición de hoy", detalle: "Lee qué pasó, por qué importa y qué fuentes lo sostienen.", signo: "▤" },
  { href: "/atlas", verbo: "Explora", titulo: "Atlas de países", detalle: "Abre la ficha de un país y compara su territorio, historia y datos.", signo: "◎" },
  { href: "/academia", verbo: "Aprende", titulo: "Academia Vanguard", detalle: "Elige un tema y empieza con una lección, sin seguir un orden fijo.", signo: "✧" },
  { href: "/estudio", verbo: "Crea", titulo: "Vanguard Studio", detalle: "Prueba una plantilla de mundo y guarda tu primera versión en el dispositivo.", signo: "✦" },
] as const;

export default function EmpezarPage() {
  return (
    <main className="m3-pag">
      <header className="m3-cabecera">
        <Link href="/" className="m3-regreso">← Vanguard</Link>
        <p className="m3-volanta">VANGUARD / PRIMEROS PASOS</p>
        <h1 className="m3-h1">¿Qué quieres hacer <em>hoy?</em></h1>
        <p className="m3-entradilla">Ponte al día, explora un país, aprende algo o construye tu primer mundo. Entra directo o deja que la guía te recomiende por dónde empezar.</p>
        <p className="m3-reloj"><span aria-hidden="true">◷</span> Para empezar no necesitas cuenta</p>
      </header>
      <section className="m3-atajos" aria-labelledby="m3-accesos">
        <div className="m3-atajos-cab"><h2 id="m3-accesos">Accesos directos</h2><a href="#m3-guia">Ayúdame a elegir ↓</a></div>
        <ul className="m3-atajos-lista">
          {ACCESOS.map(({ href, verbo, titulo, detalle, signo }) => (
            <li key={href}><Link className="m3-atajo" href={href} prefetch={false}>
              <span className="m3-atajo-signo" aria-hidden="true">{signo}</span>
              <span className="m3-atajo-verbo">{verbo}</span>
              <strong>{titulo}</strong><span className="m3-atajo-detalle">{detalle}</span>
              <span className="m3-atajo-ir" aria-hidden="true">↗</span>
            </Link></li>
          ))}
        </ul>
      </section>
      <EmpezarCliente />
      <p className="m3-pie m3-pie-catalogo">
        ¿Quieres ver todo? <Link href="/descubrir" className="m3-enlace-tenue">Explora las {TOTAL_FICHAS} salas</Link>{" o "}
        <Link href="/colecciones" className="m3-enlace-tenue">elige un recorrido guiado</Link>.
      </p>
    </main>
  );
}
