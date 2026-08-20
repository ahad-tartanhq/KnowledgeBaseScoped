"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { WizardShell } from "@/components/onboarding/wizard-shell";
import { useOnboardingStore } from "@/stores/onboarding-store";
import { CONTAINERS } from "@/mocks/fixtures/containers";
import { itemsByContainer } from "@/mocks/fixtures/items";
import { cn } from "@/lib/cn";
import type { KnowledgeLifecycleState } from "@/domain/knowledge/enums";
import { ChevronDown, ChevronRight, Search } from "lucide-react";

const STATUS_FILTERS: { id: KnowledgeLifecycleState; label: string }[] = [
  { id: "current", label: "Current" },
  { id: "draft", label: "Draft" },
  { id: "archived", label: "Archived" },
];

function toggleInArray<T>(arr: T[], value: T): T[] {
  return arr.includes(value) ? arr.filter((v) => v !== value) : [...arr, value];
}

export default function ScopeStepPage() {
  const router = useRouter();
  const { draft, updateScope } = useOnboardingStore();
  const { scope } = draft;
  const [search, setSearch] = useState("");
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  const filteredContainers = CONTAINERS.filter((c) => c.name.toLowerCase().includes(search.toLowerCase()));

  const estimate = useMemo(() => {
    const selected = CONTAINERS.filter((c) => scope.spaceIds.includes(c.id));
    const items = selected.flatMap((c) => itemsByContainer(c.id)).filter((i) => scope.contentTypes.includes(i.kind));
    const fullText = items.filter((i) => i.contentFidelity === "full").length;
    const metadataOnly = items.filter((i) => i.contentFidelity === "metadata_only").length;
    const restricted = items.filter((i) => i.isRestricted).length;
    const comments = items.reduce((sum, i) => sum + i.commentCount, 0);
    const attachments = items.reduce((sum, i) => sum + i.attachmentCount, 0);
    const size: "Small" | "Medium" | "Large" = items.length < 50 ? "Small" : items.length < 150 ? "Medium" : "Large";
    return { spaces: selected.length, items: items.length, fullText, metadataOnly, comments, attachments, restricted, size };
  }, [scope.spaceIds, scope.contentTypes]);

  function toggleSpace(id: string) {
    updateScope({ spaceIds: toggleInArray(scope.spaceIds, id) });
  }

  return (
    <WizardShell
      title="Select scope"
      description="Choose which Spaces, content types, and filters HyperSync should synchronise."
      backHref="/connections/new/knowledge-base/discovery"
      onContinue={() => router.push("/connections/new/knowledge-base/models")}
      continueDisabled={scope.spaceIds.length === 0}
    >
      <div className="space-y-6">
        <section>
          <div className="mb-2 flex items-center justify-between">
            <p className="text-sm font-semibold">Workspace / Spaces <span className="text-foreground-subtle">({scope.spaceIds.length} selected)</span></p>
            <div className="flex gap-2 text-xs">
              <button type="button" className="font-medium text-brand-600 hover:underline" onClick={() => updateScope({ spaceIds: CONTAINERS.map((c) => c.id) })}>
                Select all
              </button>
              <button type="button" className="font-medium text-foreground-muted hover:underline" onClick={() => updateScope({ spaceIds: [] })}>
                Clear
              </button>
            </div>
          </div>
          <div className="relative mb-3">
            <Search className="pointer-events-none absolute left-2.5 top-2.5 h-4 w-4 text-foreground-subtle" aria-hidden />
            <input
              className="input pl-8"
              placeholder="Search Spaces"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            {filteredContainers.map((c) => {
              const selected = scope.spaceIds.includes(c.id);
              const isExpanded = expanded[c.id];
              const roots = itemsByContainer(c.id).slice(0, 5);
              return (
                <div key={c.id} className={cn("rounded-lg border", selected ? "border-brand-500" : "border-border")}>
                  <div className="flex items-center gap-3 px-3 py-2.5">
                    <input
                      type="checkbox"
                      checked={selected}
                      onChange={() => toggleSpace(c.id)}
                      className="h-4 w-4 accent-brand-500"
                      aria-label={`Select ${c.name}`}
                    />
                    <button
                      type="button"
                      onClick={() => setExpanded((e) => ({ ...e, [c.id]: !e[c.id] }))}
                      className="flex flex-1 items-center justify-between text-left"
                    >
                      <div>
                        <p className="text-sm font-medium">
                          {c.name} <span className="text-foreground-subtle">{c.key}</span>
                        </p>
                        <p className="text-xs text-foreground-subtle">
                          {c.itemCount} items · {c.restrictedItemCount} restricted · last activity {new Date(c.lastActivityAt).toLocaleDateString()}
                        </p>
                      </div>
                      {isExpanded ? <ChevronDown className="h-4 w-4 text-foreground-subtle" aria-hidden /> : <ChevronRight className="h-4 w-4 text-foreground-subtle" aria-hidden />}
                    </button>
                  </div>
                  {isExpanded && selected && (
                    <div className="border-t border-border px-3 py-2">
                      <div className="mb-2 flex gap-2 text-xs">
                        <button
                          type="button"
                          onClick={() => updateScope({ branchMode: { ...scope.branchMode, [c.id]: "entire_space" } })}
                          className={cn(
                            "rounded-full border px-2 py-0.5",
                            (scope.branchMode[c.id] ?? "entire_space") === "entire_space" ? "border-brand-500 bg-brand-50 text-brand-700" : "border-border-strong",
                          )}
                        >
                          Entire Space
                        </button>
                        <button
                          type="button"
                          onClick={() => updateScope({ branchMode: { ...scope.branchMode, [c.id]: "selected_branches" } })}
                          className={cn(
                            "rounded-full border px-2 py-0.5",
                            scope.branchMode[c.id] === "selected_branches" ? "border-brand-500 bg-brand-50 text-brand-700" : "border-border-strong",
                          )}
                        >
                          Selected branches
                        </button>
                      </div>
                      <ul className="space-y-1 text-xs text-foreground-muted">
                        {roots.map((item) => (
                          <li key={item.id} className="flex items-center gap-1.5">
                            <span className="h-1 w-1 rounded-full bg-border-strong" />
                            {item.title}
                          </li>
                        ))}
                        <li className="text-foreground-subtle">+ {Math.max(0, c.itemCount - roots.length)} more descendants</li>
                      </ul>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        <section>
          <p className="mb-2 text-sm font-semibold">Data models synced</p>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {[
              ["Folders", "Confluence Spaces you select above"],
              ["Articles", "Confluence Pages — the primary content type"],
              ["Attachments", "Files on synced Articles"],
              ["Users", "Authors of synced Articles"],
              ["Groups", "Confluence Groups"],
            ].map(([label, note]) => (
              <div key={label} className="flex items-center justify-between rounded-md border border-border bg-surface-muted px-3 py-2 text-sm">
                <span className="font-medium">{label}</span>
                <span className="text-xs text-foreground-subtle">{note}</span>
              </div>
            ))}
          </div>
          <p className="mt-1 text-xs text-foreground-subtle">This connector is strictly read-only and limited to these five models.</p>
        </section>

        <section>
          <p className="mb-2 text-sm font-semibold">Status filters</p>
          <div className="flex flex-wrap gap-2">
            {STATUS_FILTERS.map((s) => {
              const checked = scope.statusFilters.includes(s.id);
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => updateScope({ statusFilters: toggleInArray(scope.statusFilters, s.id) })}
                  className={cn(
                    "rounded-full border px-3 py-1 text-xs font-medium",
                    checked ? "border-brand-500 bg-brand-50 text-brand-700" : "border-border-strong text-foreground-muted",
                  )}
                >
                  {s.label}
                </button>
              );
            })}
          </div>
        </section>

        <div className="rounded-lg border border-brand-100 bg-brand-50 p-4">
          <p className="mb-2 text-sm font-semibold text-brand-700">Scope estimate</p>
          <div className="grid grid-cols-2 gap-3 text-sm sm:grid-cols-4">
            <Stat label="Folders" value={estimate.spaces} />
            <Stat label="Articles" value={estimate.items} />
            <Stat label="Attachments" value={estimate.attachments} />
            <Stat label="Initial sync" value={estimate.size} />
          </div>
        </div>
      </div>
    </WizardShell>
  );
}

function Stat({ label, value }: { label: string; value: number | string }) {
  return (
    <div>
      <p className="text-xs text-brand-700/70">{label}</p>
      <p className="text-base font-semibold text-brand-700">{value}</p>
    </div>
  );
}
