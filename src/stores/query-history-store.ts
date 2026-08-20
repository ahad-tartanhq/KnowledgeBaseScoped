"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface QueryHistoryEntry {
  id: string;
  query: string;
  timestampIso: string;
  matchedItemCount: number;
  warningType: string | null;
}

interface QueryHistoryStore {
  entries: QueryHistoryEntry[];
  addEntry: (entry: QueryHistoryEntry) => void;
  clear: () => void;
}

export const useQueryHistoryStore = create<QueryHistoryStore>()(
  persist(
    (set) => ({
      entries: [],
      addEntry: (entry) => set((s) => ({ entries: [entry, ...s.entries].slice(0, 20) })),
      clear: () => set({ entries: [] }),
    }),
    { name: "hyperkb-query-history" },
  ),
);
