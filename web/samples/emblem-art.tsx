import type { ReactNode } from "react";
import css from "./emblems.module.css";
import { random } from "./random";

/** SVG art for emblems that need drawn geometry (batch 2). All original drawings, decorative only. */

const Svg = ({ children, bg }: { children: ReactNode; bg?: string }) => (
  <svg className={css.svg} viewBox="0 0 180 100" preserveAspectRatio="xMidYMid slice">
    {bg ? <rect width="180" height="100" fill={bg} /> : null}
    {children}
  </svg>
);

/** Art Nouveau: an arched frame with whiplash stems and a flower head. */
export function Nouveau() {
  return (
    <Svg bg="#f3ead7">
      <path d="M52 100 V44 C52 14, 128 14, 128 44 V100" fill="#7a8b5a" fillOpacity="0.18" stroke="#b8862b" strokeWidth="3" />
      <path d="M60 100 V46 C60 22, 120 22, 120 46 V100" fill="none" stroke="#3b4a2f" strokeWidth="1.2" />
      <path d="M90 100 C 70 80, 112 70, 88 52 C 74 42, 96 30, 104 40" fill="none" stroke="#3b4a2f" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M90 100 C 108 84, 72 74, 96 60" fill="none" stroke="#7a8b5a" strokeWidth="2" strokeLinecap="round" />
      <circle cx="104" cy="38" r="7" fill="#c9a0a0" stroke="#3b4a2f" strokeWidth="1.4" />
      <path d="M78 62 c -10 -4, -14 4, -8 8 c 4 2, 8 0, 8 -8 z M98 74 c 10 -4, 14 4, 8 8 c -4 2, -8 0, -8 -8 z" fill="#7a8b5a" />
      <path d="M8 92 C 26 60, 10 40, 30 20 M172 92 C 154 60, 170 40, 150 20" fill="none" stroke="#b8862b" strokeWidth="2" strokeLinecap="round" />
    </Svg>
  );
}

/** Dithering: a sphere shaded with an 8x8 ordered (Bayer) pattern in two colours, crisp 2px pixels. */
const BAYER = [0, 32, 8, 40, 2, 34, 10, 42, 48, 16, 56, 24, 50, 18, 58, 26, 12, 44, 4, 36, 14, 46, 6, 38, 60, 28, 52, 20, 62, 30, 54, 22, 3, 35, 11, 43, 1, 33, 9, 41, 51, 19, 59, 27, 49, 17, 57, 25, 15, 47, 7, 39, 13, 45, 5, 37, 63, 31, 55, 23, 61, 29, 53, 21];
export function Dither() {
  const pixels: ReactNode[] = [];
  const size = 2.5;
  for (let y = 0; y < 40; y++) {
    for (let x = 0; x < 72; x++) {
      const dx = (x - 40) / 18;
      const dy = (y - 20) / 18;
      const inside = dx * dx + dy * dy <= 1;
      // Lambert-like light from the top left on the sphere, a soft gradient behind it.
      const tone = inside ? Math.max(0, 1 - Math.hypot(dx + 0.45, dy + 0.45) / 1.6) : 0.12 + (x / 72) * 0.25;
      if (tone * 64 > BAYER[(y % 8) * 8 + (x % 8)]) pixels.push(<rect key={`${x}-${y}`} x={x * size} y={y * size} width={size} height={size} />);
    }
  }
  return (
    <Svg bg="#0a2540">
      <g fill="#00b4ff" shapeRendering="crispEdges">{pixels}</g>
    </Svg>
  );
}

/** Pixel art UI: a sprite heart and coin inside a notched pixel frame. */
function PixelSprites() {
  const heart = ["0110110", "1111111", "1111111", "0111110", "0011100", "0001000"];
  const coin = ["0111", "1221", "1221", "0111"];
  const draw = (rows: string[], ox: number, oy: number, s: number, colors: Record<string, string>) =>
    rows.flatMap((row, y) => [...row].map((c, x) => (c !== "0" ? <rect key={`${ox}-${x}-${y}`} x={ox + x * s} y={oy + y * s} width={s} height={s} fill={colors[c]} /> : null)));
  return (
    <Svg bg="#212529">
      <g shapeRendering="crispEdges">
        <path d="M24 16 h132 v4 h4 v60 h-4 v4 h-132 v-4 h-4 v-60 h4 z" fill="none" stroke="#fff" strokeWidth="4" />
        {draw(heart, 44, 30, 6, { "1": "#e76e55" })}
        {draw(coin, 112, 34, 8, { "1": "#f7d51d", "2": "#ffffff" })}
        <rect x="44" y="72" width="16" height="4" fill="#92cc41" />
        <rect x="64" y="72" width="16" height="4" fill="#92cc41" />
        <rect x="84" y="72" width="16" height="4" fill="#209cee" />
      </g>
    </Svg>
  );
}

