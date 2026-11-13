import type { ReactNode } from "react";
import css from "./emblems.module.css";

/**
 * Redone emblems (finish plan, workstream A). Each shows the look of a page or print in the style,
 * not a diagram of the technique. All original drawings, decorative only, system fonts only.
 */

const Svg = ({ children, bg }: { children: ReactNode; bg?: string }) => (
  <svg className={css.svg} viewBox="0 0 180 100" preserveAspectRatio="xMidYMid slice">
    {bg ? <rect width="180" height="100" fill={bg} /> : null}
    {children}
  </svg>
);


/**
 * Scroll-driven animation: an article mid-read. The header has shrunk into a sticky bar with a reading
 * progress line, the lead image is half wiped in, and side cards enter one after another.
 */
function ScrollDrivenPage() {
  const cards = [
    { y: 18, label: "01 Moon", opacity: 1, shift: 0 },
    { y: 42, label: "02 Wind", opacity: 0.55, shift: 4 },
    { y: 66, label: "03 Shore", opacity: 0.2, shift: 8 },
  ];
  return (
    <Svg bg="#F6F7FB">
      <defs>
        <linearGradient id="sdx-sda-photo" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#0A66FF" />
          <stop offset="0.6" stopColor="#3FA7D6" />
          <stop offset="1" stopColor="#B8E4F0" />
        </linearGradient>
        <clipPath id="sdx-sda-wipe">
          <polygon points="16,18 88,18 70,58 16,58" />
        </clipPath>
      </defs>
      {/* Sticky header, shrunk, with reading progress */}
      <rect width="180" height="10" fill="#10213F" />
      <text x="14" y="6.8" fontFamily="'Segoe UI', system-ui, sans-serif" fontWeight="700" fontSize="5" letterSpacing="0.6" fill="#FFFFFF">
        THE TIDE REPORT
      </text>
      <rect y="10" width="104" height="2" fill="#0A66FF" />
      {/* Lead image wiping in from the left */}
      <rect x="16" y="18" width="94" height="40" fill="#E3E8F2" />
      <g clipPath="url(#sdx-sda-wipe)">
        <rect x="16" y="18" width="94" height="40" fill="url(#sdx-sda-photo)" />
        <path d="M12 46 C 30 40, 50 50, 72 44 S 104 40, 116 44 V58 H12 Z" fill="#10213F" fillOpacity="0.55" />
        <path d="M12 52 C 34 48, 56 56, 80 51 S 106 50, 116 52 V58 H12 Z" fill="#10213F" fillOpacity="0.75" />
      </g>
      <text x="16" y="70" fontFamily="Georgia, 'Times New Roman', serif" fontWeight="700" fontSize="8" fill="#10213F">
        How the tide turns
      </text>
      <text fontFamily="'Segoe UI', system-ui, sans-serif" fontSize="4.2" fill="#4A5568">
        <tspan x="16" y="78">Twice a day the sea climbs the harbour wall,</tspan>
        <tspan x="16" y="84">pulled by a moon most of us never look at.</tspan>
      </text>
      {/* Cards revealed one after another as they enter the viewport */}
      {cards.map((card) => (
        <g key={card.label} opacity={card.opacity} transform={`translate(${card.shift} 0)`}>
          <rect x="118" y={card.y} width="40" height="18" rx="2.5" fill="#FFFFFF" stroke="#DFE3EE" strokeWidth="0.8" />
          <circle cx="125" cy={card.y + 9} r="3" fill="#0A66FF" />
          <text x="131" y={card.y + 10.8} fontFamily="'Segoe UI', system-ui, sans-serif" fontWeight="600" fontSize="5.2" fill="#10213F">
            {card.label}
          </text>
        </g>
      ))}
    </Svg>
  );
}

/**
 * Smooth scroll: a dark editorial portfolio caught gliding. Type and image tiles lean with the scroll
 * velocity and smear slightly along it, the way eased, inertial scrolling sites move.
 */
function SmoothGlide() {
  return (
    <Svg bg="#111111">
      <defs>
        <filter id="sdx-smooth-blur" x="-5%" y="-20%" width="110%" height="140%">
          <feGaussianBlur stdDeviation="0 1.4" />
        </filter>
        <linearGradient id="sdx-smooth-a" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#D95D39" />
          <stop offset="1" stopColor="#7A2E1E" />
        </linearGradient>
        <linearGradient id="sdx-smooth-b" x1="0" x2="1" y1="1" y2="0">
          <stop offset="0" stopColor="#5E6B3A" />
          <stop offset="1" stopColor="#C9C08A" />
        </linearGradient>
      </defs>
      <g transform="skewY(-4) translate(0 8)">
        {/* Motion trail behind the headline, then the headline itself */}
        <text x="16" y="34" fontFamily="Georgia, 'Times New Roman', serif" fontSize="23" fill="#F4F1EC" opacity="0.35" filter="url(#sdx-smooth-blur)">
          Selected
        </text>
        <text x="16" y="32" fontFamily="Georgia, 'Times New Roman', serif" fontSize="23" fill="#F4F1EC">
          Selected
        </text>
        <text x="58" y="55" fontFamily="Georgia, 'Times New Roman', serif" fontStyle="italic" fontSize="23" fill="#F4F1EC">
          work
        </text>
        <text x="16" y="48" fontFamily="'Segoe UI', system-ui, sans-serif" fontSize="4.6" letterSpacing="0.5" fill="#9A958C">
          (2019–2025)
        </text>
        {/* Image tiles with a short smear trailing each along the glide */}
        <rect x="118" y="9" width="42" height="28" fill="url(#sdx-smooth-a)" opacity="0.4" filter="url(#sdx-smooth-blur)" transform="translate(0 3)" />
        <rect x="118" y="6" width="42" height="28" fill="url(#sdx-smooth-a)" />
        <text x="118" y="41" fontFamily="'Segoe UI', system-ui, sans-serif" fontSize="4.6" fill="#9A958C">
          (01) Harbour
        </text>
        <rect x="30" y="71" width="52" height="32" fill="url(#sdx-smooth-b)" opacity="0.4" filter="url(#sdx-smooth-blur)" transform="translate(0 3)" />
        <rect x="30" y="68" width="52" height="32" fill="url(#sdx-smooth-b)" />
        <text x="88" y="72" fontFamily="'Segoe UI', system-ui, sans-serif" fontSize="4.6" fill="#9A958C">
          (02) Field notes
        </text>
      </g>
      {/* Native scrollbar kept, thumb mid-way */}
      <rect x="165" y="2" width="2.5" height="96" rx="1.25" fill="#F4F1EC" fillOpacity="0.12" />
      <rect x="165" y="40" width="2.5" height="18" rx="1.25" fill="#F4F1EC" fillOpacity="0.7" />
    </Svg>
  );
}

export const ART_REDO: Record<string, () => ReactNode> = {
  "scroll-driven-animation": () => <ScrollDrivenPage />,
  "smooth-scroll": () => <SmoothGlide />,
};
