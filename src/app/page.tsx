import { FeatureCard } from "@/components";
import { PageNavigation } from "@/components/PageNavigation";

export default function Home() {
  return (
    <div className="prose max-w-none">
      <h1>Welcome to OktAIlearn</h1>
      <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">
        Your comprehensive guide to understanding identity security in the age of AI.
        Learn how Okta AI and Auth0 for AI are revolutionizing authentication,
        authorization, and threat protection for modern applications.
      </p>

      <div className="not-prose bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-8 mb-12 text-white">
        <h2 className="text-2xl font-bold mb-4">Why Identity Security Matters for AI</h2>
        <p className="text-blue-100 mb-4">
          As AI transforms how we build and interact with applications, securing
          identity becomes more critical than ever. AI agents need secure authentication,
          LLMs require proper authorization, and traditional security models must evolve
          to handle new threat vectors.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
          <div className="bg-white/10 rounded-lg p-4">
            <div className="text-3xl font-bold">87%</div>
            <div className="text-sm text-blue-100">of enterprises are adopting AI</div>
          </div>
          <div className="bg-white/10 rounded-lg p-4">
            <div className="text-3xl font-bold">3x</div>
            <div className="text-sm text-blue-100">increase in AI-related attacks</div>
          </div>
          <div className="bg-white/10 rounded-lg p-4">
            <div className="text-3xl font-bold">60%</div>
            <div className="text-sm text-blue-100">of breaches involve identity</div>
          </div>
        </div>
      </div>

      <h2>Explore Our Guides</h2>
      <p>
        Choose your learning path based on your needs. Okta AI focuses on threat
        protection and identity governance, Okta Secures AI provides enterprise
        governance for AI agents, and Auth0 for AI specializes in securing
        AI-powered applications.
      </p>

      <div className="not-prose grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
        <div className="col-span-1 md:col-span-2">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Okta AI
          </h3>
        </div>
        <FeatureCard
          title="Identity Threat Protection"
          description="AI-powered threat detection and automated response to protect your organization from identity-based attacks."
          href="/okta-ai/identity-threat-protection"
          color="blue"
        />
        <FeatureCard
          title="Adaptive MFA"
          description="Risk-based authentication that intelligently adjusts security requirements based on user context and behavior."
          href="/okta-ai/adaptive-mfa"
          color="purple"
        />
        <FeatureCard
          title="User Behavior Analytics"
          description="Detect anomalies and assess risk through continuous monitoring of user activities and access patterns."
          href="/okta-ai/user-behavior-analytics"
          color="green"
        />
        <FeatureCard
          title="Governance & Lifecycle"
          description="AI-assisted access reviews, recommendations, and automated lifecycle management for identities."
          href="/okta-ai/governance"
          color="orange"
        />
      </div>

      <div className="not-prose grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
        <div className="col-span-1 md:col-span-2">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Okta Secures AI
          </h3>
        </div>
        <FeatureCard
          title="Agent Identity"
          description="Define AI agents as Workload Principals with discovery, registration, and rich metadata for accountability."
          href="/okta-secures-ai/agent-identity"
          color="blue"
        />
        <FeatureCard
          title="Agent Access Control"
          description="Zero Trust architecture with XAA delegation, DPoP token binding, and Fine-Grained Authorization (FGA)."
          href="/okta-secures-ai/agent-access-control"
          color="purple"
        />
        <FeatureCard
          title="Agent Governance"
          description="Automated lifecycle management with human ownership, intelligent inheritance, and continuous monitoring."
          href="/okta-secures-ai/agent-governance"
          color="green"
        />
        <FeatureCard
          title="Agentic Workflows"
          description="Secure communication patterns using MCP for tools, A2A for agent collaboration, and MCP Gateway for legacy systems."
          href="/okta-secures-ai/agentic-workflows"
          color="orange"
        />
      </div>

      <div className="not-prose grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
        <div className="col-span-1 md:col-span-2">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Auth0 for AI
          </h3>
        </div>
        <FeatureCard
          title="GenAI Authentication"
          description="Secure authentication patterns for AI-powered applications and generative AI services."
          href="/auth0-ai/genai-authentication"
          color="purple"
        />
        <FeatureCard
          title="Agent Authorization"
          description="Fine-grained permissions and access control for AI agents acting on behalf of users."
          href="/auth0-ai/agent-authorization"
          color="blue"
        />
        <FeatureCard
          title="Token Management"
          description="Secure token handling strategies for LLMs, AI services, and machine-to-machine authentication."
          href="/auth0-ai/token-management"
          color="green"
        />
        <FeatureCard
          title="API Security"
          description="Protect your AI API endpoints with robust authentication, rate limiting, and access controls."
          href="/auth0-ai/api-security"
          color="orange"
        />
      </div>

      <h2>Key Concepts</h2>
      <div className="not-prose grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
        <div className="p-4 rounded-lg border border-gray-200 dark:border-gray-800">
          <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Zero Trust</h4>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Never trust, always verify. Every access request is authenticated and authorized.
          </p>
        </div>
        <div className="p-4 rounded-lg border border-gray-200 dark:border-gray-800">
          <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Least Privilege</h4>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Grant only the minimum permissions needed for a task or operation.
          </p>
        </div>
        <div className="p-4 rounded-lg border border-gray-200 dark:border-gray-800">
          <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Defense in Depth</h4>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Multiple layers of security controls to protect against various attack vectors.
          </p>
        </div>
        <div className="p-4 rounded-lg border border-gray-200 dark:border-gray-800">
          <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Continuous Verification</h4>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Ongoing authentication and authorization throughout a session.
          </p>
        </div>
        <div className="p-4 rounded-lg border border-gray-200 dark:border-gray-800">
          <h4 className="font-semibold text-gray-900 dark:text-white mb-2">AI Agents</h4>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Autonomous systems that perform tasks on behalf of users with delegated permissions.
          </p>
        </div>
        <div className="p-4 rounded-lg border border-gray-200 dark:border-gray-800">
          <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Token Security</h4>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Secure handling of access tokens, refresh tokens, and API keys for AI services.
          </p>
        </div>
      </div>

      <PageNavigation />
    </div>
  );
}
