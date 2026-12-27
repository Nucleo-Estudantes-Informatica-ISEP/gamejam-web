import raw from "./edition.json";
import { type Edition, editionSchema } from "./edition.schema.ts";

// An invalid content file fails the build here.
export const edition: Edition = editionSchema.parse(raw);
