import type { Motion } from "./play";

/** The canvas ready to paint, or null without WebGL. */
const prepare = (canvas: HTMLCanvasElement) => {
  const gl = canvas.getContext("webgl", { alpha: false, antialias: false });
  if (!gl) return null;
  const shader = (type: number, source: string) => {
    const made = gl.createShader(type)!;
    gl.shaderSource(made, source);
    gl.compileShader(made);
    return made;
  };
  const program = gl.createProgram();
  gl.attachShader(program, shader(gl.VERTEX_SHADER, "attribute vec2 corner; varying vec2 at; void main() { at = corner * vec2(0.5, -0.5) + 0.5; gl_Position = vec4(corner, 0.0, 1.0); }"));
  gl.attachShader(
    program,
    shader(
      gl.FRAGMENT_SHADER,
      `precision highp float;
      varying vec2 at;
      uniform sampler2D picture;
      uniform vec2 size, pointer;
      uniform float time, ripple, pull;
      void main() {
        vec2 away = (at - pointer) * size;
        float far = length(away) / size.y;
        float ring = sin(far * 26.0 - time * 7.0) * exp(-far * 3.2) * ripple;
        vec2 moved = at + normalize(away + 0.001) * ring * 0.055 * vec2(size.y / size.x, 1.0);
        moved.y += sin(at.x * size.x / size.y * 5.0 + time * 4.0) * 0.05 * pull;
        float split = 0.006 * ring;
        gl_FragColor = vec4(texture2D(picture, moved + split).r, texture2D(picture, moved).g, texture2D(picture, moved - split).b, 1.0);
      }`,
    ),
  );
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const corner = gl.getAttribLocation(program, "corner");
  gl.enableVertexAttribArray(corner);
  gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  for (const side of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, side, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  const uniform = (name: string) => gl.getUniformLocation(program, name);
  return { gl, names: { size: uniform("size"), pointer: uniform("pointer"), time: uniform("time"), ripple: uniform("ripple"), pull: uniform("pull") } };
};

/** Pictures ripple like water around the pointer, or with the speed of the scroll, and settle again. One WebGL canvas moves to the picture that needs it; without WebGL they stay as they are. */
const motion: Motion = (page) => {
  const canvas = document.createElement("canvas");
  canvas.dataset.water = "";
  /** Started by the first picture that moves: until then the page does not pay for WebGL. */
  let water: ReturnType<typeof prepare> = null;
  let tried = false;
  const pictures = [...page.querySelectorAll<HTMLElement>('[data-mix="image"]')];
  const drawings = new Map<HTMLElement, HTMLImageElement>();
  let shown: HTMLElement | null = null;
  let [ripple, wanted, pull, last, frame, stopped] = [0, 0, 0, window.scrollY, 0, false];
  let pointer = { x: 0.5, y: 0.5 };

  /** Puts the canvas over a picture, painted as its CSS paints it: centred, covering the box. */
  const cover = (picture: HTMLElement) => {
    const drawing = drawings.get(picture);
    if (!drawing) return false;
    if (!tried) [water, tried] = [prepare(canvas), true];
    if (!water) return false;
    const { gl, names } = water;
    const [width, height] = [picture.clientWidth, picture.clientHeight].map((side) => Math.round(side * Math.min(2, window.devicePixelRatio)));
    if (shown === picture && canvas.width === width && canvas.height === height) return true;
    const flat = document.createElement("canvas");
    [flat.width, flat.height] = [width, height];
    const paint = flat.getContext("2d");
    if (!paint || !width || !height) return false;
    const scale = Math.max(width / drawing.naturalWidth, height / drawing.naturalHeight);
    const [wide, tall] = [drawing.naturalWidth * scale, drawing.naturalHeight * scale];
    paint.drawImage(drawing, (width - wide) / 2, (height - tall) / 2, wide, tall);
    [canvas.width, canvas.height] = [width, height];
    gl.viewport(0, 0, width, height);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, flat);
    gl.uniform2f(names.size, width, height);
    shown = picture;
    return true;
  };
  const rest = () => {
    cancelAnimationFrame(frame);
    [frame, ripple, pull, wanted, shown] = [0, 0, 0, 0, null];
    canvas.remove();
  };
  const step = (now: number) => {
    ripple += (wanted - ripple) * (wanted ? 0.12 : 0.05);
    pull *= 0.92;
    if (!wanted && ripple < 0.01 && Math.abs(pull) < 0.01) return rest();
    const { gl, names } = water!;
    gl.uniform2f(names.pointer, pointer.x, pointer.y);
    gl.uniform1f(names.time, (now / 1000) % 1000);
    gl.uniform1f(names.ripple, ripple);
    gl.uniform1f(names.pull, pull);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    if (canvas.parentElement !== shown) shown?.append(canvas);
    frame = requestAnimationFrame(step);
  };
  const stir = (picture: HTMLElement) => {
    if (shown && shown !== picture) rest();
    if (cover(picture)) frame ||= requestAnimationFrame(step);
  };
  const move = (event: PointerEvent) => {
    const picture = (event.target as Element).closest<HTMLElement>('[data-mix="image"]');
    if (!picture) return void (wanted = 0);
    const box = picture.getBoundingClientRect();
    pointer = { x: (event.clientX - box.left) / box.width, y: (event.clientY - box.top) / box.height };
    stir(picture);
    // A finger that taps leaves one wave; a pointer keeps the water moving.
    if (event.pointerType === "touch") ripple = 1;
    else wanted = 1;
  };
  const leave = () => void (wanted = 0);
  const scroll = (event: Event) => {
    const top = event.target instanceof Element ? event.target.scrollTop : window.scrollY;
    const speed = Math.min(1, Math.abs(top - last) / 60);
    last = top;
    if (wanted) return;
    const middle = window.innerHeight / 2;
    const away = (picture: HTMLElement) => Math.abs(picture.getBoundingClientRect().top + picture.clientHeight / 2 - middle);
    const nearest = pictures.reduce<HTMLElement | null>((best, picture) => (!best || away(picture) < away(best) ? picture : best), null);
    if (!nearest || away(nearest) > window.innerHeight) return;
    stir(nearest);
    pull = Math.max(pull, speed);
  };

  for (const picture of pictures) {
    const address = /url\("(.+?)"\)/.exec(getComputedStyle(picture).backgroundImage)?.[1];
    if (!address) continue;
    const drawing = new Image();
    // The copied page takes its pictures from this site, and WebGL only accepts those asked for this way.
    drawing.crossOrigin = "anonymous";
    drawing.onload = () => stopped || drawings.set(picture, drawing);
    drawing.src = address;
  }
  page.addEventListener("pointermove", move);
  page.addEventListener("pointerdown", move);
  page.addEventListener("pointerleave", leave);
  document.addEventListener("scroll", scroll, { capture: true, passive: true });
  return () => {
    stopped = true;
    rest();
    page.removeEventListener("pointermove", move);
    page.removeEventListener("pointerdown", move);
    page.removeEventListener("pointerleave", leave);
    document.removeEventListener("scroll", scroll, { capture: true });
    water?.gl.getExtension("WEBGL_lose_context")?.loseContext();
  };
};
export default motion;
