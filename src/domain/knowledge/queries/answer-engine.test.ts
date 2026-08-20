import { describe, it, expect } from "vitest";
import { buildAnswer } from "./answer-engine";
import { PERSONAS } from "@/domain/knowledge/permissions/personas";

describe("buildAnswer", () => {
  it("returns a grounded answer with citations for the refund policy question", () => {
    const result = buildAnswer("What is our refund policy for annual subscriptions?", PERSONAS.platform_admin, false);
    expect(result.warningType).toBeNull();
    expect(result.citations.length).toBeGreaterThan(0);
    expect(result.answer).toContain("30 days");
  });

  it("returns insufficient evidence for an unrecognised question", () => {
    const result = buildAnswer("What is the meaning of life?", PERSONAS.platform_admin, false);
    expect(result.warningType).toBe("insufficient");
    expect(result.citations.length).toBe(0);
  });

  it("flags a stale-content warning for the compliance FAQ question", () => {
    const result = buildAnswer("Which policies have not been updated in the last year?", PERSONAS.platform_admin, false);
    expect(result.warningType).toBe("stale");
  });

  it("denies restricted evidence to a persona that cannot see restricted content", () => {
    const result = buildAnswer("Which pages describe SOC 2 access controls?", PERSONAS.employee, false);
    expect(result.warningType).toBe("restricted");
    expect(result.citations.length).toBe(0);
  });

  it("grants full evidence to an administrator for the same restricted question", () => {
    const result = buildAnswer("Which pages describe SOC 2 access controls?", PERSONAS.platform_admin, false);
    expect(result.warningType).toBeNull();
    expect(result.citations.length).toBeGreaterThan(0);
  });
});
