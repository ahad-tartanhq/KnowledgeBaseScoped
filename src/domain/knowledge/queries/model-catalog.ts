export interface ModelDefinition {
  id: string;
  name: string;
  group: "core" | "metadata" | "governance" | "retrieval";
  mandatory?: boolean;
  dependsOn?: string[];
}

export const MODEL_CATALOG: ModelDefinition[] = [
  { id: "source_workspaces", name: "Source Workspaces", group: "core" },
  { id: "containers", name: "Containers", group: "core" },
  { id: "knowledge_items", name: "Knowledge Items", group: "core", mandatory: true },
  { id: "revisions", name: "Revisions", group: "core", dependsOn: ["knowledge_items"] },
  { id: "renditions", name: "Renditions", group: "core", dependsOn: ["knowledge_items"] },
  { id: "assets", name: "Assets", group: "core", dependsOn: ["knowledge_items"] },
  { id: "comments", name: "Comments", group: "core", dependsOn: ["knowledge_items", "principals"] },
  { id: "tasks", name: "Tasks", group: "core", dependsOn: ["knowledge_items", "principals"] },
  { id: "hierarchy", name: "Hierarchy Edges", group: "core", dependsOn: ["knowledge_items"] },
  { id: "relations", name: "Relations", group: "core", dependsOn: ["knowledge_items"] },
  { id: "labels", name: "Labels", group: "metadata" },
  { id: "properties", name: "Properties", group: "metadata" },
  { id: "engagement", name: "Engagement", group: "metadata", dependsOn: ["knowledge_items"] },
  { id: "principals", name: "Principals", group: "governance" },
  { id: "roles", name: "Roles", group: "governance", dependsOn: ["principals"] },
  { id: "permission_definitions", name: "Permission Definitions", group: "governance" },
  { id: "permission_grants", name: "Permission Grants", group: "governance", dependsOn: ["principals", "permission_definitions"] },
  { id: "effective_capabilities", name: "Effective Capabilities", group: "governance", dependsOn: ["knowledge_items"] },
  { id: "access_snapshots", name: "Access Snapshots", group: "governance", dependsOn: ["knowledge_items"] },
  { id: "classifications", name: "Classifications", group: "governance" },
  { id: "policies", name: "Policies", group: "governance" },
  { id: "chunks", name: "Chunks", group: "retrieval", dependsOn: ["renditions"] },
  { id: "citations", name: "Citations", group: "retrieval", dependsOn: ["chunks"] },
  { id: "change_events", name: "Change Events", group: "retrieval", dependsOn: ["knowledge_items"] },
  { id: "provider_payload_metadata", name: "Raw Provider Payload Metadata", group: "retrieval", dependsOn: ["knowledge_items"] },
];

export const BASIC_DIRECTORY_MODELS = [
  "source_workspaces",
  "containers",
  "knowledge_items",
  "labels",
  "hierarchy",
];

export const FULL_CONTEXT_MODELS = MODEL_CATALOG.map((m) => m.id);

export function dependentsOf(modelId: string): string[] {
  return MODEL_CATALOG.filter((m) => m.dependsOn?.includes(modelId)).map((m) => m.id);
}

export function dependenciesOf(modelId: string): string[] {
  return MODEL_CATALOG.find((m) => m.id === modelId)?.dependsOn ?? [];
}
