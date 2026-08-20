export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Overview", href: "/overview" },
  { label: "Connections", href: "/connections" },
  {
    label: "Knowledge",
    href: "/knowledge",
    children: [
      { label: "Directory", href: "/knowledge/directory" },
      { label: "Spaces", href: "/knowledge/spaces" },
      { label: "Updates", href: "/knowledge/updates" },
      { label: "Ask Knowledge", href: "/knowledge/query" },
    ],
  },
  { label: "Actions", href: "/actions" },
  { label: "Activity", href: "/activity" },
  {
    label: "Settings",
    href: "/settings/knowledge-base",
    children: [
      { label: "Data Models", href: "/settings/knowledge-base/data-models" },
      { label: "Permissions", href: "/settings/knowledge-base/permissions" },
      { label: "API Mapping", href: "/settings/knowledge-base/api-mapping" },
      { label: "Provider Capabilities", href: "/settings/knowledge-base/provider-capabilities" },
    ],
  },
  { label: "Prototype Guide", href: "/prototype-guide" },
];
