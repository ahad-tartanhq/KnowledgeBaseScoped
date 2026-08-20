"use client";

import { useState } from "react";
import { AppShell } from "@/components/app-shell/app-shell";
import { Card, CardBody, CardHeader } from "@/components/shared/card";
import { Badge } from "@/components/shared/badge";
import { MODEL_CATALOG } from "@/domain/knowledge/queries/model-catalog";
import { MODEL_DETAILS } from "@/mocks/fixtures/architecture";
import { cn } from "@/lib/cn";

const GROUP_LABELS: Record<string, string> = { core: "Core Knowledge", metadata: "Metadata", governance: "Governance", retrieval: "Search and Lifecycle" };

export default function DataModelExplorerPage() {
  const [selected, setSelected] = useState(MODEL_CATALOG[2].id);
  const model = MODEL_CATALOG.find((m) => m.id === selected)!;
  const detail = MODEL_DETAILS[selected];

  return (
    <AppShell title="Data Model Explorer" description="The canonical Tartan Knowledge schema that every provider maps into.">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          {(["core", "metadata", "governance", "retrieval"] as const).map((group) => (
            <div key={group}>
              <p className="mb-2 text-sm font-semibold">{GROUP_LABELS[group]}</p>
              <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
                {MODEL_CATALOG.filter((m) => m.group === group).map((m) => (
                  <button
                    key={m.id}
                    onClick={() => setSelected(m.id)}
                    className={cn(
                      "rounded-md border px-2.5 py-2 text-left text-xs font-medium",
                      selected === m.id ? "border-brand-500 bg-brand-50 text-brand-700" : "border-border text-foreground-muted hover:border-border-strong",
                    )}
                  >
                    {m.name}
                    {m.mandatory && <span className="ml-1 text-foreground-subtle">*</span>}
                  </button>
                ))}
              </div>
            </div>
          ))}

          <Card>
            <CardHeader><p className="text-sm font-semibold">Relationship map</p></CardHeader>
            <CardBody>
              <pre className="overflow-x-auto whitespace-pre text-xs leading-6 text-foreground-muted">
{`Source Workspace
    ↓
Container
    ↓
Knowledge Item
    ├── Revision
    │     └── Rendition
    ├── Asset
    ├── Comment
    ├── Task
    ├── Label Assignment
    ├── Property
    ├── Permission Grant
    ├── Classification
    ├── Hierarchy Edge
    └── Chunk
          └── Citation`}
              </pre>
            </CardBody>
          </Card>
        </div>

        <div>
          <Card>
            <CardHeader>
              <p className="text-sm font-semibold">{model.name}</p>
              {model.mandatory && <Badge tone="brand">Mandatory</Badge>}
            </CardHeader>
            <CardBody className="space-y-3 text-sm">
              <p className="text-foreground-muted">{detail.purpose}</p>
              <div>
                <p className="mb-1 text-xs font-medium text-foreground-subtle">Key fields</p>
                <div className="flex flex-wrap gap-1">
                  {detail.keyFields.map((f) => <Badge key={f} tone="neutral">{f}</Badge>)}
                </div>
              </div>
              <div>
                <p className="mb-1 text-xs font-medium text-foreground-subtle">Relationships</p>
                <ul className="space-y-0.5 text-foreground-muted">
                  {detail.relationships.map((r) => <li key={r}>· {r}</li>)}
                </ul>
              </div>
              <div>
                <p className="mb-1 text-xs font-medium text-foreground-subtle">Example record</p>
                <pre className="overflow-x-auto rounded-md bg-surface-muted p-2 text-xs">{detail.example}</pre>
              </div>
              {model.dependsOn && (
                <div>
                  <p className="mb-1 text-xs font-medium text-foreground-subtle">Depends on</p>
                  <div className="flex flex-wrap gap-1">
                    {model.dependsOn.map((d) => <Badge key={d} tone="warning">{d}</Badge>)}
                  </div>
                </div>
              )}
            </CardBody>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}
