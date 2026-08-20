"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { KnowledgeAuthMode } from "@/domain/knowledge/enums";
import type { KnowledgeItemKind, KnowledgeLifecycleState } from "@/domain/knowledge/enums";
import { FULL_CONTEXT_MODELS } from "@/domain/knowledge/queries/model-catalog";

export interface OnboardingScopeDraft {
  spaceIds: string[];
  branchMode: Record<string, "entire_space" | "selected_branches">;
  contentTypes: KnowledgeItemKind[];
  statusFilters: KnowledgeLifecycleState[];
  includeLabels: string[];
  excludeLabels: string[];
  labelMatchMode: "any" | "all";
  createdAfter: string | null;
  updatedAfter: string | null;
  updatedBefore: string | null;
  customDateRange: { start: string; end: string } | null;
}

export interface OnboardingAdvancedConfig {
  commentMode: "none" | "summary" | "full";
  includeInlineComments: boolean;
  includeResolvedComments: boolean;
  attachmentMode: "none" | "metadata" | "extract";
  maxAttachmentSizeMb: number;
  versionMode: "current_only" | "metadata_history" | "historical_bodies";
  versionDepth: number;
  propertiesMode: "off" | "selected" | "all";
  engagementEnabled: boolean;
  rawPayloadRetention: boolean;
  failClosedOnUnresolvedAcl: boolean;
}

export interface OnboardingScheduleDraft {
  interval: "daily" | "weekly" | "monthly";
  dayOfWeek: string | null;
  timezone: string;
  syncTime: string | null;
  reconciliationCadence: "daily" | "weekly" | "monthly";
  runInitialSyncImmediately: boolean;
}

export interface OnboardingPermissionsDraft {
  hyperSyncPermissionPolicy: "administrators_only" | "selected_roles" | "all_employees" | "custom";
  passthrough: "disabled" | "administrators_only" | "selected_roles" | "custom";
  actionsEnabled: boolean;
  enabledLowRiskActions: string[];
  acknowledgedSourcePermissions: boolean;
  acknowledgedPartialAcl: boolean;
  acknowledgedAttachmentBehaviour: boolean;
  acknowledgedActionsDisabledByDefault: boolean;
}

export interface OnboardingDraft {
  category: string | null;
  provider: string | null;
  authMode: KnowledgeAuthMode | null;
  authComplete: boolean;
  connectedPrincipalEmail: string | null;
  serviceAccountCredentialName: string | null;
  selectedSiteId: string | null;
  dataModelPackage: "basic_directory" | "full_context" | "custom";
  customEnabledModels: string[];
  enabledUnifiedModels: string[];
  advanced: OnboardingAdvancedConfig;
  scope: OnboardingScopeDraft;
  schedule: OnboardingScheduleDraft;
  permissions: OnboardingPermissionsDraft;
  connectionId: string | null;
}

const DEFAULT_DRAFT: OnboardingDraft = {
  category: null,
  provider: null,
  authMode: null,
  authComplete: false,
  connectedPrincipalEmail: null,
  serviceAccountCredentialName: null,
  selectedSiteId: null,
  dataModelPackage: "full_context",
  customEnabledModels: FULL_CONTEXT_MODELS,
  enabledUnifiedModels: ["Folder", "Article", "Attachment", "User", "Group"],
  advanced: {
    commentMode: "full",
    includeInlineComments: true,
    includeResolvedComments: true,
    attachmentMode: "extract",
    maxAttachmentSizeMb: 50,
    versionMode: "historical_bodies",
    versionDepth: 10,
    propertiesMode: "selected",
    engagementEnabled: false,
    rawPayloadRetention: false,
    failClosedOnUnresolvedAcl: true,
  },
  scope: {
    spaceIds: [],
    branchMode: {},
    contentTypes: ["document"],
    statusFilters: ["current", "draft", "archived"],
    includeLabels: [],
    excludeLabels: [],
    labelMatchMode: "any",
    createdAfter: null,
    updatedAfter: null,
    updatedBefore: null,
    customDateRange: null,
  },
  schedule: {
    interval: "weekly",
    dayOfWeek: null,
    timezone: "Asia/Kolkata",
    syncTime: "04:00",
    reconciliationCadence: "weekly",
    runInitialSyncImmediately: true,
  },
  permissions: {
    hyperSyncPermissionPolicy: "all_employees",
    passthrough: "disabled",
    actionsEnabled: false,
    enabledLowRiskActions: [],
    acknowledgedSourcePermissions: false,
    acknowledgedPartialAcl: false,
    acknowledgedAttachmentBehaviour: false,
    acknowledgedActionsDisabledByDefault: false,
  },
  connectionId: null,
};

interface OnboardingStore {
  draft: OnboardingDraft;
  update: (patch: Partial<OnboardingDraft>) => void;
  updateScope: (patch: Partial<OnboardingScopeDraft>) => void;
  updateAdvanced: (patch: Partial<OnboardingAdvancedConfig>) => void;
  updateSchedule: (patch: Partial<OnboardingScheduleDraft>) => void;
  updatePermissions: (patch: Partial<OnboardingPermissionsDraft>) => void;
  reset: () => void;
}

export const useOnboardingStore = create<OnboardingStore>()(
  persist(
    (set) => ({
      draft: DEFAULT_DRAFT,
      update: (patch) => set((s) => ({ draft: { ...s.draft, ...patch } })),
      updateScope: (patch) => set((s) => ({ draft: { ...s.draft, scope: { ...s.draft.scope, ...patch } } })),
      updateAdvanced: (patch) => set((s) => ({ draft: { ...s.draft, advanced: { ...s.draft.advanced, ...patch } } })),
      updateSchedule: (patch) => set((s) => ({ draft: { ...s.draft, schedule: { ...s.draft.schedule, ...patch } } })),
      updatePermissions: (patch) => set((s) => ({ draft: { ...s.draft, permissions: { ...s.draft.permissions, ...patch } } })),
      reset: () => set({ draft: DEFAULT_DRAFT }),
    }),
    {
      name: "hyperkb-onboarding",
      merge: (persisted, current) => {
        const p = (persisted as Partial<OnboardingStore>) ?? {};
        return {
          ...current,
          ...p,
          draft: { ...current.draft, ...(p.draft ?? {}) },
        };
      },
    },
  ),
);
