/**
 * Infinite canvas camera, shared by the boxed sample (./Decor.tsx) and the full-screen demo
 * (samples/demos/infinite-canvas/Demo.tsx), so both pan, zoom and paint the grid the same way.
 *
 * The board is a plane in world pixels. The view is a camera { x, y, z }: a screen point is
 * world × z + (x, y). One transform, translate(x, y) scale(z) with origin 0 0, maps the whole world.
 * No loop runs while idle: rAF runs only during a glide (buttons, keys, fit) or the coast after a drag.
 */

export type Camera = { x: number; y: number; z: number };
export type Rect = { x: number; y: number; w: number; h: number };
export type Size = { w: number; h: number };

export const ZOOM_MIN = 0.1;
export const ZOOM_MAX = 4;
/** Base spacing of the dot grid at 100%, in world pixels (data token --canvas-dot-spacing). */
export const GRID = 24;
/** Below this zoom the board shows its overview: notes drop their body text and enlarge their titles. */
export const FAR_ZOOM = 0.6;

const GLIDE_MS = 260;
const WHEEL_SPEED = 0.006;
const WHEEL_LIMIT = 60;

export const clampZoom = (z: number) => Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, z));

/** Zoom to `z` while the screen point (px, py) keeps the same board point under it. */
export function zoomAt(cam: Camera, z: number, px: number, py: number): Camera {
  const next = clampZoom(z);
  const ratio = next / cam.z;
  return { x: px - (px - cam.x) * ratio, y: py - (py - cam.y) * ratio, z: next };
}

/** The camera that shows `rect` (world) centred inside `area` (screen), no closer than `maxZoom`. */
export function fitRect(rect: Rect, area: Rect, maxZoom = 1): Camera {
  const z = clampZoom(Math.min(area.w / rect.w, area.h / rect.h, maxZoom));
  return { z, x: area.x + (area.w - rect.w * z) / 2 - rect.x * z, y: area.y + (area.h - rect.h * z) / 2 - rect.y * z };
}

/** The camera at zoom `z` that puts the world point (wx, wy) at the centre of `area`. */
export const centreOn = (wx: number, wy: number, z: number, area: Rect): Camera => ({
  z,
  x: area.x + area.w / 2 - wx * z,
  y: area.y + area.h / 2 - wy * z,
});

export function unionRects(rects: Rect[], pad = 0): Rect {
  if (!rects.length) return { x: 0, y: 0, w: 1, h: 1 };
  const left = Math.min(...rects.map((r) => r.x)) - pad;
  const top = Math.min(...rects.map((r) => r.y)) - pad;
  const right = Math.max(...rects.map((r) => r.x + r.w)) + pad;
  const bottom = Math.max(...rects.map((r) => r.y + r.h)) + pad;
  return { x: left, y: top, w: right - left, h: bottom - top };
}

/** Grid spacing on screen: base × zoom, doubled while the dots would crowd closer than 12 px. */
export function gridStep(z: number, base = GRID): number {
  let step = base * z;
  while (step < 12) step *= 2;
  return step;
}

export const worldTransform = (cam: Camera) => `translate(${cam.x}px, ${cam.y}px) scale(${cam.z})`;
export const zoomLabel = (z: number) => `${Math.round(z * 100)}%`;

/** Elements a camera change repaints. Any may be missing. */
export type CameraTargets = {
  world?: HTMLElement | null;
  grid?: HTMLElement | null;
  label?: HTMLElement | null;
  minimapView?: HTMLElement | null;
  /** Gets data-zoom="far" | "near", for the overview/detail switch. */
  zoomState?: HTMLElement | null;
};

