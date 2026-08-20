"use client";

import { useRouter } from "next/navigation";
import { WizardShell } from "@/components/onboarding/wizard-shell";
import { useOnboardingStore } from "@/stores/onboarding-store";
import { cn } from "@/lib/cn";

const INTERVALS = [
  { id: "daily", label: "Daily" },
  { id: "weekly", label: "Weekly" },
  { id: "monthly", label: "Monthly" },
] as const;

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

export default function ScheduleStepPage() {
  const router = useRouter();
  const { draft, updateSchedule } = useOnboardingStore();
  const { schedule } = draft;

  return (
    <WizardShell
      title="Synchronisation schedule"
      description="How often HyperSync checks Confluence for new and changed content."
      backHref="/connections/new/knowledge-base/models"
      onContinue={() => router.push("/connections/new/knowledge-base/permissions")}
    >
      <div className="space-y-6">
        <section>
          <p className="mb-2 text-sm font-semibold">Frequency</p>
          <div className="grid grid-cols-3 gap-2">
            {INTERVALS.map((i) => (
              <button
                key={i.id}
                type="button"
                onClick={() => updateSchedule({ interval: i.id })}
                className={cn(
                  "rounded-md border px-3 py-2 text-sm font-medium",
                  schedule.interval === i.id ? "border-brand-500 bg-brand-50 text-brand-700" : "border-border-strong text-foreground-muted",
                )}
              >
                {i.label}
              </button>
            ))}
          </div>
          {schedule.interval === "weekly" && (
            <p className="mt-1 text-xs text-foreground-subtle">Recommended default: weekly sync, balancing data freshness with API usage.</p>
          )}
        </section>

        {schedule.interval === "weekly" && (
          <section>
            <p className="mb-2 text-sm font-semibold">Day of week</p>
            <select
              className="input max-w-xs"
              value={schedule.dayOfWeek ?? ""}
              onChange={(e) => updateSchedule({ dayOfWeek: e.target.value })}
            >
              <option value="">Select day</option>
              {DAYS.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </section>
        )}

        {schedule.interval === "monthly" && (
          <section>
            <p className="mb-2 text-sm font-semibold">Day of month</p>
            <select
              className="input max-w-xs"
              value={schedule.dayOfWeek ?? ""}
              onChange={(e) => updateSchedule({ dayOfWeek: e.target.value })}
            >
              <option value="">Select day</option>
              {Array.from({ length: 28 }, (_, i) => String(i + 1)).map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </section>
        )}

        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="mb-1 block text-xs font-medium text-foreground-muted">Timezone</span>
            <select className="input" value={schedule.timezone} onChange={(e) => updateSchedule({ timezone: e.target.value })}>
              <option value="Asia/Kolkata">(UTC +05:30) Kolkata</option>
              <option value="America/New_York">(UTC -05:00) New York</option>
              <option value="Europe/London">(UTC +00:00) London</option>
            </select>
          </label>
          <label className="block">
            <span className="mb-1 block text-xs font-medium text-foreground-muted">Preferred execution window</span>
            <select className="input" value={schedule.syncTime ?? ""} onChange={(e) => updateSchedule({ syncTime: e.target.value })}>
              {["01:00", "02:00", "03:00", "04:00", "05:00"].map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </label>
        </section>

        <section>
          <p className="mb-2 text-sm font-semibold">Reconciliation cadence</p>
          <div className="flex gap-2">
            {(["daily", "weekly", "monthly"] as const).map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => updateSchedule({ reconciliationCadence: c })}
                className={cn(
                  "rounded-full border px-3 py-1 text-xs font-medium capitalize",
                  schedule.reconciliationCadence === c ? "border-brand-500 bg-brand-50 text-brand-700" : "border-border-strong text-foreground-muted",
                )}
              >
                {c}
              </button>
            ))}
          </div>
        </section>

        <label className="flex items-center justify-between rounded-md border border-border px-3 py-2 text-sm">
          Run initial sync immediately after this connection is created
          <input
            type="checkbox"
            checked={schedule.runInitialSyncImmediately}
            onChange={(e) => updateSchedule({ runInitialSyncImmediately: e.target.checked })}
            className="h-4 w-4 accent-brand-500"
          />
        </label>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <InfoCard title="Incremental sync" body="Checks new and changed content since the last successful run." />
          <InfoCard title="Reconciliation" body="Detects moves, access changes, and missing content. The source API does not provide a universal deletion feed." />
        </div>
      </div>
    </WizardShell>
  );
}

function InfoCard({ title, body }: { title: string; body: string }) {
  return (
    <div className="rounded-md border border-border bg-surface-muted p-3">
      <p className="text-sm font-medium">{title}</p>
      <p className="mt-1 text-xs text-foreground-muted">{body}</p>
    </div>
  );
}
