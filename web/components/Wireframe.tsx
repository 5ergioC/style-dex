import type { Wireframe as WireframeData, WireframeBlock } from "@schema/style.schema";

const CELL = 10;
const COLUMNS = 12;
/** Space between neighbouring blocks. */
const GAP = 1;

/** Lines of type inside a block: thick for a title, thin for running text. The last line is shorter, as in real text. */
function Lines({ x, y, w, h, thick, gap, center }: { x: number; y: number; w: number; h: number; thick: number; gap: number; center: boolean }) {
  const count = Math.max(1, Math.floor((h + gap) / (thick + gap)));
  const top = y + (h - (count * (thick + gap) - gap)) / 2;
  return Array.from({ length: count }, (_, i) => {
    const width = w * (i === count - 1 && count > 1 ? 0.6 : 0.94);
    return <rect key={i} x={center ? x + (w - width) / 2 : x} y={top + i * (thick + gap)} width={width} height={thick} />;
  });
}

function Block({ block }: { block: WireframeBlock }) {
  const [x, y, w, h] = [block.x * CELL + GAP, block.y * CELL + GAP, block.w * CELL - GAP * 2, block.h * CELL - GAP * 2];
  const center = block.align === "center";
  switch (block.role) {
    case "nav":
      return (
        <g className="wf-ink">
          <rect x={x + 1} y={y + 2.5} width={14} height={3} />
          {[0, 1, 2].map((i) => (
            <rect key={i} x={x + w - 34 + i * 12} y={y + 3} width={9} height={2} />
          ))}
        </g>
      );
    case "title":
      return (
        <g className="wf-strong">
          <Lines x={x + 1} y={y} w={w - 2} h={h} thick={6} gap={2.5} center={center} />
        </g>
      );
    case "text":
      return (
        <g className="wf-ink">
          <Lines x={x + 1} y={y + 1} w={w - 2} h={h - 2} thick={1.4} gap={1.8} center={center} />
        </g>
      );
    case "action":
      return <rect className={block.quiet ? "wf-line" : "wf-strong"} x={x} y={y + 0.5} width={w} height={h - 1} rx={1} />;
    case "image":
      return (
        <g>
          <rect className="wf-soft" x={x} y={y} width={w} height={h} />
          <path className="wf-line" d={`M${x} ${y}h${w}v${h}h${-w}zl${w} ${h}M${x + w} ${y}l${-w} ${h}`} />
        </g>
      );
    case "shape":
      if (block.form === "circle") return <circle className="wf-mid" cx={x + w / 2} cy={y + h / 2} r={Math.min(w, h) / 2} />;
      if (block.form === "triangle") return <path className="wf-mid" d={`M${x} ${y + h}L${x + w / 2} ${y}L${x + w} ${y + h}z`} />;
      return <rect className="wf-mid" x={x} y={y} width={w} height={h} />;
    case "panel":
      return <rect className="wf-line" x={x - GAP / 2} y={y - GAP / 2} width={w + GAP} height={h + GAP} />;
    case "rule":
      return <path className="wf-line" d={`M${x} ${block.y * CELL}h${w}`} />;
  }
}

/** The number sits on the block's top left corner, or above the text when that is centered, and never leaves the drawing. */
function Step({ block }: { block: WireframeBlock }) {
  const cx = Math.max(4, block.x * CELL + 2);
  const cy = Math.max(4, block.y * CELL + 2);
  return (
    <g>
      <circle className="wf-badge" cx={cx} cy={cy} r={3.6} />
      <text className="wf-number" x={cx} y={cy} dy="0.36em" textAnchor="middle">
        {block.step}
      </text>
    </g>
  );
}

/**
 * Grey drawing of how a style arranges a first screen. Decorative: the numbered list next to it says the same in words.
 * The blocks come from the data and carry no style of their own, so the same drawing could later be dressed in any style.
 */
export function Wireframe({ data }: { data: WireframeData }) {
  return (
    <svg className="wireframe" viewBox={`0 0 ${COLUMNS * CELL} ${data.rows * CELL}`} aria-hidden="true" focusable="false">
      {data.blocks.map((block, i) => (
        <Block key={i} block={block} />
      ))}
      {data.blocks.map((block, i) => (block.step ? <Step key={i} block={block} /> : null))}
    </svg>
  );
}
