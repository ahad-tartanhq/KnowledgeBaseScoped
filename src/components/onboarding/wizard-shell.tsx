"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Check, Boxes } from "lucide-react";
import { WIZARD_STEPS, stepIndex } from "./wizard-steps";
import { Button } from "@/components/shared/button";
import { cn } from "@/lib/cn";

export function WizardShell({
  title,
  description,
  children,
  onContinue,
  continueDisabled,
  continueLabel = "Continue",
  backHref,
  hideFooter,
  secondaryAction,
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
  onContinue?: () => void;
  continueDisabled?: boolean;
  continueLabel?: string;
  backHref?: string;
  hideFooter?: boolean;
  secondaryAction?: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const current = stepIndex(pathname);

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-background">
      <header className="flex h-(--header-height) items-center gap-3 border-b border-border bg-surface px-6">
        <div className="flex h-7 w-7 items-center justify-center rounded-md bg-brand-500 text-white">
          <Boxes className="h-4 w-4" aria-hidden />
        </div>
        <div className="leading-tight">
          <p className="text-sm font-semibold">Connections</p>
          <p className="text-xs text-foreground-subtle">New Knowledge Base connection</p>
        </div>
        <Link href="/connections" className="focus-ring ml-auto text-sm text-foreground-muted hover:text-foreground">
          Save and exit
        </Link>
      </header>

      <div className="border-b border-border bg-surface px-6 py-3">
        <ol className="mx-auto flex max-w-4xl items-center gap-1 overflow-x-auto">
          {WIZARD_STEPS.map((step, idx) => {
            const done = idx < current;
            const active = idx === current;
            return (
              <li key={step.key} className="flex items-center gap-1">
                {idx > 0 && <span className="mx-1 h-px w-4 bg-border-strong" aria-hidden />}
                <Link
                  href={done ? step.path : "#"}
                  aria-current={active ? "step" : undefined}
                  className={cn(
                    "focus-ring flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium whitespace-nowrap",
                    active && "bg-brand-50 text-brand-700",
                    done && "text-brand-600 hover:bg-surface-muted",
                    !active && !done && "text-foreground-subtle",
                  )}
                >
                  <span
                    className={cn(
                      "flex h-4.5 w-4.5 items-center justify-center rounded-full border text-[10px]",
                      active && "border-brand-500 bg-brand-500 text-white",
                      done && "border-brand-500 bg-brand-500 text-white",
                      !active && !done && "border-border-strong",
                    )}
                  >
                    {done ? <Check className="h-2.5 w-2.5" aria-hidden /> : idx + 1}
                  </span>
                  {step.label}
                </Link>
              </li>
            );
          })}
        </ol>
      </div>

      <main className="flex-1 overflow-y-auto scrollbar-thin">
        <div className="mx-auto max-w-4xl px-6 py-8">
          <div className="mb-6">
            <h1 className="text-lg font-semibold">{title}</h1>
            {description && <p className="mt-1 text-sm text-foreground-muted">{description}</p>}
          </div>
          {children}
        </div>
      </main>

      {!hideFooter && (
        <footer className="flex items-center justify-between border-t border-border bg-surface px-6 py-4">
          <Button
            variant="secondary"
            onClick={() => (backHref ? router.push(backHref) : router.back())}
          >
            Back
          </Button>
          <div className="flex items-center gap-3">
            {secondaryAction}
            <Button variant="primary" onClick={onContinue} disabled={continueDisabled}>
              {continueLabel}
            </Button>
          </div>
        </footer>
      )}
    </div>
  );
}
