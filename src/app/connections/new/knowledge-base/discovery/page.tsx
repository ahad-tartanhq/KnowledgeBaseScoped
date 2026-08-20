"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { WizardShell } from "@/components/onboarding/wizard-shell";
import { Check, Loader2, RotateCcw } from "lucide-react";
import { Button } from "@/components/shared/button";

const STAGES = [
  { label: "Loading Folders (Spaces)", records: 6 },
  { label: "Loading Articles (Pages)", records: 241 },
  { label: "Loading Attachments", records: 12 },
  { label: "Loading Users and Groups", records: 34 },
  { label: "Estimating sync volume", records: 293 },
];

export default function DiscoveryStepPage() {
  const router = useRouter();
  const [idx, setIdx] = useState(0);
  const [failedOnce, setFailedOnce] = useState(false);
  const done = idx >= STAGES.length;
  const failed = idx === 3 && !failedOnce && !done;

  useEffect(() => {
    if (done || failed) return;
    const t = setTimeout(() => setIdx((i) => i + 1), 450);
    return () => clearTimeout(t);
  }, [idx, done, failed]);

  function retry() {
    setFailedOnce(true);
    setIdx((i) => i + 1);
  }

  return (
    <WizardShell
      title="Discovering Confluence metadata"
      description="HyperSync is inventorying Folders, Articles, Attachments, Users, and Groups before you configure scope."
      backHref="/connections/new/knowledge-base/site"
      onContinue={() => router.push("/connections/new/knowledge-base/scope")}
      continueDisabled={!done}
      continueLabel={done ? "Continue" : "Discovering..."}
    >
      <div className="space-y-2 rounded-lg border border-border bg-surface-muted p-4">
        {STAGES.map((stage, i) => (
          <div key={stage.label} className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2">
              {i < idx ? (
                <Check className="h-4 w-4 text-success-600" aria-hidden />
              ) : i === idx && !failed ? (
                <Loader2 className="h-4 w-4 animate-spin text-brand-500" aria-hidden />
              ) : i === idx && failed ? (
                <span className="h-4 w-4 rounded-full bg-warning-600" />
              ) : (
                <span className="h-4 w-4 rounded-full border border-border-strong" />
              )}
              <span className={i <= idx ? "text-foreground" : "text-foreground-subtle"}>{stage.label}</span>
            </div>
            {i < idx && <span className="text-xs text-foreground-subtle">{stage.records} found</span>}
          </div>
        ))}
      </div>

      {failed && (
        <div className="mt-3 flex items-center justify-between rounded-md bg-warning-50 px-3 py-2 text-sm text-warning-700">
          <span>Non-blocking warning: group member lookup timed out for one group. Retry, or continue without it.</span>
          <Button variant="secondary" size="sm" onClick={retry}>
            <RotateCcw className="h-3.5 w-3.5" aria-hidden /> Retry
          </Button>
        </div>
      )}

      <details className="mt-4 rounded-md border border-border px-3 py-2 text-sm">
        <summary className="cursor-pointer font-medium">Technical details</summary>
        <dl className="mt-2 grid grid-cols-2 gap-2 text-xs text-foreground-muted">
          <dt>API endpoints</dt>
          <dd>/wiki/api/v2/spaces, /wiki/api/v2/pages, /wiki/api/v2/attachments, /wiki/rest/api/group</dd>
          <dt>Pagination</dt>
          <dd>Cursor-based (Link header / _links.next)</dd>
          <dt>Rate-limit state</dt>
          <dd>Nominal</dd>
          <dt>Elapsed time</dt>
          <dd>{Math.min(idx, STAGES.length) * 0.45 | 0}.{(idx % 2) * 5}s</dd>
        </dl>
      </details>
    </WizardShell>
  );
}
