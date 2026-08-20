"use client";

import { useMemo, useState } from "react";
import { Badge } from "@/components/shared/badge";
import { EmptyState } from "@/components/shared/empty-state";
import { getItem } from "@/mocks/fixtures/items";
import { formatDate } from "@/lib/format";
import { cn } from "@/lib/cn";
import { History, Download, Search, ChevronLeft, ChevronRight } from "lucide-react";
import type { KnowledgeChangeEvent } from "@/domain/knowledge/models";
import type { KnowledgeChangeEventType } from "@/domain/knowledge/enums";

const CHANGE_TYPE_LABELS: Record<string, string> = {
  item_created: "New Article",
  body_updated: "Body Updated",
  metadata_updated: "Metadata Updated",
  renamed: "Renamed",
  moved: "Moved",
  label_changed: "Label Changed",
  classification_changed: "Classification Changed",
  permission_changed: "Permission Changed",
  archived: "Archived",
  restored: "Restored",
  trashed: "Trashed",
  deleted: "Item Deleted",
  became_inaccessible: "Became Inaccessible",
  returned: "Returned",
  entered_scope: "Entered Scope",
  left_scope: "Left Scope",
  comment_added: "Comment Added",
  comment_resolved: "Comment Resolved",
  attachment_added: "New Attachment",
  attachment_updated: "Attachment Updated",
  attachment_deleted: "Attachment Deleted",
  task_completed: "Task Completed",
  version_created: "Version Created",
  parse_failed: "Parse Failed",
  index_failed: "Index Failed",
  user_added: "New User",
  user_deactivated: "User Deactivated",
  group_membership_changed: "Group Membership Changed",
};

type ObjectType = "Article" | "Folder" | "Attachment" | "User" | "Group";

const ATTACHMENT_TYPES = new Set(["attachment_added", "attachment_updated", "attachment_deleted"]);
const USER_TYPES = new Set(["user_added", "user_deactivated"]);
const GROUP_TYPES = new Set(["group_membership_changed"]);

function objectTypeFor(event: KnowledgeChangeEvent): ObjectType {
  if (ATTACHMENT_TYPES.has(event.type)) return "Attachment";
  if (USER_TYPES.has(event.type)) return "User";
  if (GROUP_TYPES.has(event.type)) return "Group";
  const item = getItem(event.itemId);
  if (item?.kind === "folder") return "Folder";
  return "Article";
}

const OBJECT_TYPE_TONE: Record<ObjectType, "brand" | "neutral" | "info" | "warning"> = {
  Article: "brand",
  Folder: "neutral",
  Attachment: "info",
  User: "warning",
  Group: "warning",
};

