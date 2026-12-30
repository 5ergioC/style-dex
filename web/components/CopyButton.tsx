"use client";

import { useEffect, useRef, useState } from "react";

type Labels = { idle: string; done: string; failed: string };

type Props = { /** A function is called on the click, for text that is costly to build. */ text: string | (() => string); labels: Labels; className?: string; disabled?: boolean };

export function CopyButton({ text, labels, className = "btn", disabled }: Props) {
  const [state, setState] = useState<"idle" | "done" | "failed">("idle");
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(typeof text === "string" ? text : text());
      setState("done");
    } catch {
      setState("failed");
    }
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setState("idle"), 2500);
  }

  return (
    <>
      <button type="button" className={className} disabled={disabled} onClick={copy}>
        {state === "done" ? labels.done : labels.idle}
      </button>
      <span role="status" className="small">
        {state === "done" ? labels.done : state === "failed" ? labels.failed : ""}
      </span>
    </>
  );
}
