"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { DITHER_METHODS, rampDataUrl, renderRamp, renderScene, type DitherMethod, type DitherOptions, type PaletteName } from "../../dithering/art";
import type { DemoProps } from "../types";
import css from "./demo.module.css";

/** Strings from copy.json (`demo.dither`), until the main session merges them into the messages type. */
/** The standard 4x4 Bayer matrix, shown as a diagram (the renderer uses the 8x8 one). */
const BAYER4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
/** Error-diffusion kernels as diagram rows: "x" is the current pixel, "" is untouched, numbers are weights. */
const FLOYD = [["", "x", "7"], ["3", "5", "1"]];
const ATKINSON = [["", "x", "1", "1"], ["1", "1", "1", ""], ["", "1", "", ""]];
const RAMP_HEIGHT = 48;

/**
 * Dithering, full screen: the moonlit lake from samples/dithering/art.ts (the same scene as the boxed
 * sample) fills the first screen, dithered live. Controls switch method (threshold, Bayer, Floyd–Steinberg,
 * Atkinson), pixel size, threshold level and palette; the scene and four comparison ramps re-render once
 * per change or resize, never per frame. Nothing animates, so reduced motion needs no special case.
 */
export function DitherDemo({ name, copy }: DemoProps) {
  const t = copy.dither;
  const [method, setMethod] = useState<DitherMethod>("bayer");
  const [pixel, setPixel] = useState(4);
  const [threshold, setThreshold] = useState(50);
  const [palette, setPalette] = useState<PaletteName>("four");
  const [sizes, setSizes] = useState({ width: 0, height: 0, ramp: 0 });

  const root = useRef<HTMLDivElement>(null);
  const hero = useRef<HTMLElement>(null);
  const scene = useRef<HTMLCanvasElement>(null);
  const rampBox = useRef<HTMLDivElement>(null);
  const ramps = useRef<(HTMLCanvasElement | null)[]>([]);

  // Track the hero and ramp sizes; re-render only when they change.
  useEffect(() => {
    const heroNode = hero.current;
    const rampNode = rampBox.current;
    if (!heroNode || !rampNode) return;
    root.current?.style.setProperty("--ramp-ordered", `url(${rampDataUrl("bayer")})`);
    root.current?.style.setProperty("--ramp-diffused", `url(${rampDataUrl("atkinson")})`);
    let frame = 0;
    const measure = () => {
      frame = 0;
      const next = { width: heroNode.clientWidth, height: heroNode.clientHeight, ramp: rampNode.clientWidth };
      setSizes((prev) => (prev.width === next.width && prev.height === next.height && prev.ramp === next.ramp ? prev : next));
    };
    const observer = new ResizeObserver(() => {
      if (!frame) frame = requestAnimationFrame(measure);
    });
    observer.observe(heroNode);
    observer.observe(rampNode);
    measure();
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (!sizes.width || !sizes.height) return;
    const options: DitherOptions = { method, palette, threshold: threshold / 100 };
    if (scene.current) renderScene(scene.current, sizes.width, sizes.height, pixel, options);
    DITHER_METHODS.forEach((rampMethod, i) => {
      const canvas = ramps.current[i];
      if (canvas && sizes.ramp) renderRamp(canvas, sizes.ramp, RAMP_HEIGHT, pixel, { ...options, method: rampMethod });
    });
  }, [sizes, method, pixel, threshold, palette]);

  const descriptions: Record<DitherMethod, string> = {
    threshold: t.thresholdDesc,
    bayer: t.bayerDesc,
    floyd: t.floydDesc,
    atkinson: t.atkinsonDesc,
  };

  const kernel = (rows: string[][], divisor: string) => (
    <div className={css.kernel} aria-hidden="true">
      <div className={css.kernelGrid} style={{ gridTemplateColumns: `repeat(${rows[0].length}, 2.25rem)` }}>
        {rows.flat().map((cell, i) => (
          <span key={i} data-kind={cell === "x" ? "current" : cell ? "weight" : "empty"}>
            {cell === "x" ? "" : cell}
          </span>
        ))}
      </div>
      <span className={css.divisor}>÷ {divisor}</span>
    </div>
  );

  return (
    <div className={css.demo} ref={root}>
      <section className={css.hero} ref={hero} aria-label={name}>
        <div className={css.sceneLayer} aria-hidden="true">
          <canvas ref={scene} className={css.pixels} />
        </div>

        <div className={css.copy}>
          <p className={css.eyebrow}>{name}</p>
          <h1 className={css.title}>{t.title}</h1>
          <p className={css.lead}>{t.lead}</p>
        </div>

        <form className={css.panel} aria-label={t.controls} onSubmit={(event) => event.preventDefault()}>
          <fieldset className={css.group}>
            <legend>{t.method}</legend>
            <div className={css.segments}>
              {DITHER_METHODS.map((option) => (
                <label key={option} className={css.segment}>
                  <input type="radio" name="dither-method" value={option} checked={method === option} onChange={() => setMethod(option)} />
                  <span>{t[option]}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <div className={css.sliders}>
            <label className={css.slider}>
              <span>
                {t.pixel} <output>{pixel} px</output>
              </span>
              <input type="range" min={2} max={8} step={1} value={pixel} onChange={(event) => setPixel(Number(event.target.value))} />
            </label>
            <label className={css.slider}>
              <span>
                {t.split} <output>{threshold}%</output>
              </span>
              <input type="range" min={25} max={75} step={1} value={threshold} onChange={(event) => setThreshold(Number(event.target.value))} />
            </label>
          </div>

          <fieldset className={css.group}>
            <legend>{t.palette}</legend>
            <div className={css.segments}>
              {(["two", "four"] as const).map((option) => (
                <label key={option} className={css.segment}>
                  <input type="radio" name="dither-palette" value={option} checked={palette === option} onChange={() => setPalette(option)} />
                  <span>{t[option]}</span>
                </label>
              ))}
            </div>
          </fieldset>
        </form>

        <p className={css.cue} aria-hidden="true">
          {copy.scroll} ↓
        </p>
      </section>

      <section className={css.compare}>
        <div className={css.intro}>
          <h2>{t.compareTitle}</h2>
          <p>{t.compareBody}</p>
        </div>
        <div className={css.ramps} ref={rampBox}>
          {DITHER_METHODS.map((option, i) => (
            <figure key={option} className={css.ramp} data-active={option === method || undefined}>
              <div className={css.rampStrip}>
                <canvas ref={(node) => void (ramps.current[i] = node)} className={css.pixels} aria-hidden="true" />
              </div>
              <figcaption>
                <strong>{t[option]}</strong> {descriptions[option]}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className={css.how}>
        <h2>{t.howTitle}</h2>
        <div className={css.cards}>
          <article className={css.card} data-band="ordered">
            <h3>{t.bayer}</h3>
            <div className={css.matrix} aria-hidden="true">
              {BAYER4.map((value) => (
                <span key={value} style={{ "--level": `${Math.round((value / 15) * 100)}%` } as CSSProperties}>
                  {value}
                </span>
              ))}
            </div>
            <p>{t.bayerBody}</p>
          </article>
          <article className={css.card} data-band="diffused">
            <h3>{t.floyd}</h3>
            {kernel(FLOYD, "16")}
            <p>{t.floydBody}</p>
          </article>
          <article className={css.card} data-band="diffused">
            <h3>{t.atkinson}</h3>
            {kernel(ATKINSON, "8")}
            <p>{t.atkinsonBody}</p>
          </article>
        </div>
        <p className={css.legend}>
          <span className={css.legendSwatch} aria-hidden="true" /> {t.current}
        </p>
        <p className={css.end}>{t.end}</p>
      </section>
    </div>
  );
}
