"use client";

import { useEffect, useRef } from "react";
import type { SampleCopy } from "../Template";
import { wordsFor } from "../words";
import { page } from "./words";
import css from "./decor.module.css";

/**
 * Anti-design decor: the headline in two faces (the template's own title stays in the DOM for assistive tech),
 * the striped half, a caption, a sticker and a news ticker that only runs while it is on screen.
 */
export function AntiDesignDecor({ copy, locale = "en" }: { copy: SampleCopy; locale?: string }) {
  const t = wordsFor(page, locale);
  const [first, ...rest] = copy.heroTitle.split(" ");
  const ticker = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ticker.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => node.toggleAttribute("data-live", entry.isIntersecting));
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const run = `${t.marquee} `.repeat(8);
  return (
    <>
      <i className={css.stripes} aria-hidden="true" />
      <p className={css.title} aria-hidden="true">
        <b>{first}</b> <i>{rest.join(" ")}</i>
      </p>
      <p className={css.choice} aria-hidden="true">
        {t.choice}
      </p>
      <span className={css.sticker} aria-hidden="true">
        {t.sticker}
      </span>
      <div className={css.marquee} ref={ticker} aria-hidden="true">
        <span>{run}</span>
        <span>{run}</span>
      </div>
    </>
  );
}
