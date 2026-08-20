import { describe, it, expect } from "vitest";
import { dependenciesOf, dependentsOf, MODEL_CATALOG, BASIC_DIRECTORY_MODELS, FULL_CONTEXT_MODELS } from "./model-catalog";

describe("model-catalog dependencies", () => {
  it("marks knowledge_items as mandatory", () => {
    const item = MODEL_CATALOG.find((m) => m.id === "knowledge_items");
    expect(item?.mandatory).toBe(true);
  });

  it("chunks depend on renditions", () => {
    expect(dependenciesOf("chunks")).toContain("renditions");
  });

  it("citations depend on chunks, transitively requiring renditions", () => {
    expect(dependenciesOf("citations")).toContain("chunks");
  });

  it("disabling renditions surfaces chunks as a dependent to cascade-disable", () => {
    expect(dependentsOf("renditions")).toContain("chunks");
  });

  it("Basic Directory package excludes comments and chunks", () => {
    expect(BASIC_DIRECTORY_MODELS).not.toContain("comments");
    expect(BASIC_DIRECTORY_MODELS).not.toContain("chunks");
  });

  it("Full Knowledge Context enables every catalogued model", () => {
    expect(FULL_CONTEXT_MODELS.length).toBe(MODEL_CATALOG.length);
  });
});
