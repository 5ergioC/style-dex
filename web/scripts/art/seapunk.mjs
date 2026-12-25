// Seapunk: pool water that tiles, a glossy early-3D dolphin and a small Julia-set picture.
import { add, camera, clamp, dot, fieldNormal, hex, march, mix, normalize, ramp, reflect, render, scale } from "./raster.mjs";

/** Seamless pool-water tile: light caught between moving ripples (a sum of bent waves that wrap round). */
export function poolWater({ size = 420 } = {}) {
  const turn = Math.PI * 2;
  const TONES = [
    [0, hex("#0e93ab")],
    [0.45, hex("#19b5c9")],
    [0.72, hex("#4fd2d8")],
    [0.88, hex("#9ff1ec")],
    [1, hex("#e6fffb")],
  ];
  return render(size, size, 2, (px, py) => {
    const u = (px / size) * turn;
    const v = (py / size) * turn;
    let x = u;
    let y = v;
    let light = 0;
    for (let i = 1; i <= 4; i++) {
      const nextX = u + Math.sin(y * 1 + i * 1.7) * 0.9 + Math.cos(x * 2 + i) * 0.35;
      const nextY = v + Math.cos(x * 1 - i * 1.3) * 0.9 + Math.sin(y * 2 - i) * 0.35;
      x = nextX;
      y = nextY;
      light += 1 / (0.12 + Math.abs(Math.sin(x * 2 + i) + Math.cos(y * 2 - i)));
    }
    return ramp(TONES, clamp(Math.log2(1 + light) / 4.2) ** 2.1);
  });
}

const smin = (a, b, k) => {
  const h = clamp(0.5 + (0.5 * (b - a)) / k);
  return b + (a - b) * h - k * h * (1 - h);
};
/** Tapered capsule between two points. */
const cone = (x, y, z, a, b, ra, rb) => {
  const px = x - a[0];
  const py = y - a[1];
  const pz = z - a[2];
  const bx = b[0] - a[0];
  const by = b[1] - a[1];
  const bz = b[2] - a[2];
  const h = clamp((px * bx + py * by + pz * bz) / (bx * bx + by * by + bz * bz));
  return Math.hypot(px - bx * h, py - by * h, pz - bz * h) - (ra + (rb - ra) * h);
};

// A leaping arc from beak (right) to tail (left): [x, y, radius].
const SPINE = [
  [1.95, -0.2, 0.07],
  [1.55, 0.02, 0.12],
  [1.3, 0.17, 0.27],
  [0.85, 0.42, 0.41],
  [0.25, 0.58, 0.48],
  [-0.4, 0.52, 0.42],
  [-1.0, 0.24, 0.28],
  [-1.5, -0.18, 0.15],
  [-1.85, -0.62, 0.08],
];

// The same spine with its corners rounded off, so the back shows no joints.
const SMOOTH_SPINE = SPINE.flatMap((point, i) => {
  if (i === SPINE.length - 1) return [point];
  const at = (k) => SPINE[Math.min(Math.max(k, 0), SPINE.length - 1)];
  const [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
  return [0, 0.25, 0.5, 0.75].map((t) =>
    b.map((v, k) => 0.5 * (2 * v + (c[k] - a[k]) * t + (2 * a[k] - 5 * v + 4 * c[k] - d[k]) * t * t + (3 * v - a[k] - 3 * c[k] + d[k]) * t ** 3)),
  );
});

function dolphin(x, y, z) {
  let body = 9;
  for (let i = 1; i < SMOOTH_SPINE.length; i++) {
    const [ax, ay, ar] = SMOOTH_SPINE[i - 1];
    const [bx, by, br] = SMOOTH_SPINE[i];
    body = smin(body, cone(x, y, z, [ax, ay, 0], [bx, by, 0], ar * 0.94, br * 0.94), 0.1);
  }
  const side = Math.abs(z);
  // Fins are thin cones: pressed flat along one axis, then measured as if round.
  const dorsal = cone(x, y, z * 4, [0.05, 0.86, 0], [-0.5, 1.5, 0], 0.36, 0.05) * 0.24;
  const flipper = cone(x, y, side * 2.2, [0.72, 0.05, 0.75], [0.12, -0.72, 1.5], 0.24, 0.05) * 0.5;
  const flukeX = x + 1.9;
  const flukeY = y + 0.68;
  const fluke = cone(flukeX, flukeY * 2.2, side, [0, 0, 0], [-0.5, -0.5, 0.95], 0.26, 0.04) * 0.45;
  return smin(smin(smin(body, dorsal, 0.1), flipper, 0.08), fluke, 0.1);
}

export function seaDolphin({ width = 720, height = 560 } = {}) {
  const eye = [2.2, 2.2, -6];
  const ray = camera(eye, [0, 0.25, 0], 2.9, width, height);
  const light = normalize([-0.3, 0.9, -0.55]);
  return render(width, height, 2, (px, py) => {
    const d = ray(px, py);
    const t = march(dolphin, eye, d, 12, 100);
    if (t < 0) return [0, 0, 0, 0];
    const at = add(eye, scale(d, t));
    const n = fieldNormal(dolphin, at);
    const mirror = reflect(d, n);
    // Eye: a dark disc with a glint, on each side of the head.
    const eyeAt = Math.hypot(at[0] - 1.2, at[1] - 0.17);
    if (eyeAt < 0.055 && Math.abs(at[2]) > 0.1) return eyeAt < 0.02 ? [1, 1, 1, 1] : [...hex("#062c3d"), 1];
    const back = mix(hex("#2f7de0"), hex("#0b4f9c"), clamp(n[1]));
    const base = mix(hex("#f4fbff"), back, clamp((n[1] + 0.42) * 3));
    const lit = 0.42 + 0.7 * Math.max(dot(n, light), 0);
    const glint = Math.max(dot(mirror, light), 0) ** 34;
    const rim = (1 - Math.abs(dot(n, d))) ** 3;
    const magenta = scale(hex("#ff00b4"), rim * 0.75 * clamp(-n[1] + 0.35));
    const foam = scale(hex("#7fe9e4"), rim * 0.7 * clamp(n[1] + 0.2));
    return [...add(add(add(scale(base, lit), [glint, glint, glint]), magenta), foam), 1];
  });
}

export function juliaPicture({ width = 420, height = 320 } = {}) {
  const TONES = [
    [0, hex("#0b4f6c")],
    [0.3, hex("#19b5c9")],
    [0.55, hex("#7fe9e4")],
    [0.75, hex("#ff00b4")],
    [1, hex("#ffffff")],
  ];
  return render(width, height, 3, (px, py) => {
    let x = ((px - width / 2) / height) * 2.5;
    let y = ((py - height / 2) / height) * 2.5;
    let i = 0;
    for (; i < 160 && x * x + y * y < 40; i++) [x, y] = [x * x - y * y - 0.79, 2 * x * y + 0.15];
    if (i === 160) return hex("#062c3d");
    return ramp(TONES, ((i - Math.log2(Math.log2(x * x + y * y))) / 46) % 1);
  });
}
