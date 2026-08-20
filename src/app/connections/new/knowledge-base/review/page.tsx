"use client";

import { useRouter } from "next/navigation";
import { WizardShell } from "@/components/onboarding/wizard-shell";
import { useOnboardingStore } from "@/stores/onboarding-store";
import { useConnectionsStore } from "@/stores/connections-store";
import { CONTAINERS } from "@/mocks/fixtures/containers";
import { Button } from "@/components/shared/button";
import Link from "next/link";
import type { KnowledgeConnection } from "@/domain/knowledge/models";

const AUTH_LABELS: Record<string, string> = {
  oauth_3lo: "OAuth 2.0 (3LO)",
};

function Section({ title, editHref, children }: { title: string; editHref: string; children: React.ReactNode }) {
  return (
    <div className="rounded-lg border border-border p-4">
      <div className="mb-2 flex items-center justify-between">
        <p className="text-sm font-semibold">{title}</p>
        <Link href={editHref} className="focus-ring text-xs font-medium text-brand-600 hover:underline">
          Edit
        </Link>
      </div>
      {children}
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between py-1 text-sm">
      <span className="text-foreground-subtle">{label}</span>
      <span className="font-medium">{value}</span>
    </div>
  );
}

export default function ReviewStepPage() {
  const router = useRouter();
  const { draft, updatePermissions, update } = useOnboardingStore();
  const addConnection = useConnectionsStore((s) => s.addConnection);
  const selectedContainers = CONTAINERS.filter((c) => draft.scope.spaceIds.includes(c.id));

  const acknowledgedAll =
    draft.permissions.acknowledgedSourcePermissions &&
    draft.permissions.acknowledgedPartialAcl &&
    draft.permissions.acknowledgedAttachmentBehaviour &&
    draft.permissions.acknowledgedActionsDisabledByDefault;

  function createConnection() {
    const now = new Date().toISOString();
    const id = `connection-${Math.random().toString(36).slice(2, 10)}`;
    const connection: KnowledgeConnection = {
      id,
      corporateName: "Acme Financial Services",
      category: "knowledge_base",
      provider: "confluence",
      authMode: draft.authMode ?? "oauth_3lo",
      connectedPrincipalEmail: draft.connectedPrincipalEmail ?? "unknown@acme.example",
      siteId: draft.selectedSiteId ?? "workspace-acme-internal",
      siteName: "Acme Internal Knowledge",
      siteUrl: "https://acme.atlassian.net/wiki",
      status: "initial_sync",
      createdAt: now,
      lastSyncAt: null,
      nextSyncAt: null,
      aclCompleteness: "partial",
      passthroughEnabled: draft.permissions.passthrough !== "disabled",
      itemCount: 0,
      restrictedItemCount: 0,
      metadataOnlyItemCount: 0,
      warningCount: 0,
      consecutiveFailures: 0,
      scope: {
        spaceIds: draft.scope.spaceIds,
        branchSelections: Object.fromEntries(
          draft.scope.spaceIds.map((id) => [id, draft.scope.branchMode[id] === "selected_branches" ? [] : "entire_space"]),
        ),
        contentTypes: draft.scope.contentTypes,
        statusFilters: draft.scope.statusFilters,
        includeLabels: draft.scope.includeLabels,
        excludeLabels: draft.scope.excludeLabels,
        labelMatchMode: draft.scope.labelMatchMode,
        createdAfter: draft.scope.createdAfter,
        updatedAfter: draft.scope.updatedAfter,
        updatedBefore: draft.scope.updatedBefore,
      },
      syncConfiguration: {
        interval: draft.schedule.interval,
        dayOfWeek: draft.schedule.dayOfWeek,
        timezone: draft.schedule.timezone,
        syncTime: draft.schedule.syncTime,
        reconciliationCadence: draft.schedule.reconciliationCadence,
        runInitialSyncImmediately: draft.schedule.runInitialSyncImmediately,
        dataModelPackage: draft.dataModelPackage,
        enabledModels: draft.customEnabledModels,
        enabledUnifiedModels: draft.enabledUnifiedModels,
        commentMode: draft.advanced.commentMode,
        includeInlineComments: draft.advanced.includeInlineComments,
        includeResolvedComments: draft.advanced.includeResolvedComments,
        attachmentMode: draft.advanced.attachmentMode,
        maxAttachmentSizeMb: draft.advanced.maxAttachmentSizeMb,
        versionMode: draft.advanced.versionMode,
        versionDepth: draft.advanced.versionDepth,
        hyperSyncPermissionPolicy: draft.permissions.hyperSyncPermissionPolicy,
      },
      actionConfiguration: {
        enabled: draft.permissions.actionsEnabled,
        enabledLowRiskActions: draft.permissions.enabledLowRiskActions,
        highRiskUnlocked: false,
      },
    };
    addConnection(connection);
    update({ connectionId: id });
    router.push("/connections/new/knowledge-base/sync");
  }

  return (
    <WizardShell
      title="Review and create connection"
      description="Confirm the configuration before HyperSync creates the connection and begins syncing."
      backHref="/connections/new/knowledge-base/permissions"
      hideFooter
    >
      <div className="space-y-4">
        <Section title="Provider and authentication" editHref="/connections/new/knowledge-base/auth">
          <Row label="Category" value="Knowledge Base" />
          <Row label="Provider" value="Confluence" />
          <Row label="Authentication" value={AUTH_LABELS[draft.authMode ?? ""] ?? "Not configured"} />
          <Row label="Connected principal" value={draft.connectedPrincipalEmail ?? "—"} />
        </Section>

        <Section title="Folders and scope" editHref="/connections/new/knowledge-base/scope">
          <Row label="Folders (Spaces)" value={selectedContainers.map((c) => c.key).join(", ") || "None"} />
          <Row label="Content type" value="Articles (Pages)" />
          <Row label="Status filters" value={draft.scope.statusFilters.join(", ")} />
        </Section>

        <Section title="Data models" editHref="/connections/new/knowledge-base/models">
          <Row label="Models" value={draft.enabledUnifiedModels.join(", ") || "None selected"} />
          <Row label="Access" value="Read-only" />
        </Section>

        <Section title="Schedule" editHref="/connections/new/knowledge-base/schedule">
          <Row label="Interval" value={draft.schedule.interval} />
          <Row label="Reconciliation" value={draft.schedule.reconciliationCadence} />
          <Row label="Run initial sync immediately" value={draft.schedule.runInitialSyncImmediately ? "Yes" : "No"} />
        </Section>

        <Section title="Permissions" editHref="/connections/new/knowledge-base/permissions">
          <Row label="ACL completeness" value="Partial" />
          <Row label="HyperSync permission policy" value={draft.permissions.hyperSyncPermissionPolicy.replace("_", " ")} />
          <Row label="Passthrough" value={draft.permissions.passthrough.replace("_", " ")} />
        </Section>

        <div className="space-y-2 rounded-lg border border-border p-4">
          <p className="text-sm font-semibold">Acknowledge before creating</p>
          {[
            ["acknowledgedSourcePermissions", "I understand HyperSync can only access what the connected source identity can access."],
            ["acknowledgedPartialAcl", "I understand ACL completeness is Partial and unresolved access is treated as denied, not broad."],
            ["acknowledgedAttachmentBehaviour", "I understand attachment extraction behaviour as configured."],
            ["acknowledgedActionsDisabledByDefault", "I understand this connection is strictly read-only, limited to Folders, Articles, Attachments, Users, and Groups."],
          ].map(([key, label]) => (
            <label key={key} className="flex items-start gap-2 text-sm">
              <input
                type="checkbox"
                className="mt-0.5 h-4 w-4 accent-brand-500"
                checked={draft.permissions[key as keyof typeof draft.permissions] as boolean}
                onChange={(e) => updatePermissions({ [key]: e.target.checked } as never)}
              />
              {label}
            </label>
          ))}
        </div>

        <div className="flex items-center justify-between">
          <Button variant="secondary" onClick={() => router.push("/connections")}>
            Save as draft
          </Button>
          <Button variant="primary" disabled={!acknowledgedAll} onClick={createConnection}>
            Create connection and start sync
          </Button>
        </div>
      </div>
    </WizardShell>
  );
}
