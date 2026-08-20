"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { AppShell } from "@/components/app-shell/app-shell";
import { Card, CardBody, CardHeader } from "@/components/shared/card";
import { Badge } from "@/components/shared/badge";
import { EmptyState } from "@/components/shared/empty-state";
import { useActionsStore } from "@/stores/actions-store";
import { getPrincipal } from "@/mocks/fixtures/principals";
import { ACTION_STATE_TONE } from "@/domain/knowledge/enums";
import { formatDateTime } from "@/lib/format";
import { FileX } from "lucide-react";

export default function ActionDetailPage() {
  const params = useParams<{ actionId: string }>();
  const job = useActionsStore((s) => s.jobs.find((j) => j.id === params.actionId));
  const attempts = useActionsStore((s) => s.attempts.filter((a) => a.actionJobId === params.actionId));
  const audits = useActionsStore((s) => s.audits.filter((a) => a.actionJobId === params.actionId));

  if (!job) {
    return (
      <AppShell title="Action job">
        <EmptyState icon={FileX} title="This action job doesn't exist in this demo session" action={<Link href="/actions" className="text-sm text-brand-600 hover:underline">Back to Actions</Link>} />
      </AppShell>
    );
  }

  return (
    <AppShell title={job.actionType.replace(/_/g, " ")} description={`Target: ${job.targetTitle}`}>
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <Badge tone={ACTION_STATE_TONE[job.state]}>{job.state.replace(/_/g, " ")}</Badge>
          <Badge tone={job.risk === "high" ? "danger" : job.risk === "moderate" ? "warning" : "neutral"}>{job.risk} risk</Badge>
        </div>

        <Card>
          <CardHeader><p className="text-sm font-semibold">Request</p></CardHeader>
          <CardBody className="grid grid-cols-2 gap-3 text-sm sm:grid-cols-3">
            <Field label="Requested by" value={getPrincipal(job.requestedByPrincipalId).displayName} />
            <Field label="Requested at" value={formatDateTime(job.requestedAt)} />
            <Field label="Required permission" value={job.requiredPermission} />
            <Field label="Provider operation check" value={job.providerOperationCheck} />
            <Field label="Approval state" value={job.approvalState.replace(/_/g, " ")} />
            <Field label="Idempotency key" value={job.idempotencyKey} />
            {job.expectedRevision !== null && <Field label="Expected revision" value={String(job.expectedRevision)} />}
          </CardBody>
        </Card>

        {(job.beforeState || job.afterState) && (
          <Card>
            <CardHeader><p className="text-sm font-semibold">Before / after</p></CardHeader>
            <CardBody className="grid grid-cols-2 gap-3 text-sm">
              <Field label="Before" value={job.beforeState ?? "—"} />
              <Field label="After" value={job.afterState ?? "—"} />
            </CardBody>
          </Card>
        )}

        <Card>
          <CardHeader><p className="text-sm font-semibold">Attempts</p></CardHeader>
          <CardBody className="space-y-2">
            {attempts.length === 0 ? (
              <p className="text-sm text-foreground-subtle">No attempts recorded.</p>
            ) : (
              attempts.map((a) => (
                <div key={a.id} className="flex items-center justify-between text-sm">
                  <span>{a.detail}</span>
                  <Badge tone={a.outcome === "success" ? "success" : a.outcome === "conflict" ? "warning" : "danger"}>{a.outcome}</Badge>
                </div>
              ))
            )}
          </CardBody>
        </Card>

        <Card>
          <CardHeader><p className="text-sm font-semibold">Audit timeline</p></CardHeader>
          <CardBody className="space-y-2">
            {audits.map((a) => (
              <div key={a.id} className="flex items-center justify-between text-sm">
                <span className="text-foreground-muted">{a.event}</span>
                <span className="text-xs text-foreground-subtle">{formatDateTime(a.timestamp)}</span>
              </div>
            ))}
          </CardBody>
        </Card>

        <Link href={`/knowledge/items/${job.targetItemId}`} className="text-sm text-brand-600 hover:underline">
          View target Knowledge Item
        </Link>
      </div>
    </AppShell>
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
