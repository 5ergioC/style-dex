"use client";

import { useEffect, useState } from "react";
import { earlyValue } from "@/lib/earlyInput";
import { format, type Locale } from "@/lib/i18n";
import { normalize } from "@/lib/normalize";
import { copyFor } from "./copy";
import type { MixStyle } from "./Mixer";
import { COMPLETE_STYLES } from "./outfits";
import css from "./mixer.module.css";

type Props = { locale: Locale; styles: MixStyle[]; value: string; onChange: (slug: string) => void };

/** Every style by its picture: the complete ones first, the rest behind a toggle that a search opens. */
export function StylePicker({ locale, styles, value, onChange }: Props) {
  const { ui } = copyFor(locale);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  useEffect(() => setQuery(earlyValue("mix-search")), []);
  const wanted = normalize(query.trim());
  const found = styles.filter((style) => normalize(style.search).includes(wanted));
  const [complete, basic] = [true, false].map((is) => found.filter(({ slug }) => COMPLETE_STYLES.includes(slug) === is));

  const cards = (list: MixStyle[]) => (
    <div className={css.cards}>
      {list.map(({ slug, name }) => (
        <label key={slug}>
          <input type="radio" name="style" value={slug} checked={slug === value} onChange={() => onChange(slug)} />
          <span>{name}</span>
          <img src={`/emblems/thumb/${slug}.webp`} alt="" width={384} height={240} loading="lazy" decoding="async" />
        </label>
      ))}
    </div>
  );

  return (
    <fieldset className={css.group}>
      <legend>
        {ui.style}: <span>{styles.find(({ slug }) => slug === value)!.name}</span>
      </legend>
      <input id="mix-search" type="search" className={`input ${css.search}`} aria-label={ui.search} placeholder={ui.search} value={query} onChange={(e) => setQuery(e.target.value)} autoComplete="off" />
      {cards(complete)}
      {basic.length ? (
        <details className={css.more} open={open || wanted !== ""} onToggle={(e) => wanted === "" && setOpen(e.currentTarget.open)}>
          <summary>{format(ui.basic, { n: basic.length }, locale)}</summary>
          <p className="small">{ui.basicNote}</p>
          {cards(basic)}
        </details>
      ) : null}
      <p role="status" className="small">
        {found.length ? "" : ui.noStyles}
      </p>
    </fieldset>
  );
}
