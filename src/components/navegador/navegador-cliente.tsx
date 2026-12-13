"use client";

// ══════════════════════════════════════════════════════════════════════
// v475.0 · /navegador — LA CASA DE LA NAVEGACIÓN
//
// Aquí vive lo que hace que uno no se pierda: pestañas abiertas, hacia
// dónde puede volver, qué guardó, en qué colección y qué sesiones dejó
// aparcadas. Todo en el navegador de la persona (localStorage), y se dice
// en voz alta: la casa no guarda por dónde andas.
// ══════════════════════════════════════════════════════════════════════
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { Indice } from "@/lib/navegacion/universal";
import { COLOR_CATEGORIA, NOMBRE_CATEGORIA } from "@/lib/navegacion/universal";
import { descubrir, semillaDelDia } from "@/lib/navegacion/descubrir";
import { TEXTOS, idiomaDeLaCasa } from "@/lib/navegacion/idiomas";
import { navegador, useNavegador } from "./almacen-cliente";

function hace(ts: number): string {
  if (!ts) return "—";
  const s = Math.max(0, Math.round((Date.now() - ts) / 1000));
  if (s < 60) return "ahora mismo";
  if (s < 3600) return `hace ${Math.round(s / 60)} min`;
  if (s < 86400) return `hace ${Math.round(s / 3600)} h`;
  return `hace ${Math.round(s / 86400)} d`;
}

