import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { getListings } from "@/data/listings";

describe("listing photos", () => {
  it("starts every home with an outside photo, and every file exists", () => {
    for (const listing of getListings()) {
      expect(listing.photos[0]?.room).toBe("Outside");
      for (const { src } of listing.photos) expect(existsSync(`public${src}`), src).toBe(true);
    }
  });
});
