"use client";

import { useState } from "react";
import { ChevronDown, Check } from "lucide-react";
import { usePersonaStore } from "@/stores/persona-store";
import { PERSONA_LIST } from "@/domain/knowledge/permissions/personas";
import { cn } from "@/lib/cn";

export function PersonaSwitcher() {
  const [open, setOpen] = useState(false);
  const personaId = usePersonaStore((s) => s.personaId);
  const setPersonaId = usePersonaStore((s) => s.setPersonaId);
  const active = PERSONA_LIST.find((p) => p.id === personaId)!;

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className="focus-ring flex items-center gap-2 rounded-md border border-border-strong bg-surface px-3 py-1.5 text-sm hover:bg-surface-muted"
      >
        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-brand-500 text-[10px] font-semibold text-white">
          {active.name.charAt(0)}
        </span>
        <span className="flex flex-col items-start leading-tight">
          <span className="font-medium">{active.name}</span>
          <span className="text-xs text-foreground-subtle">{active.role}</span>
        </span>
        <ChevronDown className="h-4 w-4 text-foreground-subtle" aria-hidden />
      </button>

      {open && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setOpen(false)} />
          <ul
            role="listbox"
            className="absolute right-0 z-20 mt-2 w-80 rounded-lg border border-border bg-surface p-1.5 shadow-lg"
          >
            {PERSONA_LIST.map((persona) => (
              <li key={persona.id}>
                <button
                  type="button"
                  role="option"
                  aria-selected={persona.id === personaId}
                  onClick={() => {
                    setPersonaId(persona.id);
                    setOpen(false);
                  }}
                  className={cn(
                    "focus-ring flex w-full items-start gap-2 rounded-md px-3 py-2 text-left text-sm hover:bg-surface-muted",
                  )}
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-medium">{persona.name}</span>
                      {persona.id === personaId && <Check className="h-3.5 w-3.5 text-brand-500" aria-hidden />}
                    </div>
                    <p className="text-xs font-medium text-brand-700">{persona.role}</p>
                    <p className="mt-0.5 text-xs text-foreground-muted">{persona.description}</p>
                  </div>
                </button>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
