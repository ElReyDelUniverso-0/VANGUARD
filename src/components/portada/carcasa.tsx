"use client";
import { NavegacionRebirth } from '@/components/rebirth/navegacion';


// ============================================================
// v401.0 LA FUSIÓN — LA CARCASA DE LOS MÓDULOS
// Orden del Dueño: «cada módulo de Vanguard hacerlo como la portada principal».
// Una sola pieza montada en el layout da a TODAS las salas la misma cabecera
// (marca Orbitron + navegación + reloj UTC/SDQ), el TELETIPO de cables y la
// barra inferior del móvil. Su presencia enciende además la «piel» de la casa
// (src/app/piel.css, selectores body:has(.vx-carcasa)) sobre el contenido viejo.
// Fuera: la portada y /lectura (ya traen la suya) y las salas inmersivas de
// pantalla completa, donde una cabecera estorbaría al lienzo.
// ============================================================
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Cabecera, BarraMovil } from "./cabecera";
// v475.0 · la franja del navegador: pestañas, atrás y adelante. No aparece
// hasta que la persona abre su primera pestaña (la navegación normal no paga
// peaje) y vive en el navegador, nunca en un servidor.
import { FranjaNavegador } from "@/components/navegador/franja";
import { moduloDe, portadaDe } from "./modulos";

// v432.0 UN SOLO MUNDO: /cuartel sale de la lista — el juego deja de ser «otro
// mundo» con su propia cabecera y entra bajo la misma carcasa, la misma piel y
// la misma barra que el resto de la casa (src/app/un-solo-mundo.css acomoda su
// cromo propio debajo, sin quitarle ninguna función).
const SIN_CARCASA = ["/redaccion", "/entrar", "/lectura", "/clasico", "/vanguard2", "/vertigo", "/offline", "/api"];

export function conCarcasa(ruta: string | null): boolean {
  if (!ruta || ruta === "/" || ruta === "/index") return false;
  return !SIN_CARCASA.some((r) => ruta === r || ruta.startsWith(r + "/"));
}

type Cable = { id: string; titulo: string; fecha: string };

function hora(iso: string) {
  try {
    return new Date(iso).toLocaleTimeString("es", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: "America/Santo_Domingo" });
  } catch {
    return "";
  }
}

function TeletipoVivo() {
  const [cables, setCables] = useState<Cable[]>([]);
  const [estado, setEstado] = useState<"cargando" | "listo" | "vacio" | "error">("cargando");
  useEffect(() => {
    let vivo = true;
    const abortar = new AbortController();
    const limite = window.setTimeout(() => abortar.abort(), 8000);
    const t = window.setTimeout(() => {
      fetch("/api/portada", { signal: abortar.signal })
        .then(async (r) => { if (!r.ok) throw new Error("Cables no disponibles"); return r.json(); })
        .then((d) => {
          if (!vivo) return;
          if (!d || !Array.isArray(d.tele)) throw new Error("Formato de cables inválido");
          const validos: Cable[] = d.tele.filter((n: unknown): n is Cable => !!n && typeof n === "object" && typeof (n as Cable).id === "string" && typeof (n as Cable).titulo === "string" && typeof (n as Cable).fecha === "string");
          if (d.tele.length && !validos.length) throw new Error("Sin cables válidos");
          setCables(validos);
          setEstado(validos.length ? "listo" : "vacio");
        })
        .catch(() => { if (vivo) setEstado("error"); })
        .finally(() => window.clearTimeout(limite));
    }, 400);
    return () => {
      vivo = false;
      abortar.abort();
      window.clearTimeout(t);
      window.clearTimeout(limite);
    };
  }, []);
  const pista = cables.length ? [...cables, ...cables] : [];
  return (
    <div className="vx-tele" aria-label="Teletipo de última hora" data-estado={estado}>
      <span className="vx-tele-et">
        <span className="vx-punto" /> CABLES
      </span>
      <div className="vx-tele-pista" data-vacia={cables.length ? "0" : "1"}>
        {cables.length === 0 ? (
          <span className="vx-tele-espera" role="status">{estado === "cargando" ? "Consultando cables…" : estado === "vacio" ? "No hay cables en esta respuesta." : "No se pudieron cargar los cables."}{estado !== "cargando" && <> <Link href="/hoy">Ver la edición del día →</Link></>}</span>
        ) : (
          pista.map((n, i) => (
            <Link
              key={n.id + i}
              href={`/lectura/${n.id}`}
              prefetch={false}
              aria-hidden={i >= cables.length ? true : undefined}
              tabIndex={i >= cables.length ? -1 : undefined}
            >
              <time dateTime={n.fecha} suppressHydrationWarning>{hora(n.fecha)}</time>
              {n.titulo}
            </Link>
          ))
        )}
      </div>
    </div>
  );
}

