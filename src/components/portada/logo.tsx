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
        <span className="pointer-events-none absolute inset-0 rounded-lg bg-[#e4002b]/0 blur-md transition-all duration-500 group-hover:bg-[#e4002b]/25 group-hover:scale-110" />

        {/* v471.0 · EL ESCUDO Y LA V — la marca de la casa en SVG PLANO.
            Sin <defs>, sin degradados, sin filtros: dos trazos y ninguna capa
            que se coma el filo a 16 px. La silueta a tamaño de teléfono es UNA
            sola cosa —la V— y el escudo sólo la sostiene. El rojo de la casa
            (#e4002b) entra por primera vez en la marca: era el color de todo
            el producto menos del logotipo. */}
        <svg
          viewBox="0 0 64 64"
          fill="none"
          className="relative h-10 w-10 transition-transform duration-300 group-hover:scale-105"
          aria-hidden="true"
        >
          <path
            d="M32 4.5 L57 12.5 V33.5 C57 46.5 46.5 55.5 32 60.5 C17.5 55.5 7 46.5 7 33.5 V12.5 Z"
            fill="#0a0a0c"
            stroke="#f4efe6"
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          <path d="M20 19 H27.5 L32 31 L36.5 19 H44 L35.5 45 H28.5 Z" fill="#e4002b" />
        </svg>
      </span>

      {conTexto && (
        <span className="vx-logo-texto flex flex-col text-left">
          <span className="flex items-center gap-1.5">
            <b className="vx-logo-nombre font-sans text-base font-black tracking-[0.24em] text-[#f4efe6]">
              VANGUARD
            </b>
            <span className="vx-logo-sello rounded bg-[#e4002b]/15 px-1 py-0.2 font-mono text-[8px] font-bold text-[#ff5a76] tracking-wider uppercase border border-[#e4002b]/45">
              2100
            </span>
          </span>
          {lema && (
            <small className="vx-logo-lema font-mono text-[8.5px] uppercase tracking-[0.18em] text-zinc-400 transition-colors group-hover:text-[#f4efe6]">
              {lema}
            </small>
          )}
        </span>
      )}
    </span>
  );
}
