import type { CSSProperties, ReactNode } from "react";
import css from "./emblems.module.css";
import { ART_BATCH_2, MARK_BATCH_2 } from "./emblem-art";
import { random } from "./random";

/**
 * The "flagship piece" of a style: one small, decorative composition that makes the style recognizable
 * at card size (about 240px wide). It is deliberately not the full sample template.
 * Most emblems are CSS on six empty <i> layers; the few that need drawn geometry add SVG here.
 * A style with no emblem gets a generic one built from its swatches and first trait.
 */

/** Halftone: a regular, angled dot grid whose dots grow toward the lower right. */
function HalftoneDots() {
  const dots: ReactNode[] = [];
  for (let row = 0; row < 11; row++) {
    for (let col = 0; col < 18; col++) {
      const x = col * 10 + (row % 2 ? 5 : 0);
      const y = row * 9;
      const r = Math.max(0.4, 4.6 * Math.hypot(x / 180, y / 100) - 0.6);
      dots.push(<circle key={`${row}-${col}`} cx={x} cy={y} r={Math.min(r, 4.4)} />);
    }
  }
  return (
    <svg className={css.svg} viewBox="0 0 180 100" preserveAspectRatio="xMidYMid slice">
      <g fill="#E63946">{dots}</g>
    </svg>
  );
}

/** Pointillism: irregular dabs of unmixed complementary hues that read as a sun over water. */
function PointillistDots() {
  const next = random(7);
  const sky = ["#2F5DA8", "#7A4FA0", "#8FB0E0", "#2F5DA8"];
  const sun = ["#E8743B", "#D9483B", "#F2C14E", "#E8743B"];
  const water = ["#2F5DA8", "#C8D94A", "#7A4FA0", "#2F5DA8"];
  const dots: ReactNode[] = [];
  for (let i = 0; i < 520; i++) {
    // The last 160 dabs are packed into the sun so it resolves from a distance.
    const inside = i >= 360;
    const angle = next() * Math.PI * 2;
    const reach = Math.sqrt(next()) * 21;
    const x = inside ? 120 + Math.cos(angle) * reach : next() * 180;
    const y = inside ? 42 + Math.sin(angle) * reach : next() * 100;
    const inSun = Math.hypot(x - 120, y - 42) < 22;
    const palette = inSun ? sun : y > 66 ? water : sky;
    const fill = palette[Math.floor(next() * palette.length)];
    dots.push(<circle key={i} cx={x.toFixed(1)} cy={y.toFixed(1)} r={(1.4 + next() * 1.8).toFixed(2)} fill={fill} opacity={inSun ? 0.95 : 0.8} />);
  }
  return (
    <svg className={css.svg} viewBox="0 0 180 100" preserveAspectRatio="xMidYMid slice">
      {dots}
    </svg>
  );
}

/** Ukiyo-e: an original stylized wave with curling crests, banded sky and a red seal. */
function UkiyoeWave() {
  return (
    <svg className={css.svg} viewBox="0 0 180 100" preserveAspectRatio="xMidYMid slice">
      <rect width="180" height="100" fill="#F2E8D5" />
      <rect width="180" height="22" fill="#1F3A5F" opacity="0.18" />
      <path d="M0 14 H180" stroke="#1F3A5F" strokeOpacity="0.25" strokeWidth="5" />
      <circle cx="140" cy="34" r="11" fill="#C8402E" opacity="0.9" />
      <path
        d="M0 70 C 20 40, 50 30, 72 46 C 60 40, 48 50, 58 58 C 66 64, 78 56, 74 48 C 92 66, 120 70, 180 60 V100 H0 Z"
        fill="#1F3A5F"
        stroke="#1B1B1B"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path d="M0 84 C 30 70, 60 92, 96 80 S 150 74, 180 82 V100 H0 Z" fill="#3E6E9C" stroke="#1B1B1B" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M58 58 c -3 -6, 2 -10, 6 -8 M64 52 c -2 -4, 1 -7, 4 -6 M70 47 c -1 -3, 1 -5, 3 -4" stroke="#F2E8D5" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M8 92 q 10 -8 20 0 q 10 -8 20 0 q 10 -8 20 0" stroke="#F2E8D5" strokeWidth="1.6" fill="none" />
      <rect x="152" y="58" width="16" height="16" fill="#C8402E" />
      <rect x="155" y="61" width="10" height="10" fill="none" stroke="#F2E8D5" strokeWidth="1.4" />
    </svg>
  );
}

