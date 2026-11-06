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

/** Ukiyo-e: an original wave band along the bottom and a vertical cartouche with a seal. */
export function UkiyoeDecor() {
  return (
    <>
      <svg className={cx(css.layer, css.wave)} viewBox="0 0 400 100" preserveAspectRatio="none" aria-hidden="true">
        <path
          d="M0 62 C 40 30, 90 22, 130 40 C 110 34, 96 46, 112 54 C 126 60, 140 50, 134 42 C 170 64, 230 66, 280 50 C 320 38, 360 48, 400 40 V100 H0 Z"
          fill="#1f3a5f"
          stroke="#1b1b1b"
          strokeWidth="2.5"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
        <path d="M0 80 C 60 66, 110 92, 180 78 S 300 70, 400 80 V100 H0 Z" fill="#3e6e9c" stroke="#1b1b1b" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
        <path d="M14 92 q 12 -8 24 0 q 12 -8 24 0 q 12 -8 24 0 q 12 -8 24 0" stroke="#f2e8d5" strokeWidth="1.5" fill="none" vectorEffect="non-scaling-stroke" />
      </svg>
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
