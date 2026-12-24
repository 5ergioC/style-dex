"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { SampleCopy } from "../Template";
import { boardCss, CanvasToolbar, Connectors, Minimap, noteStyle, type Link, type MinimapItem, type Note, type Tone } from "./art";
import { attachCamera, paintCamera, unionRects, type Camera, type CameraControls, type Rect } from "./camera";
import css from "./decor.module.css";


/** Template parts that sit on the board and move with the camera. */
const PARTS = ['[data-part="hero"]', '[data-part="grid"]'];
/** Presses on these never start a pan: they hold text, form fields and controls. */
const NO_PAN = "button, input, a, label, [data-part='hero'], [data-part='card'], [data-part='specimen'], [data-part='field'], [data-chrome]";
const HOME: Camera = { x: 0, y: 0, z: 1 };

/**
 * Notes placed by the centre of the sample box at 100% (fractions of its width and height), so they land in
 * the same spots at any sample size. Four sit outside the first view: the connectors running off the edge and
 * the minimap say there is more board, and Fit or a drag shows it.
 */
const SAMPLE_NOTES: { id: string; cx: number; cy: number; tone: Tone; tilt?: number; size?: number }[] = [
  { id: "a", cx: 0.68, cy: 0.16, tone: "yellow", tilt: -3 },
  { id: "b", cx: 0.86, cy: 0.3, tone: "blue" },
  { id: "c", cx: 0.73, cy: 0.47, tone: "pink", tilt: 4 },
  { id: "d", cx: 1.14, cy: 0.18, tone: "green", tilt: -2 },
  { id: "e", cx: 1.32, cy: 0.46, tone: "paper", size: 1.25 },
  { id: "f", cx: 1.2, cy: 0.86, tone: "yellow", tilt: 3 },
  { id: "g", cx: 0.62, cy: 1.22, tone: "blue", tilt: -1 },
];
const SAMPLE_LINKS: Link[] = [
  ["a", "b"],
  ["b", "c"],
  ["b", "d"],
  ["d", "e"],
  ["e", "f"],
  ["c", "g"],
];
const SELECTED = "b";

type Layout = { width: number; height: number; parts: Rect[] };

/**
 * Infinite canvas sample decor: the whole sample is a board. The template's hero and grid sit on it with
 * sticky notes, connectors and a dot grid, and all of them pan (drag the empty board) and zoom
 * (Ctrl/⌘ + wheel, pinch, or the floating toolbar) through one camera shared with the full-screen demo
 * (./camera.ts). A minimap shows the board and the visible window. Plain wheel and vertical swipes still
 * scroll the page. Under reduced motion the camera jumps instead of gliding and never coasts.
 */
