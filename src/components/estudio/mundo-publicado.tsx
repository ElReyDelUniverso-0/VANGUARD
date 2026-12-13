"use client";

// v474.0 EL ESTUDIO — UN MUNDO PUBLICADO (abrir, jugar y remezclar).
// Remezclar guarda una COPIA en la sesión del estudio y lleva al creador a
// editarla: el original nunca se modifica (ni por accidente).
import { useState } from "react";
import { idNuevo, type Mundo } from "@/lib/estudio/modelo";
import { remezclar } from "@/lib/estudio/publicar";
import { guardarSesion, anadirVersion } from "@/lib/estudio/historial";
import { textos } from "@/lib/estudio/idiomas";
import { Reproductor } from "./reproductor";
import "./estudio.css";

export function MundoPublicado({
  mundo,
  autor,
  itemId,
  idioma = "es",
}: {
  mundo: Mundo;
  autor: string;
  itemId: string;
  idioma?: string;
}) {
  const t = textos(idioma);
  const [aviso, setAviso] = useState("");

  function remezclarAhora() {
    try {
      const copia = remezclar(mundo, idNuevo());
      guardarSesion(localStorage, copia, anadirVersion([], copia));
      window.location.href = "/estudio";
    } catch {
      setAviso(t.limits);
    }
  }

  return (
    <div className="vg-est">
      <div className="vg-est-galeria" style={{ maxWidth: 760 }}>
        <div className="vg-est-marca">VANGUARD<small>MUNDO PUBLICADO · {itemId.slice(0, 8)}</small></div>
        <h1 className="vg-est-h1" style={{ fontSize: "clamp(20px,3.4vw,28px)" }}>{mundo.nombre}</h1>
        <p className="vg-est-sub" style={{ marginBottom: 12 }}>
          {autor} · {mundo.objetos.length} objetos · {mundo.reglas.length} reglas ·{" "}
          {mundo.variables.map((v) => `${v.nombre}:${v.valor}`).join(" · ") || "sin marcadores"}
        </p>

        <Reproductor mundo={mundo} t={t} alturaMaxima={620} />

        <div className="vg-est-fila" style={{ marginTop: 12, flexWrap: "wrap" }}>
          <button className="vg-est-btn principal" onClick={remezclarAhora}>{t.remix} →</button>
          <a className="vg-est-btn" href="/estudio">{t.workspace}</a>
          <a className="vg-est-btn" href="/estudio/galeria">{t.gallery}</a>
        </div>

        {aviso && <div className="vg-est-error">{aviso}</div>}
        <p className="vg-est-nota" style={{ marginTop: 12 }}>{t.limits}</p>
      </div>
    </div>
  );
}
