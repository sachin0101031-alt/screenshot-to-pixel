import { describe, expect, it } from "vitest";
import { getListings } from "@/data/listings";
import { filterListings, sortListings } from "@/lib/listing-filters";

const all = getListings();

describe("filterListings", () => {
  it("returns everything with no filters", () => {
    expect(filterListings(all, {})).toHaveLength(all.length);
  });

  it("keeps only homes inside the price range", () => {
    const out = filterListings(all, { minPrice: 1000000, maxPrice: 1500000 });
    expect(out.length).toBeGreaterThan(0);
    expect(out.every((l) => l.price >= 1000000 && l.price <= 1500000)).toBe(true);
  });

  it("treats beds and baths as minimums", () => {
    const out = filterListings(all, { beds: 4, baths: 3 });
    expect(out.length).toBeGreaterThan(0);
    expect(out.every((l) => l.beds >= 4 && l.baths >= 3)).toBe(true);
  });

  it("filters by property type and area together", () => {
    const out = filterListings(all, { type: "Townhome", area: "vellore-village" });
    expect(out.map((l) => l.id).sort()).toEqual(["contemporary-townhome"]);
  });

  it("returns nothing when no home matches", () => {
    expect(filterListings(all, { maxPrice: 100000 })).toEqual([]);
  });
});

describe("sortListings", () => {
  it("orders by price ascending", () => {
    const prices = sortListings(all, "price-asc").map((l) => l.price);
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
  });
});
