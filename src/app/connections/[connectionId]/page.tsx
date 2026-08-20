"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { AppShell } from "@/components/app-shell/app-shell";
import { Card, CardBody, CardHeader } from "@/components/shared/card";
import { Badge } from "@/components/shared/badge";
import { Button } from "@/components/shared/button";
import { EmptyState } from "@/components/shared/empty-state";
import { useConnectionsStore } from "@/stores/connections-store";
import { CONTAINERS } from "@/mocks/fixtures/containers";
import { SYNC_RUNS } from "@/mocks/fixtures/connections";
import { UNIFIED_SCHEMA } from "@/mocks/fixtures/architecture";
import { UpdatesTable } from "@/components/knowledge/updates-table";
import { useActivePersona } from "@/stores/persona-store";
import { recentChangeEvents } from "@/services/knowledge-service";
import { CONNECTION_STATUS_LABELS, CONNECTION_STATUS_TONE, SYNC_STATUS_LABELS, ACL_TONE, ACL_LABELS, ACL_EXPLANATIONS } from "@/domain/knowledge/enums";
import { formatDateTime } from "@/lib/format";
import { PlugZap } from "lucide-react";
import { cn } from "@/lib/cn";

const TABS = ["Overview", "Scope", "Data Models", "Synchronisation", "Permissions", "Provider Capabilities", "Updates", "Activity", "Actions"] as const;
type Tab = (typeof TABS)[number];

