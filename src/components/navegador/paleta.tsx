"use client";

// ══════════════════════════════════════════════════════════════════════
// v475.0 · LA PALETA UNIVERSAL (⌘K) — una sola caja para toda la casa
//
// Sustituye al ⌘K de v403.8 (que solo veía salas y cables de noticias) por
// el buscador que mira el ÍNDICE COMPLETO: las 196 páginas reales del censo
// y los 124 módulos del Núcleo, más las creaciones de la gente
// (/api/ugc?q=) y las búsquedas que ya hiciste.
//
// El motor está en src/lib/navegacion/buscar.ts: sinónimos, erratas,
// cobertura de palabras y ranking con la importancia MEDIDA de cada ruta
// (cuántas puertas de la casa llevan a ella). Aquí solo se pinta y se
// navega con el teclado.
//
// Rendimiento: el índice pesa ~87 KB y NO entra en la carga inicial — se
// importa la primera vez que alguien abre la paleta (carga progresiva).
// ══════════════════════════════════════════════════════════════════════
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { NOMBRE_CATEGORIA, COLOR_CATEGORIA, CATEGORIAS, type Categoria, type Indice, type Resultado } from "@/lib/navegacion/universal";
import { anotarReciente, buscar, cifras, mejoresPuertas } from "@/lib/navegacion/buscar";
import { descubrir, semillaDe, semillaDelDia } from "@/lib/navegacion/descubrir";
import { TEXTOS, idiomaDeLaCasa } from "@/lib/navegacion/idiomas";
import { navegador } from "./almacen-cliente";

const CLAVE_BUSQUEDAS = "vg475-busquedas";

type Creacion = { id: string; kind: string; title: string; author: string; summary?: string };

const GLIFO: Record<string, string> = {
  modulo: "◈",
  pagina: "▤",
  plantilla: "◇",
  creacion: "✦",
  cable: "≋",
  sala: "◉",
};

