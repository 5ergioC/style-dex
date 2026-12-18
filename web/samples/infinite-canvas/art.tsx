import { useRef, type CSSProperties, type PointerEvent as ReactPointerEvent, type RefObject } from "react";
import css from "./board.module.css";
import type { Rect } from "./camera";

/**
 * Infinite canvas drawing parts shared by the boxed sample and the full-screen demo: sticky notes,
 * curved connectors, the floating toolbar and the minimap. Both import these and ./board.module.css,
 * so the two read as one design and cannot drift apart.
 */

export { css as boardCss };

export type Tone = "yellow" | "blue" | "pink" | "green" | "paper";
export type Note = Rect & { id: string; tone: Tone; tilt?: number };
export type Link = readonly [from: string, to: string];

/** Absolute placement of a note in world pixels (the world layer is scaled by the camera). */
export const noteStyle = (note: Note): CSSProperties => ({
  left: note.x,
  top: note.y,
  width: note.w,
  height: note.h,
  rotate: note.tilt ? `${note.tilt}deg` : undefined,
});

/** A curve that leaves one note from the side facing the other and enters the other the same way. */
function connectorPath(a: Rect, b: Rect) {
  const ac = { x: a.x + a.w / 2, y: a.y + a.h / 2 };
  const bc = { x: b.x + b.w / 2, y: b.y + b.h / 2 };
  const dx = bc.x - ac.x;
  const dy = bc.y - ac.y;
  if (Math.abs(dx) * 0.75 >= Math.abs(dy)) {
    const side = Math.sign(dx) || 1;
    const start = { x: ac.x + (side * a.w) / 2, y: ac.y };
    const end = { x: bc.x - (side * b.w) / 2, y: bc.y };
    const bend = (end.x - start.x) / 2;
    return { start, end, d: `M${start.x} ${start.y} C${start.x + bend} ${start.y} ${end.x - bend} ${end.y} ${end.x} ${end.y}` };
  }
  const side = Math.sign(dy) || 1;
  const start = { x: ac.x, y: ac.y + (side * a.h) / 2 };
  const end = { x: bc.x, y: bc.y - (side * b.h) / 2 };
  const bend = (end.y - start.y) / 2;
  return { start, end, d: `M${start.x} ${start.y} C${start.x} ${start.y + bend} ${end.x} ${end.y - bend} ${end.x} ${end.y}` };
}

/** Connector lines in world pixels; a link touching `active` is drawn in the selection colour. */
export function Connectors({ rects, links, active }: { rects: Record<string, Rect>; links: readonly Link[]; active?: string | null }) {
  return (
    <svg className={css.links} aria-hidden="true" focusable="false">
      {links.map(([from, to]) => {
        const a = rects[from];
        const b = rects[to];
        if (!a || !b) return null;
        const { start, end, d } = connectorPath(a, b);
        return (
          <g key={`${from}-${to}`} data-active={active === from || active === to || undefined}>
            <path d={d} />
            <circle cx={start.x} cy={start.y} r={3.5} />
            <circle cx={end.x} cy={end.y} r={3.5} />
          </g>
        );
      })}
    </svg>
  );
}

type ToolbarLabels = { group?: string; zoomIn?: string; zoomOut?: string; reset?: string; fit?: string };

/**
 * The floating toolbar: zoom out, the zoom level (a button that resets to 100%), zoom in, fit.
 * `labelRef` receives the level element; the camera writes its text, so it never re-renders per frame.
 */
export function CanvasToolbar({
  labels,
  labelRef,
  onZoomOut,
  onZoomIn,
  onReset,
  onFit,
  fitText,
  className,
}: {
  labels: ToolbarLabels;
  labelRef: RefObject<HTMLSpanElement | null>;
  onZoomOut: () => void;
  onZoomIn: () => void;
  onReset: () => void;
  onFit: () => void;
  /** Visible word next to the fit icon (the demo shows it; the sample keeps the icon only). */
  fitText?: string;
  className?: string;
}) {
  return (
    <div className={[css.toolbar, className].filter(Boolean).join(" ")} role="group" aria-label={labels.group} data-chrome="">
      <button type="button" className={css.tool} onClick={onZoomOut} aria-label={labels.zoomOut}>
        <span aria-hidden="true">−</span>
      </button>
      <button type="button" className={css.level} onClick={onReset} aria-label={labels.reset}>
        <span ref={labelRef}>100%</span>
      </button>
      <button type="button" className={css.tool} onClick={onZoomIn} aria-label={labels.zoomIn}>
        <span aria-hidden="true">+</span>
      </button>
      <span className={css.divider} aria-hidden="true" />
      <button type="button" className={css.tool} data-wide={fitText ? "" : undefined} onClick={onFit} aria-label={fitText ? undefined : labels.fit}>
        <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true" focusable="false">
          <path d="M3 7V3h4M13 3h4v4M17 13v4h-4M7 17H3v-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        {fitText ? <span>{fitText}</span> : null}
      </button>
    </div>
  );
}

export type MinimapItem = { id: string; rect: Rect; tone: Tone | "part" | "frame" };

/**
 * Overview of the whole board with the visible window drawn on it. The camera positions `viewRef`.
 * Pressing or dragging on it moves the view there (`onPoint` gets world coordinates). Pointer only and
 * hidden from assistive technology: the toolbar, keys and Tab between notes cover the same ground.
 */
export function Minimap({
  bounds,
  items,
  viewRef,
  onPoint,
  className,
}: {
  bounds: Rect;
  items: MinimapItem[];
  viewRef: RefObject<HTMLDivElement | null>;
  onPoint: (wx: number, wy: number, dragging: boolean) => void;
  className?: string;
}) {
  const pressed = useRef(false);
  const toWorld = (event: ReactPointerEvent<HTMLDivElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    return {
      x: bounds.x + ((event.clientX - box.left) / box.width) * bounds.w,
      y: bounds.y + ((event.clientY - box.top) / box.height) * bounds.h,
    };
  };
  const percent = (rect: Rect): CSSProperties => ({
    left: `${((rect.x - bounds.x) / bounds.w) * 100}%`,
    top: `${((rect.y - bounds.y) / bounds.h) * 100}%`,
    width: `${(rect.w / bounds.w) * 100}%`,
    height: `${(rect.h / bounds.h) * 100}%`,
  });

  return (
    <div
      className={[css.minimap, className].filter(Boolean).join(" ")}
      style={{ aspectRatio: `${bounds.w} / ${bounds.h}` }}
      data-chrome=""
      aria-hidden="true"
      onPointerDown={(event) => {
        if (event.pointerType === "mouse" && event.button !== 0) return;
        pressed.current = true;
        event.currentTarget.setPointerCapture(event.pointerId);
        const point = toWorld(event);
        onPoint(point.x, point.y, false);
      }}
      onPointerMove={(event) => {
        if (!pressed.current) return;
        const point = toWorld(event);
        onPoint(point.x, point.y, true);
      }}
      onPointerUp={() => void (pressed.current = false)}
      onPointerCancel={() => void (pressed.current = false)}
    >
      {items.map((item) => (
        <span key={item.id} className={css.mapItem} data-tone={item.tone} style={percent(item.rect)} />
      ))}
      <div ref={viewRef} className={css.mapView} />
    </div>
  );
}
