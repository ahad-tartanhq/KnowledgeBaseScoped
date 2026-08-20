"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AppShell } from "@/components/app-shell/app-shell";
import { Card, CardBody } from "@/components/shared/card";
import { Badge } from "@/components/shared/badge";
import { Button } from "@/components/shared/button";
import { useActivePersona } from "@/stores/persona-store";
import { useQueryHistoryStore } from "@/stores/query-history-store";
import { buildAnswer, type QueryAnswerResult } from "@/domain/knowledge/queries/answer-engine";
import { canPersonaRunLiveRefresh } from "@/domain/knowledge/permissions/access";
import { formatDateTime } from "@/lib/format";
import { cn } from "@/lib/cn";
import { AlertTriangle, Loader2, Sparkles, RefreshCw, History, Trash2 } from "lucide-react";

const SUGGESTED_QUESTIONS = [
  "What is our refund policy for annual subscriptions?",
  "Summarise the employee onboarding process.",
  "Which pages describe SOC 2 access controls?",
  "What changed in the travel policy?",
  "Which policies have not been updated in the last year?",
  "Find the payment gateway incident runbook.",
  "Show open tasks in the Operations space.",
  "Compare the current policy with its previous version.",
  "Which documentation is owned by former employees?",
];

const STAGES = [
  "Understanding query",
  "Applying permission filters",
  "Searching indexed knowledge",
  "Reranking evidence",
  "Building grounded context",
  "Validating citations",
  "Generating answer",
];

const WARNING_STYLE: Record<string, { tone: "warning" | "danger" | "info"; label: string }> = {
  stale: { tone: "warning", label: "Stale content warning" },
  conflicting: { tone: "warning", label: "Conflicting evidence" },
  insufficient: { tone: "info", label: "Insufficient evidence" },
  restricted: { tone: "danger", label: "Restricted evidence" },
};

