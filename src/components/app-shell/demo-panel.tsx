"use client";

import { useState } from "react";
import { Settings2, RotateCcw, X } from "lucide-react";
import { useDemoStore, type DemoScenarioFlags } from "@/stores/demo-store";
import { cn } from "@/lib/cn";

const FLAG_LABELS: Record<keyof DemoScenarioFlags, string> = {
  slowNetwork: "Slow network",
  authenticationFailure: "Authentication failure",
  rateLimiting: "Rate limiting",
  partialSync: "Partial sync",
  reauthorisationRequired: "Reauthorisation required",
  parseFailure: "Parse failure",
  oversizedAttachment: "Oversized attachment",
  versionConflict: "Version conflict",
  staleConnection: "Stale connection",
  passthroughEnabled: "Passthrough enabled",
  lowRiskActionsEnabled: "Low-risk actions enabled",
  highRiskActionDemo: "High-risk action demo",
};

export function DemoPanelToggle() {
  const [open, setOpen] = useState(false);
  const flags = useDemoStore((s) => s.flags);
  const toggleFlag = useDemoStore((s) => s.toggleFlag);
  const resetDemo = useDemoStore((s) => s.resetDemo);

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label="Prototype demo controls"
        className="focus-ring flex h-9 w-9 items-center justify-center rounded-md border border-border-strong text-foreground-muted hover:bg-surface-muted"
      >
        <Settings2 className="h-4 w-4" aria-hidden />
      </button>
      {open && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setOpen(false)} />
          <div className="absolute right-0 z-20 mt-2 w-80 rounded-lg border border-border bg-surface p-3 shadow-lg">
            <div className="mb-2 flex items-center justify-between">
              <p className="text-sm font-semibold">Demo scenario controls</p>
              <button type="button" onClick={() => setOpen(false)} className="focus-ring rounded p-1 hover:bg-surface-muted">
                <X className="h-3.5 w-3.5" aria-hidden />
              </button>
            </div>
            <p className="mb-3 text-xs text-foreground-subtle">
              Prototype-only. Not shown to real customers.
            </p>
            <ul className="max-h-72 space-y-1 overflow-y-auto scrollbar-thin">
              {Object.entries(FLAG_LABELS).map(([key, label]) => {
                const k = key as keyof DemoScenarioFlags;
                return (
                  <li key={key} className="flex items-center justify-between rounded-md px-2 py-1.5 hover:bg-surface-muted">
                    <span className="text-sm">{label}</span>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={flags[k]}
                      onClick={() => toggleFlag(k)}
                      className={cn(
                        "focus-ring relative h-5 w-9 rounded-full transition-colors",
                        flags[k] ? "bg-brand-500" : "bg-neutral-100 border border-border-strong",
                      )}
                    >
                      <span
                        className={cn(
                          "absolute top-0.5 left-0.5 h-4 w-4 rounded-full bg-white transition-transform",
                          flags[k] && "translate-x-4",
                        )}
                      />
                    </button>
                  </li>
                );
              })}
            </ul>
            <button
              type="button"
              onClick={resetDemo}
              className="focus-ring mt-3 flex w-full items-center justify-center gap-2 rounded-md border border-border-strong px-3 py-1.5 text-sm hover:bg-surface-muted"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden />
              Reset demo data
            </button>
          </div>
        </>
      )}
    </div>
  );
}
