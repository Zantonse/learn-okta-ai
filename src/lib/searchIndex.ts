export interface SearchEntry {
  title: string;
  href: string;
  section: string;
  content: string;
  keywords: string[];
}

// Search index with key content snippets from each page
export const searchIndex: SearchEntry[] = [
  {
    title: "Introduction",
    href: "/",
    section: "Getting Started",
    content: "Learn about Okta's AI-powered identity solutions. Okta AI uses machine learning to enhance security through threat detection, adaptive authentication, and intelligent governance.",
    keywords: ["overview", "getting started", "introduction", "okta ai", "auth0 ai"],
  },
  {
    title: "Glossary",
    href: "/glossary",
    section: "Getting Started",
    content: "Key terms and concepts including DPoP, FGA, MCP, XAA, ReBAC, RAG, CIBA, OAuth, OIDC, and more. Complete reference for identity and AI terminology.",
    keywords: ["glossary", "terms", "definitions", "dpop", "fga", "mcp", "xaa", "rebac", "rag"],
  },
  {
    title: "Overview",
    href: "/okta-ai",
    section: "Okta AI",
    content: "Okta AI enhances identity security with machine learning. Includes Identity Threat Protection, Adaptive MFA, User Behavior Analytics, and AI-powered Governance.",
    keywords: ["okta ai", "machine learning", "threat detection", "adaptive mfa"],
  },
  {
    title: "Identity Threat Protection",
    href: "/okta-ai/identity-threat-protection",
    section: "Okta AI",
    content: "Real-time threat detection using AI. Detects session hijacking, credential stuffing, account takeover, and other identity-based attacks. Integrates with security workflows.",
    keywords: ["itp", "threat protection", "session hijacking", "credential stuffing", "attack detection"],
  },
  {
    title: "Adaptive MFA",
    href: "/okta-ai/adaptive-mfa",
    section: "Okta AI",
    content: "Risk-based multi-factor authentication that adjusts security requirements based on context. Uses behavioral signals, device trust, and network analysis to determine risk.",
    keywords: ["mfa", "adaptive mfa", "multi-factor", "risk-based", "authentication", "device trust"],
  },
  {
    title: "User Behavior Analytics",
    href: "/okta-ai/user-behavior-analytics",
    section: "Okta AI",
    content: "Machine learning analysis of user behavior patterns to detect anomalies. Establishes baselines and identifies deviations indicating potential compromise.",
    keywords: ["uba", "behavior analytics", "anomaly detection", "baseline", "user patterns"],
  },
  {
    title: "Governance & Lifecycle",
    href: "/okta-ai/governance",
    section: "Okta AI",
    content: "AI-powered identity governance and lifecycle management. Automates access reviews, certification campaigns, and role mining with intelligent recommendations.",
    keywords: ["governance", "lifecycle", "access review", "certification", "role mining"],
  },
  {
    title: "Overview",
    href: "/okta-secures-ai",
    section: "Okta Secures AI",
    content: "Secure AI agents and applications with Okta. Covers agent identity, access control, governance, and agentic workflows for enterprise AI deployments.",
    keywords: ["secures ai", "agent security", "ai security", "enterprise ai"],
  },
  {
    title: "Agent Identity",
    href: "/okta-secures-ai/agent-identity",
    section: "Okta Secures AI",
    content: "Establish identity for AI agents. Use service accounts, client credentials, and certificate-based authentication to give agents verifiable identities.",
    keywords: ["agent identity", "service account", "client credentials", "certificate", "machine identity"],
  },
  {
    title: "Agent Access Control",
    href: "/okta-secures-ai/agent-access-control",
    section: "Okta Secures AI",
    content: "Control what AI agents can access. Implement fine-grained authorization with FGA, scope-based permissions, and relationship-based access control.",
    keywords: ["access control", "fga", "fine-grained authorization", "scopes", "permissions", "rebac"],
  },
  {
    title: "Agent Governance",
    href: "/okta-secures-ai/agent-governance",
    section: "Okta Secures AI",
    content: "Govern AI agent permissions and actions. Audit agent activity, enforce policies, and maintain compliance for autonomous AI systems.",
    keywords: ["governance", "audit", "compliance", "policy", "agent audit"],
  },
  {
    title: "Agentic Workflows",
    href: "/okta-secures-ai/agentic-workflows",
    section: "Okta Secures AI",
    content: "Build secure agentic workflows with human-in-the-loop approvals. Use XAA (Extended Async Authorization) and CIBA for sensitive agent operations.",
    keywords: ["agentic", "workflow", "xaa", "ciba", "human-in-the-loop", "approval"],
  },
  {
    title: "Sales & Positioning",
    href: "/okta-secures-ai/sales-positioning",
    section: "Okta Secures AI",
    content: "Sales positioning for Okta Secures AI. Key differentiators, competitive landscape, customer pain points, and value propositions.",
    keywords: ["sales", "positioning", "competitive", "value proposition"],
  },
  {
    title: "Overview",
    href: "/auth0-ai",
    section: "Auth0 for AI",
    content: "Auth0 for AI provides developer-focused tools for securing AI applications. GenAI authentication, agent authorization, token management, and API security.",
    keywords: ["auth0 ai", "developer tools", "genai", "api security"],
  },
  {
    title: "GenAI Authentication",
    href: "/auth0-ai/genai-authentication",
    section: "Auth0 for AI",
    content: "Authenticate users in GenAI applications. Implement login flows, session management, and identity verification for AI-powered experiences.",
    keywords: ["genai", "authentication", "login", "session", "user authentication"],
  },
  {
    title: "Agent Authorization",
    href: "/auth0-ai/agent-authorization",
    section: "Auth0 for AI",
    content: "Authorize AI agent actions with Auth0. Implement token-based authorization, DPoP for token binding, and fine-grained permissions for agent operations.",
    keywords: ["authorization", "agent authorization", "dpop", "token binding", "permissions"],
  },
  {
    title: "Token Management",
    href: "/auth0-ai/token-management",
    section: "Auth0 for AI",
    content: "Manage tokens for AI applications. Token lifecycle, refresh strategies, DPoP binding, and secure token storage for long-running agent operations.",
    keywords: ["token", "token management", "refresh token", "dpop", "token lifecycle"],
  },
  {
    title: "API Security",
    href: "/auth0-ai/api-security",
    section: "Auth0 for AI",
    content: "Secure APIs accessed by AI agents. Implement MCP gateway security, rate limiting, and audit logging for AI-to-API interactions.",
    keywords: ["api security", "mcp", "gateway", "rate limiting", "audit"],
  },
  {
    title: "Sales & Positioning",
    href: "/auth0-ai/sales-positioning",
    section: "Auth0 for AI",
    content: "Sales positioning for Auth0 for AI. Developer experience advantages, integration capabilities, and competitive differentiation.",
    keywords: ["sales", "positioning", "developer experience", "integration"],
  },
];

