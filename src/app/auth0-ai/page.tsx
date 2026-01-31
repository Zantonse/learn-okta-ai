import { FeatureCard, Callout } from "@/components";
import { PageNavigation } from "@/components/PageNavigation";

export const metadata = {
  title: "Auth0 for AI Overview - OktAIlearn",
  description: "Learn about Auth0's solutions for securing AI-powered applications",
};

export default function Auth0AIOverview() {
  return (
    <div className="prose max-w-none">
      <h1>Auth0 for AI</h1>
      <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">
        Auth0 for AI provides specialized authentication and authorization solutions
        for AI-powered applications, helping developers secure generative AI services,
        AI agents, and machine learning APIs.
      </p>

      <Callout type="info" title="What is Auth0 for AI?">
        Auth0 for AI is a collection of features and best practices for implementing
        secure identity in applications that leverage artificial intelligence,
        including LLMs, AI agents, and automated systems.
      </Callout>

      <h2>The AI Security Challenge</h2>
      <p>
        AI applications introduce unique security challenges that traditional
        authentication wasn&apos;t designed to handle:
      </p>

      <div className="not-prose grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
        <div className="p-4 rounded-lg border border-gray-200 dark:border-gray-800 bg-red-50 dark:bg-red-900/10">
          <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Traditional Apps</h4>
          <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
            <li>Human users with sessions</li>
            <li>Predictable request patterns</li>
            <li>Direct user consent</li>
            <li>Standard OAuth flows</li>
          </ul>
        </div>
        <div className="p-4 rounded-lg border border-gray-200 dark:border-gray-800 bg-blue-50 dark:bg-blue-900/10">
          <h4 className="font-semibold text-gray-900 dark:text-white mb-2">AI-Powered Apps</h4>
          <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
            <li>AI agents acting autonomously</li>
            <li>Unpredictable API usage</li>
            <li>Delegated permissions</li>
            <li>New authorization models</li>
          </ul>
        </div>
      </div>

      <h2>Core Capabilities</h2>

      <div className="not-prose grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
        <FeatureCard
          title="GenAI Authentication"
          description="Secure authentication patterns specifically designed for applications using generative AI and LLM services."
          href="/auth0-ai/genai-authentication"
          color="purple"
        />
        <FeatureCard
          title="Agent Authorization"
          description="Fine-grained permission models for AI agents that act on behalf of users with scoped, auditable access."
          href="/auth0-ai/agent-authorization"
          color="blue"
        />
        <FeatureCard
          title="Token Management"
          description="Secure strategies for handling tokens in AI pipelines, including short-lived credentials and token vaults."
          href="/auth0-ai/token-management"
          color="green"
        />
        <FeatureCard
          title="API Security"
          description="Protect your AI API endpoints with authentication, rate limiting, and intelligent threat detection."
          href="/auth0-ai/api-security"
          color="orange"
        />
      </div>

      <h2>Key Concepts</h2>

      <h3>User-to-AI Authentication</h3>
      <p>
        When users interact with AI features in your application, ensure proper
        authentication flows that maintain security while enabling AI capabilities:
      </p>
      <ul>
        <li>Authenticate users before AI interactions</li>
        <li>Maintain session context for personalized AI responses</li>
        <li>Apply appropriate authorization for AI-generated actions</li>
        <li>Audit all AI interactions for compliance</li>
      </ul>

      <h3>AI-to-Service Authentication</h3>
      <p>
        AI components often need to call external services. Secure these machine-to-machine
        communications with appropriate credentials:
      </p>
      <ul>
        <li>Use short-lived tokens for AI service calls</li>
        <li>Implement least-privilege access for AI components</li>
        <li>Rotate credentials automatically</li>
        <li>Monitor and limit AI service usage</li>
      </ul>

      <h3>Delegated Authorization</h3>
      <p>
        AI agents acting on behalf of users need carefully scoped permissions:
      </p>
      <ul>
        <li>Define clear scope boundaries for AI agents</li>
        <li>Require explicit user consent for AI actions</li>
        <li>Implement revocable authorization grants</li>
        <li>Maintain audit trails of AI-initiated actions</li>
      </ul>

      <h2>Integration Patterns</h2>

      <div className="not-prose grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
        <div className="p-4 rounded-lg border border-gray-200 dark:border-gray-800">
          <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Chatbots</h4>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Authenticate users before AI conversations and scope responses to user permissions.
          </p>
        </div>
        <div className="p-4 rounded-lg border border-gray-200 dark:border-gray-800">
          <h4 className="font-semibold text-gray-900 dark:text-white mb-2">AI Agents</h4>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Grant limited, auditable permissions for autonomous AI operations.
          </p>
        </div>
        <div className="p-4 rounded-lg border border-gray-200 dark:border-gray-800">
          <h4 className="font-semibold text-gray-900 dark:text-white mb-2">RAG Systems</h4>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Ensure AI can only retrieve documents the user is authorized to access.
          </p>
        </div>
        <div className="p-4 rounded-lg border border-gray-200 dark:border-gray-800">
          <h4 className="font-semibold text-gray-900 dark:text-white mb-2">AI Assistants</h4>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Maintain user context and permissions across AI-assisted workflows.
          </p>
        </div>
        <div className="p-4 rounded-lg border border-gray-200 dark:border-gray-800">
          <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Automation</h4>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Secure AI-driven automation with proper service accounts and monitoring.
          </p>
        </div>
        <div className="p-4 rounded-lg border border-gray-200 dark:border-gray-800">
          <h4 className="font-semibold text-gray-900 dark:text-white mb-2">APIs</h4>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Protect AI API endpoints from abuse while enabling legitimate usage.
          </p>
        </div>
      </div>

      <Callout type="tip" title="Getting Started">
        Begin with GenAI Authentication to secure user access to AI features, then
        implement Agent Authorization as you add more autonomous AI capabilities.
      </Callout>

      <h2>Security Best Practices</h2>
      <ul>
        <li><strong>Never Trust AI Input:</strong> Treat AI-generated content as untrusted until validated</li>
        <li><strong>Limit AI Scope:</strong> Grant AI components only the permissions they absolutely need</li>
        <li><strong>Audit Everything:</strong> Log all AI actions for security review and compliance</li>
        <li><strong>User Consent:</strong> Always get explicit consent before AI acts on user&apos;s behalf</li>
        <li><strong>Rate Limiting:</strong> Protect AI endpoints from abuse with appropriate limits</li>
        <li><strong>Monitor Anomalies:</strong> Watch for unusual AI behavior that might indicate compromise</li>
      </ul>

      <PageNavigation />
    </div>
  );
}
