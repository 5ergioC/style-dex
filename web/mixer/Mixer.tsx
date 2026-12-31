"use client";

import { useEffect, useRef, useState } from "react";
import { CopyButton } from "@/components/CopyButton";
import { Wireframe } from "@/components/Wireframe";
import { earlyChecked } from "@/lib/earlyInput";
import { format, type Locale } from "@/lib/i18n";
import { useQuerySync } from "@/lib/useQuerySync";
import { pageBrief } from "./brief";
import { copyFor } from "./copy";
import { FullScreen } from "./FullScreen";
import { documentOf } from "./markup";
import { MOTIONS } from "./motion";
import { atRest, MovingPage } from "./MovingPage";
import { arrange, canRearrange, hasOpening } from "./openings";
import { COMPLETE_STYLES } from "./outfits";
import { drawingOf, type PageWireframe } from "./pages";
import { StylePicker } from "./StylePicker";
import css from "./mixer.module.css";

export type MixStyle = { slug: string; name: string; search: string; brief: string; best: string[]; avoid: string[]; hero?: string; composition?: string };

const fetchText = (address: string, signal: AbortSignal) => fetch(address, { signal }).then((response) => (response.ok ? response.text() : Promise.reject(new Error(`${response.status}`))));

/** The CSS and the script of a style, fetched ahead: Safari only lets a page copy right after the click. Null until they arrive. */
function useTakeaway(slug: string) {
  const [takeaway, setTakeaway] = useState<{ slug: string; files: { css: string; script: string } | Error } | null>(null);
  useEffect(() => {
    const request = new AbortController();
    Promise.all([fetchText(`/mix/${slug}.css`, request.signal), MOTIONS[slug] ? fetchText(`/mix/${slug}.js`, request.signal) : ""])
      .then(([css, script]) => ({ css, script }))
      .catch((error: Error) => error)
      .then((files) => request.signal.aborted || setTakeaway({ slug, files }));
    return () => request.abort();
  }, [slug]);
  return takeaway?.slug === slug ? takeaway.files : null;
}

const [FIRST_PAGE, FIRST_STYLE] = ["landing", "bauhaus"];

