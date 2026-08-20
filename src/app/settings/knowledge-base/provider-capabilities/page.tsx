"use client";

import { AppShell } from "@/components/app-shell/app-shell";
import { Card, CardBody, CardHeader } from "@/components/shared/card";
import { Badge } from "@/components/shared/badge";
import { CAPABILITY_MANIFEST } from "@/mocks/fixtures/architecture";
import { Lock } from "lucide-react";

const FIDELITY_LABEL = { full: "Full content", metadata_only: "Metadata only", provider_dependent: "Provider dependent" } as const;
const FIDELITY_TONE = { full: "success", metadata_only: "neutral", provider_dependent: "warning" } as const;

const LIMITATIONS = [
  "Pagination uses cursors; there is no offset-based paging.",
  "Version comparison combined with reconciliation is the only way to detect all changes — there is no universal deletion feed.",
  "Complete item-level ACL reconstruction is unavailable; access evidence is Space-level plus partial item overrides.",
  "Group membership resolution is unavailable for most groups.",
  "Modern content types (folders, databases, whiteboards, Smart Links) may be metadata only.",
];

export default function ProviderCapabilitiesPage() {
  return (
    <AppShell title="Provider Capability Manifest" description="What the Confluence connector can read and write today, by object type.">
      <div className="space-y-4">
        {CAPABILITY_MANIFEST.map((entry) => (
          <Card key={entry.object}>
            <CardHeader>
              <p className="text-sm font-semibold">{entry.object}</p>
              <Badge tone={FIDELITY_TONE[entry.fidelity]}>{FIDELITY_LABEL[entry.fidelity]}</Badge>
            </CardHeader>
            <CardBody className="space-y-2">
              <div>
                <p className="mb-1 text-xs font-medium text-foreground-subtle">Available today</p>
                <div className="flex flex-wrap gap-1.5">
                  {entry.capabilities.map((c) => <Badge key={c} tone="neutral">{c}</Badge>)}
                </div>
              </div>
              <div>
                <p className="mb-1 text-xs font-medium text-foreground-subtle">Future writes (locked)</p>
                <div className="flex flex-wrap gap-1.5">
                  {entry.futureWrites.map((c) => (
                    <Badge key={c} tone="danger"><Lock className="h-3 w-3" aria-hidden /> {c}</Badge>
                  ))}
                </div>
              </div>
            </CardBody>
          </Card>
        ))}

        <Card>
          <CardHeader><p className="text-sm font-semibold">Provider-wide limitations</p></CardHeader>
          <CardBody>
            <ul className="space-y-1.5 text-sm text-foreground-muted">
              {LIMITATIONS.map((l) => <li key={l}>· {l}</li>)}
            </ul>
          </CardBody>
        </Card>
      </div>
    </AppShell>
  );
}
