"use client";

import { useEffect, useState } from "react";
import { CopyButton } from "@/components/CopyButton";
import { Wireframe } from "@/components/Wireframe";
import { format, type Locale } from "@/lib/i18n";
import { useQuerySync } from "@/lib/useQuerySync";
import { copyFor } from "./copy";
import { MixedPage } from "./MixedPage";
import { arrange, canRearrange, hasOpening } from "./openings";
import { COMPLETE_STYLES } from "./outfits";
import { drawingOf, type PageWireframe } from "./pages";
import css from "./mixer.module.css";

export type MixStyle = { slug: string; name: string; brief: string; best: string[]; avoid: string[]; hero?: string };

/** The page as text for an agent, which cannot see the drawing. */
function pageBrief(page: PageWireframe, locale: Locale): string {
  const { ui } = copyFor(locale);
  const lines = page.blocks.map((block) => {
    const { role, x, y, w, h } = block;
    const detail = "holds" in block ? block.holds.join(", ") : "form" in block ? block.form : "align" in block ? block.align : "";
    return `- ${role}${detail ? ` (${detail})` : ""}: ${x + 1}-${x + w} / ${y + 1}-${y + h}`;
  });
  return `${format(ui.page, { name: page.name, rows: page.rows }, locale)}\n${page.summary}\n\n${lines.join("\n")}\n`;
}

/** Prototype: pick a page wireframe and a style, and see the page. */
export function Mixer({ locale, pages, styles }: { locale: Locale; pages: PageWireframe[]; styles: MixStyle[] }) {
  const { ui, brand } = copyFor(locale);
  const [pageSlug, setPage] = useState("landing");
  const [styleSlug, setStyle] = useState("bauhaus");
  const [phone, setPhone] = useState(false);
  const [byStyle, setByStyle] = useState(false);

  useEffect(() => {
    const query = new URLSearchParams(window.location.search);
    const [wanted, look] = [query.get("page"), query.get("style")];
    const asked = styles.find((s) => s.slug === look);
    if (asked) setStyle(asked.slug);
    // A link that names only the style opens its best page.
    if (pages.some((p) => p.slug === wanted)) setPage(wanted!);
    else if (asked) setPage(asked.best[0]);
    if (query.get("first") === "style") setByStyle(true);
  }, [pages, styles]);
  useQuerySync(`page=${pageSlug}&style=${styleSlug}${byStyle ? "&first=style" : ""}`);

  const page = pages.find((p) => p.slug === pageSlug)!;
  const style = styles.find((s) => s.slug === styleSlug)!;
  const best = style.best.map((slug) => pages.find((p) => p.slug === slug)!);
  const suits = best.includes(page);
  const whyNot = !hasOpening(styleSlug) ? ui.firstNoStyle : !canRearrange(page) ? ui.firstNoPage : null;
  const arranged = byStyle && !whyNot;
  const shown = arranged ? arrange(page, styleSlug) : page;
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
          {[...best, ...pages.filter((p) => !best.includes(p))].map((p) => (
            <label key={p.slug}>
              <input type="radio" name="page" value={p.slug} checked={p.slug === pageSlug} onChange={() => setPage(p.slug)} />
              <span>{p.name}</span>
              <Wireframe data={drawingOf(p === page ? shown : p)} />
              {best.includes(p) ? <em className={css.badge}>{ui.best}</em> : null}
            </label>
          ))}
        </fieldset>
        <div className={css.side}>
          <label className="label" htmlFor="mix-style">
            {ui.style}
          </label>
          <select id="mix-style" className="select" value={styleSlug} onChange={(e) => setStyle(e.target.value)}>
            <optgroup label={ui.dressed}>{options(styles.filter((s) => COMPLETE_STYLES.includes(s.slug)))}</optgroup>
            <optgroup label={ui.basic}>{options(styles.filter((s) => !COMPLETE_STYLES.includes(s.slug)))}</optgroup>
          </select>
          <label className="label" htmlFor="mix-first">
            {ui.first}
          </label>
          <select id="mix-first" className="select" value={arranged ? "style" : "page"} disabled={Boolean(whyNot)} aria-describedby={whyNot ? "mix-first-note" : undefined} onChange={(e) => setByStyle(e.target.value === "style")}>
            <option value="page">{ui.firstPage}</option>
            <option value="style">{ui.firstStyle}</option>
          </select>
          {whyNot ? (
            <p id="mix-first-note" className="small">
              {whyNot}
            </p>
          ) : null}
          <label className="label" htmlFor="mix-width">
            {ui.width}
          </label>
          <select id="mix-width" className="select" value={phone ? "phone" : "wide"} onChange={(e) => setPhone(e.target.value === "phone")}>
            <option value="wide">{ui.wide}</option>
            <option value="phone">{ui.phone}</option>
          </select>
          <CopyButton text={`${pageBrief(shown, locale)}\n${style.brief}`} labels={{ idle: ui.copy, done: ui.copied, failed: ui.failed }} />
        </div>
      </div>
      <h2 className={css.heading}>
        {ui.preview}: {page.name} + {style.name}
      </h2>
      {suits ? (
        <p className="small">{format(ui.goodFit, { style: style.name }, locale)}</p>
      ) : (
        <div className={css.fit}>
          <p>
            {format(ui.poorFit, { style: style.name }, locale)}
            {best.map((p) => (
              <button key={p.slug} type="button" className="btn btn-ghost" onClick={() => setPage(p.slug)}>
                {p.name}
              </button>
            ))}
          </p>
          {style.avoid.length ? (
            <details>
              <summary>{ui.avoid}</summary>
              <ul>
                {style.avoid.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </details>
          ) : null}
        </div>
      )}
      {COMPLETE_STYLES.includes(styleSlug) ? null : <p className="small">{ui.basicNote}</p>}
      {arranged ? (
        <p className="small">
          {style.hero} {ui.firstPhone}
        </p>
      ) : null}
      <div className={css.stage} data-phone={phone || undefined}>
        <MixedPage page={shown} style={styleSlug} brand={brand} label={ui.preview} />
      </div>
    </>
  );
}
