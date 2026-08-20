// ---------------------------------------------------------------------------
// PRD reference — Knowledge Base API category, Confluence Cloud (v1)
// ---------------------------------------------------------------------------

export interface OAuthScope {
  scope: string;
  purpose: string;
}

export const OAUTH_SCOPES: OAuthScope[] = [
  { scope: "read:confluence-space.summary", purpose: "Read Spaces / Folders" },
  { scope: "read:page:confluence", purpose: "Read Pages / Articles" },
  { scope: "read:attachment:confluence", purpose: "Read Attachments" },
  { scope: "read:user:confluence", purpose: "Read Users / Authors" },
  { scope: "read:group:confluence", purpose: "Read User Groups" },
  { scope: "offline_access", purpose: "Maintain sync via Refresh Tokens" },
];

export interface PrdApiEndpoint {
  unifiedModel: string;
  endpoint: string;
  purpose: string;
}

export const PRD_API_ENDPOINTS: PrdApiEndpoint[] = [
  { unifiedModel: "Folders", endpoint: "GET /wiki/api/v2/spaces", purpose: "Fetch all accessible spaces." },
  { unifiedModel: "Articles", endpoint: "GET /wiki/api/v2/pages", purpose: "Fetch pages, filterable by space-id. Requires body-format=storage to fetch content." },
  { unifiedModel: "Attachments", endpoint: "GET /wiki/api/v2/attachments", purpose: "Fetch attachments, scoped by page-id." },
  { unifiedModel: "Users", endpoint: "GET /wiki/rest/api/group/{groupName}/member", purpose: "Resolve authorId from pages, or fetch group members to build the user list without admin APIs." },
  { unifiedModel: "Groups", endpoint: "GET /wiki/rest/api/group", purpose: "Fetch available groups." },
];

export interface UnifiedSchemaField {
  field: string;
  confluenceField: string;
  type: string;
  description: string;
}

export interface UnifiedSchemaModel {
  model: string;
  fields: UnifiedSchemaField[];
}

