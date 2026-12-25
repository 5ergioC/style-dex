/** Minutes past midnight on the sample's fixed Friday. */
export const NOW = 14 * 60 + 32;
export const DAY = 24 * 60;
/** Time from one high water to the next: half a lunar day. */
const CYCLE = 745;

export type Port = {
  name: string;
  /** Tonight's high water, in minutes past midnight. */
  high: number;
  /** Mean level, half range and the difference between the two tides of a day, in metres. */
  mean: number;
  range: number;
  daily: number;
  /** Height of the quay above chart zero. */
  quay: number;
  /** Cell of the port on the chart, and the offset of its name from there. */
  at: [col: number, row: number];
  label: [col: number, row: number];
};

const port = (name: string, high: number, mean: number, range: number, quay: number, at: Port["at"], label: Port["label"]): Port => ({ name, high, mean, range, daily: 0.15, quay, at, label });

/** Invented ports of an invented sound. */
export const PORTS: Port[] = [
  port("Hesk Quay", 1272, 2.65, 2.1, 4.4, [29, 12], [2, 0]),
  port("Kelpie Slip", 1265, 2.6, 2.05, 5.2, [34, 9], [2, 0]),
  port("Sallow", 1251, 2.45, 1.9, 4.8, [10, 15], [-7, 1]),
  port("Tarrow", 1258, 2.55, 1.95, 4.6, [35, 4], [2, 0]),
  port("Long Rigg", 1240, 2.4, 1.85, 4.2, [7, 3], [2, -1]),
  port("Little Gannet", 1281, 2.6, 2.0, 5.0, [48, 6], [-4, -5]),
  port("Mewstane", 1286, 2.7, 2.1, 4.9, [40, 17], [-9, -1]),
  port("Old Slip", 1236, 2.35, 1.8, 4.1, [6, 20], [2, 0]),
  port("Ardle Head", 1294, 2.75, 2.05, 5.4, [68, 3], [-11, -1]),
  port("Corrow", 1303, 2.75, 2.1, 5.3, [81, 6], [2, 1]),
];

export const height = (p: Port, minute: number) => {
  const phase = (Math.PI * (minute - p.high)) / CYCLE;
  return p.mean + p.range * Math.cos(2 * phase) + p.daily * Math.cos(phase);
};
export const highest = (p: Port) => p.mean + p.range + p.daily;
export const rising = (p: Port) => height(p, NOW + 5) > height(p, NOW);
export const clock = (minute: number) => `${String(Math.floor(minute / 60)).padStart(2, "0")}:${String(minute % 60).padStart(2, "0")}`;
