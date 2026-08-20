import type {
  KnowledgeAsset,
  KnowledgeChangeEvent,
  KnowledgeChunk,
  KnowledgeCitation,
  KnowledgeClassification,
  KnowledgeClassificationAssignment,
  KnowledgeComment,
  KnowledgeLabel,
  KnowledgePolicy,
  KnowledgeRevision,
  KnowledgeTask,
} from "@/domain/knowledge/models";
import { NAMED_ITEMS, getItem } from "./items";

export const LABELS: KnowledgeLabel[] = [
  "policy",
  "approved",
  "engineering",
  "runbook",
  "security",
  "deprecated",
  "draft",
  "customer-facing",
].map((name) => ({ id: `label-${name}`, name }));

export const CLASSIFICATIONS: KnowledgeClassification[] = [
  { id: "classification-public", name: "Public", sensitivity: "public" },
  { id: "classification-internal", name: "Internal", sensitivity: "internal" },
  { id: "classification-confidential", name: "Confidential", sensitivity: "confidential" },
  { id: "classification-restricted", name: "Restricted", sensitivity: "restricted" },
];

export const CLASSIFICATION_ASSIGNMENTS: KnowledgeClassificationAssignment[] = [
  { itemId: "item-soc2-matrix", classificationId: "classification-restricted" },
  { itemId: "item-large-attachment", classificationId: "classification-restricted" },
  { itemId: "item-partner-integration-guide", classificationId: "classification-public" },
  { itemId: "item-refund-policy", classificationId: "classification-public" },
];

export const POLICIES: KnowledgePolicy[] = [
  { id: "policy-restrict-security", name: "Security & Compliance Access", description: "Limits SEC space content to Security Reviewers and administrators." },
  { id: "policy-employee-general", name: "Employee General Access", description: "Grants confirmed employees read access to non-restricted knowledge." },
];

export const COMMENTS: KnowledgeComment[] = [
  { id: "comment-1", itemId: "item-onboarding-guide", mode: "footer", authorPrincipalId: "principal-sam-okafor", createdAt: "2026-05-02T10:00:00.000Z", updatedAt: null, body: "Should we add a section on remote-hire equipment shipping?", resolved: false, anchorText: null, parentCommentId: null, likeCount: 1 },
  { id: "comment-2", itemId: "item-onboarding-guide", mode: "footer", authorPrincipalId: "principal-nadia-khan", createdAt: "2026-05-02T14:00:00.000Z", updatedAt: null, body: "Good call — added under Week 1 checklist.", resolved: false, anchorText: null, parentCommentId: "comment-1", likeCount: 0 },
  { id: "comment-3", itemId: "item-onboarding-guide", mode: "inline", authorPrincipalId: "principal-tom-reyes", createdAt: "2026-05-10T09:00:00.000Z", updatedAt: null, body: "Confirm this still matches the current benefits vendor.", resolved: false, anchorText: "benefits enrolment", parentCommentId: null, likeCount: 0 },
  { id: "comment-4", itemId: "item-onboarding-guide", mode: "inline", authorPrincipalId: "principal-nadia-khan", createdAt: "2026-05-11T09:00:00.000Z", updatedAt: null, body: "Confirmed, no change needed.", resolved: true, anchorText: "benefits enrolment", parentCommentId: "comment-3", likeCount: 0 },
  { id: "comment-5", itemId: "item-payment-runbook", mode: "inline", authorPrincipalId: "principal-hannah-cole", createdAt: "2026-06-20T09:00:00.000Z", updatedAt: null, body: "What's the fallback if the secondary processor is also degraded?", resolved: false, anchorText: "fail over to the secondary processor", parentCommentId: null, likeCount: 2 },
  { id: "comment-6", itemId: "item-refund-policy", mode: "footer", authorPrincipalId: "principal-jamie-lin", createdAt: "2026-06-01T09:00:00.000Z", updatedAt: null, body: "Does this apply to partner-resold licenses too?", resolved: false, anchorText: null, parentCommentId: null, likeCount: 0 },
  { id: "comment-7", itemId: "item-refund-policy", mode: "footer", authorPrincipalId: "principal-lucia-fernandez", createdAt: "2026-06-01T13:00:00.000Z", updatedAt: null, body: "Yes, same terms apply per the reseller agreement.", resolved: false, anchorText: null, parentCommentId: "comment-6", likeCount: 0 },
  { id: "comment-8", itemId: "item-refund-policy", mode: "footer", authorPrincipalId: "principal-sam-okafor", createdAt: "2026-06-05T09:00:00.000Z", updatedAt: null, body: "Linked this from the support macro library.", resolved: false, anchorText: null, parentCommentId: null, likeCount: 1 },
];

