"use client";

import { useState } from "react";
import { PageNavigation } from "@/components";

interface GlossaryTerm {
  term: string;
  definition: string;
  category: string;
  related?: string[];
}

const glossaryTerms: GlossaryTerm[] = [
  {
    term: "A2A",
    definition: "Application-to-Application authentication. A pattern where applications authenticate directly with each other without user involvement, commonly used for backend services and microservices communication.",
    category: "Authentication",
    related: ["M2M", "OAuth 2.0"],
  },
  {
    term: "Adaptive MFA",
    definition: "Multi-factor authentication that dynamically adjusts security requirements based on risk signals, user behavior, and context. Higher risk situations trigger additional authentication steps.",
    category: "Authentication",
    related: ["MFA", "Risk Score"],
  },
  {
    term: "Agentic AI",
    definition: "AI systems that can autonomously plan, make decisions, and take actions to accomplish goals. Unlike traditional AI that responds to prompts, agentic AI can operate independently over extended periods.",
    category: "AI Concepts",
    related: ["MCP", "Tool Use"],
  },
  {
    term: "CIBA",
    definition: "Client Initiated Backchannel Authentication. An OAuth 2.0 extension that allows applications to initiate user authentication through a backchannel, enabling decoupled authentication flows where the user authenticates on a different device.",
    category: "Authentication",
    related: ["OAuth 2.0", "Async Authorization"],
  },
  {
    term: "DPoP",
    definition: "Demonstrating Proof-of-Possession. A security mechanism that binds access tokens to a specific client using cryptographic proofs, preventing token theft and replay attacks. Essential for securing AI agent credentials.",
    category: "Security",
    related: ["Token Binding", "mTLS"],
  },
  {
    term: "FGA",
    definition: "Fine-Grained Authorization. An authorization model based on relationships between entities, enabling precise access control decisions. Okta FGA implements the Zanzibar model for scalable, relationship-based permissions.",
    category: "Authorization",
    related: ["ReBAC", "Zanzibar", "RBAC"],
  },
  {
    term: "GenAI",
    definition: "Generative AI. AI systems capable of creating new content including text, images, code, and other media. Examples include large language models (LLMs) like GPT-4 and Claude.",
    category: "AI Concepts",
    related: ["LLM", "RAG"],
  },
  {
    term: "ITP",
    definition: "Identity Threat Protection. Okta's AI-powered security layer that detects and responds to identity-based threats in real-time, including session hijacking, credential stuffing, and account takeover attempts.",
    category: "Security",
    related: ["UBA", "Risk Score"],
  },
  {
    term: "LLM",
    definition: "Large Language Model. A type of AI model trained on vast amounts of text data that can understand and generate human-like text. Used as the foundation for conversational AI and agentic systems.",
    category: "AI Concepts",
    related: ["GenAI", "RAG"],
  },
  {
    term: "M2M",
    definition: "Machine-to-Machine. Communication and authentication between software systems without human involvement. Uses client credentials flow in OAuth 2.0.",
    category: "Authentication",
    related: ["A2A", "Client Credentials"],
  },
  {
    term: "MCP",
    definition: "Model Context Protocol. An open protocol for connecting AI models to external tools and data sources. Enables AI agents to interact with APIs, databases, and services in a standardized way.",
    category: "AI Infrastructure",
    related: ["Tool Use", "Agentic AI"],
  },
  {
    term: "MFA",
    definition: "Multi-Factor Authentication. Security process requiring users to verify their identity through multiple independent factors: something you know (password), something you have (device), or something you are (biometric).",
    category: "Authentication",
    related: ["Adaptive MFA", "TOTP"],
  },
  {
    term: "mTLS",
    definition: "Mutual Transport Layer Security. A security protocol where both client and server authenticate each other using certificates, providing strong identity verification for machine-to-machine communication.",
    category: "Security",
    related: ["DPoP", "Certificate-Based Auth"],
  },
  {
    term: "OAuth 2.0",
    definition: "An authorization framework that enables applications to obtain limited access to user accounts on third-party services. The foundation for modern API security and delegated authorization.",
    category: "Authorization",
    related: ["OIDC", "Access Token", "Refresh Token"],
  },
  {
    term: "OIDC",
    definition: "OpenID Connect. An identity layer built on top of OAuth 2.0 that allows clients to verify user identity and obtain basic profile information. Adds authentication to OAuth's authorization capabilities.",
    category: "Authentication",
    related: ["OAuth 2.0", "ID Token"],
  },
  {
    term: "RAG",
    definition: "Retrieval-Augmented Generation. A technique that enhances AI responses by retrieving relevant information from a knowledge base before generating output. Requires careful permission filtering to prevent data leakage.",
    category: "AI Infrastructure",
    related: ["LLM", "Vector Database"],
  },
  {
    term: "RBAC",
    definition: "Role-Based Access Control. An authorization model where permissions are assigned to roles, and users are assigned to roles. Simpler than FGA but less flexible for complex access patterns.",
    category: "Authorization",
    related: ["FGA", "ReBAC", "Permissions"],
  },
  {
    term: "ReBAC",
    definition: "Relationship-Based Access Control. An authorization model where access decisions are based on relationships between entities (e.g., 'user is owner of document'). More flexible than RBAC for complex permissions.",
    category: "Authorization",
    related: ["FGA", "RBAC", "Zanzibar"],
  },
  {
    term: "Risk Score",
    definition: "A numerical assessment of threat level based on behavioral analysis, device signals, network characteristics, and other context. Used to make adaptive security decisions.",
    category: "Security",
    related: ["UBA", "Adaptive MFA", "ITP"],
  },
  {
    term: "Token Binding",
    definition: "Security mechanism that cryptographically binds tokens to specific clients or sessions, preventing token theft and replay attacks. DPoP is a common implementation.",
    category: "Security",
    related: ["DPoP", "Access Token"],
  },
  {
    term: "Tool Use",
    definition: "The capability of AI agents to interact with external tools and APIs to accomplish tasks. Includes making API calls, querying databases, and executing code.",
    category: "AI Infrastructure",
    related: ["MCP", "Agentic AI", "Function Calling"],
  },
  {
    term: "UBA",
    definition: "User Behavior Analytics. Security technology that analyzes user activity patterns to detect anomalies and potential threats. A key component of Okta AI's threat detection capabilities.",
    category: "Security",
    related: ["ITP", "Risk Score", "Anomaly Detection"],
  },
  {
    term: "XAA",
    definition: "Extended Async Authorization. A pattern combining CIBA with relationship-based authorization for AI agent workflows. Enables human-in-the-loop approvals for sensitive agent actions.",
    category: "Authorization",
    related: ["CIBA", "FGA", "Human-in-the-Loop"],
  },
  {
    term: "Zanzibar",
    definition: "Google's global authorization system that inspired modern relationship-based access control. Uses tuples (user, relation, object) to express permissions. Okta FGA is based on this model.",
    category: "Authorization",
    related: ["FGA", "ReBAC", "Tuple"],
  },
];

