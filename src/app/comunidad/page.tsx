import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";
import { retoDeLaSemana } from "@/lib/mision003/reto";
import { ComunidadCliente } from "./comunidad-cliente";
import "./comunidad.css";

// ═══════════════════════════════════════════════════════════════════════════
// v473.2 · MISIÓN 003 — /comunidad: a quién sigues, qué guardas y qué ves
// con el modo seguro encendido. Lo que la casa no puede hacer todavía (seguir
// con cuenta propia, colaborar entre creadores con permisos en servidor) se
// dice en el documento de la misión, no se finge aquí.
// ═══════════════════════════════════════════════════════════════════════════

export const metadata: Metadata = {
  title: "Mi comunidad — a quién sigues, tu galería y el modo seguro | VANGUARD",
  description:
    "Sigue a los creadores de la casa, guarda sus obras en tu galería y enciende el modo seguro para menores: sin publicar, sin enlaces de fuera y con tu perfil solo en tu aparato.",
  alternates: { canonical: `${SITE_URL}/comunidad` },
};

export default function ComunidadPage() {
  const reto = retoDeLaSemana();
  return (
    <main className="m3c-pag">
      <header className="m3c-cabecera">
        <p className="m3c-volanta">Comunidad · {reto.semana}</p>
        <h1 className="m3c-h1">
          Tu sitio en la casa, <em>sin dar tus datos</em>
        </h1>
        <p className="m3c-entradilla">
          Sigue a quien te interese, guarda lo que te sirva y tenlo todo en una galería. Sin cuenta,
          sin correo y sin nada tuyo en un servidor. Y si eres menor, enciende el modo seguro.
          {" "}
          <a href="/creadores" className="m3c-enlace">
            ¿Publicas mapas, escenarios o investigaciones? La forja de creadores está en /creadores
          </a>
          .
        </p>
      </header>
      <ComunidadCliente reto={reto} />
    </main>
  );
}
