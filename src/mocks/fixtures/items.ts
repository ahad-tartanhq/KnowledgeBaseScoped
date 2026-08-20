import type { KnowledgeItem } from "@/domain/knowledge/models";
import { CONTAINERS } from "./containers";
import { createSeededRandom, pick } from "./seeded-random";

const now = "2026-07-29T10:00:00.000Z";

function baseItem(overrides: Partial<KnowledgeItem> & { id: string; title: string; containerId: string }): KnowledgeItem {
  return {
    externalId: `conf-${overrides.id}`,
    connectionId: "connection-acme-confluence",
    kind: "document",
    lifecycleState: "current",
    contentFidelity: "full",
    parentId: null,
    breadcrumb: [],
    authorPrincipalId: "principal-nadia-khan",
    ownerPrincipalId: "principal-nadia-khan",
    previousOwnerPrincipalId: null,
    createdAt: "2025-01-10T09:00:00.000Z",
    publishedAt: "2025-01-10T09:00:00.000Z",
    updatedAt: "2026-06-15T09:00:00.000Z",
    labels: [],
    classificationId: null,
    sourceUrl: `https://acme.atlassian.net/wiki/spaces/x/pages/${overrides.id}`,
    currentVersion: 3,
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
    firstSeenAt: "2025-01-11T00:00:00.000Z",
    lastSeenAt: now,
    lastSynchronisedAt: "2026-07-29T04:00:00.000Z",
    contentChecksum: `sha256-${overrides.id}`,
    mappingVersion: "confluence-mapper@1.4.0",
    parserVersion: "adf-parser@2.1.0",
    syncRunId: "syncrun-2026-07-29-daily",
    ...overrides,
  };
}

