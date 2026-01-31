export interface NavItem {
  title: string;
  href: string;
  children?: NavItem[];
}

export interface NavSection {
  title: string;
  items: NavItem[];
}

export const navigation: NavSection[] = [
  {
    title: "Getting Started",
    items: [
      { title: "Introduction", href: "/" },
      { title: "Glossary", href: "/glossary" },
    ],
  },
  {
    title: "Okta AI",
    items: [
      { title: "Overview", href: "/okta-ai" },
      { title: "Identity Threat Protection", href: "/okta-ai/identity-threat-protection" },
      { title: "Adaptive MFA", href: "/okta-ai/adaptive-mfa" },
      { title: "User Behavior Analytics", href: "/okta-ai/user-behavior-analytics" },
      { title: "Governance & Lifecycle", href: "/okta-ai/governance" },
    ],
  },
  {
    title: "Okta Secures AI",
    items: [
      { title: "Overview", href: "/okta-secures-ai" },
      { title: "Agent Identity", href: "/okta-secures-ai/agent-identity" },
      { title: "Agent Access Control", href: "/okta-secures-ai/agent-access-control" },
      { title: "Agent Governance", href: "/okta-secures-ai/agent-governance" },
      { title: "Agentic Workflows", href: "/okta-secures-ai/agentic-workflows" },
      { title: "Sales & Positioning", href: "/okta-secures-ai/sales-positioning" },
    ],
  },
  {
    title: "Auth0 for AI",
    items: [
      { title: "Overview", href: "/auth0-ai" },
      { title: "GenAI Authentication", href: "/auth0-ai/genai-authentication" },
      { title: "Agent Authorization", href: "/auth0-ai/agent-authorization" },
      { title: "Token Management", href: "/auth0-ai/token-management" },
      { title: "API Security", href: "/auth0-ai/api-security" },
      { title: "Sales & Positioning", href: "/auth0-ai/sales-positioning" },
    ],
  },
];

export function getAllPages(): { title: string; href: string }[] {
  const pages: { title: string; href: string }[] = [];
  for (const section of navigation) {
    for (const item of section.items) {
      pages.push({ title: item.title, href: item.href });
    }
  }
  return pages;
}

export function getPageIndex(href: string): number {
  const pages = getAllPages();
  return pages.findIndex((p) => p.href === href);
}

export function getPrevPage(href: string): { title: string; href: string } | null {
  const pages = getAllPages();
  const index = getPageIndex(href);
  if (index > 0) {
    return pages[index - 1];
  }
  return null;
}

export function getNextPage(href: string): { title: string; href: string } | null {
  const pages = getAllPages();
  const index = getPageIndex(href);
  if (index >= 0 && index < pages.length - 1) {
    return pages[index + 1];
  }
  return null;
}
