import type { Program } from "../webgl-3d-scene/stage";

/**
 * The photo's gradient (emblems/src/shader-mesh-gradient.html), set moving: four colours warped by layered sines
 * whose phases drift, and a slow push under the pointer. At time 0 it is the photo's own frame. Two veils keep the
 * type readable on every frame: a pale one behind the menu, and an indigo one that only darkens what is too light
 * behind the headline.
 */
const fragment = `
uniform float u_time;
uniform vec2 u_mouse;
uniform float u_push;
const vec3 PALE = vec3(0.878, 0.918, 1.0), INDIGO = vec3(0.141, 0.114, 0.604);
vec3 pal(float t) {
  vec3 c = vec3(0.969, 0.314, 0.573), d = vec3(0.624, 0.314, 0.827);
  t = fract(t);
  if (t < 0.25) return mix(PALE, d, t * 4.0);
  if (t < 0.5) return mix(d, c, (t - 0.25) * 4.0);
  if (t < 0.75) return mix(c, INDIGO, (t - 0.5) * 4.0);
  return mix(INDIGO, PALE, (t - 0.75) * 4.0);
}
float light(vec3 c) { return dot(pow(c, vec3(2.2)), vec3(0.2126, 0.7152, 0.0722)); }
void main() {
  vec2 uv = gl_FragCoord.xy / u_res;
  vec2 away = (uv - u_mouse) * vec2(1.6, 1.0);
  vec2 p = uv * vec2(1.6, 1.0) - away * exp(-dot(away, away) * 7.0) * 0.55 * u_push;
  for (int i = 1; i < 5; i++) {
    float fi = float(i);
    p.x += 0.32 / fi * sin(fi * 2.4 * p.y + 1.7 * fi + u_time * (0.16 + 0.05 * fi));
    p.y += 0.28 / fi * cos(fi * 2.1 * p.x + 0.9 * fi - u_time * (0.13 + 0.04 * fi));
  }
  float t = 0.5 + 0.5 * sin(p.x * 1.6 + p.y * 1.2);
  vec3 col = pal(t * 0.92 + 0.1 * uv.y);
  col = mix(col, INDIGO, smoothstep(0.55, 0.0, uv.y) * 0.25);
  col = mix(col, PALE, smoothstep(0.84, 0.97, uv.y) * 0.72);
  float lit = light(col);
  float wide = smoothstep(1.1, 1.5, u_res.x / u_res.y);
  float behind = smoothstep(0.7, 0.46, uv.y) * (1.0 - wide * smoothstep(0.62, 1.0, uv.x));
  col = mix(col, INDIGO, behind * max(0.0, lit - 0.29) / max(0.01, lit - 0.03));
  col += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) * 0.04;
  gl_FragColor = vec4(col, 1.0);
}`;

export const program: Program = { fragment, maxDpr: 1 };
