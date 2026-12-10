"use client";

import { useState } from "react";
import { useT, type Lang } from "@/lib/i18n";
import { ACCESOS, TEMAS, filtrarFuentes, type FuenteDocumentada } from "@/lib/fuentes/catalogo";
import { FUENTES_TEXTOS } from "@/lib/fuentes/idiomas";
import "./fuentes.css";

/** El wrapper usa el idioma de la casa; la vista pura permite QA sin sustituir lógica. */
export function ExploradorFuentes({ fuentes }: { fuentes: FuenteDocumentada[] }) {
  const { lang } = useT();
  return <ExploradorFuentesVista fuentes={fuentes} idioma={lang} />;
}
export function AvisoCaptura({ captura }: { captura: string }) {
  const { lang } = useT(); const t = FUENTES_TEXTOS[lang];
  return <aside className="vgf-snapshot" lang={lang}><strong>{t.snapshot}</strong><time dateTime={captura}>{captura.replace("T", " ").replace(/\.\d+Z$/, " UTC")}</time><p>{t.snapshotNote}</p></aside>;
}
export function ExploradorFuentesVista({ fuentes, idioma }: { fuentes: FuenteDocumentada[]; idioma: Lang }) {
  const t = FUENTES_TEXTOS[idioma];
  const [busqueda, setBusqueda] = useState("");
  const [tema, setTema] = useState("");
  const [acceso, setAcceso] = useState("");
  const visibles = filtrarFuentes(fuentes, busqueda, tema, acceso, idioma);
  return <section id="llaves" className="vgf" lang={idioma} aria-labelledby="llaves-titulo">
    <p className="vgf-kicker">VANGUARD / {t.category}</p><h2 id="llaves-titulo">{t.title}</h2><p className="vgf-intro">{t.intro}</p>
    <div className="vgf-filtros">
      <label htmlFor="vgf-busqueda">{t.search}<input id="vgf-busqueda" type="search" maxLength={200} value={busqueda} onChange={(e) => setBusqueda(e.target.value)} /></label>
      <div><label htmlFor="vgf-tema">{t.category}</label><select id="vgf-tema" value={tema} onChange={(e) => setTema(e.target.value)}><option value="">{t.all}</option>{TEMAS.map((tema) => <option key={tema} value={tema}>{t[tema]}</option>)}</select></div>
      <div><label htmlFor="vgf-acceso">{t.access}</label><select id="vgf-acceso" value={acceso} onChange={(e) => setAcceso(e.target.value)}><option value="">{t.all}</option>{ACCESOS.map((acceso) => <option key={acceso} value={acceso}>{t[acceso]}</option>)}</select></div>
      <button type="button" onClick={() => { setBusqueda(""); setTema(""); setAcceso(""); }}>{t.clear}</button>
    </div>
    <p className="vgf-count" role="status" aria-live="polite">{t.results}: {visibles.length} / {fuentes.length}</p>
    {!visibles.length && <p className="vgf-empty">{t.empty}</p>}
    <div className="vgf-grid">{visibles.map((f) => <article key={f.id} data-source-id={f.id}>
      <div className="vgf-tags"><span>{t[f.tema]}</span><span>{t[f.acceso]}</span></div><h3>{f.proveedor}</h3><p className="vgf-state">{t.pending}</p><p>{t[f.nota]}</p>
      <details><summary>{t.details}</summary><dl><dt>{t.endpoint}</dt><dd><code>{f.endpoint}</code></dd><dt>{t.auth}</dt><dd>{f.configuracion.map((c) => <code key={c}>{c}</code>)}</dd></dl><p className="vgf-privacy">{t.privacy}</p></details>
      <a className="vgf-area" href={f.area} aria-describedby={`vgf-area-${f.id}`}>{t.area} <span aria-hidden="true">↗</span></a><small id={`vgf-area-${f.id}`}>{t.areaNote}</small>
    </article>)}</div>
    <p className="vgf-scope">{t.scope}</p>
  </section>;
}
