import { describe, it, expect } from "vitest";
import { canPersonaSeeItem, filterVisibleItems } from "./access";
import { PERSONAS } from "./personas";
import type { KnowledgeItem } from "@/domain/knowledge/models";

function makeItem(overrides: Partial<KnowledgeItem>): KnowledgeItem {
  return {
    id: "item-1",
    externalId: "ext-1",
    connectionId: "conn-1",
    containerId: "container-eng",
    kind: "document",
    title: "Test item",
    lifecycleState: "current",
    contentFidelity: "full",
    parentId: null,
    breadcrumb: [],
    authorPrincipalId: "principal-x",
    ownerPrincipalId: "principal-x",
    previousOwnerPrincipalId: null,
    createdAt: "2025-01-01T00:00:00.000Z",
    publishedAt: "2025-01-01T00:00:00.000Z",
    updatedAt: "2025-01-01T00:00:00.000Z",
    labels: [],
    classificationId: null,
    sourceUrl: "https://example.com",
    currentVersion: 1,
    isRestricted: false,
    aclCompleteness: "complete",
    syncState: "completed",
    parseState: "ok",
    indexState: "indexed",
    commentCount: 0,
    attachmentCount: 0,
    openTaskCount: 0,
    hasUnresolvedInlineComments: false,
    updatedSinceLastSync: false,
    isStale: false,
    bodyPlainText: null,
    bodyHtml: null,
    movedFrom: null,
    warnings: [],
    firstSeenAt: "2025-01-01T00:00:00.000Z",
    lastSeenAt: "2025-01-01T00:00:00.000Z",
    lastSynchronisedAt: "2025-01-01T00:00:00.000Z",
    contentChecksum: "sha",
    mappingVersion: "v1",
    parserVersion: "v1",
    syncRunId: "run-1",
    ...overrides,
  };
}

describe("canPersonaSeeItem", () => {
  it("allows a platform admin to see restricted content", () => {
    const item = makeItem({ isRestricted: true, aclCompleteness: "partial" });
    expect(canPersonaSeeItem(PERSONAS.platform_admin, item)).toBe(true);
  });

  it("fails closed for a standard employee on restricted content with incomplete ACL", () => {
    const item = makeItem({ isRestricted: true, aclCompleteness: "partial" });
    expect(canPersonaSeeItem(PERSONAS.employee, item)).toBe(false);
  });

  it("still denies a standard employee on restricted content even when ACL is complete", () => {
    // Fail-closed: completeness alone never grants broad access without an explicit policy.
    const item = makeItem({ isRestricted: true, aclCompleteness: "complete" });
    expect(canPersonaSeeItem(PERSONAS.employee, item)).toBe(false);
  });

  it("allows a standard employee to see non-restricted content in a visible container", () => {
    const item = makeItem({ isRestricted: false, containerId: "container-eng" });
    expect(canPersonaSeeItem(PERSONAS.employee, item)).toBe(true);
  });

  it("denies access to a container outside the persona's visible set", () => {
    const item = makeItem({ containerId: "container-sec" });
    expect(canPersonaSeeItem(PERSONAS.employee, item)).toBe(false);
  });

  it("denies the no-access persona everything", () => {
    const item = makeItem({});
    expect(canPersonaSeeItem(PERSONAS.no_access, item)).toBe(false);
  });
});

describe("filterVisibleItems", () => {
  it("never leaks restricted items into visible counts for non-privileged personas", () => {
    const items = [
      makeItem({ id: "a", isRestricted: false, containerId: "container-eng" }),
      makeItem({ id: "b", isRestricted: true, aclCompleteness: "partial", containerId: "container-eng" }),
    ];
    const visible = filterVisibleItems(PERSONAS.employee, items);
    expect(visible.map((i) => i.id)).toEqual(["a"]);
  });
});
