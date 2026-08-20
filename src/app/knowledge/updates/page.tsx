"use client";

import { useMemo } from "react";
import { AppShell } from "@/components/app-shell/app-shell";
import { UpdatesTable } from "@/components/knowledge/updates-table";
import { useActivePersona } from "@/stores/persona-store";
import { recentChangeEvents } from "@/services/knowledge-service";

export default function UpdatesPage() {
  const persona = useActivePersona();
  const events = useMemo(() => recentChangeEvents(persona, 200), [persona]);

  return (
    <AppShell title="Updates" description="Change events detected across synchronised knowledge — articles, folders, attachments, users, and groups.">
      <UpdatesTable events={events} />
    </AppShell>
  );
}
