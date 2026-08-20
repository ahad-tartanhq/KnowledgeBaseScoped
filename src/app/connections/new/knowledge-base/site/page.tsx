"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { WizardShell } from "@/components/onboarding/wizard-shell";
import { useOnboardingStore } from "@/stores/onboarding-store";
import { WORKSPACES } from "@/mocks/fixtures/workspaces";
import { Button } from "@/components/shared/button";
import { Badge } from "@/components/shared/badge";
import { cn } from "@/lib/cn";
import { Check, Loader2, RefreshCw } from "lucide-react";

const DISCOVERY_STEPS = [
  "Validating credentials",
  "Retrieving accessible resources",
  "Detecting Confluence sites",
  "Checking permissions",
];

export default function SiteStepPage() {
  const router = useRouter();
  const { draft, update } = useOnboardingStore();
  const [stepIdx, setStepIdx] = useState(0);
  const discovering = stepIdx < DISCOVERY_STEPS.length;

  useEffect(() => {
    if (!discovering) return;
    const t = setTimeout(() => setStepIdx((i) => i + 1), 500);
    return () => clearTimeout(t);
  }, [discovering, stepIdx]);

  function refresh() {
    setStepIdx(0);
  }

  return (
    <WizardShell
      title="Select a Confluence site"
      description="HyperSync discovered the sites accessible to the connected identity."
      backHref="/connections/new/knowledge-base/auth"
      onContinue={() => router.push("/connections/new/knowledge-base/discovery")}
      continueDisabled={!draft.selectedSiteId}
    >
      {discovering ? (
        <div className="space-y-2 rounded-lg border border-border bg-surface-muted p-4">
          {DISCOVERY_STEPS.map((step, idx) => (
            <div key={step} className="flex items-center gap-2 text-sm">
              {idx < stepIdx ? (
                <Check className="h-4 w-4 text-success-600" aria-hidden />
              ) : idx === stepIdx ? (
                <Loader2 className="h-4 w-4 animate-spin text-brand-500" aria-hidden />
              ) : (
                <span className="h-4 w-4 rounded-full border border-border-strong" />
              )}
              <span className={idx <= stepIdx ? "text-foreground" : "text-foreground-subtle"}>{step}</span>
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-3">
          <div className="flex justify-end">
            <Button variant="ghost" size="sm" onClick={refresh}>
              <RefreshCw className="h-3.5 w-3.5" aria-hidden /> Refresh sites
            </Button>
          </div>
          {WORKSPACES.map((site) => {
            const selectable = site.status === "available";
            const selected = draft.selectedSiteId === site.id;
            return (
              <button
                key={site.id}
                type="button"
                disabled={!selectable}
                onClick={() => selectable && update({ selectedSiteId: site.id })}
                className={cn(
                  "focus-ring flex w-full items-center justify-between rounded-lg border p-4 text-left",
                  selected ? "border-brand-500 ring-1 ring-brand-500" : "border-border",
                  !selectable && "cursor-not-allowed opacity-60",
                )}
              >
                <div>
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-semibold">{site.name}</p>
                    {site.previouslyConnected && <Badge tone="info">Previously connected</Badge>}
                    {!selectable && <Badge tone="danger">Access expired</Badge>}
                  </div>
                  <p className="mt-0.5 text-xs text-foreground-subtle">{site.url}</p>
                  <p className="mt-1 text-xs text-foreground-muted">
                    Cloud ID {site.cloudId} · {site.visibleContainerCount} visible Spaces
                  </p>
                </div>
                {selected && <Check className="h-5 w-5 text-brand-500" aria-hidden />}
              </button>
            );
          })}
        </div>
      )}
    </WizardShell>
  );
}
