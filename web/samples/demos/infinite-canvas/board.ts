import type { Link, Note } from "../../infinite-canvas/art";
import type { Rect } from "../../infinite-canvas/camera";

/**
 * The demo board, in world pixels. Note ids double as copy keys: `<id>Title` and `<id>Body`
 * (the hub's title is the style name). Frames group notes under a label (`frame<Name>` keys).
 */
export type NoteId = "hub" | "pan" | "zoom" | "keys" | "touch" | "grid" | "links" | "lod" | "map" | "fit" | "clamp" | "move" | "fine" | "far";
export type DemoNote = Note & { id: NoteId };
export type FrameKey = "frameInput" | "frameRender" | "frameNav";

export const FRAMES: (Rect & { key: FrameKey })[] = [
  { key: "frameInput", x: 60, y: 60, w: 680, h: 540 },
  { key: "frameRender", x: 1280, y: 60, w: 680, h: 540 },
  { key: "frameNav", x: 520, y: 860, w: 920, h: 300 },
];

export const NOTES: DemoNote[] = [
  { id: "pan", x: 100, y: 110, w: 270, h: 170, tone: "yellow", tilt: -2 },
  { id: "zoom", x: 420, y: 120, w: 280, h: 180, tone: "blue", tilt: 1.5 },
  { id: "keys", x: 100, y: 330, w: 280, h: 220, tone: "paper" },
  { id: "touch", x: 425, y: 350, w: 275, h: 195, tone: "green", tilt: -1 },
  { id: "hub", x: 860, y: 340, w: 300, h: 200, tone: "paper" },
  { id: "fine", x: 1060, y: 630, w: 150, h: 86, tone: "yellow", tilt: 2 },
  { id: "grid", x: 1320, y: 110, w: 280, h: 190, tone: "paper" },
  { id: "links", x: 1640, y: 120, w: 280, h: 190, tone: "pink", tilt: 2 },
  { id: "lod", x: 1320, y: 340, w: 280, h: 200, tone: "yellow", tilt: -1.5 },
  { id: "map", x: 1640, y: 350, w: 280, h: 195, tone: "blue" },
  { id: "fit", x: 560, y: 905, w: 270, h: 180, tone: "green" },
  { id: "clamp", x: 870, y: 900, w: 260, h: 180, tone: "pink", tilt: 1 },
  { id: "move", x: 1160, y: 905, w: 250, h: 200, tone: "yellow", tilt: -1 },
  { id: "far", x: 2200, y: 1380, w: 270, h: 170, tone: "blue", tilt: 2 },
];

export const LINKS: Link[] = [
  ["hub", "zoom"],
  ["hub", "grid"],
  ["hub", "clamp"],
  ["hub", "fine"],
  ["pan", "zoom"],
  ["keys", "touch"],
  ["zoom", "touch"],
  ["grid", "links"],
  ["lod", "map"],
  ["fit", "clamp"],
  ["clamp", "move"],
  ["map", "far"],
];

/** What the first view frames on wide screens: the input frame and the hub. */
export const HOME_RECT: Rect = { x: 60, y: 60, w: 1120, h: 560 };

/** The small board in the second screen: three notes and two links, titles only. */
export const MINI_NOTES: DemoNote[] = [
  { id: "pan", x: 40, y: 40, w: 200, h: 110, tone: "yellow", tilt: -2 },
  { id: "zoom", x: 330, y: 120, w: 200, h: 110, tone: "blue", tilt: 1.5 },
  { id: "grid", x: 90, y: 250, w: 200, h: 110, tone: "paper" },
];
export const MINI_LINKS: Link[] = [
  ["pan", "zoom"],
  ["pan", "grid"],
];