const categories = [...new Set(glossaryTerms.map((t) => t.category))].sort();

export default function GlossaryPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const filteredTerms = glossaryTerms
    .filter((term) => {
      const matchesSearch =
        searchQuery === "" ||
        term.term.toLowerCase().includes(searchQuery.toLowerCase()) ||
        term.definition.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory =
        !selectedCategory || term.category === selectedCategory;
      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => a.term.localeCompare(b.term));

  return (
    <div className="prose">
      <h1>Glossary</h1>
      <p>
        Key terms and concepts used throughout the Learn Okta AI documentation.
      </p>

      {/* Search and Filter */}
      <div className="not-prose flex flex-col gap-3 sm:gap-4 my-4 sm:my-6">
        <div className="relative">
          <input
            type="text"
            placeholder="Search terms..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-10 sm:h-11 pl-10 pr-4 text-sm sm:text-base rounded-lg border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:border-gray-700 dark:bg-gray-800 dark:text-white"
          />
          <svg
            className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>
        {/* Horizontally scrollable on mobile */}
        <div className="flex gap-2 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap sm:overflow-visible">
          <button
            onClick={() => setSelectedCategory(null)}
            className={`flex-shrink-0 px-3 py-2 text-sm rounded-lg transition-colors active:scale-95 ${
              !selectedCategory
                ? "bg-blue-600 text-white"
                : "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 active:bg-gray-300 dark:active:bg-gray-600"
            }`}
          >
            All
          </button>
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`flex-shrink-0 px-3 py-2 text-sm rounded-lg transition-colors whitespace-nowrap active:scale-95 ${
                selectedCategory === category
                  ? "bg-blue-600 text-white"
                  : "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 active:bg-gray-300 dark:active:bg-gray-600"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Terms List */}
      <div className="not-prose space-y-4">
        {filteredTerms.map((item) => (
          <div
            key={item.term}
            className="p-4 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900"
          >
            <div className="flex items-start justify-between gap-4 mb-2">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                {item.term}
              </h3>
              <span className="flex-shrink-0 px-2 py-1 text-xs font-medium rounded bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400">
                {item.category}
              </span>
            </div>
            <p className="text-gray-700 dark:text-gray-300 text-sm mb-3">
              {item.definition}
            </p>
            {item.related && item.related.length > 0 && (
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs text-gray-500 dark:text-gray-400">
                  Related:
                </span>
                {item.related.map((rel) => (
                  <span
                    key={rel}
                    className="px-2 py-0.5 text-xs rounded bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300"
                  >
                    {rel}
                  </span>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      {filteredTerms.length === 0 && (
        <div className="not-prose text-center py-12">
          <p className="text-gray-500 dark:text-gray-400">
            No terms found matching your search.
          </p>
        </div>
      )}

      <PageNavigation />
    </div>
  );
}
