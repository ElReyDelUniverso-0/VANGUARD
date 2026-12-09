// ============================================================
// VANGUARD · EL OJO Y EL ANILLO ROTO (v448.0)
//
// La casa deja de ser un escudo y pasa a ser lo que de verdad hace: mirar.
// - Un ojo abierto, con el iris de cian y la niña partida
// - Un anillo de oro al que le falta un trozo arriba
// - Nada de órbitas ni telemetría: cuanto menos adornado, mejor se lee a 20 px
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
      <span className="relative flex h-11 w-11 shrink-0 items-center justify-center">
        {/* Resplandor exterior holográfico al hover */}
        <span className="absolute inset-0 rounded-xl bg-gradient-to-tr from-amber-500/20 via-cyan-500/30 to-purple-500/20 blur-md transition-all duration-500 group-hover:scale-125 group-hover:opacity-100 opacity-60" />

        <svg
          viewBox="0 0 64 64"
          fill="none"
          className="relative h-11 w-11 drop-shadow-[0_0_12px_rgba(245,197,66,0.35)] transition-transform duration-300 group-hover:scale-105"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="vx-bg" cx="50%" cy="26%" r="82%">
              <stop offset="0%" stopColor="#1B1A2C" />
              <stop offset="52%" stopColor="#0B0B14" />
              <stop offset="100%" stopColor="#030306" />
            </radialGradient>
            <linearGradient id="vx-oro" x1="10" y1="8" x2="54" y2="56" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFF1BC" />
              <stop offset="40%" stopColor="#F5C542" />
              <stop offset="100%" stopColor="#A9700A" />
            </linearGradient>
            <radialGradient id="vx-iris" cx="42%" cy="34%" r="72%">
              <stop offset="0%" stopColor="#D8FBFF" />
              <stop offset="55%" stopColor="#3DD6F5" />
              <stop offset="100%" stopColor="#0E6E8C" />
            </radialGradient>
          </defs>
          {/* el anillo roto: la casa mira, y algo se le ha caído */}
          <rect width="64" height="64" rx="15" fill="url(#vx-bg)" />
          <circle
            cx="32" cy="32" r="26"
            stroke="url(#vx-oro)" strokeWidth="1.5" strokeOpacity="0.5"
            strokeDasharray="145 18.4" strokeLinecap="round"
            transform="rotate(-70 32 32)"
          />
          {/* el ojo */}
          <path
            d="M9 32 Q32 12.5 55 32 Q32 51.5 9 32 Z"
            stroke="url(#vx-oro)" strokeWidth="2.1" fill="#07070C" fillOpacity="0.6"
            strokeLinejoin="round"
          />
          <circle cx="32" cy="32" r="7.6" fill="url(#vx-iris)" />
          <ellipse cx="32" cy="32" rx="2.3" ry="7.4" fill="#04040A" />
          <circle cx="29.1" cy="28.9" r="1.7" fill="#FFFFFF" fillOpacity="0.9" />
        </svg>
      </span>

      {conTexto && (
        <span className="vx-logo-texto flex flex-col text-left">
          <span className="flex items-center gap-1.5">
            <b className="vx-logo-nombre font-sans text-base font-black tracking-[0.24em] text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-100 to-sky-300 drop-shadow-[0_0_12px_rgba(245,197,66,0.4)]">
              VANGUARD
            </b>
            <span className="vx-logo-sello rounded bg-sky-500/20 px-1 py-0.2 font-mono text-[8px] font-bold text-sky-300 tracking-wider uppercase border border-sky-500/40">
              2100
            </span>
          </span>
          {lema && (
            <small className="vx-logo-lema font-mono text-[8.5px] uppercase tracking-[0.18em] text-zinc-400 group-hover:text-amber-300/80 transition-colors">
              {lema}
            </small>
          )}
        </span>
      )}
    </span>
  );
}
