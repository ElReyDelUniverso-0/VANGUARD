"use client";
import "./cabecera-legible.css";

// v400.0 LA CABECERA ÚNICA — de 4 barras + cinta de contadores a UNA barra
// de 64 px. Se esconde al bajar y vuelve al subir (como BBC / The Verge).
// Las monedas, gemas, racha y nivel viven ahora dentro de Juego y Perfil.
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { LogoVanguard } from "./logo";
import { Reloj } from "./reloj";
import { MODULOS_PUBLICOS, entradaDe, moduloDe } from "./modulos";
import { NAV_PRIMARIO } from "@/lib/operacion/orden";
// v442.0 · LOS SÍMBOLOS VIVOS — cada puerta del menú lleva su signo único
// y el signo tiene vida: respira, echa chispas de «?», tiembla de ira o
// despierta con energía y los ojos mirando a los lados.
import { SigiloVivo } from "@/components/vanguard/simbolos-vivos";
// v403.8 LA PUERTA: el buscador universal (⌘K) llega por fin a la cabecera
// viva. Busca las 155 salas del cuartel, las 46 puertas de los módulos y los
// cables en vivo. Antes el icono de lupa llevaba a /guerra-hoy: una lupa que
// no buscaba. Ahora busca.
// v476.0 · EL DUEÑO HABLA: el menú universal montado «lo primero» en la
// cabecera no le gusta — la cabecera vuelve a SU menú de siempre (el clásico,
// con su lupa y su ⌘K v403.8 que busca salas y cables). Nada se borra: el
// índice universal sigue vivo en /navegador, /buscar y /directorio.
// v476.1 · LA MISMA LUPA, MÁS ADENTRO: el Dueño pidió conservar su cabecera y
// su lupa. Se conservan — mismo sitio, mismo icono, misma tecla ⌘K — y lo que
// cambia es lo que hay detrás: la Paleta Universal mira el índice completo
// (197 páginas + 125 módulos + creaciones) en vez de solo las salas del
// cuartel. La lupa clásica no se borra: sigue viva y montada en /travesia.
import { PaletaUniversal } from "@/components/navegador/paleta";
import { BotonMenuAdictivo } from "./menu-adictivo";
import { BotonCyberRadio } from "@/components/vanguard/cyber-radio-modal";
// v436.0 · el muelle de una sola fila: lo que no cabe, en una hoja
import { BotonMasMovil, BotonRadioMuelle } from "@/components/vanguard/muelle-movil";
import { BotonAjustes } from "@/components/config/panel-ajustes";
import { BotonGuiaVisual } from "@/components/vanguard/guia/GuiaVisualTactivaModal";

// v402.6 LOS NUEVE MÓDULOS — la cabecera lee los módulos de modulos.ts
// (la portada está en el logo: ocho módulos caben en una sola fila)
// v406.0 LA TRAVESÍA: «Explorar» abre la entrada inmersiva de toda la casa
// v432.0 EL ORDEN — el Dueño: «hay muchos botones en el menú y unos opacan a
// otros; ordena los módulos y los botones». La cabecera llevaba 13 módulos
// seguidos más 4 botones. Ahora lleva el ÍNDICE y cinco puertas de uso diario.
// Nada se pierde: los 14 módulos y sus salas viven ordenados en /orden.
//
// v439.10 · EL MENÚ ANIMADO CON SÍMBOLOS — el Dueño: «el menú está super
// feo; cámbialo, combínalo, animado, con los símbolos característicos, más
// cómodo y más llamativo, y que sea ROTADO (fijo): que siempre esté el
// mismo, que no sea diferente». Cada puerta del menú lleva su SÍMBOLO
// característico + su etiqueta, con animación al pasar y al activarse.
// El ORDEN del menú es FIJO y determinista: siempre el mismo, para todos,
// en todos los dispositivos — nunca se reordena ni se reshufflea.
// v468.0 · EL MENÚ QUE SE LEE — el Dueño: «el menú está feo, haz un menú mejor».
// Medido en Chromium a 1366, 1280 y 1024 px: siete puertas metidas en 350 px
// dejaban las etiquetas cortadas («ERCADO», «MU») y pisándose unas con otras.
// La causa no era el diseño, era el censo: de las siete puertas, dos estaban
// DUPLICADAS en la misma cabecera —«Buscar» convivía con el ⌘K de al lado, y
// «Orden» es justo lo que abre el ÍNDICE de la derecha—. Fuera las dos: las
// cinco que quedan son las que se usan a diario y ahora caben enteras.
// Nada se pierde: Buscar sigue en ⌘K y en la hoja del móvil; Orden, dentro
// del ÍNDICE, que es su sitio natural.
// Y el ORDEN importa: primero lo que se lee, después lo que se consulta.
// (El orden viejo ponía Mercado —una consulta— delante de Redacción, que es
// la puerta que se abre todos los días.)
const ORDEN_CABECERA = ["/guerra-hoy", "/mundos", "/conocimiento", "/mi-universo", "/mercado"];
export const NAV = ORDEN_CABECERA.map((href) => NAV_PRIMARIO.find((n) => n.href === href)).filter(
  (n): n is (typeof NAV_PRIMARIO)[number] => Boolean(n),
);

