// ═══════════════════════════════════════════════════════════════════════════
// v473.1 · MISIÓN 003 — LA FRANJA DE CATEGORÍAS (/descubrir)
//
// Componente de SERVIDOR: cero JavaScript en el cliente, cero CPU del Worker
// por visita más allá del render que la página ya hacía. Las nueve categorías
// salen de lib/mision003/intereses, que a su vez filtra el catálogo real
// (FICHAS). Cada tarjeta enseña cuántas salas la contestan y dos ejemplos con
// su puerta: si una categoría no tuviera salas, no se pinta.
// ═══════════════════════════════════════════════════════════════════════════

import Link from "next/link";
import { censoCategorias, salasDe } from "@/lib/mision003/intereses";
import "./categorias.css";

export function Categorias() {
  const censo = censoCategorias().filter((c) => c.total > 0 || !!c.categoria.aviso);
  return (
    <section className="m3-cats" aria-labelledby="m3-cats-titulo">
      <h2 id="m3-cats-titulo" className="m3-cats-titulo">
        Explorar por categorías
      </h2>
      <p className="m3-cats-sub">
        Nueve preguntas de persona, {censo.reduce((t, c) => t + c.total, 0)} respuestas con puerta.
        Cada categoría solo enseña salas que existen en el catálogo de la casa.
      </p>
      <div className="m3-cats-rejilla">
        {censo.map(({ categoria, total }) => {
          const ejemplos = salasDe(categoria, 2);
          return (
            <article key={categoria.id} className="m3-cat">
              <h3 className="m3-cat-nombre">{categoria.nombre}</h3>
              <p className="m3-cat-pregunta">{categoria.pregunta}</p>
              <p className="m3-cat-total">{total} sala{total === 1 ? "" : "s"}</p>
              {total === 0 && categoria.aviso ? (
                <>
                  <p className="m3-cat-aviso">{categoria.aviso}</p>
                  <Link href="/ciencia/cronologia" className="m3-cat-enlace">
                    Lo más cerca: cronología de descubrimientos
                  </Link>
                </>
              ) : (
                <ul className="m3-cat-lista">
                  {ejemplos.map((f) => (
                    <li key={f.href}>
                      <Link href={f.href} className="m3-cat-enlace">
                        {f.nombre}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
