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
  ...ART_BATCH_2,
};

/** Decorative text some emblems carry. Language-neutral marks, not copy. */
const MARK: Record<string, string> = {
  ...MARK_BATCH_2,
};

type Props = { slug: string; swatches?: string[]; traits?: string[]; className?: string };

/**
 * Styles whose emblem is a rendered mini page (web/emblems/src/<slug>.html, rendered to
 * public/emblems/<slug>.webp by scripts/render-emblems.mjs). The render replaces the CSS/SVG drawing.
 */
const RENDERED = new Set(["ukiyo-e", "vaporwave", "parallax-scrolling", "webgl-3d-scene", "liquid-metal", "synthwave-outrun", "material-design", "scroll-driven-animation", "smooth-scroll", "view-transitions", "webgl-image-distortion", "duotone", "collage", "card-based-layout", "fluent-design", "custom-cursor", "split-screen-layout", "cybercore", "art-nouveau", "bauhaus", "de-stijl", "memphis-design", "op-art", "minimalism-swiss", "neubrutalism", "brutalism", "flat-design", "neumorphism", "claymorphism", "glassmorphism", "aurora-ui", "shader-mesh-gradient", "grain-noise-texture", "kinetic-typography", "magnetic-button", "material-you", "hand-drawn-ui", "anti-design", "web-1-0-geocities", "classic-mac-ui", "retro-windows-ui", "pixel-art-ui", "particle-effects", "psychedelic", "y2k", "skeuomorphism", "scrollytelling", "ascii-rendering", "pointillism", "constructivism", "cyberpunk-ui", "editorial-layout", "frutiger-aero", "glitch-effect", "halftone", "liquid-glass", "mid-century-modern", "quiet-luxury", "risograph", "dithering", "pop-art", "art-deco", "masonry-layout", "bento-box-grid", "broken-grid-layout", "infinite-canvas", "maximalism-web"]);

export function Emblem({ slug, swatches = [], traits = [], className }: Props) {
  if (RENDERED.has(slug)) {
    return (
      <div className={[css.emblem, css.rendered, className].filter(Boolean).join(" ")} aria-hidden="true">
        <img src={`/emblems/${slug}.webp`} alt="" width={960} height={600} loading="lazy" decoding="async" />
      </div>
    );
  }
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
