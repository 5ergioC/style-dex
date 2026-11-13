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

const INK = "#1B1B1B";
const PAPER = "#F2E8D5";

/** Characters stacked top to bottom, the way cartouches and vertical labels are set. */
function Vertical({ text, x, y, size, fill, family }: { text: string; x: number; y: number; size: number; fill: string; family: string }) {
  return (
    <text x={x} y={y} fontFamily={family} fontSize={size} fill={fill} textAnchor="middle">
      {[...text].map((char, i) => (
        <tspan key={i} x={x} dy={i ? size * 1.05 : 0}>
          {char}
        </tspan>
      ))}
    </text>
  );
}

/**
 * Ukiyo-e: a woodblock landscape. Flat ink planes inside a black keyline, a bokashi sky graded from indigo,
 * a rolling sea with claw-like foam, a small snow-capped peak, ochre cloud bands, a vertical cartouche,
 * a red seal and paper grain over everything.
 */
function UkiyoePrint() {
  const crest = [
    [26, 44],
    [34, 37],
    [43, 32],
    [52, 29],
    [61, 29],
    [69, 33],
  ];
  return (
    <Svg bg={PAPER}>
      <defs>
        <linearGradient id="sdx-ukiyo-bokashi" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#1F3A5F" />
          <stop offset="0.55" stopColor="#3E6E9C" stopOpacity="0.35" />
          <stop offset="1" stopColor="#3E6E9C" stopOpacity="0" />
        </linearGradient>
        <filter id="sdx-ukiyo-paper" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.04 0.9" numOctaves="2" seed="5" />
          <feColorMatrix values="0 0 0 0 0.35  0 0 0 0 0.25  0 0 0 0 0.12  0 0 0 0.12 0" />
        </filter>
      </defs>
      <rect width="180" height="34" fill="url(#sdx-ukiyo-bokashi)" />
      {/* Ochre cloud bands with rounded ends */}
      <g fill="#D9A441" stroke={INK} strokeWidth="0.8">
        <rect x="84" y="46" width="58" height="4.5" rx="2.25" />
        <rect x="98" y="53" width="44" height="4" rx="2" />
      </g>
      {/* Distant peak: flat blue plane, white cap with a jagged snow line */}
      <path d="M92 66 L118 34 L144 66 Z" fill="#3E6E9C" stroke={INK} strokeWidth="1.2" strokeLinejoin="round" />
      <path d="M111 42.6 L118 34 L125 42.6 L122.5 40.8 L120.5 43.6 L118 40.6 L115.6 43.8 L113.4 40.9 Z" fill={PAPER} stroke={INK} strokeWidth="0.8" strokeLinejoin="round" />
      {/* Back sea: scalloped mid-blue band */}
      <path
        d="M0 68 q 7 -5 14 0 t 14 0 t 14 0 t 14 0 t 14 0 t 14 0 t 14 0 t 14 0 t 14 0 t 14 0 t 14 0 t 14 0 t 14 0 V100 H0 Z"
        fill="#3E6E9C"
        stroke={INK}
        strokeWidth="1.2"
      />
      {/* Foreground wave: indigo body rising from the left, its lip curling over to the right */}
      <path
        d="M0 100 V70 C 10 58, 18 48, 28 42 C 40 32, 56 26, 66 30 C 76 34, 78 44, 70 47 C 66 40, 58 40, 55 47 C 52 56, 62 70, 92 78 C 116 84, 150 80, 180 84 V100 Z"
        fill="#1F3A5F"
        stroke={INK}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      {/* Carved striations inside the wave face, in the lighter blue block */}
      <g fill="none" stroke="#3E6E9C" strokeWidth="1.1" strokeLinecap="round">
        <path d="M8 84 C 16 70, 26 58, 40 50" />
        <path d="M18 92 C 26 78, 36 66, 48 60" />
        <path d="M44 90 C 54 84, 66 82, 80 84" />
      </g>
      {/* Foam: claw-like fingers along the crest */}
      <g fill={PAPER} stroke={INK} strokeWidth="0.7" strokeLinejoin="round">
        {crest.map(([x, y]) => (
          <path key={x} d={`M${x} ${y} c 2 -3, 6 -3, 7 1 c -2 -1, -3 0, -3 2 c -1 -1.5, -2.5 -1.5, -4 -3 Z`} />
        ))}
        <path d="M66 31 c 6 0, 8 8, 4 13 c 0 -4, -2 -6, -5 -6 c 1 -2, 1 -5, 1 -7 Z" />
      </g>
      <g fill={PAPER}>
        {[
          [70, 52],
          [75, 49],
          [80, 54],
          [84, 50],
        ].map(([x, y]) => (
          <circle key={x} cx={x} cy={y} r="1.1" />
        ))}
      </g>
      {/* Cartouche with a vertical title, and the red seal under it */}
      <rect x="148" y="8" width="13" height="34" fill={PAPER} stroke={INK} strokeWidth="1" />
      <Vertical text="浮世絵" x={154.5} y={18} size={8.5} fill={INK} family="'Yu Mincho', 'MS Mincho', 'Hiragino Mincho ProN', serif" />
      <rect x="150" y="45" width="9" height="9" fill="#C8402E" />
      <path d="M152 47.5 h5 M152 50 h5 M154.5 47.5 v5" stroke={PAPER} strokeWidth="0.8" />
      {/* Paper and woodgrain over the whole print */}
      <rect width="180" height="100" filter="url(#sdx-ukiyo-paper)" />
    </Svg>
  );
}

