import { join } from "node:path";
import { readEntries, unknownReferences } from "../schema/read-entries";
import { StyleSchema } from "../schema/style.schema";
import { PageWireframeSchema } from "../schema/wireframe.schema";

const DATA = join(import.meta.dirname, "..", "data");
const styles = readEntries(join(DATA, "styles"), StyleSchema);
const wireframes = readEntries(join(DATA, "wireframes"), PageWireframeSchema);

for (const [name, { entries, files }] of Object.entries({ styles, wireframes })) {
  const verified = entries.filter((entry) => entry.status === "verified").length;
  console.log(`${entries.length} ${name} read (${verified} verified, ${entries.length - verified} draft) from ${files} files`);
}

const errors = [...styles.errors, ...unknownReferences(styles.entries), ...wireframes.errors.map((error) => `wireframes/${error}`)];
if (errors.length) {
  console.error(`\n${errors.length} problem(s):\n\n${errors.join("\n\n")}`);
  process.exit(1);
}
console.log("OK: every file matches the schema");
