/**
 * Fragment shaders for the WebGL samples, written for StyleDex (no third-party shader code).
 * Loaded only through a dynamic import from ShaderIsland, so pages that never show a WebGL sample
 * never download this file. Each program draws a full-canvas triangle; alpha is premultiplied.
 */

export type ProgramName = "mesh" | "metal" | "scene" | "distort";

const HEADER = `precision highp float;
uniform vec2 u_res;
uniform float u_time;
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
`;

/** Shader mesh gradient: four drifting colour spots blended by inverse distance, with fine grain. */
const MESH = `${HEADER}
void main() {
  vec2 uv = gl_FragCoord.xy / u_res;
  float t = u_time * 0.05;
  vec2 p = uv;
  p.x += 0.09 * sin(p.y * 3.1 + t * 2.0);
  p.y += 0.09 * cos(p.x * 2.7 - t * 1.6);
  vec2 a = vec2(0.20 + 0.16 * sin(t * 1.3), 0.70 + 0.15 * cos(t * 1.0));
  vec2 b = vec2(0.82 + 0.12 * cos(t * 1.1), 0.78 + 0.10 * sin(t * 1.7));
  vec2 c = vec2(0.50 + 0.22 * sin(t * 0.7), 0.12 + 0.10 * cos(t * 1.3));
  vec2 d = vec2(0.88 + 0.08 * sin(t * 1.9), 0.25 + 0.14 * cos(t * 0.9));
  float wa = 1.0 / pow(distance(p, a) + 0.08, 2.2);
  float wb = 1.0 / pow(distance(p, b) + 0.08, 2.2);
  float wc = 1.0 / pow(distance(p, c) + 0.08, 2.2);
  float wd = 1.0 / pow(distance(p, d) + 0.08, 2.2);
  vec3 col = (wa * vec3(0.969, 0.314, 0.573) + wb * vec3(0.624, 0.314, 0.827) + wc * vec3(0.141, 0.114, 0.604) + wd * vec3(0.878, 0.918, 1.0))
    / (wa + wb + wc + wd);
  col += (hash(gl_FragCoord.xy + fract(u_time)) - 0.5) * 0.05;
  gl_FragColor = vec4(col, 1.0);
}`;

/**
 * Liquid metal: a pool of merging chrome drops (a metaball field) filling the right of the sample, or the foot of it
 * when the sample is tall. Each drop is shaded as a curved mirror over a studio environment of soft bands, with
 * thin red/blue fringes where the surface turns away; one drop follows the pointer and pulls the pool with it.
 */
