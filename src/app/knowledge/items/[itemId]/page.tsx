"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { AppShell } from "@/components/app-shell/app-shell";
import { Card, CardBody, CardHeader } from "@/components/shared/card";
import { Badge } from "@/components/shared/badge";
import { Button } from "@/components/shared/button";
import { EmptyState } from "@/components/shared/empty-state";
import { useActivePersona } from "@/stores/persona-store";
import {
  getVisibleItem,
  commentsForItem,
  tasksForItem,
  assetsForItem,
  revisionsForItem,
  chunksForItem,
  childrenOfItem,
} from "@/services/knowledge-service";
import { getContainer } from "@/mocks/fixtures/containers";
import { getPrincipal } from "@/mocks/fixtures/principals";
import { LifecycleBadge, FidelityBadge, AclBadge, kindLabel } from "@/components/knowledge/item-badges";
import { formatDate, formatDateTime, formatBytes } from "@/lib/format";
import { cn } from "@/lib/cn";
import { AlertTriangle, FileX, ExternalLink, RefreshCw, Check as CheckIcon } from "lucide-react";
import { useActionsStore } from "@/stores/actions-store";
import { useKnowledgeMutationsStore } from "@/stores/knowledge-mutations-store";
import { useConnectionsStore } from "@/stores/connections-store";

const TABS = ["Overview", "Content", "Hierarchy", "Comments", "Attachments", "Versions", "Tasks", "Permissions", "Search", "Sync Metadata"] as const;
type Tab = (typeof TABS)[number];

export default function ItemDetailPage() {
  const params = useParams<{ itemId: string }>();
  const persona = useActivePersona();
  const item = getVisibleItem(persona, params.itemId);
  const [tab, setTab] = useState<Tab>("Overview");
  const connection = useConnectionsStore((s) => s.connections[0]);
  const createJob = useActionsStore((s) => s.createJob);
  const resolveJob = useActionsStore((s) => s.resolveJob);
  const [refreshing, setRefreshing] = useState(false);

  if (!item) {
    return (
      <AppShell title="Knowledge item">
        <EmptyState
          icon={FileX}
          title="This item isn't visible to you"
          description="It may be restricted, out of scope, or not visible to the connected identity for the active persona."
        />
      </AppShell>
    );
  }

  const container = getContainer(item.containerId);
  const author = getPrincipal(item.authorPrincipalId);
  const owner = getPrincipal(item.ownerPrincipalId);
  const visibleTabs = TABS.filter((t) => t !== "Search" || persona.canViewAclInternals);
  const actionsEnabled = Boolean(connection?.actionConfiguration.enabled) && persona.canEnableLowRiskActions;

  const itemId = item.id;
  const itemTitle = item.title;

  function refreshItem() {
    if (!connection) return;
    setRefreshing(true);
    const job = createJob({
      actionType: "refresh_item",
      connectionId: connection.id,
      targetItemId: itemId,
      targetTitle: itemTitle,
      requestedByPrincipalId: persona.principalId,
    });
    setTimeout(() => {
      resolveJob(job.id, "success", "Item re-fetched from source via passthrough.");
      setRefreshing(false);
    }, 900);
  }

  return (
    <AppShell title={item.title} description={`${container.name} · ${kindLabel(item.kind)}`}>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <LifecycleBadge item={item} />
          <FidelityBadge item={item} />
          {item.isRestricted && <Badge tone="warning">Restricted</Badge>}
          <AclBadge item={item} />
          <span className="text-xs text-foreground-subtle">v{item.currentVersion} · updated {formatDate(item.updatedAt)}</span>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" size="sm"><ExternalLink className="h-3.5 w-3.5" aria-hidden /> Open in Confluence</Button>
          <Button
            variant="secondary"
            size="sm"
            disabled={!actionsEnabled || refreshing}
            title={actionsEnabled ? undefined : "Refresh item is disabled — enable low-risk actions on this connection"}
            onClick={refreshItem}
          >
            <RefreshCw className={cn("h-3.5 w-3.5", refreshing && "animate-spin")} aria-hidden /> Refresh item
          </Button>
        </div>
      </div>

      {item.warnings.length > 0 && (
        <div className="mb-4 space-y-1">
          {item.warnings.map((w) => (
            <div key={w} className="flex items-start gap-2 rounded-md bg-warning-50 px-3 py-2 text-sm text-warning-700">
              <AlertTriangle className="mt-0.5 h-4 w-4 flex-shrink-0" aria-hidden />
              {w}
            </div>
          ))}
        </div>
      )}

      <div className="mb-6 flex gap-1 overflow-x-auto border-b border-border">
        {visibleTabs.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={cn(
              "focus-ring whitespace-nowrap border-b-2 px-3 py-2 text-sm font-medium",
              tab === t ? "border-brand-500 text-brand-700" : "border-transparent text-foreground-muted hover:text-foreground",
            )}
          >
            {t}
          </button>
        ))}
      </div>

      {tab === "Overview" && (
        <Card>
          <CardBody className="grid grid-cols-2 gap-3 text-sm sm:grid-cols-3">
            <Field label="Canonical ID" value={item.id} />
            <Field label="External ID" value={item.externalId} />
            <Field label="Space" value={`${container.name} (${container.key})`} />
            <Field label="Breadcrumb" value={item.breadcrumb.join(" / ") || "—"} />
            <Field label="Author" value={author.emailHidden ? "Hidden" : author.displayName} />
            <Field label="Owner" value={owner.emailHidden ? "Hidden" : owner.displayName} />
            {item.previousOwnerPrincipalId && <Field label="Previous owner" value={getPrincipal(item.previousOwnerPrincipalId).displayName} />}
            <Field label="Created" value={formatDate(item.createdAt)} />
            <Field label="Updated" value={formatDate(item.updatedAt)} />
            <Field label="Labels" value={item.labels.join(", ") || "None"} />
            <Field label="Source URL" value={item.sourceUrl} />
            <Field label="Current version" value={`v${item.currentVersion}`} />
            {item.movedFrom && <Field label="Moved from" value={getContainer(item.movedFrom).name} />}
          </CardBody>
        </Card>
      )}
      {tab === "Overview" && persona.canConfigureConnections && connection && (
        <TitleUpdateDemo itemId={item.id} itemTitle={item.title} currentVersion={item.currentVersion} connectionId={connection.id} persona={persona} />
      )}

      {tab === "Content" && <ContentTab item={item} />}
      {tab === "Hierarchy" && <HierarchyTab item={item} />}
      {tab === "Comments" && <CommentsTab itemId={item.id} persona={persona} actionsEnabled={actionsEnabled} connectionId={connection?.id} />}
      {tab === "Attachments" && <AttachmentsTab itemId={item.id} persona={persona} />}
      {tab === "Versions" && <VersionsTab itemId={item.id} persona={persona} />}
      {tab === "Tasks" && <TasksTab itemId={item.id} persona={persona} actionsEnabled={actionsEnabled} connectionId={connection?.id} />}
      {tab === "Permissions" && <PermissionsTab item={item} persona={persona} />}
      {tab === "Search" && <ChunksTab itemId={item.id} persona={persona} />}
      {tab === "Sync Metadata" && <SyncMetadataTab item={item} />}
    </AppShell>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div className="min-w-0">
      <p className="text-xs text-foreground-subtle">{label}</p>
      <p className="truncate font-medium" title={value}>{value}</p>
    </div>
  );
}

