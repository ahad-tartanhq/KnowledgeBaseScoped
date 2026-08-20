"use client";

import { Bell, HelpCircle, Search } from "lucide-react";
import { PersonaSwitcher } from "./persona-switcher";
import { DemoPanelToggle } from "./demo-panel";
import { Badge } from "@/components/shared/badge";

export function Header({ title, description }: { title?: string; description?: string }) {
  return (
    <header className="flex h-(--header-height) items-center justify-between gap-4 border-b border-border bg-surface px-6">
      <div className="min-w-0">
        {title ? (
          <>
            <h1 className="truncate text-base font-semibold">{title}</h1>
            {description && <p className="truncate text-xs text-foreground-subtle">{description}</p>}
          </>
        ) : (
          <div className="flex items-center gap-2 text-sm text-foreground-muted">
            <span className="font-medium text-foreground">Acme Financial Services</span>
            <Badge tone="info">Demo Environment</Badge>
          </div>
        )}
      </div>

      <div className="flex items-center gap-2">
        <div className="relative hidden md:block">
          <Search className="pointer-events-none absolute left-2.5 top-2.5 h-4 w-4 text-foreground-subtle" aria-hidden />
          <input
            type="search"
            placeholder="Search knowledge..."
            aria-label="Search knowledge"
            className="focus-ring h-9 w-56 rounded-md border border-border-strong bg-background pl-8 pr-3 text-sm placeholder:text-foreground-subtle"
          />
        </div>
        <button
          type="button"
          aria-label="Notifications"
          className="focus-ring flex h-9 w-9 items-center justify-center rounded-md border border-border-strong text-foreground-muted hover:bg-surface-muted"
        >
          <Bell className="h-4 w-4" aria-hidden />
        </button>
        <button
          type="button"
          aria-label="Help and documentation"
          className="focus-ring flex h-9 w-9 items-center justify-center rounded-md border border-border-strong text-foreground-muted hover:bg-surface-muted"
        >
          <HelpCircle className="h-4 w-4" aria-hidden />
        </button>
        <DemoPanelToggle />
        <PersonaSwitcher />
      </div>
    </header>
  );
}
