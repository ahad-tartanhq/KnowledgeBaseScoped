import { AppShell } from "@/components/app-shell/app-shell";
import { EmptyState } from "@/components/shared/empty-state";
import { Construction } from "lucide-react";

export function ComingSoonPage({ title, phase }: { title: string; phase: string }) {
  return (
    <AppShell title={title}>
      <EmptyState
        icon={Construction}
        title={`${title} is being built in ${phase}`}
        description="This screen isn't implemented yet in this prototype pass."
      />
    </AppShell>
  );
}