// v402 LOS CINCO MÓDULOS — la barra de pestañas del módulo: cada sala es una
// pestaña de su módulo, con el nombre del módulo a la izquierda (sello de oro).
function Pestanas({ ruta }: { ruta: string }) {
  const m = moduloDe(ruta);
  const refActiva = useRef<HTMLAnchorElement | null>(null);
  useEffect(() => {
    // centra la pestaña activa dentro de su carril (sin mover la página)
    const el = refActiva.current;
    const carril = el?.parentElement;
    if (!el || !carril) return;
    // v436.7d · si las pestañas caben enteras, el carril NO se mueve: centrar la
    // activa empujaba la primera fuera por la izquierda («NTRO DE MAPAS»).
    // v436.7e · y si la activa YA se ve, tampoco: moverse de más era justo lo
    // que dejaba la primera pestaña a medias («NTRO DE MAPAS»).
    const sobra = carril.scrollWidth - carril.clientWidth;
    if (sobra <= 1) {
      carril.scrollLeft = 0;
      return;
    }
    const izq = el.offsetLeft;
    const der = izq + el.offsetWidth;
    if (izq >= carril.scrollLeft && der <= carril.scrollLeft + carril.clientWidth) return;
    const destino = izq - carril.clientWidth / 2 + el.clientWidth / 2;
    carril.scrollLeft = Math.max(0, Math.min(sobra, destino));
  }, [ruta]);
  if (!m) return null;
  // v436.7d · UNA SOLA PESTAÑA ENCENDIDA. Antes bastaba con que la ruta
  // empezara por el href: en /mapas/taller se encendían «Centro de mapas» y
  // «Taller de mapas» a la vez (dos subrayados y el carril centrado en la
  // última, que dejaba la primera cortada por la izquierda). Ahora gana la
  // coincidencia MÁS LARGA, que es la sala en la que estás de verdad.
  const coincide = (h: string) => ruta === h || ruta.startsWith(h + "/");
  const viva = m.destacadas
    .filter((h) => coincide(h))
    .sort((a, b) => b.length - a.length)[0];
  const activa = (h: string) => h === viva;
  return (
    <nav className="vx-pest" aria-label={`Módulo ${m.nombre}`}>
      <div className="vx-wrap vx-pest-in">
        <Link href={portadaDe(m)} className="vx-pest-mod" data-on={ruta === portadaDe(m) ? "1" : "0"} aria-label={`Portada del módulo ${m.nombre}`}>
          <i aria-hidden />
          <span className="vx-pest-largo">{m.nombre}</span>
          <span className="vx-pest-corto">{m.corto}</span>
        </Link>
        <div className="vx-pest-lista">
          {/* v433.0 SEIS, NO CATORCE — el Dueño: «en el segundo menú hay botones
              que opacan a otros». La barra pinta SOLO las salas destacadas de su
              módulo (seis como mucho) y al final dice cuántas más hay: todas
              siguen a un toque en el índice /orden. Se acabaron las carreras de
              trece pestañas y las pestañas repetidas que se encendían juntas. */}
          {m.destacadas.map((destino) => {
            const p = m.pestanas.find((x) => x.href === destino);
            if (!p) return null;
            const on = activa(p.href) || (p.href === "/conflictos" && ruta.startsWith("/conflicto/"));
            return (
              <Link
                key={p.href}
                href={p.href}
                ref={on ? refActiva : undefined}
                data-on={on ? "1" : "0"}
                aria-current={on ? "page" : undefined}
              >
                {p.vivo && <span className="vx-punto" />}
                {p.label}
              </Link>
            );
          })}
          {m.pestanas.length > m.destacadas.length && (
            <Link href="/orden" className="vx-pest-mas" title={`Las ${m.pestanas.length} salas de ${m.nombre} en el índice`}>
              +{m.pestanas.length - m.destacadas.length} salas
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}

export function Carcasa() {
  const ruta = usePathname();
  if (!conCarcasa(ruta)) return null;
  return (
    <div className="vx vx-carcasa">
      <Cabecera />
      <NavegacionRebirth />
      <FranjaNavegador />
      <Pestanas ruta={ruta ?? ""} />
      <TeletipoVivo />
      <BarraMovil />
    </div>
  );
}
