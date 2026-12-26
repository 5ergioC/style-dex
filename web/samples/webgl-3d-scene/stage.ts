/**
 * WebGL runner of the samples that draw their photo's own scene (3D speaker, chrome form, mesh, rippling picture).
 * Loaded by ShaderStage the first time a canvas comes near the screen. Each sample brings one fragment shader and a
 * `frame` function that returns its uniforms; a text value is the address of an image, bound as a texture.
 */
export type Uniforms = Record<string, number | readonly number[] | string>;
export type Step = {
  /** Seconds since the last frame; 0 when a single frame is drawn. */
  dt: number;
  /** Width divided by height of the canvas. */
  aspect: number;
  still: boolean;
};
export type Program = { fragment: string; maxDpr: number };
export type Stage = { setRunning: (next: boolean) => void; setStill: (next: boolean) => void; redraw: () => void; destroy: () => void };

const VERTEX = "attribute vec2 a;void main(){gl_Position=vec4(a,0.0,1.0);}";

function compile(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) throw new Error("WebGL shader could not be created");
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS) && !gl.isContextLost()) throw new Error(gl.getShaderInfoLog(shader) ?? "shader error");
  return shader;
}

export function startStage(canvas: HTMLCanvasElement, { fragment, maxDpr }: Program, frame: (step: Step) => Uniforms, initiallyStill: boolean): Stage | null {
  const gl = canvas.getContext("webgl", { alpha: false, antialias: false, powerPreference: "low-power" });
  const program = gl?.createProgram();
  if (!gl || !program) return null;
  gl.attachShader(program, compile(gl, gl.VERTEX_SHADER, VERTEX));
  gl.attachShader(program, compile(gl, gl.FRAGMENT_SHADER, `precision highp float;\nuniform vec2 u_res;\n${fragment}`));
  gl.bindAttribLocation(program, 0, "a");
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

  let still = initiallyStill;
  let running = false;
  let request = 0;
  let last = 0;

  const textures = new Map<string, { texture: WebGLTexture | null; ready: boolean }>();
  const textureFor = (url: string) => {
    const known = textures.get(url);
    if (known) return known;
    const entry = { texture: gl.createTexture(), ready: false };
    textures.set(url, entry);
    const picture = new Image();
    picture.decoding = "async";
    picture.onload = () => {
      if (gl.isContextLost()) return;
      gl.bindTexture(gl.TEXTURE_2D, entry.texture);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, picture);
      entry.ready = true;
      draw(0);
    };
    picture.src = url;
    return entry;
  };

  const draw = (dt: number) => {
    const uniforms = Object.entries(frame({ dt, aspect: canvas.width / canvas.height, still }));
    const images = uniforms.filter((pair): pair is [string, string] => typeof pair[1] === "string").map(([name, url]) => ({ name, ...textureFor(url) }));
    // Until its pictures are in, the canvas keeps what it had (or the static fallback under it).
    if (images.some((image) => !image.ready)) return;
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(gl.getUniformLocation(program, "u_res"), canvas.width, canvas.height);
    images.forEach(({ name, texture }, unit) => {
      gl.activeTexture(gl.TEXTURE0 + unit);
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.uniform1i(gl.getUniformLocation(program, name), unit);
    });
    for (const [name, value] of uniforms) {
      const location = gl.getUniformLocation(program, name);
      if (typeof value === "number") gl.uniform1f(location, value);
      else if (typeof value === "string") continue;
      else if (value.length === 2) gl.uniform2f(location, value[0], value[1]);
      else gl.uniform3f(location, value[0], value[1], value[2]);
    }
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    canvas.dataset.ready = "true";
  };

  const sizer = new ResizeObserver(() => {
    const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
    canvas.width = Math.max(1, Math.round(canvas.clientWidth * dpr));
    canvas.height = Math.max(1, Math.round(canvas.clientHeight * dpr));
    draw(0);
  });
  sizer.observe(canvas);

  const tick = (now: number) => {
    draw(Math.min((now - last) / 1000, 0.1));
    last = now;
    request = requestAnimationFrame(tick);
  };
  const setRunning = (next: boolean) => {
    running = next;
    cancelAnimationFrame(request);
    if (!running || still) return;
    last = performance.now();
    request = requestAnimationFrame(tick);
  };
  const lost = () => {
    delete canvas.dataset.ready;
    cancelAnimationFrame(request);
  };
  canvas.addEventListener("webglcontextlost", lost);

  return {
    setRunning,
    setStill: (next) => {
      still = next;
      setRunning(running);
      draw(0);
    },
    redraw: () => draw(0),
    destroy: () => {
      cancelAnimationFrame(request);
      sizer.disconnect();
      canvas.removeEventListener("webglcontextlost", lost);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    },
  };
}
