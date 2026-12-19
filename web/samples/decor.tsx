import css from "./decor.module.css";
import { ShaderIsland } from "./gl/ShaderIsland";
import type { ProgramName } from "./gl/programs";
import type { DecorComponent } from "./registry";

/** Decor components: what a sample's CSS cannot draw. All decorative (aria-hidden) and static. */

const cx = (...names: string[]) => names.join(" ");

/** A lazy WebGL island positioned by the sample's own class (static CSS fallback lives on that class). */
export const shader = (program: ProgramName, className: string, interactive = false): DecorComponent => {
  function Shader() {
    return <ShaderIsland program={program} className={cx(css.layer, className)} interactive={interactive} />;
  }
  Shader.displayName = `Shader(${program})`;
  return Shader;
};

/**
 * Pixel filter: snaps whatever uses it (`filter: url(#sd-pixel-<size>)`) to a grid of square, hard-edged
 * pixels, so large type reads as a bitmap font without loading one. Samples a dot per cell, grows it to fill
 * the cell, then hard-thresholds alpha. Used by pixel-art-ui and classic-mac-ui for display type only.
 */
export const pixelFilter = (size: number): DecorComponent => {
  const half = Math.floor(size / 2);
  function PixelFilter() {
    return (
      <svg className={css.filterDefs} aria-hidden="true" focusable="false">
        <filter id={`sd-pixel-${size}`} x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
          <feFlood x={half} y={half} width="1" height="1" />
          <feComposite width={size} height={size} />
          <feTile result="grid" />
          <feComposite in="SourceGraphic" in2="grid" operator="in" />
          <feMorphology operator="dilate" radius={half} />
          <feComponentTransfer>
            <feFuncA type="discrete" tableValues="0 1 1 1" />
          </feComponentTransfer>
        </filter>
      </svg>
    );
  }
  PixelFilter.displayName = "PixelFilter";
  return PixelFilter;
};

/**
 * Halftone: a real two-ink screen. In each ink a dot pattern (dark centre to white edge) is screened
 * against a tone image and thresholded with contrast(), so the dots grow where the tone is dark and
 * vanish where it is light. The black-and-white result is coloured by a screen-blended ink layer and
 * multiplied onto the paper; the two inks sit at different screen angles, like a print.
 */
export function HalftoneDecor() {
  return (
    <div className={css.halftone} aria-hidden="true">
      <div className={css.ink} data-ink="red">
        <div className={css.screen} />
      </div>
      <div className={css.ink} data-ink="blue">
        <div className={css.screen} />
      </div>
    </div>
  );
}