export const NAMED_ITEMS: KnowledgeItem[] = [
  baseItem({
    id: "item-onboarding-guide",
    title: "Employee Onboarding Guide",
    containerId: "container-people",
    labels: ["policy", "approved"],
    commentCount: 4,
    attachmentCount: 2,
    openTaskCount: 2,
    breadcrumb: ["People Operations", "Onboarding"],
    bodyPlainText:
      "New hires complete IT provisioning, benefits enrolment, and a 30-60-90 day plan with their manager. HR schedules orientation on the first Monday of employment.",
  }),
  baseItem({
    id: "item-leave-policy",
    title: "Annual Leave Policy",
    containerId: "container-people",
    labels: ["policy", "approved"],
    currentVersion: 5,
    commentCount: 2,
    breadcrumb: ["People Operations", "Policies"],
    bodyPlainText:
      "Full-time employees accrue 22 days of annual leave per year. Requests must be submitted at least 5 business days in advance and approved by a manager.",
  }),
  baseItem({
    id: "item-travel-policy-current",
    title: "Travel and Expense Policy",
    containerId: "container-people",
    labels: ["policy", "approved"],
    currentVersion: 4,
    updatedAt: "2026-07-10T09:00:00.000Z",
    updatedSinceLastSync: true,
    breadcrumb: ["People Operations", "Policies"],
    bodyPlainText:
      "Domestic travel requires manager approval and must be booked through the corporate travel portal. Per diem for meals is capped at $75/day. Business-class airfare is approved only for flights over 6 hours.",
  }),
  baseItem({
    id: "item-travel-policy-previous",
    title: "Travel and Expense Policy (v3, superseded)",
    containerId: "container-people",
    labels: ["policy", "deprecated"],
    lifecycleState: "archived",
    currentVersion: 3,
    updatedAt: "2025-09-02T09:00:00.000Z",
    breadcrumb: ["People Operations", "Policies"],
    bodyPlainText:
      "Domestic travel requires manager approval. Per diem for meals is capped at $60/day. Business-class airfare is approved only for flights over 8 hours.",
  }),
  baseItem({
    id: "item-refund-policy",
    title: "Refund Policy",
    containerId: "container-support",
    labels: ["policy", "approved", "customer-facing"],
    currentVersion: 6,
    commentCount: 3,
    breadcrumb: ["Customer Support", "Policies"],
    bodyPlainText:
      "Customers on annual subscriptions may request a full refund within 30 days of purchase. After 30 days, refunds are prorated for the remaining unused term, minus a 5% processing fee. Enterprise contracts follow the terms in their signed agreement.",
  }),
  baseItem({
    id: "item-payment-runbook",
    title: "Payment Gateway Incident Runbook",
    containerId: "container-eng",
    labels: ["runbook", "engineering"],
    ownerPrincipalId: "principal-dev-patel",
    authorPrincipalId: "principal-dev-patel",
    currentVersion: 8,
    commentCount: 5,
    hasUnresolvedInlineComments: true,
    breadcrumb: ["Engineering", "Runbooks"],
    bodyPlainText:
      "When the payment gateway reports elevated error rates, page the on-call engineer, check the provider status page, and fail over to the secondary processor if errors exceed 5% for 5 minutes.",
  }),
  baseItem({
    id: "item-auth-architecture",
    title: "Authentication Architecture",
    containerId: "container-eng",
    labels: ["engineering", "approved"],
    ownerPrincipalId: "principal-dev-patel",
    breadcrumb: ["Engineering", "Architecture"],
    bodyPlainText:
      "HyperSync-connected services authenticate using OAuth 2.0 with short-lived access tokens and rotating refresh tokens stored in the credential vault.",
  }),
  baseItem({
    id: "item-api-versioning",
    title: "API Versioning Guidelines",
    containerId: "container-eng",
    labels: ["engineering", "approved"],
    breadcrumb: ["Engineering", "API"],
    bodyPlainText:
      "Breaking changes require a new major version path. Minor and patch changes are backward compatible and documented in the changelog.",
  }),
  baseItem({
    id: "item-soc2-matrix",
    title: "SOC 2 Access Control Matrix",
    containerId: "container-sec",
    labels: ["security", "approved"],
    isRestricted: true,
    aclCompleteness: "partial",
    ownerPrincipalId: "principal-tom-reyes",
    breadcrumb: ["Security and Compliance", "SOC 2"],
    bodyPlainText:
      "Access to production systems requires MFA and is reviewed quarterly. All access changes are logged and retained for 7 years.",
  }),
  baseItem({
    id: "item-release-process",
    title: "Product Release Process",
    containerId: "container-product",
    labels: ["approved"],
    breadcrumb: ["Product", "Process"],
    bodyPlainText:
      "Releases follow a two-week cadence with a code freeze 48 hours before ship. Release notes are drafted by the PM and reviewed by engineering leads.",
  }),
  baseItem({
    id: "item-escalation-playbook",
    title: "Customer Escalation Playbook",
    containerId: "container-support",
    labels: ["runbook", "customer-facing"],
    ownerPrincipalId: "principal-lucia-fernandez",
    openTaskCount: 3,
    breadcrumb: ["Customer Support", "Playbooks"],
    bodyPlainText:
      "Tier 1 escalates to Tier 2 after 2 failed troubleshooting attempts. Enterprise accounts escalate directly to the Customer Success lead within 1 business hour.",
  }),
  baseItem({
    id: "item-q3-roadmap",
    title: "Q3 Product Roadmap",
    containerId: "container-product",
    labels: ["draft"],
    lifecycleState: "draft",
    ownerPrincipalId: "principal-hannah-cole",
    breadcrumb: ["Product", "Roadmap"],
    bodyPlainText: "Q3 priorities include the Knowledge Base connector GA, mobile app performance, and SSO expansion.",
  }),
  baseItem({
    id: "item-eng-weekly-update",
    title: "Engineering Weekly Update — Week 30",
    containerId: "container-eng",
    kind: "post",
    labels: ["engineering"],
    updatedAt: "2026-07-27T09:00:00.000Z",
    breadcrumb: ["Engineering", "Updates"],
    bodyPlainText: "Shipped the Confluence connector beta. Investigating a rate-limit issue in the sync worker.",
  }),
  baseItem({
    id: "item-partner-integration-guide",
    title: "Partner Integration Guide",
    containerId: "container-partner",
    labels: ["customer-facing", "approved"],
    ownerPrincipalId: "principal-hannah-cole",
    breadcrumb: ["Public Partner Documentation"],
    bodyPlainText: "Partners integrate via the HyperSync webhook API using a scoped API token issued per workspace.",
  }),

  // --- Special cases -----------------------------------------------------
  baseItem({
    id: "item-restricted-vendor-review",
    title: "Vendor Security Review — Stripe",
    containerId: "container-sec",
    isRestricted: true,
    aclCompleteness: "principal_only",
    labels: ["security"],
    bodyPlainText: null,
    contentFidelity: "partial",
  }),
  baseItem({
    id: "item-inaccessible-legal-hold",
    title: "Legal Hold Notice — Case 2026-114",
    containerId: "container-sec",
    lifecycleState: "inaccessible",
    aclCompleteness: "unavailable",
    contentFidelity: "unavailable",
    bodyPlainText: null,
  }),
  baseItem({
    id: "item-archived-2024-benefits",
    title: "2024 Benefits Guide (archived)",
    containerId: "container-people",
    lifecycleState: "archived",
    labels: ["deprecated"],
    bodyPlainText: "Superseded by the 2026 Benefits Guide.",
  }),
  baseItem({
    id: "item-trashed-draft-memo",
    title: "Draft Memo — Office Relocation",
    containerId: "container-people",
    lifecycleState: "trashed",
    contentFidelity: "unavailable",
    bodyPlainText: null,
  }),
  baseItem({
    id: "item-out-of-scope-marketing-notes",
    title: "Marketing Brainstorm Notes",
    containerId: "container-product",
    lifecycleState: "out_of_scope",
    contentFidelity: "unavailable",
    bodyPlainText: null,
  }),
  baseItem({
    id: "item-metadata-whiteboard",
    title: "Architecture Whiteboard — Sync Pipeline",
    containerId: "container-eng",
    kind: "whiteboard",
    contentFidelity: "metadata_only",
    bodyPlainText: null,
    warnings: ["Whiteboard canvases are synchronised as metadata only; visual content is not extracted."],
  }),
  baseItem({
    id: "item-metadata-database",
    title: "Vendor Contacts Database",
    containerId: "container-sec",
    kind: "database",
    contentFidelity: "metadata_only",
    bodyPlainText: null,
    warnings: ["Database records are synchronised as metadata only in this release."],
  }),
  baseItem({
    id: "item-smart-link-status-page",
    title: "Status Page (Smart Link)",
    containerId: "container-eng",
    kind: "link",
    contentFidelity: "metadata_only",
    sourceUrl: "https://status.acme.example",
    bodyPlainText: null,
  }),
  baseItem({
    id: "item-unsupported-macro",
    title: "Live Dashboard Embed — Ops Metrics",
    containerId: "container-eng",
    parseState: "unsupported_macro",
    contentFidelity: "partial",
    warnings: ["Contains an unsupported macro (live dashboard embed). Surrounding text was extracted; the embed was not."],
    bodyPlainText: "Weekly operations metrics are embedded below via a live dashboard macro.",
  }),
  baseItem({
    id: "item-extraction-failure",
    title: "Legacy Migration Notes (parse failed)",
    containerId: "container-eng",
    parseState: "failed",
    contentFidelity: "unavailable",
    indexState: "failed",
    warnings: ["Content extraction failed: malformed storage-format markup from a 2019 export."],
    bodyPlainText: null,
  }),
  baseItem({
    id: "item-large-attachment",
    title: "Disaster Recovery Plan",
    containerId: "container-sec",
    isRestricted: true,
    aclCompleteness: "partial",
    attachmentCount: 1,
    labels: ["security"],
    bodyPlainText: "The disaster recovery plan defines RTO and RPO targets for all tier-1 systems.",
  }),
  baseItem({
    id: "item-stale-compliance-faq",
    title: "Compliance FAQ",
    containerId: "container-sec",
    isRestricted: true,
    aclCompleteness: "partial",
    isStale: true,
    updatedAt: "2024-11-02T09:00:00.000Z",
    labels: ["security"],
    bodyPlainText: "Frequently asked questions about our compliance posture, last reviewed in late 2024.",
  }),
  baseItem({
    id: "item-moved-runbook",
    title: "Database Failover Runbook",
    containerId: "container-eng",
    labels: ["runbook", "engineering"],
    movedFrom: "container-people",
    breadcrumb: ["Engineering", "Runbooks"],
    bodyPlainText: "Failover to the standby database cluster when primary replication lag exceeds 60 seconds.",
  }),
  baseItem({
    id: "item-hidden-author",
    title: "Executive Compensation Framework",
    containerId: "container-people",
    isRestricted: true,
    aclCompleteness: "principal_only",
    authorPrincipalId: "principal-no-access",
    bodyPlainText: null,
    contentFidelity: "partial",
  }),
  baseItem({
    id: "item-departed-owner",
    title: "On-call Rotation Setup Guide",
    containerId: "container-eng",
    ownerPrincipalId: "principal-former-employee",
    authorPrincipalId: "principal-former-employee",
    labels: ["runbook"],
    bodyPlainText: "Configure PagerDuty schedules and escalation policies for the on-call rotation.",
  }),
  baseItem({
    id: "item-open-tasks-launch-checklist",
    title: "GA Launch Checklist",
    containerId: "container-product",
    openTaskCount: 5,
    labels: ["approved"],
    bodyPlainText: "Tracks the remaining tasks before general availability of the Knowledge Base connector.",
  }),
];

