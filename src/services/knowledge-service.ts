import type { Persona } from "@/domain/knowledge/permissions/personas";
import { filterVisibleItems } from "@/domain/knowledge/permissions/access";
import { ALL_ITEMS, getItem as getItemFixture } from "@/mocks/fixtures/items";
import { CONTAINERS, getContainer } from "@/mocks/fixtures/containers";
import { COMMENTS, TASKS, ASSETS, REVISIONS, CHANGE_EVENTS, CHUNKS } from "@/mocks/fixtures/related";
import type { KnowledgeItem } from "@/domain/knowledge/models";

/**
 * All read paths funnel through here so permission filtering happens once,
 * in data, rather than being re-implemented (and potentially forgotten) in
 * every component that renders a list.
 */

export function listVisibleItems(persona: Persona): KnowledgeItem[] {
  return filterVisibleItems(persona, ALL_ITEMS);
}

export function listVisibleContainers(persona: Persona) {
  return CONTAINERS.filter(
    (c) => persona.visibleContainerIds === "all" || persona.visibleContainerIds.includes(c.id),
  );
}

export function getVisibleItem(persona: Persona, id: string): KnowledgeItem | null {
  const item = getItemFixture(id);
  if (!item) return null;
  return filterVisibleItems(persona, [item])[0] ?? null;
}

export function getVisibleContainer(persona: Persona, id: string) {
  if (persona.visibleContainerIds !== "all" && !persona.visibleContainerIds.includes(id)) return null;
  return getContainer(id);
}

export function commentsForItem(persona: Persona, itemId: string) {
  if (!getVisibleItem(persona, itemId)) return [];
  return COMMENTS.filter((c) => c.itemId === itemId);
}

export function tasksForItem(persona: Persona, itemId: string) {
  if (!getVisibleItem(persona, itemId)) return [];
  return TASKS.filter((t) => t.itemId === itemId);
}

export function assetsForItem(persona: Persona, itemId: string) {
  if (!getVisibleItem(persona, itemId)) return [];
  return ASSETS.filter((a) => a.itemId === itemId);
}

export function revisionsForItem(persona: Persona, itemId: string) {
  if (!getVisibleItem(persona, itemId)) return [];
  return REVISIONS.filter((r) => r.itemId === itemId);
}

export function chunksForItem(persona: Persona, itemId: string) {
  if (!persona.canViewAclInternals) return [];
  if (!getVisibleItem(persona, itemId)) return [];
  return CHUNKS.filter((c) => c.itemId === itemId);
}

export function childrenOfItem(persona: Persona, itemId: string) {
  return listVisibleItems(persona).filter((i) => i.parentId === itemId);
}

const NON_ITEM_CHANGE_EVENT_TYPES = new Set([
  "attachment_added",
  "attachment_updated",
  "attachment_deleted",
  "user_added",
  "user_deactivated",
  "group_membership_changed",
]);

export function recentChangeEvents(persona: Persona, limit = 20) {
  const visibleIds = new Set(listVisibleItems(persona).map((i) => i.id));
  return CHANGE_EVENTS.filter((e) => {
    if (persona.id === "external_collaborator" && !e.visibleToExternalCollaborator) return false;
    if (e.isRestrictedContext && !persona.canSeeRestrictedContent) return false;
    if (NON_ITEM_CHANGE_EVENT_TYPES.has(e.type)) return true;
    return visibleIds.has(e.itemId);
  })
    .sort((a, b) => (a.detectedAt < b.detectedAt ? 1 : -1))
    .slice(0, limit);
}

export function knowledgeSummary(persona: Persona) {
  const items = listVisibleItems(persona);
  return {
    total: items.length,
    current: items.filter((i) => i.lifecycleState === "current" || i.lifecycleState === "published").length,
    restricted: items.filter((i) => i.isRestricted).length,
    archived: items.filter((i) => i.lifecycleState === "archived").length,
    updatedSinceLastSync: items.filter((i) => i.updatedSinceLastSync).length,
    stale: items.filter((i) => i.isStale).length,
    parseFailed: items.filter((i) => i.parseState === "failed").length,
    indexFailed: items.filter((i) => i.indexState === "failed").length,
  };
}
