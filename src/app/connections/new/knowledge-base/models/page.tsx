"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { WizardShell } from "@/components/onboarding/wizard-shell";
import { useOnboardingStore } from "@/stores/onboarding-store";
import { FULL_CONTEXT_MODELS } from "@/domain/knowledge/queries/model-catalog";
import { UNIFIED_SCHEMA } from "@/mocks/fixtures/architecture";
import { Badge } from "@/components/shared/badge";
import { cn } from "@/lib/cn";

export default function ModelsStepPage() {
  const router = useRouter();
  const { draft, update } = useOnboardingStore();

  useEffect(() => {
    if (draft.dataModelPackage !== "full_context" || draft.customEnabledModels.length !== FULL_CONTEXT_MODELS.length) {
      update({ dataModelPackage: "full_context", customEnabledModels: FULL_CONTEXT_MODELS });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function toggleModel(model: string) {
    const enabled = draft.enabledUnifiedModels.includes(model);
    update({
      enabledUnifiedModels: enabled
        ? draft.enabledUnifiedModels.filter((m) => m !== model)
        : [...draft.enabledUnifiedModels, model],
    });
  }

  return (
    <WizardShell
      title="Data models"
      description="Choose which of Confluence's five core data models HyperSync should sync for this connection."
      backHref="/connections/new/knowledge-base/scope"
      onContinue={() => router.push("/connections/new/knowledge-base/schedule")}
      continueDisabled={draft.enabledUnifiedModels.length === 0}
    >
      <div className="space-y-4">
        {UNIFIED_SCHEMA.map((m) => {
          const enabled = draft.enabledUnifiedModels.includes(m.model);
          return (
            <div
              key={m.model}
              className={cn(
                "rounded-lg border p-4",
                enabled ? "border-border bg-surface-muted" : "border-border opacity-60",
              )}
            >
              <div className="mb-2 flex items-center justify-between">
                <label className="flex items-center gap-2 text-sm font-semibold">
                  <input
                    type="checkbox"
                    checked={enabled}
                    onChange={() => toggleModel(m.model)}
                    className="h-4 w-4 accent-brand-500"
                  />
                  {m.model}
                </label>
                <Badge tone={enabled ? "brand" : "neutral"}>{enabled ? "Synced" : "Not synced"}</Badge>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {m.fields.map((f) => (
                  <Badge key={f.field} tone="neutral">
                    {f.confluenceField === "—" ? f.field : `${f.field} ← ${f.confluenceField}`}
                  </Badge>
                ))}
              </div>
            </div>
          );
        })}
        <p className="text-xs text-foreground-subtle">
          Each unified field is shown against the Confluence API field it maps from (unified name ← source field).
          Fields with no arrow are HyperSync-generated (e.g. internal IDs) and have no direct Confluence source.
        </p>
      </div>
    </WizardShell>
  );
}
