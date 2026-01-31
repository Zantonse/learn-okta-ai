import { FeatureCard, Callout } from "@/components";
import { PageNavigation } from "@/components/PageNavigation";

export const metadata = {
  title: "Okta Secures AI Overview - OktAIlearn",
  description: "Learn about Okta's Workload Identity strategy for securing AI agents in the enterprise",
};

export default function OktaSecuresAIOverview() {
  return (
    <div className="prose max-w-none">
      <h1>Okta Secures AI</h1>
      <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">
        Enterprise governance and Zero Trust architecture for AI agents. Okta&apos;s
        &quot;Take Okta to the Power of AI&quot; strategy defines agents as first-class
        Workload Principals with automated lifecycle management, secure delegation,
        and fine-grained authorization.
      </p>

      <Callout type="info" title="What is Okta Secures AI?">
        While <strong>Okta AI</strong> uses AI to power Okta products (ITP, Adaptive MFA, UBA),
        <strong> Okta Secures AI</strong> focuses on securing AI agents themselves through
        Okta&apos;s Workload Identity strategy. It provides the governance layer enterprises
        need to safely adopt autonomous AI systems.
      </Callout>

      <h2>The AI Agent Challenge</h2>
      <p>
        The rise of AI agents represents a fundamental shift in the digital landscape.
        Unlike traditional applications with static, predictable behavior, AI agents are
        autonomous systems that can initiate actions, access multiple resources, and
        act on behalf of users&mdash;creating unique identity and security challenges.
      </p>

      <div className="not-prose overflow-x-auto my-6">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-100 dark:bg-gray-800">
              <th className="px-4 py-2 text-left font-semibold text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700">Challenge</th>
              <th className="px-4 py-2 text-left font-semibold text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700">Traditional Apps</th>
              <th className="px-4 py-2 text-left font-semibold text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700">AI Agents</th>
            </tr>
          </thead>
          <tbody className="text-gray-700 dark:text-gray-300">
            <tr>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Identity</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Static service accounts</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Dynamic workload principals</td>
            </tr>
            <tr>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Access Patterns</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Predictable, pre-defined</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Dynamic, context-dependent</td>
            </tr>
            <tr>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Authorization</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Static RBAC roles</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Fine-grained, relationship-based</td>
            </tr>
            <tr>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Delegation</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Simple OAuth flows</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Secure cross-app delegation</td>
            </tr>
            <tr>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Accountability</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Team ownership</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Individual human owner required</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>Okta&apos;s Solution: Workload Identity</h2>
      <p>
        Okta addresses these challenges by treating AI agents as first-class
        &quot;Workload Principals&quot;&mdash;identities that can be registered, governed,
        and secured like any other entity in your identity infrastructure.
      </p>

      <div className="not-prose grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
        <FeatureCard
          title="Agent Identity"
          description="Define agents as Workload Principals with discovery, registration, and rich metadata including ownership and purpose."
          href="/okta-secures-ai/agent-identity"
          color="blue"
        />
        <FeatureCard
          title="Agent Access Control"
          description="Secure delegation with XAA, token binding with DPoP, and dynamic authorization with Fine-Grained Authorization (FGA)."
          href="/okta-secures-ai/agent-access-control"
          color="purple"
        />
        <FeatureCard
          title="Agent Governance"
          description="Automated lifecycle management with ownership accountability, intelligent inheritance, and continuous monitoring."
          href="/okta-secures-ai/agent-governance"
          color="green"
        />
        <FeatureCard
          title="Agentic Workflows"
          description="Secure agent communication patterns using MCP for tools, A2A for agent collaboration, and MCP Gateway for legacy systems."
          href="/okta-secures-ai/agentic-workflows"
          color="orange"
        />
      </div>

      <h2>Zero Trust for AI Agents</h2>
      <p>
        Okta&apos;s Zero Trust model for AI agents is a multi-layered architecture that
        integrates several key technologies to ensure every access request is continuously
        verified:
      </p>

      <div className="not-prose grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
        <div className="p-4 rounded-lg border border-gray-200 dark:border-gray-800">
          <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Cross-App Access (XAA)</h4>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Secure delegation using the ID-JAG standard, bringing Okta into the authorization
            loop for every agent-driven interaction.
          </p>
        </div>
        <div className="p-4 rounded-lg border border-gray-200 dark:border-gray-800">
          <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Proof-of-Possession (DPoP)</h4>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Cryptographically bind tokens to specific agents, preventing replay attacks
            even if tokens are stolen.
          </p>
        </div>
        <div className="p-4 rounded-lg border border-gray-200 dark:border-gray-800">
          <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Fine-Grained Authorization</h4>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Dynamic ReBAC model using Zanzibar-inspired relationships for complex
            delegation scenarios.
          </p>
        </div>
        <div className="p-4 rounded-lg border border-gray-200 dark:border-gray-800">
          <h4 className="font-semibold text-gray-900 dark:text-white mb-2">MCP Gateway</h4>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Policy Enforcement Point that protects backend services, especially legacy
            systems that can&apos;t interpret modern protocols.
          </p>
        </div>
      </div>

      <h2>Enterprise Use Cases</h2>

      <h3>Financial Data Analysis</h3>
      <p>
        An AI agent analyzes sensitive financial data from multiple sources (Salesforce,
        legacy databases) to generate reports. The agent is registered as a Workload
        Principal, uses XAA for Salesforce access, routes legacy queries through the MCP
        Gateway with DPoP tokens, and FGA enforces policies ensuring access only to
        permitted data.
      </p>

      <h3>HR Automation</h3>
      <p>
        An HR AI agent automates onboarding, creating accounts in Workday, Active Directory,
        and departmental apps. Owned by the HR director, the agent uses XAA for app access
        while FGA policies dictate precise permissions&mdash;it can create users with
        probationary status but cannot modify existing permissions or access sensitive PII.
      </p>

      <Callout type="tip" title="Getting Started">
        Begin with Agent Identity to understand how to define and register AI agents
        as Workload Principals, then explore Agent Access Control for the security
        architecture, and Agent Governance for lifecycle management.
      </Callout>

      <PageNavigation />
    </div>
  );
}