export const UNIFIED_SCHEMA: UnifiedSchemaModel[] = [
  {
    model: "Folder",
    fields: [
      { field: "folder_id", confluenceField: "—", type: "String", description: "Our internal UUID" },
      { field: "folder_remote_id", confluenceField: "id", type: "String", description: "Confluence Space ID" },
      { field: "folder_name", confluenceField: "name", type: "String", description: "Space Name" },
      { field: "folder_description", confluenceField: "description", type: "String", description: "Space Description" },
      { field: "folder_parent_folder_id", confluenceField: "—", type: "String", description: "Parent folder, if nested" },
      { field: "folder_remote_url", confluenceField: "_links.webui", type: "String", description: "Direct link to the Space" },
      { field: "folder_updated_at", confluenceField: "—", type: "Datetime", description: "Last updated timestamp" },
    ],
  },
  {
    model: "Article",
    fields: [
      { field: "article_id", confluenceField: "—", type: "String", description: "Our internal UUID" },
      { field: "article_remote_id", confluenceField: "id", type: "String", description: "Confluence Page ID" },
      { field: "article_folder_id", confluenceField: "spaceId", type: "String", description: "ID of the parent Folder" },
      { field: "article_title", confluenceField: "title", type: "String", description: "Page Title" },
      { field: "article_body", confluenceField: "body.storage.value", type: "String", description: "Page content (HTML/Storage format)" },
      { field: "article_author_id", confluenceField: "authorId", type: "String", description: "Remote ID of the User who created it" },
      { field: "article_remote_url", confluenceField: "_links.webui", type: "String", description: "Direct link to the Page" },
      { field: "article_created_at", confluenceField: "createdAt", type: "Datetime", description: "Creation timestamp" },
      { field: "article_updated_at", confluenceField: "version.createdAt", type: "Datetime", description: "Last updated timestamp" },
    ],
  },
  {
    model: "Attachment",
    fields: [
      { field: "attachment_id", confluenceField: "—", type: "String", description: "Our internal UUID" },
      { field: "attachment_remote_id", confluenceField: "id", type: "String", description: "Confluence Attachment ID" },
      { field: "attachment_article_id", confluenceField: "pageId", type: "String", description: "ID of the parent Article" },
      { field: "attachment_file_name", confluenceField: "title", type: "String", description: "Name of the file" },
      { field: "attachment_content_type", confluenceField: "mediaType", type: "String", description: "MIME type (e.g., application/pdf)" },
      { field: "attachment_file_size", confluenceField: "fileSize", type: "Integer", description: "Size in bytes" },
      { field: "attachment_download_url", confluenceField: "downloadLink", type: "String", description: "Authenticated download link" },
      { field: "attachment_created_at", confluenceField: "—", type: "Datetime", description: "Creation timestamp" },
    ],
  },
  {
    model: "User",
    fields: [
      { field: "user_id", confluenceField: "—", type: "String", description: "Our internal UUID" },
      { field: "user_remote_id", confluenceField: "accountId", type: "String", description: "Atlassian Account ID" },
      { field: "user_name", confluenceField: "displayName", type: "String", description: "Full name of the user" },
      { field: "user_email", confluenceField: "email", type: "String", description: "Email address (if accessible)" },
      { field: "user_avatar_url", confluenceField: "profilePicture.path", type: "String", description: "Avatar image URL" },
      { field: "user_is_active", confluenceField: "accountStatus", type: "Boolean", description: "True if status is 'active'" },
    ],
  },
  {
    model: "Group",
    fields: [
      { field: "group_id", confluenceField: "—", type: "String", description: "Our internal UUID" },
      { field: "group_remote_id", confluenceField: "groupId / id", type: "String", description: "Confluence Group ID" },
      { field: "group_name", confluenceField: "name", type: "String", description: "Name of the group" },
      { field: "group_remote_url", confluenceField: "_links.self", type: "String", description: "Direct link to the Group" },
    ],
  },
];

export interface ModelDetail {
  purpose: string;
  keyFields: string[];
  relationships: string[];
  example: string;
}

