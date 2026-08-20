import { Badge } from "@/components/shared/badge";
import {
  LIFECYCLE_LABELS,
  LIFECYCLE_TONE,
  FIDELITY_LABELS,
  FIDELITY_TONE,
  ACL_LABELS,
  ACL_TONE,
} from "@/domain/knowledge/enums";
import type { KnowledgeItem } from "@/domain/knowledge/models";

export function LifecycleBadge({ item }: { item: KnowledgeItem }) {
  return <Badge tone={LIFECYCLE_TONE[item.lifecycleState]}>{LIFECYCLE_LABELS[item.lifecycleState]}</Badge>;
}

export function FidelityBadge({ item }: { item: KnowledgeItem }) {
  return <Badge tone={FIDELITY_TONE[item.contentFidelity]}>{FIDELITY_LABELS[item.contentFidelity]}</Badge>;
}

export function AclBadge({ item }: { item: KnowledgeItem }) {
  return <Badge tone={ACL_TONE[item.aclCompleteness]}>{ACL_LABELS[item.aclCompleteness]}</Badge>;
}

export function RestrictedBadge({ item }: { item: KnowledgeItem }) {
  if (!item.isRestricted) return null;
  return <Badge tone="warning">Restricted</Badge>;
}

const KIND_LABELS: Record<KnowledgeItem["kind"], string> = {
  document: "Document",
  article: "Article",
  post: "Blog post",
  folder: "Folder",
  database: "Database",
  whiteboard: "Whiteboard",
  link: "Smart Link",
  collection: "Collection",
  custom: "Custom",
  unknown: "Unknown",
};

export function kindLabel(kind: KnowledgeItem["kind"]) {
  return KIND_LABELS[kind];
}
