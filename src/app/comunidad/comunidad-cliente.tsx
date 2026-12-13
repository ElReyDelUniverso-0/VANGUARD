"use client";

// ═══════════════════════════════════════════════════════════════════════════
// v473.2 · MISIÓN 003 — MI COMUNIDAD (seguir, guardar, galería y modo seguro)
//
// Una sola pantalla para las tres cosas que faltaban del punto 4: a quién
// sigues, qué te has guardado y qué puedes ver con el modo seguro encendido.
//
// Sin cuenta: tus seguidos y tus guardados viven en tu aparato. Lo único que
// viene de la red son las OBRAS PÚBLICAS ya aprobadas de la casa.
// ═══════════════════════════════════════════════════════════════════════════

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  alternarSigue,
  guardarObra,
  leerComunidad,
  obrasPublicas,
  soltarObra,
  valoracionMedia,
  type Comunidad,
  type ObraLite,
} from "@/lib/mision003/comunidad";
import {
  conMenor,
  efectosDe,
  guardarSeguridad,
  leerSeguridad,
  puertasVisibles,
  seguridadVacia,
  type Seguridad,
} from "@/lib/mision003/seguridad";
import type { Reto } from "@/lib/mision003/reto";

type Props = { reto: Reto };

export function ComunidadCliente({ reto }: Props) {
  const [com, setCom] = useState<Comunidad>({ v: 1, sigue: [], guardadas: [], salas: [] });
  // arranca con los valores por defecto para que los interruptores salgan YA en el
  // HTML del servidor: una protección de menores no puede depender de que cargue el JS
  const [seg, setSeg] = useState<Seguridad>(() => seguridadVacia(0));
  const [vitrina, setVitrina] = useState<ObraLite[]>([]);
  const [cargando, setCargando] = useState(true);
  const [busqueda, setBusqueda] = useState("");

  useEffect(() => {
    setCom(leerComunidad());
    setSeg(leerSeguridad());
    obrasPublicas({ limite: 24 })
      .then((o) => setVitrina(o))
      .catch(() => setVitrina([]))
      .finally(() => setCargando(false));
  }, []);

  const puertas = useMemo(() => puertasVisibles(seg), [seg]);

  const cerrarSesionSegura = useCallback((s: Seguridad) => {
    setSeg(guardarSeguridad(s));
  }, []);

  const seguir = useCallback((alias: string) => setCom(alternarSigue(alias)), []);
  const guardar = useCallback(
    (o: ObraLite) => setCom(guardarObra({ id: o.id, titulo: o.titulo, autor: o.autor, resumen: o.resumen })),
    [],
  );
  const soltar = useCallback((id: string) => setCom(soltarObra(id)), []);

  const filtradas = useMemo(() => {
    const q = busqueda.trim().toLowerCase();
    if (!q) return vitrina;
    return vitrina.filter((o) => `${o.titulo} ${o.resumen} ${o.autor} ${o.etiquetas.join(" ")}`.toLowerCase().includes(q));
  }, [vitrina, busqueda]);

  const guardadoIds = useMemo(() => new Set(com.guardadas.map((g) => g.id)), [com.guardadas]);

  return (
    <div className="m3c-envoltorio">
      {/* ─── MODO SEGURO ─────────────────────────────────────────────── */}
      <section className="m3c-panel" aria-labelledby="m3c-seg">
        <h2 id="m3c-seg" className="m3c-titulo">Modo seguro</h2>
        <p className="m3c-sub">
          Para quien lo elija —y, en particular, si eres menor—. Aquí no se verifica la edad de
          nadie: esto es una decisión tuya, y la casa la respeta.
        </p>
        <>
          <div className="m3c-switches">
              <label className="m3c-switch">
                <input
                  type="checkbox"
                  checked={seg.menor}
                  onChange={(e) => cerrarSesionSegura(conMenor(seg, e.target.checked))}
                />
                <span>
                  <strong>Soy menor de edad</strong>
                  <em>Oculta publicar y moderar. Enciende las otras dos protecciones.</em>
                </span>
              </label>
              <label className="m3c-switch">
                <input
                  type="checkbox"
                  checked={seg.sinSalidas}
                  onChange={(e) => cerrarSesionSegura({ ...seg, sinSalidas: e.target.checked })}
                />
                <span>
                  <strong>No enseñar enlaces de fuera</strong>
                  <em>La casa no te manda a webs externas.</em>
                </span>
              </label>
              <label className="m3c-switch">
                <input
                  type="checkbox"
                  checked={seg.perfilPrivado}
                  onChange={(e) => cerrarSesionSegura({ ...seg, perfilPrivado: e.target.checked })}
                />
                <span>
                  <strong>Perfil y guardados privados</strong>
                  <em>No salen de este aparato. Nunca se envían.</em>
                </span>
              </label>
            </div>
          <ul className="m3c-efectos">
            {efectosDe(seg).map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </>

        <p className="m3c-nota">
          Lo que la casa YA hace en el servidor, se elija lo que se elija: publicar y comentar pasa
          por moderación automática (<code>moderateUgc</code>) antes de verse. No hay ningún camino
          que escriba sin pasar por ahí.
        </p>

        <div className="m3c-puertas">
          {puertas.map((p) => (
            <Link key={p.href} href={p.href} className="m3c-puerta">
              {p.nombre}
              <em>{p.porque}</em>
            </Link>
          ))}
        </div>
      </section>

      {/* ─── RETO DE LA SEMANA ───────────────────────────────────────── */}
      <section className="m3c-panel" aria-labelledby="m3c-reto">
        <h2 id="m3c-reto" className="m3c-titulo">Reto de la semana · {reto.semana}</h2>
        <p className="m3c-reto-titulo">{reto.titulo}</p>
        <p className="m3c-sub">{reto.que}</p>
        <ul className="m3c-lista">
          {reto.salas.map((s) => (
            <li key={s.href}>
              <Link href={s.href} className="m3c-enlace">{s.nombre}</Link>
              <span className="m3c-tenue"> — {s.primerPaso}</span>
            </li>
          ))}
        </ul>
        <p className="m3c-letra">
          Premio: {reto.premio}. <strong>{reto.letra}</strong>
        </p>
      </section>

      {/* ─── A QUIÉN SIGUES ──────────────────────────────────────────── */}
      <section className="m3c-panel" aria-labelledby="m3c-sig">
        <h2 id="m3c-sig" className="m3c-titulo">A quién sigues ({com.sigue.length})</h2>
        {com.sigue.length === 0 ? (
          <p className="m3c-sub">
            Todavía a nadie. Abajo, en la vitrina, pulsa «Seguir» en el creador que te interese: sus
            obras quedarán aquí a mano.
          </p>
        ) : (
          <ul className="m3c-lista">
            {com.sigue.map((alias) => (
              <li key={alias}>
                <Link href={`/creadores/perfil/${encodeURIComponent(alias)}`} className="m3c-enlace">
                  @{alias}
                </Link>
                <button type="button" className="m3c-mini" onClick={() => seguir(alias)}>
                  dejar de seguir
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* ─── VITRINA ─────────────────────────────────────────────────── */}
      <section className="m3c-panel" aria-labelledby="m3c-vit">
        <h2 id="m3c-vit" className="m3c-titulo">La vitrina de la casa</h2>
        <p className="m3c-sub">
          Solo lo aprobado por moderación. Guarda lo que te sirva o sigue a quien lo hizo.
        </p>
        <input
          className="m3c-buscar"
          type="search"
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          placeholder="Buscar una obra o un creador…"
          aria-label="Buscar en la vitrina"
        />
        {cargando ? (
          <p className="m3c-sub" aria-busy="true">Leyendo la vitrina…</p>
        ) : filtradas.length === 0 ? (
          <p className="m3c-sub">
            No hay obras que enseñar{busqueda ? ` para «${busqueda}»` : ""}. La vitrina está vacía o
            no responde ahora mismo: no es un error tuyo.
          </p>
        ) : (
          <div className="m3c-rejilla">
            {filtradas.map((o) => {
              const media = valoracionMedia(o);
              return (
                <article key={o.id} className="m3c-obra">
                  <p className="m3c-obra-clase">{o.clase}{o.destacada ? " · destacada" : ""}</p>
                  <h3 className="m3c-obra-titulo">
                    <Link href={`/creadores/obra/${o.id}`} className="m3c-enlace">{o.titulo}</Link>
                  </h3>
                  <p className="m3c-obra-resumen">{o.resumen}</p>
                  <p className="m3c-obra-meta">
                    @{o.autor}
                    {media !== null ? ` · ${media.toFixed(1)}/5 (${o.valoracion.n})` : " · sin valorar"}
                  </p>
                  <div className="m3c-obra-botones">
                    <button type="button" className="m3c-mini" onClick={() => (guardadoIds.has(o.id) ? soltar(o.id) : guardar(o))}>
                      {guardadoIds.has(o.id) ? "Quitar de guardados" : "Guardar"}
                    </button>
                    <button type="button" className="m3c-mini" onClick={() => seguir(o.autor)}>
                      {com.sigue.includes((o.autor ?? "").toLowerCase()) ? "Siguiendo" : `Seguir a @${o.autor}`}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* ─── GUARDADOS ───────────────────────────────────────────────── */}
      <section className="m3c-panel" aria-labelledby="m3c-gua">
        <h2 id="m3c-gua" className="m3c-titulo">Tu galería ({com.guardadas.length})</h2>
        {com.guardadas.length === 0 ? (
          <p className="m3c-sub">Vacía. Lo que guardes en la vitrina aparece aquí, con su autor.</p>
        ) : (
          <ul className="m3c-lista">
            {com.guardadas.map((g) => (
              <li key={g.id}>
                <Link href={`/creadores/obra/${g.id}`} className="m3c-enlace">{g.titulo}</Link>
                <span className="m3c-tenue"> — @{g.autor}</span>
                <button type="button" className="m3c-mini" onClick={() => soltar(g.id)}>
                  quitar
                </button>
              </li>
            ))}
          </ul>
        )}
        <p className="m3c-nota">
          Tu galería vive en este aparato. Si no quieres que se quede, se borra desde{" "}
          <Link href="/empezar" className="m3c-enlace">/empezar</Link> con un botón.
        </p>
      </section>
    </div>
  );
}
