import type { Persona } from "@/domain/knowledge/permissions/personas";
import { filterVisibleItems, canPersonaSeeItem } from "@/domain/knowledge/permissions/access";
import { ALL_ITEMS, getItem } from "@/mocks/fixtures/items";
import { citationForItem } from "@/mocks/fixtures/related";
import type { KnowledgeCitation } from "@/domain/knowledge/models";

export interface QueryAnswerResult {
  answer: string;
  freshnessNote: string;
  matchedItemCount: number;
  matchedSpaceCount: number;
  filtersApplied: string[];
  warningType: "stale" | "conflicting" | "insufficient" | "restricted" | null;
  warningMessage: string | null;
  citations: KnowledgeCitation[];
  relatedItemIds: string[];
  liveRefreshed: boolean;
}

interface Scenario {
  keywords: string[];
  build: (persona: Persona, liveRefresh: boolean) => QueryAnswerResult;
}

function baseResult(overrides: Partial<QueryAnswerResult>): QueryAnswerResult {
  return {
    answer: "",
    freshnessNote: "Answered from the stored Knowledge Context, last synchronised 29 Jul 2026, 04:00 (UTC +05:30).",
    matchedItemCount: 0,
    matchedSpaceCount: 0,
    filtersApplied: [],
    warningType: null,
    warningMessage: null,
    citations: [],
    relatedItemIds: [],
    liveRefreshed: false,
    ...overrides,
  };
}

