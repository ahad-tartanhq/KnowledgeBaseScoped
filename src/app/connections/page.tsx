"use client";

import Link from "next/link";
import { AppShell } from "@/components/app-shell/app-shell";
import { Card, CardBody, CardHeader } from "@/components/shared/card";
import { Badge } from "@/components/shared/badge";
import { Button } from "@/components/shared/button";
import { useConnectionsStore } from "@/stores/connections-store";
import { CONNECTION_STATUS_LABELS, CONNECTION_STATUS_TONE } from "@/domain/knowledge/enums";
import { formatDateTime } from "@/lib/format";
import { EmptyState } from "@/components/shared/empty-state";
import { Plug } from "lucide-react";

export default function ConnectionsPage() {
  const connections = useConnectionsStore((s) => s.connections);

  return (
    <AppShell title="Connections" description="Enterprise system connectors, including the Knowledge Base category.">
      <div className="mb-4 flex justify-end">
        <Link href="/connections/new">
          <Button variant="primary">Add connection</Button>
        </Link>
      </div>

      {connections.length === 0 ? (
        <EmptyState icon={Plug} title="No connections yet" description="Add a Knowledge Base connection to get started." />
      ) : (
        <div className="space-y-3">
          {connections.map((c) => (
            <Card key={c.id}>
              <CardHeader>
                <div>
                  <Link href={`/connections/${c.id}`} className="text-sm font-semibold hover:underline">
                    {c.siteName}
                  </Link>
                  <p className="text-xs text-foreground-subtle">
                    {c.corporateName} · Confluence · {c.connectedPrincipalEmail}
                  </p>
                </div>
                <Badge tone={CONNECTION_STATUS_TONE[c.status]}>{CONNECTION_STATUS_LABELS[c.status]}</Badge>
              </CardHeader>
              <CardBody className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                <Field label="Items" value={c.itemCount.toString()} />
                <Field label="Last sync" value={c.lastSyncAt ? formatDateTime(c.lastSyncAt) : "—"} />
                <Field label="Next sync" value={c.nextSyncAt ? formatDateTime(c.nextSyncAt) : "—"} />
                <Field label="ACL completeness" value={c.aclCompleteness} />
              </CardBody>
            </Card>
          ))}
        </div>
      )}
    </AppShell>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs text-foreground-subtle">{label}</p>
      <p className="text-sm font-medium capitalize">{value}</p>
    </div>
  );
}
