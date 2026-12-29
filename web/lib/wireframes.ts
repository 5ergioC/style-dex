import "server-only";
import path from "node:path";
import { readEntries } from "@schema/read-entries";
import { PageWireframeSchema, type PageWireframe } from "@schema/wireframe.schema";

/** Reads and validates every file in data/wireframes at build time; a bad file fails the build. */
export function getWireframes(): PageWireframe[] {
  const { entries, errors } = readEntries(path.join(process.cwd(), "..", "data", "wireframes"), PageWireframeSchema);
  if (errors.length) throw new Error(`Stylonym data does not match schema/wireframe.schema.ts:\n\n${errors.join("\n\n")}`);
  return entries;
}
