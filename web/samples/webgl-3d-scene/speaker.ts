import type { Program } from "./stage";

/**
 * The photo's ray-marched studio: a clay speaker on a seamless backdrop. Same shapes, light and camera as
 * emblems/src/webgl-3d-scene.html, plus an orbit around the speaker, its colour, and a cable at the back for
 * whoever turns it round. The floor is solved exactly and the march stays near the speaker, so it is cheap to run.
 */
const fragment = `
uniform float u_yaw;
uniform float u_pitch;
uniform vec3 u_clay;
uniform vec3 u_view; // shift x, shift y, zoom
const vec3 CENTRE = vec3(0.62, 0.62, 0.0);
const vec3 BACK = vec3(0.15, 0.0, -0.9887);

vec3 spin(vec3 v, float a) { float c = cos(a), s = sin(a); return vec3(c * v.x + s * v.z, v.y, c * v.z - s * v.x); }
vec3 around(vec3 v, vec3 k, float a) { return v * cos(a) + cross(k, v) * sin(a) + k * dot(k, v) * (1.0 - cos(a)); }

float body(vec3 q) {
  vec2 d = vec2(length(q.xz) - 0.18, abs(q.y) - 0.34);
  return min(max(d.x, d.y), 0.0) + length(max(d, 0.0)) - 0.28;
}
float cable(vec3 q) {
  vec3 a = q - vec3(0.0, -0.59, 0.0);
  float along = clamp(dot(a, BACK), 0.4, 1.05);
  a -= BACK * along;
  a.x -= 0.05 * sin(along * 4.0) * smoothstep(0.5, 1.2, along);
  return length(a) - (along > 0.93 ? 0.034 : 0.016); // a plug at the end
}
float map(vec3 p) { vec3 q = p - CENTRE; return min(body(q), cable(q)); }
vec3 normalAt(vec3 p) {
  vec2 e = vec2(0.001, 0.0);
  return normalize(vec3(map(p + e.xyy) - map(p - e.xyy), map(p + e.yxy) - map(p - e.yxy), map(p + e.yyx) - map(p - e.yyx)));
}
float shadow(vec3 ro, vec3 rd) {
  vec3 m = ro - CENTRE;
  float b = dot(m, rd);
  // Rays that pass far from the speaker are never in its shade.
  if (b > 0.9 || dot(m, m) - b * b > 1.7 && ro.y > 0.05) return 1.0;
  float res = 1.0, t = 0.02;
  for (int i = 0; i < 48; i++) {
    float h = map(ro + rd * t);
    res = min(res, 10.0 * h / t);
    t += clamp(h, 0.01, 0.2);
    if (res < 0.001 || t > 5.0) break;
  }
  return clamp(res, 0.0, 1.0);
}
float occlusion(vec3 p, vec3 n) {
  float occ = 0.0, w = 1.0;
  for (int i = 1; i < 6; i++) { float h = 0.04 * float(i); occ += (h - min(map(p + n * h), p.y + n.y * h)) * w; w *= 0.7; }
  return clamp(1.0 - 2.2 * occ, 0.0, 1.0);
}
vec3 light(vec3 p, vec3 n, vec3 rd, vec3 key, vec3 albedo, float spec) {
  float dif = max(dot(n, key), 0.0);
  if (dif > 0.0) dif *= shadow(p + n * 0.002, key);
  vec3 col = albedo * (0.95 * dif * vec3(1.0, 0.96, 0.9) + 0.42 * (0.5 + 0.5 * n.y) * occlusion(p, n) * vec3(0.95, 0.93, 0.92));
  return col + spec * pow(max(dot(n, normalize(key - rd)), 0.0), 24.0) * dif;
}
vec3 speaker(vec3 p, vec3 rd, vec3 key) {
  vec3 q = p - CENTRE, n = normalAt(p);
  if (cable(q) < body(q)) return light(p, n, rd, key, vec3(0.13), 0.1);
  vec3 albedo = u_clay;
  float a = atan(q.z, q.x), y = p.y;
  float holes = step(0.55, sin(a * 60.0) * sin(y * 70.0));
  if (y > 0.18 && y < 0.82) albedo *= 1.0 - 0.35 * holes;
  // The socket the cable goes into.
  if (y < 0.18 && dot(normalize(q.xz), BACK.xz) > 0.985) albedo = vec3(0.12);
  return light(p, n, rd, key, albedo, 0.15);
}
void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * u_res) / u_res.y;
  vec3 bg = mix(vec3(0.93, 0.92, 0.90), vec3(0.84, 0.82, 0.79), clamp(-uv.y + 0.3, 0.0, 1.0));
  uv = uv / u_view.z + u_view.xy;
  vec3 ro = vec3(-0.2, 1.9, 5.4), ta = vec3(0.45, 0.55, 0.0);
  vec3 ww = normalize(ta - ro), uu = normalize(cross(ww, vec3(0, 1, 0))), vv = cross(uu, ww);
  vec3 rd = normalize(uv.x * uu + uv.y * vv + 2.1 * ww);
  ro = CENTRE + spin(around(ro - CENTRE, uu, -u_pitch), u_yaw);
  rd = spin(around(rd, uu, -u_pitch), u_yaw);
  // The light follows the camera part of the way: the shadow swings, and no side is left in the dark.
  vec3 key = spin(normalize(vec3(-0.6, 0.9, 0.5)), u_yaw * 0.72);

  vec3 col = bg;
  float ground = rd.y < 0.0 ? -ro.y / rd.y : 1e5;
  if (ground < 20.0) {
    vec3 p = ro + rd * ground;
    col = mix(light(p, vec3(0.0, 1.0, 0.0), rd, key, vec3(0.80, 0.78, 0.75), 0.0), bg, smoothstep(5.0, 11.0, ground));
  }
  float t = 3.2, near = 1e5, tNear = 0.0, pixel = 1.0 / (2.1 * u_res.y * u_view.z), d = 1.0;
  for (int i = 0; i < 90; i++) {
    d = map(ro + rd * t);
    if (d / t < near) { near = d / t; tNear = t; }
    if (d < 0.0006 || t > min(ground, 9.5)) break;
    t += d;
  }
  if (tNear < ground && near < pixel) {
    // Near misses under one pixel are blended in: a clean outline without supersampling.
    float cover = d < 0.0006 ? 1.0 : 1.0 - near / pixel;
    col = mix(col, speaker(ro + rd * tNear, rd, key), cover);
  }
  col = pow(col, vec3(0.9));
  col += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) * 0.02;
  gl_FragColor = vec4(col, 1.0);
}`;

export const program: Program = { fragment, maxDpr: 1.5 };
