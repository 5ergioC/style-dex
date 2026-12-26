"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { plural, type PluralForms } from "@/lib/i18n";
import type { StyleView } from "@/lib/view";
import { Emblem } from "@/samples/Emblem";
import { earlyChecked } from "@/lib/earlyInput";
import { useQuerySync } from "@/lib/useQuerySync";

type Key = "mood" | "era" | "complexity" | "performance" | "accessibility" | "tech";
type Question = { key: Key; legend: string; options: { value: string; label: string }[] };
type Answers = Partial<Record<Key, string>>;

const matches = (style: StyleView, key: Key, value: string): boolean => {
  switch (key) {
    case "mood":
      return style.moods.includes(value as never);
    case "era":
      return style.decade === value;
    case "tech":
      return style.tech === value;
    default:
      return style[key] === value;
  }
};

type Labels = { any: string; results: PluralForms; empty: string; reset: string; derived: string; inferred: string; moodLabels: Record<string, string> };

export function Picker({
  locale,
  styles,
  questions,
  labels,
}: {
  locale: string;
  styles: (StyleView & { line: string })[];
  questions: Question[];
  labels: Labels;
}) {
  const [answers, setAnswers] = useState<Answers>({});

  // Answers live in the URL query so a shortlist can be shared and survives a language switch.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const restored: Answers = {};
    for (const q of questions) {
      const value = earlyChecked(q.key)[0] ?? params.get(q.key);
      if (value && q.options.some((o) => o.value === value)) restored[q.key] = value;
    }
    setAnswers(restored);
  }, [questions]);

  const answerParams = new URLSearchParams();
  for (const [key, value] of Object.entries(answers)) if (value) answerParams.set(key, value);
  useQuerySync(answerParams.toString());

  const filterBy = (current: Answers) =>
    styles.filter((s) => Object.entries(current).every(([key, value]) => !value || matches(s, key as Key, value)));

  const results = useMemo(() => filterBy(answers), [answers, styles]); // eslint-disable-line react-hooks/exhaustive-deps

  /** How many styles would remain if this option were chosen, given the other answers. */
  const countIf = (key: Key, value: string) => filterBy({ ...answers, [key]: value }).length;

  return (
    <div className="picker">
      <form className="questions" onSubmit={(e) => e.preventDefault()}>
        {questions.map((q) => (
          <fieldset key={q.key} className="question">
            <legend>{q.legend}</legend>
            <div className="options">
              {[{ value: "", label: labels.any }, ...q.options].map((option) => {
                const count = option.value ? countIf(q.key, option.value) : undefined;
                const checked = (answers[q.key] ?? "") === option.value;
                return (
                  <label key={option.value || "any"} className="option">
                    <input
                      type="radio"
                      name={q.key}
                      value={option.value}
                      checked={checked}
                      disabled={count === 0 && !checked}
                      onChange={() => setAnswers((a) => ({ ...a, [q.key]: option.value || undefined }))}
                    />
                    <span>
                      {option.label}
                      {count !== undefined ? <span className="visually-hidden">, </span> : null}
                      {count !== undefined ? <small className="option-count">{count}</small> : null}
                    </span>
                  </label>
                );
              })}
            </div>
          </fieldset>
        ))}
        <p className="hint">{labels.derived}</p>
        <div>
          <button type="button" className="btn btn-ghost" onClick={() => setAnswers({})}>
            {labels.reset}
          </button>
        </div>
      </form>

      <section className="shortlist" aria-labelledby="shortlist-title">
        {/* The heading stays a heading; a separate live region announces the new count. */}
        <h2 id="shortlist-title">{plural(labels.results, results.length, locale)}</h2>
        <p className="visually-hidden" role="status">
          {plural(labels.results, results.length, locale)}
        </p>
        {results.length ? (
          <ol>
            {results.map((style) => (
              <li key={style.slug}>
                <Emblem slug={style.slug} swatches={style.swatches} traits={style.traits.value} />
                <div>
                  <Link href={`/${locale}/styles/${style.slug}/`}>
                    <strong>{style.name.value}</strong>
                  </Link>
                  <p className="small" lang={style.summary.lang !== locale ? style.summary.lang : undefined}>
                    {style.line}
                  </p>
                  {style.moods.length ? (
                    <p className="small mood-line">
                      {style.moods.map((mood) => labels.moodLabels[mood] ?? mood).join(" · ")}
                      {style.moodsInferred ? <span className="untranslated">{labels.inferred}</span> : null}
                    </p>
                  ) : null}
                </div>
              </li>
            ))}
          </ol>
        ) : (
          <p className="empty">{labels.empty}</p>
        )}
      </section>
    </div>
  );
}
