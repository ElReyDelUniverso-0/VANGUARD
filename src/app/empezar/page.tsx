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

export default function EmpezarPage() {
  return (
    <main className="m3-pag">
      <header className="m3-cabecera">
        <p className="m3-volanta">Misión 003 · Incorporación</p>
        <h1 className="m3-h1">
          Llegaste. Ahora, <em>¿qué te apetece hacer?</em>
        </h1>
        <p className="m3-entradilla">
          Vanguard tiene {TOTAL_FICHAS} salas: noticias vivas, los 249 países del globo, historia,
          ciencia, espacio, simuladores y lo que publican otros. Aquí no hay que registrarse para
          nada. Una pregunta y te llevo a lo que has venido a buscar.
        </p>
        <p className="m3-reloj">
          <span aria-hidden="true">◷</span> 30 segundos · sin cuenta · sin correo
        </p>
      </header>

      <EmpezarCliente />

      <p className="m3-pie" style={{ maxWidth: 980, margin: "0 auto", padding: "0 20px" }}>
        Si prefieres el mapa completo antes de elegir:{" "}
        <Link href="/descubrir" className="m3-enlace-tenue">
          /descubrir
        </Link>{" "}
        tiene las {TOTAL_FICHAS} salas explicadas y{" "}
        <Link href="/colecciones" className="m3-enlace-tenue">
          /colecciones
        </Link>{" "}
        los recorridos guiados.
      </p>
    </main>
  );
}
