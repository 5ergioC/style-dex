"use client";

import { useState } from "react";
import type { SampleCopy } from "../Template";
import { wordsFor } from "../words";
import { page, type Tag } from "./words";
import css from "./decor.module.css";

const TAGS: Tag[] = ["quick", "vegetarian", "breakfast", "baking"];

/** Card-based layout: the recipe page's search, filter chips and three recipe cards. Search and chips really filter the cards. */
export function RecipeBoardDecor({ locale = "en" }: { copy: SampleCopy; locale?: string }) {
  const t = wordsFor(page, locale);
  const [tag, setTag] = useState<Tag | null>(null);
  const [query, setQuery] = useState("");
  const shown = t.recipes.filter((r) => (!tag || r.tags.includes(tag)) && r.name.toLowerCase().includes(query.trim().toLowerCase()));

  return (
    <>
      <input className={css.search} type="search" placeholder={t.search} aria-label={t.search} value={query} onChange={(e) => setQuery(e.target.value)} />
      <div className={css.chips}>
        {[null, ...TAGS].map((name) => (
          <button key={name ?? "all"} type="button" aria-pressed={tag === name} onClick={() => setTag(name)}>
            {name ? t.tags[name] : t.all}
          </button>
        ))}
      </div>
      <div className={css.cards} aria-live="polite">
        {shown.map((r) => (
          <article key={r.photo} data-photo={r.photo}>
            <i style={{ backgroundImage: `url("/sample-img/card-based-layout-${r.photo}.webp")` }} />
            <small>{r.kind}</small>
            <b>{r.name}</b>
            <p>
              <span>{r.time}</span>
              <span>{r.serves}</span>
            </p>
          </article>
        ))}
        {shown.length ? null : <p className={css.none}>{t.none}</p>}
      </div>
    </>
  );
}
