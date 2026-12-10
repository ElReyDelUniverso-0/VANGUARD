// ═══════════════════════════════════════════════════════════════════
// v459.2 · GOBIERNO — todo lo del gobierno que Vanguard prometió.
//
// MANDATO DEL DUEÑO: que Vanguard sea lo que prometió — TOODO lo del
// gobierno: herramientas, información, las cosas que necesitamos, la
// información que NO es fácil de encontrar — y aprovechar al máximo las
// mecánicas que ya tiene la casa.
//
// Esta página es la sala del módulo:
//   ① HERMANDAS que se calculan en el navegador (cero red): plazos y
//      fechas, edad, salario por horas, formato de cédula/RNC.
//   ② ACCESO A LA INFORMACIÓN PÚBLICA: la guía práctica de la Ley 200-04 —
//      quién la tiene, cómo se pide, los plazos, los requisitos.
//   ③ DIRECTORIO DE INSTITUCIONES: cada ministerio y organismo con qué hace
//      y qué se le puede pedir.
//   ④ GLOSARIO: las siglas que nadie explica.
//   ⑤ TIPO DE NORMAS: para leer documentos oficiales sin perderse.
//
// La página se construye una vez (revalidate = false), nada de
// force-dynamic: cero CPU en el Worker. El módulo está registrado en el
// menú (modulos.ts), en el atlas de portadas, en el Núcleo y como familia
// del ecosistema 3D — las mecánicas de la casa lo tragan entero.
// ═══════════════════════════════════════════════════════════════════

import type { Metadata } from "next";
import Link from "next/link";
import HerramientasGobierno from "@/components/gobierno/herramientas-gobierno-cliente";
import {
  DOCUMENTOS,
  GLOSARIO,
  INSTITUCIONES,
  LEYES,
  NORMAS,
  PASOS_SOLICITUD,
  PLAZOS,
  REQUISITOS_SOLICITUD,
  TRAMITES,
} from "@/lib/gobierno/gobierno-lib";

export const revalidate = false;

export const metadata: Metadata = {
  title: "Gobierno · herramientas e información pública en Vanguard",
  description:
    "El módulo de gobierno de Vanguard: herramientas que se calculan en el navegador (plazos, fechas, edad, salario, formato de cédula y RNC), la guía práctica de acceso a la información pública (Ley 200-04), el directorio de instituciones, el glosario de siglas y los tipos de normas.",
  alternates: { canonical: "/gobierno" },
};

const card: React.CSSProperties = {
  background: "rgba(17,12,40,0.72)",
  border: "1px solid rgba(167,139,250,0.25)",
  borderRadius: 12,
  padding: 16,
};
const label: React.CSSProperties = {
  fontSize: 11,
  letterSpacing: "0.12em",
  textTransform: "uppercase",
  fontWeight: 700,
  color: "#fbbf24",
};

