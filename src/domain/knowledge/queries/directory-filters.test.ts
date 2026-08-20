import { describe, it, expect } from "vitest";
import { applyDirectoryFilters, EMPTY_DIRECTORY_FILTERS, activeFilterCount } from "./directory-filters";
import { ALL_ITEMS } from "@/mocks/fixtures/items";

describe("applyDirectoryFilters", () => {
  it("returns everything when no filters are active", () => {
    expect(applyDirectoryFilters(ALL_ITEMS, EMPTY_DIRECTORY_FILTERS).length).toBe(ALL_ITEMS.length);
  });

  it("filters by search text against the title", () => {
    const result = applyDirectoryFilters(ALL_ITEMS, { ...EMPTY_DIRECTORY_FILTERS, search: "Refund Policy" });
    expect(result.every((i) => i.title.toLowerCase().includes("refund policy"))).toBe(true);
    expect(result.length).toBeGreaterThan(0);
  });

  it("filters restricted-only items", () => {
    const result = applyDirectoryFilters(ALL_ITEMS, { ...EMPTY_DIRECTORY_FILTERS, restrictedOnly: true });
    expect(result.every((i) => i.isRestricted)).toBe(true);
    expect(result.length).toBeGreaterThan(0);
  });

  it("filters metadata-only items", () => {
    const result = applyDirectoryFilters(ALL_ITEMS, { ...EMPTY_DIRECTORY_FILTERS, metadataOnly: true });
    expect(result.every((i) => i.contentFidelity === "metadata_only")).toBe(true);
  });

  it("counts active filters correctly", () => {
    expect(activeFilterCount(EMPTY_DIRECTORY_FILTERS)).toBe(0);
    expect(activeFilterCount({ ...EMPTY_DIRECTORY_FILTERS, restrictedOnly: true, hasComments: true })).toBe(2);
  });
});
