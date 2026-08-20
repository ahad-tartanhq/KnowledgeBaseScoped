export interface WizardStep {
  key: string;
  label: string;
  path: string;
}

export const WIZARD_STEPS: WizardStep[] = [
  { key: "category", label: "Category", path: "/connections/new/category" },
  { key: "provider", label: "Provider", path: "/connections/new/knowledge-base/provider" },
  { key: "auth", label: "Authentication", path: "/connections/new/knowledge-base/auth" },
  { key: "site", label: "Site", path: "/connections/new/knowledge-base/site" },
  { key: "discovery", label: "Discovery", path: "/connections/new/knowledge-base/discovery" },
  { key: "scope", label: "Scope", path: "/connections/new/knowledge-base/scope" },
  { key: "models", label: "Data Models", path: "/connections/new/knowledge-base/models" },
  { key: "schedule", label: "Schedule", path: "/connections/new/knowledge-base/schedule" },
  { key: "permissions", label: "Permissions", path: "/connections/new/knowledge-base/permissions" },
  { key: "review", label: "Review", path: "/connections/new/knowledge-base/review" },
];

export function stepIndex(path: string) {
  return WIZARD_STEPS.findIndex((s) => s.path === path);
}