export function NavegadorCliente() {
  const nav = useNavegador();
  const router = useRouter();
  const [idioma, setIdioma] = useState<keyof typeof TEXTOS>("es");
  const [indice, setIndice] = useState<Indice | null>(null);
  const [nombreSesion, setNombreSesion] = useState("");
  const [tirada, setTirada] = useState(0);
  const [coleccion, setColeccion] = useState<string>("Todas");

  useEffect(() => {
    let vivo = true;
    queueMicrotask(() => {
      if (vivo) setIdioma(idiomaDeLaCasa());
    });
    return () => {
      vivo = false;
    };
  }, []);

  useEffect(() => {
    let vivo = true;
    import("@/lib/navegacion/indice.json").then((m) => {
      if (vivo) setIndice(m.default as unknown as Indice);
    });
    return () => {
      vivo = false;
    };
  }, []);

  const t = TEXTOS[idioma];
  const suerte = useMemo(() => (indice ? descubrir(indice.modulos, { semilla: semillaDelDia() + tirada * 131, cuantas: 4 }) : []), [indice, tirada]);
  const activa = nav.pestanas.find((p) => p.id === nav.activa) ?? null;
  const colecciones = coleccion === "Todas" ? null : nav.guardados.filter((g) => g.coleccion === coleccion);

  const ir = (ruta: string, enPestana = false) => {
    if (enPestana) navegador.abrirEnPestana(ruta);
    else if (nav.pestanas.length > 0) navegador.abrir(ruta);
    else navegador.visitar(ruta);
    router.push(ruta);
  };

  return (
    <div className="nv-pag">
      <header className="nv-pag-cabeza">
        <p className="nv-pag-marca">
          VANGUARD<small>{t.navigator}</small>
        </p>
        <h1 className="nv-pag-titulo">
          {t.navigator} <span>·</span> {nav.pestanas.length} {t.tabs.toLowerCase()} · {nav.recientes.length} {t.recent.toLowerCase()}
        </h1>
        <p className="nv-pag-sub">
          Pestañas, historial, guardados y sesiones, en tu navegador. La casa no guarda por dónde andas: esto vive en tu equipo y se borra
          cuando tú quieras. <b>{t.searchHint}</b>
        </p>
        <div className="nv-pag-acciones">
          <button type="button" className="nv-btn principal" onClick={() => { navegador.abrirEnPestana("/navegador"); ir("/"); }}>
            {t.newTab}
          </button>
          <button type="button" className="nv-btn" onClick={() => navegador.abrirEnPestana(activa?.ruta ?? "/navegador")}>
            {t.openTab}
          </button>
          <Link href="/" className="nv-btn">
            {t.home}
          </Link>
        </div>
      </header>

      {/* ── PESTAÑAS ── */}
      <section className="nv-pag-seccion" aria-labelledby="nv-p1">
        <div className="nv-pag-seccion-cabeza">
          <h2 id="nv-p1">{t.tabs}</h2>
          <div className="nv-pag-botones">
            <input
              className="nv-input"
              value={nombreSesion}
              onChange={(e) => setNombreSesion(e.target.value)}
              placeholder={t.saveSession}
              aria-label={t.saveSession}
              maxLength={60}
            />
            <button
              type="button"
              className="nv-btn"
              onClick={() => {
                navegador.guardarSesion(nombreSesion || undefined);
                setNombreSesion("");
              }}
              disabled={nav.pestanas.length === 0}
            >
              {t.saveSession}
            </button>
          </div>
        </div>
        {nav.pestanas.length === 0 ? (
          <p className="nv-vacio-mini">{t.noTabs}</p>
        ) : (
          <ul className="nv-tabla">
            {nav.pestanas.map((p) => (
              <li key={p.id} className="nv-tabla-fila" data-on={p.id === nav.activa ? "1" : "0"}>
                <button type="button" className="nv-tabla-titulo" onClick={() => { navegador.activar(p.id); router.push(p.ruta); }}>
                  {p.fijada ? "★ " : ""}
                  {p.titulo}
                </button>
                <span className="nv-tabla-ruta">{p.ruta}</span>
                <span className="nv-tabla-acciones">
                  <button type="button" className="nv-mini" onClick={() => navegador.fijar(p.id)} aria-label={t.pin}>
                    {p.fijada ? t.unpin : t.pin}
                  </button>
                  <button type="button" className="nv-mini" onClick={() => navegador.guardar(p.ruta, "Favoritos", p.titulo)}>
                    {t.save}
                  </button>
                  <button type="button" className="nv-mini nv-mini-peligro" onClick={() => navegador.cerrar(p.id)}>
                    {t.closeTab}
                  </button>
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* ── RECIENTES ── */}
      <section className="nv-pag-seccion" aria-labelledby="nv-p2">
        <div className="nv-pag-seccion-cabeza">
          <h2 id="nv-p2">{t.recent}</h2>
          <span className="nv-pag-cuenta">{nav.visitas} {t.visits}</span>
        </div>
        {nav.recientes.length === 0 ? (
          <p className="nv-vacio-mini">{t.noRecent}</p>
        ) : (
          <ul className="nv-recientes">
            {nav.recientes.map((r) => (
              <li key={r.ruta + r.ts}>
                <button type="button" className="nv-reciente" onClick={() => ir(r.ruta, true)} title={r.ruta}>
                  <b>{r.titulo}</b>
                  <span>{r.ruta}</span>
                  <em>{hace(r.ts)}</em>
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* ── GUARDADOS Y COLECCIONES ── */}
      <section className="nv-pag-seccion" aria-labelledby="nv-p3">
        <div className="nv-pag-seccion-cabeza">
          <h2 id="nv-p3">
            {t.saved} <span className="nv-pag-cuenta">{nav.guardados.length}</span>
          </h2>
          <div className="nv-pag-botones">
            <button type="button" className="nv-chip" data-on={coleccion === "Todas" ? "1" : "0"} onClick={() => setColeccion("Todas")}>
              {t.all}
            </button>
            {nav.colecciones.map((c) => (
              <button key={c.nombre} type="button" className="nv-chip" data-on={coleccion === c.nombre ? "1" : "0"} onClick={() => setColeccion(c.nombre)} style={{ ["--cat" as string]: c.color }}>
                {c.nombre}
              </button>
            ))}
          </div>
        </div>
        {nav.guardados.length === 0 ? (
          <p className="nv-vacio-mini">{t.noSaved}</p>
        ) : (
          <ul className="nv-tabla">
            {(colecciones ?? nav.guardados).map((g) => (
              <li key={g.ruta + g.coleccion} className="nv-tabla-fila">
                <button type="button" className="nv-tabla-titulo" onClick={() => ir(g.ruta, true)}>
                  {g.titulo}
                </button>
                <span className="nv-tabla-ruta">{g.ruta}</span>
                <span className="nv-tabla-acciones">
                  <em className="nv-coleccion-sello">{g.coleccion}</em>
                  <button type="button" className="nv-mini nv-mini-peligro" onClick={() => navegador.soltar(g.ruta, g.coleccion)}>
                    {t.unsave}
                  </button>
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* ── SESIONES ── */}
      <section className="nv-pag-seccion" aria-labelledby="nv-p4">
        <div className="nv-pag-seccion-cabeza">
          <h2 id="nv-p4">{t.session}</h2>
          <span className="nv-pag-cuenta">{nav.sesiones.length}</span>
        </div>
        {nav.sesiones.length === 0 ? (
          <p className="nv-vacio-mini">{t.nothing}</p>
        ) : (
          <ul className="nv-tabla">
            {nav.sesiones.map((s) => (
              <li key={s.id} className="nv-tabla-fila">
                <span className="nv-tabla-titulo">{s.nombre}</span>
                <span className="nv-tabla-ruta">
                  {s.rutas.length} {t.tabs.toLowerCase()} · {hace(s.ts)}
                </span>
                <span className="nv-tabla-acciones">
                  <button type="button" className="nv-mini" onClick={() => { navegador.restaurarSesion(s.id); router.push(s.rutas[0] ?? "/"); }}>
                    {t.restore}
                  </button>
                  <button type="button" className="nv-mini nv-mini-peligro" onClick={() => navegador.borrarSesion(s.id)}>
                    ×
                  </button>
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* ── DESCUBRIR ── */}
      <section className="nv-pag-seccion" aria-labelledby="nv-p5">
        <div className="nv-pag-seccion-cabeza">
          <h2 id="nv-p5">{t.discover}</h2>
          <button type="button" className="nv-otra" onClick={() => setTirada((x) => x + 1)}>
            {t.random} ↻
          </button>
        </div>
        <div className="nv-suerte">
          {suerte.map((m) => (
            <button key={m.id} type="button" className="nv-suerte-item" style={{ ["--cat" as string]: COLOR_CATEGORIA[m.c] }} onClick={() => ir(m.r, true)}>
              <b>{m.t}</b>
              <span>
                {NOMBRE_CATEGORIA[m.c]} · {m.d}
              </span>
            </button>
          ))}
        </div>
      </section>

      <p className="nv-pag-nota">
        Todo lo de esta página se guarda solo en tu navegador. Si borras los datos del sitio, se va con ellos — y no pasa nada: la casa sigue
        entera.
      </p>
    </div>
  );
}
