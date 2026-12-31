"use client";

import { useEffect, useRef, type ComponentProps } from "react";
import { MixedPage } from "./MixedPage";
import { MOTIONS } from "./motion";
import { play } from "./motion/play";

/** What each preview is doing, so that it can be stopped for a moment. */
const playing = new WeakMap<Element, { start: () => void; stop: () => void }>();

/** Reads a preview while its effect is stopped, without what the effect adds or changes. */
export function atRest<T>(preview: Element, read: () => T): T {
  const effect = playing.get(preview);
  effect?.stop();
  try {
    return read();
  } finally {
    effect?.start();
  }
}

/** The mixed page with the effect of its style. Give it a key that changes with the page and the style: an effect belongs to the elements it started with. */
export function MovingPage(props: ComponentProps<typeof MixedPage>) {
  const place = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const [preview, motion] = [place.current!.firstElementChild!, MOTIONS[props.style]];
    if (!motion) return;
    let stop = () => {};
    const effect = { start: () => void (stop = play(preview.firstElementChild as HTMLElement, motion)), stop: () => stop() };
    effect.start();
    playing.set(preview, effect);
    return () => {
      effect.stop();
      playing.delete(preview);
    };
  }, [props.style]);
  return (
    <div ref={place} style={{ display: "contents" }}>
      <MixedPage {...props} />
    </div>
  );
}
