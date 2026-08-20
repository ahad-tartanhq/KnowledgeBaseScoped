"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface DemoScenarioFlags {
  slowNetwork: boolean;
  authenticationFailure: boolean;
  rateLimiting: boolean;
  partialSync: boolean;
  reauthorisationRequired: boolean;
  parseFailure: boolean;
  oversizedAttachment: boolean;
  versionConflict: boolean;
  staleConnection: boolean;
  passthroughEnabled: boolean;
  lowRiskActionsEnabled: boolean;
  highRiskActionDemo: boolean;
}

export const DEFAULT_SCENARIO_FLAGS: DemoScenarioFlags = {
  slowNetwork: false,
  authenticationFailure: false,
  rateLimiting: false,
  partialSync: false,
  reauthorisationRequired: false,
  parseFailure: false,
  oversizedAttachment: false,
  versionConflict: false,
  staleConnection: false,
  passthroughEnabled: false,
  lowRiskActionsEnabled: true,
  highRiskActionDemo: false,
};

interface DemoStore {
  flags: DemoScenarioFlags;
  panelOpen: boolean;
  toggleFlag: (key: keyof DemoScenarioFlags) => void;
  setPanelOpen: (open: boolean) => void;
  resetDemo: () => void;
}

export const useDemoStore = create<DemoStore>()(
  persist(
    (set) => ({
      flags: DEFAULT_SCENARIO_FLAGS,
      panelOpen: false,
      toggleFlag: (key) =>
        set((state) => ({ flags: { ...state.flags, [key]: !state.flags[key] } })),
      setPanelOpen: (open) => set({ panelOpen: open }),
      resetDemo: () => set({ flags: DEFAULT_SCENARIO_FLAGS }),
    }),
    { name: "hyperkb-demo" },
  ),
);
