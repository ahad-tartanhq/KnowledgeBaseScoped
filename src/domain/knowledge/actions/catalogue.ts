import type { KnowledgeActionRisk } from "@/domain/knowledge/enums";

export interface ActionDefinition {
  id: string;
  name: string;
  risk: KnowledgeActionRisk;
  description: string;
  requiredPermission: string;
}

export const ACTION_CATALOGUE: ActionDefinition[] = [
  { id: "refresh_item", name: "Refresh item", risk: "low", description: "Re-fetch a single item from the source via passthrough.", requiredPermission: "knowledge.item.refresh" },
  { id: "create_footer_comment", name: "Create footer comment", risk: "low", description: "Add a footer comment to a Knowledge Item.", requiredPermission: "knowledge.comment.create" },
  { id: "reply_to_comment", name: "Reply to comment", risk: "low", description: "Reply to an existing comment thread.", requiredPermission: "knowledge.comment.create" },
  { id: "complete_task", name: "Complete task", risk: "low", description: "Mark an open task as completed.", requiredPermission: "knowledge.task.update" },
  { id: "reopen_task", name: "Reopen task", risk: "low", description: "Reopen a completed task.", requiredPermission: "knowledge.task.update" },
  { id: "update_title", name: "Update item title", risk: "moderate", description: "Rename a Knowledge Item at the source.", requiredPermission: "knowledge.item.update" },
  { id: "update_content", name: "Update content", risk: "moderate", description: "Edit the body of a Knowledge Item at the source.", requiredPermission: "knowledge.item.update" },
  { id: "create_page", name: "Create page", risk: "moderate", description: "Create a new page in a Space.", requiredPermission: "knowledge.item.create" },
  { id: "update_classification", name: "Update classification", risk: "moderate", description: "Change the sensitivity classification of an item.", requiredPermission: "knowledge.classification.update" },
  { id: "update_properties", name: "Update properties", risk: "moderate", description: "Modify content or Space properties.", requiredPermission: "knowledge.property.update" },
  { id: "delete_item", name: "Delete item", risk: "high", description: "Permanently delete a Knowledge Item at the source.", requiredPermission: "knowledge.item.delete" },
  { id: "purge_item", name: "Purge item", risk: "high", description: "Purge a trashed item beyond recovery.", requiredPermission: "knowledge.item.purge" },
  { id: "redact_content", name: "Redact content", risk: "high", description: "Redact sensitive content from an item.", requiredPermission: "knowledge.item.redact" },
  { id: "invite_users", name: "Invite users", risk: "high", description: "Invite new users to the source workspace.", requiredPermission: "knowledge.principal.invite" },
  { id: "manage_roles", name: "Create or modify roles", risk: "high", description: "Create or change Space roles.", requiredPermission: "knowledge.role.manage" },
  { id: "manage_permissions", name: "Bulk change permissions", risk: "high", description: "Modify permission grants in bulk.", requiredPermission: "knowledge.permission.manage" },
  { id: "enable_admin_key", name: "Enable Admin Key", risk: "high", description: "Elevate to a privileged Confluence session.", requiredPermission: "knowledge.admin_key.enable" },
];

export function getActionDefinition(id: string): ActionDefinition | undefined {
  return ACTION_CATALOGUE.find((a) => a.id === id);
}