export const MODEL_DETAILS: Record<string, ModelDetail> = {
  source_workspaces: { purpose: "Represents a connected Confluence site.", keyFields: ["id", "url", "cloudId", "status"], relationships: ["Has many Containers"], example: '{ "name": "Acme Internal Knowledge", "cloudId": "8f21..." }' },
  containers: { purpose: "Represents a Confluence Space.", keyFields: ["key", "name", "ownerPrincipalId", "restrictedByDefault"], relationships: ["Belongs to Source Workspace", "Has many Knowledge Items"], example: '{ "key": "ENG", "name": "Engineering" }' },
  knowledge_items: { purpose: "The canonical unit of knowledge — a page, post, folder, database, whiteboard, link, or custom content object.", keyFields: ["kind", "lifecycleState", "contentFidelity", "aclCompleteness"], relationships: ["Belongs to Container", "Has many Revisions, Assets, Comments, Tasks"], example: '{ "title": "Refund Policy", "kind": "document", "contentFidelity": "full" }' },
  revisions: { purpose: "A historical version of a Knowledge Item.", keyFields: ["version", "authorPrincipalId", "bodyRetained"], relationships: ["Belongs to Knowledge Item", "Has one Rendition"], example: '{ "version": 5, "message": "Increased accrual to 22 days" }' },
  renditions: { purpose: "A stored representation of a Revision's body (storage format, plain text, rendered HTML).", keyFields: ["kind", "revisionId"], relationships: ["Belongs to Revision"], example: '{ "kind": "plain_text" }' },
  assets: { purpose: "An attachment on a Knowledge Item.", keyFields: ["fileName", "sizeBytes", "extractionStatus"], relationships: ["Belongs to Knowledge Item"], example: '{ "fileName": "org-chart.png", "extractionStatus": "preview_only" }' },
  comments: { purpose: "A footer or inline comment on a Knowledge Item.", keyFields: ["mode", "resolved", "anchorText"], relationships: ["Belongs to Knowledge Item", "Authored by Principal"], example: '{ "mode": "inline", "resolved": true }' },
  tasks: { purpose: "An actionable checklist item extracted from a Knowledge Item.", keyFields: ["status", "dueAt", "assigneePrincipalId"], relationships: ["Belongs to Knowledge Item", "Assigned to Principal"], example: '{ "text": "Review SLA breach thresholds", "status": "open" }' },
  hierarchy: { purpose: "A parent/child edge between two Knowledge Items.", keyFields: ["parentId", "childId"], relationships: ["Connects two Knowledge Items"], example: '{ "parentId": "item-onboarding", "childId": "item-checklist" }' },
  relations: { purpose: "A non-hierarchical relation, such as a Smart Link reference.", keyFields: ["fromItemId", "toItemId", "type"], relationships: ["Connects two Knowledge Items"], example: '{ "type": "smart_link" }' },
  labels: { purpose: "A canonical label definition.", keyFields: ["name"], relationships: ["Assigned to Knowledge Items via Label Assignment"], example: '{ "name": "runbook" }' },
  properties: { purpose: "A key/value property on an item or container.", keyFields: ["namespace", "key", "value"], relationships: ["Belongs to Knowledge Item or Container"], example: '{ "namespace": "confluence", "key": "editor-version" }' },
  engagement: { purpose: "Aggregate engagement signals, such as likes.", keyFields: ["likeCount"], relationships: ["Belongs to Knowledge Item"], example: '{ "likeCount": 4 }' },
  principals: { purpose: "A canonical identity — user, group, role, or service account.", keyFields: ["type", "displayName", "isActive"], relationships: ["Referenced by nearly every model"], example: '{ "type": "user", "displayName": "Nadia Khan" }' },
  roles: { purpose: "A Space-scoped role.", keyFields: ["name", "containerId"], relationships: ["Assigned to Principals"], example: '{ "name": "Space Admin" }' },
  permission_definitions: { purpose: "A canonical permission type (read, comment, restrict, administer).", keyFields: ["name"], relationships: ["Granted via Permission Grants"], example: '{ "name": "Read" }' },
  permission_grants: { purpose: "A grant of a permission definition to a principal within a container.", keyFields: ["principalId", "permissionDefinitionId"], relationships: ["Connects Principal, Container, Permission Definition"], example: '{ "principalId": "principal-security-group" }' },
  effective_capabilities: { purpose: "The resolved set of operations permitted on an item for the connected identity.", keyFields: ["operation", "permitted"], relationships: ["Belongs to Knowledge Item"], example: '{ "operation": "update", "permitted": false }' },
  access_snapshots: { purpose: "A point-in-time record of how completely access evidence was resolved for a target.", keyFields: ["aclCompleteness", "groupMembershipLoaded"], relationships: ["Belongs to Knowledge Item or Container"], example: '{ "aclCompleteness": "partial" }' },
  classifications: { purpose: "A sensitivity classification level.", keyFields: ["name", "sensitivity"], relationships: ["Assigned to Knowledge Items"], example: '{ "name": "Restricted", "sensitivity": "restricted" }' },
  policies: { purpose: "A named governance policy, such as a HyperSync access policy.", keyFields: ["name", "description"], relationships: ["Assigned to Knowledge Items"], example: '{ "name": "Security & Compliance Access" }' },
  chunks: { purpose: "A retrieval-sized slice of a plain-text Rendition, used for search and grounding.", keyFields: ["headingPath", "tokenCount", "permissionEnvelopeId"], relationships: ["Belongs to Knowledge Item", "Has many Citations"], example: '{ "tokenCount": 128 }' },
  citations: { purpose: "A reference from a generated answer back to a specific Chunk and source location.", keyFields: ["snippet", "sourceUrl"], relationships: ["Belongs to Chunk"], example: '{ "snippet": "Per diem for meals is capped at $75/day." }' },
  change_events: { purpose: "A detected change to a Knowledge Item between sync runs.", keyFields: ["type", "detectedAt", "before", "after"], relationships: ["Belongs to Knowledge Item and Sync Run"], example: '{ "type": "body_updated" }' },
  provider_payload_metadata: { purpose: "A reference to the raw provider payload, if retained.", keyFields: ["payloadRef", "retained"], relationships: ["Belongs to Knowledge Item"], example: '{ "retained": false }' },
};

