// Canonical Tartan Knowledge enums. Provider-independent — Confluence is one
// source of truth that maps into these, not the other way around.

export type KnowledgeItemKind =
  | "document"
  | "article"
  | "post"
  | "folder"
  | "database"
  | "whiteboard"
  | "link"
  | "collection"
  | "custom"
  | "unknown";

export type KnowledgeContentFidelity =
  | "full"
  | "partial"
  | "metadata_only"
  | "unavailable";

export type KnowledgeLifecycleState =
  | "draft"
  | "published"
  | "current"
  | "archived"
  | "trashed"
  | "deleted"
  | "purged"
  | "restricted"
  | "inaccessible"
  | "out_of_scope"
  | "unknown";

export type KnowledgeAclCompleteness =
  | "complete"
  | "partial"
  | "principal_only"
  | "unavailable";

export type KnowledgePrincipalType =
  | "user"
  | "group"
  | "role"
  | "service_account"
  | "application"
  | "anonymous"
  | "authenticated_users"
  | "everyone"
  | "unknown";

export type KnowledgeRenditionKind =
  | "source_storage"
  | "structured_json"
  | "rendered_html"
  | "plain_text"
  | "markdown"
  | "extracted_text"
  | "binary"
  | "thumbnail"
  | "preview";

export type KnowledgeSyncStatus =
  | "queued"
  | "running"
  | "authorization_required"
  | "rate_limited"
  | "partially_completed"
  | "completed"
  | "failed"
  | "cancelled";

export type KnowledgeConnectionStatus =
  | "draft"
  | "authorising"
  | "initial_sync"
  | "active"
  | "degraded"
  | "reauthorisation_required"
  | "paused"
  | "disabled";

export type KnowledgeAuthMode =
  | "oauth_3lo"
  | "service_account_2lo"
  | "service_account_api_token";

export type KnowledgeCommentMode = "footer" | "inline";

export type KnowledgeTaskStatus = "open" | "completed";

export type KnowledgeActionRisk = "low" | "moderate" | "high";

export type KnowledgeActionState =
  | "draft"
  | "awaiting_approval"
  | "approved"
  | "running"
  | "completed"
  | "failed"
  | "conflict"
  | "cancelled"
  | "denied";

export type KnowledgeChangeEventType =
  | "item_created"
  | "body_updated"
  | "metadata_updated"
  | "renamed"
  | "moved"
  | "label_changed"
  | "classification_changed"
  | "permission_changed"
  | "archived"
  | "restored"
  | "trashed"
  | "deleted"
  | "became_inaccessible"
  | "returned"
  | "entered_scope"
  | "left_scope"
  | "comment_added"
  | "comment_resolved"
  | "attachment_added"
  | "attachment_updated"
  | "attachment_deleted"
  | "task_completed"
  | "version_created"
  | "parse_failed"
  | "index_failed"
  | "user_added"
  | "user_deactivated"
  | "group_membership_changed";

export type PersonaId =
  | "platform_admin"
  | "client_admin"
  | "corporate_admin"
  | "employee"
  | "external_collaborator"
  | "no_access";

export const LIFECYCLE_LABELS: Record<KnowledgeLifecycleState, string> = {
  draft: "Draft",
  published: "Published",
  current: "Current",
  archived: "Archived",
  trashed: "Trashed",
  deleted: "Deleted",
  purged: "Purged",
  restricted: "Restricted",
  inaccessible: "Inaccessible",
  out_of_scope: "Out of Scope",
  unknown: "Unknown",
};

export const FIDELITY_LABELS: Record<KnowledgeContentFidelity, string> = {
  full: "Full Content",
  partial: "Partial Content",
  metadata_only: "Metadata Only",
  unavailable: "Unavailable",
};

export const ACL_LABELS: Record<KnowledgeAclCompleteness, string> = {
  complete: "Complete",
  partial: "Partial",
  principal_only: "Principal Only",
  unavailable: "Unavailable",
};

export const ACL_EXPLANATIONS: Record<KnowledgeAclCompleteness, string> = {
  complete:
    "All space permissions, role assignments, and item-level restrictions were resolved for this object.",
  partial:
    "Space-level permissions were resolved, but item-level restrictions or group membership could not be fully confirmed.",
  principal_only:
    "Only the connected source identity's own visibility was confirmed. Broader access reconstruction is unavailable.",
  unavailable:
    "No governance evidence is available for this object. Access is treated as unresolved and retrieval fails closed.",
};

export const SYNC_STATUS_LABELS: Record<KnowledgeSyncStatus, string> = {
  queued: "Queued",
  running: "Running",
  authorization_required: "Authorisation Required",
  rate_limited: "Rate Limited",
  partially_completed: "Partially Completed",
  completed: "Completed",
  failed: "Failed",
  cancelled: "Cancelled",
};

export const CONNECTION_STATUS_LABELS: Record<KnowledgeConnectionStatus, string> = {
  draft: "Draft",
  authorising: "Authorising",
  initial_sync: "Initial Sync",
  active: "Active",
  degraded: "Degraded",
  reauthorisation_required: "Reauthorisation Required",
  paused: "Paused",
  disabled: "Disabled",
};

export type BadgeTone = "neutral" | "brand" | "success" | "warning" | "danger" | "info";

export const CONNECTION_STATUS_TONE: Record<KnowledgeConnectionStatus, BadgeTone> = {
  draft: "neutral",
  authorising: "info",
  initial_sync: "info",
  active: "success",
  degraded: "warning",
  reauthorisation_required: "danger",
  paused: "neutral",
  disabled: "neutral",
};

export const LIFECYCLE_TONE: Record<KnowledgeLifecycleState, BadgeTone> = {
  draft: "neutral",
  published: "success",
  current: "success",
  archived: "neutral",
  trashed: "danger",
  deleted: "danger",
  purged: "danger",
  restricted: "warning",
  inaccessible: "danger",
  out_of_scope: "neutral",
  unknown: "neutral",
};

export const FIDELITY_TONE: Record<KnowledgeContentFidelity, BadgeTone> = {
  full: "success",
  partial: "warning",
  metadata_only: "neutral",
  unavailable: "danger",
};

export const ACL_TONE: Record<KnowledgeAclCompleteness, BadgeTone> = {
  complete: "success",
  partial: "warning",
  principal_only: "warning",
  unavailable: "danger",
};

export const ACTION_STATE_TONE: Record<KnowledgeActionState, BadgeTone> = {
  draft: "neutral",
  awaiting_approval: "warning",
  approved: "info",
  running: "info",
  completed: "success",
  failed: "danger",
  conflict: "danger",
  cancelled: "neutral",
  denied: "danger",
};
