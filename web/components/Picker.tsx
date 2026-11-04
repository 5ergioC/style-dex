"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { StyleView } from "@/lib/view";
import { SampleTemplate, type SampleCopy } from "@/samples/Template";

type Question = { key: Key; legend: string; options: { value: string; label: string }[] };
type Key = "mood" | "era" | "complexity" | "performance" | "accessibility" | "tech";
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

type Labels = { any: string; results: string; empty: string; reset: string; derived: string };

export function Picker({
  locale,
  styles,
  questions,
  labels,
  sampleCopy,
}: {
  locale: string;
  styles: (StyleView & { line: string })[];
  questions: Question[];
  labels: Labels;
  sampleCopy: SampleCopy;
}) {
  const [answers, setAnswers] = useState<Answers>({});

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
                      {count !== undefined ? <small style={{ marginLeft: "0.375rem", opacity: 0.75 }}>{count}</small> : null}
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
        <h2 id="shortlist-title" role="status">
          {labels.results.replace("{n}", String(results.length))}
        </h2>
        {results.length ? (
          <ol>
            {results.map((style) => (
              <li key={style.slug}>
                <SampleTemplate slug={style.slug} name={style.name.value} copy={sampleCopy} variant="mini" />
                <div>
                  <Link href={`/${locale}/styles/${style.slug}/`}>
                    <strong>{style.name.value}</strong>
                  </Link>
                  <p className="small">{style.line}</p>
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
