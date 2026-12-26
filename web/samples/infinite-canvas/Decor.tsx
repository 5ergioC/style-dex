"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import type { SampleCopy } from "../Template";
import { wordsFor } from "../words";
import { attachCamera, paintCamera, unionRects, type Camera, type CameraControls, type Rect } from "./camera";
import { board } from "./words";
import css from "./decor.module.css";

/** Template parts that lie on the board and move with the camera: the lead is a sticky note, the grid a row of frames. */
const PARTS = ['[data-part="lead"]', '[data-part="grid"]'];
const LEAD_TILT = " rotate(-3deg)";
/** Presses on these never pan or draw: they hold text, form fields and controls. */
const NO_PAN = "button, input, a, label, [data-part='card'], [data-part='specimen'], [data-part='field'], [data-chrome]";
const MOVABLE = "[data-object], [data-part='lead']";
const HOME: Camera = { x: 0, y: 0, z: 1 };

/** Connectors run from the right side of one object to the left side of another, at these heights. */
const LINKS = [
  { from: "dunes", to: "hero", at: 0.65, into: 0.28 },
  { from: "palette", to: "empty", at: 0.92, into: 0.2 },
] as const;

type Tool = "select" | "hand" | "pen";
type Added = { id: string; kind: "rect" | "ellipse" | "note"; x: number; y: number };
type Offset = { x: number; y: number };

/**
 * Infinite canvas sample: a team's campaign board. Photos, a palette and sticky notes lie on a dot grid with two
 * teammates' cursors; the template's title and buttons are the floating chrome, its lead a note and its cards more
 * frames. Everything pans (drag the empty board, or the hand tool) and zooms (Ctrl or ⌘ + wheel, pinch, the zoom
 * pill) through the camera shared with the full-screen demo (./camera.ts). Objects drag, or move with the arrow keys
 * while focused; the toolbar adds shapes and notes, draws, and fits the view. Plain wheel and vertical swipes still
 * scroll the page. Under reduced motion the camera jumps and the cursors stand still.
 */
