// Weirdcore: a "snapshot" of an empty playground under a flat sky. It is a rendered scene, not a photograph:
// drawn small, then given flash falloff, sensor noise and heavy JPEG so it reads as a bad picture.
import { add, camera, clamp, dot, fieldNormal, hex, march, mix, noise2, normalize, render, scale, smoothstep } from "./raster.mjs";

const pole = (x, y, z, a, b, r) => {
  const bx = b[0] - a[0];
  const by = b[1] - a[1];
  const bz = b[2] - a[2];
  const h = clamp(((x - a[0]) * bx + (y - a[1]) * by + (z - a[2]) * bz) / (bx * bx + by * by + bz * bz));
  return Math.hypot(x - a[0] - bx * h, y - a[1] - by * h, z - a[2] - bz * h) - r;
};
const box = (x, y, z, w, h, d) => Math.max(Math.abs(x) - w, Math.abs(y) - h, Math.abs(z) - d);

// The swing set: two A-frames, a top bar, two empty swings (one a little out of line).
function swings(x, y, z) {
  const across = Math.abs(x);
  let d = pole(across, y, Math.abs(z), [2.1, 2.5, 0], [2.35, 0, 0.95], 0.05);
  d = Math.min(d, pole(x, y, z, [-2.15, 2.5, 0], [2.15, 2.5, 0], 0.055));
  for (const [at, lean] of [
    [-0.85, 0.05],
    [0.95, 0.42],
  ]) {
    d = Math.min(d, pole(x, y, z, [at - 0.24, 2.5, 0], [at - 0.24, 0.62, lean], 0.014), pole(x, y, z, [at + 0.24, 2.5, 0], [at + 0.24, 0.62, lean], 0.014));
    d = Math.min(d, box(x - at, y - 0.6, z - lean, 0.27, 0.025, 0.1));
  }
  return d;
}
// A closed pavilion behind: one block, a flat roof and a door.
const pavilion = (x, y, z) => Math.min(box(x + 4.6, y - 1.2, z - 9, 2.6, 1.2, 1.6), box(x + 4.6, y - 2.5, z - 8.8, 2.95, 0.12, 2));
const place = (x, y, z) => Math.min(swings(x, y, z), pavilion(x, y, z), y + 0.03 * Math.sin(x * 1.3) * Math.sin(z));

export function emptyPlayground({ width = 384, height = 240 } = {}) {
  const eye = [0.9, 1.35, -6.2];
  const ray = camera(eye, [0.35, 1.55, 0], 1.55, width, height);
  const HAZE = hex("#cfd2d6");
  return render(width, height, 2, (px, py) => {
    const d = ray(px, py);
    const cloud = noise2(d[0] * 3 + 4, d[1] * 9) * 0.6 + noise2(d[0] * 8, d[1] * 22) * 0.4;
    let color = mix(hex("#dfe2e4"), hex("#b3b8bf"), clamp(cloud * 1.1 - 0.1 + d[1] * 0.5));
    // Tree line far away: a ragged, foggy band.
    const crown = 0.055 + 0.06 * noise2(d[0] * 9 + 2, 1) + 0.03 * noise2(d[0] * 40, 3);
    if (d[1] < crown) color = mix(hex("#59624f"), HAZE, 0.42 + 0.2 * noise2(d[0] * 50, d[1] * 60));
    const t = march(place, eye, d, 46, 130);
    if (t > 0) {
      const at = add(eye, scale(d, t));
      const n = fieldNormal(place, at, 0.004);
      const flash = 0.8 + 0.55 / (1 + t * t * 0.02);
      if (swings(...at) < 0.02) color = scale(at[1] < 0.66 && Math.abs(at[0]) < 1.3 ? hex("#3d3f46") : at[1] > 2.42 ? hex("#a8493f") : hex("#9d5a50"), 0.55 + 0.5 * clamp(n[1] * 0.5 + 0.5));
      else if (pavilion(...at) < 0.03) {
        const door = Math.abs(at[0] + 3.7) < 0.42 && at[1] < 1.75;
        color = scale(at[1] > 2.36 ? hex("#6f706e") : door ? hex("#2b2d33") : hex("#d8d2bf"), 0.62 + 0.38 * clamp(-n[2]));
      } else {
        const blades = noise2(at[0] * 26, at[2] * 9) * 0.5 + noise2(at[0] * 7, at[2] * 3) * 0.35 + noise2(at[0] * 1.3, at[2] * 0.9) * 0.35;
        color = mix(hex("#56652f"), hex("#a3ac74"), clamp(blades));
        // Bare earth where feet should have been.
        const worn = smoothstep(0.75, 0.2, Math.hypot((Math.abs(at[0] - 0.05) - 0.9) * 1.1, at[2] - 0.1));
        color = mix(color, hex("#8b7a63"), worn * 0.85);
        const shade = smoothstep(0.5, 0, Math.abs(at[2] - 0.1)) * (Math.abs(at[0]) < 2.4 ? 0.14 : 0);
        color = scale(color, 1 - shade);
      }
      color = mix(scale(color, flash), HAZE, 1 - Math.exp(-t * 0.028));
    }
    const corner = Math.hypot(px / width - 0.5, (py / height - 0.5) * 0.8);
    const grain = (noise2(px * 1.7, py * 1.7) - 0.5) * 0.09;
    return add(scale(color, 1.06 - corner * 0.55), [grain, grain * 0.9, grain * 1.2]);
  });
}
