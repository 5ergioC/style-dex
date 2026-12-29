import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { z } from "zod";
import { StyleSchema } from "../schema/style.schema";
import { PageWireframeSchema } from "../schema/wireframe.schema";

for (const [name, schema] of Object.entries({ style: StyleSchema, wireframe: PageWireframeSchema })) {
  const out = join(import.meta.dirname, "..", "schema", `${name}.schema.json`);
  writeFileSync(out, JSON.stringify(z.toJSONSchema(schema, { unrepresentable: "any" }), null, 2) + "\n");
  console.log(`wrote ${out}`);
}
