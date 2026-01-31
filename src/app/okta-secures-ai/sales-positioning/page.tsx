import { Callout } from "@/components";
import { PageNavigation } from "@/components/PageNavigation";

export const metadata = {
  title: "Sales & Positioning - OktAIlearn",
  description: "Sales strategies, customer segments, and competitive positioning for Okta Secures AI",
};

export default function SalesPositioning() {
  return (
    <div className="prose max-w-none">
      <h1>Sales &amp; Positioning</h1>
      <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">
        Strategic guidance for positioning Okta Secures AI to different customer
        segments, handling objections, and differentiating against competitors
        in the emerging AI security market.
      </p>

      <Callout type="info" title="Value Proposition">
        <strong>Okta Secures AI</strong> enables enterprises to safely adopt AI agents
        by providing the same governance, security, and compliance controls they
        already use for human identities&mdash;extended to autonomous AI workloads.
      </Callout>

      <h2>Core Messaging</h2>

      <h3>Elevator Pitch</h3>
      <p>
        &quot;As enterprises deploy AI agents to automate workflows, they face a critical
        challenge: these agents need access to sensitive systems and data, but traditional
        identity security wasn&apos;t designed for autonomous, dynamic workloads. Okta Secures AI
        treats AI agents as first-class identities with the governance, access control,
        and audit capabilities enterprises require&mdash;so you can innovate with AI
        without compromising security or compliance.&quot;
      </p>

      <h3>Key Value Pillars</h3>
      <div className="not-prose grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
        <div className="p-4 rounded-lg border border-blue-200 dark:border-blue-800 bg-blue-50 dark:bg-blue-900/20">
          <h4 className="font-semibold text-blue-700 dark:text-blue-300 mb-2">Governance</h4>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Human accountability, automated lifecycle, ownership inheritance
          </p>
        </div>
        <div className="p-4 rounded-lg border border-purple-200 dark:border-purple-800 bg-purple-50 dark:bg-purple-900/20">
          <h4 className="font-semibold text-purple-700 dark:text-purple-300 mb-2">Security</h4>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Zero Trust architecture, DPoP tokens, fine-grained authorization
          </p>
        </div>
        <div className="p-4 rounded-lg border border-green-200 dark:border-green-800 bg-green-50 dark:bg-green-900/20">
          <h4 className="font-semibold text-green-700 dark:text-green-300 mb-2">Compliance</h4>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Full audit trails, access reviews, regulatory readiness
          </p>
        </div>
      </div>

      <h2>Customer Segments</h2>

      <h3>1. Financial Services</h3>
      <div className="not-prose my-6 p-6 bg-gray-50 dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800">
        <div className="flex items-start gap-4">
          <div className="flex-shrink-0 w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
            <span className="text-2xl">🏦</span>
          </div>
          <div>
            <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Profile</h4>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
              Banks, investment firms, insurance companies, fintech. Heavy regulatory
              burden (SOX, PCI-DSS, GLBA). Already using Okta for workforce identity.
            </p>
            <h4 className="font-semibold text-gray-900 dark:text-white mb-2">AI Use Cases</h4>
            <ul className="text-sm text-gray-600 dark:text-gray-400 list-disc list-inside mb-4">
              <li>Fraud detection and automated response</li>
              <li>Customer service chatbots with account access</li>
              <li>Automated compliance reporting</li>
              <li>Trading algorithms and market analysis</li>
            </ul>
            <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Key Pain Points</h4>
            <ul className="text-sm text-gray-600 dark:text-gray-400 list-disc list-inside mb-4">
              <li>Regulatory auditors asking about AI agent controls</li>
              <li>Shadow AI agents proliferating without oversight</li>
              <li>Need to prove least-privilege for automated systems</li>
            </ul>
            <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Winning Messages</h4>
            <ul className="text-sm text-gray-600 dark:text-gray-400 list-disc list-inside">
              <li>&quot;Extend your existing Okta governance to AI agents&quot;</li>
              <li>&quot;Complete audit trails for every agent action&quot;</li>
              <li>&quot;FGA enables document-level access control for RAG systems&quot;</li>
            </ul>
          </div>
        </div>
      </div>

      <h3>2. Healthcare &amp; Life Sciences</h3>
      <div className="not-prose my-6 p-6 bg-gray-50 dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800">
        <div className="flex items-start gap-4">
          <div className="flex-shrink-0 w-12 h-12 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
            <span className="text-2xl">🏥</span>
          </div>
          <div>
            <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Profile</h4>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
              Hospitals, health systems, pharma, medical device companies. HIPAA compliance
              is paramount. PHI protection is non-negotiable.
            </p>
            <h4 className="font-semibold text-gray-900 dark:text-white mb-2">AI Use Cases</h4>
            <ul className="text-sm text-gray-600 dark:text-gray-400 list-disc list-inside mb-4">
              <li>Clinical decision support agents</li>
              <li>Patient data analysis and research</li>
              <li>Automated prior authorization</li>
              <li>Medical coding and billing automation</li>
            </ul>
            <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Key Pain Points</h4>
            <ul className="text-sm text-gray-600 dark:text-gray-400 list-disc list-inside mb-4">
              <li>AI agents accessing PHI without proper controls</li>
              <li>HIPAA Business Associate requirements for AI vendors</li>
              <li>Need to limit AI access to minimum necessary data</li>
            </ul>
            <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Winning Messages</h4>
            <ul className="text-sm text-gray-600 dark:text-gray-400 list-disc list-inside">
              <li>&quot;FGA enforces minimum necessary access at the record level&quot;</li>
              <li>&quot;Human owner accountability satisfies HIPAA requirements&quot;</li>
              <li>&quot;DPoP prevents token theft in clinical environments&quot;</li>
            </ul>
          </div>
        </div>
      </div>

      <h3>3. Technology &amp; SaaS</h3>
      <div className="not-prose my-6 p-6 bg-gray-50 dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800">
        <div className="flex items-start gap-4">
          <div className="flex-shrink-0 w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center">
            <span className="text-2xl">💻</span>
          </div>
          <div>
            <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Profile</h4>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
              Software companies, cloud providers, AI startups. Early adopters of AI.
              Need to secure both internal agents and customer-facing AI features.
            </p>
            <h4 className="font-semibold text-gray-900 dark:text-white mb-2">AI Use Cases</h4>
            <ul className="text-sm text-gray-600 dark:text-gray-400 list-disc list-inside mb-4">
              <li>AI-powered product features (copilots, assistants)</li>
              <li>DevOps automation agents</li>
              <li>Customer support automation</li>
              <li>Code generation and review agents</li>
            </ul>
            <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Key Pain Points</h4>
            <ul className="text-sm text-gray-600 dark:text-gray-400 list-disc list-inside mb-4">
              <li>Scaling agent security across hundreds of microservices</li>
              <li>Customer security questionnaires about AI controls</li>
              <li>SOC 2 requirements for AI agent governance</li>
            </ul>
            <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Winning Messages</h4>
            <ul className="text-sm text-gray-600 dark:text-gray-400 list-disc list-inside">
              <li>&quot;API-driven registration scales with your infrastructure&quot;</li>
              <li>&quot;MCP and A2A protocol support for modern architectures&quot;</li>
              <li>&quot;Answer customer security questions with confidence&quot;</li>
            </ul>
          </div>
        </div>
      </div>

      <h3>4. Manufacturing &amp; Industrial</h3>
      <div className="not-prose my-6 p-6 bg-gray-50 dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800">
        <div className="flex items-start gap-4">
          <div className="flex-shrink-0 w-12 h-12 bg-orange-100 dark:bg-orange-900 rounded-lg flex items-center justify-center">
            <span className="text-2xl">🏭</span>
          </div>
          <div>
            <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Profile</h4>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
              Manufacturing, energy, utilities, logistics. OT/IT convergence challenges.
              Critical infrastructure protection requirements.
            </p>
            <h4 className="font-semibold text-gray-900 dark:text-white mb-2">AI Use Cases</h4>
            <ul className="text-sm text-gray-600 dark:text-gray-400 list-disc list-inside mb-4">
              <li>Predictive maintenance agents</li>
              <li>Supply chain optimization</li>
              <li>Quality control automation</li>
              <li>Safety monitoring and alerting</li>
            </ul>
            <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Key Pain Points</h4>
            <ul className="text-sm text-gray-600 dark:text-gray-400 list-disc list-inside mb-4">
              <li>AI agents interacting with operational technology</li>
              <li>Legacy systems that can&apos;t support modern auth</li>
              <li>Safety implications of autonomous agent actions</li>
            </ul>
            <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Winning Messages</h4>
            <ul className="text-sm text-gray-600 dark:text-gray-400 list-disc list-inside">
              <li>&quot;MCP Gateway protects legacy systems without modification&quot;</li>
              <li>&quot;Human owner accountability for safety-critical agents&quot;</li>
              <li>&quot;Real-time FGA decisions prevent unauthorized actions&quot;</li>
            </ul>
          </div>
        </div>
      </div>

      <h3>5. Government &amp; Public Sector</h3>
      <div className="not-prose my-6 p-6 bg-gray-50 dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800">
        <div className="flex items-start gap-4">
          <div className="flex-shrink-0 w-12 h-12 bg-red-100 dark:bg-red-900 rounded-lg flex items-center justify-center">
            <span className="text-2xl">🏛️</span>
          </div>
          <div>
            <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Profile</h4>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
              Federal agencies, state/local government, defense contractors. FedRAMP,
              NIST 800-53, Zero Trust mandates (OMB M-22-09).
            </p>
            <h4 className="font-semibold text-gray-900 dark:text-white mb-2">AI Use Cases</h4>
            <ul className="text-sm text-gray-600 dark:text-gray-400 list-disc list-inside mb-4">
              <li>Citizen services automation</li>
              <li>Document processing and classification</li>
              <li>Fraud detection in benefits programs</li>
              <li>Intelligence analysis support</li>
            </ul>
            <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Key Pain Points</h4>
            <ul className="text-sm text-gray-600 dark:text-gray-400 list-disc list-inside mb-4">
              <li>Executive orders mandating AI governance</li>
              <li>Zero Trust architecture requirements include workloads</li>
              <li>Clearance and need-to-know for AI accessing classified info</li>
            </ul>
            <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Winning Messages</h4>
            <ul className="text-sm text-gray-600 dark:text-gray-400 list-disc list-inside">
              <li>&quot;Aligns with NIST AI Risk Management Framework&quot;</li>
              <li>&quot;Zero Trust architecture extends to AI workloads&quot;</li>
              <li>&quot;Okta is FedRAMP authorized&quot;</li>
            </ul>
          </div>
        </div>
      </div>

      <h2>Competitive Landscape</h2>

      <Callout type="warning" title="Emerging Market">
        The AI agent security market is nascent. Most competitors have point solutions
        or are extending existing products. Okta&apos;s advantage is comprehensive
        identity infrastructure that already sits at the center of enterprise security.
      </Callout>

      <h3>Microsoft Entra Workload ID</h3>
      <div className="not-prose overflow-x-auto my-6">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-100 dark:bg-gray-800">
              <th className="px-4 py-2 text-left font-semibold text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700">Aspect</th>
              <th className="px-4 py-2 text-left font-semibold text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700">Microsoft</th>
              <th className="px-4 py-2 text-left font-semibold text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700">Okta</th>
            </tr>
          </thead>
          <tbody className="text-gray-700 dark:text-gray-300">
            <tr>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Scope</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Azure-centric workload identities</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Cloud-agnostic, any AI platform</td>
            </tr>
            <tr>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Fine-Grained Authz</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Limited (Azure RBAC)</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Full ReBAC with Okta FGA</td>
            </tr>
            <tr>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Governance</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Basic lifecycle</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Full governance with IGA integration</td>
            </tr>
            <tr>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Multi-Cloud</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Azure-first</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">True multi-cloud neutral</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p><strong>Counter-positioning:</strong> &quot;Microsoft locks you into Azure. Okta provides
      consistent identity governance across all your clouds and AI platforms.&quot;</p>

      <h3>CyberArk (Conjur, Identity Security)</h3>
      <div className="not-prose overflow-x-auto my-6">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-100 dark:bg-gray-800">
              <th className="px-4 py-2 text-left font-semibold text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700">Aspect</th>
              <th className="px-4 py-2 text-left font-semibold text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700">CyberArk</th>
              <th className="px-4 py-2 text-left font-semibold text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700">Okta</th>
            </tr>
          </thead>
          <tbody className="text-gray-700 dark:text-gray-300">
            <tr>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Focus</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Secrets management, PAM</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Complete identity platform</td>
            </tr>
            <tr>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">AI-Specific</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Secrets for AI, not agent identity</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Purpose-built agent governance</td>
            </tr>
            <tr>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Delegation</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Not designed for XAA patterns</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">XAA with ID-JAG standard</td>
            </tr>
            <tr>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Integration</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Separate from workforce identity</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Unified human + machine identity</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p><strong>Counter-positioning:</strong> &quot;CyberArk secures secrets, not identities.
      AI agents need full identity governance, not just credential management.&quot;</p>

      <h3>HashiCorp (Vault, Boundary)</h3>
      <div className="not-prose overflow-x-auto my-6">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-100 dark:bg-gray-800">
              <th className="px-4 py-2 text-left font-semibold text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700">Aspect</th>
              <th className="px-4 py-2 text-left font-semibold text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700">HashiCorp</th>
              <th className="px-4 py-2 text-left font-semibold text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700">Okta</th>
            </tr>
          </thead>
          <tbody className="text-gray-700 dark:text-gray-300">
            <tr>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Approach</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Infrastructure-focused</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Identity-centric</td>
            </tr>
            <tr>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Governance</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Policy-as-code (Sentinel)</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Full IGA with human ownership</td>
            </tr>
            <tr>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Access Reviews</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Not built-in</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Native certification campaigns</td>
            </tr>
            <tr>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Buyer</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Platform/DevOps teams</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Security/IAM teams</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p><strong>Counter-positioning:</strong> &quot;HashiCorp is great for infrastructure secrets.
      But who owns that AI agent? Who reviews its access? That&apos;s identity governance, and that&apos;s Okta.&quot;</p>

      <h3>Pangea (AI Security Startup)</h3>
      <div className="not-prose overflow-x-auto my-6">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-100 dark:bg-gray-800">
              <th className="px-4 py-2 text-left font-semibold text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700">Aspect</th>
              <th className="px-4 py-2 text-left font-semibold text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700">Pangea</th>
              <th className="px-4 py-2 text-left font-semibold text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700">Okta</th>
            </tr>
          </thead>
          <tbody className="text-gray-700 dark:text-gray-300">
            <tr>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Market Position</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">AI-first security startup</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Enterprise identity leader</td>
            </tr>
            <tr>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Enterprise Ready</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Growing, limited track record</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Proven at scale, 18,000+ customers</td>
            </tr>
            <tr>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Integration</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">New integrations to build</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">7,500+ pre-built integrations</td>
            </tr>
            <tr>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Governance</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Limited governance features</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Full IGA platform</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p><strong>Counter-positioning:</strong> &quot;Startups move fast but can they scale with you?
      Okta extends your existing investment to AI&mdash;no new vendor, no integration project.&quot;</p>

      <h3>Permify / SpiceDB (Open Source FGA)</h3>
      <div className="not-prose overflow-x-auto my-6">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-100 dark:bg-gray-800">
              <th className="px-4 py-2 text-left font-semibold text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700">Aspect</th>
              <th className="px-4 py-2 text-left font-semibold text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700">Open Source FGA</th>
              <th className="px-4 py-2 text-left font-semibold text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700">Okta FGA</th>
            </tr>
          </thead>
          <tbody className="text-gray-700 dark:text-gray-300">
            <tr>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Deployment</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Self-hosted, you operate</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Managed SaaS</td>
            </tr>
            <tr>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Identity Integration</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">DIY integration</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Native Okta integration</td>
            </tr>
            <tr>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Support</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Community</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Enterprise SLA</td>
            </tr>
            <tr>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Compliance</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Your responsibility</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">SOC 2, FedRAMP ready</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p><strong>Counter-positioning:</strong> &quot;Open source is great for experiments.
      Enterprise AI needs enterprise support, SLAs, and compliance certifications.&quot;</p>

      <h2>Handling Objections</h2>

      <div className="not-prose space-y-4 my-6">
        <div className="p-4 rounded-lg border border-gray-200 dark:border-gray-800">
          <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
            &quot;We don&apos;t have AI agents yet.&quot;
          </h4>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            <strong>Response:</strong> &quot;You likely have shadow AI already&mdash;teams experimenting with
            ChatGPT plugins, Copilot integrations, automated workflows. Our discovery tools can
            help you understand what&apos;s already running. And when you do deploy AI at scale,
            you&apos;ll have governance from day one.&quot;
          </p>
        </div>

        <div className="p-4 rounded-lg border border-gray-200 dark:border-gray-800">
          <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
            &quot;Our cloud provider handles this.&quot;
          </h4>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            <strong>Response:</strong> &quot;Cloud providers secure their infrastructure. But who owns that agent?
            Who reviews its access quarterly? Who gets notified when something goes wrong?
            That&apos;s identity governance, and it needs to span all your clouds, not just one.&quot;
          </p>
        </div>

        <div className="p-4 rounded-lg border border-gray-200 dark:border-gray-800">
          <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
            &quot;We&apos;ll build it ourselves.&quot;
          </h4>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            <strong>Response:</strong> &quot;You could, but should you? XAA, DPoP, FGA&mdash;these are complex
            protocols. Do you want your team building identity infrastructure or building AI
            features? Okta gives you enterprise-grade security out of the box so you can focus
            on what differentiates your business.&quot;
          </p>
        </div>

        <div className="p-4 rounded-lg border border-gray-200 dark:border-gray-800">
          <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
            &quot;It&apos;s too early to invest in AI security.&quot;
          </h4>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            <strong>Response:</strong> &quot;The best time to implement security is before you have a problem.
            Retrofitting governance onto existing AI deployments is painful and expensive.
            Start with the right foundation and your AI adoption will be faster, not slower.&quot;
          </p>
        </div>

        <div className="p-4 rounded-lg border border-gray-200 dark:border-gray-800">
          <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
            &quot;We already have Okta&mdash;why do we need more?&quot;
          </h4>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            <strong>Response:</strong> &quot;That&apos;s exactly why this works so well. You&apos;re extending your
            existing investment, not starting over. Your policies, your governance workflows,
            your integrations&mdash;they all extend to AI agents. Same admin console, same audit
            logs, same compliance posture.&quot;
          </p>
        </div>
      </div>

      <h2>Discovery Questions</h2>
      <p>
        Use these questions to uncover AI security needs and qualify opportunities:
      </p>

      <h3>Understanding Current State</h3>
      <ul>
        <li>&quot;What AI initiatives are currently in production or planned for this year?&quot;</li>
        <li>&quot;How are AI agents authenticated to your internal systems today?&quot;</li>
        <li>&quot;Who is responsible when an AI agent makes an error or accesses wrong data?&quot;</li>
        <li>&quot;Do you have visibility into all the AI tools your employees are using?&quot;</li>
      </ul>

      <h3>Identifying Pain Points</h3>
      <ul>
        <li>&quot;Have auditors or regulators asked about your AI controls?&quot;</li>
        <li>&quot;What happens to an AI agent&apos;s access when its creator leaves the company?&quot;</li>
        <li>&quot;How do you ensure AI can only access data users are authorized to see?&quot;</li>
        <li>&quot;What would happen if an AI agent&apos;s credentials were compromised?&quot;</li>
      </ul>

      <h3>Qualifying the Opportunity</h3>
      <ul>
        <li>&quot;Is AI security on your CISO&apos;s priority list for this year?&quot;</li>
        <li>&quot;Do you have budget allocated for AI governance initiatives?&quot;</li>
        <li>&quot;Who would be involved in an AI security decision&mdash;security, IT, legal, compliance?&quot;</li>
        <li>&quot;What would trigger urgency around AI agent security for your organization?&quot;</li>
      </ul>

      <Callout type="tip" title="Pro Tip">
        The best opportunities often come from customers who have already experienced
        an AI security incident or received audit findings. Listen for stories about
        &quot;that time when...&quot; or &quot;our auditors asked about...&quot;
      </Callout>

      <PageNavigation />
    </div>
  );
}
