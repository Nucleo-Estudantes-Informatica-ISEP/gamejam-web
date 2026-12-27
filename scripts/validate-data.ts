// Validates every content file against its schema and exits with 1 when one is
// invalid, so that `pnpm typecheck` and `pnpm build` fail on a broken file.
//
// Register new content files in `registry` together with their schema.
import { z } from "zod";
import edition from "../src/data/edition/edition.json" with { type: "json" };
import { editionSchema } from "../src/data/edition/edition.schema.ts";

const registry: { name: string; data: unknown; schema: z.ZodType }[] = [
  {
    name: "src/data/edition/edition.json",
    data: edition,
    schema: editionSchema,
  },
];

const problems: string[] = [];

for (const { name, data, schema } of registry) {
  const result = schema.safeParse(data);
  if (!result.success) {
    problems.push(`${name}:\n${z.prettifyError(result.error)}`);
  }
}

if (problems.length > 0) {
  console.error(problems.join("\n\n"));
  process.exit(1);
}

console.log(`Validated ${registry.length} content file(s).`);
