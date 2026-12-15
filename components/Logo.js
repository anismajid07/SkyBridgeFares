/* SkyBridge Fares logo: gradient badge (plane over a bridge arc) + stacked wordmark */
export function LogoMark({ size = 40, id = "sb" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true" className="logo-mark">
      <defs>
        <linearGradient id={`${id}-g`} x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#2563eb" />
          <stop offset="1" stopColor="#06b6d4" />
        </linearGradient>
      </defs>
      <rect width="40" height="40" rx="11" fill={`url(#${id}-g)`} />
      {/* bridge arc + deck */}
      <path d="M7 30.5 Q20 15 33 30.5" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M6 31h28" stroke="#fff" strokeOpacity=".55" strokeWidth="2" strokeLinecap="round" />
      <path d="M13.5 24.6v6.4M20 21.3V31M26.5 24.6v6.4" stroke="#fff" strokeOpacity=".55" strokeWidth="1.6" strokeLinecap="round" />
      {/* plane */}
      <g transform="translate(21 12.5) rotate(45) scale(.62) translate(-12 -12)">
        <path fill="#fff" d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z" />
      </g>
    </svg>
  );
}

export default function Logo({ variant = "dark", size = 40, id = "sb" }) {
  return (
    <span className={`logo logo-${variant}`}>
      <LogoMark size={size} id={id} />
      <span className="logo-text">
        <span className="logo-name">SkyBridge</span>
        <span className="logo-sub">Fares</span>
      </span>
    </span>
  );
}

