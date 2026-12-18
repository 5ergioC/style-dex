"use client";

import { useEffect, useId, useMemo, useRef, useState, useSyncExternalStore, type KeyboardEvent } from "react";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { createMorpher, hasViewTransitions, MorphStyle, nameScope, TILES, tileGradient } from "../../view-transitions/morph";
import type { DemoProps } from "../types";
import css from "./demo.module.css";

type Copy = DemoProps["copy"]["viewTransitions"];
/** Tile ids double as copy keys for their names (indigo, lagoon, ...). */
const tileName = (t: Copy, id: string) => (t as Record<string, string>)[id];

type View = "grid" | "list";

/** Morph lengths in ms: normal, and the slow-motion switch that lets the reader follow each flight. */
const NORMAL = 480;
const SLOW = 1600;

/** Code shown as code: API names and CSS, the same in every language. */
const SAME_CODE = "document.startViewTransition(() => {\n  updateTheDOM();\n});";
const CROSS_CODE = "/* on both pages */\n@view-transition {\n  navigation: auto;\n}";
const NAMED_CODE = ".square {\n  view-transition-name: square;\n}";
const UNNAMED_CODE = ".square {\n  /* no view-transition-name */\n}";

const noSubscribe = () => () => undefined;
const crossDocument = () => "CSSViewTransitionRule" in window;

const SORTED = TILES.map((tile) => tile.id);
const tileById = (id: string) => TILES.find((tile) => tile.id === id)!;

/** A random order of the chips that differs from the current one. */
function shuffled(current: string[]) {
  let next = current;
  while (next.join() === current.join()) {
    next = [...current];
    for (let i = next.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [next[i], next[j]] = [next[j], next[i]];
    }
  }
  return next;
}

/**
 * View transitions, full screen. The first screen is a gradient gallery (the boxed sample's tiles, from
 * samples/view-transitions/morph.tsx) that morphs between grid and list, and whose cards open into a
 * full-bleed detail and fly back. Then: the four steps of a transition, a lab that shows what a name
 * changes, a list that reorders, and same-document versus cross-document transitions.
 *
 * Every change goes through document.startViewTransition (same-document). Names exist only while a morph
 * runs and are prefixed per instance, so they never clash with the site's `site-header` or `style-emblem`.
 * Without the API or under reduced motion the change is instant. No loops, nothing runs on its own.
 */
