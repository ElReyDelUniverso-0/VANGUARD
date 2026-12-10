// ═══════════════════════════════════════════════════════════════════
// v459.3 · LO MORBOS — el módulo de las curiosidades morbosas.
//
// MANDATO DEL DUEÑO: seguir añadiendo a Vanguard — cosas aburridas y
// cosas de morbo. Esta es la parte de morbo: lo macabro que interesa,
// con veracidad y sin morbo gratuito. Nada de sangre ni sensacional:
// cementerios famosos, la ciencia forense de la hora de la muerte,
// catástrofes en cifras, curiosidades de lo que se conserva y los mitos
// que se repiten sobre los muertos.
//
// La página se construye una vez (revalidate = false), nada de
// force-dynamic. El módulo está registrado en el menú, en el atlas, en
// el Núcleo y como familia 12 del ecosistema 3D.
// ═══════════════════════════════════════════════════════════════════

import type { Metadata } from "next";
import Link from "next/link";
import {
  CATASTROFES,
  CENTROS_DEPAZ,
  CENTROS_DEPAZ_2,
  CURIOSIDADES,
  CURIOSIDADES_2,
  ETAPAS_DECOMPOSICION,
  HORA_MUERTE,
  MITIGOS,
  MITIGOS_2,
  CENTROS_DEPAZ_3,
  MITIGOS_3,
  CURIOSIDADES_3,
  PANDEMIAS,
} from "@/lib/morbo/morbo-lib";

export const revalidate = false;

