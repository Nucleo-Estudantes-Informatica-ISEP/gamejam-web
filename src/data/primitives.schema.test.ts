import { describe, expect, it } from "vitest";
import { absoluteUrl, image, isoDate } from "./primitives.schema.ts";

describe("primitives", () => {
  it("rejects a date that does not exist", () => {
    expect(isoDate.safeParse("2027-02-30").success).toBe(false);
  });

  it("rejects a relative URL", () => {
    expect(absoluteUrl.safeParse("/regulation").success).toBe(false);
  });

  it("requires an image path from the site root and a description", () => {
    expect(image.safeParse({ src: "logo.png", alt: "" }).success).toBe(false);
  });
});
