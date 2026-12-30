"use client";

import { useEffect, useRef, type ReactNode } from "react";
import css from "./mixer.module.css";

/** The page alone, as wide as the window. A native dialog: Escape closes it. Whoever opens it takes the focus back in onClose. */
export function FullScreen({ title, close, onClose, children }: { title: string; close: string; onClose: () => void; children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const element = dialog.current!;
    if (!element.open) element.showModal();
    return () => element.close();
  }, []);
  return (
    <dialog ref={dialog} className={css.full} aria-label={title} onClose={onClose}>
      <div className={css.bar}>
        <span>{title}</span>
        <button type="button" className="btn btn-ghost" onClick={() => dialog.current!.close()}>
          {close}
        </button>
      </div>
      {children}
    </dialog>
  );
}
