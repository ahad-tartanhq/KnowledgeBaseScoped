import type {
  KnowledgeAclCompleteness,
  KnowledgeActionRisk,
  KnowledgeActionState,
  KnowledgeAuthMode,
  KnowledgeChangeEventType,
  KnowledgeCommentMode,
  KnowledgeConnectionStatus,
  KnowledgeContentFidelity,
  KnowledgeItemKind,
  KnowledgeLifecycleState,
  KnowledgePrincipalType,
  KnowledgeRenditionKind,
  KnowledgeSyncStatus,
  KnowledgeTaskStatus,
} from "../enums";

// ---------------------------------------------------------------------------
// Connection & configuration
// ---------------------------------------------------------------------------

export interface KnowledgeConnection {
  id: string;
  corporateName: string;
  category: "knowledge_base";
  provider: "confluence";
  authMode: KnowledgeAuthMode;
  connectedPrincipalEmail: string;
  siteId: string;
  siteName: string;
  siteUrl: string;
  status: KnowledgeConnectionStatus;
  createdAt: string;
  lastSyncAt: string | null;
  nextSyncAt: string | null;
  aclCompleteness: KnowledgeAclCompleteness;
  passthroughEnabled: boolean;
  itemCount: number;
  restrictedItemCount: number;
  metadataOnlyItemCount: number;
  warningCount: number;
  consecutiveFailures: number;
  scope: KnowledgeScope;
  syncConfiguration: KnowledgeSyncConfiguration;
  actionConfiguration: KnowledgeActionConfiguration;
}

export interface KnowledgeScope {
  spaceIds: string[];
  branchSelections: Record<string, "entire_space" | string[]>; // spaceId -> mode/root ids
  contentTypes: KnowledgeItemKind[];
  statusFilters: KnowledgeLifecycleState[];
  includeLabels: string[];
  excludeLabels: string[];
  labelMatchMode: "any" | "all";
  createdAfter: string | null;
  updatedAfter: string | null;
  updatedBefore: string | null;
}

export interface KnowledgeSyncConfiguration {
  interval: "daily" | "weekly" | "monthly";
  dayOfWeek: string | null;
  timezone: string;
  syncTime: string | null;
  reconciliationCadence: "daily" | "weekly" | "monthly";
  runInitialSyncImmediately: boolean;
  dataModelPackage: "basic_directory" | "full_context" | "custom";
  enabledModels: string[];
  enabledUnifiedModels: string[];
  commentMode: "none" | "summary" | "full";
  includeInlineComments: boolean;
  includeResolvedComments: boolean;
  attachmentMode: "none" | "metadata" | "extract";
  maxAttachmentSizeMb: number;
  versionMode: "current_only" | "metadata_history" | "historical_bodies";
  versionDepth: number;
  hyperSyncPermissionPolicy:
    | "administrators_only"
    | "selected_roles"
    | "all_employees"
    | "custom";
}

export interface KnowledgeActionConfiguration {
  enabled: boolean;
  enabledLowRiskActions: string[];
  highRiskUnlocked: boolean;
}

// ---------------------------------------------------------------------------
// Core knowledge
// ---------------------------------------------------------------------------

export interface KnowledgeSourceWorkspace {
  id: string;
  name: string;
  url: string;
  cloudId: string;
  status: "available" | "expired" | "revoked";
  previouslyConnected: boolean;
  isPrimary: boolean;
  visibleContainerCount: number;
}

export interface KnowledgeContainer {
  id: string;
  workspaceId: string;
  key: string;
  name: string;
  description: string;
  ownerPrincipalId: string;
  status: "current" | "archived";
  itemCount: number;
  restrictedItemCount: number;
  lastActivityAt: string;
  contentTypeBreakdown: Partial<Record<KnowledgeItemKind, number>>;
  visibleToExternalCollaborator: boolean;
  restrictedByDefault: boolean;
}

