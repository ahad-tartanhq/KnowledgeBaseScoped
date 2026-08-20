"use client";

import Link from "next/link";
import { AppShell } from "@/components/app-shell/app-shell";
import { Card, CardBody, CardHeader } from "@/components/shared/card";
import { Badge } from "@/components/shared/badge";
import { EmptyState } from "@/components/shared/empty-state";
import { useActionsStore } from "@/stores/actions-store";
import { useConnectionsStore } from "@/stores/connections-store";
import { ACTION_CATALOGUE } from "@/domain/knowledge/actions/catalogue";
import { ACTION_STATE_TONE } from "@/domain/knowledge/enums";
import { formatDateTime } from "@/lib/format";
import { Lock, ListChecks } from "lucide-react";

const RISK_LABELS = { low: "Low Risk", moderate: "Moderate Risk", high: "High Risk" } as const;

export default function ActionsPage() {
  const jobs = useActionsStore((s) => s.jobs);
  const connection = useConnectionsStore((s) => s.connections[0]);

  return (
    <AppShell title="Actions" description="Controlled source actions, separate from read synchronisation. Disabled by default.">
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <p className="text-sm font-semibold">Action plane status</p>
          </CardHeader>
          <CardBody className="flex items-center justify-between text-sm">
            <span className="text-foreground-muted">
              {connection?.actionConfiguration.enabled
                ? `Enabled — ${connection.actionConfiguration.enabledLowRiskActions.length} low-risk actions active`
                : "Actions are disabled for this connection."}
            </span>
            <Badge tone={connection?.actionConfiguration.enabled ? "success" : "neutral"}>
              {connection?.actionConfiguration.enabled ? "Enabled" : "Disabled"}
            </Badge>
          </CardBody>
        </Card>

        {(["low", "moderate", "high"] as const).map((risk) => (
          <div key={risk}>
            <p className="mb-2 text-sm font-semibold">{RISK_LABELS[risk]}</p>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {ACTION_CATALOGUE.filter((a) => a.risk === risk).map((a) => {
                const enabled = risk === "low" && connection?.actionConfiguration.enabledLowRiskActions.includes(a.id);
                return (
                  <div key={a.id} className="rounded-md border border-border p-3 text-sm">
                    <div className="flex items-center justify-between">
                      <span className="font-medium">{a.name}</span>
                      {risk === "high" ? (
                        <Badge tone="neutral"><Lock className="h-3 w-3" aria-hidden /> Locked</Badge>
                      ) : (
                        <Badge tone={enabled ? "success" : "neutral"}>{enabled ? "Enabled" : "Disabled"}</Badge>
                      )}
                    </div>
                    <p className="mt-1 text-xs text-foreground-subtle">{a.description}</p>
                    {risk === "high" && <p className="mt-1 text-xs text-danger-600">Requires security review</p>}
                  </div>
                );
              })}
            </div>
          </div>
        ))}

        <div>
          <p className="mb-2 text-sm font-semibold">Action jobs</p>
          {jobs.length === 0 ? (
            <EmptyState icon={ListChecks} title="No action jobs yet" description="Actions taken from Knowledge item detail pages will appear here with a full audit trail." />
          ) : (
            <div className="space-y-2">
              {jobs.map((job) => (
                <Link key={job.id} href={`/actions/${job.id}`} className="focus-ring block rounded-md border border-border p-3 text-sm hover:border-border-strong">
                  <div className="flex items-center justify-between">
                    <span className="font-medium">{job.actionType.replace(/_/g, " ")} — {job.targetTitle}</span>
                    <Badge tone={ACTION_STATE_TONE[job.state]}>{job.state.replace(/_/g, " ")}</Badge>
                  </div>
                  <p className="mt-1 text-xs text-foreground-subtle">
                    Requested {formatDateTime(job.requestedAt)} · attempt {job.attemptCount}
                  </p>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </AppShell>
  );
}