const SCENARIOS: Scenario[] = [
  {
    keywords: ["refund", "annual subscription"],
    build: (persona, liveRefresh) => {
      const item = getItem("item-refund-policy")!;
      if (!canPersonaSeeItem(persona, item)) return insufficientEvidence();
      return baseResult({
        answer:
          "Customers on annual subscriptions may request a full refund within 30 days of purchase. After 30 days, refunds are prorated for the remaining unused term, minus a 5% processing fee. Enterprise contracts follow the terms in their signed agreement.",
        matchedItemCount: 3,
        matchedSpaceCount: 2,
        filtersApplied: ["Space: SUPPORT, PEOPLE"],
        citations: [
          citationForItem("item-refund-policy"),
          citationForItem("item-escalation-playbook", "Enterprise accounts escalate directly to the Customer Success lead within 1 business hour."),
        ],
        relatedItemIds: ["item-escalation-playbook"],
        liveRefreshed: liveRefresh,
      });
    },
  },
  {
    keywords: ["onboarding", "new hire", "summarise the employee"],
    build: (persona) => {
      const item = getItem("item-onboarding-guide")!;
      if (!canPersonaSeeItem(persona, item)) return insufficientEvidence();
      return baseResult({
        answer:
          "New hires complete IT provisioning, benefits enrolment, and a 30-60-90 day plan with their manager. HR schedules orientation on the first Monday of employment. The guide also covers remote-hire equipment shipping.",
        matchedItemCount: 1,
        matchedSpaceCount: 1,
        filtersApplied: ["Space: PEOPLE"],
        citations: [citationForItem("item-onboarding-guide")],
      });
    },
  },
  {
    keywords: ["soc 2", "soc2", "access control"],
    build: (persona) => {
      const item = getItem("item-soc2-matrix")!;
      if (!canPersonaSeeItem(persona, item)) {
        return baseResult({
          warningType: "restricted",
          answer: "",
          warningMessage:
            "The SOC 2 Access Control Matrix is restricted and not visible to your account. No evidence could be retrieved.",
        });
      }
      return baseResult({
        answer:
          "Access to production systems requires MFA and is reviewed quarterly. All access changes are logged and retained for 7 years. This is documented in the SOC 2 Access Control Matrix (Security and Compliance).",
        matchedItemCount: 1,
        matchedSpaceCount: 1,
        filtersApplied: ["Space: SEC"],
        citations: [citationForItem("item-soc2-matrix")],
      });
    },
  },
  {
    keywords: ["travel policy", "what changed", "compare the current policy"],
    build: (persona) => {
      const current = getItem("item-travel-policy-current")!;
      if (!canPersonaSeeItem(persona, current)) return insufficientEvidence();
      return baseResult({
        answer:
          "The travel policy changed on 10 Jul 2026: the daily meal per-diem cap increased from $60 to $75, and the business-class airfare threshold dropped from flights over 8 hours to flights over 6 hours.",
        matchedItemCount: 2,
        matchedSpaceCount: 1,
        filtersApplied: ["Space: PEOPLE", "Include superseded versions"],
        citations: [
          citationForItem("item-travel-policy-current", "Per diem for meals is capped at $75/day. Business-class airfare is approved only for flights over 6 hours."),
          citationForItem("item-travel-policy-previous", "Per diem for meals is capped at $60/day. Business-class airfare is approved only for flights over 8 hours."),
        ],
      });
    },
  },
  {
    keywords: ["not been updated", "stale", "compliance faq"],
    build: (persona) => {
      const item = getItem("item-stale-compliance-faq")!;
      if (!canPersonaSeeItem(persona, item)) {
        return baseResult({ warningType: "restricted", warningMessage: "The most relevant source (Compliance FAQ) is restricted and not visible to your account." });
      }
      return baseResult({
        answer:
          "The Compliance FAQ was last reviewed in November 2024 and has not been updated since — over 12 months ago. Treat this answer as potentially outdated and confirm with Security and Compliance before relying on it.",
        matchedItemCount: 1,
        matchedSpaceCount: 1,
        filtersApplied: ["Space: SEC", "Updated before: 2025-07-01"],
        warningType: "stale",
        warningMessage: "This source has not been updated in over a year. Confirm currency before relying on this answer.",
        citations: [citationForItem("item-stale-compliance-faq")],
      });
    },
  },
  {
    keywords: ["payment gateway", "incident runbook"],
    build: (persona) => {
      const item = getItem("item-payment-runbook")!;
      if (!canPersonaSeeItem(persona, item)) return insufficientEvidence();
      return baseResult({
        answer:
          "The Payment Gateway Incident Runbook (Engineering) instructs the on-call engineer to page immediately, check the provider status page, and fail over to the secondary processor if error rates exceed 5% for 5 minutes.",
        matchedItemCount: 1,
        matchedSpaceCount: 1,
        filtersApplied: ["Space: ENG"],
        citations: [citationForItem("item-payment-runbook")],
      });
    },
  },
  {
    keywords: ["open tasks", "operations space"],
    build: (persona) => {
      const item = getItem("item-escalation-playbook")!;
      if (!canPersonaSeeItem(persona, item)) return insufficientEvidence();
      return baseResult({
        answer:
          "The Customer Support space has 3 open tasks on the Customer Escalation Playbook: add a Tier 3 contact list, review SLA breach thresholds, and add a localized playbook for EU support.",
        matchedItemCount: 1,
        matchedSpaceCount: 1,
        filtersApplied: ["Space: SUPPORT", "Has open tasks"],
        citations: [citationForItem("item-escalation-playbook")],
      });
    },
  },
  {
    keywords: ["former employees", "departed", "owned by"],
    build: (persona) => {
      const item = getItem("item-departed-owner")!;
      if (!canPersonaSeeItem(persona, item)) return insufficientEvidence();
      return baseResult({
        answer:
          "The On-call Rotation Setup Guide (Engineering) is still owned by a departed employee (Ravi Menon, departed 14 Nov 2025). Ownership should be reassigned.",
        matchedItemCount: 1,
        matchedSpaceCount: 1,
        filtersApplied: ["Space: ENG"],
        citations: [citationForItem("item-departed-owner")],
      });
    },
  },
];

function insufficientEvidence(): QueryAnswerResult {
  return baseResult({
    warningType: "insufficient",
    warningMessage: "The synchronised corpus does not contain enough evidence to answer this question with confidence.",
  });
}

export function buildAnswer(query: string, persona: Persona, liveRefresh: boolean): QueryAnswerResult {
  const lower = query.toLowerCase();
  const match = SCENARIOS.find((s) => s.keywords.some((k) => lower.includes(k)));
  if (!match) return insufficientEvidence();
  return match.build(persona, liveRefresh);
}

export function scopedVisibleCount(persona: Persona): number {
  return filterVisibleItems(persona, ALL_ITEMS).length;
}