export interface MappingRow {
  confluence: string;
  tartan: string;
  fidelity: "full" | "partial" | "metadata_only";
  plane: "read" | "action";
  notes: string;
}

export const MAPPING_ROWS: MappingRow[] = [
  { confluence: "Atlassian Site", tartan: "Source Workspace", fidelity: "full", plane: "read", notes: "One connection maps to exactly one site." },
  { confluence: "Space", tartan: "Container", fidelity: "full", plane: "read", notes: "Includes key, name, description, owner." },
  { confluence: "Page / Live Document", tartan: "Knowledge Item: Document", fidelity: "full", plane: "read", notes: "Primary content type." },
  { confluence: "Blog Post", tartan: "Knowledge Item: Post", fidelity: "full", plane: "read", notes: "Mapped like a Page with kind=post." },
  { confluence: "Folder", tartan: "Knowledge Item: Folder", fidelity: "metadata_only", plane: "read", notes: "Structural only; no body." },
  { confluence: "Database", tartan: "Knowledge Item: Database", fidelity: "metadata_only", plane: "read", notes: "Records not extracted in this release." },
  { confluence: "Whiteboard", tartan: "Knowledge Item: Whiteboard", fidelity: "metadata_only", plane: "read", notes: "Canvas content not extracted." },
  { confluence: "Smart Link", tartan: "Knowledge Item: Link + Relation", fidelity: "metadata_only", plane: "read", notes: "Creates a Relation to the external target." },
  { confluence: "Custom Content", tartan: "Knowledge Item: Custom", fidelity: "partial", plane: "read", notes: "Fidelity depends on the allowlisted type." },
  { confluence: "Body (storage format)", tartan: "Rendition", fidelity: "full", plane: "read", notes: "Multiple rendition kinds derived from one body." },
  { confluence: "Version", tartan: "Revision", fidelity: "full", plane: "read", notes: "Depth controlled by sync configuration." },
  { confluence: "Attachment", tartan: "Asset", fidelity: "partial", plane: "read", notes: "Extraction depends on MIME type and size limits." },
  { confluence: "Footer / Inline Comment", tartan: "Comment", fidelity: "full", plane: "read", notes: "Inline comments retain anchor text." },
  { confluence: "Task", tartan: "Task", fidelity: "full", plane: "read", notes: "Extracted from task macros in the body." },
  { confluence: "Ancestors / Children / Descendants", tartan: "Hierarchy Edge", fidelity: "full", plane: "read", notes: "Rebuilt from the content tree API." },
  { confluence: "Label", tartan: "Label + Assignment", fidelity: "full", plane: "read", notes: "" },
  { confluence: "Content / Space Property", tartan: "Property", fidelity: "partial", plane: "read", notes: "Off by default; namespace allowlist recommended." },
  { confluence: "Like", tartan: "Engagement", fidelity: "full", plane: "read", notes: "Off by default." },
  { confluence: "User / Group", tartan: "Principal", fidelity: "partial", plane: "read", notes: "Group membership resolution is incomplete." },
  { confluence: "Space Role", tartan: "Role + Assignment", fidelity: "full", plane: "read", notes: "" },
  { confluence: "Space Permission", tartan: "Permission Grant", fidelity: "full", plane: "read", notes: "" },
  { confluence: "Permitted Operation", tartan: "Effective Capability", fidelity: "partial", plane: "read", notes: "Available only for supported object types." },
  { confluence: "Classification", tartan: "Classification + Assignment", fidelity: "partial", plane: "read", notes: "Depends on Confluence Premium data classification." },
  { confluence: "Data Policy", tartan: "Policy + Assignment", fidelity: "partial", plane: "read", notes: "" },
  { confluence: "Admin Key", tartan: "Privileged Session", fidelity: "metadata_only", plane: "action", notes: "Never enabled automatically." },
  { confluence: "Source Write", tartan: "Action Job + Attempt + Audit", fidelity: "full", plane: "action", notes: "Fully separate from the read/sync plane." },
];

