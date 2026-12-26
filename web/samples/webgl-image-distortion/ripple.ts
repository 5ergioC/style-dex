import type { Program } from "../webgl-3d-scene/stage";

/**
 * The photo's effect, live: a soft disc around the pointer in which the picture is pushed by flowing noise and its
 * red channel parts from the green and blue. u_mix turns one picture into the next through the same noise.
 */
const fragment = `
uniform sampler2D u_from;
uniform sampler2D u_to;
uniform float u_mix;
uniform float u_time;
uniform float u_force;
uniform vec2 u_mouse;
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
float fractal(vec2 p) { return (noise(p) + 0.5 * noise(p * 2.0 + 7.3)) / 1.5; }
// All six pictures are 1.6 wide; cover whatever shape the canvas has, keeping the flower in tall ones.
vec2 cover(vec2 uv) {
  float k = u_res.x / u_res.y / 1.6;
  vec2 t = k < 1.0 ? vec2((uv.x - 0.5) * k + 0.5 + min(0.1, 0.5 - 0.5 * k), uv.y) : vec2(uv.x, (uv.y - 0.5) / k + 0.5);
  // Mirrored past the edges, so a picture sliding out leaves no smear.
  return 1.0 - abs(mod(vec2(t.x, 1.0 - t.y), 2.0) - 1.0);
}
vec3 picture(vec2 uv, vec2 push, float p) {
  vec3 a = texture2D(u_from, cover(uv + push * p)).rgb;
  vec3 b = texture2D(u_to, cover(uv - push * (1.0 - p))).rgb;
  return mix(a, b, smoothstep(0.15, 0.85, p));
}
void main() {
  vec2 uv = gl_FragCoord.xy / u_res;
  vec2 ratio = vec2(u_res.x / u_res.y, 1.0);
  vec2 q = uv * ratio * vec2(7.2, 18.0);
  vec2 n = vec2(fractal(q + vec2(0.0, u_time * 0.9)), fractal(q + vec2(31.0, -u_time * 0.7))) - 0.5;
  float disc = 1.0 - smoothstep(0.13, 0.383, distance(uv * ratio, u_mouse * ratio));
  float slide = sin(u_mix * 3.14159);
  float warp = max(disc * u_force, slide * 0.8);
  vec2 offset = n * 0.17 * warp / ratio;
  vec2 push = vec2(0.35, 0.0) + n * 0.7;
  float split = 0.018 * warp;
  vec3 col = vec3(
    picture(uv + offset - vec2(split / ratio.x, 0.0), push, u_mix).r,
    picture(uv + offset + vec2(0.75 * split / ratio.x, 0.0), push, u_mix).gb
  );
  gl_FragColor = vec4(col, 1.0);
}`;

export const program: Program = { fragment, maxDpr: 1.5 };