function ContentTab({ item }: { item: NonNullable<ReturnType<typeof getVisibleItem>> }) {
  if (item.contentFidelity === "metadata_only" || item.contentFidelity === "unavailable" || !item.bodyPlainText) {
    return (
      <EmptyState
        icon={FileX}
        title="Semantic body content is unavailable"
        description={
          item.contentFidelity === "metadata_only"
            ? "This object type is synchronised as metadata only in this release."
            : "Content could not be retrieved for this item."
        }
      />
    );
  }
  return (
    <Card>
      <CardBody className="prose-sm max-w-none whitespace-pre-wrap text-sm leading-6">{item.bodyPlainText}</CardBody>
    </Card>
  );
}

function HierarchyTab({ item }: { item: NonNullable<ReturnType<typeof getVisibleItem>> }) {
  const persona = useActivePersona();
  const children = childrenOfItem(persona, item.id);
  return (
    <div className="space-y-4">
      <div>
        <p className="mb-1 text-xs font-medium text-foreground-subtle">Breadcrumb</p>
        <p className="text-sm">{item.breadcrumb.join(" / ") || "—"}</p>
      </div>
      <div>
        <p className="mb-1 text-xs font-medium text-foreground-subtle">Children ({children.length})</p>
        {children.length === 0 ? (
          <p className="text-sm text-foreground-subtle">No child items.</p>
        ) : (
          <ul className="space-y-1">
            {children.map((c) => (
              <li key={c.id}>
                <Link href={`/knowledge/items/${c.id}`} className="text-sm text-brand-600 hover:underline">
                  {c.title}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

function CommentsTab({
  itemId,
  persona,
  actionsEnabled,
  connectionId,
}: {
  itemId: string;
  persona: ReturnType<typeof useActivePersona>;
  actionsEnabled: boolean;
  connectionId?: string;
}) {
  const extraComments = useKnowledgeMutationsStore((s) => s.extraComments);
  const addComment = useKnowledgeMutationsStore((s) => s.addComment);
  const createJob = useActionsStore((s) => s.createJob);
  const resolveJob = useActionsStore((s) => s.resolveJob);
  const [draft, setDraft] = useState("");

  const comments = [...commentsForItem(persona, itemId), ...extraComments.filter((c) => c.itemId === itemId)];
  const footer = comments.filter((c) => c.mode === "footer");
  const inline = comments.filter((c) => c.mode === "inline");

  function submitComment() {
    if (!draft.trim() || !connectionId) return;
    const comment = {
      id: `comment-extra-${Math.random().toString(36).slice(2, 8)}`,
      itemId,
      mode: "footer" as const,
      authorPrincipalId: persona.principalId,
      createdAt: new Date().toISOString(),
      updatedAt: null,
      body: draft.trim(),
      resolved: false,
      anchorText: null,
      parentCommentId: null,
      likeCount: 0,
    };
    const job = createJob({
      actionType: "create_footer_comment",
      connectionId,
      targetItemId: itemId,
      targetTitle: itemId,
      requestedByPrincipalId: persona.principalId,
    });
    addComment(comment);
    resolveJob(job.id, "success", "Footer comment created at source.", comment.body);
    setDraft("");
  }

  return (
    <div className="space-y-6">
      {actionsEnabled && (
        <div className="flex gap-2">
          <input className="input" placeholder="Add a footer comment..." value={draft} onChange={(e) => setDraft(e.target.value)} />
          <Button variant="secondary" size="sm" onClick={submitComment} disabled={!draft.trim()}>
            Comment
          </Button>
        </div>
      )}
      {comments.length === 0 ? (
        <EmptyState title="No comments on this item" />
      ) : (
        <>
          <CommentGroup title="Footer comments" comments={footer} />
          <CommentGroup title="Inline comments" comments={inline} />
        </>
      )}
    </div>
  );
}

function CommentGroup({ title, comments }: { title: string; comments: ReturnType<typeof commentsForItem> }) {
  if (comments.length === 0) return null;
  return (
    <div>
      <p className="mb-2 text-sm font-semibold">{title}</p>
      <div className="space-y-2">
        {comments.map((c) => {
          const author = getPrincipal(c.authorPrincipalId);
          return (
            <div key={c.id} className="rounded-md border border-border p-3 text-sm">
              <div className="flex items-center justify-between">
                <span className="font-medium">{author.displayName}</span>
                <span className="text-xs text-foreground-subtle">{formatDateTime(c.createdAt)}</span>
              </div>
              {c.anchorText && <p className="mt-1 text-xs italic text-foreground-subtle">on &quot;{c.anchorText}&quot;</p>}
              <p className="mt-1 text-foreground-muted">{c.body}</p>
              <div className="mt-1 flex items-center gap-2 text-xs text-foreground-subtle">
                {c.resolved && <Badge tone="success">Resolved</Badge>}
                {c.likeCount > 0 && <span>{c.likeCount} likes</span>}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function AttachmentsTab({ itemId, persona }: { itemId: string; persona: ReturnType<typeof useActivePersona> }) {
  const assets = assetsForItem(persona, itemId);
  if (assets.length === 0) return <EmptyState title="No attachments on this item" />;
  return (
    <div className="space-y-2">
      {assets.map((a) => (
        <div key={a.id} className="flex items-center justify-between rounded-md border border-border px-3 py-2 text-sm">
          <div>
            <p className="font-medium">{a.fileName}</p>
            <p className="text-xs text-foreground-subtle">
              {a.mimeType} · {formatBytes(a.sizeBytes)} · v{a.version} · uploaded by {getPrincipal(a.uploadedByPrincipalId).displayName}
            </p>
          </div>
          <Badge tone={a.extractionStatus === "extracted" ? "success" : a.extractionStatus === "skipped_too_large" ? "warning" : "neutral"}>
            {a.extractionStatus.replace(/_/g, " ")}
          </Badge>
        </div>
      ))}
    </div>
  );
}

function VersionsTab({ itemId, persona }: { itemId: string; persona: ReturnType<typeof useActivePersona> }) {
  const revisions = revisionsForItem(persona, itemId);
  if (revisions.length === 0) return <EmptyState title="No version history available for this item" />;
  return (
    <div className="space-y-2">
      {revisions
        .slice()
        .sort((a, b) => b.version - a.version)
        .map((r) => (
          <div key={r.id} className="rounded-md border border-border px-3 py-2 text-sm">
            <div className="flex items-center justify-between">
              <span className="font-medium">v{r.version} {r.isCurrent && <Badge tone="brand" className="ml-1">Current</Badge>}</span>
              <span className="text-xs text-foreground-subtle">{formatDateTime(r.timestamp)}</span>
            </div>
            <p className="mt-1 text-foreground-muted">{r.message}</p>
            <p className="mt-1 text-xs text-foreground-subtle">
              {getPrincipal(r.authorPrincipalId).displayName} · {r.bodyRetained ? "Body retained" : "Metadata only"}
            </p>
          </div>
        ))}
    </div>
  );
}

function TasksTab({
  itemId,
  persona,
  actionsEnabled,
  connectionId,
}: {
  itemId: string;
  persona: ReturnType<typeof useActivePersona>;
  actionsEnabled: boolean;
  connectionId?: string;
}) {
  const overrides = useKnowledgeMutationsStore((s) => s.taskStatusOverrides);
  const setTaskStatus = useKnowledgeMutationsStore((s) => s.setTaskStatus);
  const createJob = useActionsStore((s) => s.createJob);
  const resolveJob = useActionsStore((s) => s.resolveJob);

  const tasks = tasksForItem(persona, itemId).map((t) => ({ ...t, status: overrides[t.id] ?? t.status }));
  if (tasks.length === 0) return <EmptyState title="No tasks on this item" />;

  function toggleTask(taskId: string, current: "open" | "completed", text: string) {
    if (!connectionId) return;
    const next = current === "open" ? "completed" : "open";
    const job = createJob({
      actionType: next === "completed" ? "complete_task" : "reopen_task",
      connectionId,
      targetItemId: itemId,
      targetTitle: text,
      requestedByPrincipalId: persona.principalId,
    });
    setTaskStatus(taskId, next);
    resolveJob(job.id, "success", `Task ${next === "completed" ? "completed" : "reopened"} at source.`, next);
  }

  return (
    <div className="space-y-2">
      {tasks.map((t) => (
        <div key={t.id} className="flex items-center justify-between rounded-md border border-border px-3 py-2 text-sm">
          <div>
            <p className={cn("font-medium", t.status === "completed" && "text-foreground-subtle line-through")}>{t.text}</p>
            <p className="text-xs text-foreground-subtle">
              {t.assigneePrincipalId ? `Assigned to ${getPrincipal(t.assigneePrincipalId).displayName}` : "Unassigned"}
              {t.dueAt && ` · due ${formatDate(t.dueAt)}`}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Badge tone={t.status === "completed" ? "success" : "neutral"}>{t.status}</Badge>
            {actionsEnabled && (
              <Button variant="ghost" size="sm" onClick={() => toggleTask(t.id, t.status, t.text)}>
                {t.status === "completed" ? "Reopen" : "Complete"}
              </Button>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

function TitleUpdateDemo({
  itemId,
  itemTitle,
  currentVersion,
  connectionId,
  persona,
}: {
  itemId: string;
  itemTitle: string;
  currentVersion: number;
  connectionId: string;
  persona: ReturnType<typeof useActivePersona>;
}) {
  const createJob = useActionsStore((s) => s.createJob);
  const resolveJob = useActionsStore((s) => s.resolveJob);
  const bumpItemVersion = useKnowledgeMutationsStore((s) => s.bumpItemVersion);
  const versionOverride = useKnowledgeMutationsStore((s) => s.itemVersionOverrides[itemId]);
  const [step, setStep] = useState<"idle" | "conflict" | "refreshed" | "success">("idle");
  const [lastJobId, setLastJobId] = useState<string | null>(null);

  const effectiveVersion = versionOverride ?? currentVersion;
  const isConflictDemoItem = itemId === "item-payment-runbook";

  function attempt() {
    const job = createJob({
      actionType: "update_title",
      connectionId,
      targetItemId: itemId,
      targetTitle: itemTitle,
      requestedByPrincipalId: persona.principalId,
      expectedRevision: currentVersion,
    });
    setLastJobId(job.id);
    if (isConflictDemoItem && step === "idle") {
      resolveJob(job.id, "conflict", `Version conflict: expected v${currentVersion}, source is at v${currentVersion + 1}.`);
      setStep("conflict");
    } else {
      resolveJob(job.id, "success", "Title updated at source.", itemTitle);
      setStep("success");
    }
  }

  function refreshVersion() {
    bumpItemVersion(itemId, currentVersion + 1);
    setStep("refreshed");
  }

  return (
    <Card className="mt-4 border-dashed">
      <CardHeader><p className="text-sm font-semibold">Demo: Update title (moderate risk, optimistic concurrency)</p></CardHeader>
      <CardBody className="space-y-2 text-sm">
        <p className="text-foreground-muted">Administrator-only demo of a moderate-risk write action with a version-conflict retry loop.</p>
        <p className="text-xs text-foreground-subtle">Effective version: v{effectiveVersion}</p>
        {step === "idle" && <Button variant="secondary" size="sm" onClick={attempt}>Attempt title update</Button>}
        {step === "conflict" && (
          <div className="space-y-2">
            <p className="text-danger-600">Conflict detected on job {lastJobId}. The source revision has moved ahead of the expected revision.</p>
            <Button variant="secondary" size="sm" onClick={refreshVersion}>Refresh current version</Button>
          </div>
        )}
        {step === "refreshed" && (
          <div className="space-y-2">
            <p className="text-foreground-muted">Version refreshed. Retry the update with the current revision.</p>
            <Button variant="primary" size="sm" onClick={attempt}>Retry update</Button>
          </div>
        )}
        {step === "success" && (
          <p className="flex items-center gap-1.5 text-success-700"><CheckIcon className="h-4 w-4" aria-hidden /> Title update succeeded.</p>
        )}
      </CardBody>
    </Card>
  );
}

function PermissionsTab({ item, persona }: { item: NonNullable<ReturnType<typeof getVisibleItem>>; persona: ReturnType<typeof useActivePersona> }) {
  if (!persona.canViewAclInternals) {
    return (
      <Card>
        <CardBody className="text-sm text-foreground-muted">
          You can see this item because it is visible to your account. Detailed permission diagnostics are only
          available to administrators.
        </CardBody>
      </Card>
    );
  }
  return (
    <Card>
      <CardHeader><p className="text-sm font-semibold">Access diagnostics</p></CardHeader>
      <CardBody className="grid grid-cols-2 gap-3 text-sm sm:grid-cols-3">
        <Field label="ACL completeness" value={item.aclCompleteness.replace(/_/g, " ")} />
        <Field label="Space permissions loaded" value="Yes" />
        <Field label="Role assignments loaded" value="Yes" />
        <Field label="Item restrictions" value={item.isRestricted ? "Restricted" : "Not restricted"} />
        <Field label="Group membership" value="Not fully available" />
        <Field label="Classification" value={item.classificationId ?? "None"} />
      </CardBody>
    </Card>
  );
}

function ChunksTab({ itemId, persona }: { itemId: string; persona: ReturnType<typeof useActivePersona> }) {
  const chunks = chunksForItem(persona, itemId);
  if (chunks.length === 0) return <EmptyState title="No retrieval chunks indexed for this item" />;
  return (
    <div className="space-y-2">
      {chunks.map((c) => (
        <div key={c.id} className="rounded-md border border-border px-3 py-2 text-sm">
          <div className="flex items-center justify-between">
            <span className="font-medium">{c.headingPath.join(" > ")}</span>
            <Badge tone={c.indexState === "indexed" ? "success" : "danger"}>{c.indexState}</Badge>
          </div>
          <p className="mt-1 text-xs text-foreground-subtle">{c.tokenCount} tokens · checksum {c.contentChecksum}</p>
          <p className="mt-1 text-foreground-muted">{c.previewText}</p>
        </div>
      ))}
    </div>
  );
}

function SyncMetadataTab({ item }: { item: NonNullable<ReturnType<typeof getVisibleItem>> }) {
  return (
    <Card>
      <CardBody className="grid grid-cols-2 gap-3 text-sm sm:grid-cols-3">
        <Field label="First seen" value={formatDateTime(item.firstSeenAt)} />
        <Field label="Last seen" value={formatDateTime(item.lastSeenAt)} />
        <Field label="Last synchronised" value={formatDateTime(item.lastSynchronisedAt)} />
        <Field label="Content checksum" value={item.contentChecksum} />
        <Field label="Mapping version" value={item.mappingVersion} />
        <Field label="Parser version" value={item.parserVersion} />
        <Field label="Sync run" value={item.syncRunId} />
        <Field label="Parse state" value={item.parseState.replace(/_/g, " ")} />
        <Field label="Index state" value={item.indexState.replace(/_/g, " ")} />
      </CardBody>
    </Card>
  );
}
