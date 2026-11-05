"use client";

import { useEffect, useRef, useState } from "react";

type Labels = { idle: string; done: string; failed: string };

export function CopyButton({ text, labels, className = "btn" }: { text: string; labels: Labels; className?: string }) {
  const [state, setState] = useState<"idle" | "done" | "failed">("idle");
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setState("done");
    } catch {
      setState("failed");
    }
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setState("idle"), 2500);
  }

  return (
    <>
      <button type="button" className={className} onClick={copy}>
        {state === "done" ? labels.done : labels.idle}
      </button>
      <span role="status" className="small">
        {state === "done" ? labels.done : state === "failed" ? labels.failed : ""}
      </span>
    </>
  );
}
