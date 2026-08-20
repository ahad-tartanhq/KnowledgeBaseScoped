import type { KnowledgeItem } from "../models";
import type { Persona } from "./personas";

/**
 * Central fail-closed visibility check. Applied in the mock service layer
 * (not just in components) so hidden items never leak into counts, filters,
 * query summaries, or citation lists.
 */
export function canPersonaSeeItem(persona: Persona, item: KnowledgeItem): boolean {
  if (persona.visibleContainerIds !== "all" && !persona.visibleContainerIds.includes(item.containerId)) {
    return false;
  }

  if (item.lifecycleState === "inaccessible" || item.lifecycleState === "out_of_scope") {
    return persona.canViewAclInternals;
  }

  if (item.isRestricted) {
    if (persona.canSeeRestrictedContent) return true;

    // Fail closed: unresolved ACL on restricted content is never treated as
    // broad access, regardless of persona role defaults.
    if (item.aclCompleteness !== "complete") return false;

    return false;
  }

  return true;
}

export function filterVisibleItems<T extends KnowledgeItem>(persona: Persona, items: T[]): T[] {
  return items.filter((item) => canPersonaSeeItem(persona, item));
}

export function canPersonaSeeBody(persona: Persona, item: KnowledgeItem): boolean {
  return canPersonaSeeItem(persona, item);
}

export function canPersonaViewComments(persona: Persona, item: KnowledgeItem): boolean {
  return canPersonaSeeItem(persona, item);
}

export function canPersonaViewAttachments(persona: Persona, item: KnowledgeItem): boolean {
  return canPersonaSeeItem(persona, item);
}

export function canPersonaRunLiveRefresh(persona: Persona): boolean {
  return persona.canConfigureConnections || persona.id === "platform_admin";
}

export function canPersonaRunActions(persona: Persona): boolean {
  return persona.canEnableLowRiskActions;
}
