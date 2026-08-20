"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { PersonaId } from "@/domain/knowledge/enums";
import { PERSONAS } from "@/domain/knowledge/permissions/personas";

interface PersonaStore {
  personaId: PersonaId;
  setPersonaId: (id: PersonaId) => void;
}

export const usePersonaStore = create<PersonaStore>()(
  persist(
    (set) => ({
      personaId: "platform_admin",
      setPersonaId: (id) => set({ personaId: id }),
    }),
    { name: "hyperkb-persona" },
  ),
);

export function useActivePersona() {
  const personaId = usePersonaStore((s) => s.personaId);
  return PERSONAS[personaId];
}