export const TASKS: KnowledgeTask[] = [
  { id: "task-1", itemId: "item-onboarding-guide", text: "Add remote-hire shipping section", status: "completed", creatorPrincipalId: "principal-sam-okafor", assigneePrincipalId: "principal-nadia-khan", dueAt: "2026-05-09T00:00:00.000Z", completedByPrincipalId: "principal-nadia-khan", completedAt: "2026-05-02T14:05:00.000Z" },
  { id: "task-2", itemId: "item-onboarding-guide", text: "Verify benefits vendor link each quarter", status: "open", creatorPrincipalId: "principal-tom-reyes", assigneePrincipalId: "principal-nadia-khan", dueAt: "2026-10-01T00:00:00.000Z", completedByPrincipalId: null, completedAt: null },
  { id: "task-3", itemId: "item-escalation-playbook", text: "Add Tier 3 contact list", status: "open", creatorPrincipalId: "principal-lucia-fernandez", assigneePrincipalId: "principal-sam-okafor", dueAt: "2026-08-15T00:00:00.000Z", completedByPrincipalId: null, completedAt: null },
  { id: "task-4", itemId: "item-escalation-playbook", text: "Review SLA breach thresholds", status: "open", creatorPrincipalId: "principal-lucia-fernandez", assigneePrincipalId: null, dueAt: null, completedByPrincipalId: null, completedAt: null },
  { id: "task-5", itemId: "item-escalation-playbook", text: "Add localized playbook for EU support", status: "open", creatorPrincipalId: "principal-lucia-fernandez", assigneePrincipalId: "principal-jamie-lin", dueAt: "2026-09-01T00:00:00.000Z", completedByPrincipalId: null, completedAt: null },
  ...Array.from({ length: 5 }, (_, i) => ({
    id: `task-launch-${i + 1}`,
    itemId: "item-open-tasks-launch-checklist",
    text: [
      "Finalize connector capability manifest",
      "Complete permission fail-closed review",
      "Run load test on initial sync",
      "Sign off on ACL completeness messaging",
      "Confirm rollback plan with platform team",
    ][i],
    status: "open" as const,
    creatorPrincipalId: "principal-hannah-cole",
    assigneePrincipalId: "principal-dev-patel",
    dueAt: "2026-08-30T00:00:00.000Z",
    completedByPrincipalId: null,
    completedAt: null,
  })),
];

export const ASSETS: KnowledgeAsset[] = [
  { id: "asset-1", itemId: "item-onboarding-guide", fileName: "it-provisioning-checklist.pdf", mimeType: "application/pdf", sizeBytes: 245_000, version: 2, uploadedByPrincipalId: "principal-nadia-khan", updatedAt: "2026-04-01T09:00:00.000Z", extractionStatus: "extracted", binaryRetention: "stored_secure", labels: [] },
  { id: "asset-2", itemId: "item-onboarding-guide", fileName: "org-chart.png", mimeType: "image/png", sizeBytes: 812_000, version: 1, uploadedByPrincipalId: "principal-nadia-khan", updatedAt: "2026-02-14T09:00:00.000Z", extractionStatus: "preview_only", binaryRetention: "stored_secure", labels: [] },
  { id: "asset-3", itemId: "item-large-attachment", fileName: "dr-plan-full-appendix.zip", mimeType: "application/zip", sizeBytes: 412_000_000, version: 1, uploadedByPrincipalId: "principal-tom-reyes", updatedAt: "2026-03-01T09:00:00.000Z", extractionStatus: "skipped_too_large", binaryRetention: "not_stored", labels: ["security"] },
];

