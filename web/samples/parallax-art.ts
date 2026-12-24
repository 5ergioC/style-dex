/**
 * Shared art for parallax scrolling, so the boxed live sample (ParallaxDecor) and the full-screen demo
 * draw the same dusk landscape: same ridges, colours and per-ridge speeds.
 */

/**
 * A ridge as an SVG path across a 1600x1000 box: smooth hills from a fixed seed in the top 400 units, so
 * every visit matches, then solid fill far below, so a ridge never shows sky under it as it rises.
 */
function ridge(seed: number, base: number, amplitude: number): string {
  const points: string[] = [];
  for (let x = 0; x <= 1600; x += 40) {
    const y = base - amplitude * (0.55 * Math.sin(x / 210 + seed) + 0.3 * Math.sin(x / 97 + seed * 2.3) + 0.15 * Math.sin(x / 41 + seed * 4.1));
    points.push(`${x},${y.toFixed(1)}`);
  }
  return `M0,1000 L${points.join(" L")} L1600,1000 Z`;
}

export const RIDGE_VIEWBOX = "0 0 1600 1000";

/** Back to front: colour, relative speed (far slow, near fast) and shape. */
export const RIDGES = [
  { fill: "#c98aa0", speed: 0.08, d: ridge(1.2, 190, 70) },
  { fill: "#9c5f8c", speed: 0.18, d: ridge(2.7, 230, 80) },
  { fill: "#6d3f79", speed: 0.32, d: ridge(4.1, 270, 90) },
  { fill: "#46285e", speed: 0.5, d: ridge(5.9, 310, 70) },
  { fill: "#2a1b36", speed: 0.75, d: ridge(7.3, 350, 50) },
];

// The sky (#ffb784 > #ffd2a6 > #ffe9d2) and sun (#fff3df) are repeated in both stylesheets.
