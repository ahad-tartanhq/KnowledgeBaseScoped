import type { KnowledgeSourceWorkspace } from "@/domain/knowledge/models";

export const WORKSPACES: KnowledgeSourceWorkspace[] = [
  {
    id: "workspace-acme-internal",
    name: "Acme Internal Knowledge",
    url: "https://acme.atlassian.net/wiki",
    cloudId: "8f21••••-••••-••••-••••-••••••91a2",
    status: "available",
    previouslyConnected: true,
    isPrimary: true,
    visibleContainerCount: 6,
  },
  {
    id: "workspace-acme-product",
    name: "Acme Product Documentation",
    url: "https://acme-product.atlassian.net/wiki",
    cloudId: "3c47••••-••••-••••-••••-••••••0d5e",
    status: "available",
    previouslyConnected: false,
    isPrimary: false,
    visibleContainerCount: 2,
  },
  {
    id: "workspace-legacy-acme",
    name: "Legacy Acme Workspace",
    url: "https://acme-legacy.atlassian.net/wiki",
    cloudId: "9a10••••-••••-••••-••••-••••••77bb",
    status: "expired",
    previouslyConnected: true,
    isPrimary: false,
    visibleContainerCount: 0,
  },
];
