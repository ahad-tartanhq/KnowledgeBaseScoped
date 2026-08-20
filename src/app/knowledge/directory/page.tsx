"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AppShell } from "@/components/app-shell/app-shell";
import { Button } from "@/components/shared/button";
import { Badge } from "@/components/shared/badge";
import { EmptyState } from "@/components/shared/empty-state";
import { useActivePersona } from "@/stores/persona-store";
import { useConnectionsStore } from "@/stores/connections-store";
import { listVisibleItems } from "@/services/knowledge-service";
import { CONTAINERS } from "@/mocks/fixtures/containers";
import { LABELS } from "@/mocks/fixtures/related";
import { EMPTY_DIRECTORY_FILTERS, applyDirectoryFilters, activeFilterCount, type DirectoryFilters } from "@/domain/knowledge/queries/directory-filters";
import { LifecycleBadge, FidelityBadge, kindLabel } from "@/components/knowledge/item-badges";
import { getPrincipal } from "@/mocks/fixtures/principals";
import { formatDate } from "@/lib/format";
import { cn } from "@/lib/cn";
import { FileQuestion, Loader2, Search, SlidersHorizontal, LayoutGrid, List as ListIcon } from "lucide-react";
import type { KnowledgeItemKind, KnowledgeLifecycleState } from "@/domain/knowledge/enums";

const KIND_OPTIONS: KnowledgeItemKind[] = ["document", "post", "folder", "database", "whiteboard", "link", "custom"];
const STATUS_OPTIONS: KnowledgeLifecycleState[] = ["current", "draft", "archived", "restricted", "inaccessible", "trashed", "out_of_scope"];
const PAGE_SIZE = 15;

function toggle<T>(arr: T[], v: T): T[] {
  return arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v];
}

