"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { useT, type Lang } from "@/lib/i18n";
import { UMBRALES, type DatosUmbral, type Umbral } from "@/lib/experiencia/umbral-tipos";
import "./umbral.css";

const SESION = "vg:umbral:sesion:v1";
const TURNO = "vg:umbral:turno:v1";
const DURACION = 3800;
const TITULOS: Record<Lang, readonly string[]> = {
  es: ["Constelación terrestre", "La placa de luz", "Armonía de lenguas", "Meridiano cero", "El atlas plegado", "Órbita de la casa", "Prisma viajero", "El sello de VANGUARD"],
  en: ["Earth constellation", "Plate of light", "Harmony of languages", "Prime meridian", "The folded atlas", "House orbit", "Traveling prism", "The VANGUARD seal"],
  pt: ["Constelação terrestre", "Placa de luz", "Harmonia das línguas", "Meridiano zero", "O atlas dobrado", "Órbita da casa", "Prisma viajante", "O selo da VANGUARD"],
  fr: ["Constellation terrestre", "Plaque de lumière", "Harmonie des langues", "Méridien zéro", "L’atlas plié", "Orbite de la maison", "Prisme voyageur", "Le sceau de VANGUARD"],
  de: ["Erdkonstellation", "Lichtplatte", "Harmonie der Sprachen", "Nullmeridian", "Der gefaltete Atlas", "Umlaufbahn", "Reiseprisma", "Das VANGUARD-Siegel"],
  it: ["Costellazione terrestre", "Lastra di luce", "Armonia delle lingue", "Meridiano zero", "L’atlante piegato", "Orbita della casa", "Prisma viaggiante", "Il sigillo di VANGUARD"],
  ru: ["Созвездие Земли", "Световая пластина", "Гармония языков", "Нулевой меридиан", "Складной атлас", "Орбита дома", "Странствующая призма", "Печать VANGUARD"],
  zh: ["地球星座", "光之底片", "语言和声", "本初子午线", "折叠地图集", "全站轨道", "旅行棱镜", "VANGUARD 印记"],
};

function Escena({ id, datos }: { id: Umbral; datos: DatosUmbral }) {
  const { t } = useT();
  const { atlas, cifras, espacios, fotos, lenguas, teatros } = datos;
  if (id === "constelacion" || id === "plegado") return (
    <>
      <svg viewBox="0 0 720 390" className="vgu-atlas" aria-hidden="true">
        {id === "plegado" && <path d="M32 35H688V355H32ZM196 35V355M360 35V355M524 35V355" className="vgu-pliegues" />}
        {atlas.nombres.map((p, i) => <circle key={`${p.n}-${i}`} cx={32 + p.x * 6.56} cy={35 + p.y * 3.2} r={id === "plegado" ? 2 : 2.8} style={{ "--vgd": `${(i % 17) * 45}ms`, "--vgx": `${((i * 29) % 247) - 123}px`, "--vgy": `${((i * 41) % 217) - 108}px` } as CSSProperties} />)}
      </svg>
      <p className="vgu-data">{atlas.total} {t("cine.ojo.paises")} · {atlas.fuente}</p>
    </>
  );
  if (id === "meridiano") return (
    <>
      <svg viewBox="0 0 720 390" className="vgu-meridiano" aria-hidden="true">
        <path d="M32 195H688M360 35V355M32 95H688M32 295H688M196 35V355M524 35V355" />
        {teatros.map((t, i) => <circle key={t.slug} cx={32 + (t.lng + 180) * 656 / 360} cy={35 + (90 - t.lat) * 320 / 180} r="5" style={{ "--vgd": `${i * 100}ms` } as CSSProperties} />)}
        <path d="M32 35V355" className="vgu-barrido" />
      </svg>
      <p className="vgu-data">{teatros.map((t) => t.nombre).join(" · ")}</p>
    </>
  );
  if (id === "armonia") return <ul className="vgu-lenguas">{lenguas.map((l, i) => <li key={l.id} lang={l.id} style={{ "--vgd": `${i * 90}ms` } as CSSProperties}><span>{l.nativo}</span><strong>{l.palabra}</strong><span>{l.buscar}</span></li>)}</ul>;
  if (id === "orbita") return <ul className="vgu-orbita">{espacios.map((e, i) => <li key={e.id} style={{ "--vga": `${i * 360 / espacios.length}deg`, "--vgd": `${i * 90}ms`, "--vgcolor": e.color } as CSSProperties}><span aria-hidden="true">{e.icono}</span>{e.nombre}</li>)}</ul>;
  if (id === "negativo" || id === "prisma") {
    const retratos = id === "negativo" ? fotos.slice(0, 1) : fotos;
    return <div className="vgu-fotos">{retratos.length === 0 ? <p>{t("cine.camara.vacia")}</p> : retratos.map((foto, i) => <figure key={foto.id} style={{ "--vgd": `${i * 140}ms` } as CSSProperties}><div><img src={foto.mini} alt={foto.label} decoding="async" onError={({ currentTarget: imagen }) => { if (imagen.getAttribute("src") !== foto.src) imagen.src = foto.src; }} /></div><figcaption>{foto.label} <small>· {foto.fuente}</small></figcaption></figure>)}</div>;
  }
  return <div className="vgu-sello">
    <div aria-hidden="true" className="vgu-marca">V</div>
    <div className="vgu-data">{[
      [cifras.paises, "cine.ojo.paises"], [cifras.fotos, "cine.ojo.fotos"], [cifras.idiomas, "cine.ojo.idiomas"], [cifras.teatros, "cine.ojo.teatros"],
    ].map(([n, clave]) => <span key={clave}>{n} {t(String(clave))}</span>)}</div>
  </div>;
}

