"use client";

import { useState } from "react";
import { AppShell } from "@/components/app-shell/app-shell";
import { Card, CardBody } from "@/components/shared/card";
import { Badge } from "@/components/shared/badge";
import { Button } from "@/components/shared/button";
import { EmptyState } from "@/components/shared/empty-state";
import { useConnectionsStore } from "@/stores/connections-store";
import { SYNC_RUNS } from "@/mocks/fixtures/connections";
import { SYNC_STATUS_LABELS, CONNECTION_STATUS_LABELS, CONNECTION_STATUS_TONE } from "@/domain/knowledge/enums";
import { formatDateTime } from "@/lib/format";
import { Activity as ActivityIcon, X } from "lucide-react";
import type { KnowledgeSyncRun } from "@/domain/knowledge/models";

export default function ActivityPage() {
  const connections = useConnectionsStore((s) => s.connections);
  const [selectedRun, setSelectedRun] = useState<KnowledgeSyncRun | null>(null);

  return (
    <AppShell title="Activity" description="Sync runs, connection health, and observability across every Knowledge Base connection.">
      <div className="space-y-6">
        <div>
          <p className="mb-2 text-sm font-semibold">Connection health</p>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {connections.map((c) => (
              <Card key={c.id}>
                <CardBody className="space-y-1 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="font-medium">{c.siteName}</span>
                    <Badge tone={CONNECTION_STATUS_TONE[c.status]}>{CONNECTION_STATUS_LABELS[c.status]}</Badge>
                  </div>
                  <p className="text-xs text-foreground-subtle">
                    Consecutive failures: {c.consecutiveFailures} · Warnings: {c.warningCount} · ACL: {c.aclCompleteness}
                  </p>
                </CardBody>
              </Card>
            ))}
          </div>
        </div>

        <div>
          <p className="mb-2 text-sm font-semibold">Sync runs</p>
          {SYNC_RUNS.length === 0 ? (
            <EmptyState icon={ActivityIcon} title="No sync runs yet" />
          ) : (
            <div className="overflow-x-auto rounded-lg border border-border">
              <table className="w-full text-left text-sm">
                <thead className="bg-surface-muted text-xs text-foreground-subtle">
                  <tr>
                    <th className="px-4 py-2 font-medium">Type</th>
                    <th className="px-4 py-2 font-medium">Started</th>
                    <th className="px-4 py-2 font-medium">Status</th>
                    <th className="px-4 py-2 font-medium">Discovered</th>
                    <th className="px-4 py-2 font-medium">Updated</th>
                    <th className="px-4 py-2 font-medium">Indexed</th>
                    <th className="px-4 py-2 font-medium">Warnings</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {SYNC_RUNS.map((r) => (
                    <tr key={r.id} className="cursor-pointer hover:bg-surface-muted" onClick={() => setSelectedRun(r)}>
                      <td className="px-4 py-2 font-medium capitalize">{r.type}</td>
                      <td className="px-4 py-2 text-foreground-muted">{formatDateTime(r.startedAt)}</td>
                      <td className="px-4 py-2"><Badge tone={r.status === "completed" ? "success" : "warning"}>{SYNC_STATUS_LABELS[r.status]}</Badge></td>
                      <td className="px-4 py-2 text-foreground-muted">{r.discoveredCount}</td>
                      <td className="px-4 py-2 text-foreground-muted">{r.updatedCount}</td>
                      <td className="px-4 py-2 text-foreground-muted">{r.indexedCount}</td>
                      <td className="px-4 py-2 text-foreground-muted">{r.warningCount}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {selectedRun && (
        <div className="fixed inset-0 z-30 flex justify-end bg-black/40" role="dialog" aria-modal="true">
          <div className="h-full w-full max-w-lg overflow-y-auto bg-surface p-5 shadow-lg">
            <div className="mb-4 flex items-center justify-between">
              <p className="text-sm font-semibold capitalize">{selectedRun.type} sync run</p>
              <button onClick={() => setSelectedRun(null)} className="focus-ring rounded p-1 hover:bg-surface-muted">
                <X className="h-4 w-4" aria-hidden />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <Field label="Started" value={formatDateTime(selectedRun.startedAt)} />
              <Field label="Finished" value={selectedRun.finishedAt ? formatDateTime(selectedRun.finishedAt) : "In progress"} />
              <Field label="Trigger" value={selectedRun.triggerSource} />
              <Field label="Configuration" value={selectedRun.configurationVersion} />
              <Field label="Discovered" value={String(selectedRun.discoveredCount)} />
              <Field label="Created" value={String(selectedRun.createdCount)} />
              <Field label="Updated" value={String(selectedRun.updatedCount)} />
              <Field label="Unchanged" value={String(selectedRun.unchangedCount)} />
              <Field label="Inaccessible" value={String(selectedRun.inaccessibleCount)} />
              <Field label="Failed" value={String(selectedRun.failedCount)} />
              <Field label="Indexed" value={String(selectedRun.indexedCount)} />
              <Field label="Warnings" value={String(selectedRun.warningCount)} />
            </div>
            {selectedRun.failedCount > 0 && (
              <div className="mt-4 rounded-md border border-border p-3 text-sm">
                <p className="mb-2 font-medium">Failed objects</p>
                <div className="flex items-center justify-between">
                  <span className="text-foreground-muted">Legacy Migration Notes — extraction failed (malformed storage-format markup)</span>
                  <Button variant="secondary" size="sm">Retry</Button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </AppShell>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs text-foreground-subtle">{label}</p>
      <p className="font-medium">{value}</p>
    </div>
  );
}