/** Paint one camera state: world transform, grid tile, zoom label, minimap window, overview flag. */
export function paintCamera(targets: CameraTargets, cam: Camera, view: Size, bounds: Rect) {
  const { world, grid, label, minimapView, zoomState } = targets;
  if (world) world.style.transform = worldTransform(cam);
  if (grid) {
    const step = gridStep(cam.z);
    grid.style.backgroundSize = `${step}px ${step}px`;
    grid.style.backgroundPosition = `${cam.x}px ${cam.y}px`;
  }
  if (label) label.textContent = zoomLabel(cam.z);
  if (zoomState) {
    const state = cam.z < FAR_ZOOM ? "far" : "near";
    if (zoomState.dataset.zoom !== state) zoomState.dataset.zoom = state;
  }
  if (minimapView) {
    // The visible part of the world, as percentages of the minimap's bounds.
    const left = (-cam.x / cam.z - bounds.x) / bounds.w;
    const top = (-cam.y / cam.z - bounds.y) / bounds.h;
    minimapView.style.left = `${left * 100}%`;
    minimapView.style.top = `${top * 100}%`;
    minimapView.style.width = `${(view.w / cam.z / bounds.w) * 100}%`;
    minimapView.style.height = `${(view.h / cam.z / bounds.h) * 100}%`;
  }
}

type CameraOptions = {
  /** Receives pointer, wheel and gesture input; its size is the view. */
  viewport: HTMLElement;
  /** Whether a press on this target may start a pan (false for notes, chrome, form parts). */
  canPan: (target: Element) => boolean;
  /** Arrow keys pan and + / − / 0 zoom while focus is inside this element. */
  keyTarget?: HTMLElement | null;
  /** World rectangle that Fit frames. */
  bounds: () => Rect;
  /** Screen rectangle Fit uses (default: the viewport less a 40 px margin). */
  fitArea?: () => Rect;
  onChange: (cam: Camera, view: Size) => void;
  /** Read live: under reduced motion the camera jumps instead of gliding and never coasts. */
  reduced: () => boolean;
  initial?: Camera;
};

export type CameraControls = {
  get: () => Camera;
  set: (cam: Camera, animate?: boolean) => void;
  zoomBy: (factor: number) => void;
  zoomTo: (z: number, animate?: boolean) => void;
  panBy: (dx: number, dy: number) => void;
  fit: () => void;
  /** Centre the world point (wx, wy) in the view, at the current zoom. */
  lookAt: (wx: number, wy: number, animate?: boolean) => void;
  /** Bring a world rectangle into view if any part of it is outside `area` (screen). */
  reveal: (rect: Rect, area?: Rect) => void;
  /** Repaint without moving (after the bounds or the view change). */
  refresh: () => void;
  destroy: () => void;
};

type Point = { x: number; y: number };
const distance = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.y - b.y);
const midpoint = (a: Point, b: Point): Point => ({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 });
const easeOut = (t: number) => 1 - (1 - t) ** 3;
const isTyping = (target: EventTarget | null) =>
  target instanceof HTMLElement && (target.isContentEditable || Boolean(target.closest("input, textarea, select")));

/** Safari's trackpad pinch arrives as non-standard gesture events, not as Ctrl + wheel. */
type GestureLike = UIEvent & { scale: number; clientX: number; clientY: number };

/**
 * Wire a camera to a viewport: drag to pan (with a coast after a flick), two pointers to pinch,
 * Ctrl/⌘ + wheel to zoom toward the pointer (a plain wheel is left alone, so the page keeps scrolling),
 * keys while focus is inside `keyTarget`. Returns imperative controls for buttons and the minimap.
 */
