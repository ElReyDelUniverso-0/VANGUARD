"use client";

// ══════════════════════════════════════════════════════════════════════
// v475.0 · EL MENÚ UNIVERSAL — lo primero que uno ve
//
// El mandato era literal: «en el menú, que sea lo PRIMERO que uno vea, y
// también módulos que aparezcan aleatoriamente para que las personas los
// descubran». Este es ese botón, el primero de la cabecera en todos los
// tamaños, y esta es la hoja que abre:
//
//   · LO TUYO — tu navegador, lo que guardaste, tu espacio y tu perfil.
//   · CREA — el Estudio, su galería, la Forja y el Taller.
//   · LA CASA — novedades, la guía, el orden, /descubrir.
//   · LAS CINCO FAMILIAS del Núcleo con sus 124 módulos, plegadas para no
//     abrumar y con su estado REAL (VIVO / BETA) a la vista.
//   · UNA TIRADA AL AZAR — tres módulos, sorteo honesto con semilla, para
//     tropezarse con algo que no se buscaba. Es el «descubrimiento» que se
//     pidió, sin inventar un ranking de popularidad que la casa no mide.
//
// Todo sale de datos reales: los módulos del índice generado (Núcleo) y las
// rutas del censo. Nada inventado, nada de imágenes: solo CSS.
// ══════════════════════════════════════════════════════════════════════
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

// v477.0 · su piel vive en la hoja del navegador, no en la global.
import "./navegador-hoja.css";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CATEGORIAS, COLOR_CATEGORIA, NOMBRE_CATEGORIA, type Indice } from "@/lib/navegacion/universal";
import { descubrir, semillaDelDia } from "@/lib/navegacion/descubrir";
import { cifras } from "@/lib/navegacion/buscar";
import { TEXTOS, idiomaDeLaCasa } from "@/lib/navegacion/idiomas";
import { useNavegador } from "./almacen-cliente";

// Las puertas que la casa YA tiene, agrupadas por para qué sirven. Ni una
// ruta inventada: todas están en el censo (lo vigila scripts/pruebas-navegacion.mjs).
const LO_TUYO = [
  { href: "/navegador", nombre: "Tu navegador", nota: "Pestañas, historial y guardados" },
  { href: "/espacio", nombre: "Tu espacio", nota: "Proyectos y elementos" },
  { href: "/perfil", nombre: "Tu perfil", nota: "Cómo te ve la casa" },
  { href: "/cuaderno", nombre: "El cuaderno", nota: "Escribe y anota" },
  { href: "/mi-universo", nombre: "Mi universo", nota: "Lo que has tocado" },
];
const CREA = [
  { href: "/estudio", nombre: "Creator Studio", nota: "Crea un mundo jugable" },
  { href: "/estudio/galeria", nombre: "Galería de mundos", nota: "Lo que hizo la gente" },
  { href: "/creadores", nombre: "La Forja", nota: "Publica mapas y escenarios" },
  { href: "/taller", nombre: "El Taller", nota: "Herramientas de creación" },
];
const LA_CASA = [
  { href: "/novedades", nombre: "Novedades", nota: "Lo último de la casa" },
  { href: "/descubrir", nombre: "Descubrir", nota: "La guía, sin perderte" },
  { href: "/empezar", nombre: "Empezar", nota: "Tres pasos la primera vez" },
  { href: "/orden", nombre: "El orden", nota: "Los módulos, ordenados" },
  { href: "/mapa", nombre: "El mapa", nota: "Dónde está todo" },
];

