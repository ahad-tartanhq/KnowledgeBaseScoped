"use client";

import { AppShell } from "@/components/app-shell/app-shell";
import { Card, CardBody, CardHeader } from "@/components/shared/card";
import { Badge } from "@/components/shared/badge";
import { useActivePersona } from "@/stores/persona-store";
import { knowledgeSummary, listVisibleContainers, recentChangeEvents } from "@/services/knowledge-service";
import { DEFAULT_CONNECTION } from "@/mocks/fixtures/connections";
import { CONNECTION_STATUS_LABELS, CONNECTION_STATUS_TONE } from "@/domain/knowledge/enums";
import { EmptyState } from "@/components/shared/empty-state";
import { History } from "lucide-react";
import { formatDate, formatDateTime } from "@/lib/format";

function SummaryCard({ label, value }: { label: string; value: number }) {
  return (
    <Card>
      <CardBody className="space-y-1">
        <p className="text-xs font-medium text-foreground-subtle">{label}</p>
        <p className="text-2xl font-semibold">{value}</p>
      </CardBody>
    </Card>
  );
}

export default function OverviewPage() {
  const persona = useActivePersona();
  const summary = knowledgeSummary(persona);
  const containers = listVisibleContainers(persona);
  const events = recentChangeEvents(persona, 6);

  return (
    <AppShell title="Overview" description="Knowledge Base connector health and activity">
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <div>
              <p className="text-sm font-semibold">{DEFAULT_CONNECTION.siteName}</p>
              <p className="text-xs text-foreground-subtle">{DEFAULT_CONNECTION.siteUrl}</p>
            </div>
            <Badge tone={CONNECTION_STATUS_TONE[DEFAULT_CONNECTION.status]}>
              {CONNECTION_STATUS_LABELS[DEFAULT_CONNECTION.status]}
            </Badge>
          </CardHeader>
          <CardBody className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            <div>
              <p className="text-xs text-foreground-subtle">Last sync</p>
              <p className="text-sm font-medium">{formatDateTime(DEFAULT_CONNECTION.lastSyncAt!)}</p>
            </div>
            <div>
              <p className="text-xs text-foreground-subtle">Next sync</p>
              <p className="text-sm font-medium">{formatDateTime(DEFAULT_CONNECTION.nextSyncAt!)}</p>
            </div>
            <div>
              <p className="text-xs text-foreground-subtle">ACL completeness</p>
              <p className="text-sm font-medium capitalize">{DEFAULT_CONNECTION.aclCompleteness}</p>
            </div>
            <div>
              <p className="text-xs text-foreground-subtle">Warnings</p>
              <p className="text-sm font-medium">{DEFAULT_CONNECTION.warningCount}</p>
            </div>
          </CardBody>
        </Card>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          <SummaryCard label="Total Knowledge Items" value={summary.total} />
          <SummaryCard label="Current" value={summary.current} />
          <SummaryCard label="Restricted" value={summary.restricted} />
          <SummaryCard label="Archived" value={summary.archived} />
          <SummaryCard label="Updated Since Last Sync" value={summary.updatedSinceLastSync} />
          <SummaryCard label="Stale" value={summary.stale} />
          <SummaryCard label="Parse Failed" value={summary.parseFailed} />
          <SummaryCard label="Index Failed" value={summary.indexFailed} />
        </div>

        <Card>
          <CardHeader>
            <p className="text-sm font-semibold">Spaces you can see</p>
          </CardHeader>
          <CardBody className="space-y-2">
            {containers.length === 0 ? (
              <EmptyState
                icon={History}
                title="No Spaces are visible to this persona"
                description="Switch personas from the header to see how visibility changes."
              />
            ) : (
              containers.map((c) => (
                <div key={c.id} className="flex items-center justify-between rounded-md border border-border px-3 py-2">
                  <div>
                    <p className="text-sm font-medium">{c.name}</p>
                    <p className="text-xs text-foreground-subtle">{c.key}</p>
                  </div>
                  <p className="text-sm text-foreground-muted">{c.itemCount} items</p>
                </div>
              ))
            )}
          </CardBody>
        </Card>

        <Card>
          <CardHeader>
            <p className="text-sm font-semibold">Recent updates</p>
          </CardHeader>
          <CardBody className="space-y-2">
            {events.length === 0 ? (
              <EmptyState icon={History} title="No recent updates visible to this persona" />
            ) : (
              events.map((e) => (
                <div key={e.id} className="flex items-center justify-between text-sm">
                  <span className="text-foreground-muted">{e.itemTitle}</span>
                  <span className="text-xs text-foreground-subtle">{formatDate(e.detectedAt)}</span>
                </div>
              ))
            )}
          </CardBody>
        </Card>
      </div>
    </AppShell>
  );
}