/** SÍMBOLO característico de cada puerta del menú (clave: href). */
const SIMBOLOS: Record<string, string> = {
  "/orden": "orden",
  "/buscar": "buscar",
  "/mercado": "mercado",
  "/guerra-hoy": "redaccion",
  "/mundos": "mundo",
  "/conocimiento": "saber",
  "/mi-universo": "casa",
};

// v443.0 · LOS MÓDULOS MANDAN EN EL MENÚ — el Dueño: «los símbolos y los
// módulos siguen normales y todo debe estar en el menú principal». Las cuatro
// puertas que son MÓDULO llevan su signo más grande (30) y con sus ojos; las
// tres de uso diario (Orden, Buscar, Mercado), más pequeñas (22). El orden
// sigue siendo FIJO: nunca se reordena.
const MODOS = new Set(["redaccion", "mundo", "saber", "casa"]);

function Simbolo({ href }: { href: string }) {
  const id = SIMBOLOS[href] ?? href;
  const esMod = MODOS.has(id);
  return (
    <SigiloVivo
      id={id}
      tam={esMod ? 30 : 22}
      className={`vx-nav-ico${esMod ? " vx-nav-ico--mod" : ""}`}
    />
  );
}

/** la lista vieja (13 módulos) queda disponible por compatibilidad; ya no se pinta */
export const NAV_MODULOS = MODULOS_PUBLICOS.map((m) => ({ href: entradaDe(m), label: m.corto }));

// v402 — cada sala cuelga de uno de los cinco módulos (fuente única: modulos.ts)
function activo(ruta: string, href: string) {
  const m = moduloDe(ruta);
  if (href === "/") return !m && (ruta === "/" || ruta.startsWith("/lectura"));
  // la pestaña Módulos se enciende en /modulos y en los módulos nuevos (sin botón propio)
  if (href === "/modulos") return ruta === "/modulos" || (!!m && entradaDe(m).startsWith("/modulo/"));
  if (href === "/entrar") return ruta === "/entrar" || ruta === "/modulos" || (!!m && entradaDe(m).startsWith("/modulo/"));
  if (m) return entradaDe(m) === href;
  return ruta === href || ruta.startsWith(href + "/");
}

