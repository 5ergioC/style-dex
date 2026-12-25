import type { CSSProperties } from "react";
import css from "./emblems.module.css";

/**
 * The "flagship piece" of a style: what its gallery card and picker result show at about 240px wide.
 * Each emblem is a rendered mini page written in the style (web/emblems/src/<slug>.html), turned into
 * public/emblems/<slug>.webp by scripts/render-emblems.mjs. A style without one yet gets a generic emblem
 * built from its swatches and first trait.
 */
const RENDERED = new Set([
  "anti-design", "art-deco", "art-nouveau", "ascii-rendering", "aurora-ui", "bauhaus", "bento-box-grid",
  "broken-grid-layout", "brutalism", "card-based-layout", "classic-mac-ui", "claymorphism", "collage",
  "constructivism", "custom-cursor", "cybercore", "cyberpunk-ui", "de-stijl", "dithering", "duotone",
  "editorial-layout", "flat-design", "fluent-design", "frutiger-aero", "glassmorphism", "glitch-effect",
  "grain-noise-texture", "halftone", "hand-drawn-ui", "infinite-canvas", "kinetic-typography", "liquid-glass",
  "liquid-metal", "magnetic-button", "masonry-layout", "material-design", "material-you", "maximalism-web",
  "memphis-design", "mid-century-modern", "minimalism-swiss", "neubrutalism", "neumorphism", "op-art",
  "parallax-scrolling", "particle-effects", "pixel-art-ui", "pointillism", "pop-art", "psychedelic",
  "quiet-luxury", "retro-windows-ui", "risograph", "scroll-driven-animation", "scrollytelling",
  "shader-mesh-gradient", "skeuomorphism", "smooth-scroll", "split-screen-layout", "synthwave-outrun",
  "ukiyo-e", "vaporwave", "view-transitions", "web-1-0-geocities", "webgl-3d-scene", "webgl-image-distortion",
  "y2k", "terminal-ui", "net-art", "pc-98", "lain-web",
  "indie-web-revival", "scene-myspace", "weirdcore", "seapunk", "punk-zine", "neo-gothic", "metalheart",
  "acid-graphics", "silicon-dreams",
]);

type Props = { slug: string; swatches?: string[]; traits?: string[]; className?: string };

export function Emblem({ slug, swatches = [], traits = [], className }: Props) {
  if (!RENDERED.has(slug)) return <GenericEmblem swatches={swatches} trait={traits[0]} className={className} />;
  return (
    <div className={[css.emblem, css.rendered, className].filter(Boolean).join(" ")} aria-hidden="true">
      <img src={`/emblems/${slug}.webp`} alt="" width={960} height={600} loading="lazy" decoding="async" />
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
