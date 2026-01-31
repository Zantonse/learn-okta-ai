import { Callout } from "@/components";
import { PageNavigation } from "@/components/PageNavigation";

export const metadata = {
  title: "Sales & Positioning - Auth0 for AI - OktAIlearn",
  description: "Sales strategies, customer segments, and competitive positioning for Auth0 for AI",
};

export default function Auth0AISalesPositioning() {
  return (
    <div className="prose max-w-none">
      <h1>Sales &amp; Positioning</h1>
      <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">
        Strategic guidance for positioning Auth0 for AI (Auth for GenAI) to developers
        and product teams building AI-powered applications, with competitive
        differentiation and customer segment strategies.
      </p>

      <Callout type="info" title="Value Proposition">
        <strong>Auth0 for AI</strong> empowers developers to build secure, production-ready
        AI applications with identity built in from day one&mdash;not bolted on as an
        afterthought. It&apos;s the fastest path from AI prototype to production.
      </Callout>

      <h2>Core Messaging</h2>

      <h3>Elevator Pitch</h3>
      <p>
        &quot;Developers building AI applications face unique identity challenges: How do you
        authenticate users in LangChain? How does your agent securely call Google Calendar
        on a user&apos;s behalf? How do you prevent your RAG system from leaking data? Auth0 for AI
        solves these problems with SDKs for popular AI frameworks, a Token Vault for secure
        credential management, and FGA for document-level permissions&mdash;so you can ship
        secure AI features faster.&quot;
      </p>

      <h3>Key Value Pillars</h3>
      <div className="not-prose grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
        <div className="p-4 rounded-lg border border-blue-200 dark:border-blue-800 bg-blue-50 dark:bg-blue-900/20">
          <h4 className="font-semibold text-blue-700 dark:text-blue-300 mb-2">Developer Speed</h4>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            AI-native SDKs, pre-built integrations, minimal code to production
          </p>
        </div>
        <div className="p-4 rounded-lg border border-purple-200 dark:border-purple-800 bg-purple-50 dark:bg-purple-900/20">
          <h4 className="font-semibold text-purple-700 dark:text-purple-300 mb-2">Security Built-In</h4>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Token Vault, FGA for RAG, CIBA for approvals&mdash;security by default
          </p>
        </div>
        <div className="p-4 rounded-lg border border-green-200 dark:border-green-800 bg-green-50 dark:bg-green-900/20">
          <h4 className="font-semibold text-green-700 dark:text-green-300 mb-2">Production Ready</h4>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Enterprise scale, compliance certifications, 99.99% SLA
          </p>
        </div>
      </div>

      <h2>Auth0 for AI vs Okta Secures AI</h2>

      <Callout type="warning" title="Important Distinction">
        Auth0 for AI and Okta Secures AI serve different buyers with different needs.
        Understanding this distinction is critical for proper positioning.
      </Callout>

      <div className="not-prose overflow-x-auto my-6">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-100 dark:bg-gray-800">
              <th className="px-4 py-2 text-left font-semibold text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700">Aspect</th>
              <th className="px-4 py-2 text-left font-semibold text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700">Auth0 for AI</th>
              <th className="px-4 py-2 text-left font-semibold text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700">Okta Secures AI</th>
            </tr>
          </thead>
          <tbody className="text-gray-700 dark:text-gray-300">
            <tr>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700 font-semibold">Primary Buyer</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Developers, Product teams</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Security, IT, IAM teams</td>
            </tr>
            <tr>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700 font-semibold">Use Case</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Building AI into products</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Governing enterprise AI agents</td>
            </tr>
            <tr>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700 font-semibold">Focus</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">CIAM (customer identity)</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Workforce identity &amp; governance</td>
            </tr>
            <tr>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700 font-semibold">Key Features</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">AI SDKs, Token Vault, Connected Accounts</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Workload Principals, XAA, IGA</td>
            </tr>
            <tr>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700 font-semibold">Sales Motion</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Product-led, developer-up</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Enterprise sales, top-down</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p><strong>When to position Auth0 for AI:</strong></p>
      <ul>
        <li>Company is building AI features into their product</li>
        <li>Primary concern is user authentication in AI applications</li>
        <li>Developer or product team is driving the conversation</li>
        <li>Need to connect AI to external services on user&apos;s behalf</li>
      </ul>

      <p><strong>When to position Okta Secures AI:</strong></p>
      <ul>
        <li>Company is deploying internal AI agents for employee use</li>
        <li>Primary concern is governance and compliance</li>
        <li>Security or IT team is driving the conversation</li>
        <li>Need to manage AI agent lifecycle and ownership</li>
      </ul>

      <h2>Customer Segments</h2>

      <h3>1. AI-Native Startups</h3>
      <div className="not-prose my-6 p-6 bg-gray-50 dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800">
        <div className="flex items-start gap-4">
          <div className="flex-shrink-0 w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center">
            <span className="text-2xl">🚀</span>
          </div>
          <div>
            <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Profile</h4>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
              Seed to Series B companies building AI-first products. Small engineering teams,
              moving fast. May be using LangChain, LlamaIndex, or custom frameworks.
            </p>
            <h4 className="font-semibold text-gray-900 dark:text-white mb-2">AI Use Cases</h4>
            <ul className="text-sm text-gray-600 dark:text-gray-400 list-disc list-inside mb-4">
              <li>AI copilots and assistants (Copilot, Cursor-style)</li>
              <li>AI-powered SaaS features</li>
              <li>Chatbots with tool access</li>
              <li>Autonomous agent products</li>
            </ul>
            <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Key Pain Points</h4>
            <ul className="text-sm text-gray-600 dark:text-gray-400 list-disc list-inside mb-4">
              <li>Building auth from scratch slows down AI feature development</li>
              <li>Enterprise customers asking security questions they can&apos;t answer</li>
              <li>Storing user credentials insecurely to enable integrations</li>
            </ul>
            <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Winning Messages</h4>
            <ul className="text-sm text-gray-600 dark:text-gray-400 list-disc list-inside">
              <li>&quot;Add secure auth to your AI app in hours, not weeks&quot;</li>
              <li>&quot;Pass enterprise security reviews with confidence&quot;</li>
              <li>&quot;Token Vault means you never store user credentials&quot;</li>
            </ul>
          </div>
        </div>
      </div>

      <h3>2. SaaS Adding AI Features</h3>
      <div className="not-prose my-6 p-6 bg-gray-50 dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800">
        <div className="flex items-start gap-4">
          <div className="flex-shrink-0 w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
            <span className="text-2xl">☁️</span>
          </div>
          <div>
            <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Profile</h4>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
              Established SaaS companies adding AI capabilities to existing products.
              Already have customers, need to add AI features without breaking things.
            </p>
            <h4 className="font-semibold text-gray-900 dark:text-white mb-2">AI Use Cases</h4>
            <ul className="text-sm text-gray-600 dark:text-gray-400 list-disc list-inside mb-4">
              <li>AI-powered search and recommendations</li>
              <li>Automated workflow agents</li>
              <li>Intelligent document processing</li>
              <li>Customer service AI assistants</li>
            </ul>
            <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Key Pain Points</h4>
            <ul className="text-sm text-gray-600 dark:text-gray-400 list-disc list-inside mb-4">
              <li>Existing auth system doesn&apos;t support AI agent patterns</li>
              <li>Need to maintain security posture while adding AI</li>
              <li>Customer data protection requirements for AI features</li>
            </ul>
            <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Winning Messages</h4>
            <ul className="text-sm text-gray-600 dark:text-gray-400 list-disc list-inside">
              <li>&quot;Add AI to your existing Auth0 implementation&quot;</li>
              <li>&quot;FGA ensures AI only sees authorized data&quot;</li>
              <li>&quot;Same security controls, new AI capabilities&quot;</li>
            </ul>
          </div>
        </div>
      </div>

      <h3>3. Digital Agencies &amp; Consultancies</h3>
      <div className="not-prose my-6 p-6 bg-gray-50 dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800">
        <div className="flex items-start gap-4">
          <div className="flex-shrink-0 w-12 h-12 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
            <span className="text-2xl">🏢</span>
          </div>
          <div>
            <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Profile</h4>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
              Agencies building AI applications for clients. Need reusable patterns
              and proven solutions. Building for multiple industries and use cases.
            </p>
            <h4 className="font-semibold text-gray-900 dark:text-white mb-2">AI Use Cases</h4>
            <ul className="text-sm text-gray-600 dark:text-gray-400 list-disc list-inside mb-4">
              <li>Custom AI chatbots for clients</li>
              <li>AI-powered customer experiences</li>
              <li>Enterprise AI integrations</li>
              <li>White-label AI products</li>
            </ul>
            <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Key Pain Points</h4>
            <ul className="text-sm text-gray-600 dark:text-gray-400 list-disc list-inside mb-4">
              <li>Reinventing auth for every AI project</li>
              <li>Client security requirements vary widely</li>
              <li>Need to deliver quickly on fixed budgets</li>
            </ul>
            <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Winning Messages</h4>
            <ul className="text-sm text-gray-600 dark:text-gray-400 list-disc list-inside">
              <li>&quot;Reusable AI auth patterns across all your projects&quot;</li>
              <li>&quot;Meet any client&apos;s security requirements&quot;</li>
              <li>&quot;Faster delivery with proven, documented solutions&quot;</li>
            </ul>
          </div>
        </div>
      </div>

      <h3>4. Enterprise Product Teams</h3>
      <div className="not-prose my-6 p-6 bg-gray-50 dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800">
        <div className="flex items-start gap-4">
          <div className="flex-shrink-0 w-12 h-12 bg-orange-100 dark:bg-orange-900 rounded-lg flex items-center justify-center">
            <span className="text-2xl">🏛️</span>
          </div>
          <div>
            <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Profile</h4>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
              Product teams at large enterprises building customer-facing AI features.
              Must navigate internal security reviews and compliance requirements.
            </p>
            <h4 className="font-semibold text-gray-900 dark:text-white mb-2">AI Use Cases</h4>
            <ul className="text-sm text-gray-600 dark:text-gray-400 list-disc list-inside mb-4">
              <li>Customer-facing AI assistants</li>
              <li>AI-enhanced self-service portals</li>
              <li>Intelligent product features</li>
              <li>Partner ecosystem AI integrations</li>
            </ul>
            <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Key Pain Points</h4>
            <ul className="text-sm text-gray-600 dark:text-gray-400 list-disc list-inside mb-4">
              <li>Internal security team blocking AI projects</li>
              <li>Compliance requirements for customer data in AI</li>
              <li>Integration with existing enterprise identity systems</li>
            </ul>
            <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Winning Messages</h4>
            <ul className="text-sm text-gray-600 dark:text-gray-400 list-disc list-inside">
              <li>&quot;SOC 2, HIPAA, GDPR ready out of the box&quot;</li>
              <li>&quot;Security team will approve Auth0&mdash;they already know us&quot;</li>
              <li>&quot;Enterprise SSO integration for your AI features&quot;</li>
            </ul>
          </div>
        </div>
      </div>

      <h3>5. Healthcare &amp; Fintech Builders</h3>
      <div className="not-prose my-6 p-6 bg-gray-50 dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800">
        <div className="flex items-start gap-4">
          <div className="flex-shrink-0 w-12 h-12 bg-red-100 dark:bg-red-900 rounded-lg flex items-center justify-center">
            <span className="text-2xl">🏥</span>
          </div>
          <div>
            <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Profile</h4>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
              Companies building AI applications in regulated industries. HIPAA, PCI-DSS,
              SOX requirements. Need bulletproof security and compliance documentation.
            </p>
            <h4 className="font-semibold text-gray-900 dark:text-white mb-2">AI Use Cases</h4>
            <ul className="text-sm text-gray-600 dark:text-gray-400 list-disc list-inside mb-4">
              <li>Patient-facing health AI assistants</li>
              <li>Financial advice and planning AI</li>
              <li>Insurance claims processing</li>
              <li>Medical coding and billing AI</li>
            </ul>
            <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Key Pain Points</h4>
            <ul className="text-sm text-gray-600 dark:text-gray-400 list-disc list-inside mb-4">
              <li>Regulators asking about AI data handling</li>
              <li>PHI/PII exposure risk in RAG systems</li>
              <li>Need for explicit consent flows for AI actions</li>
            </ul>
            <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Winning Messages</h4>
            <ul className="text-sm text-gray-600 dark:text-gray-400 list-disc list-inside">
              <li>&quot;FGA prevents PHI leakage in RAG systems&quot;</li>
              <li>&quot;CIBA enables compliant human-in-the-loop approvals&quot;</li>
              <li>&quot;BAA available for HIPAA-covered entities&quot;</li>
            </ul>
          </div>
        </div>
      </div>

      <h2>Competitive Landscape</h2>

      <Callout type="warning" title="Developer-Focused Competition">
        Auth0 for AI competes primarily with developer tools and DIY approaches.
        The main competition is often &quot;build it ourselves&quot; or using raw OAuth
        libraries without AI-specific abstractions.
      </Callout>

      <h3>DIY / Raw OAuth Libraries</h3>
      <div className="not-prose overflow-x-auto my-6">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-100 dark:bg-gray-800">
              <th className="px-4 py-2 text-left font-semibold text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700">Aspect</th>
              <th className="px-4 py-2 text-left font-semibold text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700">DIY</th>
              <th className="px-4 py-2 text-left font-semibold text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700">Auth0 for AI</th>
            </tr>
          </thead>
          <tbody className="text-gray-700 dark:text-gray-300">
            <tr>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Time to Implement</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Weeks to months</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Hours to days</td>
            </tr>
            <tr>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">AI Framework Support</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Build your own integrations</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Native LangChain, LlamaIndex SDKs</td>
            </tr>
            <tr>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Token Management</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Roll your own (risky)</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Managed Token Vault</td>
            </tr>
            <tr>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Maintenance</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Ongoing engineering burden</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Managed by Auth0</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p><strong>Counter-positioning:</strong> &quot;You could build auth yourself, but should you?
      Your competitive advantage is your AI features, not your auth implementation.
      Ship faster and more securely with Auth0.&quot;</p>

      <h3>Clerk</h3>
      <div className="not-prose overflow-x-auto my-6">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-100 dark:bg-gray-800">
              <th className="px-4 py-2 text-left font-semibold text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700">Aspect</th>
              <th className="px-4 py-2 text-left font-semibold text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700">Clerk</th>
              <th className="px-4 py-2 text-left font-semibold text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700">Auth0 for AI</th>
            </tr>
          </thead>
          <tbody className="text-gray-700 dark:text-gray-300">
            <tr>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">AI-Specific Features</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Limited</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Purpose-built AI SDKs, Token Vault</td>
            </tr>
            <tr>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Fine-Grained Authz</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Basic roles</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Full FGA with ReBAC</td>
            </tr>
            <tr>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Enterprise Features</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Growing</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Mature (SSO, SCIM, compliance)</td>
            </tr>
            <tr>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Connected Accounts</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Social login only</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Full token exchange for AI tools</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p><strong>Counter-positioning:</strong> &quot;Clerk is great for basic auth. But AI applications
      need more: secure token management for external APIs, fine-grained permissions for
      RAG, human-in-the-loop flows. Auth0 for AI was built for this.&quot;</p>

      <h3>Firebase Auth / Supabase Auth</h3>
      <div className="not-prose overflow-x-auto my-6">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-100 dark:bg-gray-800">
              <th className="px-4 py-2 text-left font-semibold text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700">Aspect</th>
              <th className="px-4 py-2 text-left font-semibold text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700">Firebase/Supabase</th>
              <th className="px-4 py-2 text-left font-semibold text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700">Auth0 for AI</th>
            </tr>
          </thead>
          <tbody className="text-gray-700 dark:text-gray-300">
            <tr>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Focus</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Database-integrated auth</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">AI-native identity platform</td>
            </tr>
            <tr>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Token Management</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Basic</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Token Vault with auto-refresh</td>
            </tr>
            <tr>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">AI SDKs</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">None</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">LangChain, LlamaIndex, Vercel AI</td>
            </tr>
            <tr>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Enterprise Ready</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Limited</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Full enterprise features</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p><strong>Counter-positioning:</strong> &quot;Firebase/Supabase auth works for simple apps.
      AI applications that connect to external services, need fine-grained permissions,
      or require enterprise compliance need a more sophisticated solution.&quot;</p>

      <h3>AWS Cognito / Google Identity Platform</h3>
      <div className="not-prose overflow-x-auto my-6">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-100 dark:bg-gray-800">
              <th className="px-4 py-2 text-left font-semibold text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700">Aspect</th>
              <th className="px-4 py-2 text-left font-semibold text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700">Cloud Providers</th>
              <th className="px-4 py-2 text-left font-semibold text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700">Auth0 for AI</th>
            </tr>
          </thead>
          <tbody className="text-gray-700 dark:text-gray-300">
            <tr>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Cloud Lock-in</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">AWS/GCP specific</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Cloud agnostic</td>
            </tr>
            <tr>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Developer Experience</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Complex, verbose</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Developer-first, simple SDKs</td>
            </tr>
            <tr>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">AI Features</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Generic IAM</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Purpose-built for AI</td>
            </tr>
            <tr>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Support</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Ticket-based, slow</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Dedicated support, fast response</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p><strong>Counter-positioning:</strong> &quot;Cloud IAM is built for infrastructure, not for
      customer-facing applications. Auth0 is built for developers building products,
      with the simplicity and features you need for AI.&quot;</p>

      <h2>Handling Objections</h2>

      <div className="not-prose space-y-4 my-6">
        <div className="p-4 rounded-lg border border-gray-200 dark:border-gray-800">
          <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
            &quot;We already have auth&mdash;we just need to add AI.&quot;
          </h4>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            <strong>Response:</strong> &quot;Traditional auth wasn&apos;t built for AI patterns. How will your
            agent securely access Google Calendar on behalf of users? How will you prevent
            your RAG system from exposing unauthorized data? Auth0 for AI adds these
            capabilities to your existing auth&mdash;or can replace it entirely.&quot;
          </p>
        </div>

        <div className="p-4 rounded-lg border border-gray-200 dark:border-gray-800">
          <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
            &quot;We can just store tokens in our database.&quot;
          </h4>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            <strong>Response:</strong> &quot;That&apos;s a security risk waiting to happen. Tokens need encryption
            at rest, automatic refresh before expiration, and secure retrieval patterns.
            The Token Vault handles all of this, plus you never have access to the raw
            tokens&mdash;reducing your liability and compliance scope.&quot;
          </p>
        </div>

        <div className="p-4 rounded-lg border border-gray-200 dark:border-gray-800">
          <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
            &quot;Auth0 is too expensive for a startup.&quot;
          </h4>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            <strong>Response:</strong> &quot;What&apos;s the cost of building and maintaining auth yourself?
            Engineering time, security reviews, compliance work, ongoing maintenance.
            Auth0&apos;s free tier gets you started, and you scale pricing with your business.
            Your engineers should be building AI features, not auth infrastructure.&quot;
          </p>
        </div>

        <div className="p-4 rounded-lg border border-gray-200 dark:border-gray-800">
          <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
            &quot;We&apos;re using [LangChain/LlamaIndex] and don&apos;t see how auth fits.&quot;
          </h4>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            <strong>Response:</strong> &quot;We have native SDKs for LangChain and LlamaIndex that integrate
            directly. Add a few lines of code and your chains/agents automatically
            respect user authentication and permissions. Let me show you a demo.&quot;
          </p>
        </div>

        <div className="p-4 rounded-lg border border-gray-200 dark:border-gray-800">
          <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
            &quot;Our AI is internal only&mdash;we don&apos;t need customer auth.&quot;
          </h4>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            <strong>Response:</strong> &quot;For internal AI agents, you might want to look at Okta Secures AI,
            which focuses on workforce identity governance. But if you&apos;re building AI
            features for internal tools that employees access, Auth0 can still help with
            SSO integration and fine-grained permissions.&quot;
          </p>
        </div>
      </div>

      <h2>Discovery Questions</h2>
      <p>
        Use these questions to uncover AI application needs and qualify opportunities:
      </p>

      <h3>Understanding the Application</h3>
      <ul>
        <li>&quot;What AI features are you building or planning to build?&quot;</li>
        <li>&quot;Which AI frameworks are you using&mdash;LangChain, LlamaIndex, custom?&quot;</li>
        <li>&quot;Does your AI need to access external services on behalf of users?&quot;</li>
        <li>&quot;How are you handling user authentication in your AI application today?&quot;</li>
      </ul>

      <h3>Identifying Pain Points</h3>
      <ul>
        <li>&quot;How are you managing tokens for external API access?&quot;</li>
        <li>&quot;What happens if a user shouldn&apos;t see certain documents in your RAG system?&quot;</li>
        <li>&quot;Are enterprise customers asking about your AI security practices?&quot;</li>
        <li>&quot;How much time has your team spent on auth vs. AI features?&quot;</li>
      </ul>

      <h3>Qualifying the Opportunity</h3>
      <ul>
        <li>&quot;What&apos;s your timeline for shipping this AI feature?&quot;</li>
        <li>&quot;Who makes the decision on developer tools and infrastructure?&quot;</li>
        <li>&quot;Are you currently using any auth provider, or building from scratch?&quot;</li>
        <li>&quot;What would it mean for your business to ship 2 weeks faster?&quot;</li>
      </ul>

      <Callout type="tip" title="Pro Tip">
        Developers are often the initial champions, but security and compliance
        requirements can accelerate deals. Ask about enterprise customers and
        security reviews early to understand the full buying process.
      </Callout>

      <PageNavigation />
    </div>
  );
}
