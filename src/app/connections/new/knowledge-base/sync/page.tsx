"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { WizardShell } from "@/components/onboarding/wizard-shell";
import { useOnboardingStore } from "@/stores/onboarding-store";
import { useConnectionsStore } from "@/stores/connections-store";
import { useDemoStore } from "@/stores/demo-store";
import { Button } from "@/components/shared/button";
import { Check, Loader2, AlertTriangle } from "lucide-react";

const STAGES = [
  "Validating authentication",
  "Discovering Folders (Spaces)",
  "Loading Articles (Pages)",
  "Loading Attachments",
  "Resolving Users and Groups",
  "Applying permissions",
  "Indexing",
  "Verifying counts",
  "Completing connection",
];

export default function SyncStepPage() {
  const router = useRouter();
  const { draft, reset } = useOnboardingStore();
  const updateConnection = useConnectionsStore((s) => s.updateConnection);
  const demoFlags = useDemoStore((s) => s.flags);
  const [idx, setIdx] = useState(0);
  const done = idx >= STAGES.length;
  const partialAvailable = idx >= 3;

  useEffect(() => {
    if (done) return;
    const t = setTimeout(() => setIdx((i) => i + 1), 420);
    return () => clearTimeout(t);
  }, [idx, done]);

  useEffect(() => {
    if (done && draft.connectionId) {
      const now = new Date().toISOString();
      updateConnection(draft.connectionId, {
        status: demoFlags.partialSync ? "degraded" : "active",
        lastSyncAt: now,
        nextSyncAt: new Date(Date.now() + 1000 * 60 * 60 * 24).toISOString(),
        itemCount: 241,
        restrictedItemCount: 40,
        metadataOnlyItemCount: 3,
        warningCount: demoFlags.partialSync ? 8 : 4,
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [done]);

  const discovered = Math.min(241, Math.round((idx / STAGES.length) * 241));
  const hydrated = Math.min(discovered, Math.round((Math.max(0, idx - 2) / STAGES.length) * 241));
  const indexed = Math.min(hydrated, Math.round((Math.max(0, idx - 5) / STAGES.length) * 237));

  return (
    <WizardShell title="Initial synchronisation" description="HyperSync is syncing Acme's Confluence knowledge for the first time." hideFooter>
      <div className="space-y-6">
        {demoFlags.reauthorisationRequired && !done && (
          <div className="flex items-center gap-2 rounded-md bg-danger-50 px-3 py-2 text-sm text-danger-700">
            <AlertTriangle className="h-4 w-4" aria-hidden />
            Reauthorisation required — the connected identity&apos;s token was revoked mid-sync. Resolve in Connection settings to resume.
          </div>
        )}
        {demoFlags.rateLimiting && !done && (
          <div className="flex items-center gap-2 rounded-md bg-warning-50 px-3 py-2 text-sm text-warning-700">
            <AlertTriangle className="h-4 w-4" aria-hidden />
            Confluence returned HTTP 429. HyperSync is backing off and will resume automatically.
          </div>
        )}

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <Metric label="Discovered" value={discovered} />
          <Metric label="Hydrated" value={hydrated} />
          <Metric label="Indexed" value={indexed} />
          <Metric label="Warnings" value={done ? (demoFlags.partialSync ? 8 : 4) : Math.min(4, Math.floor(idx / 4))} />
        </div>

        <div className="space-y-1.5 rounded-lg border border-border bg-surface-muted p-4">
          {STAGES.map((stage, i) => (
            <div key={stage} className="flex items-center gap-2 text-sm">
              {i < idx ? (
                <Check className="h-4 w-4 text-success-600" aria-hidden />
              ) : i === idx ? (
                <Loader2 className="h-4 w-4 animate-spin text-brand-500" aria-hidden />
              ) : (
                <span className="h-4 w-4 rounded-full border border-border-strong" />
              )}
              <span className={i <= idx ? "text-foreground" : "text-foreground-subtle"}>{stage}</span>
            </div>
          ))}
        </div>

        {partialAvailable && !done && (
          <div className="flex items-center justify-between rounded-md bg-info-50 px-3 py-2 text-sm text-info-700">
            <span>The first safe batch is available. You can browse partial knowledge while sync continues.</span>
            <Link href="/knowledge/directory" className="focus-ring font-medium underline">
              View available knowledge
            </Link>
          </div>
        )}

        {done && (
          <div className="space-y-4 rounded-lg border border-success-600/30 bg-success-50 p-5">
            <p className="text-sm font-semibold text-success-700">Connection active</p>
            <div className="grid grid-cols-2 gap-3 text-sm sm:grid-cols-4">
              <Metric label="Total objects" value={241} light />
              <Metric label="Indexed items" value={237} light />
              <Metric label="Restricted" value={40} light />
              <Metric label="Metadata only" value={3} light />
            </div>
            <p className="text-xs text-success-700">Next scheduled sync: tomorrow at {draft.schedule.syncTime ?? "04:00"} ({draft.schedule.timezone}).</p>
            <div className="flex gap-2">
              <Button
                variant="primary"
                onClick={() => {
                  reset();
                  router.push("/knowledge/directory");
                }}
              >
                View Knowledge Directory
              </Button>
              <Button
                variant="secondary"
                onClick={() => {
                  reset();
                  router.push("/knowledge/query");
                }}
              >
                Ask your first question
              </Button>
              <Button
                variant="ghost"
                onClick={() => {
                  const id = draft.connectionId;
                  reset();
                  router.push(id ? `/connections/${id}` : "/connections");
                }}
              >
                View connection details
              </Button>
            </div>
          </div>
        )}
      </div>
    </WizardShell>
  );
}

function Metric({ label, value, light }: { label: string; value: number; light?: boolean }) {
  return (
    <div className={light ? "" : "rounded-md border border-border bg-surface p-3"}>
      <p className={light ? "text-xs text-success-700/70" : "text-xs text-foreground-subtle"}>{label}</p>
      <p className={light ? "text-lg font-semibold text-success-700" : "text-lg font-semibold"}>{value}</p>
    </div>
  );
}
