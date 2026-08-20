"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { WizardShell } from "@/components/onboarding/wizard-shell";
import { useOnboardingStore } from "@/stores/onboarding-store";
import { cn } from "@/lib/cn";
import { Check, X } from "lucide-react";

interface Provider {
  id: string;
  name: string;
  badge: string;
  status: "available" | "coming_soon";
}

const PROVIDERS: Provider[] = [
  { id: "confluence", name: "Confluence", badge: "Cloud", status: "available" },
  { id: "notion", name: "Notion", badge: "", status: "coming_soon" },
  { id: "sharepoint", name: "SharePoint", badge: "", status: "coming_soon" },
  { id: "guru", name: "Guru", badge: "", status: "coming_soon" },
  { id: "slab", name: "Slab", badge: "", status: "coming_soon" },
  { id: "document360", name: "Document360", badge: "", status: "coming_soon" },
];

const CAPABILITIES = [
  "Folders (Confluence Spaces)",
  "Articles (Confluence Pages)",
  "Attachments",
  "Users (authors)",
  "Groups",
  "Read-only — no write-back to Confluence",
];

export default function ProviderStepPage() {
  const router = useRouter();
  const { draft, update } = useOnboardingStore();
  const [showCapabilities, setShowCapabilities] = useState(false);

  return (
    <WizardShell
      title="Select a provider"
      description="Confluence is the first supported Knowledge Base connector."
      backHref="/connections/new/category"
      onContinue={() => router.push("/connections/new/knowledge-base/auth")}
      continueDisabled={draft.provider !== "confluence"}
    >
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {PROVIDERS.map((provider) => {
          const selectable = provider.status === "available";
          const selected = draft.provider === provider.id;
          return (
            <div
              key={provider.id}
              className={cn(
                "rounded-lg border p-4",
                selected ? "border-brand-500 ring-1 ring-brand-500" : "border-border",
                !selectable && "opacity-60",
              )}
            >
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold">{provider.name}</p>
                {provider.badge && (
                  <span className="rounded-full bg-neutral-100 px-2 py-0.5 text-xs font-medium text-foreground-muted">
                    {provider.badge}
                  </span>
                )}
              </div>
              <p className="mt-1 text-xs text-foreground-subtle">
                {selectable ? "OAuth 2.0 (3LO)" : "Coming soon"}
              </p>
              <div className="mt-3 flex items-center justify-between">
                {selectable && (
                  <button
                    type="button"
                    onClick={() => setShowCapabilities(true)}
                    className="focus-ring text-xs font-medium text-brand-600 hover:underline"
                  >
                    View supported capabilities
                  </button>
                )}
                <button
                  type="button"
                  disabled={!selectable}
                  onClick={() => update({ provider: provider.id })}
                  className={cn(
                    "focus-ring ml-auto rounded-md border px-3 py-1.5 text-xs font-medium",
                    selected ? "border-brand-500 bg-brand-50 text-brand-700" : "border-border-strong hover:bg-surface-muted",
                    !selectable && "cursor-not-allowed",
                  )}
                >
                  {selected ? (
                    <span className="flex items-center gap-1">
                      <Check className="h-3 w-3" aria-hidden /> Selected
                    </span>
                  ) : (
                    "Select"
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {showCapabilities && (
        <div className="fixed inset-0 z-30 flex items-center justify-center bg-black/40 p-4" role="dialog" aria-modal="true">
          <div className="w-full max-w-md rounded-lg border border-border bg-surface p-5 shadow-lg">
            <div className="mb-3 flex items-center justify-between">
              <p className="text-sm font-semibold">Confluence — supported capabilities</p>
              <button type="button" onClick={() => setShowCapabilities(false)} className="focus-ring rounded p-1 hover:bg-surface-muted">
                <X className="h-4 w-4" aria-hidden />
              </button>
            </div>
            <ul className="space-y-1.5 text-sm text-foreground-muted">
              {CAPABILITIES.map((c) => (
                <li key={c} className="flex items-start gap-2">
                  <Check className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-success-600" aria-hidden />
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </WizardShell>
  );
}
