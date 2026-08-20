"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { AppShell } from "@/components/app-shell/app-shell";
import { Card, CardBody, CardHeader } from "@/components/shared/card";
import { Badge } from "@/components/shared/badge";
import { Button } from "@/components/shared/button";
import { EmptyState } from "@/components/shared/empty-state";
import { useActivePersona } from "@/stores/persona-store";
import { getVisibleContainer, listVisibleItems, recentChangeEvents } from "@/services/knowledge-service";
import { getPrincipal } from "@/mocks/fixtures/principals";
import { kindLabel } from "@/components/knowledge/item-badges";
import { formatDate } from "@/lib/format";
import { Boxes } from "lucide-react";

export default function SpaceDetailPage() {
  const params = useParams<{ spaceId: string }>();
  const persona = useActivePersona();
  const container = getVisibleContainer(persona, params.spaceId);

  if (!container) {
    return (
      <AppShell title="Space">
        <EmptyState icon={Boxes} title="This Space isn't visible to you" />
      </AppShell>
    );
  }

  const items = listVisibleItems(persona).filter((i) => i.containerId === container.id);
  const roots = items.filter((i) => !i.parentId).slice(0, 12);
  const labelCounts = new Map<string, number>();
  items.forEach((i) => i.labels.forEach((l) => labelCounts.set(l, (labelCounts.get(l) ?? 0) + 1)));
  const topLabels = Array.from(labelCounts.entries()).sort((a, b) => b[1] - a[1]).slice(0, 8);
  const owner = getPrincipal(container.ownerPrincipalId);
  const events = recentChangeEvents(persona, 50).filter((e) => e.containerKey === container.key).slice(0, 5);

  return (
    <AppShell title={container.name} description={`${container.key} · ${items.length} items visible to you`}>
      <div className="mb-4 flex justify-end">
        <Link href={`/knowledge/query?space=${container.id}`}>
          <Button variant="primary" size="sm">Ask Knowledge about this Space</Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          <Card>
            <CardHeader><p className="text-sm font-semibold">Hierarchy (top level)</p></CardHeader>
            <CardBody className="space-y-1">
              {roots.length === 0 ? (
                <p className="text-sm text-foreground-subtle">No root items visible.</p>
              ) : (
                roots.map((item) => (
                  <Link key={item.id} href={`/knowledge/items/${item.id}`} className="flex items-center justify-between rounded-md px-2 py-1.5 text-sm hover:bg-surface-muted">
                    <span>{item.title}</span>
                    <span className="text-xs text-foreground-subtle">{kindLabel(item.kind)}</span>
                  </Link>
                ))
              )}
            </CardBody>
          </Card>

          <Card>
            <CardHeader><p className="text-sm font-semibold">Recent updates</p></CardHeader>
            <CardBody className="space-y-2">
              {events.length === 0 ? (
                <p className="text-sm text-foreground-subtle">No recent updates.</p>
              ) : (
                events.map((e) => (
                  <div key={e.id} className="flex items-center justify-between text-sm">
                    <span>{e.itemTitle}</span>
                    <span className="text-xs text-foreground-subtle">{formatDate(e.detectedAt)}</span>
                  </div>
                ))
              )}
            </CardBody>
          </Card>
        </div>

        <div className="space-y-4">
          <Card>
            <CardHeader><p className="text-sm font-semibold">Owner</p></CardHeader>
            <CardBody className="text-sm">{owner.displayName}</CardBody>
          </Card>
          <Card>
            <CardHeader><p className="text-sm font-semibold">Top labels</p></CardHeader>
            <CardBody className="flex flex-wrap gap-1.5">
              {topLabels.length === 0 ? (
                <p className="text-sm text-foreground-subtle">No labels.</p>
              ) : (
                topLabels.map(([label, count]) => (
                  <Badge key={label} tone="neutral">{label} ({count})</Badge>
                ))
              )}
            </CardBody>
          </Card>
          <Card>
            <CardHeader><p className="text-sm font-semibold">Permission summary</p></CardHeader>
            <CardBody className="text-sm text-foreground-muted">
              {container.restrictedByDefault
                ? "This Space is restricted by default. Only administrators and confirmed Security Reviewers can see its content."
                : "Visible to all employees with confirmed identity, subject to item-level restrictions."}
            </CardBody>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}
