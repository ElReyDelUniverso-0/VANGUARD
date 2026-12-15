"use client";

// ═══════════════════════════════════════════════════════════════════════════
// v473.1 · MISIÓN 003 — LA INCORPORACIÓN (3 pasos, ningún formulario)
//
//   PASO 1 · una pregunta, seis respuestas y una salida por libre.
//   PASO 2 · TRES salas reales, con el porqué de cada una y su primer paso.
//            Lo que ya pisó no se le repite: se recalcula en vivo.
//   PASO 3 · dónde está su progreso, qué insignias tiene, qué le falta y la
//            medida de las cuatro preguntas del punto 7.
//
// Nunca obliga a nada: en cada paso se puede saltar a explorar. No pide
// correo, ni nombre, ni cuenta. Todo lo que recuerda vive en su aparato.
// ═══════════════════════════════════════════════════════════════════════════

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import type { Ficha } from "@/lib/descubrimiento/fichas";
import { leer, progresoVacio, type Progreso } from "@/lib/descubrimiento/progreso";
import { INTERESES, interesPorId, recomendarPorInteres } from "@/lib/mision003/intereses";
import {
  INSIGNIAS,
  enviarSenal,
  fijarInteres,
  marcarPaso,
  marcarSala,
  marcarUso,
  medidaVacia,
  resumenEmbudo,
  type Medida,
} from "@/lib/mision003/embudo";

type Etapa = 1 | 2 | 3;