const METAL = `${HEADER}
uniform vec2 u_mouse;
uniform float u_hover;
float bands(float f) {
  float s = 0.5 + 0.5 * sin(f * 6.2831);
  return mix(0.06, 1.0, smoothstep(0.1, 0.95, s)) * (0.78 + 0.22 * smoothstep(0.9, 1.0, s));
}
vec2 size() { return u_res / min(u_res.x, u_res.y); }
vec2 anchor() {
  vec2 sz = size();
  float wide = smoothstep(0.95, 1.3, u_res.x / u_res.y);
  return mix(vec2(sz.x * 0.6, sz.y - 0.5), vec2(sz.x * 0.75, sz.y * 0.5), wide);
}
float blob(vec2 p, vec2 c, float r, inout vec2 grad) {
  vec2 d = p - c;
  float q = max(dot(d, d), 1e-4);
  grad -= 2.0 * r * r * d / (q * q);
  return r * r / q;
}
float field(vec2 p, out vec2 grad) {
  float t = u_time * 0.4;
  vec2 a = anchor();
  grad = vec2(0.0);
  float f = blob(p, a + vec2(0.13 * sin(t * 0.7), 0.1 * cos(t * 0.9)), 0.24, grad);
  f += blob(p, a + vec2(0.2 * cos(t * 0.5 + 1.0), 0.16 * sin(t * 0.6 + 2.0)), 0.17, grad);
  f += blob(p, a + vec2(-0.18 * sin(t * 0.4 + 3.0), 0.2 * cos(t * 0.55)), 0.15, grad);
  f += blob(p, a + vec2(0.25 * cos(t * 0.3 + 4.0), -0.18 * sin(t * 0.45 + 1.0)), 0.12, grad);
  vec2 home = a + vec2(-0.27 + 0.05 * sin(t * 0.8), 0.15 * sin(t * 0.35));
  f += blob(p, mix(home, u_mouse * size(), u_hover), 0.11, grad);
  return f;
}
void main() {
  float unit = min(u_res.x, u_res.y);
  vec2 p = gl_FragCoord.xy / unit;
  float t = u_time * 0.35;
  vec2 grad;
  float f = field(p, grad);
  // Antialiased edge: the distance to f = 1 is about (f - 1) / |grad|.
  float alpha = clamp((f - 1.0) / (length(grad) / unit * 1.5) + 0.5, 0.0, 1.0);
  // Flat on top, steep at the rim, like a drop of mercury; a slow ripple keeps the reflections moving.
  float edge = 1.0 - smoothstep(1.0, 3.2, f);
  vec2 slope = -normalize(grad + 1e-5) * edge * 0.96;
  slope += 0.07 * vec2(sin(p.y * 7.0 + t * 1.3), cos(p.x * 6.0 - t)) * (1.0 - edge);
  vec3 n = normalize(vec3(slope, sqrt(max(1.0 - dot(slope, slope), 0.02))));
  vec3 r = reflect(vec3(0.0, 0.0, -1.0), n);
  float g = r.y * 1.4 + 0.3 * sin(r.x * 3.0 + t) - t * 0.12;
  float disp = edge * edge * edge * 0.04;
  vec3 col = vec3(bands(g + disp), bands(g), bands(g - disp));
  col = mix(col, vec3(dot(col, vec3(0.333))), 0.85 - 0.5 * edge * edge);
  col *= 0.82 + 0.18 * n.z;
  // A soft contact shadow under the pool, so it sits on the grey instead of floating.
  vec2 g2;
  float shade = smoothstep(0.35, 1.0, field(p + vec2(-0.02, 0.05), g2)) * 0.28;
  gl_FragColor = vec4(col * alpha, alpha + shade * (1.0 - alpha));
}`;

/**
 * WebGL 3D scene: a raymarched torus and orbiting sphere over a grid floor, lit softly. The canvas fills the sample;
 * on wide samples the objects sit right of the text, and the camera orbits a little toward the pointer.
 */