export default function PaginaGobierno() {
  return (
    <div style={{ minHeight: "100vh", background: "radial-gradient(circle at 50% 0%, #1e1b4b 0%, #0b0a1f 55%, #050510 100%)", color: "#e5e7eb", fontFamily: "'Segoe UI', system-ui, sans-serif" }}>
      <header style={{ maxWidth: 1180, margin: "0 auto", padding: "28px clamp(14px, 4vw, 40px) 8px", textAlign: "center" }}>
        <p style={{ color: "#a5b4fc", fontSize: 12, letterSpacing: "0.3em", textTransform: "uppercase", margin: 0 }}>
          VANGUARD · GOBIERNO Y TRANSPARENCIA
        </p>
        <h1 style={{ color: "#fff", fontSize: "clamp(26px, 4vw, 42px)", margin: "8px 0 6px" }}>
          Lo que el Estado hace, <em style={{ color: "#c4b5fd", fontStyle: "normal" }}>y cómo pedirlo</em>
        </h1>
        <p style={{ color: "#a5b4fc", maxWidth: 760, margin: "0 auto", fontSize: 14 }}>
          Herramientas que se calculan en tu navegador, la guía práctica para pedir información pública que no es fácil de
          encontrar, el directorio de instituciones con lo que se les puede pedir, el glosario de las siglas que nadie
          explica y los tipos de normas para leer documentos oficiales. Todo de la casa, sin red y sin inventos.
        </p>
        <div style={{ marginTop: 14, display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap" }}>
          <span style={{ background: "rgba(124,58,237,0.18)", border: "1px solid rgba(167,139,250,0.5)", borderRadius: 999, padding: "6px 14px", fontSize: 12, color: "#ddd6fe" }}>
            {INSTITUCIONES.length} instituciones en el directorio
          </span>
          <span style={{ background: "rgba(124,58,237,0.18)", border: "1px solid rgba(167,139,250,0.5)", borderRadius: 999, padding: "6px 14px", fontSize: 12, color: "#ddd6fe" }}>
            {GLOSARIO.length} siglas explicadas
          </span>
          <span style={{ background: "rgba(124,58,237,0.18)", border: "1px solid rgba(167,139,250,0.5)", borderRadius: 999, padding: "6px 14px", fontSize: 12, color: "#ddd6fe" }}>
            {NORMAS.length} tipos de norma
          </span>
          <span style={{ background: "rgba(124,58,237,0.18)", border: "1px solid rgba(167,139,250,0.5)", borderRadius: 999, padding: "6px 14px", fontSize: 12, color: "#ddd6fe" }}>
            {TRAMITES.length} trámites de todo el día
          </span>
          <span style={{ background: "rgba(124,58,237,0.18)", border: "1px solid rgba(167,139,250,0.5)", borderRadius: 999, padding: "6px 14px", fontSize: 12, color: "#ddd6fe" }}>
            {LEYES.length} leyes que se mencionan siempre
          </span>
        </div>
      </header>

      <nav style={{ position: "sticky", top: 0, zIndex: 20, maxWidth: 1180, margin: "0 auto", padding: "10px clamp(14px, 4vw, 40px)", display: "flex", gap: 8, justifyContent: "center", flexWrap: "wrap", background: "rgba(11,10,31,0.88)", backdropFilter: "blur(6px)" }}>
        <a href="#herramientas" style={{ background: "rgba(124,58,237,0.18)", border: "1px solid rgba(167,139,250,0.5)", borderRadius: 999, padding: "6px 14px", fontSize: 12, color: "#ddd6fe", textDecoration: "none" }}>Herramientas</a>
        <a href="#info" style={{ background: "rgba(124,58,237,0.18)", border: "1px solid rgba(167,139,250,0.5)", borderRadius: 999, padding: "6px 14px", fontSize: 12, color: "#ddd6fe", textDecoration: "none" }}>Información pública</a>
        <a href="#directorio" style={{ background: "rgba(124,58,237,0.18)", border: "1px solid rgba(167,139,250,0.5)", borderRadius: 999, padding: "6px 14px", fontSize: 12, color: "#ddd6fe", textDecoration: "none" }}>Directorio</a>
        <a href="#glosario" style={{ background: "rgba(124,58,237,0.18)", border: "1px solid rgba(167,139,250,0.5)", borderRadius: 999, padding: "6px 14px", fontSize: 12, color: "#ddd6fe", textDecoration: "none" }}>Glosario</a>
        <a href="#normas" style={{ background: "rgba(124,58,237,0.18)", border: "1px solid rgba(167,139,250,0.5)", borderRadius: 999, padding: "6px 14px", fontSize: 12, color: "#ddd6fe", textDecoration: "none" }}>Cómo leer una norma</a>
        <a href="#trámites" style={{ background: "rgba(124,58,237,0.18)", border: "1px solid rgba(167,139,250,0.5)", borderRadius: 999, padding: "6px 14px", fontSize: 12, color: "#ddd6fe", textDecoration: "none" }}>Trámites</a>
        <a href="#documentos" style={{ background: "rgba(124,58,237,0.18)", border: "1px solid rgba(167,139,250,0.5)", borderRadius: 999, padding: "6px 14px", fontSize: 12, color: "#ddd6fe", textDecoration: "none" }}>Documentos</a>
        <a href="#leyes" style={{ background: "rgba(124,58,237,0.18)", border: "1px solid rgba(167,139,250,0.5)", borderRadius: 999, padding: "6px 14px", fontSize: 12, color: "#ddd6fe", textDecoration: "none" }}>Leyes</a>
      </nav>

        <div style={{ maxWidth: 1180, margin: "0 auto", padding: "0 clamp(14px, 4vw, 40px)" }}>
          <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap", fontSize: 12, color: "#818cf8" }}>
            <Link href="/mapa" style={{ color: "#7dd3fc", textDecoration: "none" }}>🧭 Mapa de la casa</Link>
            <span>·</span>
            <span>Casa · <b style={{ color: "#c4b5fd" }}>GOBIERNO</b></span>
          </div>
        </div>
      {/* ── HERMANDAS ─────────────────────────────────────────────── */}
      id="herramientas"
      <section style={{ maxWidth: 1180, margin: "24px auto 0", padding: "0 clamp(14px, 4vw, 40px)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, flexWrap: "wrap", marginBottom: 12 }}>
          <h2 style={{ color: "#fff", margin: 0, fontSize: 22 }}>Herramientas</h2>
          <Link href="/gobierno/herramientas" style={{ color: "#7dd3fc", fontSize: 13, textDecoration: "none" }}>
            página completa de herramientas →
          </Link>
        </div>
        <p style={{ color: "#a5b4fc", fontSize: 13, margin: "0 0 14px" }}>
          Se calculan en tu navegador: nada de red, nada de base. Las convenciones y los límites se dicen en cada resultado.
        </p>
        <HerramientasGobierno />
      </section>

      {/* ── ACCESO A LA INFORMACIÓN PÚBLICA ────────────────────────── */}
      <section id="info" style={{ maxWidth: 1180, margin: "40px auto 0", padding: "0 clamp(14px, 4vw, 40px)" }}>
        <h2 style={{ color: "#fff", margin: "0 0 6px", fontSize: 22 }}>Acceso a la información pública</h2>
        <p style={{ color: "#a5b4fc", fontSize: 13, margin: "0 0 14px" }}>
          La Ley 200-04 reconoce a toda persona el derecho de solicitar y recibir información de los órganos del Estado y de
          quienes reciben fondos públicos. Esto no es difícil de conseguir —solo hay que pedirlo bien. Así se hace.
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: 14 }}>
          <div style={card}>
            <div style={label}>1 · Quién puede pedir</div>
            <p style={{ color: "#c4b5fd", fontSize: 13, margin: "8px 0 0" }}>
              Toda persona, física o jurídica, puede solicitar información pública de cualquier órgano del Estado y de las
              sociedades con participación estatal. El acceso es gratuito: solo se cobra el costo de reproducción.
            </p>
          </div>
          <div style={card}>
            <div style={label}>2 · Cómo se pide</div>
            <ol style={{ color: "#c4b5fd", fontSize: 13, margin: "8px 0 0", paddingLeft: 20, lineHeight: 1.7 }}>
              {PASOS_SOLICITUD.map((p, i) => (
                <li key={i}>{p}</li>
              ))}
            </ol>
          </div>
          <div style={card}>
            <div style={label}>3 · Requisitos de la solicitud</div>
            <ul style={{ color: "#c4b5fd", fontSize: 13, margin: "8px 0 0", paddingLeft: 20, lineHeight: 1.7 }}>
              {REQUISITOS_SOLICITUD.map((r, i) => (
                <li key={i}>{r}</li>
              ))}
            </ul>
          </div>
          <div style={card}>
            <div style={label}>4 · Plazos y reglas</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 8 }}>
              {PLAZOS.map((p) => (
                <div key={p.plazo} style={{ borderBottom: "1px solid rgba(167,139,250,0.15)", paddingBottom: 8 }}>
                  <b style={{ color: "#fbbf24", fontSize: 13 }}>{p.plazo}</b>
                  <div style={{ color: "#c4b5fd", fontSize: 12, marginTop: 2 }}>{p.detalle}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── DIRECTORIO ────────────────────────────────────────────── */}
      <section id="directorio" style={{ maxWidth: 1180, margin: "40px auto 0", padding: "0 clamp(14px, 4vw, 40px)" }}>
        <h2 style={{ color: "#fff", margin: "0 0 6px", fontSize: 22 }}>Directorio de instituciones</h2>
        <p style={{ color: "#a5b4fc", fontSize: 13, margin: "0 0 14px" }}>
          Cada ministerio y organismo con lo que hace y, sobre todo, lo que se le puede PEDIR.
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 12 }}>
          {INSTITUCIONES.map((inst) => (
            <div key={inst.nombre} style={card}>
              <b style={{ color: "#fff", fontSize: 14 }}>{inst.nombre}</b>
              <p style={{ color: "#c4b5fd", fontSize: 12, margin: "8px 0 8px" }}>{inst.queHace}</p>
              <div style={{ fontSize: 12, color: "#818cf8" }}>
                <span style={{ ...label, display: "inline-block", marginBottom: 4 }}>Pedir</span>
                <div>{inst.pedir}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── GLOSARIO ──────────────────────────────────────────────── */}
      <section id="glosario" style={{ maxWidth: 1180, margin: "40px auto 0", padding: "0 clamp(14px, 4vw, 40px)" }}>
        <h2 style={{ color: "#fff", margin: "0 0 6px", fontSize: 22 }}>Glosario</h2>
        <p style={{ color: "#a5b4fc", fontSize: 13, margin: "0 0 14px" }}>Las siglas de la administración, explicadas sin adivinar.</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 10 }}>
          {GLOSARIO.map((g) => (
            <div key={g.sigla} style={card}>
              <b style={{ color: "#fbbf24", fontSize: 14 }}>{g.sigla}</b>
              <p style={{ color: "#c4b5fd", fontSize: 12, margin: "6px 0 0" }}>{g.queEs}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── TIPO DE NORMAS ───────────────────────────────────────── */}
      <section id="normas" style={{ maxWidth: 1180, margin: "40px auto 0", padding: "0 clamp(14px, 4vw, 40px)" }}>
        <h2 style={{ color: "#fff", margin: "0 0 6px", fontSize: 22 }}>Cómo leer una norma</h2>
        <p style={{ color: "#a5b4fc", fontSize: 13, margin: "0 0 14px" }}>
          Un documento oficial deja de ser un muro cuando se sabe qué tipo de norma es.
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 10 }}>
          {NORMAS.map((n) => (
            <div key={n.nombre} style={card}>
              <b style={{ color: "#fff", fontSize: 14 }}>{n.nombre}</b>
              <p style={{ color: "#c4b5fd", fontSize: 12, margin: "6px 0 0" }}>{n.queEs}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── TRÁMITES COMUNES ────────────────────────────────────── */}
      <section id="trámites" style={{ maxWidth: 1180, margin: "40px auto 0", padding: "0 clamp(14px, 4vw, 40px)" }}>
        <h2 style={{ color: "#fff", margin: "0 0 6px", fontSize: 22 }}>Trámites comunes</h2>
        <p style={{ color: "#a5b4fc", fontSize: 13, margin: "0 0 14px" }}>
          Lo aburrido que siempre se necesita: qué documentación y a dónde, sin inventos y sin enlaces.
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 12 }}>
          {TRAMITES.map((t) => (
            <div key={t.nombre} style={card}>
              <b style={{ color: "#fff", fontSize: 14 }}>{t.nombre}</b>
              <p style={{ color: "#c4b5fd", fontSize: 12, margin: "8px 0 8px" }}>{t.queNecesitas}</p>
              <div style={{ fontSize: 12, color: "#818cf8" }}>
                <span style={{ ...label, display: "inline-block", marginBottom: 4 }}>Dónde</span>
                <div>{t.donde}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── TIPO DE DOCUMENTOS OFICIALES ────────────────────────── */}
      <section id="documentos" style={{ maxWidth: 1180, margin: "40px auto 0", padding: "0 clamp(14px, 4vw, 40px)" }}>
        <h2 style={{ color: "#fff", margin: "0 0 6px", fontSize: 22 }}>Tipos de documentos oficiales</h2>
        <p style={{ color: "#a5b4fc", fontSize: 13, margin: "0 0 14px" }}>
          Cada documento tiene su papel: saber cuál es cuál, sin perderse entre papeles.
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 10 }}>
          {DOCUMENTOS.map((d) => (
            <div key={d.nombre} style={card}>
              <b style={{ color: "#fff", fontSize: 14 }}>{d.nombre}</b>
              <p style={{ color: "#c4b5fd", fontSize: 12, margin: "6px 0 0" }}>{d.queEs}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── LEYES QUE SE MENCIIONAN SIEMPRE ──────────────────────── */}
      <section id="leyes" style={{ maxWidth: 1180, margin: "40px auto 0", padding: "0 clamp(14px, 4vw, 40px)" }}>
        <h2 style={{ color: "#fff", margin: "0 0 6px", fontSize: 22 }}>Leyes que se mencionan siempre</h2>
        <p style={{ color: "#a5b4fc", fontSize: 13, margin: "0 0 14px" }}>
          Las normas que todo el mundo cita — y que rara vez se explican. Aquí, en una línea cada una, para saber de qué
          hablan y no confundirlas.
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 12 }}>
          {LEYES.map((l) => (
            <div key={l.nombre} style={card}>
              <b style={{ color: "#fbbf24", fontSize: 14 }}>{l.nombre}</b>
              <div style={{ color: "#818cf8", fontSize: 11, marginTop: 2 }}>{l.numero}</div>
              <p style={{ color: "#c4b5fd", fontSize: 12, margin: "6px 0 0" }}>{l.queEs}</p>
            </div>
          ))}
        </div>
      </section>

      <footer style={{ maxWidth: 1180, margin: "44px auto 60px", padding: "0 clamp(14px, 4vw, 40px)", color: "#6366f1", fontSize: 11, textAlign: "center" }}>
        <p>
          El módulo Gobierno vive en el menú de la casa, en el atlas de portadas, en el Núcleo y como familia del
          <Link href="/ecosistema" style={{ color: "#818cf8" }}> ecosistema 3D</Link> — sacable a tu mesa personal.
        </p>
        <p>
          La casa no emite asesoría legal ni declaraciones oficiales: esta información es de referencia. Para el estado
          actual de una normativa o de un trámite, consulta a la institución correspondiente.
        </p>
      </footer>
    </div>
  );
}