export interface KnowledgeItem {
  id: string;
  externalId: string;
  connectionId: string;
  containerId: string;
  kind: KnowledgeItemKind;
  title: string;
  lifecycleState: KnowledgeLifecycleState;
  contentFidelity: KnowledgeContentFidelity;
  parentId: string | null;
  breadcrumb: string[];
  authorPrincipalId: string;
  ownerPrincipalId: string;
  previousOwnerPrincipalId: string | null;
  createdAt: string;
  publishedAt: string | null;
  updatedAt: string;
  labels: string[];
  classificationId: string | null;
  sourceUrl: string;
  currentVersion: number;
  isRestricted: boolean;
  aclCompleteness: KnowledgeAclCompleteness;
  syncState: KnowledgeSyncStatus;
  parseState: "ok" | "failed" | "unsupported_macro" | "not_applicable";
  indexState: "indexed" | "pending" | "failed" | "not_applicable";
  commentCount: number;
  attachmentCount: number;
  openTaskCount: number;
  hasUnresolvedInlineComments: boolean;
  updatedSinceLastSync: boolean;
  isStale: boolean;
  bodyPlainText: string | null;
  bodyHtml: string | null;
  movedFrom: string | null;
  warnings: string[];
  firstSeenAt: string;
  lastSeenAt: string;
  lastSynchronisedAt: string;
  contentChecksum: string;
  mappingVersion: string;
  parserVersion: string;
  syncRunId: string;
}

export interface KnowledgeRevision {
  id: string;
  itemId: string;
  version: number;
  authorPrincipalId: string;
  timestamp: string;
  message: string;
  isMinorEdit: boolean;
  isCurrent: boolean;
  bodyRetained: boolean;
  bodyPlainText: string | null;
}

export interface KnowledgeRendition {
  id: string;
  itemId: string;
  kind: KnowledgeRenditionKind;
  revisionId: string;
}

export interface KnowledgeAsset {
  id: string;
  itemId: string;
  fileName: string;
  mimeType: string;
  sizeBytes: number;
  version: number;
  uploadedByPrincipalId: string;
  updatedAt: string;
  extractionStatus: "extracted" | "preview_only" | "skipped_too_large" | "not_applicable" | "restricted";
  binaryRetention: "not_stored" | "stored_secure";
  labels: string[];
}

export interface KnowledgeComment {
  id: string;
  itemId: string;
  mode: KnowledgeCommentMode;
  authorPrincipalId: string;
  createdAt: string;
  updatedAt: string | null;
  body: string;
  resolved: boolean;
  anchorText: string | null;
  parentCommentId: string | null;
  likeCount: number;
}

export interface KnowledgeTask {
  id: string;
  itemId: string;
  text: string;
  status: KnowledgeTaskStatus;
  creatorPrincipalId: string;
  assigneePrincipalId: string | null;
  dueAt: string | null;
  completedByPrincipalId: string | null;
  completedAt: string | null;
}

export interface KnowledgeHierarchyEdge {
  parentId: string;
  childId: string;
  containerId: string;
}

export interface KnowledgeRelation {
  fromItemId: string;
  toItemId: string;
  type: "smart_link" | "related";
}

// ---------------------------------------------------------------------------
// Metadata
// ---------------------------------------------------------------------------

export interface KnowledgeLabel {
  id: string;
  name: string;
}

export interface KnowledgeLabelAssignment {
  itemId: string;
  labelId: string;
}

export interface KnowledgeProperty {
  id: string;
  itemId: string | null;
  containerId: string | null;
  namespace: string;
  key: string;
  value: string;
}

export interface KnowledgeEngagement {
  itemId: string;
  likeCount: number;
}

// ---------------------------------------------------------------------------
// Identity & governance
// ---------------------------------------------------------------------------

export interface KnowledgePrincipal {
  id: string;
  type: KnowledgePrincipalType;
  displayName: string;
  email: string | null;
  emailHidden: boolean;
  isActive: boolean;
  departedAt: string | null;
  avatarColor: string;
}

export interface KnowledgeIdentityLink {
  principalId: string;
  hyperSyncUserId: string | null;
}

export interface KnowledgeRole {
  id: string;
  containerId: string;
  name: string;
}

export interface KnowledgeRoleAssignment {
  roleId: string;
  principalId: string;
}

export interface KnowledgePermissionDefinition {
  id: string;
  name: string;
  description: string;
}

export interface KnowledgePermissionGrant {
  id: string;
  containerId: string;
  principalId: string;
  permissionDefinitionId: string;
}

export interface KnowledgeEffectiveCapability {
  itemId: string;
  operation: "read" | "update" | "delete" | "restrict" | "administer";
  permitted: boolean;
}

