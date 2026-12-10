// ============================================================
// VANGUARD · LA MARCA (v468.0) — la V con la estrella en la boca
//
// POR QUÉ SE CAMBIÓ. El emblema anterior (v423, «holográfico cuántico»)
// metía cinco capas en 44 px: escudo redondeado, octógono interior, órbita
// satelital, retícula de puntos y una V partida en dos oros distintos. A
// 132 px se veía bonito; a 32 px —el tamaño real de una cabecera de
// teléfono— el octógono y la órbita se comían el borde y la V perdía el
// filo. Medido: se renderizó el logotipo a 132, 64, 32, 24 y 13 px y se
// miró. En las dos últimas cajas el emblema viejo era una mancha.
//
// LA REGLA QUE SE SIGUE AHORA (no es de gusto, es de tamaño):
//   1 · una sola silueta — la V, que además es la inicial de la casa;
//   2 · dos metales como mucho, sin tercer color compitiendo;
//   3 · un único detalle memorable y CENTRADO (la estrella en la boca de
//       la V), porque a 16 px todo lo que no esté en el centro desaparece.
// El escudo, la órbita y la retícula no se han perdido: viven en la piel
// de las páginas (operacion.css, oscuridad.css). La marca vuelve a ser una
// marca y la decoración se queda donde se ve.
// ============================================================

export function LogoVanguard({
  conTexto = true,
  lema = "INTELIGENCIA GEOPOLÍTICA GLOBAL",
}: {
  conTexto?: boolean;
  lema?: string;
}) {
  return (
    <span className="group inline-flex items-center gap-3 select-none">
      <span className="relative flex h-10 w-10 shrink-0 items-center justify-center">
        {/* Resplandor: solo al acercarse. En reposo la marca no brilla,
            porque un icono que brilla siempre no señala nada. */}
        <span className="pointer-events-none absolute inset-0 rounded-lg bg-amber-400/0 blur-md transition-all duration-500 group-hover:bg-amber-400/25 group-hover:scale-110" />

        <svg
          viewBox="0 0 64 64"
          fill="none"
          className="relative h-10 w-10 transition-transform duration-300 group-hover:scale-105"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="vgm-l" x1="8" y1="10" x2="32" y2="56" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFF6D0" />
              <stop offset="38%" stopColor="#F7C948" />
              <stop offset="100%" stopColor="#A9700A" />
            </linearGradient>
            <linearGradient id="vgm-r" x1="56" y1="10" x2="32" y2="56" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFE79A" />
              <stop offset="42%" stopColor="#E2A81C" />
              <stop offset="100%" stopColor="#8A5A06" />
            </linearGradient>
          </defs>
          {/* Ala izquierda */}
          <path d="M8 10 H24 L32 46 V56 Z" fill="url(#vgm-l)" />
          {/* Ala derecha */}
          <path d="M56 10 H40 L32 46 V56 Z" fill="url(#vgm-r)" />
          {/* La estrella en la boca: el único detalle, y en el centro */}
          <path
            d="M32 15 L33.4 20.6 L39 22 L33.4 23.4 L32 29 L30.6 23.4 L25 22 L30.6 20.6 Z"
            fill="#FFFFFF"
          />
        </svg>
      </span>

      {conTexto && (
        <span className="vx-logo-texto flex flex-col text-left">
          <span className="flex items-center gap-1.5">
            <b className="vx-logo-nombre font-sans text-base font-black tracking-[0.24em] text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-100 to-amber-300">
              VANGUARD
            </b>
            <span className="vx-logo-sello rounded bg-sky-500/20 px-1 py-0.2 font-mono text-[8px] font-bold text-sky-300 tracking-wider uppercase border border-sky-500/40">
              2100
            </span>
          </span>
          {lema && (
            <small className="vx-logo-lema font-mono text-[8.5px] uppercase tracking-[0.18em] text-zinc-400 transition-colors group-hover:text-amber-300/80">
              {lema}
            </small>
          )}
        </span>
      )}
    </span>
  );
}
