import { random } from "../random";

/** One stretch of characters on a line: a wall (source code), the marked path, or blank. */
export type Run = { kind: "wall" | "path" | "blank"; text: string };

// What the walls are written in. Whitespace is left out so a wall never has holes.
const SOURCE =
  '<html><frameset cols="*,*,*"><frame src=here.html><frame src=here.html><noframes><body><a href=here.html>here</a><table><tr><td><a href=nothere.html>nothere</a><td><td></tr></table></body></noframes></frameset></html>'.replace(/\s/g, "");

const STEPS = [
  [1, 0],
  [-1, 0],
  [0, 1],
  [0, -1],
] as const;

const ROOM_WIDTH = 6;
const WALL_WIDTH = 2;

/** Characters per line of a maze with `cols` rooms. */
export const mazeWidth = (cols: number) => cols * (ROOM_WIDTH + WALL_WIDTH) + WALL_WIDTH;

/**
 * A maze of `cols` by `rows` rooms. A room is six characters by two lines and a wall two characters by one
 * line, which look about square in monospace. The path starts at the top left and leads to the farthest dead
 * end; every step of it is `word` (four letters), like a link.
 */
export function drawMaze(cols: number, rows: number, seed: number, word: string): Run[][] {
  const next = random(seed);
  const width = cols * 2 + 1;
  const height = rows * 2 + 1;
  const open = Array.from({ length: height }, () => new Array<boolean>(width).fill(false));
  const from = new Map<number, number>();
  const id = (x: number, y: number) => y * cols + x;

  // Depth-first carving; the deepest room reached is the end of the path.
  const stack: [number, number][] = [[0, 0]];
  const seen = new Set([0]);
  let deepest = { depth: 0, room: 0 };
  open[1][1] = true;
  while (stack.length) {
    const [x, y] = stack[stack.length - 1];
    if (stack.length > deepest.depth) deepest = { depth: stack.length, room: id(x, y) };
    const ways = STEPS.filter(([dx, dy]) => {
      const nx = x + dx;
      const ny = y + dy;
      return nx >= 0 && ny >= 0 && nx < cols && ny < rows && !seen.has(id(nx, ny));
    });
    if (!ways.length) {
      stack.pop();
      continue;
    }
    const [dx, dy] = ways[Math.floor(next() * ways.length)];
    open[y * 2 + 1 + dy][x * 2 + 1 + dx] = true;
    open[(y + dy) * 2 + 1][(x + dx) * 2 + 1] = true;
    seen.add(id(x + dx, y + dy));
    from.set(id(x + dx, y + dy), id(x, y));
    stack.push([x + dx, y + dy]);
  }

  // Walk back from the dead end, marking rooms and the gaps between them.
  const path = new Set<number>();
  const mark = (x: number, y: number) => path.add(y * width + x);
  for (let room: number | undefined = deepest.room; room !== undefined; room = from.get(room)) {
    const x = (room % cols) * 2 + 1;
    const y = Math.floor(room / cols) * 2 + 1;
    mark(x, y);
    const previous = from.get(room);
    if (previous !== undefined) mark((x + (previous % cols) * 2 + 1) / 2, (y + Math.floor(previous / cols) * 2 + 1) / 2);
  }

  let written = 0;
  const wall = (length: number) => Array.from({ length }, () => SOURCE[written++ % SOURCE.length]).join("");
  const lines: Run[][] = [];
  for (let y = 0; y < height; y++) {
    const isRoomRow = y % 2 === 1;
    for (let line = 0; line < (isRoomRow ? 2 : 1); line++) {
      const runs: Run[] = [];
      const add = (kind: Run["kind"], text: string) => {
        const last = runs[runs.length - 1];
        if (last?.kind === kind) last.text += text;
        else runs.push({ kind, text });
      };
      for (let x = 0; x < width; x++) {
        const size = x % 2 ? ROOM_WIDTH : WALL_WIDTH;
        // A step shows on the first line of its room, and on the second only when the path goes on down.
        const stepped = x % 2 === 1 && path.has(y * width + x) && (line === 0 || path.has((y + 1) * width + x));
        if (!open[y][x]) add("wall", wall(size));
        else if (!stepped) add("blank", " ".repeat(size));
        else {
          add("blank", " ");
          add("path", word);
          add("blank", " ");
        }
      }
      lines.push(runs);
    }
  }
  return lines;
}
