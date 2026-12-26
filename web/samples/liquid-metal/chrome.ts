import type { Program } from "../webgl-3d-scene/stage";

/**
 * The photo's chrome form (emblems/src/liquid-metal.html), poured instead of frozen: the same three merged drops and
 * studio lights, with ripples that flow over the surface and a wake where the pointer stirs it. At time 0 and with
 * no stir it is the photo's own frame.
 */
const fragment = `
uniform float u_time;
uniform vec2 u_mouse;
uniform float u_stir;
uniform vec3 u_view; // shift x, shift y, zoom
const vec3 CENTRE = vec3(1.05, 0.2, 0.0);
float smin(float a, float b, float k) { float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0); return mix(b, a, h) - k * h * (1.0 - h); }
float map(vec3 p) {
  vec3 q = p - CENTRE;
  float t = u_time;
  float d = length(q) - 0.78;
  d = smin(d, length(q - vec3(-0.62, 0.42 + 0.10 * sin(t * 0.5), 0.1)) - 0.44, 0.42);
  d = smin(d, length(q - vec3(0.55 + 0.08 * sin(t * 0.4), -0.48, 0.25)) - 0.36, 0.38);
  d = smin(d, length(q - vec3(0.2 + 0.16 * sin(t * 0.35), 0.78, -0.3)) - 0.28, 0.36);
  d += 0.05 * sin(q.x * 7.0 + q.y * 4.0 + t * 0.9) * sin(q.z * 6.0 - q.y * 5.0 + t * 0.5) + 0.02 * sin(q.y * 15.0 + q.x * 3.0 - t * 1.1);
  vec2 m = p.xy - u_mouse;
  float r = length(m);
  d += u_stir * exp(-r * r * 3.0) * (0.045 * sin(r * 13.0 - t * 7.0) - 0.07);
  return d;
}
vec3 normalAt(vec3 p) {
  vec2 e = vec2(0.0015, 0.0);
  return normalize(vec3(map(p + e.xyy) - map(p - e.xyy), map(p + e.yxy) - map(p - e.yxy), map(p + e.yyx) - map(p - e.yyx)));
}
// Studio: bright sky, a dark band at the horizon, a grey floor and three long softboxes.
float env(vec3 d) {
  float v = d.y > 0.0 ? mix(0.55, 1.05, smoothstep(0.0, 0.7, d.y)) : mix(0.12, 0.48, smoothstep(0.0, -0.8, d.y));
  v -= 0.35 * smoothstep(0.12, 0.0, abs(d.y - 0.02));
  v += 1.4 * smoothstep(0.07, 0.0, abs(d.x + 0.5)) * smoothstep(-0.16, -0.04, d.y);
  v += 1.0 * smoothstep(0.05, 0.0, abs(d.x - 0.65)) * smoothstep(0.0, 0.1, d.y);
  v += 0.6 * smoothstep(0.08, 0.0, abs(d.z + 0.6)) * smoothstep(0.05, -0.05, d.y);
  return v;
}
vec3 chrome(vec3 p, vec3 rd) {
  vec3 n = normalAt(p);
  float fres = pow(1.0 - max(dot(n, -rd), 0.0), 2.0);
  vec3 r = reflect(rd, n);
  float k = 0.06 * fres;
  vec3 col = vec3(env(normalize(r + vec3(k, 0.0, 0.0))), env(r), env(normalize(r - vec3(k, 0.0, 0.0))));
  col *= mix(vec3(0.86, 0.87, 0.9), vec3(1.0), fres);
  float rim = smoothstep(0.55, 0.9, fres);
  return col + (n.x > 0.0 ? vec3(0.09, 0.02, 0.025) : vec3(0.024, 0.042, 0.12)) * rim;
}
void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * u_res) / u_res.y / u_view.z + u_view.xy;
  vec3 ro = vec3(0.0, 0.0, 6.2), rd = normalize(vec3(uv, -1.9));
  vec3 bg = vec3(0.85, 0.85, 0.86) - 0.05 * length(uv - vec2(0.3, 0.1));
  bg *= 1.0 - 0.18 * smoothstep(1.0, 0.0, length((uv - vec2(0.28, -0.3)) * vec2(1.0, 3.2)));
  vec3 col = bg;
  // Only rays through the ball that holds the form are marched.
  vec3 m = ro - CENTRE;
  float b = dot(m, rd), h = b * b - dot(m, m) + 1.9;
  if (h > 0.0) {
    float t = -b - sqrt(h), end = -b + sqrt(h), near = 1e5, tNear = t, d = 1.0;
    float pixel = 1.0 / (1.9 * u_res.y * u_view.z);
    for (int i = 0; i < 110; i++) {
      d = map(ro + rd * t);
      if (d / t < near) { near = d / t; tNear = t; }
      if (d < 0.0008 || t > end) break;
      t += d * 0.75;
    }
    if (near < pixel) col = mix(bg, chrome(ro + rd * tNear, rd), d < 0.0008 ? 1.0 : 1.0 - near / pixel);
  }
  col += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) * 0.015;
  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}`;

export const program: Program = { fragment, maxDpr: 1.5 };