/**
 * Vaporwave: a collage, not a sunset. A pastel pink-to-cyan desktop, two bevelled old-OS windows,
 * a marble bust in the front one, full-width Latin in the title bar, vertical katakana and scanlines.
 */
function VaporCollage() {
  const bevel = (x: number, y: number, w: number, h: number) => (
    <>
      <rect x={x} y={y} width={w} height={h} fill="#C0C0C0" />
      <path d={`M${x} ${y + h} V${y} H${x + w}`} stroke="#FFFFFF" strokeWidth="1" fill="none" />
      <path d={`M${x} ${y + h} H${x + w} V${y}`} stroke="#404040" strokeWidth="1" fill="none" />
    </>
  );
  return (
    <Svg>
      <defs>
        <linearGradient id="sdx-vapor-desk" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#FFA8E2" />
          <stop offset="0.55" stopColor="#D7B8FF" />
          <stop offset="1" stopColor="#9AE8FF" />
        </linearGradient>
        <linearGradient id="sdx-vapor-title" x1="0" x2="1">
          <stop offset="0" stopColor="#B967FF" />
          <stop offset="1" stopColor="#FF71CE" />
        </linearGradient>
        <linearGradient id="sdx-vapor-marble" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.6" stopColor="#E4DEEA" />
          <stop offset="1" stopColor="#A99FB8" />
        </linearGradient>
        <pattern id="sdx-vapor-scan" width="2" height="2" patternUnits="userSpaceOnUse">
          <rect width="2" height="1" fill="#2D1B4E" fillOpacity="0.07" />
        </pattern>
      </defs>
      <rect width="180" height="100" fill="url(#sdx-vapor-desk)" />
      {/* Back window: cyan title bar, a checkerboard document */}
      {bevel(92, 10, 62, 44)}
      <rect x="94" y="12" width="58" height="7" fill="#01CDFE" />
      <rect x="94" y="21" width="58" height="31" fill="#2D1B4E" />
      <g fill="#05FFA1">
        {Array.from({ length: 24 }, (_, i) => (
          <rect key={i} x={94 + (i % 8) * 7.25 + (Math.floor(i / 8) % 2 ? 0 : 3.6)} y={38 + Math.floor(i / 8) * 4.6} width="3.6" height="4.6" />
        ))}
      </g>
      {/* Front window: gradient title bar, close box, marble bust on lavender */}
      {bevel(14, 22, 86, 70)}
      <rect x="16" y="24" width="82" height="8" fill="url(#sdx-vapor-title)" />
      <text x="19" y="30" fontFamily="Tahoma, 'MS Sans Serif', 'Segoe UI', sans-serif" fontSize="5.4" fill="#FFFFFF">
        ｓｔａｔｕｅ．ｂｍｐ
      </text>
      {bevel(89, 25.5, 6.5, 5)}
      <path d="M90.8 26.8 l3 2.4 M93.8 26.8 l-3 2.4" stroke="#000" strokeWidth="0.7" />
      <rect x="17" y="34" width="80" height="56" fill="#E9DBFF" />
      <circle cx="57" cy="60" r="20" fill="#FF71CE" fillOpacity="0.35" />
      {/* Bust in profile, facing right: curls, brow, nose, lips, chin, neck, cut chest on a plinth */}
      <path
        d="M47 54 C 45 44, 50 37, 59 37 C 66 37, 70 41, 70.5 47 L 73.5 51.5 L 70.8 52.4 C 71.4 54, 71 55.2, 70.2 55.6 C 71 56.6, 70.4 58.4, 68.6 58.8 C 67.6 61, 64.6 61.6, 62.4 61 L 62.6 66 C 68 68, 74 70, 76 78 L 76 82 L 40 82 L 40 78 C 42 71, 47 68, 52 66 L 52.4 61.8 C 49 60, 47.6 57.6, 47 54 Z"
        fill="url(#sdx-vapor-marble)"
        stroke="#8C7FA3"
        strokeWidth="0.7"
        strokeLinejoin="round"
      />
      <g fill="#D3CADF" stroke="#8C7FA3" strokeWidth="0.6">
        {[
          [50, 44, 3.6],
          [55, 39.5, 3.4],
          [61, 38.6, 3.2],
          [47.6, 50, 3],
          [51.5, 49, 2.6],
        ].map(([cx, cy, r]) => (
          <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={r} />
        ))}
      </g>
      <path d="M66.2 48.2 h2.4" stroke="#6E6382" strokeWidth="0.7" strokeLinecap="round" />
      <rect x="42" y="82" width="32" height="5" fill="#CFC6DB" stroke="#8C7FA3" strokeWidth="0.6" />
      {/* Vertical katakana: "vaporwave" */}
      <Vertical text="ヴェイパー" x={160} y={22} size={9} fill="#2D1B4E" family="'Yu Gothic', 'MS Gothic', 'Hiragino Sans', sans-serif" />
      <rect width="180" height="100" fill="url(#sdx-vapor-scan)" />
    </Svg>
  );
}