export function BotonMenuUniversal() {
  const [abierto, setAbierto] = useState(false);
  const [idioma, setIdioma] = useState<keyof typeof TEXTOS>("es");
  const [indice, setIndice] = useState<Indice | null>(null);
  const [damas, setDamas] = useState<string[]>([]);
  const [tirada, setTirada] = useState(0);
  const [familia, setFamilia] = useState<string | null>(null);
  const ruta = usePathname() ?? "/";
  const nav = useNavegador();
  const botonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let vivo = true;
    queueMicrotask(() => {
      if (vivo) setIdioma(idiomaDeLaCasa());
    });
    return () => {
      vivo = false;
    };
  }, []);

  // el índice se trae la primera vez que alguien abre el menú
  useEffect(() => {
    if (!abierto || indice) return;
    let vivo = true;
    import("@/lib/navegacion/indice.json").then((m) => {
      if (vivo) setIndice(m.default as unknown as Indice);
    });
    return () => {
      vivo = false;
    };
  }, [abierto, indice]);

  useEffect(() => {
    if (!abierto) return;
    const alPulsar = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setAbierto(false);
        botonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", alPulsar);
    panelRef.current?.focus();
    return () => window.removeEventListener("keydown", alPulsar);
  }, [abierto]);

  const t = TEXTOS[idioma];
  const suerte = useMemo(
    () => (indice ? descubrir(indice.modulos, { semilla: semillaDelDia() + tirada * 977, cuantas: 3, evitar: damas }) : []),
    [indice, tirada, damas],
  );
  const cifrasIndice = indice ? cifras(indice) : null;

  const otraTirada = useCallback(() => {
    setDamas((d) => [...d, ...suerte.map((m) => m.r)].slice(-12));
    setTirada((x) => x + 1);
  }, [suerte]);

  const recientes = nav.recientes.slice(0, 4);
  const guardados = nav.guardados.length;

  return (
    <>
      <button
        ref={botonRef}
        type="button"
        className="nv-menu-boton"
        onClick={() => setAbierto(true)}
        aria-expanded={abierto}
        aria-haspopup="dialog"
        aria-label={t.menuTitle}
        title={t.menuTitle}
      >
        <span className="nv-menu-signo" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="nv-menu-texto">{t.menu}</span>
      </button>

      {abierto && (
        <div className="nv-velo nv-velo-menu" onMouseDown={(e) => e.target === e.currentTarget && setAbierto(false)}>
          <div className="nv-menu" role="dialog" aria-modal="true" aria-label={t.menuTitle} tabIndex={-1} ref={panelRef}>
            <header className="nv-menu-cabeza">
              <div>
                <p className="nv-menu-marca">VANGUARD</p>
                <h2 className="nv-menu-titulo">{t.menuTitle}</h2>
                <p className="nv-menu-sub">{t.menuSub}</p>
              </div>
              <button type="button" className="nv-menu-cerrar" onClick={() => setAbierto(false)} aria-label={t.close}>
                ×
              </button>
            </header>

            <div className="nv-menu-cuerpo">
              <section className="nv-menu-seccion" aria-labelledby="nv-s1">
                <h3 id="nv-s1" className="nv-menu-h3">
                  {t.personal}
                </h3>
                <div className="nv-menu-rejilla">
                  {LO_TUYO.map((p) => (
                    <Link key={p.href} href={p.href} className="nv-menu-puerta" onClick={() => setAbierto(false)}>
                      <b>{p.nombre}</b>
                      <span>{p.nota}</span>
                      {p.href === "/navegador" && guardados > 0 && <em className="nv-menu-badge">{guardados}</em>}
                    </Link>
                  ))}
                </div>
              </section>

              <section className="nv-menu-seccion" aria-labelledby="nv-s2">
                <h3 id="nv-s2" className="nv-menu-h3">
                  {t.studio}
                </h3>
                <div className="nv-menu-rejilla">
                  {CREA.map((p) => (
                    <Link key={p.href} href={p.href} className="nv-menu-puerta nv-menu-puerta-crea" onClick={() => setAbierto(false)}>
                      <b>{p.nombre}</b>
                      <span>{p.nota}</span>
                    </Link>
                  ))}
                </div>
              </section>

              {recientes.length > 0 && (
                <section className="nv-menu-seccion" aria-labelledby="nv-s3">
                  <h3 id="nv-s3" className="nv-menu-h3">
                    {t.recent}
                  </h3>
                  <ul className="nv-menu-lista">
                    {recientes.map((r) => (
                      <li key={r.ruta}>
                        <Link href={r.ruta} className="nv-menu-fila" onClick={() => setAbierto(false)}>
                          <span className="nv-menu-punto" aria-hidden="true" />
                          <b>{r.titulo}</b>
                          <em>{r.ruta}</em>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              <section className="nv-menu-seccion" aria-labelledby="nv-s4">
                <h3 id="nv-s4" className="nv-menu-h3">
                  {t.categories}
                  {cifrasIndice && <em className="nv-menu-cuenta">{cifrasIndice.modulos} {t.tools.toLowerCase()}</em>}
                </h3>
                <div className="nv-familias">
                  {CATEGORIAS.map((c) => {
                    const modulos = indice?.modulos.filter((m) => m.c === c) ?? [];
                    const abierta = familia === c;
                    return (
                      <div key={c} className="nv-familia" data-abierta={abierta ? "1" : "0"} style={{ ["--cat" as string]: COLOR_CATEGORIA[c] }}>
                        <button type="button" className="nv-familia-cabeza" onClick={() => setFamilia(abierta ? null : c)} aria-expanded={abierta}>
                          <span className="nv-familia-signo" aria-hidden="true" />
                          <b>{NOMBRE_CATEGORIA[c]}</b>
                          <em>{modulos.length}</em>
                          <span className="nv-familia-flecha" aria-hidden="true">
                            {abierta ? "−" : "+"}
                          </span>
                        </button>
                        {abierta && (
                          <ul className="nv-familia-lista">
                            {modulos.map((m) => (
                              <li key={m.id}>
                                <Link href={m.r} className="nv-familia-modulo" onClick={() => setAbierto(false)}>
                                  <b>{m.t}</b>
                                  <span>{m.d?.slice(0, 70)}</span>
                                  {m.e !== "VIVO" && <em className="nv-menu-badge nv-badge-beta">{m.e === "BETA" ? t.beta : m.e}</em>}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>

              <section className="nv-menu-seccion" aria-labelledby="nv-s5">
                <h3 id="nv-s5" className="nv-menu-h3">
                  {t.discover}
                  <button type="button" className="nv-otra" onClick={otraTirada}>
                    {t.random} ↻
                  </button>
                </h3>
                <div className="nv-suerte">
                  {suerte.map((m) => (
                    <Link
                      key={m.id + m.r}
                      href={m.r}
                      className="nv-suerte-item"
                      style={{ ["--cat" as string]: COLOR_COLOR(m.c) }}
                      onClick={() => setAbierto(false)}
                    >
                      <b>{m.t}</b>
                      <span>{m.d}</span>
                    </Link>
                  ))}
                  {!indice && <p className="nv-menu-nota">{t.typeToSearch}…</p>}
                </div>
              </section>

              <section className="nv-menu-seccion" aria-labelledby="nv-s6">
                <h3 id="nv-s6" className="nv-menu-h3">
                  {t.news}
                </h3>
                <div className="nv-menu-rejilla">
                  {LA_CASA.map((p) => (
                    <Link key={p.href} href={p.href} className="nv-menu-puerta" onClick={() => setAbierto(false)}>
                      <b>{p.nombre}</b>
                      <span>{p.nota}</span>
                    </Link>
                  ))}
                </div>
              </section>
            </div>

            <footer className="nv-menu-pie">
              <span>
                {cifrasIndice
                  ? `${cifrasIndice.paginas} ${t.pages.toLowerCase()} · ${cifrasIndice.modulos} ${t.tools.toLowerCase()} · ${cifrasIndice.vivos} ${t.live}`
                  : t.typeToSearch}
              </span>
              <span className="nv-menu-atajo">{t.searchHint}</span>
              <span className="nv-menu-aqui">{ruta}</span>
            </footer>
          </div>
        </div>
      )}
    </>
  );
}

/** El color de familia, con respaldo: nunca un `undefined` en el CSS. */
function COLOR_COLOR(c: keyof typeof COLOR_CATEGORIA): string {
  return COLOR_CATEGORIA[c] ?? "#38bdf8";
}