export interface ApiCoverageGroup {
  group: string;
  rows: { method: string; classification: string; models: string; status: "implemented" | "planned" | "future" | "privileged"; plane: "read" | "action"; notes: string }[];
}

export const API_COVERAGE: ApiCoverageGroup[] = [
  {
    group: "Core Sync",
    rows: [
      { method: "Get Space", classification: "Container discovery", models: "Container", status: "implemented", plane: "read", notes: "Paginated by Cloud ID." },
      { method: "Get Page", classification: "Item hydration", models: "Knowledge Item, Rendition", status: "implemented", plane: "read", notes: "" },
      { method: "Get Blog Post", classification: "Item hydration", models: "Knowledge Item, Rendition", status: "implemented", plane: "read", notes: "" },
      { method: "Get Attachment", classification: "Asset hydration", models: "Asset", status: "implemented", plane: "read", notes: "Size-limited extraction." },
      { method: "Get Comments", classification: "Comment hydration", models: "Comment", status: "implemented", plane: "read", notes: "Footer and inline." },
      { method: "Get Versions", classification: "Revision hydration", models: "Revision", status: "implemented", plane: "read", notes: "" },
      { method: "Get Tasks", classification: "Task hydration", models: "Task", status: "implemented", plane: "read", notes: "" },
      { method: "Bulk Get Users", classification: "Identity resolution", models: "Principal", status: "implemented", plane: "read", notes: "Batched to respect rate limits." },
      { method: "Get Labels", classification: "Metadata", models: "Label", status: "implemented", plane: "read", notes: "" },
      { method: "Get Ancestors/Children", classification: "Hierarchy", models: "Hierarchy Edge", status: "implemented", plane: "read", notes: "" },
    ],
  },
  {
    group: "Structure and Extended Content",
    rows: [
      { method: "Get Folder", classification: "Structural metadata", models: "Knowledge Item: Folder", status: "implemented", plane: "read", notes: "Metadata only." },
      { method: "Get Database", classification: "Structural metadata", models: "Knowledge Item: Database", status: "implemented", plane: "read", notes: "Metadata only." },
      { method: "Get Whiteboard", classification: "Structural metadata", models: "Knowledge Item: Whiteboard", status: "implemented", plane: "read", notes: "Metadata only." },
      { method: "Get Smart Link", classification: "Structural metadata", models: "Knowledge Item: Link, Relation", status: "implemented", plane: "read", notes: "" },
      { method: "Get Custom Content", classification: "Structural metadata", models: "Knowledge Item: Custom", status: "planned", plane: "read", notes: "Allowlisted types only." },
    ],
  },
  {
    group: "Governance",
    rows: [
      { method: "Get Space Permissions", classification: "Access evidence", models: "Permission Grant", status: "implemented", plane: "read", notes: "" },
      { method: "Get Space Roles", classification: "Access evidence", models: "Role" , status: "implemented", plane: "read", notes: "" },
      { method: "Get Content Restrictions", classification: "Access evidence", models: "Access Snapshot", status: "planned", plane: "read", notes: "Partially available today." },
      { method: "Get Operation", classification: "Access evidence", models: "Effective Capability", status: "implemented", plane: "read", notes: "Supported objects only." },
      { method: "Get Classification Level", classification: "Governance", models: "Classification", status: "planned", plane: "read", notes: "Requires Premium." },
      { method: "Get Data Policies", classification: "Governance", models: "Policy", status: "planned", plane: "read", notes: "" },
    ],
  },
  {
    group: "Optional Enrichment",
    rows: [
      { method: "Get Content Properties", classification: "Enrichment", models: "Property", status: "implemented", plane: "read", notes: "Off by default." },
      { method: "Get Space Properties", classification: "Enrichment", models: "Property", status: "implemented", plane: "read", notes: "Off by default." },
      { method: "Get Likes", classification: "Enrichment", models: "Engagement", status: "implemented", plane: "read", notes: "Off by default." },
    ],
  },
  {
    group: "Future Actions",
    rows: [
      { method: "Create/Update Page", classification: "Source write", models: "Action Job", status: "future", plane: "action", notes: "Moderate risk." },
      { method: "Create/Update Comment", classification: "Source write", models: "Action Job", status: "implemented", plane: "action", notes: "Low risk, enabled today." },
      { method: "Update Task", classification: "Source write", models: "Action Job", status: "implemented", plane: "action", notes: "Low risk, enabled today." },
      { method: "Update Property", classification: "Source write", models: "Action Job", status: "future", plane: "action", notes: "Moderate risk." },
      { method: "Update Classification", classification: "Source write", models: "Action Job", status: "future", plane: "action", notes: "Moderate risk." },
      { method: "Manage Roles/Permissions", classification: "Source write", models: "Action Job", status: "future", plane: "action", notes: "High risk, locked." },
      { method: "Invite Users", classification: "Source write", models: "Action Job", status: "future", plane: "action", notes: "High risk, locked." },
      { method: "Redact Content", classification: "Source write", models: "Action Job", status: "future", plane: "action", notes: "High risk, locked." },
    ],
  },
  {
    group: "Privileged or Internal",
    rows: [
      { method: "Admin Key", classification: "Privileged session", models: "Privileged Session", status: "privileged", plane: "action", notes: "Never enabled automatically." },
      { method: "Forge App Properties", classification: "Internal", models: "Property", status: "privileged", plane: "read", notes: "Not exposed in this release." },
      { method: "Content ID Conversion Utility", classification: "Internal utility", models: "—", status: "privileged", plane: "read", notes: "Used internally by the adapter." },
    ],
  },
];

