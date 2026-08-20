"use client";

import Link from "next/link";
import { AppShell } from "@/components/app-shell/app-shell";
import { Card, CardBody } from "@/components/shared/card";
import { Badge } from "@/components/shared/badge";
import { EmptyState } from "@/components/shared/empty-state";
import { useActivePersona } from "@/stores/persona-store";
import { listVisibleContainers } from "@/services/knowledge-service";
import { formatDate } from "@/lib/format";
import { Boxes } from "lucide-react";

export default function SpacesPage() {
  const persona = useActivePersona();
  const containers = listVisibleContainers(persona);

  return (
    <AppShell title="Spaces" description="Confluence Spaces synchronised into HyperSync, scoped to what you can see.">
      {containers.length === 0 ? (
        <EmptyState icon={Boxes} title="No Spaces are visible to this persona" />
      ) : (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {containers.map((c) => (
            <Link key={c.id} href={`/knowledge/spaces/${c.id}`} className="focus-ring block">
              <Card className="h-full hover:border-border-strong">
                <CardBody className="space-y-2">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold">{c.name}</p>
                    {c.restrictedByDefault && <Badge tone="warning">Restricted by default</Badge>}
                  </div>
                  <p className="text-xs text-foreground-subtle">{c.key}</p>
                  <p className="text-sm text-foreground-muted">{c.description}</p>
                  <div className="flex items-center justify-between text-xs text-foreground-subtle">
                    <span>{c.itemCount} items · {c.restrictedItemCount} restricted</span>
                    <span>Active {formatDate(c.lastActivityAt)}</span>
                  </div>
                </CardBody>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </AppShell>
  );
}
