"use client";

import { useRouter } from "next/navigation";
import { WizardShell } from "@/components/onboarding/wizard-shell";
import { useOnboardingStore } from "@/stores/onboarding-store";
import { cn } from "@/lib/cn";
import { AlertTriangle } from "lucide-react";

export default function PermissionsStepPage() {
  const router = useRouter();
  const { draft, updatePermissions } = useOnboardingStore();
  const { permissions } = draft;

  return (
    <WizardShell
      title="Permissions and governance"
      description="Review how HyperSync will respect source access and configure who can see synchronised knowledge."
      backHref="/connections/new/knowledge-base/schedule"
      onContinue={() => router.push("/connections/new/knowledge-base/review")}
    >
      <div className="space-y-6">
        <section className="rounded-lg border border-border p-4">
          <p className="mb-2 text-sm font-semibold">Source access</p>
          <p className="text-sm text-foreground-muted">
            HyperSync can only synchronise content available to <strong>{draft.connectedPrincipalEmail ?? "the connected identity"}</strong>.
            HyperSync permissions can narrow that access further but must not broaden it.
          </p>
        </section>

        <section className="rounded-lg border border-warning-600/30 bg-warning-50 p-4">
          <div className="mb-2 flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 text-warning-700" aria-hidden />
            <p className="text-sm font-semibold text-warning-700">ACL completeness: Partial</p>
          </div>
          <dl className="grid grid-cols-2 gap-2 text-sm sm:grid-cols-3">
            <Row label="Space permissions loaded" value="Yes" />
            <Row label="Role assignments loaded" value="Yes" />
            <Row label="Item-level restrictions" value="Partially available" />
            <Row label="Group membership" value="Not fully available" />
            <Row label="Effective operations" value="Available for supported objects" />
          </dl>
          <p className="mt-2 text-xs text-warning-700">
            Broad employee-facing search will fail closed for unresolved restricted content — unresolved access is
            never treated as broad access.
          </p>
        </section>

        <section>
          <p className="mb-2 text-sm font-semibold">HyperSync permission policy</p>
          <PolicyPicker
            value={permissions.hyperSyncPermissionPolicy}
            onChange={(v) => updatePermissions({ hyperSyncPermissionPolicy: v })}
            options={[
              ["administrators_only", "Administrators only"],
              ["selected_roles", "Selected HyperSync roles"],
              ["all_employees", "All employees with confirmed identity"],
              ["custom", "Custom policy"],
            ]}
          />
          {permissions.hyperSyncPermissionPolicy === "custom" && (
            <div className="mt-3 rounded-md border border-border bg-surface-muted p-3 text-sm text-foreground-muted">
              Custom policy builder: role, department, geography, employment type, Space, classification, and item
              type conditions can be combined here. (Simulated in this prototype.)
            </div>
          )}
        </section>

        <section>
          <p className="mb-2 text-sm font-semibold">Passthrough (live source verification)</p>
          <PolicyPicker
            value={permissions.passthrough}
            onChange={(v) => updatePermissions({ passthrough: v })}
            options={[
              ["disabled", "Disabled"],
              ["administrators_only", "Administrators only"],
              ["selected_roles", "Selected roles"],
              ["custom", "Custom policy"],
            ]}
          />
          <p className="mt-1 text-xs text-foreground-subtle">
            Passthrough is for targeted refresh and source verification — never the default retrieval path. All
            passthrough calls are audited.
          </p>
        </section>

        <section className="rounded-lg border border-border p-4 text-sm text-foreground-muted">
          This connector is strictly read-only. There is no source-write action plane for Confluence Knowledge Base
          connections.
        </section>
      </div>
    </WizardShell>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs text-warning-700/70">{label}</dt>
      <dd className="font-medium text-warning-700">{value}</dd>
    </div>
  );
}

function PolicyPicker<T extends string>({
  value,
  onChange,
  options,
}: {
  value: T;
  onChange: (v: T) => void;
  options: [T, string][];
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map(([id, label]) => (
        <button
          key={id}
          type="button"
          onClick={() => onChange(id)}
          className={cn(
            "rounded-full border px-3 py-1 text-xs font-medium",
            value === id ? "border-brand-500 bg-brand-50 text-brand-700" : "border-border-strong text-foreground-muted",
          )}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