function generateFillerItems(): KnowledgeItem[] {
  const rand = createSeededRandom(42);
  const kinds: KnowledgeItem["kind"][] = ["document", "post", "folder", "custom"];
  const adjectives = ["Quarterly", "Internal", "Draft", "Updated", "Regional", "Standard", "Legacy", "Weekly", "Team", "Cross-functional"];
  const nouns = ["Process Notes", "Reference Guide", "Checklist", "Summary", "Overview", "Handbook Section", "Meeting Notes", "Procedure", "FAQ", "Template"];

  const namedCountByContainer = new Map<string, number>();
  for (const item of NAMED_ITEMS) {
    namedCountByContainer.set(item.containerId, (namedCountByContainer.get(item.containerId) ?? 0) + 1);
  }

  const filler: KnowledgeItem[] = [];
  for (const container of CONTAINERS) {
    const already = namedCountByContainer.get(container.id) ?? 0;
    const remaining = Math.max(0, container.itemCount - already);
    for (let i = 0; i < remaining; i++) {
      const id = `item-filler-${container.key.toLowerCase()}-${i + 1}`;
      filler.push(
        baseItem({
          id,
          title: `${pick(rand, adjectives)} ${pick(rand, nouns)}`,
          containerId: container.id,
          kind: pick(rand, kinds),
          authorPrincipalId: container.ownerPrincipalId,
          ownerPrincipalId: container.ownerPrincipalId,
          isRestricted: container.restrictedByDefault || rand() < 0.05,
          aclCompleteness: container.restrictedByDefault ? "partial" : "complete",
          currentVersion: 1 + Math.floor(rand() * 6),
          updatedAt: new Date(Date.parse("2025-06-01T00:00:00.000Z") + rand() * 1000 * 60 * 60 * 24 * 400).toISOString(),
          bodyPlainText: `Placeholder content for ${container.name} covering routine operational detail.`,
        }),
      );
    }
  }
  return filler;
}

export const ALL_ITEMS: KnowledgeItem[] = [...NAMED_ITEMS, ...generateFillerItems()];

export function getItem(id: string): KnowledgeItem | undefined {
  return ALL_ITEMS.find((i) => i.id === id);
}

export function itemsByContainer(containerId: string): KnowledgeItem[] {
  return ALL_ITEMS.filter((i) => i.containerId === containerId);
}
