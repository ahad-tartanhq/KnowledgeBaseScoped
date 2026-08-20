import type { KnowledgeItem } from "@/domain/knowledge/models";
import type { KnowledgeItemKind, KnowledgeLifecycleState } from "@/domain/knowledge/enums";

export interface DirectoryFilters {
  search: string;
  containerIds: string[];
  kinds: KnowledgeItemKind[];
  statuses: KnowledgeLifecycleState[];
  labels: string[];
  restrictedOnly: boolean;
  hasComments: boolean;
  hasAttachments: boolean;
  hasOpenTasks: boolean;
  metadataOnly: boolean;
}

export const EMPTY_DIRECTORY_FILTERS: DirectoryFilters = {
  search: "",
  containerIds: [],
  kinds: [],
  statuses: [],
  labels: [],
  restrictedOnly: false,
  hasComments: false,
  hasAttachments: false,
  hasOpenTasks: false,
  metadataOnly: false,
};

export function applyDirectoryFilters(items: KnowledgeItem[], filters: DirectoryFilters): KnowledgeItem[] {
  return items.filter((item) => {
    if (filters.search && !item.title.toLowerCase().includes(filters.search.toLowerCase())) return false;
    if (filters.containerIds.length && !filters.containerIds.includes(item.containerId)) return false;
    if (filters.kinds.length && !filters.kinds.includes(item.kind)) return false;
    if (filters.statuses.length && !filters.statuses.includes(item.lifecycleState)) return false;
    if (filters.labels.length && !filters.labels.some((l) => item.labels.includes(l))) return false;
    if (filters.restrictedOnly && !item.isRestricted) return false;
    if (filters.hasComments && item.commentCount === 0) return false;
    if (filters.hasAttachments && item.attachmentCount === 0) return false;
    if (filters.hasOpenTasks && item.openTaskCount === 0) return false;
    if (filters.metadataOnly && item.contentFidelity !== "metadata_only") return false;
    return true;
  });
}

export function activeFilterCount(filters: DirectoryFilters): number {
  let count = 0;
  if (filters.containerIds.length) count++;
  if (filters.kinds.length) count++;
  if (filters.statuses.length) count++;
  if (filters.labels.length) count++;
  if (filters.restrictedOnly) count++;
  if (filters.hasComments) count++;
  if (filters.hasAttachments) count++;
  if (filters.hasOpenTasks) count++;
  if (filters.metadataOnly) count++;
  return count;
}