export function InfiniteCanvasSampleDecor({ copy }: { copy: SampleCopy }) {
  const hint = useRef<HTMLParagraphElement>(null);
  const world = useRef<HTMLDivElement>(null);
  const level = useRef<HTMLSpanElement>(null);
  const mapView = useRef<HTMLDivElement>(null);
  const controls = useRef<CameraControls | null>(null);
  const [layout, setLayout] = useState<Layout>({ width: 0, height: 0, parts: [] });

  const notes = useMemo<Note[]>(() => {
    if (!layout.width) return [];
    const side = Math.min(132, Math.max(64, layout.width * 0.15));
    return SAMPLE_NOTES.map(({ id, cx, cy, tone, tilt, size = 1 }) => {
      const w = side * size;
      const h = side * 0.92 * (size > 1 ? 0.8 : 1);
      return { id, tone, tilt, w, h, x: cx * layout.width - w / 2, y: cy * layout.height - h / 2 };
    });
  }, [layout.width, layout.height]);

  const rects = useMemo(() => Object.fromEntries(notes.map((note) => [note.id, note])), [notes]);
  const bounds = useMemo(() => unionRects([...layout.parts, ...notes], 16), [layout.parts, notes]);
  const mapItems = useMemo<MinimapItem[]>(
    () => [...layout.parts.map((rect, i) => ({ id: `part-${i}`, rect, tone: "part" as const })), ...notes.map((note) => ({ id: note.id, rect: note, tone: note.tone }))],
    [layout.parts, notes],
  );

  // Latest values for the camera callbacks, which are created once.
  const live = useRef({ bounds, parts: layout.parts });
  live.current = { bounds, parts: layout.parts };

  // Measure the sample box and the template parts' untransformed layout (offsets ignore transforms).
  useEffect(() => {
    const root = hint.current?.parentElement;
    if (!root) return;
    const measure = () => {
      const parts = PARTS.map((selector) => root.querySelector<HTMLElement>(`:scope > ${selector}`))
        .filter((part): part is HTMLElement => Boolean(part))
        .map((part) => ({ x: part.offsetLeft, y: part.offsetTop, w: part.offsetWidth, h: part.offsetHeight }));
      setLayout({ width: root.clientWidth, height: root.clientHeight, parts });
    };
    const observer = new ResizeObserver(measure);
    observer.observe(root);
    measure();
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const root = hint.current?.parentElement;
    if (!root) return;
    const partNodes = PARTS.map((selector) => root.querySelector<HTMLElement>(`:scope > ${selector}`)).filter((part): part is HTMLElement => Boolean(part));

    const camera = attachCamera({
      viewport: root,
      canPan: (target) => !target.closest(NO_PAN),
      keyTarget: root.querySelector<HTMLElement>(`.${boardCss.toolbar}`),
      bounds: () => live.current.bounds,
      fitArea: () => ({ x: 20, y: 20, w: Math.max(1, root.clientWidth - 40), h: Math.max(1, root.clientHeight - 76) }),
      reduced: () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
      initial: HOME,
      onChange: (cam, view) => {
        paintCamera({ world: world.current, grid: root, label: level.current, minimapView: mapView.current, zoomState: root }, cam, view, live.current.bounds);
        // The template parts keep their layout and get the camera as a transform: a part laid out at
        // (L, T) must land on cam + z × (L, T), so it shifts by cam + (z − 1) × (L, T) and scales from its corner.
        const identity = cam.x === 0 && cam.y === 0 && cam.z === 1;
        partNodes.forEach((part, i) => {
          const at = live.current.parts[i];
          if (identity || !at) {
            part.style.transform = "";
            return;
          }
          part.style.transformOrigin = "0 0";
          part.style.transform = `translate(${cam.x + (cam.z - 1) * at.x}px, ${cam.y + (cam.z - 1) * at.y}px) scale(${cam.z})`;
        });
      },
    });
    controls.current = camera;
    return () => {
      camera.destroy();
      controls.current = null;
      partNodes.forEach((part) => {
        part.style.transform = "";
        part.style.transformOrigin = "";
      });
      root.style.backgroundSize = "";
      root.style.backgroundPosition = "";
      delete root.dataset.zoom;
    };
  }, []);

  // Notes and parts were re-measured: repaint the minimap window and the parts at the current camera.
  useEffect(() => controls.current?.refresh(), [bounds]);

  return (
    <>
      <p ref={hint} className={css.hint}>
        {copy.canvasHint}
      </p>
      <div className={css.board} aria-hidden="true">
        <div ref={world} className={boardCss.world}>
          <Connectors rects={rects} links={SAMPLE_LINKS} active={SELECTED} />
          {notes.map((note) => (
            <span key={note.id} className={boardCss.note} data-tone={note.tone} data-selected={note.id === SELECTED || undefined} style={noteStyle(note)}>
              <span className={boardCss.lines}>
                <i />
                <i />
                <i />
              </span>
            </span>
          ))}
        </div>
      </div>
      <CanvasToolbar
        className={css.toolbar}
        labelRef={level}
        labels={{ group: copy.canvasTools, zoomIn: copy.canvasZoomIn, zoomOut: copy.canvasZoomOut, reset: copy.canvasZoomReset, fit: copy.canvasFit }}
        onZoomOut={() => controls.current?.zoomBy(0.8)}
        onZoomIn={() => controls.current?.zoomBy(1.25)}
        onReset={() => controls.current?.set(HOME, true)}
        onFit={() => controls.current?.fit()}
      />
      {notes.length ? (
        <Minimap className={css.minimap} bounds={bounds} items={mapItems} viewRef={mapView} onPoint={(wx, wy, dragging) => controls.current?.lookAt(wx, wy, !dragging)} />
      ) : null}
    </>
  );
}
