"use client";

import { useRouter } from "next/navigation";
import { WizardShell } from "@/components/onboarding/wizard-shell";
import { useOnboardingStore } from "@/stores/onboarding-store";
import { cn } from "@/lib/cn";
import { Check, Sparkles } from "lucide-react";

interface Category {
  id: string;
  name: string;
  description: string;
  connections: number;
  status: "available" | "connected" | "coming_soon";
}

const CATEGORIES: Category[] = [
  { id: "hrms", name: "HRMS", description: "Employee directory, payroll, and leave management.", connections: 1, status: "connected" },
  { id: "ticketing", name: "Ticketing", description: "Support and project tickets, comments, and SLAs.", connections: 1, status: "connected" },
  { id: "knowledge_base", name: "Knowledge Base", description: "Organisational knowledge, docs, and wikis. New.", connections: 0, status: "available" },
  { id: "storage", name: "Storage", description: "Files, folders, and shared drives.", connections: 0, status: "coming_soon" },
  { id: "chat", name: "Chat", description: "Team messaging and channels.", connections: 0, status: "coming_soon" },
  { id: "crm", name: "CRM", description: "Accounts, contacts, and opportunities.", connections: 0, status: "coming_soon" },
  { id: "accounting", name: "Accounting", description: "Invoices, expenses, and ledgers.", connections: 0, status: "coming_soon" },
];

export default function CategoryStepPage() {
  const router = useRouter();
  const { draft, update } = useOnboardingStore();

  return (
    <WizardShell
      title="Select a category"
      description="Choose the type of enterprise system you want to connect to HyperSync."
      onContinue={() => router.push("/connections/new/knowledge-base/provider")}
      continueDisabled={draft.category !== "knowledge_base"}
    >
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {CATEGORIES.map((category) => {
          const selectable = category.status !== "coming_soon";
          const selected = draft.category === category.id;
          return (
            <button
              key={category.id}
              type="button"
              disabled={!selectable}
              onClick={() => selectable && update({ category: category.id })}
              className={cn(
                "focus-ring flex flex-col gap-2 rounded-lg border p-4 text-left transition-colors",
                selected ? "border-brand-500 ring-1 ring-brand-500" : "border-border hover:border-border-strong",
                !selectable && "cursor-not-allowed opacity-60",
              )}
            >
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold">{category.name}</p>
                {category.id === "knowledge_base" && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-brand-50 px-2 py-0.5 text-xs font-medium text-brand-700">
                    <Sparkles className="h-3 w-3" aria-hidden /> New
                  </span>
                )}
                {selected && <Check className="h-4 w-4 text-brand-500" aria-hidden />}
              </div>
              <p className="text-sm text-foreground-muted">{category.description}</p>
              <div className="mt-1 text-xs text-foreground-subtle">
                {category.status === "coming_soon"
                  ? "Coming soon"
                  : category.status === "connected"
                    ? `${category.connections} connection${category.connections === 1 ? "" : "s"}`
                    : "Available"}
              </div>
            </button>
          );
        })}
      </div>
    </WizardShell>
  );
}
