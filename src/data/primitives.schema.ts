import { z } from "zod";

/** Calendar date as `YYYY-MM-DD`. */
export const isoDate = z.iso.date();

export const absoluteUrl = z.url();

/** Path of a file served from `public/`, plus the text that describes it. */
export const image = z.object({
  src: z.string().startsWith("/"),
  alt: z.string().min(1),
});
