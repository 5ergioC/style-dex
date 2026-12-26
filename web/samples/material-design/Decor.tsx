"use client";

import { useEffect, useRef, useState } from "react";
import type { SampleCopy } from "../Template";
import { wordsFor } from "../words";
import css from "./decor.module.css";
import { mail, type Folder } from "./words";

/** Surfaces that answer a press with an ink ripple, as in the 2014 spec. */
const PRESSABLE = '[data-part="button"], [data-part="card"], [data-part="specimen"], [data-part="field"], [data-ink]';
const MAIN: Folder[] = ["inbox", "starred", "sent", "drafts"];
const LABELS: Folder[] = ["travel", "receipts"];

/** Ink from the exact touch point until it covers the surface, then it fades. None under reduced motion. */
function useRipples(anchor: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const root = anchor.current?.parentElement;
    if (!root) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

    const onPointerDown = (event: PointerEvent) => {
      if (reduce.matches || event.button !== 0) return;
      const target = (event.target as Element | null)?.closest<HTMLElement>(PRESSABLE);
      if (!target || !root.contains(target)) return;
      // Clicks inside the text field focus it; the field card keeps its ripple for the label and helper.
      if ((event.target as Element).closest('[data-part="input"]')) return;

      const box = target.getBoundingClientRect();
      const x = event.clientX - box.left;
      const y = event.clientY - box.top;
      // Radius to the farthest corner, so the ink always ends covering the whole surface.
      const radius = Math.hypot(Math.max(x, box.width - x), Math.max(y, box.height - y));

      const ink = document.createElement("span");
      ink.className = css.ripple;
      ink.setAttribute("aria-hidden", "true");
      ink.style.left = `${x - radius}px`;
      ink.style.top = `${y - radius}px`;
      ink.style.width = ink.style.height = `${radius * 2}px`;
      ink.addEventListener("animationend", () => ink.remove(), { once: true });
      target.append(ink);
    };

    root.addEventListener("pointerdown", onPointerDown);
    return () => {
      root.removeEventListener("pointerdown", onPointerDown);
      root.querySelectorAll(`.${css.ripple}`).forEach((ink) => ink.remove());
    };
  }, [anchor]);
}

/**
 * Material Design sample: the mail client around the trip card. Folders filter the list, a press on a
 * conversation archives it, the snackbar brings it back, and the floating button starts a message.
 */
export function MaterialMailDecor({ locale = "en" }: { copy: SampleCopy; locale?: string }) {
  const words = wordsFor(mail, locale);
  const bar = useRef<HTMLElement>(null);
  const [folder, setFolder] = useState<Folder>("inbox");
  /** Ids in the order they were archived; the snackbar undoes the last one. One is archived already, as in the photo. */
  const [archived, setArchived] = useState<string[]>(["bike"]);
  const [snack, setSnack] = useState(true);
  const [flipped, setFlipped] = useState(false);
  const [query, setQuery] = useState("");
  useRipples(bar);

  const shown = words.mails.filter(
    (item) =>
      item.in.includes(folder) &&
      !archived.includes(item.id) &&
      `${item.from} ${item.subject}`.toLowerCase().includes(query.trim().toLowerCase()),
  );
  const compose = () => bar.current?.parentElement?.querySelector<HTMLInputElement>('[data-part="input"]')?.focus();
  const tab = (id: Folder) => (
    <button key={id} type="button" data-ink="" aria-current={id === folder ? "true" : undefined} onClick={() => setFolder(id)}>
      {words.folders[id]}
    </button>
  );

  return (
    <>
      <header ref={bar} className={css.bar}>
        <button type="button" className={css.burger} aria-label={words.menu} onClick={() => setFlipped((now) => !now)}>
          <i />
          <i />
          <i />
        </button>
        <b>{words.folders[folder]}</b>
        <input
          className={css.search}
          type="search"
          placeholder={words.search}
          aria-label={words.search}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <span className={css.avatar} aria-hidden="true">
          M
        </span>
      </header>
      <nav className={css.drawer} data-flipped={flipped || undefined} aria-label={words.labels}>
        {MAIN.map(tab)}
        <hr />
        <p>{words.labels}</p>
        {LABELS.map(tab)}
      </nav>
      <div className={css.list}>
        {shown.map((item) => (
          <button
            key={item.id}
            type="button"
            data-ink=""
            className={css.row}
            data-pressed={item.id === "tomas" || undefined}
            title={words.archive}
            onClick={() => {
              setArchived((now) => [...now, item.id]);
              setSnack(true);
            }}
          >
            <i style={{ background: item.tint }} aria-hidden="true">
              {item.from[0]}
            </i>
            <span>
              <b>{item.from}</b>
              {item.subject}
            </span>
            <time>{item.time}</time>
          </button>
        ))}
        {shown.length === 0 ? <p className={css.empty}>{words.empty}</p> : null}
      </div>
      <div className={css.floor}>
        <p className={css.snack} role="status" data-gone={!snack || undefined}>
          {words.archived}
          <button
            type="button"
            onClick={() => {
              setArchived((now) => now.slice(0, -1));
              setSnack(false);
            }}
          >
            {words.undo}
          </button>
        </p>
        <button type="button" className={css.fab} data-ink="" aria-label={words.compose} onClick={compose}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 4v16M4 12h16" stroke="currentColor" strokeWidth="2.4" />
          </svg>
        </button>
      </div>
    </>
  );
}