export const REVISIONS: KnowledgeRevision[] = [
  { id: "rev-leave-1", itemId: "item-leave-policy", version: 1, authorPrincipalId: "principal-nadia-khan", timestamp: "2024-01-05T09:00:00.000Z", message: "Initial policy", isMinorEdit: false, isCurrent: false, bodyRetained: true, bodyPlainText: "Full-time employees accrue 18 days of annual leave per year." },
  { id: "rev-leave-2", itemId: "item-leave-policy", version: 3, authorPrincipalId: "principal-nadia-khan", timestamp: "2025-01-05T09:00:00.000Z", message: "Increased accrual to 20 days", isMinorEdit: false, isCurrent: false, bodyRetained: true, bodyPlainText: "Full-time employees accrue 20 days of annual leave per year." },
  { id: "rev-leave-3", itemId: "item-leave-policy", version: 5, authorPrincipalId: "principal-nadia-khan", timestamp: "2026-01-05T09:00:00.000Z", message: "Increased accrual to 22 days; added approval SLA", isMinorEdit: false, isCurrent: true, bodyRetained: true, bodyPlainText: "Full-time employees accrue 22 days of annual leave per year. Requests must be submitted at least 5 business days in advance and approved by a manager." },
  { id: "rev-travel-3", itemId: "item-travel-policy-previous", version: 3, authorPrincipalId: "principal-nadia-khan", timestamp: "2025-09-02T09:00:00.000Z", message: "Lowered per-diem cap", isMinorEdit: false, isCurrent: false, bodyRetained: true, bodyPlainText: "Domestic travel requires manager approval. Per diem for meals is capped at $60/day. Business-class airfare is approved only for flights over 8 hours." },
  { id: "rev-travel-4", itemId: "item-travel-policy-current", version: 4, authorPrincipalId: "principal-nadia-khan", timestamp: "2026-07-10T09:00:00.000Z", message: "Raised per-diem cap; shortened business-class threshold", isMinorEdit: false, isCurrent: true, bodyRetained: true, bodyPlainText: "Domestic travel requires manager approval and must be booked through the corporate travel portal. Per diem for meals is capped at $75/day. Business-class airfare is approved only for flights over 6 hours." },
];

export const CHUNKS: KnowledgeChunk[] = NAMED_ITEMS.filter((i) => i.bodyPlainText).map((item, idx) => ({
  id: `chunk-${item.id}`,
  itemId: item.id,
  chunkingVersion: "chunker@1.2.0",
  indexState: item.indexState === "failed" ? "failed" : "indexed",
  headingPath: [item.title],
  tokenCount: 120 + idx * 7,
  sourceAnchor: `#body`,
  contentChecksum: item.contentChecksum,
  permissionEnvelopeId: item.isRestricted ? "envelope-restricted" : "envelope-standard",
  classificationId: item.classificationId,
  previewText: item.bodyPlainText ?? "",
}));

export function citationForItem(itemId: string, snippet?: string): KnowledgeCitation {
  const item = getItem(itemId);
  if (!item) throw new Error(`Unknown item ${itemId}`);
  const chunk = CHUNKS.find((c) => c.itemId === itemId);
  return {
    id: `citation-${itemId}`,
    chunkId: chunk?.id ?? `chunk-${itemId}`,
    itemId,
    itemTitle: item.title,
    containerKey: item.containerId.replace("container-", "").toUpperCase(),
    version: item.currentVersion,
    updatedAt: item.updatedAt,
    headingPath: [item.title],
    snippet: snippet ?? item.bodyPlainText ?? "",
    sourceUrl: item.sourceUrl,
  };
}

