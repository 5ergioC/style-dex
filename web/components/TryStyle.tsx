"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { siteClassFor } from "@/samples/registry";

const STORAGE_KEY = "styledex-try";

type TryState = { active: string | null; apply: (slug: string) => void; undo: () => void };
const TryContext = createContext<TryState>({ active: null, apply: () => {}, undo: () => {} });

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

type Labels = { active: string; undo: string; note: string };

/** Applies a style's tokens to <body> so the whole site takes that style. Undo restores the shell. */
export function TryStyleProvider({ names, labels, children }: { names: Record<string, string>; labels: Labels; children: ReactNode }) {
  const [active, setActive] = useState<string | null>(null);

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
  // theme is), so the page does not flash the default look until React hydrates and the effect runs.
  const prePaint = useMemo(() => {
    const classes = Object.fromEntries(Object.keys(names).flatMap((slug) => (siteClassFor(slug) ? [[slug, siteClassFor(slug)]] : [])));
    return `try{var c=${JSON.stringify(classes).replace(/</g, "\\u003c")},s=localStorage.getItem(${JSON.stringify(STORAGE_KEY)});if(s&&c[s]){document.body.classList.add(c[s]);document.body.dataset.trying=s}}catch(e){}`;
  }, [names]);

  const apply = useCallback((slug: string) => {
    if (!siteClassFor(slug)) return;
    setActive(slug);
    writeStored(slug);
  }, []);

  const undo = useCallback(() => {
    setActive(null);
    writeStored(null);
  }, []);

  const value = useMemo(() => ({ active, apply, undo }), [active, apply, undo]);

  return (
    <TryContext.Provider value={value}>
      <script dangerouslySetInnerHTML={{ __html: prePaint }} />
      {children}
      {active ? (
        <div className="try-banner" role="status">
          <span>{labels.active.replace("{name}", names[active] ?? active)}</span>
          <button type="button" className="btn" onClick={undo}>
            {labels.undo}
          </button>
          <span className="small">{labels.note}</span>
        </div>
      ) : null}
    </TryContext.Provider>
  );
}

/** Slug of the style currently tried on the whole site, or null. */
export const useTriedStyle = (): string | null => useContext(TryContext).active;

export function TryButton({ slug, label }: { slug: string; label: string }) {
  const { active, apply, undo } = useContext(TryContext);
  if (!siteClassFor(slug)) return null;
  const pressed = active === slug;
  return (
    <button type="button" className="btn btn-ghost" aria-pressed={pressed} onClick={() => (pressed ? undo() : apply(slug))}>
      {label}
    </button>
  );
}
