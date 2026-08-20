import type { KnowledgePrincipal } from "@/domain/knowledge/models";

export const PRINCIPALS: KnowledgePrincipal[] = [
  { id: "principal-priya-shah", type: "user", displayName: "Priya Shah", email: "priya.shah@tartanhq.com", emailHidden: false, isActive: true, departedAt: null, avatarColor: "#4f46e5" },
  { id: "principal-marcus-webb", type: "user", displayName: "Marcus Webb", email: "marcus.webb@acme.example", emailHidden: false, isActive: true, departedAt: null, avatarColor: "#059669" },
  { id: "principal-elena-rossi", type: "user", displayName: "Elena Rossi", email: "elena.rossi@acme.example", emailHidden: false, isActive: true, departedAt: null, avatarColor: "#d97706" },
  { id: "principal-sam-okafor", type: "user", displayName: "Sam Okafor", email: "sam.okafor@acme.example", emailHidden: false, isActive: true, departedAt: null, avatarColor: "#2563eb" },
  { id: "principal-jamie-lin", type: "user", displayName: "Jamie Lin", email: "jamie.lin@partner-co.example", emailHidden: false, isActive: true, departedAt: null, avatarColor: "#be185d" },
  { id: "principal-no-access", type: "user", displayName: "Unlinked Identity", email: null, emailHidden: true, isActive: true, departedAt: null, avatarColor: "#6b7280" },
  { id: "principal-nadia-khan", type: "user", displayName: "Nadia Khan", email: "nadia.khan@acme.example", emailHidden: false, isActive: true, departedAt: null, avatarColor: "#7c3aed" },
  { id: "principal-tom-reyes", type: "user", displayName: "Tom Reyes", email: "tom.reyes@acme.example", emailHidden: false, isActive: true, departedAt: null, avatarColor: "#0891b2" },
  { id: "principal-lucia-fernandez", type: "user", displayName: "Lucia Fernandez", email: "lucia.fernandez@acme.example", emailHidden: false, isActive: true, departedAt: null, avatarColor: "#c2410c" },
  { id: "principal-dev-patel", type: "user", displayName: "Dev Patel", email: "dev.patel@acme.example", emailHidden: false, isActive: true, departedAt: null, avatarColor: "#15803d" },
  { id: "principal-hannah-cole", type: "user", displayName: "Hannah Cole", email: "hannah.cole@acme.example", emailHidden: false, isActive: true, departedAt: null, avatarColor: "#9333ea" },
  {
    id: "principal-former-employee",
    type: "user",
    displayName: "Ravi Menon (departed)",
    email: null,
    emailHidden: true,
    isActive: false,
    departedAt: "2025-11-14T00:00:00.000Z",
    avatarColor: "#78716c",
  },
  { id: "principal-security-group", type: "group", displayName: "Security Reviewers", email: null, emailHidden: true, isActive: true, departedAt: null, avatarColor: "#dc2626" },
  { id: "principal-eng-group", type: "group", displayName: "Engineering", email: null, emailHidden: true, isActive: true, departedAt: null, avatarColor: "#0891b2" },
  { id: "principal-everyone", type: "everyone", displayName: "Everyone at Acme", email: null, emailHidden: true, isActive: true, departedAt: null, avatarColor: "#6b7280" },
  { id: "principal-confluence-service", type: "service_account", displayName: "confluence-service@acme.example", email: "confluence-service@acme.example", emailHidden: false, isActive: true, departedAt: null, avatarColor: "#334155" },
];

export function getPrincipal(id: string): KnowledgePrincipal {
  return PRINCIPALS.find((p) => p.id === id) ?? PRINCIPALS[5];
}
