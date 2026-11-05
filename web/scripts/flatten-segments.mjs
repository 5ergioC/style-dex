// Next 16 static export writes per-segment prefetch payloads as nested folders
// (out/en/__next.!KHNpdGUp/$d$locale/__PAGE__.txt) but the client requests them as one
// dotted file name (out/en/__next.!KHNpdGUp.$d$locale.__PAGE__.txt). Plain static hosts
// then answer 404 on every prefetch. This copies each nested file to its dotted name.
import { cpSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const OUT = join(process.cwd(), "out");
let copied = 0;

function flatten(segmentDir, prefix, parent) {
  for (const entry of readdirSync(segmentDir)) {
    const path = join(segmentDir, entry);
    const name = `${prefix}.${entry}`;
    if (statSync(path).isDirectory()) flatten(path, name, parent);
    else {
      cpSync(path, join(parent, name));
      copied++;
    }
  }
}

function walk(dir) {
  for (const entry of readdirSync(dir)) {
    const path = join(dir, entry);
    if (!statSync(path).isDirectory() || entry === "_next") continue;
    if (entry.startsWith("__next.")) flatten(path, entry, dir);
    else walk(path);
  }
}

walk(OUT);
console.log(`flatten-segments: ${copied} prefetch files copied to dotted names`);
