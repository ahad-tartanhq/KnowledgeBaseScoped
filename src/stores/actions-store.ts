"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { KnowledgeActionAttempt, KnowledgeActionAudit, KnowledgeActionJob } from "@/domain/knowledge/models";
import { getActionDefinition } from "@/domain/knowledge/actions/catalogue";

interface CreateActionInput {
  actionType: string;
  connectionId: string;
  targetItemId: string;
  targetTitle: string;
  requestedByPrincipalId: string;
  expectedRevision?: number | null;
}

interface ActionsStore {
  jobs: KnowledgeActionJob[];
  attempts: KnowledgeActionAttempt[];
  audits: KnowledgeActionAudit[];
  createJob: (input: CreateActionInput) => KnowledgeActionJob;
  resolveJob: (jobId: string, outcome: "success" | "failure" | "conflict", detail: string, afterState?: string) => void;
  reset: () => void;
}

export const useActionsStore = create<ActionsStore>()(
  persist(
    (set, get) => ({
      jobs: [],
      attempts: [],
      audits: [],
      createJob: (input) => {
        const def = getActionDefinition(input.actionType);
        const id = `job-${Math.random().toString(36).slice(2, 10)}`;
        const job: KnowledgeActionJob = {
          id,
          actionType: input.actionType,
          risk: def?.risk ?? "low",
          connectionId: input.connectionId,
          targetItemId: input.targetItemId,
          targetTitle: input.targetTitle,
          requestedByPrincipalId: input.requestedByPrincipalId,
          requestedAt: new Date().toISOString(),
          requiredPermission: def?.requiredPermission ?? "unknown",
          providerOperationCheck: "supported",
          approvalState: "not_required",
          expectedRevision: input.expectedRevision ?? null,
          idempotencyKey: `idem-${id}`,
          state: "running",
          attemptCount: 0,
          result: null,
          beforeState: null,
          afterState: null,
          completedAt: null,
        };
        set((s) => ({
          jobs: [job, ...s.jobs],
          audits: [
            { id: `audit-${id}-created`, actionJobId: id, actorPrincipalId: input.requestedByPrincipalId, timestamp: job.requestedAt, event: `Requested ${def?.name ?? input.actionType}` },
            ...s.audits,
          ],
        }));
        return get().jobs.find((j) => j.id === id)!;
      },
      resolveJob: (jobId, outcome, detail, afterState) => {
        const now = new Date().toISOString();
        set((s) => ({
          jobs: s.jobs.map((j) =>
            j.id === jobId
              ? {
                  ...j,
                  state: outcome === "success" ? "completed" : outcome === "conflict" ? "conflict" : "failed",
                  attemptCount: j.attemptCount + 1,
                  result: detail,
                  afterState: afterState ?? j.afterState,
                  completedAt: outcome === "success" ? now : j.completedAt,
                }
              : j,
          ),
          attempts: [
            { id: `attempt-${jobId}-${s.attempts.length + 1}`, actionJobId: jobId, attemptedAt: now, outcome, detail },
            ...s.attempts,
          ],
          audits: [
            { id: `audit-${jobId}-${s.audits.length + 1}`, actionJobId: jobId, actorPrincipalId: "system", timestamp: now, event: `${outcome === "success" ? "Completed" : outcome === "conflict" ? "Conflict detected" : "Failed"}: ${detail}` },
            ...s.audits,
          ],
        }));
      },
      reset: () => set({ jobs: [], attempts: [], audits: [] }),
    }),
    { name: "hyperkb-actions" },
  ),
);
