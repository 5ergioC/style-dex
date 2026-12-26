"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Local } from "@/components/Local";
import { decadeLabel, format, plural, type PluralForms } from "@/lib/i18n";
import type { StyleView } from "@/lib/view";
import { Emblem } from "@/samples/Emblem";
import { KIND_EVENT, RESULTS_EVENT, type KindDetail, type ResultsDetail } from "./HeroMosaic";
import { markMorphSource } from "@/lib/morph";
import { StatusBadge } from "./StatusBadge";
import { earlyChecked, earlyValue } from "@/lib/earlyInput";
import { useQuerySync } from "@/lib/useQuerySync";

type Labels = {
  search: string;
  searchHint: string;
  kind: string;
  tag: string;
  era: string;
  clear: string;
  count: PluralForms;
  empty: string;
  noTags: string;
  filters: string;
  filtersActive: string;
  decade: string;
  any: string;
  draft: string;
  notTranslated: string;
};

type Props = {
  locale: string;
  styles: (StyleView & { line: string })[];
  kindLabels: Record<string, string>;
  labels: Labels;
};

const normalize = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

export function Gallery({ locale, styles, kindLabels, labels }: Props) {
  const [query, setQuery] = useState("");
  const [kinds, setKinds] = useState<string[]>([]);
  const [tag, setTag] = useState("");
  const [era, setEra] = useState("");
  // Phones only: kind, tag and era sit behind a toggle so the styles start near the top.
  const [moreOpen, setMoreOpen] = useState(false);

  const allKinds = useMemo(() => Object.keys(kindLabels).filter((k) => styles.some((s) => s.kinds.includes(k as never))), [kindLabels, styles]);
  const allTags = useMemo(() => [...new Set(styles.flatMap((s) => s.tags))].sort(), [styles]);
  const allEras = useMemo(() => [...new Set(styles.map((s) => s.decade).filter(Boolean) as string[])].sort(), [styles]);

  // Filters live in the URL query so a filtered gallery can be shared. What was entered before this ran wins over it.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const early = earlyChecked("kind");
    setQuery(earlyValue("gallery-search") || (params.get("q") ?? ""));
    setKinds(early.length ? early : (params.get("kind")?.split(",").filter(Boolean) ?? []));
    setTag(earlyValue("gallery-tag") || (params.get("tag") ?? ""));
    setEra(earlyValue("gallery-era") || (params.get("era") ?? ""));
  }, []);

  const urlParams = new URLSearchParams();
  if (query) urlParams.set("q", query);
  if (kinds.length) urlParams.set("kind", kinds.join(","));
  if (tag) urlParams.set("tag", tag);
  if (era) urlParams.set("era", era);
  useQuerySync(urlParams.toString());

  const results = useMemo(() => {
    const q = normalize(query.trim());
    return styles.filter(
      (s) =>
        (!q || normalize(s.search).includes(q)) &&
        (!kinds.length || kinds.some((k) => s.kinds.includes(k as never))) &&
        (!tag || s.tags.includes(tag)) &&
        (!era || s.decade === era),
    );
  }, [styles, query, kinds, tag, era]);

  const filtered = Boolean(query || kinds.length || tag || era);

  // The home mosaic mirrors the results and can set the kind filter from its chips.
  useEffect(() => {
    const detail: ResultsDetail = { slugs: filtered ? results.map((s) => s.slug) : null, kinds };
    window.dispatchEvent(new CustomEvent(RESULTS_EVENT, { detail }));
  }, [results, filtered, kinds]);

  useEffect(() => {
    const onKind = (event: Event) => {
      const { kind } = (event as CustomEvent<KindDetail>).detail;
      setKinds(kind ? [kind] : []);
    };
    window.addEventListener(KIND_EVENT, onKind);
    return () => window.removeEventListener(KIND_EVENT, onKind);
  }, []);
  const hiddenActive = kinds.length + (tag ? 1 : 0) + (era ? 1 : 0);
  const toggleKind = (kind: string) => setKinds((current) => (current.includes(kind) ? current.filter((k) => k !== kind) : [...current, kind]));
  const clear = () => {
    setQuery("");
    setKinds([]);
    setTag("");
    setEra("");
  };

  return (
    <div className="gallery-layout">
      <div className="filters" role="search" aria-label={labels.search}>
        <div>
          <label className="label" htmlFor="gallery-search">
            {labels.search}
          </label>
          <input
            id="gallery-search"
            className="input"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-describedby="gallery-search-hint"
            autoComplete="off"
          />
          <p id="gallery-search-hint" className="hint">
            {labels.searchHint}
          </p>
        </div>

        <button
          type="button"
          className="btn btn-ghost filters-toggle"
          aria-expanded={moreOpen}
          aria-controls="gallery-more-filters"
          onClick={() => setMoreOpen((open) => !open)}
        >
          {hiddenActive ? format(labels.filtersActive, { n: hiddenActive }, locale) : labels.filters}
        </button>

        <div id="gallery-more-filters" className="filters-more" data-open={moreOpen}>
          <fieldset>
            <legend>{labels.kind}</legend>
            {allKinds.map((kind) => (
              <label key={kind} className="check">
                <input type="checkbox" name="kind" value={kind} checked={kinds.includes(kind)} onChange={() => toggleKind(kind)} />
                {kindLabels[kind]}
              </label>
            ))}
          </fieldset>

          <div>
            <label className="label" htmlFor="gallery-tag">
              {labels.tag}
            </label>
            <select
              id="gallery-tag"
              className="select"
              value={tag}
              onChange={(e) => setTag(e.target.value)}
              disabled={!allTags.length}
              aria-describedby={allTags.length ? undefined : "gallery-tag-hint"}
            >
              <option value="">{labels.any}</option>
              {allTags.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
            {!allTags.length ? (
              <p id="gallery-tag-hint" className="hint">
                {labels.noTags}
              </p>
            ) : null}
          </div>

          <div>
            <label className="label" htmlFor="gallery-era">
              {labels.era}
            </label>
            <select id="gallery-era" className="select" value={era} onChange={(e) => setEra(e.target.value)}>
              <option value="">{labels.any}</option>
              {allEras.map((e) => (
                <option key={e} value={e}>
                  {decadeLabel(e, labels.decade)}
                </option>
              ))}
            </select>
          </div>

        </div>

        {filtered ? (
          <button type="button" className="btn btn-ghost" onClick={clear}>
            {labels.clear}
          </button>
        ) : null}
      </div>

      <div>
        <p className="results-bar" role="status">
          {plural(labels.count, results.length, locale, { total: styles.length })}
        </p>
        {results.length ? (
          <ul className="cards">
            {results.map((style) => (
              <li key={style.slug} className="card">
                <div className="card-preview">
                  <Emblem slug={style.slug} swatches={style.swatches} traits={style.traits.value} />
                </div>
                <div className="card-title">
                  <h3 style={{ fontSize: "inherit" }}>
                    <Link
                      href={`/${locale}/styles/${style.slug}/`}
                      lang={style.name.lang !== locale ? style.name.lang : undefined}
                      onClick={(event) => markMorphSource(event.currentTarget.closest("li")?.querySelector(".card-preview"))}
                    >
                      {style.name.value}
                    </Link>
                  </h3>
                  <StatusBadge status={style.status} label={labels.draft} />
                </div>
                <p className="card-kinds">{style.kinds.map((k) => kindLabels[k]).join(", ")}</p>
                <Local as="p" className="card-line" field={{ ...style.summary, value: style.line }} locale={locale} note={labels.notTranslated} />
              </li>
            ))}
          </ul>
        ) : (
          <p className="empty">{labels.empty}</p>
        )}
      </div>
    </div>
  );
}
