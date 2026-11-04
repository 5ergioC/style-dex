import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { z } from "zod";
import { StyleSchema } from "../schema/style.schema";

const out = join(import.meta.dirname, "..", "schema", "style.schema.json");
const jsonSchema = z.toJSONSchema(StyleSchema, { unrepresentable: "any" });
writeFileSync(out, JSON.stringify(jsonSchema, null, 2) + "\n");
console.log(`wrote ${out}`);