export interface CapabilityManifestEntry {
  object: string;
  fidelity: "full" | "metadata_only" | "provider_dependent";
  capabilities: string[];
  futureWrites: string[];
}

export const CAPABILITY_MANIFEST: CapabilityManifestEntry[] = [
  { object: "Page", fidelity: "full", capabilities: ["List", "Get", "Body", "Versions", "Comments", "Attachments", "Labels", "Properties", "Hierarchy", "Classification", "Likes", "Permitted operations"], futureWrites: ["Create", "Update", "Rename", "Delete"] },
  { object: "Blog Post", fidelity: "full", capabilities: ["List", "Get", "Body", "Versions", "Comments", "Attachments", "Labels", "Properties", "Permitted operations"], futureWrites: ["Create", "Update", "Delete"] },
  { object: "Folder", fidelity: "metadata_only", capabilities: ["Get", "Hierarchy", "Properties", "Operations"], futureWrites: ["Create", "Delete"] },
  { object: "Database", fidelity: "metadata_only", capabilities: ["Get", "Hierarchy", "Properties", "Classification", "Operations"], futureWrites: ["Create", "Delete"] },
  { object: "Whiteboard", fidelity: "metadata_only", capabilities: ["Get", "Hierarchy", "Properties", "Classification", "Operations"], futureWrites: ["Create", "Delete"] },
  { object: "Smart Link", fidelity: "metadata_only", capabilities: ["Get", "Hierarchy", "Properties", "Operations"], futureWrites: ["Create", "Delete"] },
  { object: "Custom Content", fidelity: "provider_dependent", capabilities: ["List (allowlisted types)", "Get", "Body (where available)", "Attachments", "Comments", "Versions", "Labels", "Properties", "Operations"], futureWrites: ["Create", "Update"] },
];
