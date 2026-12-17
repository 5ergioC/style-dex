import css from "./decor.module.css";
import { ShaderIsland } from "./gl/ShaderIsland";
import type { ProgramName } from "./gl/programs";
import { random } from "./random";
import type { ReactNode } from "react";
import type { DecorComponent } from "./registry";

/** Decor components: what a sample's CSS cannot draw. All decorative (aria-hidden) and static. */

const cx = (...names: string[]) => names.join(" ");

/** Reuses an emblem drawing as a static decor layer, positioned and sized by the sample's own class. */
export const art = (Art: () => ReactNode, className: string): DecorComponent => {
  function ArtLayer() {
    return (
      <div className={cx(css.layer, className)} aria-hidden="true">
        <Art />
      </div>
    );
  }
  ArtLayer.displayName = "ArtLayer";
  return ArtLayer;
};

/** A public-domain or CC0 photo (in public/sample-img) as a static decor layer, framed by the sample's class. */
export const photo = (src: string, className: string): DecorComponent => {
  function PhotoLayer() {
    return (
      <div className={cx(css.layer, className)} aria-hidden="true">
        <img className={css.photo} src={src} alt="" loading="lazy" decoding="async" />
      </div>
    );
  }
  PhotoLayer.displayName = "PhotoLayer";
  return PhotoLayer;
};

/** Ukiyo-e: a band of Hokusai's Great Wave (The Met 45434, public domain) and a vertical cartouche with a seal. */
export function UkiyoeDecor() {
  return (
    <>
      <div className={cx(css.layer, css.wave)} aria-hidden="true">
        <img className={css.photo} src="/sample-img/great-wave.webp" alt="" loading="lazy" decoding="async" />
      </div>
      <div className={cx(css.layer, css.cartouche)} aria-hidden="true">
        <span lang="ja">浮世絵</span>
        <i className={css.seal} />
      </div>
    </>
  );
}

/**
 * Pointillism: irregular dabs of pure hue (complements side by side) that resolve into a sun over water
 * only from a distance. Placed and masked away from the text column.
 */
export function PointillismDecor() {
  const next = random(11);
  const sky = ["#2f5da8", "#7a4fa0", "#8fb0e0", "#c8d94a"];
  const sun = ["#e8743b", "#d9483b", "#f2c14e"];
  const water = ["#2f5da8", "#c8d94a", "#7a4fa0", "#e8743b"];
  const dots = Array.from({ length: 900 }, (_, i) => {
    const inSunPass = i >= 640;
    const angle = next() * Math.PI * 2;
    const reach = Math.sqrt(next()) * 46;
    const x = inSunPass ? 250 + Math.cos(angle) * reach : next() * 400;
    const y = inSunPass ? 90 + Math.sin(angle) * reach : next() * 260;
    const inSun = Math.hypot(x - 250, y - 90) < 46;
    const palette = inSun ? sun : y > 180 ? water : sky;
    return <circle key={i} cx={x.toFixed(1)} cy={y.toFixed(1)} r={(1.8 + next() * 2.2).toFixed(2)} fill={palette[Math.floor(next() * palette.length)]} />;
  });
  return (
    <svg className={cx(css.layer, css.points)} viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {dots}
    </svg>
  );
}

/** Pop art: a starburst in the corner, drawn as a 20-point polygon. */
export function PopArtDecor() {
  const points = Array.from({ length: 40 }, (_, i) => {
    const angle = (Math.PI * i) / 20;
    const radius = i % 2 ? 30 : 48;
    return `${(50 + radius * Math.cos(angle)).toFixed(1)},${(50 + radius * Math.sin(angle)).toFixed(1)}`;
  }).join(" ");
  return (
    <svg className={cx(css.layer, css.burst)} viewBox="0 0 100 100" aria-hidden="true">
      <polygon points={points} fill="#e4002b" stroke="#111" strokeWidth="3" strokeLinejoin="round" />
      <polygon points={points} fill="#ffe600" stroke="#111" strokeWidth="2.5" strokeLinejoin="round" transform="translate(50 50) scale(0.55) rotate(9) translate(-50 -50)" />
    </svg>
  );
}

/** A lazy WebGL island positioned by the sample's own class (static CSS fallback lives on that class). */
export const shader = (program: ProgramName, className: string, interactive = false): DecorComponent => {
  function Shader() {
    return <ShaderIsland program={program} className={cx(css.layer, className)} interactive={interactive} />;
  }
  Shader.displayName = `Shader(${program})`;
  return Shader;
};

/**
 * Liquid glass: an SVG displacement filter that the sample's CSS uses as a backdrop filter, so the backdrop
 * bends behind each panel instead of only blurring. Chromium applies it; other browsers keep the plain blur.
 */
export function LiquidGlassDecor() {
  return (
    <svg className={css.filterDefs} aria-hidden="true" focusable="false">
      <filter id="sd-liquid-glass" x="-10%" y="-10%" width="120%" height="120%" colorInterpolationFilters="sRGB">
        <feTurbulence type="fractalNoise" baseFrequency="0.008 0.012" numOctaves="2" seed="7" result="noise" />
        <feGaussianBlur in="noise" stdDeviation="2" result="soft" />
        <feDisplacementMap in="SourceGraphic" in2="soft" scale="42" xChannelSelector="R" yChannelSelector="G" result="bent" />
        <feGaussianBlur in="bent" stdDeviation="3" />
      </filter>
    </svg>
  );
}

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