export function attachCamera(options: CameraOptions): CameraControls {
  const { viewport, keyTarget } = options;
  let cam: Camera = options.initial ?? { x: 0, y: 0, z: 1 };
  let frame = 0;

  const view = (): Size => ({ w: viewport.clientWidth, h: viewport.clientHeight });
  const viewArea = (): Rect => ({ x: 0, y: 0, ...view() });
  const fitArea = () => {
    if (options.fitArea) return options.fitArea();
    const { w, h } = view();
    return { x: 40, y: 40, w: Math.max(1, w - 80), h: Math.max(1, h - 80) };
  };
  const emit = () => options.onChange(cam, view());
  const stop = () => {
    cancelAnimationFrame(frame);
    frame = 0;
  };
  const jump = (next: Camera) => {
    cam = { x: next.x, y: next.y, z: clampZoom(next.z) };
    emit();
  };

  /** Ease to `target`. With a focus point, zoom is interpolated around it so that point holds still. */
  const glide = (target: Camera, focus?: Point) => {
    stop();
    if (options.reduced()) return jump(target);
    const from = cam;
    const start = performance.now();
    const step = (now: number) => {
      const t = easeOut(Math.min(1, (now - start) / GLIDE_MS));
      if (focus) {
        jump(zoomAt(from, from.z * (target.z / from.z) ** t, focus.x, focus.y));
      } else {
        jump({ x: from.x + (target.x - from.x) * t, y: from.y + (target.y - from.y) * t, z: from.z + (target.z - from.z) * t });
      }
      frame = t < 1 ? requestAnimationFrame(step) : 0;
    };
    frame = requestAnimationFrame(step);
  };

  const local = (event: { clientX: number; clientY: number }): Point => {
    const box = viewport.getBoundingClientRect();
    return { x: event.clientX - box.left, y: event.clientY - box.top };
  };
  const centre = (): Point => {
    const { w, h } = view();
    return { x: w / 2, y: h / 2 };
  };

  // Pointers: one drags, two pinch. Velocity is smoothed so a flick can coast after release.
  const pointers = new Map<number, Point>();
  let drag: { from: Point; cam: Camera } | null = null;
  let pinch: { distance: number; mid: Point; cam: Camera } | null = null;
  let velocity: Point = { x: 0, y: 0 };
  let lastMove = 0;

  const startDrag = (from: Point) => {
    drag = { from, cam };
    velocity = { x: 0, y: 0 };
    lastMove = performance.now();
    viewport.dataset.panning = "";
  };
  const startPinch = () => {
    const [a, b] = [...pointers.values()];
    drag = null;
    pinch = { distance: Math.max(1, distance(a, b)), mid: midpoint(a, b), cam };
  };
  const endPan = () => {
    drag = null;
    pinch = null;
    delete viewport.dataset.panning;
  };

  const coast = () => {
    if (options.reduced() || Math.hypot(velocity.x, velocity.y) < 0.05) return;
    const v = { ...velocity };
    let last = performance.now();
    const step = (now: number) => {
      const dt = Math.min(48, now - last);
      last = now;
      jump({ x: cam.x + v.x * dt, y: cam.y + v.y * dt, z: cam.z });
      const decay = 0.95 ** (dt / 16.67);
      v.x *= decay;
      v.y *= decay;
      frame = Math.hypot(v.x, v.y) > 0.02 ? requestAnimationFrame(step) : 0;
    };
    frame = requestAnimationFrame(step);
  };

  const onDown = (event: PointerEvent) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    if (!options.canPan(event.target as Element)) return;
    stop();
    const point = local(event);
    pointers.set(event.pointerId, point);
    try {
      viewport.setPointerCapture(event.pointerId);
    } catch {
      // The pointer may already be gone (a fast tap); panning simply does not start.
    }
    if (pointers.size === 1) startDrag(point);
    else if (pointers.size === 2) startPinch();
  };

  const onMove = (event: PointerEvent) => {
    const previous = pointers.get(event.pointerId);
    if (!previous) return;
    const point = local(event);
    pointers.set(event.pointerId, point);
    if (pinch && pointers.size >= 2) {
      const [a, b] = [...pointers.values()];
      const mid = midpoint(a, b);
      const z = clampZoom((pinch.cam.z * distance(a, b)) / pinch.distance);
      const wx = (pinch.mid.x - pinch.cam.x) / pinch.cam.z;
      const wy = (pinch.mid.y - pinch.cam.y) / pinch.cam.z;
      jump({ z, x: mid.x - wx * z, y: mid.y - wy * z });
      return;
    }
    if (!drag) return;
    jump({ x: drag.cam.x + point.x - drag.from.x, y: drag.cam.y + point.y - drag.from.y, z: cam.z });
    const now = performance.now();
    const dt = Math.max(1, now - lastMove);
    lastMove = now;
    velocity = { x: velocity.x * 0.7 + ((point.x - previous.x) / dt) * 0.3, y: velocity.y * 0.7 + ((point.y - previous.y) / dt) * 0.3 };
  };

  const onUp = (event: PointerEvent) => {
    if (!pointers.delete(event.pointerId)) return;
    if (pinch) {
      // Lifting one finger of a pinch continues as a drag with the other.
      pinch = null;
      const rest = [...pointers.values()][0];
      if (rest) startDrag(rest);
      else endPan();
      return;
    }
    if (pointers.size) return;
    const released = event.type === "pointerup" && performance.now() - lastMove < 80;
    endPan();
    if (released) coast();
  };

  const onWheel = (event: WheelEvent) => {
    if (!event.ctrlKey && !event.metaKey) return; // a plain wheel scrolls the page
    event.preventDefault();
    stop();
    const point = local(event);
    const delta = event.deltaMode === 1 ? event.deltaY * 16 : event.deltaY;
    const limited = Math.max(-WHEEL_LIMIT, Math.min(WHEEL_LIMIT, delta));
    jump(zoomAt(cam, cam.z * Math.exp(-limited * WHEEL_SPEED), point.x, point.y));
  };

  let gestureZoom = 1;
  const onGestureStart = (event: Event) => {
    event.preventDefault();
    stop();
    gestureZoom = cam.z;
  };
  const onGestureChange = (event: Event) => {
    event.preventDefault();
    // On touch screens that also send pointer events, the two-pointer pinch above already handles it.
    if (pointers.size >= 2) return;
    const gesture = event as GestureLike;
    const point = local(gesture);
    jump(zoomAt(cam, gestureZoom * gesture.scale, point.x, point.y));
  };

  const onKey = (event: KeyboardEvent) => {
    if (event.altKey || event.ctrlKey || event.metaKey || isTyping(event.target)) return;
    const step = event.shiftKey ? 240 : 60;
    const moves: Record<string, Point> = {
      ArrowLeft: { x: step, y: 0 },
      ArrowRight: { x: -step, y: 0 },
      ArrowUp: { x: 0, y: step },
      ArrowDown: { x: 0, y: -step },
    };
    const move = moves[event.key];
    if (move) controls.panBy(move.x, move.y);
    else if (event.key === "+" || event.key === "=") controls.zoomBy(1.25);
    else if (event.key === "-" || event.key === "_") controls.zoomBy(0.8);
    else if (event.key === "0") controls.fit();
    else return;
    event.preventDefault();
  };

  const controls: CameraControls = {
    get: () => cam,
    set: (next, animate = false) => (animate ? glide(next) : (stop(), jump(next))),
    zoomBy: (factor) => {
      const focus = centre();
      glide(zoomAt(cam, cam.z * factor, focus.x, focus.y), focus);
    },
    zoomTo: (z, animate = true) => {
      const focus = centre();
      const target = zoomAt(cam, z, focus.x, focus.y);
      if (animate) glide(target, focus);
      else {
        stop();
        jump(target);
      }
    },
    panBy: (dx, dy) => glide({ x: cam.x + dx, y: cam.y + dy, z: cam.z }),
    fit: () => glide(fitRect(options.bounds(), fitArea(), 1)),
    lookAt: (wx, wy, animate = true) => controls.set(centreOn(wx, wy, cam.z, viewArea()), animate),
    reveal: (rect, area = viewArea()) => {
      const left = rect.x * cam.z + cam.x;
      const top = rect.y * cam.z + cam.y;
      const inside = left >= area.x && top >= area.y && left + rect.w * cam.z <= area.x + area.w && top + rect.h * cam.z <= area.y + area.h;
      if (!inside) glide(centreOn(rect.x + rect.w / 2, rect.y + rect.h / 2, cam.z, area));
    },
    refresh: emit,
    destroy: () => {
      stop();
      endPan();
      viewport.removeEventListener("pointerdown", onDown);
      viewport.removeEventListener("pointermove", onMove);
      viewport.removeEventListener("pointerup", onUp);
      viewport.removeEventListener("pointercancel", onUp);
      viewport.removeEventListener("wheel", onWheel);
      viewport.removeEventListener("gesturestart", onGestureStart);
      viewport.removeEventListener("gesturechange", onGestureChange);
      keyTarget?.removeEventListener("keydown", onKey);
      resize.disconnect();
    },
  };

  viewport.addEventListener("pointerdown", onDown);
  viewport.addEventListener("pointermove", onMove);
  viewport.addEventListener("pointerup", onUp);
  viewport.addEventListener("pointercancel", onUp);
  viewport.addEventListener("wheel", onWheel, { passive: false });
  viewport.addEventListener("gesturestart", onGestureStart);
  viewport.addEventListener("gesturechange", onGestureChange);
  keyTarget?.addEventListener("keydown", onKey);
  const resize = new ResizeObserver(emit);
  resize.observe(viewport);
  emit();

  return controls;
}