function csvEscape(value: string) {
  if (/[",\n]/.test(value)) return `"${value.replace(/"/g, '""')}"`;
  return value;
}

function downloadCsv(rows: { itemName: string; objectType: string; changeType: string; previous: string; next: string; date: string }[]) {
  const header = ["Item Name", "Object Type", "Change Type", "Previous Data", "New Data", "Date"];
  const lines = [header, ...rows.map((r) => [r.itemName, r.objectType, r.changeType, r.previous, r.next, r.date])]
    .map((line) => line.map((cell) => csvEscape(cell)).join(","))
    .join("\n");
  const blob = new Blob([lines], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `knowledge-base-updates-${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

const PAGE_SIZE = 10;

export function UpdatesTable({ events }: { events: KnowledgeChangeEvent[] }) {
  const [search, setSearch] = useState("");
  const [changeType, setChangeType] = useState<KnowledgeChangeEventType | "all">("all");
  const [page, setPage] = useState(0);

  const rows = useMemo(
    () =>
      events.map((e) => ({
        id: e.id,
        itemName: e.itemTitle,
        objectType: objectTypeFor(e),
        changeType: e.type,
        previous: e.before ?? "—",
        next: e.after ?? "—",
        date: e.detectedAt,
        raw: e,
      })),
    [events],
  );

  const availableChangeTypes = useMemo(
    () => Array.from(new Set(rows.map((r) => r.changeType))) as KnowledgeChangeEventType[],
    [rows],
  );

  const filtered = useMemo(() => {
    return rows.filter((r) => {
      if (changeType !== "all" && r.changeType !== changeType) return false;
      if (search && !r.itemName.toLowerCase().includes(search.toLowerCase())) return false;
      return true;
    });
  }, [rows, changeType, search]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const clampedPage = Math.min(page, pageCount - 1);
  const paged = filtered.slice(clampedPage * PAGE_SIZE, clampedPage * PAGE_SIZE + PAGE_SIZE);

  function handleExport() {
    downloadCsv(
      filtered.map((r) => ({
        itemName: r.itemName,
        objectType: r.objectType,
        changeType: CHANGE_TYPE_LABELS[r.changeType] ?? r.changeType,
        previous: r.previous,
        next: r.next,
        date: formatDate(r.date),
      })),
    );
  }

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search className="pointer-events-none absolute left-2.5 top-2.5 h-4 w-4 text-foreground-subtle" aria-hidden />
            <input
              className="input w-56 pl-8"
              placeholder="Search updates"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(0);
              }}
            />
          </div>
          <select
            className="input w-auto"
            value={changeType}
            onChange={(e) => {
              setChangeType(e.target.value as KnowledgeChangeEventType | "all");
              setPage(0);
            }}
            aria-label="Select update type"
          >
            <option value="all">All update types</option>
            {availableChangeTypes.map((t) => (
              <option key={t} value={t}>
                {CHANGE_TYPE_LABELS[t] ?? t}
              </option>
            ))}
          </select>
        </div>
        <button
          type="button"
          onClick={handleExport}
          disabled={filtered.length === 0}
          className="focus-ring flex items-center gap-1.5 rounded-md border border-border-strong px-3 py-1.5 text-sm font-medium text-foreground-muted hover:bg-surface-muted disabled:opacity-50"
        >
          <Download className="h-3.5 w-3.5" aria-hidden /> Download CSV
        </button>
      </div>

      {filtered.length === 0 ? (
        <EmptyState icon={History} title="No updates match these filters" />
      ) : (
        <>
          <div className="overflow-x-auto rounded-lg border border-border">
            <table className="w-full text-left text-sm">
              <thead className="bg-surface-muted text-xs text-foreground-subtle">
                <tr>
                  <th className="px-4 py-2 font-medium">Item Name</th>
                  <th className="px-4 py-2 font-medium">Object Type</th>
                  <th className="px-4 py-2 font-medium">Change Type</th>
                  <th className="px-4 py-2 font-medium">Previous Data</th>
                  <th className="px-4 py-2 font-medium">New Data</th>
                  <th className="px-4 py-2 font-medium">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {paged.map((r) => (
                  <tr key={r.id}>
                    <td className="px-4 py-2 font-medium">{r.itemName}</td>
                    <td className="px-4 py-2"><Badge tone={OBJECT_TYPE_TONE[r.objectType]}>{r.objectType}</Badge></td>
                    <td className="px-4 py-2"><Badge tone="neutral">{CHANGE_TYPE_LABELS[r.changeType] ?? r.changeType}</Badge></td>
                    <td className="px-4 py-2 text-xs text-foreground-subtle">{r.previous}</td>
                    <td className="px-4 py-2 text-xs text-foreground-subtle">{r.next}</td>
                    <td className="px-4 py-2 text-xs text-foreground-muted">{formatDate(r.date)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-3 flex items-center justify-between text-sm">
            <span className="text-xs text-foreground-subtle">
              Showing {clampedPage * PAGE_SIZE + 1}–{Math.min(filtered.length, clampedPage * PAGE_SIZE + PAGE_SIZE)} of {filtered.length}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setPage((p) => Math.max(0, p - 1))}
                disabled={clampedPage === 0}
                className={cn(
                  "focus-ring flex items-center gap-1 rounded-md border border-border-strong px-2.5 py-1 text-xs font-medium",
                  clampedPage === 0 ? "opacity-40" : "hover:bg-surface-muted",
                )}
              >
                <ChevronLeft className="h-3.5 w-3.5" aria-hidden /> Previous
              </button>
              <span className="text-xs text-foreground-subtle">
                Page {clampedPage + 1} of {pageCount}
              </span>
              <button
                type="button"
                onClick={() => setPage((p) => Math.min(pageCount - 1, p + 1))}
                disabled={clampedPage >= pageCount - 1}
                className={cn(
                  "focus-ring flex items-center gap-1 rounded-md border border-border-strong px-2.5 py-1 text-xs font-medium",
                  clampedPage >= pageCount - 1 ? "opacity-40" : "hover:bg-surface-muted",
                )}
              >
                Next <ChevronRight className="h-3.5 w-3.5" aria-hidden />
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