export function IntroUmbral({ datos }: { datos: DatosUmbral }) {
  const { t, lang } = useT();
  const [indice, setIndice] = useState<number | null>(null);
  const dialogo = useRef<HTMLDialogElement>(null);
  const cerrar = useCallback(() => setIndice(null), []);

  useEffect(() => {
    const url = new URL(window.location.href);
    const movimiento = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (url.pathname !== "/" || url.hash || url.searchParams.has("espacio") || url.searchParams.has("sin-cine") || movimiento.matches || document.visibilityState !== "visible") return;
    if (["desactivadas", "reducidas"].includes(localStorageSeguro("vg-anim"))) return;
    try {
      if (sessionStorage.getItem(SESION)) return;
      const n = Number(localStorage.getItem(TURNO));
      const siguiente = Number.isSafeInteger(n) && n >= 0 ? n % UMBRALES.length : 0;
      sessionStorage.setItem(SESION, "1");
      localStorage.setItem(TURNO, String((siguiente + 1) % UMBRALES.length));
      setIndice(siguiente);
    } catch { /* sin almacenamiento, no interrumpimos la portada */ }
  }, []);

  useEffect(() => {
    if (indice === null || !dialogo.current) return;
    const el = dialogo.current;
    if (typeof el.showModal !== "function") { cerrar(); return; }
    el.showModal();
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const quieto = () => { if (media.matches) cerrar(); };
    media.addEventListener("change", quieto);
    const timer = window.setTimeout(cerrar, DURACION);
    return () => { clearTimeout(timer); media.removeEventListener("change", quieto); if (el.open) el.close(); };
  }, [indice, cerrar]);

  if (indice === null) return null;
  const id = UMBRALES[indice];
  return <dialog ref={dialogo} className="vgu" data-umbral={id} aria-labelledby="vgu-titulo" onCancel={cerrar}>
    <div className="vgu-marco">
      <header className="vgu-top"><span>VANGUARD</span><button type="button" onClick={cerrar} autoFocus>{t("cine.saltar")} <span aria-hidden="true">↵</span></button></header>
      <div className="vgu-escena"><Escena id={id} datos={datos} /></div>
      <footer><h2 id="vgu-titulo">{TITULOS[lang][indice]}</h2><div className="vgu-reloj" style={{ "--vgms": `${DURACION}ms` } as CSSProperties} aria-hidden="true" /></footer>
    </div>
  </dialog>;
}

function localStorageSeguro(clave: string) {
  try { return localStorage.getItem(clave) ?? ""; } catch { return ""; }
}
