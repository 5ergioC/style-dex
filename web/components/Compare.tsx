"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import type { StyleView } from "@/lib/view";
import { SampleTemplate, type SampleCopy } from "@/samples/Template";
import { CopyButton } from "./CopyButton";
import { StatusBadge } from "./StatusBadge";

type Labels = {
  slot: string;
  none: string;
  needTwo: string;
  traits: string;
  palette: string;
  era: string;
  ratings: string;
  prompt: string;
  copyBrief: string;
  copied: string;
  copyFailed: string;
  draft: string;
  verified: string;
  notRecorded: string;
  notTranslated: string;
  ratingNames: Record<string, string>;
};

const MAX = 3;

/** Several briefs in one document: each style's headings are demoted one level. */
function combinedBrief(styles: StyleView[]): string {
  const demote = (md: string) => md.replace(/^(#+) /gm, "#$1 ");
  return [
    `# Style options: ${styles.map((s) => s.nameEn).join(", ")}`,
    "",
    "Pick one of these styles, or combine them deliberately.",
    "",
    ...styles.map((s) => demote(s.brief)),
  ].join("\n");
}

export function Compare({ locale, styles, labels, sampleCopy }: { locale: string; styles: StyleView[]; labels: Labels; sampleCopy: SampleCopy }) {
  const [slots, setSlots] = useState<string[]>(["", "", ""]);
  const bySlug = useMemo(() => new Map(styles.map((s) => [s.slug, s])), [styles]);

  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get("s")?.split(",") ?? [];
    const valid = requested.filter((s) => bySlug.has(s)).slice(0, MAX);
    // Pre-fill with related styles so a single ?s=slug from a style page shows a useful comparison.
    for (const slug of [...valid]) {
      for (const rel of bySlug.get(slug)?.related ?? []) if (valid.length < 2 && bySlug.has(rel) && !valid.includes(rel)) valid.push(rel);
    }
    if (valid.length) setSlots([...valid, "", "", ""].slice(0, MAX));
  }, [bySlug]);

  const chosen = slots.filter(Boolean).map((s) => bySlug.get(s)!).filter(Boolean);

  useEffect(() => {
    const value = slots.filter(Boolean).join(",");
    window.history.replaceState(null, "", value ? `?s=${value}` : window.location.pathname);
  }, [slots]);

  const setSlot = (index: number, slug: string) => setSlots((current) => current.map((s, i) => (i === index ? slug : s)));

  return (
    <>
      <div className="compare-pickers">
        {slots.map((value, index) => (
          <div key={index}>
            <label className="label" htmlFor={`compare-${index}`}>
              {labels.slot.replace("{n}", String(index + 1))}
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
            <CopyButton text={combinedBrief(chosen)} labels={{ idle: labels.copyBrief, done: labels.copied, failed: labels.copyFailed }} />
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
                  <StatusBadge status={style.status} labels={labels} />
                </div>
                <SampleTemplate slug={style.slug} name={style.name.value} copy={sampleCopy} idPrefix="compare" className="sample-frame" />
                <div className="compare-table">
                  <div>
                    <h3>{labels.traits}</h3>
                    <p>
                      {style.traits.value.join(", ")}
                      {style.traits.fallback ? <span className="untranslated">{labels.notTranslated}</span> : null}
                    </p>
                  </div>
                  <div>
                    <h3>{labels.palette}</h3>
                    <p>{style.palette?.value ?? labels.notRecorded}</p>
                  </div>
                  <div>
                    <h3>{labels.era}</h3>
                    <p>{style.era}</p>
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
                    <p>{style.prompt?.value ?? labels.notRecorded}</p>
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