export function ViewTransitionsDemo({ name, copy }: DemoProps) {
  const t: Copy = copy.viewTransitions;
  const scope = nameScope("sdx-vtd", useId());
  const reduced = useReducedMotion();
  const supported = useSyncExternalStore(noSubscribe, hasViewTransitions, () => true);
  const crossSupported = useSyncExternalStore(noSubscribe, crossDocument, () => true);

  // One runner per area, so a morph in one area never cancels the clean-up of another.
  const galleryMorph = useMemo(createMorpher, []);
  const labMorph = useMemo(createMorpher, []);
  const chipMorph = useMemo(createMorpher, []);

  const [view, setView] = useState<View>("grid");
  const [openId, setOpenId] = useState<string | null>(null);
  const [galleryNaming, setGalleryNaming] = useState(false);
  const [slow, setSlow] = useState(false);

  const [labRight, setLabRight] = useState(false);
  const [labNamed, setLabNamed] = useState(true);
  const [labNaming, setLabNaming] = useState(false);

  const [order, setOrder] = useState(SORTED);
  const [chipNaming, setChipNaming] = useState(false);

  const cardRefs = useRef(new Map<string, HTMLButtonElement>());
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastOpened = useRef<string | null>(null);

  const n = {
    card: (id: string) => `${scope}-card-${id}`,
    thumb: (id: string) => `${scope}-thumb-${id}`,
    label: (id: string) => `${scope}-label-${id}`,
    chip: (id: string) => `${scope}-chip-${id}`,
    track: `${scope}-track`,
    square: `${scope}-square`,
  };

  // Focus follows the view: into the detail when it opens, back to its card when it closes.
  useEffect(() => {
    if (openId) {
      lastOpened.current = openId;
      closeRef.current?.focus({ preventScroll: true });
    } else if (lastOpened.current) {
      cardRefs.current.get(lastOpened.current)?.focus({ preventScroll: true });
      lastOpened.current = null;
    }
  }, [openId]);

  const galleryChange = (update: () => void) =>
    void galleryMorph({ name: () => setGalleryNaming(true), update, unname: () => setGalleryNaming(false) });

  const switchView = (next: View) => {
    if (next !== view) galleryChange(() => setView(next));
  };
  const open = (id: string) => galleryChange(() => setOpenId(id));
  const close = () => galleryChange(() => setOpenId(null));

  const onDetailKey = (event: KeyboardEvent) => {
    if (event.key === "Escape") {
      event.preventDefault();
      close();
    }
  };

  const moveSquare = () =>
    void labMorph({ name: () => setLabNaming(true), update: () => setLabRight((value) => !value), unname: () => setLabNaming(false) });

  const reorder = (next: (current: string[]) => string[]) =>
    void chipMorph({ name: () => setChipNaming(true), update: () => setOrder(next), unname: () => setChipNaming(false) });

  /** A card part's name while the gallery morphs, except for the card that is open (the detail has it). */
  const galleryName = (id: string, part: (id: string) => string) => (galleryNaming && openId !== id ? part(id) : undefined);
  const detailName = (part: (id: string) => string) => (galleryNaming && openId ? part(openId) : undefined);

  const opened = openId ? tileById(openId) : null;
  const note = reduced ? t.reduced : supported ? t.hint : t.unsupported;

  return (
    <div className={css.demo}>
      <MorphStyle
        boxes={[...SORTED.flatMap((id) => [n.card(id), n.thumb(id), n.chip(id)]), n.track, n.square]}
        texts={SORTED.map(n.label)}
        duration={slow ? SLOW : NORMAL}
      />

      <section className={css.show} aria-label={name}>
        <div className={css.intro}>
          <p className={css.eyebrow}>{name}</p>
          <h1 className={css.title}>{t.title}</h1>
          <p className={css.lead}>{t.lead}</p>

          <div className={css.controls}>
            <div className={css.segments} role="group" aria-label={t.layout}>
              {(["grid", "list"] as const).map((option) => (
                <button key={option} type="button" aria-pressed={view === option} onClick={() => switchView(option)}>
                  <span className={css.glyph} data-view={option} aria-hidden="true" />
                  {t[option]}
                </button>
              ))}
            </div>
            <label className={css.switch}>
              <input type="checkbox" checked={slow} onChange={(event) => setSlow(event.target.checked)} />
              <span>{t.slow}</span>
            </label>
          </div>
          <p className={css.note}>{note}</p>
        </div>

        <ul className={css.gallery} data-view={view} aria-label={t.gallery} inert={openId ? true : undefined}>
          {TILES.map((tile, i) => (
            <li key={tile.id}>
              <button
                type="button"
                className={css.card}
                ref={(node) => {
                  if (node) cardRefs.current.set(tile.id, node);
                  else cardRefs.current.delete(tile.id);
                }}
                style={{ viewTransitionName: galleryName(tile.id, n.card) }}
                onClick={() => open(tile.id)}
              >
                <span className={css.thumb} style={{ background: tileGradient(tile), viewTransitionName: galleryName(tile.id, n.thumb) }} />
                <span className={css.cardText}>
                  <span className={css.cardTitle} style={{ viewTransitionName: galleryName(tile.id, n.label) }}>
                    {tileName(t, tile.id)}
                  </span>
                  <span className={css.cardMeta}>
                    {String(i + 1).padStart(2, "0")} · {tile.from} → {tile.to}
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>

        {opened ? (
          <section className={css.detail} aria-labelledby={`${scope}-detail-title`} onKeyDown={onDetailKey}>
            <div className={css.detailFrame} style={{ viewTransitionName: detailName(n.card) }}>
              <div className={css.detailMedia} style={{ background: tileGradient(opened), viewTransitionName: detailName(n.thumb) }} />
              <div className={css.detailBody}>
                <p className={css.eyebrow}>
                  {t.detailEyebrow} · {String(TILES.indexOf(opened) + 1).padStart(2, "0")} / {String(TILES.length).padStart(2, "0")}
                </p>
                <h2 id={`${scope}-detail-title`} className={css.detailTitle}>
                  <span style={{ viewTransitionName: detailName(n.label) }}>{tileName(t, opened.id)}</span>
                </h2>
                <p className={css.detailText}>{t.detailBody}</p>
                <dl className={css.swatches}>
                  <dt>{t.colours}</dt>
                  {[opened.from, opened.to].map((hex) => (
                    <dd key={hex}>
                      <span style={{ background: hex }} aria-hidden="true" />
                      <code>{hex}</code>
                    </dd>
                  ))}
                  <dd>
                    <code>{opened.angle}°</code>
                  </dd>
                </dl>
                <button type="button" ref={closeRef} className={css.close} onClick={close}>
                  ← {t.close}
                </button>
              </div>
            </div>
          </section>
        ) : null}

        <p className={css.cue} aria-hidden="true">
          {copy.scroll} ↓
        </p>
      </section>

      <section className={css.band}>
        <h2 className={css.heading}>{t.stepsTitle}</h2>
        <ol className={css.steps}>
          {[t.step1, t.step2, t.step3, t.step4].map((step, i) => (
            <li key={i}>
              <span className={css.stepNumber} aria-hidden="true">
                {i + 1}
              </span>
              <p>{step}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className={css.band}>
        <div className={css.split}>
          <div className={css.copyBlock}>
            <h2 className={css.heading}>{t.labTitle}</h2>
            <p>{t.labBody}</p>
            <p className={css.small}>{t.labNote}</p>
          </div>
          <div className={css.panel}>
            <div className={css.track} data-right={labRight || undefined} style={{ viewTransitionName: labNaming ? n.track : undefined }}>
              <span className={css.slot} aria-hidden="true" />
              <span className={css.slot} aria-hidden="true" />
              <span
                className={css.square}
                aria-hidden="true"
                style={{ background: tileGradient(TILES[0]), viewTransitionName: labNaming && labNamed ? n.square : undefined }}
              />
            </div>
            <div className={css.panelControls}>
              <button type="button" className={css.primary} onClick={moveSquare}>
                {t.labMove}
              </button>
              <label className={css.switch}>
                <input type="checkbox" checked={labNamed} onChange={(event) => setLabNamed(event.target.checked)} />
                <span>{t.labNamed}</span>
              </label>
            </div>
            <pre className={css.code}>
              <code>{labNamed ? NAMED_CODE : UNNAMED_CODE}</code>
            </pre>
          </div>
        </div>
      </section>

      <section className={css.band}>
        <div className={css.split}>
          <div className={css.copyBlock}>
            <h2 className={css.heading}>{t.shuffleTitle}</h2>
            <p>{t.shuffleBody}</p>
          </div>
          <div className={css.panel}>
            <ul className={css.chips}>
              {order.map((id) => {
                const tile = tileById(id);
                return (
                  <li key={id} style={{ viewTransitionName: chipNaming ? n.chip(id) : undefined }}>
                    <span style={{ background: tileGradient(tile) }} aria-hidden="true" />
                    {tileName(t, id)}
                  </li>
                );
              })}
            </ul>
            <div className={css.panelControls}>
              <button type="button" className={css.primary} onClick={() => reorder(shuffled)}>
                {t.shuffle}
              </button>
              <button type="button" className={css.secondary} onClick={() => reorder(() => SORTED)} disabled={order.join() === SORTED.join()}>
                {t.sort}
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className={css.band}>
        <h2 className={css.heading}>{t.kindsTitle}</h2>
        <div className={css.kinds}>
          <article className={css.kind}>
            <h3>{t.sameTitle}</h3>
            <p>{t.sameBody}</p>
            <pre className={css.code}>
              <code>{SAME_CODE}</code>
            </pre>
            <p className={css.support}>
              {t.support}: <strong data-ok={supported || undefined}>{supported ? t.available : t.missing}</strong>
            </p>
          </article>
          <article className={css.kind}>
            <h3>{t.crossTitle}</h3>
            <p>{t.crossBody}</p>
            <pre className={css.code}>
              <code>{CROSS_CODE}</code>
            </pre>
            <p className={css.support}>
              {t.support}: <strong data-ok={crossSupported || undefined}>{crossSupported ? t.available : t.missing}</strong>
            </p>
          </article>
        </div>
        <p className={css.fallback}>{t.fallback}</p>
        <p className={css.end}>{t.end}</p>
      </section>
    </div>
  );
}