/**
 * Parallax scrolling: a full-height illustrated hero caught mid-scroll. The title sits between the far
 * ridge and the near hills, the foreground pines have already risen over the next section, and the
 * scrollbar is part-way down.
 */
function ParallaxHero() {
  const pines = Array.from({ length: 14 }, (_, i) => {
    const x = -4 + i * 14 + (i % 3) * 3;
    const h = 18 + ((i * 7) % 5) * 3;
    const base = 80;
    return <path key={i} d={`M${x} ${base} L${x + 6} ${base - h} L${x + 12} ${base} Z`} />;
  });
  return (
    <Svg>
      <defs>
        <linearGradient id="sdx-parallax-sky" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#CFE3DF" />
          <stop offset="1" stopColor="#F3E2C4" />
        </linearGradient>
      </defs>
      <rect width="180" height="100" fill="url(#sdx-parallax-sky)" />
      {/* Far ridge (slowest) */}
      <path d="M0 52 L18 38 L34 46 L56 26 L76 42 L96 30 L120 44 L142 28 L164 40 L180 34 V100 H0 Z" fill="#A9C4C0" />
      {/* Title, tucked behind the next layer */}
      <text x="90" y="53" textAnchor="middle" fontFamily="'Arial Black', Impact, 'Segoe UI', sans-serif" fontSize="17" letterSpacing="1" fill="#F7F1E3">
        NORTHWARD
      </text>
      {/* Haze, then the mid hills cutting across the bottom of the title */}
      <rect y="50" width="180" height="10" fill="#F3E2C4" fillOpacity="0.35" />
      <path d="M0 60 C 20 50, 40 52, 58 57 C 78 62, 96 48, 120 51 C 140 54, 160 60, 180 52 V100 H0 Z" fill="#5C8A7F" />
      {/* Next section, already scrolling up under the foreground */}
      <rect y="78" width="180" height="22" fill="#FBF8F1" />
      <text x="16" y="92" fontFamily="Georgia, 'Times New Roman', serif" fontSize="6.5" fill="#24433D">
        Chapter 1 · The trail
      </text>
      {/* Foreground pines: fastest layer, overlapping the section edge */}
      <g fill="#24433D">
        {pines}
        <rect y="79" width="180" height="3" />
      </g>
      {/* Scrollbar part-way down */}
      <rect x="165" y="2" width="2.5" height="96" rx="1.25" fill="#24433D" fillOpacity="0.15" />
      <rect x="165" y="34" width="2.5" height="22" rx="1.25" fill="#24433D" fillOpacity="0.7" />
    </Svg>
  );
}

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
  "ukiyo-e": () => <UkiyoePrint />,
  vaporwave: () => <VaporCollage />,
  "parallax-scrolling": () => <ParallaxHero />,
  "scroll-driven-animation": () => <ScrollDrivenPage />,
  "smooth-scroll": () => <SmoothGlide />,
};
