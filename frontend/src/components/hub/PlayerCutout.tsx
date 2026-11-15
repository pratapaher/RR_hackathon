import type { Player } from "@/data/players";

/** Broadcast bust cutout — SVG fallback in RR jersey colours (no licensed photography). */
export default function PlayerCutout({ p }: { p: Player }) {
  const bat = p.mode === "bat";
  const id = `cut-${p.mode}-${p.rank}`;
  return (
    <svg
      viewBox="0 0 320 460"
      className="h-[460px] w-[320px] max-w-full object-contain object-bottom drop-shadow-[0_20px_35px_rgba(234,27,132,0.35)]"
      role="img"
      aria-label={`${p.name} broadcast cutout`}
      data-testid="player-cutout"
    >
      <defs>
        <linearGradient id={`${id}-jersey`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ff3d9c" />
          <stop offset="55%" stopColor="#EA1B84" />
          <stop offset="100%" stopColor="#6b0a3d" />
        </linearGradient>
        <linearGradient id={`${id}-skin`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1b2b4d" />
          <stop offset="100%" stopColor="#0a1530" />
        </linearGradient>
        <linearGradient id={`${id}-navy`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#001D48" />
          <stop offset="100%" stopColor="#0d2d66" />
        </linearGradient>
        <pattern id={`${id}-scan`} width="4" height="4" patternUnits="userSpaceOnUse">
          <rect width="4" height="1" fill="rgba(255,255,255,0.05)" />
        </pattern>
      </defs>

      {/* shoulders + jersey */}
      <path
        d="M20 460 C 22 360, 50 318, 112 300 L 136 292 C 146 314, 174 314, 184 292 L 208 300 C 270 318, 298 360, 300 460 Z"
        fill={`url(#${id}-jersey)`}
        stroke="#ff7cbd"
        strokeWidth="1.5"
      />
      {/* navy side panels */}
      <path d="M20 460 C 22 380, 40 340, 76 318 L 92 460 Z" fill={`url(#${id}-navy)`} opacity="0.95" />
      <path d="M300 460 C 298 380, 280 340, 244 318 L 228 460 Z" fill={`url(#${id}-navy)`} opacity="0.95" />
      {/* gold collar */}
      <path d="M128 294 L 160 336 L 192 294" fill="none" stroke="#EAA822" strokeWidth="6" strokeLinejoin="round" />
      {/* neck */}
      <path d="M138 250 L 138 296 C 150 318, 170 318, 182 296 L 182 250 Z" fill={`url(#${id}-skin)`} />
      {/* head */}
      <ellipse cx="160" cy="196" rx="54" ry="66" fill={`url(#${id}-skin)`} stroke="rgba(234,27,132,0.55)" strokeWidth="2" />
      {bat ? (
        <g>
          {/* helmet */}
          <path d="M100 190 C 100 120, 220 120, 220 190 L 220 200 L 100 200 Z" fill="#001D48" stroke="#EAA822" strokeWidth="2" />
          <rect x="96" y="196" width="128" height="9" rx="3" fill="#0d2d66" />
          {/* grille */}
          {[0, 1, 2].map((i) => (
            <path key={i} d={`M110 ${214 + i * 14} Q 160 ${236 + i * 14} 210 ${214 + i * 14}`} fill="none" stroke="#cbd5e1" strokeWidth="2.5" opacity="0.8" />
          ))}
          <path d="M160 140 L 160 196" stroke="#EA1B84" strokeWidth="4" />
        </g>
      ) : (
        <g>
          {/* cap */}
          <path d="M104 182 C 104 126, 216 126, 216 182 Z" fill="#001D48" stroke="#EAA822" strokeWidth="2" />
          <path d="M104 182 C 140 176, 200 176, 236 190 C 210 196, 150 194, 104 188 Z" fill="#0d2d66" />
          <circle cx="160" cy="152" r="9" fill="#EA1B84" />
        </g>
      )}
      {/* jersey number */}
      <text x="160" y="420" textAnchor="middle" fontFamily="Outfit Variable, sans-serif" fontWeight="900" fontSize="92" fill="#ffffff" opacity="0.96">
        {p.jersey}
      </text>
      {/* official Rajasthan Royals crest on chest */}
      <image href="/rr-logo.png" x="136" y="320" width="48" height="48" preserveAspectRatio="xMidYMid meet" />
      <rect width="320" height="460" fill={`url(#${id}-scan)`} />
    </svg>
  );
}