export function Cabecera({ ruta: rutaFija }: { ruta?: string } = {}) {
  const actual = usePathname();
  const ruta = rutaFija ?? (actual === "/index" ? "/" : actual) ?? "/";
  const [oculta, setOculta] = useState(false);
  const ultimo = useRef(0);

  // la casa nueva respira: señal de vida para la cortina/vigía del layout
  useEffect(() => {
    (window as unknown as { __vgvivo?: boolean }).__vgvivo = true;
  }, []);

  useEffect(() => {
    const alMover = () => {
      const y = window.scrollY;
      const d = y - ultimo.current;
      if (Math.abs(d) < 6) return;
      setOculta(d > 0 && y > 140);
      ultimo.current = y;
    };
    window.addEventListener("scroll", alMover, { passive: true });
    return () => window.removeEventListener("scroll", alMover);
  }, []);

  return (
    <header id="vanguard-cabecera" className="vx-cab" data-oculta={oculta ? "1" : "0"}>
      <div className="vx-wrap vx-cab-in">
        <Link href="/" aria-label="VANGUARD — portada">
          <LogoVanguard />
        </Link>
        <nav className="vx-nav" aria-label="Secciones">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} data-on={activo(ruta, n.href) ? "1" : "0"} aria-current={activo(ruta, n.href) ? "page" : undefined}>
              <span className="vx-nav-icowrap"><Simbolo href={n.href} /></span>
              <span className="vx-nav-t">{n.label}</span>
            </Link>
          ))}
        </nav>
        <div className="vx-cab-der">
          <BotonAjustes />
          <BotonGuiaVisual />
          <BotonMenuAdictivo />
          <BotonCyberRadio />
          <Reloj />
          <PaletaUniversal compacto />
          {/* v432.0 ZONA CERO: el ojo de Vanguard, a un toque desde cualquier sala */}
          <Link href="/zona-cero" className="vx-zc-ojo" data-on={ruta.startsWith("/zona-cero") ? "1" : "0"} aria-label="Zona Cero: el ojo de Vanguard" title="Zona Cero">
            <svg viewBox="0 0 32 32" width="22" height="22" aria-hidden>
              <path d="M2 16Q16 4 30 16Q16 28 2 16Z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
              <circle cx="16" cy="16" r="5.6" fill="currentColor" />
              <circle cx="16" cy="16" r="2.2" fill="#06080c" />
              <path d="M16 1.5v3M16 27.5v3M3.5 6l2 2M28.5 6l-2 2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </Link>
          <Link href="/en-vivo" className="vx-vivo" aria-label="EN VIVO">
            <span className="vx-punto" /> <span className="vx-vivo-t">EN VIVO</span>
          </Link>
        </div>
      </div>
    </header>
  );
}

// v443.0 · EL MENÚ PRINCIPAL DEL MÓVIL SON LOS MÓDULOS — el Dueño: «todo debe
// estar en el menú principal». Cinco puestos: Inicio + los cuatro módulos, cada
// uno con su signo único y VIVO. Lo que antes ocupaba la barra (Mapa, En vivo,
// Explorar, Orden) no se pierde: En vivo entra en la hoja de MÁS y Orden ya
// vivía allí como «Salas y orden».
const TABS = [
  { href: "/", label: "Inicio", id: "inicio" },
  { href: "/guerra-hoy", label: "Redacción", id: "redaccion" },
  { href: "/mundos", label: "Mundo", id: "mundo" },
  { href: "/conocimiento", label: "Saber", id: "saber" },
  { href: "/mi-universo", label: "Casa", id: "casa" },
];

/** Barra inferior tipo app (solo móvil) */
export function BarraMovil({ ruta: rutaFija }: { ruta?: string } = {}) {
  const actual = usePathname();
  const ruta = rutaFija ?? (actual === "/index" ? "/" : actual) ?? "/";
  return (
    <nav className="vx-tabbar" aria-label="Navegación principal">
      {TABS.map(({ href, label, id }) => (
        <Link key={href} href={href} data-on={activo(ruta, href) ? "1" : "0"} aria-current={activo(ruta, href) ? "page" : undefined}>
          <SigiloVivo id={id} tam={26} />
          {label}
        </Link>
      ))}
      {/* v436.0 · el quinto sitio del muelle: todo lo demás, en una hoja.
          El ▶ de la radio se posa aquí al lado (lo pinta la emisora). */}
      <BotonMasMovil />
      {/* el ▶ de la radio: una sola voz, siempre a un toque */}
      <BotonRadioMuelle />
    </nav>
  );
}
