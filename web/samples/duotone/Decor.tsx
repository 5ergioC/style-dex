import css from "./decor.module.css";

const PHOTO = "/sample-img/portrait-duotone.webp";

/**
 * Luminance with a red bias (the source is already a pink and navy print, so red separates skin from hair best),
 * stretched so the photo's darkest and lightest tones reach 0 and 1 before the two inks are mapped on.
 */
const TONE = "1.4 0.4 0.2 0 -0.3  1.4 0.4 0.2 0 -0.3  1.4 0.4 0.2 0 -0.3  0 0 0 1 0";

type Inks = { id: string; dark: [number, number, number]; light: [number, number, number] };

/** The two palettes, as sRGB 0-1: navy and crimson (the sample's own), then deep purple and yellow (data palette). */
const PALETTES: Inks[] = [
  { id: "sd-duotone-navy", dark: [0.118, 0.165, 0.353], light: [0.831, 0.102, 0.31] },
  { id: "sd-duotone-purple", dark: [0.176, 0.106, 0.412], light: [1, 0.839, 0.039] },
];

/**
 * Duotone sample: one CC0 portrait, large behind the hero and fading into the page, mapped to two inks by an SVG
 * filter (tone, then a two-entry lookup per channel). A second copy carries the other palette and cross-fades in
 * when the sample is hovered (opacity only), while the sample's CSS swaps its own colours to match.
 */
export function DuotoneDecor() {
  return (
    <div className={css.layer} aria-hidden="true">
      <svg className={css.photo} focusable="false">
        <defs>
          {PALETTES.map(({ id, dark, light }) => (
            <filter key={id} id={id} x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
              <feColorMatrix type="matrix" values={TONE} />
              <feComponentTransfer>
                <feFuncR type="table" tableValues={`${dark[0]} ${light[0]}`} />
                <feFuncG type="table" tableValues={`${dark[1]} ${light[1]}`} />
                <feFuncB type="table" tableValues={`${dark[2]} ${light[2]}`} />
              </feComponentTransfer>
            </filter>
          ))}
        </defs>
        {PALETTES.map(({ id }, index) => (
          <image
            key={id}
            className={index ? css.alt : undefined}
            href={PHOTO}
            width="100%"
            height="100%"
            preserveAspectRatio="xMidYMin slice"
            filter={`url(#${id})`}
          />
        ))}
      </svg>
    </div>
  );
}
