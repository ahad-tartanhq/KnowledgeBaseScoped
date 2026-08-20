"use client";

import { useMemo, useState } from "react";
import { AppShell } from "@/components/app-shell/app-shell";
import { Badge } from "@/components/shared/badge";
import { MAPPING_ROWS, API_COVERAGE, OAUTH_SCOPES, PRD_API_ENDPOINTS, UNIFIED_SCHEMA } from "@/mocks/fixtures/architecture";
import { cn } from "@/lib/cn";
import { Search } from "lucide-react";

const FIDELITY_TONE = { full: "success", partial: "warning", metadata_only: "neutral" } as const;
const STATUS_TONE = { implemented: "success", planned: "info", future: "neutral", privileged: "danger" } as const;

export default function ApiMappingPage() {
  const [tab, setTab] = useState<"mapping" | "coverage" | "prd">("mapping");
  const [search, setSearch] = useState("");

  const filteredMapping = useMemo(
    () => MAPPING_ROWS.filter((r) => `${r.confluence} ${r.tartan}`.toLowerCase().includes(search.toLowerCase())),
    [search],
  );

  return (
    <AppShell title="Confluence-to-Tartan Mapping" description="How source objects map into the canonical Knowledge schema, and which API groups populate them.">
      <div className="mb-4 flex items-center gap-2">
        <button onClick={() => setTab("mapping")} className={cn("rounded-full border px-3 py-1 text-sm font-medium", tab === "mapping" ? "border-brand-500 bg-brand-50 text-brand-700" : "border-border-strong text-foreground-muted")}>
          Mapping Explorer
        </button>
        <button onClick={() => setTab("coverage")} className={cn("rounded-full border px-3 py-1 text-sm font-medium", tab === "coverage" ? "border-brand-500 bg-brand-50 text-brand-700" : "border-border-strong text-foreground-muted")}>
          API Coverage Explorer
        </button>
        <button onClick={() => setTab("prd")} className={cn("rounded-full border px-3 py-1 text-sm font-medium", tab === "prd" ? "border-brand-500 bg-brand-50 text-brand-700" : "border-border-strong text-foreground-muted")}>
          PRD Reference
        </button>
      </div>

      {tab === "prd" ? (
        <div className="space-y-6">
          <div>
            <p className="mb-2 text-sm font-semibold">OAuth 2.0 (3LO) scopes</p>
            <div className="overflow-x-auto rounded-lg border border-border">
              <table className="w-full text-left text-sm">
                <thead className="bg-surface-muted text-xs text-foreground-subtle">
                  <tr>
                    <th className="px-4 py-2 font-medium">Scope</th>
                    <th className="px-4 py-2 font-medium">Purpose</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {OAUTH_SCOPES.map((s) => (
                    <tr key={s.scope}>
                      <td className="px-4 py-2 font-mono text-xs font-medium">{s.scope}</td>
                      <td className="px-4 py-2 text-foreground-muted">{s.purpose}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div>
            <p className="mb-2 text-sm font-semibold">Confluence REST API v2 endpoints</p>
            <div className="overflow-x-auto rounded-lg border border-border">
              <table className="w-full text-left text-sm">
                <thead className="bg-surface-muted text-xs text-foreground-subtle">
                  <tr>
                    <th className="px-4 py-2 font-medium">Unified Model</th>
                    <th className="px-4 py-2 font-medium">Endpoint</th>
                    <th className="px-4 py-2 font-medium">Purpose</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {PRD_API_ENDPOINTS.map((e) => (
                    <tr key={e.unifiedModel}>
                      <td className="px-4 py-2 font-medium">{e.unifiedModel}</td>
                      <td className="px-4 py-2 font-mono text-xs text-foreground-muted">{e.endpoint}</td>
                      <td className="px-4 py-2 text-xs text-foreground-subtle">{e.purpose}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs text-foreground-subtle">All endpoints use cursor-based pagination — the next URL is extracted from the Link header or _links.next, using limit and cursor parameters.</p>
          </div>

          <div>
            <p className="mb-2 text-sm font-semibold">Tartan Unified Schema</p>
            <div className="space-y-4">
              {UNIFIED_SCHEMA.map((m) => (
                <div key={m.model}>
                  <p className="mb-1 text-xs font-medium text-foreground-subtle">{m.model}</p>
                  <div className="overflow-x-auto rounded-lg border border-border">
                    <table className="w-full text-left text-sm">
                      <thead className="bg-surface-muted text-xs text-foreground-subtle">
                        <tr>
                          <th className="px-4 py-2 font-medium">Unified Field</th>
                          <th className="px-4 py-2 font-medium">Confluence Field</th>
                          <th className="px-4 py-2 font-medium">Type</th>
                          <th className="px-4 py-2 font-medium">Description</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border">
                        {m.fields.map((f) => (
                          <tr key={f.field}>
                            <td className="px-4 py-2 font-mono text-xs font-medium">{f.field}</td>
                            <td className="px-4 py-2 font-mono text-xs text-foreground-muted">{f.confluenceField}</td>
                            <td className="px-4 py-2 text-foreground-muted">{f.type}</td>
                            <td className="px-4 py-2 text-xs text-foreground-subtle">{f.description}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : tab === "mapping" ? (
        <div>
          <div className="relative mb-3 max-w-xs">
            <Search className="pointer-events-none absolute left-2.5 top-2.5 h-4 w-4 text-foreground-subtle" aria-hidden />
            <input className="input pl-8" placeholder="Search mappings" value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>
          <div className="overflow-x-auto rounded-lg border border-border">
            <table className="w-full text-left text-sm">
              <thead className="bg-surface-muted text-xs text-foreground-subtle">
                <tr>
                  <th className="px-4 py-2 font-medium">Confluence</th>
                  <th className="px-4 py-2 font-medium">Tartan</th>
                  <th className="px-4 py-2 font-medium">Fidelity</th>
                  <th className="px-4 py-2 font-medium">Plane</th>
                  <th className="px-4 py-2 font-medium">Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filteredMapping.map((r) => (
                  <tr key={r.confluence}>
                    <td className="px-4 py-2 font-medium">{r.confluence}</td>
                    <td className="px-4 py-2 text-foreground-muted">{r.tartan}</td>
                    <td className="px-4 py-2"><Badge tone={FIDELITY_TONE[r.fidelity]}>{r.fidelity.replace("_", " ")}</Badge></td>
                    <td className="px-4 py-2"><Badge tone={r.plane === "action" ? "warning" : "neutral"}>{r.plane}</Badge></td>
                    <td className="px-4 py-2 text-xs text-foreground-subtle">{r.notes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          {API_COVERAGE.map((group) => (
            <div key={group.group}>
              <p className="mb-2 text-sm font-semibold">{group.group}</p>
              <div className="overflow-x-auto rounded-lg border border-border">
                <table className="w-full text-left text-sm">
                  <thead className="bg-surface-muted text-xs text-foreground-subtle">
                    <tr>
                      <th className="px-4 py-2 font-medium">Method</th>
                      <th className="px-4 py-2 font-medium">Classification</th>
                      <th className="px-4 py-2 font-medium">Models</th>
                      <th className="px-4 py-2 font-medium">Plane</th>
                      <th className="px-4 py-2 font-medium">Status</th>
                      <th className="px-4 py-2 font-medium">Notes</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {group.rows.map((r) => (
                      <tr key={r.method}>
                        <td className="px-4 py-2 font-medium">{r.method}</td>
                        <td className="px-4 py-2 text-foreground-muted">{r.classification}</td>
                        <td className="px-4 py-2 text-foreground-muted">{r.models}</td>
                        <td className="px-4 py-2"><Badge tone={r.plane === "action" ? "warning" : "neutral"}>{r.plane}</Badge></td>
                        <td className="px-4 py-2"><Badge tone={STATUS_TONE[r.status]}>{r.status}</Badge></td>
                        <td className="px-4 py-2 text-xs text-foreground-subtle">{r.notes}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      )}
    </AppShell>
  );
}
