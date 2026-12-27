import { z } from "zod";
import { isoDate } from "../primitives.schema.ts";

export const editionSchema = z
  .strictObject({
    name: z.string().min(1),
    year: z.number().int().min(2026),
    startDate: isoDate,
    endDate: isoDate,
  })
  .refine((edition) => edition.startDate <= edition.endDate, {
    message: "endDate is before startDate",
    path: ["endDate"],
  });

export type Edition = z.infer<typeof editionSchema>;
