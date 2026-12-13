"use client";

// ============================================================
// v474.0 EL ESTUDIO — EL CONTRATO DE PUBLICACIÓN, A LA VISTA
// El creador ve la lista exacta de lo que falta; el servidor re-verifica con
// el MISMO módulo (publicar.ts + modelo.ts). Si la casa dice que no, se
// explica por qué: nada de "error inesperado".
// ============================================================

import { useState } from "react";
import { envioDePublicacion, requisitos, type Requisito } from "@/lib/estudio/publicar";
import { ErrorEstudio, type Mundo } from "@/lib/estudio/modelo";
import type { textos } from "@/lib/estudio/idiomas";

type T = ReturnType<typeof textos>;

export function Publicar({
  mundo,
  t,
  autorInicial,
  onCerrar,
  onPublicado,
}: {
  mundo: Mundo;
  t: T;
  autorInicial: string;
  onCerrar: () => void;
  onPublicado: (id: string) => void;
}) {
  const [autor, setAutor] = useState(autorInicial);
  const [estado, setEstado] = useState<"listo" | "enviando">("listo");
  const [error, setError] = useState("");
  const [aviso, setAviso] = useState("");
  const revision = requisitos(mundo);

  const NOMBRE: Record<Requisito, keyof T> = {
    nombre: "needName",
    objetos: "needObjects",
    personaje: "needCharacter",
    regla: "needRule",
    tamano: "needSize",
  };

  async function publicar() {
    setError("");
    setAviso("");
    setEstado("enviando");
    try {
      const envio = envioDePublicacion(mundo, autor.trim() || "ANÓNIMO");
      const r = await fetch("/api/ugc", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(envio),
      });
      const datos = (await r.json()) as {
        item?: { id: string; status: string };
        eliminated?: boolean;
        reason?: string;
        verdict?: string;
        error?: string;
      };
      if (datos.eliminated) {
        setError(`${datos.verdict ?? "INAPROPIADO"}: ${datos.reason ?? ""}`);
        setEstado("listo");
        return;
      }
      if (!r.ok) {
        setError(datos.error ?? `${t.publishFail} (${r.status})`);
        setEstado("listo");
        return;
      }
      if (datos.item) {
        try {
          localStorage.setItem("vanguard:estudio:autor", autor.trim().slice(0, 24));
        } catch {
          /* sin permiso de almacenamiento: no es un fallo de la publicación */
        }
        if (datos.item.status !== "APROBADO") {
          setAviso("Tu mundo entró en revisión: el moderador lo mira antes de publicarlo.");
        }
        onPublicado(datos.item.id);
        return;
      }
      setError(t.publishFail);
      setEstado("listo");
    } catch (e) {
      setError(e instanceof ErrorEstudio ? `${e.codigo}` : `${t.publishFail}`);
      setEstado("listo");
    }
  }

  return (
    <div className="vg-est-velo" role="dialog" aria-modal="true" aria-label={t.publish}>
      <div className="vg-est-modal">
        <div className="vg-est-fila" style={{ justifyContent: "space-between" }}>
          <strong style={{ letterSpacing: ".14em", fontSize: 12 }}>{t.publish.toUpperCase()}</strong>
          <button className="vg-est-btn mini" onClick={onCerrar} aria-label={t.stop}>×</button>
        </div>

        <p className="vg-est-nota" style={{ marginTop: 8 }}>{t.checks}</p>
        <div style={{ margin: "6px 0 10px" }}>
          {(["nombre", "objetos", "personaje", "regla", "tamano"] as Requisito[]).map((r) => {
            const ok = !revision.faltan.includes(r);
            return (
              <div key={r} className={`vg-est-check ${ok ? "ok" : "no"}`}>
                <span aria-hidden>{ok ? "✓" : "✕"}</span>
                <span>{t[NOMBRE[r]]}</span>
              </div>
            );
          })}
        </div>

        <div className="vg-est-nota">
          {revision.cifras.objetos} objetos · {revision.cifras.personajes} personajes · {revision.cifras.reglas} reglas ·{" "}
          {(revision.cifras.bytes / 1024).toFixed(1)} KB / {(revision.cifras.maxBytes / 1024).toFixed(0)} KB
        </div>

        <label className="vg-est-label">{t.author}</label>
        <input
          className="vg-est-input"
          value={autor}
          maxLength={24}
          placeholder="ANÓNIMO"
          onChange={(e) => setAutor(e.target.value)}
        />
        <p className="vg-est-nota">{t.authorHint}</p>

        {error && <div className="vg-est-error">{error}</div>}
        {aviso && <div className="vg-est-aviso">{aviso}</div>}

        <div className="vg-est-fila" style={{ marginTop: 12 }}>
          <button
            className="vg-est-btn principal"
            style={{ flex: 1 }}
            disabled={!revision.ok || estado === "enviando"}
            onClick={publicar}
          >
            {estado === "enviando" ? t.publishing : t.publish}
          </button>
          <button className="vg-est-btn" onClick={onCerrar}>{t.stop}</button>
        </div>

        <p className="vg-est-nota" style={{ marginTop: 10 }}>
          {t.limits}
        </p>
      </div>
    </div>
  );
}