export default function ConnectionDetailPage() {
  const params = useParams<{ connectionId: string }>();
  const connection = useConnectionsStore((s) => s.getConnection(params.connectionId));
  const persona = useActivePersona();
  const [tab, setTab] = useState<Tab>("Overview");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Delays rendering store-derived content until after client hydration, avoiding a
    // server/client mismatch when this connection was created client-side (persisted store).
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <AppShell title="Connection">
        <div className="h-24 animate-pulse rounded-lg bg-surface-muted" />
      </AppShell>
    );
  }

  if (!connection) {
    return (
      <AppShell title="Connection not found">
        <EmptyState icon={PlugZap} title="This connection doesn't exist in this demo session" description="It may have been reset. Create a new connection to continue." action={<Link href="/connections/new"><Button variant="primary">Add connection</Button></Link>} />
      </AppShell>
    );
  }

  const scopedContainers = CONTAINERS.filter((c) => connection.scope.spaceIds.includes(c.id));
  const enabledUnifiedModels = connection.syncConfiguration.enabledUnifiedModels ?? ["Folder", "Article", "Attachment", "User", "Group"];
  const runs = SYNC_RUNS.filter((r) => r.connectionId === connection.id);
  const connectionUpdates = recentChangeEvents(persona, 200).filter((e) => e.connectionId === connection.id);

  return (
    <AppShell title={connection.siteName} description={connection.siteUrl}>
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Badge tone={CONNECTION_STATUS_TONE[connection.status]}>{CONNECTION_STATUS_LABELS[connection.status]}</Badge>
          <span className="text-sm text-foreground-muted">{connection.connectedPrincipalEmail}</span>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" size="sm">Run sync</Button>
          <Button variant="secondary" size="sm">Reauthorise</Button>
          <Button variant="ghost" size="sm">Pause</Button>
        </div>
      </div>

      <div className="mb-6 flex gap-1 overflow-x-auto border-b border-border">
        {TABS.map((t) => (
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
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            <Stat label="Total items" value={connection.itemCount} />
            <Stat label="Restricted" value={connection.restrictedItemCount} />
            <Stat label="Metadata only" value={connection.metadataOnlyItemCount} />
            <Stat label="Warnings" value={connection.warningCount} />
          </div>
          <Card>
            <CardHeader><p className="text-sm font-semibold">Connection details</p></CardHeader>
            <CardBody className="grid grid-cols-2 gap-3 text-sm sm:grid-cols-3">
              <Field label="Corporate" value={connection.corporateName} />
              <Field label="Provider" value="Confluence" />
              <Field label="Authentication" value={connection.authMode.replace(/_/g, " ")} />
              <Field label="Created" value={formatDateTime(connection.createdAt)} />
              <Field label="Last sync" value={connection.lastSyncAt ? formatDateTime(connection.lastSyncAt) : "—"} />
              <Field label="Next sync" value={connection.nextSyncAt ? formatDateTime(connection.nextSyncAt) : "—"} />
            </CardBody>
          </Card>
        </div>
      )}

      {tab === "Scope" && (
        <div className="space-y-2">
          {scopedContainers.map((c) => (
            <div key={c.id} className="flex items-center justify-between rounded-md border border-border px-3 py-2 text-sm">
              <div>
                <p className="font-medium">{c.name} <span className="text-foreground-subtle">{c.key}</span></p>
                <p className="text-xs text-foreground-subtle">{c.itemCount} items · {c.restrictedItemCount} restricted</p>
              </div>
              <span className="text-xs text-foreground-muted">
                {connection.scope.branchSelections[c.id] === "entire_space" ? "Entire Space" : "Selected branches"}
              </span>
            </div>
          ))}
        </div>
      )}

      {tab === "Data Models" && (
        <div className="space-y-3">
          {UNIFIED_SCHEMA.map((m) => {
            const enabled = enabledUnifiedModels.includes(m.model);
            return (
              <div key={m.model} className={cn("rounded-lg border p-4", enabled ? "border-border bg-surface-muted" : "border-border opacity-60")}>
                <div className="mb-2 flex items-center justify-between">
                  <p className="text-sm font-semibold">{m.model}</p>
                  <Badge tone={enabled ? "brand" : "neutral"}>{enabled ? "Synced" : "Not synced"}</Badge>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {m.fields.map((f) => (
                    <Badge key={f.field} tone="neutral">
                      {f.confluenceField === "—" ? f.field : `${f.field} ← ${f.confluenceField}`}
                    </Badge>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {tab === "Synchronisation" && (
        <div className="space-y-3">
          <Card>
            <CardBody className="grid grid-cols-2 gap-3 text-sm sm:grid-cols-4">
              <Field label="Interval" value={connection.syncConfiguration.interval} />
              <Field label="Reconciliation" value={connection.syncConfiguration.reconciliationCadence} />
              <Field label="Models" value={enabledUnifiedModels.join(", ")} />
              <Field label="Access" value="Read-only" />
            </CardBody>
          </Card>
          <p className="text-sm font-semibold">Sync runs</p>
          <div className="space-y-2">
            {runs.map((r) => (
              <div key={r.id} className="rounded-md border border-border px-3 py-2 text-sm">
                <div className="flex items-center justify-between">
                  <span className="font-medium capitalize">{r.type} sync</span>
                  <Badge tone={r.status === "completed" ? "success" : "warning"}>{SYNC_STATUS_LABELS[r.status]}</Badge>
                </div>
                <p className="mt-1 text-xs text-foreground-subtle">
                  {formatDateTime(r.startedAt)} · discovered {r.discoveredCount} · indexed {r.indexedCount} · warnings {r.warningCount}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === "Permissions" && (
        <Card>
          <CardBody className="space-y-2">
            <div className="flex items-center gap-2">
              <Badge tone={ACL_TONE[connection.aclCompleteness]}>{ACL_LABELS[connection.aclCompleteness]}</Badge>
            </div>
            <p className="text-sm text-foreground-muted">{ACL_EXPLANATIONS[connection.aclCompleteness]}</p>
            <Field label="HyperSync permission policy" value={connection.syncConfiguration.hyperSyncPermissionPolicy.replace(/_/g, " ")} />
            <Field label="Passthrough" value={connection.passthroughEnabled ? "Enabled" : "Disabled"} />
          </CardBody>
        </Card>
      )}

      {tab === "Provider Capabilities" && (
        <EmptyState title="See the full capability manifest" description="Provider Capabilities live in Settings." action={<Link href="/settings/knowledge-base/provider-capabilities"><Button variant="secondary">Open Provider Capabilities</Button></Link>} />
      )}

      {tab === "Updates" && <UpdatesTable events={connectionUpdates} />}

      {tab === "Activity" && (
        <EmptyState title="Full activity log lives in Activity" action={<Link href="/activity"><Button variant="secondary">Open Activity</Button></Link>} />
      )}

      {tab === "Actions" && (
        <EmptyState title="Source action configuration lives in Actions" action={<Link href="/actions"><Button variant="secondary">Open Actions</Button></Link>} />
      )}
    </AppShell>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <Card>
      <CardBody className="space-y-1">
        <p className="text-xs text-foreground-subtle">{label}</p>
        <p className="text-2xl font-semibold">{value}</p>
      </CardBody>
    </Card>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs text-foreground-subtle">{label}</p>
      <p className="font-medium capitalize">{value}</p>
    </div>
  );
}