export default function DirectoryPage() {
  const persona = useActivePersona();
  const connections = useConnectionsStore((s) => s.connections);
  const connection = connections[0];
  const [filters, setFilters] = useState<DirectoryFilters>(EMPTY_DIRECTORY_FILTERS);
  const [view, setView] = useState<"table" | "card">("table");
  const [page, setPage] = useState(1);
  const [showFilters, setShowFilters] = useState(true);

  const allVisible = useMemo(() => listVisibleItems(persona), [persona]);
  const filtered = useMemo(() => applyDirectoryFilters(allVisible, filters), [allVisible, filters]);
  const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));

  function update(patch: Partial<DirectoryFilters>) {
    setPage(1);
    setFilters((f) => ({ ...f, ...patch }));
  }

  if (!connection) {
    return (
      <AppShell title="Knowledge Directory">
        <EmptyState
          icon={FileQuestion}
          title="No Knowledge Base connection yet"
          description="Connect Confluence to start browsing synchronised knowledge."
          action={<Link href="/connections/new"><Button variant="primary">Add connection</Button></Link>}
        />
      </AppShell>
    );
  }

  return (
    <AppShell title="Knowledge Directory" description={`${connection.siteName} · ${allVisible.length} items visible to you`}>
      {connection.status === "initial_sync" && (
        <div className="mb-4 flex items-center gap-2 rounded-md bg-info-50 px-3 py-2 text-sm text-info-700">
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
          Initial sync is still in progress. You&apos;re viewing partial results.
        </div>
      )}

      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div className="relative w-full max-w-xs">
          <Search className="pointer-events-none absolute left-2.5 top-2.5 h-4 w-4 text-foreground-subtle" aria-hidden />
          <input
            className="input pl-8"
            placeholder="Search knowledge"
            value={filters.search}
            onChange={(e) => update({ search: e.target.value })}
          />
        </div>
        <div className="flex items-center gap-2">
          <Button variant="secondary" size="sm" onClick={() => setShowFilters((s) => !s)}>
            <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden /> Filters
            {activeFilterCount(filters) > 0 && <Badge tone="brand">{activeFilterCount(filters)}</Badge>}
          </Button>
          <div className="flex rounded-md border border-border-strong">
            <button onClick={() => setView("table")} className={cn("flex h-8 w-8 items-center justify-center", view === "table" && "bg-surface-muted")} aria-label="Table view">
              <ListIcon className="h-4 w-4" aria-hidden />
            </button>
            <button onClick={() => setView("card")} className={cn("flex h-8 w-8 items-center justify-center", view === "card" && "bg-surface-muted")} aria-label="Card view">
              <LayoutGrid className="h-4 w-4" aria-hidden />
            </button>
          </div>
          <Link href="/knowledge/query">
            <Button variant="primary" size="sm">Ask Knowledge</Button>
          </Link>
        </div>
      </div>

      {showFilters && (
        <div className="mb-4 space-y-3 rounded-lg border border-border p-3">
          <FilterGroup label="Space">
            {CONTAINERS.map((c) => (
              <FilterChip key={c.id} active={filters.containerIds.includes(c.id)} onClick={() => update({ containerIds: toggle(filters.containerIds, c.id) })}>
                {c.key}
              </FilterChip>
            ))}
          </FilterGroup>
          <FilterGroup label="Content type">
            {KIND_OPTIONS.map((k) => (
              <FilterChip key={k} active={filters.kinds.includes(k)} onClick={() => update({ kinds: toggle(filters.kinds, k) })}>
                {kindLabel(k)}
              </FilterChip>
            ))}
          </FilterGroup>
          <FilterGroup label="Status">
            {STATUS_OPTIONS.map((s) => (
              <FilterChip key={s} active={filters.statuses.includes(s)} onClick={() => update({ statuses: toggle(filters.statuses, s) })}>
                {s.replace(/_/g, " ")}
              </FilterChip>
            ))}
          </FilterGroup>
          <FilterGroup label="Labels">
            {LABELS.map((l) => (
              <FilterChip key={l.id} active={filters.labels.includes(l.name)} onClick={() => update({ labels: toggle(filters.labels, l.name) })}>
                {l.name}
              </FilterChip>
            ))}
          </FilterGroup>
          <FilterGroup label="Other">
            <FilterChip active={filters.restrictedOnly} onClick={() => update({ restrictedOnly: !filters.restrictedOnly })}>Restricted only</FilterChip>
            <FilterChip active={filters.metadataOnly} onClick={() => update({ metadataOnly: !filters.metadataOnly })}>Metadata only</FilterChip>
            <FilterChip active={filters.hasComments} onClick={() => update({ hasComments: !filters.hasComments })}>Has comments</FilterChip>
            <FilterChip active={filters.hasAttachments} onClick={() => update({ hasAttachments: !filters.hasAttachments })}>Has attachments</FilterChip>
            <FilterChip active={filters.hasOpenTasks} onClick={() => update({ hasOpenTasks: !filters.hasOpenTasks })}>Has open tasks</FilterChip>
          </FilterGroup>
          {activeFilterCount(filters) > 0 && (
            <button className="text-xs font-medium text-brand-600 hover:underline" onClick={() => update(EMPTY_DIRECTORY_FILTERS)}>
              Clear all filters
            </button>
          )}
        </div>
      )}

      {filtered.length === 0 ? (
        <EmptyState
          icon={FileQuestion}
          title={allVisible.length === 0 ? "No permission to view content" : "No results match your filters"}
          description={allVisible.length === 0 ? "This persona has no visible knowledge. Switch personas from the header to see more." : "Try clearing some filters."}
          action={filtered.length !== allVisible.length ? <Button variant="secondary" onClick={() => update(EMPTY_DIRECTORY_FILTERS)}>Clear filters</Button> : undefined}
        />
      ) : view === "table" ? (
        <DirectoryTable items={paged} />
      ) : (
        <DirectoryCards items={paged} />
      )}

      {filtered.length > 0 && (
        <div className="mt-4 flex items-center justify-between text-sm text-foreground-muted">
          <span>
            Showing {(page - 1) * PAGE_SIZE + 1}–{Math.min(page * PAGE_SIZE, filtered.length)} of {filtered.length}
          </span>
          <div className="flex gap-2">
            <Button variant="secondary" size="sm" disabled={page <= 1} onClick={() => setPage((p) => p - 1)}>
              Previous
            </Button>
            <Button variant="secondary" size="sm" disabled={page >= totalPages} onClick={() => setPage((p) => p + 1)}>
              Next
            </Button>
          </div>
        </div>
      )}
    </AppShell>
  );
}

