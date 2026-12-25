// Silicon dreams: a chessboard to the horizon, a mirror sphere, a rainbow sphere and three floating cubes under
// a blue that no sky has. Plain ray tracing with mirrors, hard shadows and no textures, as in early computer films.
import { add, camera, clamp, dot, hex, mix, normalize, ramp, reflect, render, scale, sub } from "./raster.mjs";

const LIGHT = normalize([-0.55, 0.9, -0.5]);
const SKY = [
  [0, hex("#cfe0ff")],
  [0.05, hex("#5b8bff")],
  [0.22, hex("#1f4fd8")],
  [0.6, hex("#3c0a78")],
];
const spheres = [
  { at: [2.1, 1.75, 1.2], r: 1.75, kind: "mirror" },
  { at: [-1.5, 2.75, 5.2], r: 1.15, kind: "rainbow" },
  { at: [4.6, 0.45, -1.7], r: 0.45, kind: "mirror" },
  { at: [-0.55, 0.38, -0.9], r: 0.38, color: hex("#e8452c") },
  { at: [5.4, 4.1, 5.5], r: 0.5, color: hex("#ffd21f") },
];
const cubes = [
  { at: [-3.6, 1.35, 2.4], half: 0.62, turn: [0.5, 0.7], color: hex("#e8452c") },
  { at: [4.9, 2.7, 2.6], half: 0.5, turn: [0.6, -0.5], color: hex("#19b36b") },
  { at: [0.1, 4.35, 4.2], half: 0.42, turn: [-0.5, 0.4], color: hex("#ffd21f") },
];

const turnX = ([x, y, z], a) => [x, y * Math.cos(a) - z * Math.sin(a), y * Math.sin(a) + z * Math.cos(a)];
const turnY = ([x, y, z], a) => [x * Math.cos(a) + z * Math.sin(a), y, -x * Math.sin(a) + z * Math.cos(a)];

function hitScene(eye, ray) {
  let best = { t: Infinity };
  for (const ball of spheres) {
    const o = sub(eye, ball.at);
    const b = dot(o, ray);
    const c = dot(o, o) - ball.r ** 2;
    const d = b * b - c;
    if (d < 0) continue;
    const t = -b - Math.sqrt(d);
    if (t > 1e-3 && t < best.t) best = { t, object: ball, normal: normalize(add(o, scale(ray, t))) };
  }
  for (const cube of cubes) {
    const o = turnX(turnY(sub(eye, cube.at), cube.turn[1]), cube.turn[0]);
    const d = turnX(turnY(ray, cube.turn[1]), cube.turn[0]);
    let near = -Infinity;
    let far = Infinity;
    let axis = 0;
    for (let i = 0; i < 3; i++) {
      const a = (-cube.half * Math.sign(d[i]) - o[i]) / d[i];
      const b = (cube.half * Math.sign(d[i]) - o[i]) / d[i];
      if (a > near) [near, axis] = [a, i];
      far = Math.min(far, b);
    }
    if (near < far && near > 1e-3 && near < best.t) {
      const n = [0, 0, 0];
      n[axis] = -Math.sign(d[axis]);
      best = { t: near, object: cube, normal: turnY(turnX(n, -cube.turn[0]), -cube.turn[1]) };
    }
  }
  if (ray[1] < 0) {
    const t = -eye[1] / ray[1];
    if (t > 1e-3 && t < best.t) best = { t, floor: true, normal: [0, 1, 0] };
  }
  return best;
}

const sky = (ray) => ramp(SKY, Math.max(ray[1], 0));

function trace(eye, ray, depth) {
  const hit = hitScene(eye, ray);
  if (hit.t === Infinity) return sky(ray);
  const at = add(eye, scale(ray, hit.t));
  const lit = hitScene(add(at, scale(hit.normal, 1e-3)), LIGHT).t === Infinity;
  if (hit.floor) {
    const white = (Math.floor(at[0] / 1.1) + Math.floor(at[2] / 1.1)) % 2 === 0;
    const tile = scale(white ? [1, 1, 1] : hex("#0b0b12"), lit ? 1 : 0.32);
    const shine = depth > 0 ? mix(tile, trace(add(at, [0, 1e-3, 0]), reflect(ray, hit.normal), depth - 1), white ? 0.12 : 0.28) : tile;
    return mix(shine, SKY[0][1], clamp(1 - Math.exp(-hit.t * 0.012)));
  }
  const { object, normal } = hit;
  const facing = Math.max(dot(normal, LIGHT), 0) * (lit ? 1 : 0.15);
  const glint = lit ? Math.max(dot(reflect(ray, normal), LIGHT), 0) ** 60 : 0;
  if (object.kind === "mirror") {
    const seen = depth > 0 ? trace(add(at, scale(normal, 1e-3)), reflect(ray, normal), depth - 1) : sky(reflect(ray, normal));
    return add(scale(seen, 0.92), [glint, glint, glint]);
  }
  let color = object.color;
  if (object.kind === "rainbow") {
    const hue = (normal[1] * 0.5 + 0.5) * 5.2;
    color = [0, 2, 4].map((k) => clamp(Math.abs(((hue + k) % 6) - 3) - 1));
    const around = (Math.atan2(normal[0], normal[2]) / Math.PI) * 9;
    const upward = (Math.acos(normal[1]) / Math.PI) * 9;
    if (Math.min(Math.abs(around - Math.round(around)), Math.abs(upward - Math.round(upward))) < 0.045) color = hex("#0b0b12");
  }
  return add(scale(color, 0.28 + 0.8 * facing), [glint * 0.8, glint * 0.8, glint * 0.8]);
}

export function siliconScene({ width = 1280, height = 720 } = {}) {
  const eye = [0.4, 2.1, -8.2];
  const ray = camera(eye, [0.4, 2.35, 0], 1.75, width, height);
  return render(width, height, 3, (x, y) => trace(eye, ray(x, y), 4));
}