/** Particle effects: drifting dots on navy, linked when close (network look). */
export function Particles() {
  const next = random(23);
  const dots = Array.from({ length: 46 }, () => ({ x: next() * 180, y: next() * 100, r: 0.8 + next() * 1.6 }));
  const links: ReactNode[] = [];
  dots.forEach((a, i) =>
    dots.slice(i + 1).forEach((b, j) => {
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      if (d < 26) links.push(<line key={`${i}-${j}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="#5ce1e6" strokeOpacity={(1 - d / 26) * 0.7} strokeWidth="0.6" />);
    }),
  );
  return (
    <Svg bg="#0b1026">
      {links}
      {dots.map((d, i) => (
        <circle key={i} cx={d.x} cy={d.y} r={d.r} fill={i % 9 === 0 ? "#ff5c8a" : i % 7 === 0 ? "#ffd166" : "#fff"} />
      ))}
    </Svg>
  );
}

/** Psychedelic: concentric wavy bands of vibrating complementary colours around a melting blob. */
export function Psychedelic() {
  const colors = ["#ff6b1a", "#2843ff", "#ff2bd6", "#38e54d", "#ff6b1a", "#2843ff", "#ff2bd6"];
  const ring = (r: number) => {
    const points = Array.from({ length: 49 }, (_, i) => {
      const a = (i / 48) * Math.PI * 2;
      const rr = r + Math.sin(a * 6 + r / 6) * (r / 9);
      return `${(90 + Math.cos(a) * rr * 1.5).toFixed(1)},${(50 + Math.sin(a) * rr).toFixed(1)}`;
    });
    return `M${points.join(" L")}Z`;
  };
  return (
    <Svg bg="#2a0f3d">
      {[78, 66, 54, 43, 33, 24, 15].map((r, i) => (
        <path key={r} d={ring(r)} fill={colors[i]} />
      ))}
      <circle cx="90" cy="50" r="6" fill="#f6edd9" />
    </Svg>
  );
}

/** Parallax scrolling: three cut-out mountain planes, offset as if mid-scroll. */
function Parallax() {
  return (
    <Svg bg="#ffd9b0">
      <circle cx="132" cy="30" r="12" fill="#fff4e0" />
      <path d="M-10 70 L30 34 L60 58 L96 26 L140 62 L190 36 V100 H-10 Z" fill="#e8a2a2" transform="translate(-8 -6)" />
      <path d="M-10 82 L40 50 L84 76 L120 48 L190 80 V100 H-10 Z" fill="#a35d7a" />
      <path d="M-10 92 L26 72 L70 90 L112 70 L150 88 L190 74 V100 H-10 Z" fill="#3d2a4f" transform="translate(10 6)" />
      <path d="M150 12 v18 M146 26 l4 4 l4 -4" stroke="#3d2a4f" strokeWidth="1.6" fill="none" strokeLinecap="round" />
    </Svg>
  );
}

/** Smooth scroll: an ease-out curve traced by a moving page position, plus a wheel. */
function SmoothScroll() {
  return (
    <Svg bg="#f4f1ec">
      <path d="M20 84 H164 M20 84 V14" stroke="#c9c2b8" strokeWidth="1" />
      <path d="M20 84 C 60 84, 70 16, 164 16" fill="none" stroke="#1c1c1c" strokeWidth="2.5" />
      {[0.15, 0.3, 0.45, 0.6, 0.75].map((t) => {
        const x = 20 + 144 * (3 * (1 - t) ** 2 * t * 0.28 + 3 * (1 - t) * t * t * 0.35 + t ** 3);
        const y = 84 - 68 * (3 * (1 - t) * t * t + t ** 3);
        return <circle key={t} cx={x} cy={y} r={2 + t * 2} fill="#d95d39" opacity={0.3 + t * 0.7} />;
      })}
      <rect x="146" y="44" width="16" height="26" rx="8" fill="none" stroke="#1c1c1c" strokeWidth="2" />
      <path d="M154 50 v6" stroke="#d95d39" strokeWidth="2.5" strokeLinecap="round" />
    </Svg>
  );
}

/** Synthwave / Outrun: a glowing low sun behind cyan wireframe mountains on a magenta laser grid. */
export function Synthwave() {
  const grid = Array.from({ length: 13 }, (_, i) => <line key={`v${i}`} x1={90 + (i - 6) * 6} y1="64" x2={90 + (i - 6) * 40} y2="100" />);
  const rows = [68, 73, 80, 89].map((y) => <line key={`h${y}`} x1="0" y1={y} x2="180" y2={y} />);
  return (
    <Svg>
      <defs>
        <linearGradient id="synth-sky" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#1a0b2e" />
          <stop offset="1" stopColor="#2b1055" />
        </linearGradient>
        <linearGradient id="synth-sun" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#f9c80e" />
          <stop offset="0.5" stopColor="#ff6c11" />
          <stop offset="1" stopColor="#ff2a6d" />
        </linearGradient>
      </defs>
      <rect width="180" height="100" fill="url(#synth-sky)" />
      <path d="M62 64 A28 28 0 0 1 118 64 Z" fill="url(#synth-sun)" />
      <path d="M0 64 L22 44 L38 58 L60 36 L80 64 M100 64 L124 40 L142 56 L160 42 L180 60" fill="none" stroke="#05d9e8" strokeWidth="1.4" />
      <rect y="64" width="180" height="36" fill="#1a0b2e" />
      <g stroke="#ff2a6d" strokeWidth="0.9">
        {grid}
        {rows}
      </g>
      <line x1="0" y1="64" x2="180" y2="64" stroke="#ff2a6d" strokeWidth="1.6" />
    </Svg>
  );
}

/** Scrollytelling: a sticky chart whose highlighted bar follows the active text step. */
function Scrolly() {
  return (
    <Svg bg="#f7f5f0">
      {[34, 52, 22, 64, 44].map((h, i) => (
        <rect key={i} x={86 + i * 17} y={86 - h} width="11" height={h} fill={i === 3 ? "#d1495b" : "#c9c4ba"} />
      ))}
      <path d="M80 86 H172" stroke="#2b2b2b" strokeWidth="1" />
      <rect x="12" y="14" width="58" height="22" fill="#fff" stroke="#e2ddd3" />
      <rect x="12" y="42" width="58" height="22" fill="#fff" stroke="#d1495b" strokeWidth="1.6" />
      <rect x="12" y="70" width="58" height="22" fill="#fff" stroke="#e2ddd3" opacity="0.6" />
      <path d="M18 21 h38 M18 27 h30 M18 49 h40 M18 55 h28 M18 77 h36" stroke="#9a948a" strokeWidth="2" />
      <path d="M72 53 L84 53" stroke="#d1495b" strokeWidth="1.6" strokeDasharray="2 2" />
    </Svg>
  );
}

/** Kinetic typography: one word stacked, outlined and solid, as if caught mid-stagger. */
function Kinetic() {
  return (
    <Svg bg="#f6d6c8">
      {[18, 40, 62, 84].map((y, i) => (
        <text
          key={y}
          x={8 + i * 9}
          y={y}
          fontFamily="Impact, 'Arial Black', sans-serif"
          fontSize="24"
          letterSpacing={i * 1.5}
          fill={i === 2 ? "#e84a1b" : "none"}
          stroke="#111"
          strokeWidth={i === 2 ? 0 : 0.8}
        >
          MOVE MOVE MOVE
        </text>
      ))}
    </Svg>
  );
}

export const ART_BATCH_2: Record<string, () => ReactNode> = {
  "art-nouveau": () => <Nouveau />,
  dithering: () => <Dither />,
  "pixel-art-ui": () => <PixelSprites />,
  "particle-effects": () => <Particles />,
  psychedelic: () => <Psychedelic />,
  "parallax-scrolling": () => <Parallax />,
  "smooth-scroll": () => <SmoothScroll />,
  "synthwave-outrun": () => <Synthwave />,
  scrollytelling: () => <Scrolly />,
  "kinetic-typography": () => <Kinetic />,
  "ascii-rendering": () => <AsciiArt />,
  "hand-drawn-ui": () => <HandDrawnArt />,
  "webgl-image-distortion": () => <DistortionArt />,
};

/** Decorative marks (language-neutral, aria-hidden). */
export const MARK_BATCH_2: Record<string, string> = {
  "anti-design": "ugly?",
  "glitch-effect": "ERR0R",
  "web-1-0-geocities": "★ WWW ★",
  "broken-grid-layout": "Grid",
  "maximalism-web": "MORE",
  "quiet-luxury": "N° 7",
  "editorial-layout": "“",
};

/** ASCII rendering: a lit sphere drawn only with the ramp " .:-=+*#%@" in green monospace. */
export function AsciiArt() {
  const ramp = " .:-=+*#%@";
  const rows = Array.from({ length: 12 }, (_, row) => {
    let line = "";
    for (let col = 0; col < 34; col++) {
      const dx = ((col - 17) / 17) * 1.9;
      const dy = (row - 6) / 6;
      const r = Math.hypot(dx, dy) / 0.9;
      const light = r < 1 ? 0.25 + 0.75 * Math.max(0, Math.sqrt(1 - r * r) - (dx + dy) * 0.18) : 0.08 + 0.08 * Math.sin(col * 0.9 + row);
      line += ramp[Math.max(0, Math.min(9, Math.floor(light * 10)))];
    }
    return line;
  });
  return (
    <Svg bg="#000000">
      <text x="6" y="10" fontFamily="Consolas, 'Courier New', monospace" fontSize="8.2" fill="#00ff66" xmlSpace="preserve">
        {rows.map((line, i) => (
          <tspan key={i} x="6" dy={i ? 7.6 : 0}>
            {line}
          </tspan>
        ))}
      </text>
    </Svg>
  );
}

/** Hand-drawn UI: a wobbly sketched button, a circled word and an arrow, in ink and two markers. */
export function HandDrawnArt() {
  return (
    <Svg bg="#faf8f3">
      <defs>
        <filter id="sdx-hand-emblem" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed="3" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="3" />
        </filter>
      </defs>
      <g filter="url(#sdx-hand-emblem)" fill="none" stroke="#1f1f1f" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 22 h66 v24 h-66 z" />
        <path d="M30 34 h40" strokeWidth="3" />
        <path d="M20 62 h44 M20 72 h60 M20 82 h36" stroke="#8a8a8a" />
        <rect x="104" y="58" width="58" height="22" rx="10" fill="#fab005" fillOpacity="0.55" />
        <path d="M114 69 h38" strokeWidth="2.6" />
      </g>
      <path d="M96 30 C 120 18, 140 26, 150 44" fill="none" stroke="#e03131" strokeWidth="2.4" strokeLinecap="round" filter="url(#sdx-hand-emblem)" />
      <path d="M142 40 l 9 6 l 2 -11" fill="none" stroke="#e03131" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      <ellipse cx="54" cy="34" rx="44" ry="20" fill="none" stroke="#3b5bdb" strokeWidth="1.8" transform="rotate(-4 54 34)" filter="url(#sdx-hand-emblem)" />
    </Svg>
  );
}

/** WebGL image distortion: a dusk landscape bent by ripples from a pointer, with a red/blue split. */
export function DistortionArt() {
  return (
    <Svg>
      <defs>
        <linearGradient id="sdx-distort-sky" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#38295f" />
          <stop offset="0.6" stopColor="#fa9f73" />
        </linearGradient>
        <filter id="sdx-distort-ripple" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="turbulence" baseFrequency="0.02 0.08" numOctaves="1" seed="2" result="w" />
          <feDisplacementMap in="SourceGraphic" in2="w" scale="9" />
        </filter>
      </defs>
      <g filter="url(#sdx-distort-ripple)">
        <rect width="180" height="100" fill="url(#sdx-distort-sky)" />
        <circle cx="118" cy="40" r="13" fill="#ffeab8" />
        <path d="M0 58 C 30 50, 50 62, 80 54 S 140 48, 180 56 V100 H0 Z" fill="#8c517f" />
        <path d="M0 68 C 40 62, 70 74, 110 66 S 160 64, 180 70 V100 H0 Z" fill="#3d2450" />
        <rect y="78" width="180" height="22" fill="#1f1a40" />
        <path d="M108 82 h20 M104 87 h28 M110 92 h16" stroke="#ffd9a8" strokeWidth="1.4" />
      </g>
      <g fill="none" strokeWidth="1">
        <circle cx="64" cy="46" r="10" stroke="#ff5c7a" strokeOpacity="0.55" />
        <circle cx="65" cy="46" r="18" stroke="#5cc8ff" strokeOpacity="0.45" />
        <circle cx="64" cy="46" r="27" stroke="#ffffff" strokeOpacity="0.3" />
      </g>
      <circle cx="64" cy="46" r="2.4" fill="#fff" />
    </Svg>
  );
}
