// ═══════════════════════════════════════════════════════════════════
// v459.0 · /ecosistema — el CÍRCULO 3D de Vanguard.
//
// POR QUÉ EXISTE: la portada enseña las diez familias, pero una sección de
// portada no se puede enlazar desde fuera ni aparece como puerta propia. Esta
// página monta el CÍRCULO 3D INTERACTIVO —diez familias orbitando un núcleo
// pulsante, clic para sacar cada familia y desurar módulos, mapas y archivos
// sobre una MESA PERSONAL— y añade lo que solo tiene sentido en una página
// suelta: un índice de las cuarenta experiencias y la explicación de cómo se
// mantiene la lista.
// ═══════════════════════════════════════════════════════════════════

import type { Metadata } from "next";
import Link from "next/link";
import "@/components/experiencia/experiencia.css";
import Ecosistema3DCliente from "@/components/ecosistema/ecosistema-3d-cliente";
import { EJES, EXPERIENCIAS, cifrasEcosistema } from "@/lib/experiencia/registro";

export const revalidate = false;

export const metadata: Metadata = {
  title: "El ecosistema · las diez familias de Vanguard",
  description:
    "Las diez familias de Vanguard —actualidad, geografía, historia, ciencia, economía y datos, educación, simulaciones, narrativa, investigación y nuevos mundos— con sus cuarenta experiencias y sus cifras reales.",
  alternates: { canonical: "/ecosistema" },
};

export default function PaginaEcosistema() {
  const c = cifrasEcosistema();

  return (
    <div className="vxe-pagina">
      <header className="vxe-pagina-cab">
        <p className="vxe-eco-sello">VANGUARD · MAPA DE LA CASA</p>
        <h1 className="vxe-ent-titulo" style={{ fontSize: "clamp(28px, 4.6vw, 52px)" }}>
          Un ecosistema, <em>no una colección de herramientas</em>
        </h1>
        <p className="vxe-ent-lema" style={{ marginBottom: 18 }}>
          {c.ejes} familias, {c.experiencias} experiencias, {c.paises} países con ficha,{" "}
          {c.publicaciones} publicaciones con identificador y {c.lecciones} lecciones. Todo con la
          misma barra arriba y tu recorrido guardado en tu aparato.
        </p>
      </header>

      <Ecosistema3DCliente />

      <section className="vxe-pagina-indice" aria-labelledby="vxe-indice-titulo">
        <h2 id="vxe-indice-titulo" className="vxe-viva-titulo">
          Índice de las {EXPERIENCIAS.length} experiencias
        </h2>
        <p className="vxe-viva-sub">
          Esta lista no se escribe aquí: sale del registro que también alimenta la portada. Si una
          experiencia cambia de ruta, cambia en los dos sitios a la vez.
        </p>
        <div className="vxe-indice-cols">
          {EJES.map((eje) => (
            <div key={eje.id} className="vxe-indice-col" style={{ ["--eje" as string]: eje.color }}>
              <h3>
                <span aria-hidden>{eje.numero}</span> {eje.nombre}
              </h3>
              <ul>
                {eje.experiencias.map((x) => (
                  <li key={x.href}>
                    <Link href={x.href}>{x.nombre}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* v474.0 MISIÓN 002 · BIODIVERSIDAD — especies de RD con su estado real.
          Cada estado es el de la Lista Roja de la UICN, citada; si la UICN
          cambia un estado, aquí se cambia con su referencia. Nada estimado. */}
      <section className="vxe-pagina-seccion" aria-labelledby="vxe-especies-titulo">
        <h2 id="vxe-especies-titulo">Especies de República Dominicana · estado de conservación</h2>
        <ul>
          <li>Solenodon paradoxus (solenodonte) — <strong>EN</strong> (En Peligro)</li>
          <li>Plagiodontia aedium (jutía) — <strong>EN</strong> (En Peligro)</li>
          <li>Amazona ventralis (amazona o cotorra) — <strong>EN</strong> (En Peligro)</li>
          <li>Iguana ricordii (iguana ricordi) — <strong>EN</strong> (En Peligro)</li>
          <li>Cyclura cornuta (iguana rinoceronte) — <strong>EN</strong> (En Peligro)</li>
          <li>Eretmochelys imbricata (tortuga carey) — <strong>CR</strong> (En Peligro Crítico)</li>
        </ul>
        <p>
          Códigos de la Lista Roja de la UICN (LC·NT·VU·EN·CR). Fuente: UICN Red List
          (iucnredlist.org) — evaluación global de la especie. La casa imprime el estado
          publicado, no lo calcula; la ficha viva de la UICN manda si publica una
          reevaluación.
        </p>
      </section>

      <footer className="vxe-pagina-pie">
        <p>
          ¿Prefieres buscar por nombre? <Link href="/directorio">El directorio</Link> lista todas
          las salas; <Link href="/nucleo">el Núcleo</Link> busca dentro de todas a la vez, y la{" "}
          <Link href="/navegacion">Travesía</Link> recuerda por dónde ibas.
        </p>
      </footer>
    </div>
  );
}