/** Pick a page wireframe and a style, see the page, and take it away as a brief or as HTML. */
export function Mixer({ locale, pages, styles }: { locale: Locale; pages: PageWireframe[]; styles: MixStyle[] }) {
  const { ui, brand } = copyFor(locale);
  const [pageSlug, setPage] = useState(FIRST_PAGE);
  const [styleSlug, setStyle] = useState(FIRST_STYLE);
  const [phone, setPhone] = useState(false);
  const [byStyle, setByStyle] = useState(false);
  const [full, setFull] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const files = useTakeaway(styleSlug);
  const [below, setBelow] = useState(false);
  const [chosen, setChosen] = useState(false);

  useEffect(() => {
    const query = new URLSearchParams(window.location.search);
    // What was chosen before this ran wins over the address.
    const early = (name: string, first: string) => earlyChecked(name).find((slug) => slug !== first);
    const [wanted, look] = [early("page", FIRST_PAGE) ?? query.get("page"), early("style", FIRST_STYLE) ?? query.get("style")];
    const asked = styles.find((s) => s.slug === look);
    if (asked) setStyle(asked.slug);
    // A link that names only the style opens its best page.
    if (pages.some((p) => p.slug === wanted)) setPage(wanted!);
    else if (asked) setPage(asked.best[0]);
    if (query.get("first") === "style") setByStyle(true);
  }, [pages, styles]);
  useQuerySync(`page=${pageSlug}&style=${styleSlug}${byStyle ? "&first=style" : ""}`);

  // On a phone the page is far below the choices.
  useEffect(() => {
    const seen = new IntersectionObserver(([entry]) => setBelow(!entry.isIntersecting && entry.boundingClientRect.top > 0));
    seen.observe(stage.current!);
    return () => seen.disconnect();
  }, []);
  const goToPage = () => {
    stage.current!.focus({ preventScroll: true });
    stage.current!.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  };

  const page = pages.find((p) => p.slug === pageSlug)!;
  const style = styles.find((s) => s.slug === styleSlug)!;
  const best = style.best.map((slug) => pages.find((p) => p.slug === slug)!);
  const whyNot = !hasOpening(styleSlug) ? ui.firstNoStyle : !canRearrange(page) ? ui.firstNoPage : null;
  const arranged = byStyle && !whyNot;
  const shown = arranged ? arrange(page, styleSlug) : page;
  const title = `${page.name} + ${style.name}`;
  const preview = <MovingPage key={`${pageSlug} ${styleSlug} ${arranged}`} page={shown} style={styleSlug} brand={brand} label={ui.preview} />;

  // Safari does not focus a button on click, so the dialog alone would not give the focus back to it.
  const closeFull = () => {
    setFull(false);
    opener.current?.focus();
  };

  const html = () => {
    if (!files || files instanceof Error) throw files;
    const shownPage = stage.current!.querySelector("[data-page]")!.parentElement!;
    return atRest(shownPage, () => documentOf(shownPage, { ...files, title: brand, lang: locale, note: ui.htmlNote }));
  };

  return (
    <div className={css.layout}>
      <div className={css.choices} onChange={(e) => (e.target as HTMLInputElement).type === "radio" && setChosen(true)}>
        <fieldset className={css.group}>
          <legend>
            {ui.wireframe}: <span>{page.name}</span>
          </legend>
          <div className={`${css.cards} ${css.pages}`}>
            {[...best, ...pages.filter((p) => !best.includes(p))].map((p) => (
              <label key={p.slug}>
                <input type="radio" name="page" value={p.slug} checked={p.slug === pageSlug} onChange={() => setPage(p.slug)} />
                <span>{p.name}</span>
                <Wireframe data={drawingOf(p === page ? shown : p)} />
                {best.includes(p) ? <em className={css.badge}>{ui.best}</em> : null}
              </label>
            ))}
          </div>
        </fieldset>
        <StylePicker locale={locale} styles={styles} value={styleSlug} onChange={setStyle} />
      </div>

      <section className={css.result} aria-labelledby="mix-result">
        <h2 id="mix-result">{title}</h2>
        <div className={css.toolbar}>
          <div>
            <label className="label" htmlFor="mix-first">
              {ui.first}
            </label>
            <select id="mix-first" className="select" value={arranged ? "style" : "page"} disabled={Boolean(whyNot)} aria-describedby={whyNot ? "mix-first-note" : undefined} onChange={(e) => setByStyle(e.target.value === "style")}>
              <option value="page">{ui.firstPage}</option>
              <option value="style">{ui.firstStyle}</option>
            </select>
          </div>
          <div>
            <label className="label" htmlFor="mix-width">
              {ui.width}
            </label>
            <select id="mix-width" className="select" value={phone ? "phone" : "wide"} onChange={(e) => setPhone(e.target.value === "phone")}>
              <option value="wide">{ui.wide}</option>
              <option value="phone">{ui.phone}</option>
            </select>
          </div>
          <button ref={opener} type="button" className="btn btn-ghost" onClick={() => setFull(true)}>
            {ui.full}
          </button>
          <CopyButton text={[pageBrief(shown, locale), arranged && style.composition, style.brief].filter(Boolean).join("\n\n")} labels={{ idle: ui.copy, done: ui.copied, failed: ui.failed }} />
          <CopyButton text={html} disabled={files === null} labels={{ idle: ui.html, done: ui.copied, failed: ui.failed }} className="btn btn-ghost" />
        </div>

        <div className={css.notes}>
          {best.includes(page) ? (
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
          {COMPLETE_STYLES.includes(styleSlug) ? null : <p className="small">{ui.basicStyle}</p>}
          {whyNot ? (
            <p id="mix-first-note" className="small">
              {whyNot}
            </p>
          ) : null}
          {MOTIONS[styleSlug] ? <p className="small">{ui.tries[styleSlug]}</p> : null}
          {arranged ? (
            <p className="small">
              {style.hero} {ui.firstPhone}
            </p>
          ) : null}
        </div>

        <div ref={stage} tabIndex={-1} className={css.stage} data-phone={phone || undefined}>
          {preview}
        </div>
        {full ? (
          <FullScreen title={title} close={ui.close} onClose={closeFull}>
            {preview}
          </FullScreen>
        ) : null}
      </section>
      {chosen && below ? (
        <button type="button" className={`btn ${css.jump}`} onClick={goToPage}>
          {ui.see}
        </button>
      ) : null}
    </div>
  );
}
