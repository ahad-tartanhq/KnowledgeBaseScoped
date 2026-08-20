"use client";

import { AppShell } from "@/components/app-shell/app-shell";
import { Card, CardBody, CardHeader } from "@/components/shared/card";
import { Button } from "@/components/shared/button";
import { PERSONA_LIST } from "@/domain/knowledge/permissions/personas";
import { useOnboardingStore } from "@/stores/onboarding-store";
import { useConnectionsStore } from "@/stores/connections-store";
import { useActionsStore } from "@/stores/actions-store";
import { useKnowledgeMutationsStore } from "@/stores/knowledge-mutations-store";
import { useQueryHistoryStore } from "@/stores/query-history-store";
import { useDemoStore } from "@/stores/demo-store";
import { RotateCcw } from "lucide-react";

export default function PrototypeGuidePage() {
  const resetOnboarding = useOnboardingStore((s) => s.reset);
  const resetConnections = useConnectionsStore((s) => s.resetToSeed);
  const resetActions = useActionsStore((s) => s.reset);
  const resetMutations = useKnowledgeMutationsStore((s) => s.reset);
  const clearQueryHistory = useQueryHistoryStore((s) => s.clear);
  const resetDemo = useDemoStore((s) => s.resetDemo);

  function resetAll() {
    resetOnboarding();
    resetConnections();
    resetActions();
    resetMutations();
    clearQueryHistory();
    resetDemo();
  }

  return (
    <AppShell title="Prototype Guide" description="What this prototype covers, and how to explore it.">
      <div className="space-y-4">
        <Card>
          <CardHeader><p className="text-sm font-semibold">What this prototype covers</p></CardHeader>
          <CardBody className="text-sm text-foreground-muted">
            A functional prototype of the HyperSync Knowledge Base category, with Confluence Cloud as the first
            connector. It covers the full connection-creation journey, a permission-filtered Knowledge Directory
            and item detail experience, an AI-style Ask Knowledge query flow with grounded citations, a separate
            Actions and audit plane, and four architecture explorer screens under Settings.
          </CardBody>
        </Card>

        <Card>
          <CardHeader><p className="text-sm font-semibold">Personas</p></CardHeader>
          <CardBody className="space-y-2 text-sm">
            {PERSONA_LIST.map((p) => (
              <div key={p.id} className="flex items-center justify-between">
                <span className="font-medium">{p.name}</span>
                <span className="text-foreground-subtle">{p.role}</span>
              </div>
            ))}
            <p className="text-xs text-foreground-subtle">Switch personas from the header to see how visibility, counts, and query answers change.</p>
          </CardBody>
        </Card>

        <Card>
          <CardHeader><p className="text-sm font-semibold">Connecting Confluence</p></CardHeader>
          <CardBody className="space-y-3 text-sm">
            <p className="text-foreground-muted">
              The connection flow uses OAuth 2.0 (3LO) only, matching the Confluence Cloud connector spec.
              Approving the mock consent screen always succeeds unless the &quot;Authentication failure&quot; demo
              flag is on, which simulates a missing scope.
            </p>
          </CardBody>
        </Card>

        <Card>
          <CardHeader><p className="text-sm font-semibold">Seeded Ask Knowledge questions</p></CardHeader>
          <CardBody className="text-sm text-foreground-muted">
            <ul className="space-y-1">
              <li>What is our refund policy for annual subscriptions?</li>
              <li>Summarise the employee onboarding process.</li>
              <li>Which pages describe SOC 2 access controls?</li>
              <li>What changed in the travel policy?</li>
              <li>Which policies have not been updated in the last year?</li>
              <li>Find the payment gateway incident runbook.</li>
              <li>Show open tasks in the Operations space.</li>
              <li>Which documentation is owned by former employees?</li>
            </ul>
          </CardBody>
        </Card>

        <Card>
          <CardHeader><p className="text-sm font-semibold">Triggering error scenarios</p></CardHeader>
          <CardBody className="text-sm text-foreground-muted">
            Open the demo controls icon in the header (next to notifications) to toggle rate limiting, parse
            failures, reauthorisation, version conflicts, and other scenario flags used across onboarding, sync,
            and Ask Knowledge.
          </CardBody>
        </Card>

        <Card>
          <CardHeader><p className="text-sm font-semibold">Known prototype-only limitations</p></CardHeader>
          <CardBody className="text-sm text-foreground-muted">
            No live Atlassian integration or OAuth validation occurs — all authentication, discovery, and sync are
            simulated against seeded fixtures. State persists to browser local storage only, per browser.
          </CardBody>
        </Card>

        <Card>
          <CardHeader><p className="text-sm font-semibold">Reset demo data</p></CardHeader>
          <CardBody className="flex items-center justify-between text-sm">
            <span className="text-foreground-muted">Clears onboarding drafts, created connections, action jobs, mutations, and query history.</span>
            <Button variant="secondary" onClick={resetAll}><RotateCcw className="h-3.5 w-3.5" aria-hidden /> Reset all demo data</Button>
          </CardBody>
        </Card>
      </div>
    </AppShell>
  );
}
