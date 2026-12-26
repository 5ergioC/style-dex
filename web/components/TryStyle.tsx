"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { siteClassFor } from "@/samples/registry";

const STORAGE_KEY = "styledex-try";

type Labels = { label: string; undo: string; undoHere: string; applied: string; removed: string };
type TryState = { active: string | null; undoLabel: string; apply: (slug: string) => void; undo: () => void };
const TryContext = createContext<TryState>({ active: null, undoLabel: "", apply: () => {}, undo: () => {} });

const NAME_ID = "try-bar-name";
const NOTE_ID = "try-note";

const readStored = (): string | null => {
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
};

const writeStored = (slug: string | null) => {
  try {
    if (slug) window.localStorage.setItem(STORAGE_KEY, slug);
    else window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    /* storage unavailable: the choice just won't persist */
  }
};

/**
 * Applies a style's tokens to <body> so the whole site takes that style, and shows a bar at the top of every
 * page to remove it. The bar is always in the HTML; globals.css shows it while <body> has data-trying.
 */
export function TryStyleProvider({ names, labels, children }: { names: Record<string, string>; labels: Labels; children: ReactNode }) {
  const [active, setActive] = useState<string | null>(null);
  /** Spoken after the visitor applies or removes a style, not on every page load. */
  const [spoken, setSpoken] = useState("");

  useEffect(() => {
    const stored = readStored();
    if (stored && siteClassFor(stored)) setActive(stored);
  }, []);

  useEffect(() => {
    const className = active ? siteClassFor(active) : undefined;
    if (!className) return;
    document.body.classList.add(className);
    document.body.dataset.trying = active!;
    return () => {
      document.body.classList.remove(className);
      delete document.body.dataset.trying;
    };
  }, [active]);

  // A returning visitor's tried style is applied by this inline script before the first paint (as the
  // theme is), so the page neither flashes the default look nor moves down when the bar's name arrives.
  const prePaint = useMemo(() => {
    const skins = Object.fromEntries(
      Object.entries(names).flatMap(([slug, name]) => {
        const className = siteClassFor(slug);
        return className ? [[slug, [className, name]]] : [];
      }),
    );
    return `try{var c=${JSON.stringify(skins).replace(/</g, "\\u003c")},s=localStorage.getItem(${JSON.stringify(STORAGE_KEY)});if(s&&c[s]){document.body.classList.add(c[s][0]);document.body.dataset.trying=s;document.getElementById(${JSON.stringify(NAME_ID)}).textContent=c[s][1]}}catch(e){}`;
  }, [names]);

  const apply = useCallback(
    (slug: string) => {
      if (!siteClassFor(slug)) return;
      setActive(slug);
      writeStored(slug);
      setSpoken(labels.applied.replace("{name}", names[slug] ?? slug));
    },
    [labels, names],
  );

  const undo = useCallback(() => {
    setActive(null);
    writeStored(null);
    setSpoken(labels.removed);
  }, [labels]);

  // The bar's button disappears with the bar, so keyboard focus moves on to the page content.
  const undoFromBar = () => {
    undo();
    document.getElementById("main")?.focus({ preventScroll: true });
  };

  const value = useMemo(() => ({ active, undoLabel: labels.undoHere, apply, undo }), [active, labels, apply, undo]);

  return (
    <TryContext.Provider value={value}>
      <div className="try-bar">
        <p>
          {labels.label} <strong id={NAME_ID} suppressHydrationWarning>{active ? (names[active] ?? active) : ""}</strong>
        </p>
        <button type="button" onClick={undoFromBar}>
          {labels.undo}
        </button>
      </div>
      <script dangerouslySetInnerHTML={{ __html: prePaint }} />
      <p className="visually-hidden" role="status">
        {spoken}
      </p>
      {children}
    </TryContext.Provider>
  );
}

/** Slug of the style currently tried on the whole site, or null. */
export const useTriedStyle = (): string | null => useContext(TryContext).active;

/** Says what trying a style changes, because the site takes its tokens and not its layout or effects. */
export function TryNote({ slug, children }: { slug: string; children: ReactNode }) {
  if (!siteClassFor(slug)) return null;
  return (
    <p id={NOTE_ID} className="small">
      {children}
    </p>
  );
}

/** Applies the style, or removes it when it is the one being tried; the label says which. */
export function TryButton({ slug, label }: { slug: string; label: string }) {
  const { active, undoLabel, apply, undo } = useContext(TryContext);
  if (!siteClassFor(slug)) return null;
  const tried = active === slug;
  return (
    <button type="button" className="btn btn-ghost" aria-describedby={NOTE_ID} onClick={() => (tried ? undo() : apply(slug))}>
      {tried ? undoLabel : label}
    </button>
  );
}
