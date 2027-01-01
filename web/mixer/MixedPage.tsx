import type { CSSProperties } from "react";
import { WIREFRAME_COLUMNS } from "@schema/style.schema";
import type { PanelPart } from "@schema/wireframe.schema";
import frame from "@/samples/template.module.css";
import { siteClassFor } from "@/samples/registry";
import { outfitFor } from "./outfits";
import type { PageBlock, PageWireframe, PanelBlock } from "./pages";
import css from "./page.module.css";

/** Placeholder picture. Each style draws its own with the two empty shapes; `n` varies it from one picture to the next. */
const Picture = ({ n }: { n: number }) => (
  <div data-mix="image" data-n={n % 3} data-more={Math.floor(n / 3) === 2 || undefined} aria-hidden="true">
    <i />
    <i />
  </div>
);

function PanelPiece({ part, panel, n }: { part: PanelPart; panel: PanelBlock; n: number }) {
  switch (part) {
    case "image":
      return <Picture n={n} />;
    case "title":
      return <h4 data-mix="panel-title">{panel.title}</h4>;
    case "text":
      return <p>{panel.text}</p>;
    case "figure":
      return <p data-mix="figure">{panel.figure}</p>;
    case "price":
      return <p data-mix="price">{panel.price}</p>;
    case "action":
      return (
        <button type="button" data-mix="button">
          {panel.action}
        </button>
      );
    case "field":
      return (
        <div data-mix="field">
          <input type="email" aria-label={panel.title} placeholder="@" autoComplete="off" />
          <button type="button" data-mix="button">
            {panel.action}
          </button>
        </div>
      );
  }
}

function Block({ block, brand, n }: { block: PageBlock; brand: string; n: number }) {
  switch (block.role) {
    case "nav":
      return (
        <>
          <strong>{brand}</strong>
          <span>
            {block.items.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </span>
        </>
      );
    case "title":
      return <h3>{block.text}</h3>;
    case "text":
      return <p>{block.text}</p>;
    case "image":
      return <Picture n={n} />;
    case "actions":
    case "tags":
      return block.items.map((item, i) => (
        <button key={item} type="button" data-mix={block.role === "tags" ? "tag" : "button"} data-quiet={i > 0 || undefined}>
          {item}
        </button>
      ));
    case "prose":
      return (
        <>
          {block.title ? <h4>{block.title}</h4> : null}
          {block.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </>
      );
    case "quote":
      return (
        <figure>
          <blockquote>{block.text}</blockquote>
          <figcaption>{block.source}</figcaption>
        </figure>
      );
    case "list":
      return (
        <>
          <h4 data-mix="panel-title">{block.title}</h4>
          <ul>
            {block.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </>
      );
    case "menu":
      return (
        <ul>
          {block.items.map((item, i) => (
            <li key={item} data-current={i === 0 || undefined}>
              {item}
            </li>
          ))}
        </ul>
      );
    case "chart":
      return (
        <>
          <h4 data-mix="panel-title">{block.title}</h4>
          <ol data-mix="chart">
            {block.labels.map((label, i) => (
              <li key={label}>
                <i style={{ "--bar": block.values[i] / 100 } as CSSProperties} />
                <span>{label}</span>
              </li>
            ))}
          </ol>
        </>
      );
    case "table":
      return (
        <table>
          <caption data-mix="panel-title">{block.title}</caption>
          <thead>
            <tr>
              {block.columns.map((column) => (
                <th key={column} scope="col">
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {block.lines.map(([first, ...rest]) => (
              <tr key={first}>
                <th scope="row">{first}</th>
                {rest.map((cell) => (
                  <td key={cell}>{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      );
    case "shape":
      return <i />;
    case "panel":
      return block.holds.map((part) => <PanelPiece key={part} part={part} panel={block} n={n} />);
  }
}

/** Tells an outfit what a panel is without naming the page it is on. */
const kindOf = (block: PageBlock) =>
  block.role !== "panel" ? undefined : block.holds.includes("image") ? "picture" : block.holds.includes("field") ? "form" : block.holds.includes("figure") ? "figure" : "words";

/**
 * A page wireframe as real HTML in a style. The style's tokens come from its sample's .site class, which every style
 * has; what tokens cannot say (drawings, pressed buttons, chrome) comes from its outfit, for the styles that have one.
 */
export function MixedPage({ page, style, brand, label }: { page: PageWireframe; style: string; brand: string; label: string }) {
  // Shapes do not count, so a page keeps its colors and pictures when the style rearranges it.
  const turn = (i: number) => page.blocks.slice(0, i).filter(({ role }) => role !== "shape").length;
  return (
    <div className={frame.frame} role="group" aria-label={label}>
      <div className={[css.page, siteClassFor(style), outfitFor(style)].filter(Boolean).join(" ")} data-dress={style} data-page={page.slug}>
        {page.blocks.map((block, i) => (
          <div
            key={i}
            data-block={block.role}
            data-kind={kindOf(block)}
            data-form={block.role === "shape" ? block.form : undefined}
            data-align={"align" in block ? block.align : undefined}
            aria-hidden={block.role === "shape" || undefined}
            data-wide={block.w === WIREFRAME_COLUMNS || undefined}
            data-n={turn(i) % 3}
            style={{ "--col": `${block.x + 1} / span ${block.w}`, "--row": `${block.y + 1} / span ${block.h}` } as CSSProperties}
          >
            <Block block={block} brand={brand} n={turn(i)} />
          </div>
        ))}
      </div>
    </div>
  );
}