export function searchContent(query: string): SearchEntry[] {
  if (!query.trim()) return [];

  const normalizedQuery = query.toLowerCase().trim();
  const queryWords = normalizedQuery.split(/\s+/);

  const results: { entry: SearchEntry; score: number }[] = [];

  for (const entry of searchIndex) {
    let score = 0;

    // Title match (highest priority)
    if (entry.title.toLowerCase().includes(normalizedQuery)) {
      score += 100;
    }

    // Keyword match (high priority)
    for (const keyword of entry.keywords) {
      if (keyword.includes(normalizedQuery) || normalizedQuery.includes(keyword)) {
        score += 50;
      }
      for (const word of queryWords) {
        if (keyword.includes(word)) {
          score += 20;
        }
      }
    }

    // Content match
    const contentLower = entry.content.toLowerCase();
    if (contentLower.includes(normalizedQuery)) {
      score += 30;
    }
    for (const word of queryWords) {
      if (word.length > 2 && contentLower.includes(word)) {
        score += 10;
      }
    }

    if (score > 0) {
      results.push({ entry, score });
    }
  }

  // Sort by score descending
  results.sort((a, b) => b.score - a.score);

  return results.map((r) => r.entry);
}

export function getSearchSnippet(content: string, query: string): string {
  const words = query.toLowerCase().split(/\s+/).filter((w) => w.length > 2);
  const contentLower = content.toLowerCase();

  // Find the first match position
  let firstMatch = content.length;
  for (const word of words) {
    const pos = contentLower.indexOf(word);
    if (pos !== -1 && pos < firstMatch) {
      firstMatch = pos;
    }
  }

  // Extract snippet around the match
  const start = Math.max(0, firstMatch - 30);
  const end = Math.min(content.length, firstMatch + 100);

  let snippet = content.slice(start, end);
  if (start > 0) snippet = "..." + snippet;
  if (end < content.length) snippet = snippet + "...";

  return snippet;
}
