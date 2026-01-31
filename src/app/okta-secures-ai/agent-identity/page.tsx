import { Callout, CodeBlock } from "@/components";
import { PageNavigation } from "@/components/PageNavigation";

export const metadata = {
  title: "Agent Identity - OktAIlearn",
  description: "Learn how Okta defines AI agents as Workload Principals with discovery, registration, and metadata",
};

export default function AgentIdentity() {
  return (
    <div className="prose max-w-none">
      <h1>Agent Identity</h1>
      <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">
        Okta&apos;s Workload Identity strategy treats AI agents as first-class
        &quot;Workload Principals&quot;&mdash;identities that can be discovered,
        registered, and governed like any other entity in your identity infrastructure.
      </p>

      <Callout type="info" title="Key Concept">
        A <strong>Workload Principal</strong> is a non-human identity representing an
        AI agent, service, or automated process. Unlike static service accounts,
        Workload Principals carry rich metadata about ownership, purpose, and
        relationships to other identities.
      </Callout>

      <h2>Discovery and Registration</h2>
      <p>
        The first step in securing AI agents is knowing they exist. Okta provides
        tools to discover unmanaged &quot;shadow AI&quot; agents operating within your
        environment&mdash;agents that may have been deployed without proper governance.
      </p>

      <h3>Shadow AI Detection</h3>
      <p>
        Shadow AI agents can proliferate when teams deploy AI solutions without
        centralized oversight. These unmanaged agents pose significant risks:
      </p>
      <ul>
        <li><strong>No Accountability:</strong> Unknown ownership means unclear responsibility</li>
        <li><strong>Uncontrolled Access:</strong> May have excessive permissions accumulated over time</li>
        <li><strong>No Audit Trail:</strong> Actions cannot be traced or reviewed</li>
        <li><strong>Compliance Risk:</strong> May access or process data in violation of policies</li>
      </ul>

      <h3>API-Driven Registration</h3>
      <p>
        Once discovered, administrators register agents as Workload Principals via an
        API-driven workflow. This approach discourages manual processes and ensures
        consistent policy enforcement.
      </p>

      <CodeBlock language="json" filename="Example: Workload Principal Registration">
{`{
  "type": "workload_principal",
  "profile": {
    "name": "invoice-processing-bot",
    "display_name": "Invoice Processing Bot",
    "description": "Automated invoice processing and approval workflow",
    "machine": {
      "owner_id": "00u1234567890abcdef",
      "parent_id": null,
      "function_description": "Invoice Processing Bot",
      "created_by": "admin@example.com",
      "department": "Finance"
    }
  },
  "credentials": {
    "signing": {
      "kid": "agent-key-001",
      "algorithm": "RS256"
    }
  }
}`}
      </CodeBlock>

      <h2>Agent Metadata Fields</h2>
      <p>
        To ensure clear purpose and accountability, each agent&apos;s record includes
        specific metadata that defines its identity and relationships:
      </p>

      <div className="not-prose overflow-x-auto my-6">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-100 dark:bg-gray-800">
              <th className="px-4 py-2 text-left font-semibold text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700">Field</th>
              <th className="px-4 py-2 text-left font-semibold text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700">Purpose</th>
              <th className="px-4 py-2 text-left font-semibold text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700">Example</th>
            </tr>
          </thead>
          <tbody className="text-gray-700 dark:text-gray-300">
            <tr>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700 font-mono text-sm">machine.owner_id</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Links the agent to its accountable human employee</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700 font-mono text-sm">00u1234567890abcdef</td>
            </tr>
            <tr>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700 font-mono text-sm">machine.parent_id</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Links an ephemeral agent to a parent service identity</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700 font-mono text-sm">srv9876543210fedcba</td>
            </tr>
            <tr>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700 font-mono text-sm">machine.function_description</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Human-readable description of the agent&apos;s purpose</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">&quot;Invoice Processing Bot&quot;</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3>Owner ID: Human Accountability</h3>
      <p>
        The <code>machine.owner_id</code> field is critical for governance. Every AI
        agent must be linked to a human owner who is accountable for its actions.
        This creates a clear chain of responsibility:
      </p>
      <ul>
        <li>The owner is notified of agent activities and anomalies</li>
        <li>Access reviews require owner approval to maintain permissions</li>
        <li>Policy violations are escalated to the owner</li>
        <li>Audit trails connect agent actions to human accountability</li>
      </ul>

      <h3>Parent ID: Hierarchical Relationships</h3>
      <p>
        The <code>machine.parent_id</code> field supports complex agent architectures
        where ephemeral or child agents are spawned by parent services:
      </p>

      <CodeBlock language="json" filename="Example: Parent-Child Agent Hierarchy">
{`{
  "parent_service": {
    "id": "srv-orchestrator-001",
    "name": "AI Orchestration Service",
    "owner_id": "00u-cto-001"
  },
  "child_agents": [
    {
      "id": "agent-data-001",
      "name": "Data Analysis Agent",
      "parent_id": "srv-orchestrator-001",
      "function_description": "Analyzes financial datasets"
    },
    {
      "id": "agent-report-001",
      "name": "Report Generation Agent",
      "parent_id": "srv-orchestrator-001",
      "function_description": "Generates executive reports"
    }
  ]
}`}
      </CodeBlock>

      <h2>Identity Lifecycle States</h2>
      <p>
        Workload Principals progress through defined lifecycle states that control
        their capabilities:
      </p>

      <div className="not-prose grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
        <div className="p-4 rounded-lg border border-gray-200 dark:border-gray-800 bg-blue-50 dark:bg-blue-900/20">
          <h4 className="font-semibold text-blue-700 dark:text-blue-300 mb-2">Discovered</h4>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Identified but not yet registered. Cannot access protected resources.
          </p>
        </div>
        <div className="p-4 rounded-lg border border-gray-200 dark:border-gray-800 bg-green-50 dark:bg-green-900/20">
          <h4 className="font-semibold text-green-700 dark:text-green-300 mb-2">Active</h4>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Registered with owner. Can request access tokens and perform authorized actions.
          </p>
        </div>
        <div className="p-4 rounded-lg border border-gray-200 dark:border-gray-800 bg-yellow-50 dark:bg-yellow-900/20">
          <h4 className="font-semibold text-yellow-700 dark:text-yellow-300 mb-2">Suspended</h4>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Temporarily disabled. Existing tokens revoked, new requests denied.
          </p>
        </div>
        <div className="p-4 rounded-lg border border-gray-200 dark:border-gray-800 bg-red-50 dark:bg-red-900/20">
          <h4 className="font-semibold text-red-700 dark:text-red-300 mb-2">Deprovisioned</h4>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Permanently retired. All credentials and access rights removed.
          </p>
        </div>
      </div>

      <h2>Registration Workflow</h2>
      <p>
        A typical agent registration workflow involves several steps to ensure
        proper governance from the start:
      </p>

      <ol>
        <li><strong>Discovery:</strong> Agent is identified through network analysis or API scanning</li>
        <li><strong>Classification:</strong> Agent type and risk level are assessed</li>
        <li><strong>Owner Assignment:</strong> A human owner is identified and notified</li>
        <li><strong>Policy Review:</strong> Required permissions are documented and approved</li>
        <li><strong>Registration:</strong> Agent is created as a Workload Principal via API</li>
        <li><strong>Credential Issuance:</strong> Cryptographic keys are generated and securely distributed</li>
        <li><strong>Activation:</strong> Agent is enabled and begins operating under governance</li>
      </ol>

      <Callout type="warning" title="Security Consideration">
        Never register agents without an assigned human owner. Orphaned agents create
        accountability gaps and compliance risks. If an agent&apos;s original owner
        leaves the organization, Intelligent Inheritance ensures ownership transfers
        automatically.
      </Callout>

      <h2>Best Practices</h2>
      <ul>
        <li>Implement automated discovery to identify shadow AI agents proactively</li>
        <li>Require owner approval before activating any new agent registration</li>
        <li>Use descriptive function descriptions that clearly state the agent&apos;s purpose</li>
        <li>Establish naming conventions for easy identification and categorization</li>
        <li>Document parent-child relationships for complex agent architectures</li>
        <li>Regularly audit agent inventories to ensure accuracy</li>
      </ul>

      <Callout type="tip" title="Pro Tip">
        Create templates for common agent types (data processing, reporting, automation)
        to streamline registration while ensuring consistent metadata and policy
        application.
      </Callout>

      <PageNavigation />
    </div>
  );
}
