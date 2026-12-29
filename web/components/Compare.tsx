"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { combinedBrief } from "@/lib/combined-brief";
import { format, langAttr } from "@/lib/i18n";
import type { StyleView } from "@/lib/view";
import { Local, Untranslated } from "./Local";
import { SampleTemplate, type SampleCopy } from "@/samples/Template";
import { CopyButton } from "./CopyButton";
import { StatusBadge } from "./StatusBadge";
import { Wireframe } from "./Wireframe";
import { earlyValue } from "@/lib/earlyInput";
import { useQuerySync } from "@/lib/useQuerySync";

type Labels = {
  slot: string;
  none: string;
  needTwo: string;
  traits: string;
  composition: string;
  palette: string;
  era: string;
  ratings: string;
  prompt: string;
  copyBrief: string;
  copied: string;
  copyFailed: string;
  draft: string;
  notRecorded: string;
  notTranslated: string;
  ratingNames: Record<string, string>;
};

const MAX = 3;

export function Compare({ locale, styles, labels, sampleCopy }: { locale: string; styles: StyleView[]; labels: Labels; sampleCopy: SampleCopy }) {
  const [slots, setSlots] = useState<string[]>(["", "", ""]);
  const bySlug = useMemo(() => new Map(styles.map((s) => [s.slug, s])), [styles]);

  useEffect(() => {
    // Both ?s=a,b and ?s=a&s=b are read; the page itself writes the first form.
    const requested = new URLSearchParams(window.location.search).getAll("s").flatMap((value) => value.split(","));
    // Deduped: ?s=a,a would render one style twice, with duplicate ids and view-transition names.
    const valid = [...new Set(requested)].filter((s) => bySlug.has(s)).slice(0, MAX);
    // Pre-fill with related styles so a single ?s=slug from a style page shows a useful comparison.
    for (const slug of [...valid]) {
      for (const rel of bySlug.get(slug)?.related ?? []) if (valid.length < 2 && bySlug.has(rel) && !valid.includes(rel)) valid.push(rel);
    }
    const slotsFromUrl = [...valid, "", "", ""].slice(0, MAX);
    // Styles chosen before this ran win over the URL; a style already chosen early is not repeated.
    const early = slotsFromUrl.map((_, i) => earlyValue(`compare-${i}`));
    const merged = slotsFromUrl.map((slug, i) => early[i] || (early.includes(slug) ? "" : slug));
    if (merged.some(Boolean)) setSlots(merged.map((slug, i) => (merged.indexOf(slug) === i ? slug : "")));
  }, [bySlug]);

  const chosen = slots.filter(Boolean).map((s) => bySlug.get(s)!).filter(Boolean);

  const chosenSlugs = slots.filter(Boolean).join(",");
  useQuerySync(chosenSlugs ? `s=${chosenSlugs}` : "");

  const setSlot = (index: number, slug: string) => setSlots((current) => current.map((s, i) => (i === index ? slug : s)));

  return (
    <>
      <div className="compare-pickers">
        {slots.map((value, index) => (
          <div key={index}>
            <label className="label" htmlFor={`compare-${index}`}>
              {format(labels.slot, { n: index + 1 }, locale)}
            </label>
            <select id={`compare-${index}`} className="select" style={{ width: "100%" }} value={value} onChange={(e) => setSlot(index, e.target.value)}>
              <option value="">{labels.none}</option>
              {styles.map((s) => (
                <option key={s.slug} value={s.slug} disabled={slots.includes(s.slug) && value !== s.slug}>
                  {s.name.value}
                </option>
              ))}
            </select>
          </div>
        ))}
      </div>

      {chosen.length >= 2 ? (
        <>
          <div className="actions" style={{ marginBottom: "1.5rem" }}>
            <CopyButton text={combinedBrief(chosen.map((s) => s.name.value), chosen.map((s) => s.brief), locale)} labels={{ idle: labels.copyBrief, done: labels.copied, failed: labels.copyFailed }} />
          </div>
          <div className="compare-grid" data-count={chosen.length}>
            {chosen.map((style) => (
              <article key={style.slug} className="compare-col" aria-labelledby={`cmp-${style.slug}`}>
                <div className="compare-head">
                  <h2 id={`cmp-${style.slug}`}>
                    <Link href={`/${locale}/styles/${style.slug}/`}>
                      {style.name.value}
                    </Link>
                  </h2>
                  <StatusBadge status={style.status} label={labels.draft} />
                </div>
                <SampleTemplate slug={style.slug} name={style.name.value} copy={sampleCopy} locale={locale} sharedWords idPrefix="compare" className="sample-frame" />
                <div className="compare-table">
                  <div>
                    <h3>{labels.traits}</h3>
                    <ul lang={langAttr(style.traits, locale)}>
                      {style.traits.value.map((trait) => (
                        <li key={trait}>{trait}</li>
                      ))}
                    </ul>
                    <Untranslated field={style.traits} locale={locale} note={labels.notTranslated} />
                  </div>
                  {chosen.some((s) => s.composition) ? (
                    <div>
                      <h3>{labels.composition}</h3>
                      {style.composition ? (
                        <>
                          <StatusBadge status={style.composition.status} label={labels.draft} />
                          <Wireframe data={style.composition.wireframe} />
                          <ol lang={langAttr(style.composition.hierarchy, locale)}>
                            {style.composition.hierarchy.value.map((item) => (
                              <li key={item}>{item}</li>
                            ))}
                          </ol>
                          <Untranslated field={style.composition.hierarchy} locale={locale} note={labels.notTranslated} />
                        </>
                      ) : (
                        <p>{labels.notRecorded}</p>
                      )}
                    </div>
                  ) : null}
                  <div>
                    <h3>{labels.palette}</h3>
                    {style.palette ? <Local as="p" field={style.palette} locale={locale} note={labels.notTranslated} /> : <p>{labels.notRecorded}</p>}
                  </div>
                  <div>
                    <h3>{labels.era}</h3>
                    <Local as="p" field={style.era} locale={locale} />
                  </div>
                  <div>
                    <h3>{labels.ratings}</h3>
                    <p>
                      {(["complexity", "performance", "accessibility"] as const)
                        .map((k) => `${labels.ratingNames[k]}: ${style[k] ? labels.ratingNames[style[k]!] : labels.notRecorded}`)
                        .join(" / ")}
                    </p>
                  </div>
                  <div>
                    <h3>{labels.prompt}</h3>
                    {style.prompt ? <Local as="p" field={style.prompt} locale={locale} note={labels.notTranslated} /> : <p>{labels.notRecorded}</p>}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </>
      ) : (
        <p className="empty">{labels.needTwo}</p>
      )}
    </>
  );
}