export function InfiniteCanvasSampleDecor({ copy, locale = "en" }: { copy: SampleCopy; locale?: string }) {
  const world = useRef<HTMLDivElement>(null);
  const links = useRef<SVGSVGElement>(null);
  const level = useRef<HTMLSpanElement>(null);
  const controls = useRef<CameraControls | null>(null);
  const offsets = useRef(new Map<HTMLElement, Offset>());
  const [tool, setTool] = useState<Tool>("select");
  const [selected, setSelected] = useState("hero");
  const [added, setAdded] = useState<Added[]>([]);
  const [strokes, setStrokes] = useState<string[]>([]);
  const live = useRef<Tool>(tool);
  const t = wordsFor(board, locale);

  useEffect(() => {
    live.current = tool;
    const root = world.current?.parentElement?.parentElement;
    if (root) root.dataset.tool = tool;
  }, [tool]);

  useEffect(() => {
    const root = world.current?.parentElement?.parentElement;
    if (root) root.dataset.selected = selected;
  }, [selected]);

  useEffect(() => {
    const plane = world.current;
    const root = plane?.parentElement?.parentElement;
    if (!plane || !root) return;
    const moved = offsets.current;
    const parts = PARTS.map((selector) => root.querySelector<HTMLElement>(selector)).filter((part): part is HTMLElement => Boolean(part));
    const offsetOf = (element: HTMLElement) => moved.get(element) ?? { x: 0, y: 0 };
    // Layout offsets ignore transforms, so these are world coordinates at any camera.
    const rectOf = (element: HTMLElement): Rect => {
      const { x, y } = offsetOf(element);
      return { x: element.offsetLeft + x, y: element.offsetTop + y, w: element.offsetWidth, h: element.offsetHeight };
    };
    const objects = () => [...plane.querySelectorAll<HTMLElement>("[data-object]")];

    const drawLinks = () => {
      LINKS.forEach(({ from, to, at, into }, i) => {
        const a = plane.querySelector<HTMLElement>(`[data-object="${from}"]`);
        const b = plane.querySelector<HTMLElement>(`[data-object="${to}"]`);
        if (!a || !b) return;
        const start = rectOf(a);
        const end = rectOf(b);
        const [x1, y1, x2, y2] = [start.x + start.w, start.y + start.h * at, end.x, end.y + end.h * into];
        const bend = Math.max(40, Math.abs(x2 - x1) / 2);
        links.current?.children[i]?.setAttribute("d", `M${x1} ${y1} C${x1 + bend} ${y1} ${x2 - bend} ${y2} ${x2} ${y2}`);
      });
    };

    const camera = attachCamera({
      viewport: root,
      canPan: (target) => live.current !== "pen" && !target.closest(NO_PAN) && (live.current === "hand" || !target.closest(MOVABLE)),
      keyTarget: root.querySelector<HTMLElement>("[data-chrome='tools']"),
      bounds: () => unionRects([...parts, ...objects()].map(rectOf), 24),
      fitArea: () => ({ x: 20, y: 64, w: Math.max(1, root.clientWidth - 40), h: Math.max(1, root.clientHeight - 136) }),
      reduced: () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
      initial: HOME,
      onChange: (cam, view) => {
        paintCamera({ world: plane, grid: root, label: level.current }, cam, view, { x: 0, y: 0, w: 1, h: 1 });
        // The template parts keep their layout and get the camera as a transform: a part laid out at (L, T) and
        // moved by (x, y) must land on cam + z × (L + x, T + y).
        for (const part of parts) {
          const { x, y } = offsetOf(part);
          const dx = cam.x + (cam.z - 1) * part.offsetLeft + cam.z * x;
          const dy = cam.y + (cam.z - 1) * part.offsetTop + cam.z * y;
          part.style.transform = `translate(${dx}px, ${dy}px) scale(${cam.z})${part.dataset.part === "lead" ? LEAD_TILT : ""}`;
        }
      },
    });
    controls.current = camera;

    const shift = (element: HTMLElement, x: number, y: number) => {
      moved.set(element, { x, y });
      if (element.dataset.object) element.style.translate = `${x}px ${y}px`;
      else camera.refresh();
      drawLinks();
    };
    const nameOf = (element: HTMLElement) => element.dataset.object ?? "lead";

    let grab: { element: HTMLElement; id: number; x: number; y: number; from: Offset } | null = null;
    let pen: { id: number; points: string } | null = null;
    const toWorld = (event: PointerEvent) => {
      const box = root.getBoundingClientRect();
      const cam = camera.get();
      return `${((event.clientX - box.left - root.clientLeft - cam.x) / cam.z).toFixed(1)} ${((event.clientY - box.top - root.clientTop - cam.y) / cam.z).toFixed(1)}`;
    };
    const down = (event: PointerEvent) => {
      if (event.button !== 0) return;
      const target = event.target as Element;
      if (live.current === "pen" && !target.closest(NO_PAN)) {
        const at = toWorld(event);
        pen = { id: event.pointerId, points: `M${at} L${at}` };
        setStrokes((all) => [...all, pen!.points]);
        root.setPointerCapture(event.pointerId);
        event.preventDefault();
        return;
      }
      const element = live.current === "select" ? target.closest<HTMLElement>(MOVABLE) : null;
      if (!element) return;
      const known = root.dataset.selected === nameOf(element);
      setSelected(nameOf(element));
      // A finger that lands on an unselected object may be scrolling the page: the first tap only selects.
      if (event.pointerType === "touch" && !known) return;
      grab = { element, id: event.pointerId, x: event.clientX, y: event.clientY, from: offsetOf(element) };
      element.setPointerCapture(event.pointerId);
    };
    const move = (event: PointerEvent) => {
      if (pen && event.pointerId === pen.id) {
        pen.points += ` L${toWorld(event)}`;
        const { points } = pen;
        setStrokes((all) => [...all.slice(0, -1), points]);
        return;
      }
      if (!grab || event.pointerId !== grab.id) return;
      const { z } = camera.get();
      shift(grab.element, grab.from.x + (event.clientX - grab.x) / z, grab.from.y + (event.clientY - grab.y) / z);
    };
    const up = () => {
      grab = null;
      pen = null;
    };
    const key = (event: KeyboardEvent) => {
      const element = event.target as HTMLElement;
      if (!element.dataset.object || event.altKey || event.ctrlKey || event.metaKey) return;
      const step = event.shiftKey ? 48 : 12;
      const by = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] }[event.key];
      if (!by) return;
      event.preventDefault();
      const { x, y } = offsetOf(element);
      shift(element, x + by[0], y + by[1]);
    };
    const focus = (event: FocusEvent) => {
      const { object } = (event.target as HTMLElement).dataset;
      if (object) setSelected(object);
    };

    const listeners = { pointerdown: down, pointermove: move, pointerup: up, pointercancel: up, keydown: key, focusin: focus } as Record<string, (event: never) => void>;
    for (const [type, listener] of Object.entries(listeners)) root.addEventListener(type, listener as EventListener);
    const sizes = new ResizeObserver(drawLinks);
    sizes.observe(root);
    const seen = new IntersectionObserver(([entry]) => {
      root.dataset.seen = entry.isIntersecting ? "on" : "";
    });
    seen.observe(root);
    return () => {
      for (const [type, listener] of Object.entries(listeners)) root.removeEventListener(type, listener as EventListener);
      sizes.disconnect();
      seen.disconnect();
      camera.destroy();
      controls.current = null;
      for (const part of parts) part.style.transform = "";
      moved.clear();
      root.style.backgroundSize = "";
      root.style.backgroundPosition = "";
      for (const name of ["tool", "selected", "seen"]) delete root.dataset[name];
    };
  }, []);

  /** Drops a new object in the middle of what is on screen, each one a little aside from the last. */
  const add = (kind: Added["kind"]) => {
    const root = world.current?.parentElement?.parentElement;
    const cam = controls.current?.get();
    if (!root || !cam) return;
    const box = root.getBoundingClientRect();
    const top = Math.max(0, -box.top);
    const bottom = Math.min(box.height, window.innerHeight - box.top);
    const aside = (added.length % 5) * 18;
    const id = `added-${added.length}`;
    setAdded([...added, { id, kind, x: (root.clientWidth / 2 - cam.x) / cam.z - 60 + aside, y: ((top + bottom) / 2 - cam.y) / cam.z - 50 + aside }]);
    setSelected(id);
    setTool("select");
  };

  const object = (id: string, label: string, content: ReactNode, className: string, style?: CSSProperties) => (
    <div key={id} className={`${css.object} ${className}`} data-object={id} data-on={selected === id ? "" : undefined} tabIndex={0} role="img" aria-label={label} style={style}>
      {content}
      {selected === id ? <i className={css.handles} /> : null}
    </div>
  );
  const pick = (id: Tool, sign: string) => (
    <button type="button" className={css.tool} aria-label={t.tools[id]} title={t.tools[id]} aria-pressed={tool === id} onClick={() => setTool(id)}>
      {sign}
    </button>
  );
  const drop = (id: Added["kind"], sign: string) => (
    <button type="button" className={css.tool} aria-label={t.tools[id]} title={t.tools[id]} onClick={() => add(id)}>
      {sign}
    </button>
  );

  return (
    <>
      <div className={css.board}>
        <div ref={world} className={css.world}>
          <svg ref={links} className={css.links} aria-hidden="true">
            {LINKS.map(({ from }) => (
              <path key={from} />
            ))}
          </svg>
          {object("dunes", t.dunes, <><span>{t.dunes}</span><i className={css.photo} /></>, `${css.frame} ${css.dunes}`)}
          {object("palette", t.palette, <><span>{t.palette}</span><i className={css.swatches} /></>, `${css.frame} ${css.palette}`)}
          {object("hero", t.hero, <><span>{t.hero}</span><i className={css.photo} /></>, `${css.frame} ${css.hero}`)}
          {object("due", t.due, t.due, `${css.sticky} ${css.due}`)}
          {object("empty", t.empty, t.empty, `${css.sticky} ${css.empty}`)}
          {added.map(({ id, kind, x, y }) => object(id, kind === "note" ? t.note : t.shape, kind === "note" ? t.note : null, kind === "note" ? `${css.sticky} ${css.added}` : css[kind], { left: x, top: y }))}
          <svg className={css.ink} aria-hidden="true">
            {strokes.map((d, i) => (
              <path key={i} d={d} />
            ))}
          </svg>
          {(["Ana", "Leo"] as const).map((name) => (
            <span key={name} className={css.cursor} data-who={name} aria-hidden="true">
              <svg viewBox="0 0 18 18">
                <path d="M1 1 L16 8 L9 10 L7 17 Z" />
              </svg>
              <b>{name}</b>
            </span>
          ))}
        </div>
      </div>
      <p className={css.hint}>{copy.canvasHint}</p>
      <div className={css.toolbar} role="group" aria-label={copy.canvasTools} data-chrome="tools">
        {pick("select", "↖")}
        {pick("hand", "✋")}
        {drop("rect", "▭")}
        {drop("ellipse", "◯")}
        {drop("note", "T")}
        {pick("pen", "✎")}
        <button type="button" className={css.tool} aria-label={copy.canvasFit} title={copy.canvasFit} onClick={() => controls.current?.fit()}>
          ▣
        </button>
      </div>
      <div className={css.zoom} data-chrome="">
        <button type="button" aria-label={copy.canvasZoomOut} onClick={() => controls.current?.zoomBy(0.8)}>
          −
        </button>
        <button type="button" aria-label={copy.canvasZoomReset} onClick={() => controls.current?.set(HOME, true)}>
          <span ref={level}>100%</span>
        </button>
        <button type="button" aria-label={copy.canvasZoomIn} onClick={() => controls.current?.zoomBy(1.25)}>
          +
        </button>
      </div>
    </>
  );
}
