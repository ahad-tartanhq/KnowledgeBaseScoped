"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { KnowledgeConnection } from "@/domain/knowledge/models";
import { DEFAULT_CONNECTION } from "@/mocks/fixtures/connections";

interface ConnectionsStore {
  connections: KnowledgeConnection[];
  addConnection: (connection: KnowledgeConnection) => void;
  updateConnection: (id: string, patch: Partial<KnowledgeConnection>) => void;
  getConnection: (id: string) => KnowledgeConnection | undefined;
  resetToSeed: () => void;
}

export const useConnectionsStore = create<ConnectionsStore>()(
  persist(
    (set, get) => ({
      connections: [DEFAULT_CONNECTION],
      addConnection: (connection) => set((s) => ({ connections: [...s.connections, connection] })),
      updateConnection: (id, patch) =>
        set((s) => ({
          connections: s.connections.map((c) => (c.id === id ? { ...c, ...patch } : c)),
        })),
      getConnection: (id) => get().connections.find((c) => c.id === id),
      resetToSeed: () => set({ connections: [DEFAULT_CONNECTION] }),
    }),
    { name: "hyperkb-connections" },
  ),
);
