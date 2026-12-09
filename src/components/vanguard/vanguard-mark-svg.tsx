// ============================================================
// VANGUARD · EL OJO Y EL ANILLO ROTO (v448.0)
// Marcador reutilizable: sirve de 20 px a 256 px y en SSR.
// ============================================================

interface VanguardMarkSvgProps {
  size?: number;
  className?: string;
  idPrefix?: string;
  label?: string;
}

export function VanguardMarkSvg({
  size = 24,
  className,
  idPrefix = "vgm",
  label = "Emblema de VANGUARD",
}: VanguardMarkSvgProps) {
  const bg = `${idPrefix}-bg`;
  const oro = `${idPrefix}-oro`;
  const iris = `${idPrefix}-iris`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      role="img"
      aria-label={label}
    >
      <defs>
        <radialGradient id={bg} cx="50%" cy="26%" r="82%">
          <stop offset="0%" stopColor="#1B1A2C" />
          <stop offset="52%" stopColor="#0B0B14" />
          <stop offset="100%" stopColor="#030306" />
        </radialGradient>
        <linearGradient id={oro} x1="10" y1="8" x2="54" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF1BC" />
          <stop offset="40%" stopColor="#F5C542" />
          <stop offset="100%" stopColor="#A9700A" />
        </linearGradient>
        <radialGradient id={iris} cx="42%" cy="34%" r="72%">
          <stop offset="0%" stopColor="#D8FBFF" />
          <stop offset="55%" stopColor="#3DD6F5" />
          <stop offset="100%" stopColor="#0E6E8C" />
        </radialGradient>
      </defs>
      <rect width="64" height="64" rx="15" fill={`url(#${bg})`} />
      <circle
        cx="32" cy="32" r="26"
        stroke={`url(#${oro})`} strokeWidth="1.5" strokeOpacity="0.5"
        strokeDasharray="145 18.4" strokeLinecap="round"
        transform="rotate(-70 32 32)"
      />
      <path
        d="M9 32 Q32 12.5 55 32 Q32 51.5 9 32 Z"
        stroke={`url(#${oro})`} strokeWidth="2.1" fill="#07070C" fillOpacity="0.6"
        strokeLinejoin="round"
      />
      <circle cx="32" cy="32" r="7.6" fill={`url(#${iris})`} />
      <ellipse cx="32" cy="32" rx="2.3" ry="7.4" fill="#04040A" />
      <circle cx="29.1" cy="28.9" r="1.7" fill="#FFFFFF" fillOpacity="0.9" />
    </svg>
  );
}
