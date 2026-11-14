import type { ReactNode } from "react";
import css from "./emblems.module.css";

/** SVG drawings that began as emblems and are now decor inside live samples (registry.ts). Original, decorative only. */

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

/**
 * Synthwave / Outrun: a striped low sun behind cyan wireframe mountains, palm silhouettes and a glowing
 * magenta laser grid, under scanlines. The one emblem in the catalog that keeps a sun over a horizon.
 */
export function Synthwave() {
  const grid = Array.from({ length: 13 }, (_, i) => <line key={`v${i}`} x1={90 + (i - 6) * 6} y1="64" x2={90 + (i - 6) * 40} y2="100" />);
  const rows = [68, 73, 80, 89].map((y) => <line key={`h${y}`} x1="0" y1={y} x2="180" y2={y} />);
  const palm = (x: number, flip: number) => (
    <g key={x} transform={`translate(${x} 64) scale(${flip} 1)`} fill="#0d0518">
      <path d="M0 0 C 1 -10, 3 -20, 7 -30 L 8.6 -29.4 C 5 -20, 3 -10, 2.4 0 Z" />
      <path d="M7.6 -30 C 0 -34, -8 -32, -12 -26 C -6 -30, 0 -30, 7.6 -29 Z" />
      <path d="M7.6 -30 C 14 -36, 22 -34, 26 -28 C 20 -32, 14 -31, 7.6 -29 Z" />
      <path d="M7.6 -30 C 4 -38, -2 -40, -6 -38 C -1 -37, 3 -35, 7.4 -29.6 Z" />
      <path d="M7.6 -30 C 12 -24, 14 -18, 13 -12 C 12 -18, 10 -23, 7 -29 Z" />
    </g>
  );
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
        <mask id="synth-sun-stripes">
          <rect width="180" height="100" fill="#fff" />
          {[50, 54.5, 58.5, 62].map((y, i) => (
            <rect key={y} y={y} width="180" height={0.9 + i * 0.5} fill="#000" />
          ))}
        </mask>
        <filter id="synth-glow" x="-10%" y="-10%" width="120%" height="120%">
          <feGaussianBlur stdDeviation="1.2" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <pattern id="synth-scan" width="2" height="2" patternUnits="userSpaceOnUse">
          <rect width="2" height="0.8" fill="#000" fillOpacity="0.22" />
        </pattern>
      </defs>
      <rect width="180" height="100" fill="url(#synth-sky)" />
      <path d="M62 64 A28 28 0 0 1 118 64 Z" fill="url(#synth-sun)" mask="url(#synth-sun-stripes)" />
      <path d="M0 64 L22 44 L38 58 L60 36 L80 64 M100 64 L124 40 L142 56 L160 42 L180 60" fill="none" stroke="#05d9e8" strokeWidth="1.4" filter="url(#synth-glow)" />
      <rect y="64" width="180" height="36" fill="#1a0b2e" />
      <g stroke="#ff2a6d" strokeWidth="0.9" filter="url(#synth-glow)">
        {grid}
        {rows}
      </g>
      <line x1="0" y1="64" x2="180" y2="64" stroke="#ff2a6d" strokeWidth="1.6" />
      {palm(18, 1)}
      {palm(164, -1)}
      <rect width="180" height="100" fill="url(#synth-scan)" />
    </Svg>
  );
}