export function EmpezarCliente() {
  const [etapa, setEtapa] = useState<Etapa>(1);
  const [medida, setMedida] = useState<Medida>(() => medidaVacia(0));
  const [progreso, setProgreso] = useState<Progreso>(() => progresoVacio(0));
  const [interes, setInteres] = useState<string | null>(null);
  const [listo, setListo] = useState(false);
  const moverFoco = useRef(false);
  const cambiarEtapa = useCallback((n: Etapa) => {
    moverFoco.current = true;
    setEtapa(n);
  }, []);
  useEffect(() => {
    if (moverFoco.current) {
      moverFoco.current = false;
      document.getElementById(`m3-p${etapa}`)?.focus();
    }
  }, [etapa]);

  // Todo se lee en el navegador: el servidor no sabe nada de ti (ni falta).
  useEffect(() => {
    const m = marcarPaso("llega");
    setMedida(m);
    setProgreso(leer());
    if (m.interes || m.porLibre) {
      setInteres(m.interes);
      setEtapa(2);
    }
    setListo(true);
    enviarSenal("llega");
  }, []);

  const elegir = useCallback((id: string | null) => {
    const m = fijarInteres(id, id === null);
    setMedida(m);
    setInteres(id);
    cambiarEtapa(2);
    enviarSenal("elige");
  }, [cambiarEtapa]);

  const recomendadas = useMemo<Ficha[]>(
    () => etapa === 2 ? recomendarPorInteres(interes, progreso, 3) : [],
    [etapa, interes, progreso],
  );

  const interesElegido = interesPorId(interes);

  const abrir = useCallback((href: string, herramienta = false) => {
    setMedida(marcarSala(href));
    enviarSenal("abre");
    if (herramienta) {
      setMedida(marcarUso());
      enviarSenal("usa");
    }
  }, []);

  const insignias = useMemo(() => new Set(medida.insignias), [medida.insignias]);
  const respuestas = useMemo(() => resumenEmbudo(medida), [medida]);

  // El paso 1 NO espera a nada: la pregunta y las seis respuestas salen ya en el
  // HTML del servidor (primer trazo rápido y legible sin JavaScript). Solo lo que
  // depende de lo que el aparato recuerda (tu interés, tus insignias) se ajusta
  // después de montar. `listo` sigue gobernando el paso 3.
  return (
    <div className="m3-envoltorio" id="m3-guia">
      <ol className="m3-pasos" aria-label="Pasos de la incorporación">
        {([1, 2, 3] as Etapa[]).map((n) => (
          <li key={n} aria-current={n === etapa ? "step" : undefined} className={n === etapa ? "m3-paso m3-paso--aqui" : n < etapa ? "m3-paso m3-paso--hecho" : "m3-paso"}>
            <span className="m3-paso-num">{n}</span>
            <span className="m3-paso-txt">
              {n === 1 ? "Qué te trae aquí" : n === 2 ? "Por dónde empezar" : "Dónde estás"}
            </span>
          </li>
        ))}
      </ol>

      {/* ─────────────────────────── PASO 1 ─────────────────────────── */}
      {etapa === 1 && (
        <section className="m3-panel" aria-labelledby="m3-p1">
          <h2 id="m3-p1" tabIndex={-1} className="m3-titulo">¿Qué te trae aquí hoy?</h2>
          <p className="m3-sub">
            Una respuesta y ya está: no hay formulario, no hay cuenta, no hay correo. Se puede cambiar
            cuando quieras y no se guarda en ningún servidor.
          </p>
          <div className="m3-intereses">
            {INTERESES.map((i) => (
              <button
                key={i.id}
                type="button"
                className="m3-interes"
                onClick={() => elegir(i.id)}
                aria-label={`${i.titulo}. ${i.ejemplo}`}
              >
                <span className="m3-interes-signo" aria-hidden="true">{i.signo}</span>
                <span className="m3-interes-titulo">{i.titulo}</span>
                <span className="m3-interes-ej">{i.ejemplo}</span>
              </button>
            ))}
          </div>
          <div className="m3-salidas">
            <button type="button" className="m3-libre" onClick={() => elegir(null)}>
              Prefiero explorar por mi cuenta →
            </button>
            <Link href="/descubrir" className="m3-enlace-tenue">
              Ver primero todas las salas
            </Link>
          </div>
        </section>
      )}

      {/* ─────────────────────────── PASO 2 ─────────────────────────── */}
      {etapa === 2 && (
        <section className="m3-panel" aria-labelledby="m3-p2">
          <h2 id="m3-p2" tabIndex={-1} className="m3-titulo">
            {interesElegido ? `Empezar por aquí: ${interesElegido.titulo.toLowerCase()}` : "Tres puertas para empezar"}
          </h2>
          <p className="m3-sub">
            {interesElegido
              ? "Elegimos salas para tu interés, con preferencia por las que todavía no has visitado."
              : "No hace falta elegir un tema. Puedes empezar por cualquiera de estas salas."}
          </p>

          <div className="m3-fichas">
            {recomendadas.map((f, i) => (
              <article key={f.href} className="m3-ficha">
                <p className="m3-ficha-meta">
                  <span className="m3-ficha-num">{String(i + 1).padStart(2, "0")}</span>
                  {f.divisionNombre} · {f.nivel === "sin prisa" ? "2 min" : "a fondo"}
                </p>
                <h3 className="m3-ficha-nombre">{f.nombre}</h3>
                <p className="m3-ficha-que">{f.que}</p>
                <p className="m3-ficha-paso">
                  <strong>Primer paso:</strong> {f.primerPaso}
                </p>
                {f.ejemplos[0] && <p className="m3-ficha-ej">Por ejemplo: {f.ejemplos[0]}</p>}
                <Link href={f.href} className="m3-abrir" onClick={() => abrir(f.href)}>
                  Abrir {f.nombre} →
                </Link>
              </article>
            ))}
          </div>

          <div className="m3-salidas">
            <button type="button" className="m3-libre" onClick={() => cambiarEtapa(1)}>
              ← Cambiar lo que busco
            </button>
            <button type="button" className="m3-libre" onClick={() => cambiarEtapa(3)}>
              Ya sé por dónde voy →
            </button>
          </div>
        </section>
      )}

      {/* ─────────────────────────── PASO 3 ─────────────────────────── */}
      {etapa === 3 && (
        <section className="m3-panel" aria-labelledby="m3-p3">
          <h2 id="m3-p3" tabIndex={-1} className="m3-titulo">Dónde estás (y qué te queda)</h2>
          <p className="m3-sub">
            Esto vive solo en este aparato. No hay rachas, ni premios por entrar todos los días, ni
            avisos para que vuelvas: una insignia se gana una vez y no se pierde nunca.
          </p>

          <div className="m3-insignias">
            {!listo ? (
              <p className="m3-cargando" aria-busy="true">Leyendo lo que este aparato recuerda…</p>
            ) : null}
            {INSIGNIAS.map((ins) => {
              const tiene = insignias.has(ins.id);
              return (
                <div key={ins.id} className={tiene ? "m3-insignia m3-insignia--si" : "m3-insignia"}>
                  <span className="m3-insignia-marca" aria-hidden="true">{tiene ? "✦" : "○"}</span>
                  <div>
                    <p className="m3-insignia-nombre">
                      {ins.nombre} <span className="m3-insignia-estado">{tiene ? "conseguida" : "pendiente"}</span>
                    </p>
                    <p className="m3-insignia-req">{tiene ? ins.porque : ins.requisito}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <h3 className="m3-mini-titulo">Lo que la casa mide (y solo esto)</h3>
          <div className="m3-medida">
            {respuestas.map((r) => (
              <div key={r.pregunta} className="m3-medida-fila">
                <p className="m3-medida-p">{r.pregunta}</p>
                <p className="m3-medida-r">{r.respuesta}</p>
                <p className="m3-medida-d">{r.detalle}</p>
              </div>
            ))}
          </div>

          <h3 className="m3-mini-titulo">Siguiente puerta</h3>
          <div className="m3-puertas">
            <Link href="/descubrir" className="m3-puerta">Descubrir todas las salas</Link>
            <Link href="/buscar" className="m3-puerta">Buscar algo concreto</Link>
            <Link href="/colecciones" className="m3-puerta">Recorridos guiados</Link>
            <Link href="/mundos" className="m3-puerta" onClick={() => abrir("/mundos", true)}>
              Mundos y simuladores
            </Link>
            <Link href="/creadores" className="m3-puerta">Crear y publicar</Link>
            <Link href="/comunidad" className="m3-puerta">Mi comunidad y modo seguro</Link>
            <Link href="/medida" className="m3-puerta">La medida: ¿sirve de algo?</Link>
            <Link href="/" className="m3-puerta m3-puerta--tenue">Volver a la portada</Link>
          </div>
        </section>
      )}

      <p className="m3-pie">
        Nada de esto necesita cuenta ni registro.{" "}
        <Link href="/metodologia" className="m3-enlace-tenue">Cómo se mide la casa</Link>
        {" · "}
        <button type="button" className="m3-borrar" onClick={() => borrarTodo()}>
          Olvidar lo que este aparato recuerda de mí
        </button>
      </p>
    </div>
  );
}

function borrarTodo() {
  try {
    window.localStorage.removeItem("vg:mision003:v1");
    window.location.reload();
  } catch {
    /* sin almacenamiento */
  }
}
