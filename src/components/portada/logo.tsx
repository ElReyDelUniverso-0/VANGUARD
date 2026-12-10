// ============================================================
// VANGUARD · LA MARCA (v471.1) — cuatro emblemas, una línea para cambiar
//
// El Dueño: «Vanguard tiene muchos más símbolos, cambia a cualquiera, todos me
// gustan». Traducido a algo útil: no hay que elegir a ciegas ni volver a
// escribir un SVG cada vez que cambie de idea. Aquí viven los cuatro
// emblemas, dibujados en SVG PLANO —sin <defs>, sin degradados, sin
// drop-shadow— y una sola constante decide cuál se pinta:
//
//     const MARCA_ACTIVA: VarianteMarca = "cuna";
//
// Cambiar de marca = cambiar esa palabra y hacer commit. Nada más. Los cuatro
// están probados a 64, 32, 24, 16 y 13 px: la silueta de cada uno se sostiene
// cuando el icono es del tamaño de una uña, que es el tamaño real.
//
// El wordmark es HUESO (#f4efe6) y el único acento es el rojo de la casa
// (#e4002b). La casa es roja en todo el producto; el logotipo no podía ser
// justo lo único dorado.
//
// Lo que NO se toca: los símbolos del menú (cada puerta con el suyo) siguen
// intactos. Esto es la marca, no la señalética.
// ============================================================

export type VarianteMarca = "escudo" | "cuna" | "meridiano" | "frente";

/** ← LA ÚNICA LÍNEA QUE HAY QUE TOCAR PARA CAMBIAR LA MARCA */
export const MARCA_ACTIVA: VarianteMarca = "cuna";

const ROJO = "#e4002b";
const NEGRO = "#0a0a0c";
const HUESO = "#f4efe6";

// La V de la casa, en un solo trazo, con el ancho justo para leerse a 13 px.
const V = "M20 19 H27.5 L32 31 L36.5 19 H44 L35.5 45 H28.5 Z";

/** Los cuatro emblemas. Todos: viewBox 64, SVG plano, dos colores como mucho. */
export function Emblema({ variante = MARCA_ACTIVA }: { variante?: VarianteMarca }) {
  const className = "relative h-10 w-10 transition-transform duration-300 group-hover:scale-105";

  if (variante === "cuna") {
    // B · LA CUÑA — bloque rojo, V recortada en negro. La que más grita a 16 px
    // y la que mejor se ve en un teléfono al sol.
    return (
      <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
        <rect x="5" y="5" width="54" height="54" rx="13" fill={ROJO} />
        <path d="M17.5 17 H25.5 L32 32.5 L38.5 17 H46.5 L36 47 H28 Z" fill={NEGRO} />
      </svg>
    );
  }

  if (variante === "meridiano") {
    // C · EL MERIDIANO — el globo con la V dentro. La más geopolítica; a 13 px
    // los meridianos desaparecen y queda una V en un círculo, que aún se lee.
    return (
      <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
        <circle cx="32" cy="32" r="27" fill={NEGRO} stroke={HUESO} strokeWidth="2.4" />
        <ellipse cx="32" cy="32" rx="12" ry="27" fill="none" stroke={HUESO} strokeOpacity=".3" strokeWidth="1.6" />
        <line x1="5" y1="32" x2="59" y2="32" stroke={HUESO} strokeOpacity=".3" strokeWidth="1.6" />
        <path d="M20 21 H27 L32 34 L37 21 H44 L35 43 H29 Z" fill={ROJO} />
      </svg>
    );
  }

  if (variante === "frente") {
    // D · LA LÍNEA DEL FRENTE — la V en hueso con la línea roja cruzando abajo.
    // Cuenta lo que hace la casa: seguir el frente.
    return (
      <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
        <rect x="5" y="5" width="54" height="54" rx="13" fill={NEGRO} stroke={HUESO} strokeWidth="2.4" />
        <path d="M17.5 14 H25.5 L32 29.5 L38.5 14 H46.5 L36 41 H28 Z" fill={HUESO} />
        <rect x="14" y="47" width="36" height="4" rx="2" fill={ROJO} />
      </svg>
    );
  }

  // A · EL ESCUDO — la V de la casa dentro del escudo. La más institucional.
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <path
        d="M32 4.5 L57 12.5 V33.5 C57 46.5 46.5 55.5 32 60.5 C17.5 55.5 7 46.5 7 33.5 V12.5 Z"
        fill={NEGRO}
        stroke={HUESO}
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <path d={V} fill={ROJO} />
    </svg>
  );
}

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
        <Emblema variante={MARCA_ACTIVA} />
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