export function PaletaUniversal({ compacto = false }: { compacto?: boolean }) {
  const router = useRouter();
  const rutaActual = usePathname() ?? "/";
  const [idioma, setIdioma] = useState<keyof typeof TEXTOS>("es");
  const [abierto, setAbierto] = useState(false);
  const [indice, setIndice] = useState<Indice | null>(null);
  const [q, setQ] = useState("");
  const [grupo, setGrupo] = useState<"todos" | "modulo" | "pagina">("todos");
  const [categoria, setCategoria] = useState<Categoria | null>(null);
  const [creaciones, setCreaciones] = useState<Creacion[]>([]);
  const [sel, setSel] = useState(0);
  const [recientes, setRecientes] = useState<string[]>([]);
  const [tirada, setTirada] = useState(0);
  const [aviso, setAviso] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listaRef = useRef<HTMLUListElement>(null);
  const disparadorRef = useRef<HTMLButtonElement>(null);
  const ctrl = useRef<AbortController | null>(null);

  const t = TEXTOS[idioma];

  // ── idioma y búsquedas recientes, después de montar ────────────────
  useEffect(() => {
    let vivo = true;
    queueMicrotask(() => {
      if (!vivo) return;
      setIdioma(idiomaDeLaCasa());
      try {
        const crudo = window.localStorage.getItem(CLAVE_BUSQUEDAS);
        const lista = crudo ? (JSON.parse(crudo) as unknown) : [];
        if (Array.isArray(lista)) setRecientes(lista.filter((x): x is string => typeof x === "string").slice(0, 10));
      } catch {
        /* sin almacén: la paleta funciona igual */
      }
    });
    return () => {
      vivo = false;
    };
  }, []);

  const abrir = useCallback(() => {
    setAbierto(true);
    setSel(0);
    setAviso(null);
  }, []);

  const cerrar = useCallback(() => {
    setAbierto(false);
    setQ("");
    setCreaciones([]);
    disparadorRef.current?.focus();
  }, []);

  // ── ⌘K / Ctrl+K desde cualquier página ────────────────────────────
  useEffect(() => {
    const alPulsar = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setAbierto((a) => !a);
        return;
      }
      if (e.key === "Escape") setAbierto(false);
    };
    window.addEventListener("keydown", alPulsar);
    return () => window.removeEventListener("keydown", alPulsar);
  }, []);

  useEffect(() => {
    if (!abierto) return;
    const id = setTimeout(() => inputRef.current?.focus(), 30);
    return () => clearTimeout(id);
  }, [abierto]);

  // ── el índice entra la primera vez (carga progresiva) ─────────────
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

  // ── las creaciones de la gente (solo con 3+ letras) ───────────────
  useEffect(() => {
    const texto = q.trim();
    if (texto.length < 3) {
      setCreaciones([]);
      return;
    }
    const id = setTimeout(() => {
      ctrl.current?.abort();
      const c = new AbortController();
      ctrl.current = c;
      fetch(`/api/ugc?q=${encodeURIComponent(texto)}&limit=4`, { signal: c.signal })
        .then((r) => (r.ok ? r.json() : null))
        .then((d) => {
          const items = Array.isArray(d?.items) ? d.items : [];
          setCreaciones(
            items.slice(0, 4).map((it: Creacion) => ({ id: it.id, kind: it.kind, title: it.title, author: it.author, summary: it.summary })),
          );
        })
        .catch(() => setCreaciones([]));
    }, 320);
    return () => clearTimeout(id);
  }, [q]);

  // ── la búsqueda (pura, sin red) ───────────────────────────────────
  const respuesta = useMemo(() => {
    if (!indice) return { resultados: [] as Resultado[], sugerencia: null, miradas: 0 };
    const extras = creaciones.map((c) => ({
      r: c.kind === "mundo" ? `/estudio/mundo/${c.id}` : "/creadores",
      t: c.title,
      d: `${c.author} · creación de la comunidad`,
      g: "creacion" as const,
      c: null,
      e: null,
      p: "publico" as const,
      a: "",
      id: `ugc:${c.id}`,
    }));
    // Las creaciones no son EntradaIndice del índice: se inyectan como
    // páginas virtuales para que el mismo motor las ordene y las puntúe.
    const virtuales = extras.map((e) => ({ r: e.r, t: e.t, d: e.d, g: "pagina" as const, k: 0, n: [e.t], x: false }));
    return buscar({ ...indice, paginas: [...virtuales, ...indice.paginas] }, q, {
      categoria,
      grupo: grupo === "todos" ? "todos" : grupo,
      contexto: rutaActual,
      limite: 14,
    });
  }, [indice, q, categoria, grupo, rutaActual, creaciones]);

  const resultados = respuesta.resultados;

  useEffect(() => {
    setSel(0);
  }, [q, grupo, categoria]);

  // ── el descubrimiento cuando no hay consulta ──────────────────────
  const suerte = useMemo(
    () => (indice ? descubrir(indice.modulos, { semilla: semillaDelDia() + tirada, cuantas: 3 }) : []),
    [indice, tirada],
  );
  const puertas = useMemo(() => (indice && !q ? mejoresPuertas(indice, 5) : []), [indice, q]);

  const ejecutar = useCallback(
    (destino: string, enPestana: boolean, titulo?: string) => {
      if (!destino) return;
      if (q.trim().length >= 2) {
        const siguiente = anotarReciente(
          recientes.map((r) => ({ q: r, ts: 0 })),
          q,
        ).map((r) => r.q);
        setRecientes(siguiente);
        try {
          window.localStorage.setItem(CLAVE_BUSQUEDAS, JSON.stringify(siguiente));
        } catch {
          /* sin almacén no pasa nada */
        }
      }
      if (enPestana) navegador.abrirEnPestana(destino, titulo);
      else navegador.visitar(destino, titulo);
      cerrar();
      router.push(destino);
    },
    [cerrar, q, recientes, router],
  );

  const guardarSeleccion = useCallback(() => {
    const r = resultados[sel];
    if (!r) return;
    if (navegador.estaGuardado(r.ruta)) navegador.soltar(r.ruta);
    else navegador.guardar(r.ruta, "Favoritos", r.titulo);
    setAviso(navegador.estaGuardado(r.ruta) ? `${t.savedOk}: ${r.titulo}` : `${t.unsave}: ${r.titulo}`);
  }, [resultados, sel, t]);

  const alTeclado = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSel((s) => Math.min(s + 1, Math.max(resultados.length - 1, 0)));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSel((s) => Math.max(s - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      const r = resultados[sel];
      if (r) ejecutar(r.ruta, e.metaKey || e.ctrlKey, r.titulo);
    } else if (e.key.toLowerCase() === "s" && !e.metaKey && !e.ctrlKey && e.altKey) {
      e.preventDefault();
      guardarSeleccion();
    }
  };

  // mantener la opción activa a la vista
  useEffect(() => {
    const el = listaRef.current?.querySelector<HTMLElement>(`[data-i="${sel}"]`);
    el?.scrollIntoView({ block: "nearest" });
  }, [sel]);

  const cifrasIndice = indice ? cifras(indice) : null;

  return (
    <>
      <button
        ref={disparadorRef}
        type="button"
        // v476.1 · EL DUEÑO ABRE LA PUERTA: en la cabecera esta lupa ocupa el
        // sitio exacto de la lupa clásica (`vx-ico`, mismo icono, misma tecla),
        // pero detrás ya no está el ⌘K de v403.8 (155 salas y 46 puertas):
        // está el índice entero — 197 páginas, 125 módulos y las creaciones
        // de la gente. Una sola lupa, la buena.
        className={compacto ? "nv-lupa-compacta vx-ico" : "nv-lupa"}
        onClick={abrir}
        aria-label={`${t.search} · ${t.searchHint}`}
        title={`${t.search} · ${t.searchHint}`}
      >
        {compacto ? (
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.6-3.6" strokeLinecap="round" />
          </svg>
        ) : (
          <span aria-hidden="true">⌕</span>
        )}
        <em className="nv-lupa-tecla" aria-hidden="true">⌘K</em>
      </button>

      {abierto && (
        <div className="nv-velo" onMouseDown={(e) => e.target === e.currentTarget && cerrar()}>
          <div className="nv-paleta" role="dialog" aria-modal="true" aria-label={t.search} onKeyDown={alTeclado}>
            <div className="nv-paleta-cabeza">
              <span className="nv-paleta-lupa" aria-hidden="true">⌕</span>
              <input
                ref={inputRef}
                className="nv-paleta-input"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder={t.searchPlaceholder}
                aria-label={t.search}
                role="combobox"
                aria-autocomplete="list"
                aria-expanded={resultados.length > 0}
                aria-controls="nv-lista"
                aria-activedescendant={resultados[sel] ? `nv-op-${sel}` : undefined}
                autoComplete="off"
                spellCheck={false}
                enterKeyHint="go"
              />
              {q && (
                <button type="button" className="nv-paleta-x" onClick={() => setQ("")} aria-label={t.close}>
                  ×
                </button>
              )}
              <kbd className="nv-paleta-kbd">esc</kbd>
            </div>

            <div className="nv-filtros" role="group" aria-label={t.categories}>
              <button type="button" className="nv-chip" data-on={grupo === "todos" && !categoria ? "1" : "0"} onClick={() => { setGrupo("todos"); setCategoria(null); }}>
                {t.all}
              </button>
              <button type="button" className="nv-chip" data-on={grupo === "modulo" ? "1" : "0"} onClick={() => { setGrupo(grupo === "modulo" ? "todos" : "modulo"); setCategoria(null); }}>
                {t.tools}
              </button>
              <button type="button" className="nv-chip" data-on={grupo === "pagina" ? "1" : "0"} onClick={() => { setGrupo(grupo === "pagina" ? "todos" : "pagina"); setCategoria(null); }}>
                {t.pages}
              </button>
              <span className="nv-filtros-sep" aria-hidden="true" />
              {CATEGORIAS.map((c) => (
                <button
                  key={c}
                  type="button"
                  className="nv-chip nv-chip-cat"
                  data-on={categoria === c ? "1" : "0"}
                  style={{ ["--cat" as string]: COLOR_CATEGORIA[c] }}
                  onClick={() => { setCategoria(categoria === c ? null : c); setGrupo("todos"); }}
                >
                  {NOMBRE_CATEGORIA[c]}
                </button>
              ))}
            </div>

            <ul className="nv-lista" id="nv-lista" role="listbox" aria-label={t.resultsFor + " " + q} ref={listaRef}>
              {resultados.map((r, i) => (
                <li
                  key={r.ruta}
                  id={`nv-op-${i}`}
                  data-i={i}
                  role="option"
                  aria-selected={i === sel}
                  className="nv-op"
                  data-sel={i === sel ? "1" : "0"}
                  onMouseEnter={() => setSel(i)}
                  onMouseDown={(e) => {
                    e.preventDefault();
                    ejecutar(r.ruta, e.metaKey || e.ctrlKey, r.titulo);
                  }}
                >
                  <span className="nv-op-glifo" style={{ color: r.categoria ? COLOR_CATEGORIA[r.categoria] : "#7dd3fc" }} aria-hidden="true">
                    {GLIFO[r.grupo] ?? "▤"}
                  </span>
                  <span className="nv-op-texto">
                    <span className="nv-op-titulo">
                      {r.titulo}
                      {r.estado === "BETA" && <em className="nv-op-beta">{t.beta}</em>}
                    </span>
                    <span className="nv-op-sub">
                      {r.categoria ? `${NOMBRE_CATEGORIA[r.categoria]} · ` : ""}
                      {r.detalle.slice(0, 96) || r.ruta}
                    </span>
                  </span>
                  <span className="nv-op-ruta">{r.ruta}</span>
                </li>
              ))}
            </ul>

            {q.trim() !== "" && resultados.length === 0 && (
              <div className="nv-vacio">
                <p className="nv-vacio-titulo">{t.noResults}</p>
                {respuesta.sugerencia && (
                  <button type="button" className="nv-sugerencia" onClick={() => setQ(respuesta.sugerencia ?? "")}>
                    {t.didYouMean} «{respuesta.sugerencia}»?
                  </button>
                )}
                <p className="nv-vacio-hint">{t.emptyHint}</p>
                <div className="nv-suerte">
                  {suerte.map((m) => (
                    <button key={m.r + m.t} type="button" className="nv-suerte-item" onMouseDown={() => ejecutar(m.r, false, m.t)}>
                      <b>{m.t}</b>
                      <span>{m.d}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {q.trim() === "" && (
              <div className="nv-arranque">
                {recientes.length > 0 && (
                  <div className="nv-bloque">
                    <p className="nv-bloque-titulo">{t.recent}</p>
                    <div className="nv-chips-libres">
                      {recientes.map((r) => (
                        <button key={r} type="button" className="nv-chip nv-chip-suave" onClick={() => setQ(r)}>
                          ⌕ {r}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
                <div className="nv-bloque">
                  <p className="nv-bloque-titulo">
                    {t.discover}
                    <button type="button" className="nv-otra" onClick={() => setTirada((x) => x + 1)}>
                      {t.random} ↻
                    </button>
                  </p>
                  <div className="nv-suerte">
                    {suerte.map((m) => (
                      <button key={m.id} type="button" className="nv-suerte-item" onMouseDown={() => ejecutar(m.r, false, m.t)} style={{ ["--cat" as string]: COLOR_CATEGORIA[m.c] }}>
                        <b>{m.t}</b>
                        <span>{m.d}</span>
                      </button>
                    ))}
                  </div>
                </div>
                {puertas.length > 0 && (
                  <div className="nv-bloque">
                    <p className="nv-bloque-titulo">{t.suggest}</p>
                    <div className="nv-chips-libres">
                      {puertas.map((p) => (
                        <button key={p.r} type="button" className="nv-chip nv-chip-suave" onClick={() => setQ(p.t.split("—")[0].trim())}>
                          {p.t.split("—")[0].trim().slice(0, 34)}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            <div className="nv-paleta-pie">
              <span className="nv-pie-teclas">{t.keyHelp}</span>
              {aviso && <span className="nv-pie-aviso">{aviso}</span>}
              <span className="nv-pie-cifras">
                {cifrasIndice
                  ? `${cifrasIndice.paginas} ${t.pages.toLowerCase()} · ${cifrasIndice.modulos} ${t.tools.toLowerCase()}`
                  : t.typeToSearch}
              </span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export const semillaParaPruebas = semillaDe;