export const CHANGE_EVENTS: KnowledgeChangeEvent[] = [
  { id: "event-1", connectionId: "connection-acme-confluence", itemId: "item-travel-policy-current", itemTitle: "Travel and Expense Policy", containerKey: "PEOPLE", type: "body_updated", detectedAt: "2026-07-10T09:05:00.000Z", providerTimestamp: "2026-07-10T09:00:00.000Z", syncRunId: "syncrun-2026-07-10-incremental", before: "Per diem capped at $60/day", after: "Per diem capped at $75/day", visibleToExternalCollaborator: false, isRestrictedContext: false },
  { id: "event-2", connectionId: "connection-acme-confluence", itemId: "item-moved-runbook", itemTitle: "Database Failover Runbook", containerKey: "ENG", type: "moved", detectedAt: "2026-07-12T09:05:00.000Z", providerTimestamp: "2026-07-12T09:00:00.000Z", syncRunId: "syncrun-2026-07-12-incremental", before: "People Operations", after: "Engineering", visibleToExternalCollaborator: false, isRestrictedContext: false },
  { id: "event-3", connectionId: "connection-acme-confluence", itemId: "item-eng-weekly-update", itemTitle: "Engineering Weekly Update — Week 30", containerKey: "ENG", type: "item_created", detectedAt: "2026-07-27T09:05:00.000Z", providerTimestamp: "2026-07-27T09:00:00.000Z", syncRunId: "syncrun-2026-07-27-incremental", before: null, after: null, visibleToExternalCollaborator: false, isRestrictedContext: false },
  { id: "event-4", connectionId: "connection-acme-confluence", itemId: "item-escalation-playbook", itemTitle: "Customer Escalation Playbook", containerKey: "SUPPORT", type: "task_completed", detectedAt: "2026-07-28T09:05:00.000Z", providerTimestamp: "2026-07-28T09:00:00.000Z", syncRunId: "syncrun-2026-07-28-incremental", before: "open", after: "completed", visibleToExternalCollaborator: false, isRestrictedContext: false },
  { id: "event-5", connectionId: "connection-acme-confluence", itemId: "item-soc2-matrix", itemTitle: "SOC 2 Access Control Matrix", containerKey: "SEC", type: "permission_changed", detectedAt: "2026-07-20T09:05:00.000Z", providerTimestamp: "2026-07-20T09:00:00.000Z", syncRunId: "syncrun-2026-07-20-incremental", before: "Security Reviewers", after: "Security Reviewers + Platform Admins", visibleToExternalCollaborator: false, isRestrictedContext: true },
  { id: "event-6", connectionId: "connection-acme-confluence", itemId: "item-partner-integration-guide", itemTitle: "Partner Integration Guide", containerKey: "PARTNER", type: "metadata_updated", detectedAt: "2026-07-18T09:05:00.000Z", providerTimestamp: "2026-07-18T09:00:00.000Z", syncRunId: "syncrun-2026-07-18-incremental", before: null, after: null, visibleToExternalCollaborator: true, isRestrictedContext: false },
  { id: "event-7", connectionId: "connection-acme-confluence", itemId: "item-extraction-failure", itemTitle: "Legacy Migration Notes (parse failed)", containerKey: "ENG", type: "parse_failed", detectedAt: "2026-07-15T09:05:00.000Z", providerTimestamp: "2026-07-15T09:00:00.000Z", syncRunId: "syncrun-2026-07-15-incremental", before: null, after: null, visibleToExternalCollaborator: false, isRestrictedContext: false },
  { id: "event-8", connectionId: "connection-acme-confluence", itemId: "item-archived-2024-benefits", itemTitle: "2024 Benefits Guide (archived)", containerKey: "PEOPLE", type: "archived", detectedAt: "2026-06-01T09:05:00.000Z", providerTimestamp: "2026-06-01T09:00:00.000Z", syncRunId: "syncrun-2026-06-01-incremental", before: "current", after: "archived", visibleToExternalCollaborator: false, isRestrictedContext: false },
  { id: "event-9", connectionId: "connection-acme-confluence", itemId: "asset-1", itemTitle: "it-provisioning-checklist.pdf", containerKey: "PEOPLE", type: "attachment_added", detectedAt: "2026-07-22T09:05:00.000Z", providerTimestamp: "2026-07-22T09:00:00.000Z", syncRunId: "syncrun-2026-07-22-incremental", before: null, after: null, visibleToExternalCollaborator: false, isRestrictedContext: false },
  { id: "event-10", connectionId: "connection-acme-confluence", itemId: "principal-dev-patel", itemTitle: "Dev Patel", containerKey: "—", type: "user_added", detectedAt: "2026-07-25T09:05:00.000Z", providerTimestamp: "2026-07-25T09:00:00.000Z", syncRunId: "syncrun-2026-07-25-incremental", before: null, after: null, visibleToExternalCollaborator: false, isRestrictedContext: false },
  { id: "event-11", connectionId: "connection-acme-confluence", itemId: "group-security-reviewers", itemTitle: "Security Reviewers", containerKey: "—", type: "group_membership_changed", detectedAt: "2026-07-29T09:05:00.000Z", providerTimestamp: "2026-07-29T09:00:00.000Z", syncRunId: "syncrun-2026-07-29-incremental", before: "4 members", after: "5 members", visibleToExternalCollaborator: false, isRestrictedContext: true },
];