export interface KnowledgeAccessSnapshot {
  targetId: string;
  aclCompleteness: KnowledgeAclCompleteness;
  spacePermissionsLoaded: boolean;
  roleAssignmentsLoaded: boolean;
  itemRestrictionsLoaded: "yes" | "partial" | "no";
  groupMembershipLoaded: "yes" | "partial" | "no";
  effectiveOperationsLoaded: boolean;
  knownPrincipalIds: string[];
  knownGroupIds: string[];
  lastEvaluatedAt: string;
}

export interface KnowledgeClassification {
  id: string;
  name: string;
  sensitivity: "public" | "internal" | "confidential" | "restricted";
}

export interface KnowledgeClassificationAssignment {
  itemId: string;
  classificationId: string;
}

export interface KnowledgePolicy {
  id: string;
  name: string;
  description: string;
}

export interface KnowledgePolicyAssignment {
  policyId: string;
  itemId: string;
}

// ---------------------------------------------------------------------------
// Search & lifecycle
// ---------------------------------------------------------------------------

export interface KnowledgeChunk {
  id: string;
  itemId: string;
  chunkingVersion: string;
  indexState: "indexed" | "pending" | "failed";
  headingPath: string[];
  tokenCount: number;
  sourceAnchor: string;
  contentChecksum: string;
  permissionEnvelopeId: string;
  classificationId: string | null;
  previewText: string;
}

export interface KnowledgeCitation {
  id: string;
  chunkId: string;
  itemId: string;
  itemTitle: string;
  containerKey: string;
  version: number;
  updatedAt: string;
  headingPath: string[];
  snippet: string;
  sourceUrl: string;
}

export interface KnowledgeSyncRun {
  id: string;
  connectionId: string;
  type: "initial" | "incremental" | "reconciliation" | "manual";
  startedAt: string;
  finishedAt: string | null;
  status: KnowledgeSyncStatus;
  discoveredCount: number;
  createdCount: number;
  updatedCount: number;
  unchangedCount: number;
  inaccessibleCount: number;
  failedCount: number;
  indexedCount: number;
  warningCount: number;
  triggerSource: "schedule" | "manual" | "onboarding";
  configurationVersion: string;
}

export interface KnowledgeSyncCheckpoint {
  syncRunId: string;
  stage: string;
  completedAt: string;
}

export interface KnowledgeChangeEvent {
  id: string;
  connectionId: string;
  itemId: string;
  itemTitle: string;
  containerKey: string;
  type: KnowledgeChangeEventType;
  detectedAt: string;
  providerTimestamp: string;
  syncRunId: string;
  before: string | null;
  after: string | null;
  visibleToExternalCollaborator: boolean;
  isRestrictedContext: boolean;
}

export interface KnowledgeTombstone {
  itemId: string;
  deletedAt: string;
  reason: string;
}

export interface KnowledgeProviderPayloadMetadata {
  itemId: string;
  payloadRef: string;
  retained: boolean;
}

// ---------------------------------------------------------------------------
// Actions
// ---------------------------------------------------------------------------

export interface KnowledgeActionJob {
  id: string;
  actionType: string;
  risk: KnowledgeActionRisk;
  connectionId: string;
  targetItemId: string;
  targetTitle: string;
  requestedByPrincipalId: string;
  requestedAt: string;
  requiredPermission: string;
  providerOperationCheck: "supported" | "unsupported" | "unknown";
  approvalState: "not_required" | "awaiting_approval" | "approved" | "denied";
  expectedRevision: number | null;
  idempotencyKey: string;
  state: KnowledgeActionState;
  attemptCount: number;
  result: string | null;
  beforeState: string | null;
  afterState: string | null;
  completedAt: string | null;
}

export interface KnowledgeActionAttempt {
  id: string;
  actionJobId: string;
  attemptedAt: string;
  outcome: "success" | "failure" | "conflict";
  detail: string;
}

export interface KnowledgeActionAudit {
  id: string;
  actionJobId: string;
  actorPrincipalId: string;
  timestamp: string;
  event: string;
}

export interface KnowledgePrivilegedSession {
  id: string;
  connectionId: string;
  grantedToPrincipalId: string;
  startedAt: string;
  expiresAt: string;
  reason: string;
}