export default function AskKnowledgePage() {
  const persona = useActivePersona();
  const history = useQueryHistoryStore((s) => s.entries);
  const addEntry = useQueryHistoryStore((s) => s.addEntry);
  const clearHistory = useQueryHistoryStore((s) => s.clear);

  const [queryText, setQueryText] = useState("");
  const [retrievalMode, setRetrievalMode] = useState<"hybrid" | "semantic" | "keyword">("hybrid");
  const [includeComments, setIncludeComments] = useState(true);
  const [liveRefresh, setLiveRefresh] = useState(false);
  const [status, setStatus] = useState<"idle" | "thinking" | "answered">("idle");
  const [stageIdx, setStageIdx] = useState(0);
  const [result, setResult] = useState<QueryAnswerResult | null>(null);

  useEffect(() => {
    if (status !== "thinking") return;
    if (stageIdx >= STAGES.length) {
      const t = setTimeout(() => {
        const answer = buildAnswer(queryText, persona, liveRefresh);
        setResult(answer);
        setStatus("answered");
        addEntry({
          id: `query-${Math.random().toString(36).slice(2, 10)}`,
          query: queryText,
          timestampIso: new Date().toISOString(),
          matchedItemCount: answer.matchedItemCount,
          warningType: answer.warningType,
        });
      }, 0);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setStageIdx((i) => i + 1), 320);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status, stageIdx]);

  function runQuery(text: string) {
    setQueryText(text);
    setResult(null);
    setStageIdx(0);
    setStatus("thinking");
  }

  return (
    <AppShell title="Ask Knowledge" description="Ask natural-language questions grounded in synchronised Confluence knowledge.">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          <Card>
            <CardBody className="space-y-3">
              <textarea
                className="input min-h-24 py-2"
                placeholder="Ask a question about your organisation's knowledge..."
                value={queryText}
                onChange={(e) => setQueryText(e.target.value)}
              />
              <div className="flex flex-wrap items-center gap-3 text-xs text-foreground-muted">
                <RetrievalModePicker value={retrievalMode} onChange={setRetrievalMode} />
                <label className="flex items-center gap-1.5">
                  <input type="checkbox" checked={includeComments} onChange={(e) => setIncludeComments(e.target.checked)} className="h-3.5 w-3.5 accent-brand-500" />
                  Include comments
                </label>
                {canPersonaRunLiveRefresh(persona) && (
                  <label className="flex items-center gap-1.5">
                    <input type="checkbox" checked={liveRefresh} onChange={(e) => setLiveRefresh(e.target.checked)} className="h-3.5 w-3.5 accent-brand-500" />
                    Live refresh (passthrough)
                  </label>
                )}
              </div>
              <div className="flex justify-end">
                <Button variant="primary" disabled={!queryText.trim() || status === "thinking"} onClick={() => runQuery(queryText)}>
                  <Sparkles className="h-3.5 w-3.5" aria-hidden /> Ask
                </Button>
              </div>
            </CardBody>
          </Card>

          {status === "idle" && (
            <div>
              <p className="mb-2 text-sm font-semibold">Suggested questions</p>
              <div className="flex flex-wrap gap-2">
                {SUGGESTED_QUESTIONS.map((q) => (
                  <button
                    key={q}
                    onClick={() => runQuery(q)}
                    className="rounded-full border border-border-strong px-3 py-1.5 text-xs text-foreground-muted hover:border-brand-500 hover:text-brand-700"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>
          )}

          {status === "thinking" && (
            <Card>
              <CardBody className="space-y-1.5">
                {STAGES.map((s, i) => (
                  <div key={s} className="flex items-center gap-2 text-sm">
                    {i < stageIdx ? (
                      <span className="h-3.5 w-3.5 rounded-full bg-success-600" />
                    ) : i === stageIdx ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin text-brand-500" aria-hidden />
                    ) : (
                      <span className="h-3.5 w-3.5 rounded-full border border-border-strong" />
                    )}
                    <span className={i <= stageIdx ? "text-foreground" : "text-foreground-subtle"}>{s}</span>
                  </div>
                ))}
              </CardBody>
            </Card>
          )}

          {status === "answered" && result && (
            <div className="space-y-4">
              {result.warningType && (
                <div
                  className={cn(
                    "flex items-start gap-2 rounded-md px-3 py-2 text-sm",
                    result.warningType === "restricted" ? "bg-danger-50 text-danger-700" :
                    result.warningType === "insufficient" ? "bg-info-50 text-info-700" : "bg-warning-50 text-warning-700",
                  )}
                >
                  <AlertTriangle className="mt-0.5 h-4 w-4 flex-shrink-0" aria-hidden />
                  <div>
                    <p className="font-medium">{WARNING_STYLE[result.warningType].label}</p>
                    <p>{result.warningMessage}</p>
                  </div>
                </div>
              )}

              {result.answer && (
                <Card>
                  <CardBody className="space-y-3">
                    <p className="text-sm leading-6">{result.answer}</p>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-foreground-subtle">
                      <span>{result.matchedItemCount} items matched</span>
                      <span>·</span>
                      <span>{result.matchedSpaceCount} Spaces</span>
                      {result.filtersApplied.map((f) => (
                        <Badge key={f} tone="neutral">{f}</Badge>
                      ))}
                      {result.liveRefreshed && <Badge tone="info"><RefreshCw className="h-3 w-3" aria-hidden /> Live refreshed</Badge>}
                    </div>
                    <p className="text-xs text-foreground-subtle">{result.freshnessNote}</p>
                  </CardBody>
                </Card>
              )}

              {result.citations.length > 0 && (
                <div>
                  <p className="mb-2 text-sm font-semibold">Citations</p>
                  <div className="space-y-2">
                    {result.citations.map((c) => (
                      <Link key={c.id} href={`/knowledge/items/${c.itemId}`} className="focus-ring block rounded-md border border-border p-3 hover:border-border-strong">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium">{c.itemTitle}</span>
                          <span className="text-xs text-foreground-subtle">{c.containerKey} · v{c.version}</span>
                        </div>
                        <p className="mt-1 text-xs text-foreground-subtle">{c.headingPath.join(" > ")} · updated {formatDateTime(c.updatedAt)}</p>
                        <p className="mt-1 text-sm text-foreground-muted">{c.snippet}</p>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              <Button variant="secondary" size="sm" onClick={() => setStatus("idle")}>Ask another question</Button>
            </div>
          )}
        </div>

        <div>
          <div className="mb-2 flex items-center justify-between">
            <p className="flex items-center gap-1.5 text-sm font-semibold">
              <History className="h-3.5 w-3.5" aria-hidden /> Query history
            </p>
            {history.length > 0 && (
              <button onClick={clearHistory} className="focus-ring text-xs text-foreground-subtle hover:text-danger-600">
                <Trash2 className="h-3.5 w-3.5" aria-hidden />
              </button>
            )}
          </div>
          {history.length === 0 ? (
            <p className="text-sm text-foreground-subtle">No queries yet.</p>
          ) : (
            <div className="space-y-2">
              {history.map((h) => (
                <button
                  key={h.id}
                  onClick={() => runQuery(h.query)}
                  className="focus-ring block w-full rounded-md border border-border p-2.5 text-left text-sm hover:border-border-strong"
                >
                  <p className="truncate">{h.query}</p>
                  <p className="mt-0.5 text-xs text-foreground-subtle">{formatDateTime(h.timestampIso)} · {h.matchedItemCount} matched</p>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </AppShell>
  );
}

function RetrievalModePicker({
  value,
  onChange,
}: {
  value: "hybrid" | "semantic" | "keyword";
  onChange: (v: "hybrid" | "semantic" | "keyword") => void;
}) {
  return (
    <div className="flex items-center gap-1">
      {(["hybrid", "semantic", "keyword"] as const).map((m) => (
        <button
          key={m}
          onClick={() => onChange(m)}
          className={cn(
            "rounded-full border px-2 py-0.5 capitalize",
            value === m ? "border-brand-500 bg-brand-50 text-brand-700" : "border-border-strong",
          )}
        >
          {m}
        </button>
      ))}
    </div>
  );
}