/** Memphis: a squiggle and a zigzag, the two lines Memphis compositions are known for. */
function MemphisLines() {
  return (
    <svg className={css.svg} viewBox="0 0 180 100" preserveAspectRatio="xMidYMid slice">
      <path d="M14 78 q 9 -14 18 0 t 18 0 t 18 0 t 18 0" stroke="#214287" strokeWidth="5" fill="none" strokeLinecap="round" />
      <path d="M112 20 l 10 12 l 10 -12 l 10 12 l 10 -12 l 10 12" stroke="#000" strokeWidth="4" fill="none" strokeLinejoin="round" />
    </svg>
  );
}

/** Pop art: a 16-point starburst behind the onomatopoeia. */
function PopBurst() {
  const points: string[] = [];
  for (let i = 0; i < 32; i++) {
    const angle = (Math.PI * i) / 16;
    const radius = i % 2 ? 26 : 44;
    points.push(`${(120 + radius * Math.cos(angle)).toFixed(1)},${(50 + radius * Math.sin(angle) * 0.92).toFixed(1)}`);
  }
  return (
    <svg className={css.svg} viewBox="0 0 180 100" preserveAspectRatio="xMidYMid slice">
      <polygon points={points.join(" ")} fill="#E4002B" stroke="#111" strokeWidth="3" strokeLinejoin="round" />
      <text x="120" y="58" textAnchor="middle" fontFamily="Impact, 'Arial Black', sans-serif" fontSize="22" fill="#FFE600" stroke="#111" strokeWidth="1.5" paintOrder="stroke" transform="rotate(-8 120 50)">
        POW!
      </text>
    </svg>
  );
}

/** Y2K: four-point sparkles. */
function Sparkles() {
  const star = (x: number, y: number, s: number, key: number) => (
    <path key={key} d={`M${x} ${y - s} Q${x} ${y} ${x + s} ${y} Q${x} ${y} ${x} ${y + s} Q${x} ${y} ${x - s} ${y} Q${x} ${y} ${x} ${y - s}Z`} fill="#fff" />
  );
  return (
    <svg className={css.svg} viewBox="0 0 180 100" preserveAspectRatio="xMidYMid slice">
      {[star(28, 22, 9, 1), star(150, 18, 6, 2), star(160, 78, 10, 3), star(44, 82, 5, 4)]}
    </svg>
  );
}

const ART: Record<string, () => ReactNode> = {
  halftone: () => <HalftoneDots />,
  pointillism: () => <PointillistDots />,
  "ukiyo-e": () => <UkiyoeWave />,
  "memphis-design": () => <MemphisLines />,
  "pop-art": () => <PopBurst />,
  y2k: () => <Sparkles />,
  ...ART_BATCH_2,
};

/** Decorative text some emblems carry. Language-neutral marks, not copy. */
const MARK: Record<string, string> = {
  brutalism: "<h1>",
  "minimalism-swiss": "01",
  neubrutalism: "★",
  "cyberpunk-ui": "//04",
  vaporwave: "ｖａｐｏｒ",
  ...MARK_BATCH_2,
};

type Props = { slug: string; swatches?: string[]; traits?: string[]; className?: string };

export function Emblem({ slug, swatches = [], traits = [], className }: Props) {
  const own = css[slug];
  if (!own) return <GenericEmblem swatches={swatches} trait={traits[0]} className={className} />;
  const art = ART[slug];
  const mark = MARK[slug];
  return (
    <div className={[css.emblem, own, className].filter(Boolean).join(" ")} aria-hidden="true">
      <i />
      <i />
      <i />
      <i />
      <i />
      <i />
      {art ? art() : null}
      {mark ? <b>{mark}</b> : null}
    </div>
  );
}

/** For a style without its own emblem: its swatches as bands, with the first trait set small. */
function GenericEmblem({ swatches, trait, className }: { swatches: string[]; trait?: string; className?: string }) {
  const colors = swatches.length ? swatches : ["#d9d9d9", "#a6a6a6", "#595959"];
  const bands = colors.map((c, i) => `${c} ${(i * 100) / colors.length}% ${((i + 1) * 100) / colors.length}%`).join(", ");
  const style = { "--bands": `linear-gradient(100deg, ${bands})` } as CSSProperties;
  return (
    <div className={[css.emblem, css.generic, className].filter(Boolean).join(" ")} style={style} aria-hidden="true">
      {trait ? <b>{trait}</b> : null}
    </div>
  );
}
