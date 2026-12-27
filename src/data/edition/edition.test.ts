import { describe, expect, it } from "vitest";
import data from "./edition.json";
import { editionSchema } from "./edition.schema.ts";

describe("edition", () => {
  it("accepts the committed file", () => {
    expect(editionSchema.safeParse(data).success).toBe(true);
  });

  it("names the path of a bad field", () => {
    const result = editionSchema.safeParse({ ...data, startDate: "March" });
    expect(result.error?.issues[0]?.path).toEqual(["startDate"]);
  });

  it("rejects an end date before the start date", () => {
    const result = editionSchema.safeParse({ ...data, endDate: "2027-03-01" });
    expect(result.error?.issues[0]?.path).toEqual(["endDate"]);
  });
});