const SCENE = `${HEADER}
uniform vec2 u_mouse;
uniform float u_hover;
mat2 rot(float a) { float c = cos(a), s = sin(a); return mat2(c, -s, s, c); }
float torus(vec3 p, vec2 t) { vec2 q = vec2(length(p.xz) - t.x, p.y); return length(q) - t.y; }
vec3 orbit() { float T = u_time; return vec3(1.3 * cos(T * 0.8), 0.25 + 0.2 * sin(T * 1.6), 1.3 * sin(T * 0.8)); }
float objects(vec3 p) {
  vec3 q = p;
  q.xz = rot(u_time * 0.5) * q.xz;
  q.xy = rot(u_time * 0.3 + 0.6) * q.xy;
  return min(torus(q, vec2(0.72, 0.26)), length(p - orbit()) - 0.2);
}
float map(vec3 p) { return min(objects(p), p.y + 1.0); }
vec3 normal(vec3 p) {
  vec2 e = vec2(0.002, 0.0);
  return normalize(vec3(map(p + e.xyy) - map(p - e.xyy), map(p + e.yxy) - map(p - e.yxy), map(p + e.yyx) - map(p - e.yyx)));
}
float shadow(vec3 ro, vec3 rd) {
  float res = 1.0, t = 0.03;
  for (int i = 0; i < 24; i++) {
    float h = objects(ro + rd * t);
    res = min(res, 8.0 * h / t);
    t += clamp(h, 0.02, 0.25);
    if (res < 0.01 || t > 5.0) break;
  }
  return clamp(res, 0.0, 1.0);
}
void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * u_res) / min(u_res.x, u_res.y);
  float aspect = u_res.x / u_res.y;
  // Wide: push the objects right of the text. Tall: lift them into the top of the sample, above the text.
  uv.x -= clamp((aspect - 1.0) * 0.45, 0.0, 0.55);
  if (aspect < 1.0) uv.y -= 0.5 / aspect - 0.62;
  vec3 ro = vec3(0.0, 0.6, 3.6);
  vec3 rd = normalize(vec3(uv, -1.5));
  rd.yz = rot(0.16) * rd.yz;
  float yaw = (u_mouse.x - 0.5) * 1.1 * u_hover;
  ro.xz = rot(yaw) * ro.xz;
  rd.xz = rot(yaw) * rd.xz;
  vec3 bg = vec3(0.043, 0.043, 0.059);
  float t = 0.0;
  bool hit = false;
  for (int i = 0; i < 72; i++) {
    float d = map(ro + rd * t);
    if (d < 0.001) { hit = true; break; }
    t += d;
    if (t > 12.0) break;
  }
  vec3 col = bg;
  if (hit) {
    vec3 p = ro + rd * t;
    vec3 n = normal(p);
    vec3 light = normalize(vec3(0.6, 1.0, 0.5));
    float diff = max(dot(n, light), 0.0) * shadow(p + n * 0.01, light);
    float spec = pow(max(dot(reflect(-light, n), -rd), 0.0), 32.0);
    bool floorHit = p.y < -0.99;
    vec3 base = floorHit ? vec3(0.07, 0.07, 0.1) : (length(p - orbit()) < 0.23 ? vec3(0.3, 0.9, 1.0) : vec3(0.54, 0.49, 1.0));
    if (floorHit) {
      vec2 g = abs(fract(p.xz * 1.5) - 0.5);
      base += vec3(0.25, 0.27, 0.6) * smoothstep(0.47, 0.5, max(g.x, g.y)) * 0.6;
    }
    float rim = pow(1.0 - max(dot(n, -rd), 0.0), 3.0);
    vec3 lit = base * (0.18 + 0.9 * diff) + spec * 0.6 + rim * vec3(0.4, 0.35, 1.0) * (floorHit ? 0.0 : 0.6);
    // Gamma-correct the lit colour only; bg is already the page colour (#0b0b0f) in sRGB so the edge disappears.
    col = mix(pow(lit, vec3(0.4545)), bg, smoothstep(4.0, 10.0, t));
  }
  gl_FragColor = vec4(col, 1.0);
}`;

/**
 * WebGL image distortion: a CC0 photo (StockSnap "Flower Closeup", the same one the style's emblem shows)
 * filling the whole sample, sampled through a ripple that follows the pointer, with a red/blue split at the ripple.
 * u_mouse is the eased pointer in 0..1 UV space; u_hover eases 0..1 while the pointer is over the sample.
 * The canvas stays transparent (u_ready 0) until the image has loaded, so the CSS fallback shows first.
 */
const DISTORT = `${HEADER}
uniform vec2 u_mouse;
uniform float u_hover;
uniform sampler2D u_image;
uniform vec2 u_imgSize;
uniform float u_ready;
vec3 picture(vec2 uv) {
  // object-fit: cover
  vec2 scale = u_res / u_imgSize;
  vec2 size = u_imgSize * max(scale.x, scale.y) / u_res;
  vec2 t = (uv - 0.5) / size + 0.5;
  return texture2D(u_image, clamp(vec2(t.x, 1.0 - t.y), 0.0, 1.0)).rgb;
}
void main() {
  vec2 uv = gl_FragCoord.xy / u_res;
  vec2 aspect = vec2(u_res.x / u_res.y, 1.0);
  vec2 delta = (uv - u_mouse) * aspect;
  float d = length(delta);
  float wave = sin(d * 38.0 - u_time * 6.0) * exp(-d * 3.2) * 0.065 * u_hover;
  vec2 dir = d > 0.0001 ? delta / d / aspect : vec2(0.0);
  // A slow liquid drift is always on, so the distortion reads even before the pointer arrives.
  vec2 drift = vec2(sin(uv.y * 10.0 + u_time * 0.9), cos(uv.x * 8.0 - u_time * 0.7)) * 0.016 * (1.0 - 0.6 * u_hover);
  vec2 offset = dir * wave + drift;
  vec3 col = vec3(picture(uv + offset * 1.7).r, picture(uv + offset).g, picture(uv + offset * 0.35).b);
  gl_FragColor = vec4(col * u_ready, u_ready);
}`;

