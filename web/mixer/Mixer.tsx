"use client";

import { useEffect, useState } from "react";
import { CopyButton } from "@/components/CopyButton";
import { Wireframe } from "@/components/Wireframe";
import { format, type Locale } from "@/lib/i18n";
import { useQuerySync } from "@/lib/useQuerySync";
import { copyFor } from "./copy";
import { MixedPage } from "./MixedPage";
import { drawingOf, PAGE_WIREFRAMES, type PageWireframe } from "./pages";
import css from "./mixer.module.css";

export type MixStyle = { slug: string; name: string; brief: string };

/** The page as text for an agent, which cannot see the drawing. */
function pageBrief(page: PageWireframe, locale: Locale): string {
  const { ui, names } = copyFor(locale);
  const lines = page.blocks.map(({ role, holds, x, y, w, h }) => `- ${role}${holds ? ` (${holds.join(", ")})` : ""}: ${x + 1}-${x + w} / ${y + 1}-${y + h}`);
  return `${format(ui.page, { name: names[page.slug], rows: page.rows }, locale)}\n\n${lines.join("\n")}\n`;
}

/** Prototype: pick a page wireframe and a style, and see the page. */
export function Mixer({ locale, styles, dressed }: { locale: Locale; styles: MixStyle[]; dressed: string[] }) {
  const copy = copyFor(locale);
  const { ui } = copy;
  const [pageSlug, setPage] = useState<string>("landing");
  const [styleSlug, setStyle] = useState(dressed[0]);
  const [phone, setPhone] = useState(false);

  useEffect(() => {
    const query = new URLSearchParams(window.location.search);
    const [wanted, look] = [query.get("page"), query.get("style")];
    if (PAGE_WIREFRAMES.some((p) => p.slug === wanted)) setPage(wanted!);
    if (styles.some((s) => s.slug === look)) setStyle(look!);
  }, [styles]);
  useQuerySync(`page=${pageSlug}&style=${styleSlug}`);

  const page = PAGE_WIREFRAMES.find((p) => p.slug === pageSlug)!;
  const style = styles.find((s) => s.slug === styleSlug)!;
  const options = (list: MixStyle[]) =>
    list.map((s) => (
      <option key={s.slug} value={s.slug}>
        {s.name}
      </option>
    ));

  return (
    <>
      <div className={css.controls}>
        <fieldset className={css.pages}>
          <legend>{ui.wireframe}</legend>
          {PAGE_WIREFRAMES.map((p) => (
            <label key={p.slug}>
              <input type="radio" name="page" value={p.slug} checked={p.slug === pageSlug} onChange={() => setPage(p.slug)} />
              <span>{copy.names[p.slug]}</span>
              <Wireframe data={drawingOf(p)} />
            </label>
          ))}
        </fieldset>
        <div className={css.side}>
          <label className="label" htmlFor="mix-style">
            {ui.style}
          </label>
          <select id="mix-style" className="select" value={styleSlug} onChange={(e) => setStyle(e.target.value)}>
            <optgroup label={ui.dressed}>{options(styles.filter((s) => dressed.includes(s.slug)))}</optgroup>
            <optgroup label={ui.basic}>{options(styles.filter((s) => !dressed.includes(s.slug)))}</optgroup>
          </select>
          <label className="label" htmlFor="mix-width">
            {ui.width}
          </label>
          <select id="mix-width" className="select" value={phone ? "phone" : "wide"} onChange={(e) => setPhone(e.target.value === "phone")}>
            <option value="wide">{ui.wide}</option>
            <option value="phone">{ui.phone}</option>
          </select>
          <CopyButton text={`${pageBrief(page, locale)}\n${style.brief}`} labels={{ idle: ui.copy, done: ui.copied, failed: ui.failed }} />
        </div>
      </div>
      <h2 className={css.heading}>
        {ui.preview}: {copy.names[page.slug]} + {style.name}
      </h2>
      {dressed.includes(styleSlug) ? null : <p className="small">{ui.basicNote}</p>}
      <div className={css.stage} data-phone={phone || undefined}>
        <MixedPage page={page} style={styleSlug} copy={copy} label={ui.preview} />
      </div>
    </>
  );
}