function FilterGroup({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="mb-1 text-xs font-medium text-foreground-subtle">{label}</p>
      <div className="flex flex-wrap gap-1.5">{children}</div>
    </div>
  );
}

function FilterChip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "rounded-full border px-2.5 py-1 text-xs font-medium capitalize",
        active ? "border-brand-500 bg-brand-50 text-brand-700" : "border-border-strong text-foreground-muted",
      )}
    >
      {children}
    </button>
  );
}

function DirectoryTable({ items }: { items: ReturnType<typeof listVisibleItems> }) {
  return (
    <div className="overflow-x-auto rounded-lg border border-border">
      <table className="w-full text-left text-sm">
        <thead className="bg-surface-muted text-xs text-foreground-subtle">
          <tr>
            <th className="px-4 py-2 font-medium">Title</th>
            <th className="px-4 py-2 font-medium">Type</th>
            <th className="px-4 py-2 font-medium">Space</th>
            <th className="px-4 py-2 font-medium">Status</th>
            <th className="px-4 py-2 font-medium">Fidelity</th>
            <th className="px-4 py-2 font-medium">Owner</th>
            <th className="px-4 py-2 font-medium">Version</th>
            <th className="px-4 py-2 font-medium">Updated</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {items.map((item) => {
            const container = CONTAINERS.find((c) => c.id === item.containerId);
            const owner = getPrincipal(item.ownerPrincipalId);
            return (
              <tr key={item.id} className="hover:bg-surface-muted">
                <td className="max-w-xs px-4 py-2">
                  <Link href={`/knowledge/items/${item.id}`} className="font-medium hover:underline">
                    {item.title}
                  </Link>
                  {item.isRestricted && <Badge tone="warning" className="ml-2">Restricted</Badge>}
                </td>
                <td className="px-4 py-2 text-foreground-muted">{kindLabel(item.kind)}</td>
                <td className="px-4 py-2 text-foreground-muted">{container?.key}</td>
                <td className="px-4 py-2"><LifecycleBadge item={item} /></td>
                <td className="px-4 py-2"><FidelityBadge item={item} /></td>
                <td className="px-4 py-2 text-foreground-muted">{owner.emailHidden ? "Hidden" : owner.displayName}</td>
                <td className="px-4 py-2 text-foreground-muted">v{item.currentVersion}</td>
                <td className="px-4 py-2 text-foreground-muted">{formatDate(item.updatedAt)}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

function DirectoryCards({ items }: { items: ReturnType<typeof listVisibleItems> }) {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => {
        const container = CONTAINERS.find((c) => c.id === item.containerId);
        return (
          <Link
            key={item.id}
            href={`/knowledge/items/${item.id}`}
            className="focus-ring block rounded-lg border border-border p-4 hover:border-border-strong"
          >
            <div className="mb-2 flex items-center justify-between">
              <span className="text-xs font-medium text-foreground-subtle">{container?.key}</span>
              <FidelityBadge item={item} />
            </div>
            <p className="text-sm font-medium">{item.title}</p>
            <p className="mt-1 text-xs text-foreground-subtle">{kindLabel(item.kind)} · v{item.currentVersion} · {formatDate(item.updatedAt)}</p>
            <div className="mt-2 flex items-center gap-1.5">
              <LifecycleBadge item={item} />
              {item.isRestricted && <Badge tone="warning">Restricted</Badge>}
            </div>
          </Link>
        );
      })}
    </div>
  );
}
