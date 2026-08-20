"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { KnowledgeComment } from "@/domain/knowledge/models";

interface KnowledgeMutationsStore {
  taskStatusOverrides: Record<string, "open" | "completed">;
  extraComments: KnowledgeComment[];
  itemTitleOverrides: Record<string, string>;
  itemVersionOverrides: Record<string, number>;
  setTaskStatus: (taskId: string, status: "open" | "completed") => void;
  addComment: (comment: KnowledgeComment) => void;
  setItemTitle: (itemId: string, title: string) => void;
  bumpItemVersion: (itemId: string, version: number) => void;
  reset: () => void;
}

export const useKnowledgeMutationsStore = create<KnowledgeMutationsStore>()(
  persist(
    (set) => ({
      taskStatusOverrides: {},
      extraComments: [],
      itemTitleOverrides: {},
      itemVersionOverrides: {},
      setTaskStatus: (taskId, status) =>
        set((s) => ({ taskStatusOverrides: { ...s.taskStatusOverrides, [taskId]: status } })),
      addComment: (comment) => set((s) => ({ extraComments: [...s.extraComments, comment] })),
      setItemTitle: (itemId, title) => set((s) => ({ itemTitleOverrides: { ...s.itemTitleOverrides, [itemId]: title } })),
      bumpItemVersion: (itemId, version) => set((s) => ({ itemVersionOverrides: { ...s.itemVersionOverrides, [itemId]: version } })),
      reset: () => set({ taskStatusOverrides: {}, extraComments: [], itemTitleOverrides: {}, itemVersionOverrides: {} }),
    }),
    { name: "hyperkb-mutations" },
  ),
);
