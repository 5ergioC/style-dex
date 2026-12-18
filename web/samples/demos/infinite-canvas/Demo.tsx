"use client";

import { useEffect, useId, useMemo, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { boardCss, CanvasToolbar, Connectors, Minimap, noteStyle, type MinimapItem } from "../../infinite-canvas/art";
import { attachCamera, centreOn, fitRect, gridStep, paintCamera, unionRects, zoomLabel, type Camera, type CameraControls, type Rect } from "../../infinite-canvas/camera";
import type { DemoProps } from "../types";
import { FRAMES, HOME_RECT, LINKS, MINI_LINKS, MINI_NOTES, NOTES, type DemoNote, type NoteId } from "./board";
import css from "./demo.module.css";

type CanvasCopy = DemoProps["copy"]["infiniteCanvas"];

/** Presses on these never start a pan. */
const NO_PAN = "[data-chrome], [data-note], a, button, input, label";
const reducedNow = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const WIDE = 768;

/**
 * The part of the board the title card does not cover: to its right on wide screens, below it on
 * narrow ones (less the toolbar strip at the bottom). Home view and "bring a note into view" use it.
 */
function openArea(viewport: HTMLElement, card: HTMLElement | null): Rect {
  const w = viewport.clientWidth;
  const h = viewport.clientHeight;
  const full: Rect = { x: 24, y: 64, w: Math.max(1, w - 48), h: Math.max(1, h - 64 - 88) };
  if (!card) return full;
  const view = viewport.getBoundingClientRect();
  const box = card.getBoundingClientRect();
  const area: Rect =
    w >= WIDE
      ? { x: box.right - view.left + 24, y: 56, w: w - (box.right - view.left) - 48, h: h - 56 - 96 }
      : { x: 16, y: box.bottom - view.top + 12, w: w - 32, h: h - (box.bottom - view.top) - 12 - 84 };
  return area.w > 160 && area.h > 140 ? area : full;
}

/** First view: the input frame and the hub at a readable zoom (at least 80% wide, 70% narrow). */
function homeCamera(viewport: HTMLElement, card: HTMLElement | null): Camera {
  const area = openArea(viewport, card);
  const wide = viewport.clientWidth >= WIDE;
  const z = Math.max(fitRect(HOME_RECT, area, 1).z, wide ? 0.8 : 0.7);
  const hub = NOTES.find((note) => note.id === "hub")!;
  const focus = wide ? { x: HOME_RECT.x + HOME_RECT.w / 2, y: HOME_RECT.y + HOME_RECT.h / 2 } : { x: hub.x + hub.w / 2, y: hub.y + hub.h / 2 };
  return centreOn(focus.x, focus.y, z, area);
}

/**
 * Infinite canvas, full screen. The first screen is the board: frames, sticky notes and connectors on a
 * dot grid, panned by dragging, zoomed with Ctrl/⌘ + wheel, pinch, keys or the floating toolbar, with a
 * minimap and a fit button. Notes can be dragged, focused with Tab, and collapse to titles when zoomed out.
 * The camera, toolbar, minimap, notes and connectors are the same code as the boxed sample
 * (samples/infinite-canvas). Further screens explain the camera with a small live board and list the inputs.
 */
export function InfiniteCanvasDemo({ name, copy }: DemoProps) {
  const t: CanvasCopy = copy.infiniteCanvas;
  const reduced = useReducedMotion();
  const keysId = useId();

  const board = useRef<HTMLElement>(null);
  const world = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const level = useRef<HTMLSpanElement>(null);
  const mapView = useRef<HTMLDivElement>(null);
  const controls = useRef<CameraControls | null>(null);
  const drag = useRef<{ id: NoteId; pointer: number; startX: number; startY: number; from: Rect; moved: boolean } | null>(null);

  const [positions, setPositions] = useState<Partial<Record<NoteId, { x: number; y: number }>>>({});
  const [selected, setSelected] = useState<NoteId | null>("hub");
  const [dragging, setDragging] = useState<NoteId | null>(null);

  const notes = useMemo<DemoNote[]>(() => NOTES.map((note) => ({ ...note, ...positions[note.id] })), [positions]);
  const rects = useMemo(() => Object.fromEntries(notes.map((note) => [note.id, note])), [notes]);
  const bounds = useMemo(() => unionRects([...FRAMES, ...notes], 80), [notes]);
  const mapItems = useMemo<MinimapItem[]>(
    () => [...FRAMES.map((frame) => ({ id: frame.key, rect: frame, tone: "frame" as const })), ...notes.map((note) => ({ id: note.id, rect: note, tone: note.tone }))],
    [notes],
  );

  const live = useRef({ bounds });
  live.current = { bounds };

  useEffect(() => {
    const viewport = board.current;
    if (!viewport) return;
    const camera = attachCamera({
      viewport,
      canPan: (target) => !target.closest(NO_PAN),
      keyTarget: viewport,
      bounds: () => live.current.bounds,
      fitArea: () => ({ x: 32, y: 72, w: Math.max(1, viewport.clientWidth - 64), h: Math.max(1, viewport.clientHeight - 72 - 96) }),
      reduced: reducedNow,
      onChange: (cam, view) => paintCamera({ world: world.current, grid: viewport, label: level.current, minimapView: mapView.current, zoomState: viewport }, cam, view, live.current.bounds),
    });
    camera.set(homeCamera(viewport, card.current));
    controls.current = camera;
    return () => {
      camera.destroy();
      controls.current = null;
    };
  }, []);

  // A dragged note changes the bounds: move the minimap window to match.
  useEffect(() => controls.current?.refresh(), [bounds]);

  const onNoteDown = (event: ReactPointerEvent<HTMLElement>, note: DemoNote) => {
    setSelected(note.id);
    if (event.pointerType === "mouse" && event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    drag.current = { id: note.id, pointer: event.pointerId, startX: event.clientX, startY: event.clientY, from: note, moved: false };
  };
  const onNoteMove = (event: ReactPointerEvent<HTMLElement>) => {
    const current = drag.current;
    if (!current || current.pointer !== event.pointerId) return;
    const dx = event.clientX - current.startX;
    const dy = event.clientY - current.startY;
    if (!current.moved && Math.hypot(dx, dy) < 4) return;
    if (!current.moved) setDragging(current.id);
    current.moved = true;
    const z = controls.current?.get().z ?? 1;
    setPositions((previous) => ({ ...previous, [current.id]: { x: current.from.x + dx / z, y: current.from.y + dy / z } }));
  };
  const onNoteUp = (event: ReactPointerEvent<HTMLElement>) => {
    if (drag.current?.pointer !== event.pointerId) return;
    drag.current = null;
    setDragging(null);
  };

  const noteTitle = (id: NoteId) => (id === "hub" ? name : t[`${id}Title`]);
  const noteBody = (id: NoteId) => (id === "hub" ? t.hubBody : t[`${id}Body`]);

  return (
    <div className={css.demo}>
      <section ref={board} className={`${css.board} ${boardCss.grid}`} tabIndex={0} aria-label={t.boardLabel} aria-describedby={keysId}>
        <div ref={world} className={boardCss.world}>
          {FRAMES.map((frame) => (
            <div key={frame.key} className={boardCss.frame} style={{ left: frame.x, top: frame.y, width: frame.w, height: frame.h }}>
              <p className={boardCss.frameLabel}>{t[frame.key]}</p>
            </div>
          ))}
          <Connectors rects={rects} links={LINKS} active={selected} />
          {notes.map((note) => (
            <article
              key={note.id}
              className={`${boardCss.note} ${css.note}`}
              data-note=""
              data-tone={note.tone}
              data-kind={note.id === "hub" ? "hub" : note.id === "fine" ? "fine" : undefined}
              data-selected={selected === note.id || undefined}
              data-dragging={dragging === note.id || undefined}
              style={noteStyle(note)}
              tabIndex={0}
              aria-label={noteTitle(note.id)}
              onPointerDown={(event) => onNoteDown(event, note)}
              onPointerMove={onNoteMove}
              onPointerUp={onNoteUp}
              onPointerCancel={onNoteUp}
              onFocus={(event) => {
                setSelected(note.id);
                if (event.currentTarget.matches(":focus-visible") && board.current) controls.current?.reveal(note, openArea(board.current, card.current));
              }}
            >
              <p className={boardCss.noteTitle}>{noteTitle(note.id)}</p>
              <p className={boardCss.noteBody}>{noteBody(note.id)}</p>
            </article>
          ))}
        </div>

        <div ref={card} className={css.intro} data-chrome="">
          <p className={css.eyebrow}>{name}</p>
          <h1 className={css.title}>{t.title}</h1>
          <p className={css.lead}>{t.lead}</p>
          <p className={css.hint} id={keysId}>
            {t.keys}
          </p>
          <p className={`${css.hint} ${css.touchOnly}`}>{t.touchHint}</p>
          {reduced ? <p className={css.reduced}>{t.reducedNote}</p> : null}
          <p className={css.cue} aria-hidden="true">
            {copy.scroll} ↓
          </p>
        </div>

        <CanvasToolbar
          className={css.toolbar}
          labelRef={level}
          labels={{ group: t.tools, zoomIn: t.zoomIn, zoomOut: t.zoomOut, reset: t.zoomReset }}
          fitText={t.fit}
          onZoomOut={() => controls.current?.zoomBy(0.8)}
          onZoomIn={() => controls.current?.zoomBy(1.25)}
          onReset={() => controls.current?.zoomTo(1)}
          onFit={() => controls.current?.fit()}
        />
        <Minimap className={css.minimap} bounds={bounds} items={mapItems} viewRef={mapView} onPoint={(wx, wy, moving) => controls.current?.lookAt(wx, wy, !moving)} />
      </section>

      <section className={`${css.explain} ${boardCss.grid}`}>
        <div className={css.text}>
          <h2>{t.cameraTitle}</h2>
          <p>{t.cameraBody}</p>
          <h3>{t.gridHowTitle}</h3>
          <p>{t.gridHowBody}</p>
          <h3>{t.pointTitle}</h3>
          <p>{t.pointBody}</p>
        </div>
        <MiniBoard t={t} />
      </section>

      <section className={`${css.ways} ${boardCss.grid}`}>
        <h2>{t.waysTitle}</h2>
        <div className={css.cards}>
          {(["wheel", "keyboard", "limits", "lodHow", "touchHow"] as const).map((key, i) => (
            <article key={key} className={`${boardCss.note} ${css.card}`} data-tone={(["yellow", "paper", "pink", "blue", "green"] as const)[i]}>
              <h3 className={boardCss.noteTitle}>{t[`${key}Title`]}</h3>
              <p className={boardCss.noteBody}>{t[`${key}Body`]}</p>
            </article>
          ))}
        </div>
        <p className={css.end}>{t.end}</p>
      </section>
    </div>
  );
}

const MINI_BOUNDS = unionRects(MINI_NOTES, 40);
type MiniId = "pan" | "zoom" | "grid";

/**
 * Second screen: a small board on the same camera, with the camera's numbers written out live: the world
 * transform, the grid tile and the zoom. A slider is a keyboard and touch path to zoom.
 */
function MiniBoard({ t }: { t: CanvasCopy }) {
  const viewport = useRef<HTMLDivElement>(null);
  const world = useRef<HTMLDivElement>(null);
  const transformOut = useRef<HTMLElement>(null);
  const gridOut = useRef<HTMLElement>(null);
  const zoomOut = useRef<HTMLOutputElement>(null);
  const slider = useRef<HTMLInputElement>(null);
  const controls = useRef<CameraControls | null>(null);
  const sliderId = useId();
  const rects = useMemo(() => Object.fromEntries(MINI_NOTES.map((note) => [note.id, note])), []);

  useEffect(() => {
    const node = viewport.current;
    if (!node) return;
    const camera = attachCamera({
      viewport: node,
      canPan: () => true,
      keyTarget: node,
      bounds: () => MINI_BOUNDS,
      reduced: reducedNow,
      onChange: (cam, view) => {
        paintCamera({ world: world.current, grid: node, zoomState: node }, cam, view, MINI_BOUNDS);
        if (transformOut.current) transformOut.current.textContent = `translate(${Math.round(cam.x)}px, ${Math.round(cam.y)}px) scale(${cam.z.toFixed(2)})`;
        if (gridOut.current) gridOut.current.textContent = `${gridStep(cam.z).toFixed(1)} px`;
        if (zoomOut.current) zoomOut.current.textContent = zoomLabel(cam.z);
        if (slider.current) slider.current.value = String(Math.round(cam.z * 100));
      },
    });
    camera.set(fitRect(MINI_BOUNDS, { x: 16, y: 16, w: node.clientWidth - 32, h: node.clientHeight - 32 }, 1));
    controls.current = camera;
    return () => {
      camera.destroy();
      controls.current = null;
    };
  }, []);

  return (
    <figure className={css.mini}>
      <div ref={viewport} className={`${css.miniBoard} ${boardCss.grid}`} tabIndex={0} role="group" aria-label={t.miniLabel}>
        <div ref={world} className={boardCss.world} aria-hidden="true">
          <Connectors rects={rects} links={MINI_LINKS} />
          {MINI_NOTES.map((note) => (
            <div key={note.id} className={boardCss.note} data-tone={note.tone} style={noteStyle(note)}>
              <p className={boardCss.noteTitle}>{t[`${note.id as MiniId}Title`]}</p>
              <span className={boardCss.lines}>
                <i />
                <i />
              </span>
            </div>
          ))}
        </div>
      </div>
      <figcaption className={css.readout}>
        <p className={css.try}>{t.miniTry}</p>
        <dl>
          <div>
            <dt>{t.readTransform}</dt>
            <dd>
              <code ref={transformOut} />
            </dd>
          </div>
          <div>
            <dt>{t.readGrid}</dt>
            <dd>
              <code ref={gridOut} />
            </dd>
          </div>
        </dl>
        <label className={css.slider} htmlFor={sliderId}>
          <span>
            {t.readZoom} <output ref={zoomOut} htmlFor={sliderId} />
          </span>
          <input
            ref={slider}
            id={sliderId}
            type="range"
            min={10}
            max={400}
            step={1}
            defaultValue={100}
            onInput={(event) => controls.current?.zoomTo(Number(event.currentTarget.value) / 100, false)}
          />
        </label>
      </figcaption>
    </figure>
  );
}