export const metadata: Metadata = {
  title: "Lo morboso · curiosidades macabras reales en Vanguard",
  description:
    "El módulo de lo morboso de Vanguard: cementerios famosos, la ciencia forense de la hora de la muerte, catástrofes en cifras, curiosidades de lo que se conserva y los mitos sobre los muertos. Todo real, sin morbo gratuito.",
  alternates: { canonical: "/morbo" },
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

export default function PaginaMorbo() {
  return (
    <div style={{ minHeight: "100vh", background: "radial-gradient(circle at 50% 0%, #2a1a3f 0%, #0b0a1f 55%, #050510 100%)", color: "#e5e7eb", fontFamily: "'Segoe UI', system-ui, sans-serif" }}>
      <header style={{ maxWidth: 1180, margin: "0 auto", padding: "28px clamp(14px, 4vw, 40px) 8px", textAlign: "center" }}>
        <p style={{ color: "#a5b4fc", fontSize: 12, letterSpacing: "0.3em", textTransform: "uppercase", margin: 0 }}>
          VANGUARD · LO MORBOS
        </p>
        <h1 style={{ color: "#fff", fontSize: "clamp(26px, 4vw, 42px)", margin: "8px 0 6px" }}>
          Lo macabro que <em style={{ color: "#c4b5fd", fontStyle: "normal" }}>de verdad interesa</em>
        </h1>
        <p style={{ color: "#a5b4fc", maxWidth: 740, margin: "0 auto", fontSize: 14 }}>
          Cementerios famosos, la ciencia forense que determina la hora de la muerte, las catástrofes en cifras, las
          curiosidades de lo que se conserva y los mitos que se repiten sobre los muertos. Todo real, todo verificable,
          y nada de morbo gratuito: el interés se gana con la verdad, no con la sangre.
        </p>
        <div style={{ marginTop: 14, display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap" }}>
          <span style={{ background: "rgba(124,58,237,0.18)", border: "1px solid rgba(167,139,250,0.5)", borderRadius: 999, padding: "6px 14px", fontSize: 12, color: "#ddd6fe" }}>
            {CATASTROFES.length} catástrofes en cifras
          </span>
          <span style={{ background: "rgba(124,58,237,0.18)", border: "1px solid rgba(167,139,250,0.5)", borderRadius: 999, padding: "6px 14px", fontSize: 12, color: "#ddd6fe" }}>
            {HORA_MUERTE.length} piezas de la ciencia forense
          </span>
          <span style={{ background: "rgba(124,58,237,0.18)", border: "1px solid rgba(167,139,250,0.5)", borderRadius: 999, padding: "6px 14px", fontSize: 12, color: "#ddd6fe" }}>
            {CENTROS_DEPAZ.length + CENTROS_DEPAZ_2.length + CENTROS_DEPAZ_3.length} cementerios de fama
          </span>
        </div>
      </header>

        <div style={{ maxWidth: 1180, margin: "0 auto", padding: "0 clamp(14px, 4vw, 40px)" }}>
          <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap", fontSize: 12, color: "#818cf8" }}>
            <Link href="/mapa" style={{ color: "#7dd3fc", textDecoration: "none" }}>🧭 Mapa de la casa</Link>
            <span>·</span>
            <span>Casa · <b style={{ color: "#c4b5fd" }}>LO MORBOS</b></span>
          </div>
        </div>
      <nav style={{ position: "sticky", top: 0, zIndex: 20, maxWidth: 1180, margin: "0 auto", padding: "10px clamp(14px, 4vw, 40px)", display: "flex", gap: 8, justifyContent: "center", flexWrap: "wrap", background: "rgba(11,10,31,0.88)", backdropFilter: "blur(6px)" }}>
        <a href="#cementerios" style={{ background: "rgba(124,58,237,0.18)", border: "1px solid rgba(167,139,250,0.5)", borderRadius: 999, padding: "6px 14px", fontSize: 12, color: "#ddd6fe", textDecoration: "none" }}>Cementerios</a>
        <a href="#ciencia" style={{ background: "rgba(124,58,237,0.18)", border: "1px solid rgba(167,139,250,0.5)", borderRadius: 999, padding: "6px 14px", fontSize: 12, color: "#ddd6fe", textDecoration: "none" }}>Ciencia forense</a>
        <a href="#catastrofes" style={{ background: "rgba(124,58,237,0.18)", border: "1px solid rgba(167,139,250,0.5)", borderRadius: 999, padding: "6px 14px", fontSize: 12, color: "#ddd6fe", textDecoration: "none" }}>Catástrofes</a>
        <a href="#curiosidades" style={{ background: "rgba(124,58,237,0.18)", border: "1px solid rgba(167,139,250,0.5)", borderRadius: 999, padding: "6px 14px", fontSize: 12, color: "#ddd6fe", textDecoration: "none" }}>Curiosidades</a>
        <a href="#mitos" style={{ background: "rgba(124,58,237,0.18)", border: "1px solid rgba(167,139,250,0.5)", borderRadius: 999, padding: "6px 14px", fontSize: 12, color: "#ddd6fe", textDecoration: "none" }}>Mitos</a>
        <a href="#descomposicion" style={{ background: "rgba(124,58,237,0.18)", border: "1px solid rgba(167,139,250,0.5)", borderRadius: 999, padding: "6px 14px", fontSize: 12, color: "#ddd6fe", textDecoration: "none" }}>Descomposición</a>
        <a href="#panderias" style={{ background: "rgba(124,58,237,0.18)", border: "1px solid rgba(167,139,250,0.5)", borderRadius: 999, padding: "6px 14px", fontSize: 12, color: "#ddd6fe", textDecoration: "none" }}>Pandemia</a>
      </nav>

      {/* ── CEMENTERIOS FAMOSOS ───────────────────────────────────── */}
      <section id="cementerios" style={{ maxWidth: 1180, margin: "24px auto 0", padding: "0 clamp(14px, 4vw, 40px)" }}>
        <h2 style={{ color: "#fff", margin: "0 0 6px", fontSize: 22 }}>Cementerios que son obras de arte</h2>
        <p style={{ color: "#a5b4fc", fontSize: 13, margin: "0 0 14px" }}>
          Los cementerios no son solo lugares de descanso: algunos son museos al aire libre, y sus nombres lo explican.
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 12 }}>
          {CENTROS_DEPAZ.map((c) => (
            <div key={c.nombre} style={card}>
              <b style={{ color: "#fff", fontSize: 14 }}>{c.nombre}</b>
              <div style={{ color: "#818cf8", fontSize: 11, marginTop: 2 }}>{c.lugar}</div>
              <p style={{ color: "#c4b5fd", fontSize: 12, margin: "8px 0 0" }}>{c.queCurioso}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── LA HORA DE LA MUERTE ─────────────────────────────────── */}
      <section id="ciencia" style={{ maxWidth: 1180, margin: "40px auto 0", padding: "0 clamp(14px, 4vw, 40px)" }}>
        <h2 style={{ color: "#fff", margin: "0 0 6px", fontSize: 22 }}>La hora de la muerte, contada por la ciencia</h2>
        <p style={{ color: "#a5b4fc", fontSize: 13, margin: "0 0 14px" }}>
          La medicina forense no adivina: lee signos en el cuerpo, en el ambiente y en los insectos. Así es como fija
          un intervalo en torno a la muerte.
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 10 }}>
          {HORA_MUERTE.map((h) => (
            <div key={h.titulo} style={card}>
              <b style={{ color: "#fbbf24", fontSize: 14 }}>{h.titulo}</b>
              <p style={{ color: "#c4b5fd", fontSize: 12, margin: "6px 0 0" }}>{h.queEs}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── CATÁSTROFES EN CIFRAS ────────────────────────────────── */}
      <section id="catastrofes" style={{ maxWidth: 1180, margin: "40px auto 0", padding: "0 clamp(14px, 4vw, 40px)" }}>
        <h2 style={{ color: "#fff", margin: "0 0 6px", fontSize: 22 }}>Catástrofes en cifras</h2>
        <p style={{ color: "#a5b4fc", fontSize: 13, margin: "0 0 14px" }}>
          Las cifras de las grandes catástrofes son estimaciones de las fuentes históricas: aquí se dicen como
          estimaciones, con su rango, y sin fingir precisión que no existe.
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 12 }}>
          {CATASTROFES.map((c) => (
            <div key={c.nombre} style={card}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 8, flexWrap: "wrap" }}>
                <b style={{ color: "#fff", fontSize: 14 }}>{c.nombre}</b>
                <span style={{ color: "#818cf8", fontSize: 11 }}>{c.anio}</span>
              </div>
              <div style={{ color: "#fbbf24", fontSize: 15, fontWeight: 700, margin: "6px 0 4px" }}>{c.cifra}</div>
              <p style={{ color: "#c4b5fd", fontSize: 12, margin: "0" }}>{c.detalle}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── CURIOSIDADES ──────────────────────────────────────────── */}
      <section id="curiosidades" style={{ maxWidth: 1180, margin: "40px auto 0", padding: "0 clamp(14px, 4vw, 40px)" }}>
        <h2 style={{ color: "#fff", margin: "0 0 6px", fontSize: 22 }}>Curiosidades morbosas</h2>
        <p style={{ color: "#a5b4fc", fontSize: 13, margin: "0 0 14px" }}>
          Lo que parece invento y es realidad — y lo que parece realidad y es mito.
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 12 }}>
          {CURIOSIDADES.map((c) => (
            <div key={c.titulo} style={card}>
              <b style={{ color: "#fff", fontSize: 14 }}>{c.titulo}</b>
              <p style={{ color: "#c4b5fd", fontSize: 12, margin: "6px 0 0" }}>{c.queEs}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── MITOS VS REALIDAD ──────────────────────────────────────── */}
      <section id="mitos" style={{ maxWidth: 1180, margin: "40px auto 0", padding: "0 clamp(14px, 4vw, 40px)" }}>
        <h2 style={{ color: "#fff", margin: "0 0 6px", fontSize: 22 }}>Mitos vs realidad</h2>
        <p style={{ color: "#a5b4fc", fontSize: 13, margin: "0 0 14px" }}>
          Sobre los muertos se repiten muchas historias. La casa separa lo que se ha observado de lo que no.
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 12 }}>
          {MITIGOS.map((m) => (
            <div key={m.mito} style={{ ...card, borderColor: "rgba(239,68,68,0.35)" }}>
              <div style={{ ...label, color: "#fca5a5" }}>El mito</div>
              <p style={{ color: "#e5e7eb", fontSize: 13, margin: "6px 0 8px" }}>{m.mito}</p>
              <div style={{ ...label, color: "#86efac" }}>La realidad</div>
              <p style={{ color: "#c4b5fd", fontSize: 12, margin: "4px 0 0" }}>{m.realidad}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── DESCOMPOSICION EN EL TIEMPO ───────────────────────────── */}
      <section id="descomposicion" style={{ maxWidth: 1180, margin: "40px auto 0", padding: "0 clamp(14px, 4vw, 40px)" }}>
        <h2 style={{ color: "#fff", margin: "0 0 6px", fontSize: 22 }}>La descomposición, paso a paso</h2>
        <p style={{ color: "#a5b4fc", fontSize: 13, margin: "0 0 14px" }}>
          La medicina forense describe etapas en la descomposición: sin gráfica, solo ciencia. Así es como el cuerpo,
          tras la vida, sigue su propio ritmo.
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 10 }}>
          {ETAPAS_DECOMPOSICION.map((e) => (
            <div key={e.desde} style={card}>
              <b style={{ color: "#fbbf24", fontSize: 14 }}>{e.desde}</b>
              <p style={{ color: "#c4b5fd", fontSize: 12, margin: "6px 0 0" }}>{e.quePasa}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── CEMENTERIOS (II) ──────────────────────────────────────── */}
      <section style={{ maxWidth: 1180, margin: "40px auto 0", padding: "0 clamp(14px, 4vw, 40px)" }}>
        <h2 style={{ color: "#fff", margin: "0 0 6px", fontSize: 22 }}>Más cementerios que son obras de arte</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 12 }}>
          {CENTROS_DEPAZ_2.map((c) => (
            <div key={c.nombre} style={card}>
              <b style={{ color: "#fff", fontSize: 14 }}>{c.nombre}</b>
              <div style={{ color: "#818cf8", fontSize: 11, marginTop: 2 }}>{c.lugar}</div>
              <p style={{ color: "#c4b5fd", fontSize: 12, margin: "8px 0 0" }}>{c.queCurioso}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── PANDEMIAS EN CIFRAS ───────────────────────────────────── */}
      <section id="panderias" style={{ maxWidth: 1180, margin: "40px auto 0", padding: "0 clamp(14px, 4vw, 40px)" }}>
        <h2 style={{ color: "#fff", margin: "0 0 6px", fontSize: 22 }}>Pandemia en cifras</h2>
        <p style={{ color: "#a5b4fc", fontSize: 13, margin: "0 0 14px" }}>
          Lo macabro también incluye las cifras de las grandes pandemias: como las catástrofes, se dicen como
          estimaciones, con su rango.
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 12 }}>
          {PANDEMIAS.map((c) => (
            <div key={c.nombre} style={card}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 8, flexWrap: "wrap" }}>
                <b style={{ color: "#fff", fontSize: 14 }}>{c.nombre}</b>
                <span style={{ color: "#818cf8", fontSize: 11 }}>{c.anio}</span>
              </div>
              <div style={{ color: "#fbbf24", fontSize: 15, fontWeight: 700, margin: "6px 0 4px" }}>{c.cifra}</div>
              <p style={{ color: "#c4b5fd", fontSize: 12, margin: "0" }}>{c.detalle}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── CURIOSIDADES (II) ──────────────────────────────────────── */}
      <section style={{ maxWidth: 1180, margin: "40px auto 0", padding: "0 clamp(14px, 4vw, 40px)" }}>
        <h2 style={{ color: "#fff", margin: "0 0 6px", fontSize: 22 }}>Más curiosidades morbosas</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 12 }}>
          {CURIOSIDADES_2.map((c) => (
            <div key={c.titulo} style={card}>
              <b style={{ color: "#fff", fontSize: 14 }}>{c.titulo}</b>
              <p style={{ color: "#c4b5fd", fontSize: 12, margin: "6px 0 0" }}>{c.queEs}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── MITOS (II) ─────────────────────────────────────────────── */}
      <section style={{ maxWidth: 1180, margin: "40px auto 0", padding: "0 clamp(14px, 4vw, 40px)" }}>
        <h2 style={{ color: "#fff", margin: "0 0 6px", fontSize: 22 }}>Mitos vs realidad (segunda ronda)</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 12 }}>
          {MITIGOS_2.map((m) => (
            <div key={m.mito} style={{ ...card, borderColor: "rgba(239,68,68,0.35)" }}>
              <div style={{ ...label, color: "#fca5a5" }}>El mito</div>
              <p style={{ color: "#e5e7eb", fontSize: 13, margin: "6px 0 8px" }}>{m.mito}</p>
              <div style={{ ...label, color: "#86efac" }}>La realidad</div>
              <p style={{ color: "#c4b5fd", fontSize: 12, margin: "4px 0 0" }}>{m.realidad}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="cementerios3" style={{ maxWidth: 1180, margin: "40px auto 0", padding: "0 clamp(14px, 4vw, 40px)" }}>
        <h2 style={{ color: "#fff", margin: "0 0 6px", fontSize: 22 }}>Más cementerios que son obras de arte</h2>
        <p style={{ color: "#a5b4fc", fontSize: 13, margin: "0 0 14px" }}>
          Sigue la serie: en la República también hay camposantos con historia, y cada uno guarda su propio relato.
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 12 }}>
          {CENTROS_DEPAZ_3.map((c) => (
            <div key={c.nombre} style={card}>
              <b style={{ color: "#fff", fontSize: 14 }}>{c.nombre}</b>
              <div style={{ color: "#818cf8", fontSize: 11, marginTop: 2 }}>{c.lugar}</div>
              <p style={{ color: "#c4b5fd", fontSize: 12, margin: "8px 0 0" }}>{c.queCurioso}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="curiosidades3" style={{ maxWidth: 1180, margin: "40px auto 0", padding: "0 clamp(14px, 4vw, 40px)" }}>
        <h2 style={{ color: "#fff", margin: "0 0 6px", fontSize: 22 }}>Más curiosidades morbosas</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 12 }}>
          {CURIOSIDADES_3.map((c) => (
            <div key={c.titulo} style={card}>
              <div style={label}>{c.titulo}</div>
              <p style={{ color: "#c4b5fd", fontSize: 12, margin: "6px 0 0" }}>{c.queEs}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="mitos3" style={{ maxWidth: 1180, margin: "40px auto 0", padding: "0 clamp(14px, 4vw, 40px)" }}>
        <h2 style={{ color: "#fff", margin: "0 0 6px", fontSize: 22 }}>Mitos vs realidad (tercera ronda)</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 12 }}>
          {MITIGOS_3.map((m) => (
            <div key={m.mito} style={{ ...card, borderColor: "rgba(239,68,68,0.35)" }}>
              <div style={{ ...label, color: "#fca5a5" }}>El mito</div>
              <p style={{ color: "#e5e7eb", fontSize: 13, margin: "6px 0 8px" }}>{m.mito}</p>
              <div style={{ ...label, color: "#86efac" }}>La realidad</div>
              <p style={{ color: "#c4b5fd", fontSize: 12, margin: "4px 0 0" }}>{m.realidad}</p>
            </div>
          ))}
        </div>
      </section>

      <footer style={{ maxWidth: 1180, margin: "44px auto 60px", padding: "0 clamp(14px, 4vw, 40px)", color: "#6366f1", fontSize: 11, textAlign: "center" }}>
        <p>
          El módulo Lo morboso vive en el menú de la casa, en el atlas de portadas, en el Núcleo y como familia del{" "}
          <Link href="/ecosistema" style={{ color: "#818cf8" }}>ecosistema 3D</Link> — sacable a tu mesa personal.
        </p>
        <p>
          Las cifras de las catástrofes son estimaciones históricas que varían según la fuente; este módulo no es una
          hemeroteca oficial ni un reportaje sensacionalista: es curiosidad, con veracidad.
        </p>
      </footer>
    </div>
  );
}
