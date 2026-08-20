import type { PersonaId } from "../enums";

export interface Persona {
  id: PersonaId;
  name: string;
  role: string;
  description: string;
  principalId: string;
  canConfigureConnections: boolean;
  canViewAclInternals: boolean;
  canViewProviderPayloads: boolean;
  canApproveHighRiskActions: boolean;
  canEnableLowRiskActions: boolean;
  visibleContainerIds: string[] | "all";
  canSeeRestrictedContent: boolean;
}

export const PERSONAS: Record<PersonaId, Persona> = {
  platform_admin: {
    id: "platform_admin",
    name: "Priya Shah",
    role: "Tartan Platform Administrator",
    description: "Full visibility across connectors, permission diagnostics, and audit logs.",
    principalId: "principal-priya-shah",
    canConfigureConnections: true,
    canViewAclInternals: true,
    canViewProviderPayloads: true,
    canApproveHighRiskActions: true,
    canEnableLowRiskActions: true,
    visibleContainerIds: "all",
    canSeeRestrictedContent: true,
  },
  client_admin: {
    id: "client_admin",
    name: "Marcus Webb",
    role: "Client Administrator",
    description: "Configures the Knowledge Base connection and browses everything the source identity can see.",
    principalId: "principal-marcus-webb",
    canConfigureConnections: true,
    canViewAclInternals: true,
    canViewProviderPayloads: false,
    canApproveHighRiskActions: false,
    canEnableLowRiskActions: true,
    visibleContainerIds: "all",
    canSeeRestrictedContent: true,
  },
  corporate_admin: {
    id: "corporate_admin",
    name: "Elena Rossi",
    role: "Corporate Administrator",
    description: "Authorises Confluence, reviews scope, browses permitted content, runs queries.",
    principalId: "principal-elena-rossi",
    canConfigureConnections: false,
    canViewAclInternals: false,
    canViewProviderPayloads: false,
    canApproveHighRiskActions: false,
    canEnableLowRiskActions: false,
    visibleContainerIds: "all",
    canSeeRestrictedContent: false,
  },
  employee: {
    id: "employee",
    name: "Sam Okafor",
    role: "Standard Employee",
    description: "Browses permitted knowledge, searches, asks questions, opens citations.",
    principalId: "principal-sam-okafor",
    canConfigureConnections: false,
    canViewAclInternals: false,
    canViewProviderPayloads: false,
    canApproveHighRiskActions: false,
    canEnableLowRiskActions: false,
    visibleContainerIds: ["container-people", "container-eng", "container-product", "container-support"],
    canSeeRestrictedContent: false,
  },
  external_collaborator: {
    id: "external_collaborator",
    name: "Jamie Lin",
    role: "External Collaborator",
    description: "Sees only a small subset of partner-facing content.",
    principalId: "principal-jamie-lin",
    canConfigureConnections: false,
    canViewAclInternals: false,
    canViewProviderPayloads: false,
    canApproveHighRiskActions: false,
    canEnableLowRiskActions: false,
    visibleContainerIds: ["container-partner"],
    canSeeRestrictedContent: false,
  },
  no_access: {
    id: "no_access",
    name: "Unlinked Identity",
    role: "No-Access User",
    description: "Demonstrates fail-closed behaviour: no confirmed identity link, no visible content.",
    principalId: "principal-no-access",
    canConfigureConnections: false,
    canViewAclInternals: false,
    canViewProviderPayloads: false,
    canApproveHighRiskActions: false,
    canEnableLowRiskActions: false,
    visibleContainerIds: [],
    canSeeRestrictedContent: false,
  },
};

export const PERSONA_LIST: Persona[] = Object.values(PERSONAS);