const PROGRAMS: Record<ProgramName, { source: string; maxDpr: number; image?: string }> = {
  mesh: { source: MESH, maxDpr: 1 },
  metal: { source: METAL, maxDpr: 1.5 },
  scene: { source: SCENE, maxDpr: 1.25 },
  distort: { source: DISTORT, maxDpr: 1.5, image: "/sample-img/flower-closeup.webp" },
};

/** Time used for the single frame drawn under prefers-reduced-motion. */
const STILL_TIME = 7.0;

function compile(gl: WebGLRenderingContext, type: number, source: string): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (gl.getShaderParameter(shader, gl.COMPILE_STATUS)) return shader;
  console.warn("StyleDex shader:", gl.getShaderInfoLog(shader));
  gl.deleteShader(shader);
  return null;
}

/** Starts a program on a canvas. Returns null when WebGL or the shader is unavailable. */
export function start(canvas: HTMLCanvasElement, name: ProgramName, initiallyStill: boolean) {
  const { source, maxDpr, image } = PROGRAMS[name];
  const gl = canvas.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: "low-power" });
  if (!gl) return null;

  const vertex = compile(gl, gl.VERTEX_SHADER, "attribute vec2 a;void main(){gl_Position=vec4(a,0.0,1.0);}");
  const fragment = compile(gl, gl.FRAGMENT_SHADER, source);
  const program = gl.createProgram();
  if (!vertex || !fragment || !program) return null;
  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.bindAttribLocation(program, 0, "a");
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const uRes = gl.getUniformLocation(program, "u_res");
  const uTime = gl.getUniformLocation(program, "u_time");
  const uMouse = gl.getUniformLocation(program, "u_mouse");
  const uHover = gl.getUniformLocation(program, "u_hover");
  const uImgSize = gl.getUniformLocation(program, "u_imgSize");
  const uReady = gl.getUniformLocation(program, "u_ready");
  let imageSize: [number, number] | null = null;
  // Pointer state for interactive programs: the target comes from setPointer, the shader sees eased values.
  const pointer = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5, hover: 0, target: 0 };

  let still = initiallyStill;
  let running = false;
  let frame = 0;
  let last = 0;
  let time = 0;

  const draw = () => {
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(uRes, canvas.width, canvas.height);
    gl.uniform1f(uTime, still ? STILL_TIME : time);
    if (uMouse) gl.uniform2f(uMouse, pointer.x, pointer.y);
    if (uHover) gl.uniform1f(uHover, still ? 0 : pointer.hover);
    if (uImgSize && imageSize) gl.uniform2f(uImgSize, imageSize[0], imageSize[1]);
    if (uReady) gl.uniform1f(uReady, imageSize ? 1 : 0);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
    canvas.width = Math.max(1, Math.round(canvas.clientWidth * dpr));
    canvas.height = Math.max(1, Math.round(canvas.clientHeight * dpr));
    draw();
  };
  const sizer = new ResizeObserver(resize);
  sizer.observe(canvas);

  const tick = (now: number) => {
    time += Math.min((now - last) / 1000, 0.1);
    last = now;
    pointer.x += (pointer.tx - pointer.x) * 0.12;
    pointer.y += (pointer.ty - pointer.y) * 0.12;
    pointer.hover += (pointer.target - pointer.hover) * 0.06;
    draw();
    frame = requestAnimationFrame(tick);
  };

  const setRunning = (next: boolean) => {
    running = next;
    cancelAnimationFrame(frame);
    if (running && !still) {
      last = performance.now();
      frame = requestAnimationFrame(tick);
    }
  };

  if (image) {
    // Same-origin image, uploaded once as a non-mipmapped texture (works for any size in WebGL 1).
    const picture = new Image();
    picture.decoding = "async";
    picture.onload = () => {
      gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, picture);
      imageSize = [picture.naturalWidth, picture.naturalHeight];
      draw();
    };
    picture.src = image;
  }

  resize();
  return {
    setRunning,
    /** x, y in 0..1 from the canvas's bottom-left; inside false lets the ripple settle back to a clean image. */
    setPointer: (x: number, y: number, inside: boolean) => {
      pointer.tx = x;
      pointer.ty = y;
      pointer.target = inside ? 1 : 0;
    },
    setStill: (next: boolean) => {
      still = next;
      setRunning(running);
      draw();
    },
    destroy: () => {
      cancelAnimationFrame(frame);
      sizer.disconnect();
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    },
  };
}
