import "server-only";
import fs from "node:fs";
import path from "node:path";
import { readEntries } from "@schema/read-entries";
import { pairingProblems, PageWireframeSchema, PairingsSchema, type PageWireframe } from "@schema/wireframe.schema";
import { getStyles } from "./styles";

const DATA_DIR = path.join(process.cwd(), "..", "data");

/** Reads and validates every file in data/wireframes at build time; a bad file fails the build. */
export function getWireframes(): PageWireframe[] {
  const { entries, errors } = readEntries(path.join(DATA_DIR, "wireframes"), PageWireframeSchema);
  if (errors.length) throw new Error(`Stylonym data does not match schema/wireframe.schema.ts:\n\n${errors.join("\n\n")}`);
  return entries;
}

/** The wireframes recommended for each style, best first. */
export function getPairings(): Record<string, string[]> {
  const pairings = PairingsSchema.parse(JSON.parse(fs.readFileSync(path.join(DATA_DIR, "pairings.json"), "utf8")));
  const slugs = (entries: { slug: string }[]) => entries.map((entry) => entry.slug);
  const errors = pairingProblems(pairings, slugs(getStyles()), slugs(getWireframes()));
  if (errors.length) throw new Error(errors.join("\n"));
  return pairings;
}
