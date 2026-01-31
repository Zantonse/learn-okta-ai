import { Callout, CodeBlock } from "@/components";
import { PageNavigation } from "@/components/PageNavigation";

export const metadata = {
  title: "Agent Governance - OktAIlearn",
  description: "Learn about AI agent lifecycle management, ownership accountability, and continuous monitoring",
};

export default function AgentGovernance() {
  return (
    <div className="prose max-w-none">
      <h1>Agent Governance</h1>
      <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">
        Okta&apos;s governance framework ensures AI agents remain accountable throughout
        their lifecycle&mdash;from registration to retirement&mdash;with human ownership,
        intelligent inheritance, continuous monitoring, and automated de-provisioning.
      </p>

      <Callout type="info" title="Governance Principle">
        Every AI agent must have a human owner who is accountable for its actions.
        This accountability persists through the agent&apos;s entire lifecycle and
        transfers automatically when organizational changes occur.
      </Callout>

      <h2>Ownership and Accountability</h2>
      <p>
        The foundation of agent governance is human accountability. Every AI agent
        identity must be linked to a human owner, establishing a clear line of
        responsibility for the agent&apos;s actions.
      </p>

      <h3>Owner Responsibilities</h3>
      <ul>
        <li><strong>Authorization:</strong> Approve the agent&apos;s initial permissions and access rights</li>
        <li><strong>Monitoring:</strong> Review agent activity reports and anomaly alerts</li>
        <li><strong>Certification:</strong> Re-approve permissions during periodic access reviews</li>
        <li><strong>Incident Response:</strong> Respond to security events involving the agent</li>
        <li><strong>Retirement:</strong> Initiate de-provisioning when the agent is no longer needed</li>
      </ul>

      <CodeBlock language="json" filename="Example: Ownership Record">
{`{
  "agent_id": "agent-invoice-bot-001",
  "ownership": {
    "primary_owner": {
      "user_id": "00u-sarah-finance-001",
      "name": "Sarah Chen",
      "email": "sarah.chen@example.com",
      "department": "Finance",
      "assigned_date": "2024-01-15T00:00:00Z"
    },
    "backup_owner": {
      "user_id": "00u-mike-finance-002",
      "name": "Mike Johnson",
      "email": "mike.johnson@example.com"
    },
    "manager_chain": [
      "00u-david-finance-director",
      "00u-jennifer-cfo"
    ]
  }
}`}
      </CodeBlock>

      <h2>Intelligent Inheritance</h2>
      <p>
        When an agent owner leaves the company or changes roles, ownership cannot
        simply vanish. Intelligent Inheritance ensures ownership automatically
        cascades up the management hierarchy to prevent orphaned agents.
      </p>

      <h3>Inheritance Rules</h3>
      <div className="not-prose overflow-x-auto my-6">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-100 dark:bg-gray-800">
              <th className="px-4 py-2 text-left font-semibold text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700">Event</th>
              <th className="px-4 py-2 text-left font-semibold text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700">Action</th>
              <th className="px-4 py-2 text-left font-semibold text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700">New Owner</th>
            </tr>
          </thead>
          <tbody className="text-gray-700 dark:text-gray-300">
            <tr>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Owner leaves company</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Transfer to manager</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Direct manager</td>
            </tr>
            <tr>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Owner changes department</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Review and reassign</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">New team member or manager</td>
            </tr>
            <tr>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Manager also leaves</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Cascade up hierarchy</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Next level manager</td>
            </tr>
            <tr>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Reaches C-level</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Redirect to delegates</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Designated admin group</td>
            </tr>
          </tbody>
        </table>
      </div>

      <CodeBlock language="json" filename="Example: Inheritance Event">
{`{
  "event_type": "ownership.inherited",
  "timestamp": "2024-02-01T09:00:00Z",
  "agent_id": "agent-invoice-bot-001",
  "previous_owner": {
    "user_id": "00u-sarah-finance-001",
    "reason": "employment_terminated"
  },
  "new_owner": {
    "user_id": "00u-david-finance-director",
    "name": "David Park",
    "relationship": "direct_manager"
  },
  "notification_sent": true,
  "review_required_by": "2024-02-15T00:00:00Z"
}`}
      </CodeBlock>

      <h2>C-Level Guardrail</h2>
      <p>
        Without proper controls, inheritance could eventually cascade up to C-level
        executives, overloading them with agent ownership. The C-Level Guardrail
        prevents this by redirecting ownership to a delegated admin group.
      </p>

      <Callout type="warning" title="Important">
        The C-Level Guardrail is not just about convenience&mdash;it&apos;s a security
        control. Executives who accumulate too many direct reports and agent ownerships
        cannot effectively review and govern all their assets.
      </Callout>

      <h3>Guardrail Configuration</h3>
      <CodeBlock language="json" filename="Example: C-Level Guardrail Policy">
{`{
  "guardrail_policy": {
    "protected_roles": [
      "CEO", "CFO", "CTO", "CIO", "CISO", "COO"
    ],
    "redirect_to": {
      "group_id": "grp-ai-governance-admins",
      "group_name": "AI Governance Administrators",
      "notification_email": "ai-governance@example.com"
    },
    "actions": {
      "on_inheritance_attempt": "redirect_to_admin_group",
      "on_redirect": "notify_executive_assistant",
      "review_sla_days": 14
    }
  }
}`}
      </CodeBlock>

      <h2>Continuous Monitoring</h2>
      <p>
        All agent actions are logged for a transparent audit trail. This monitoring
        serves multiple purposes: security detection, compliance evidence, and
        operational visibility.
      </p>

      <h3>Monitored Events</h3>
      <ul>
        <li><strong>Authentication Events:</strong> Token requests, credential usage, DPoP proofs</li>
        <li><strong>Authorization Events:</strong> FGA checks, permission grants, access denials</li>
        <li><strong>Resource Access:</strong> APIs called, data accessed, actions performed</li>
        <li><strong>Lifecycle Events:</strong> Registration, suspension, ownership changes</li>
        <li><strong>Anomalies:</strong> Unusual access patterns, failed authentications, policy violations</li>
      </ul>

      <CodeBlock language="json" filename="Example: Agent Audit Log Entry">
{`{
  "timestamp": "2024-01-20T14:32:15Z",
  "event_id": "evt-789xyz",
  "agent_id": "agent-invoice-bot-001",
  "owner_id": "00u-sarah-finance-001",
  "event_type": "resource.accessed",
  "details": {
    "resource_type": "salesforce_opportunity",
    "resource_id": "opp-12345",
    "action": "read",
    "delegated_from": "user-alice-001",
    "authorization_method": "fga_check",
    "result": "allowed"
  },
  "context": {
    "source_ip": "10.0.1.50",
    "dpop_key_id": "key-agent-001",
    "session_id": "sess-abc123"
  }
}`}
      </CodeBlock>

      <h2>Access Reviews and Certification</h2>
      <p>
        Governance includes regular access reviews where the human owner must
        re-approve the agent&apos;s permissions. These certification campaigns ensure
        that permissions remain appropriate over time.
      </p>

      <h3>Certification Campaign Types</h3>
      <div className="not-prose grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
        <div className="p-4 rounded-lg border border-gray-200 dark:border-gray-800">
          <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Periodic Reviews</h4>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Scheduled reviews (quarterly, annually) where all agent permissions
            are certified by their owners.
          </p>
        </div>
        <div className="p-4 rounded-lg border border-gray-200 dark:border-gray-800">
          <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Event-Triggered Reviews</h4>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Reviews triggered by ownership changes, anomaly detection, or
            policy updates.
          </p>
        </div>
        <div className="p-4 rounded-lg border border-gray-200 dark:border-gray-800">
          <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Risk-Based Reviews</h4>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            More frequent reviews for high-risk agents with access to sensitive
            data or privileged operations.
          </p>
        </div>
        <div className="p-4 rounded-lg border border-gray-200 dark:border-gray-800">
          <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Compliance Reviews</h4>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Reviews required by regulatory frameworks (SOX, HIPAA, GDPR) for
            agents handling regulated data.
          </p>
        </div>
      </div>

      <CodeBlock language="json" filename="Example: Certification Campaign">
{`{
  "campaign_id": "cert-q1-2024-ai-agents",
  "campaign_name": "Q1 2024 AI Agent Access Review",
  "status": "in_progress",
  "scope": {
    "agent_count": 47,
    "filter": "department:Finance OR risk_level:high"
  },
  "timeline": {
    "start_date": "2024-01-01",
    "due_date": "2024-01-31",
    "reminder_dates": ["2024-01-15", "2024-01-25"]
  },
  "progress": {
    "total_items": 156,
    "certified": 89,
    "revoked": 12,
    "pending": 55
  },
  "escalation": {
    "overdue_action": "notify_manager",
    "auto_revoke_after_days": 45
  }
}`}
      </CodeBlock>

      <h2>Retirement and De-Provisioning</h2>
      <p>
        When an agent is no longer needed, it must be properly retired. Automatic
        de-provisioning ensures all access rights are revoked and credentials are
        invalidated.
      </p>

      <h3>De-Provisioning Steps</h3>
      <ol>
        <li><strong>Initiation:</strong> Owner or automated policy triggers retirement</li>
        <li><strong>Grace Period:</strong> Optional window for dependent systems to migrate</li>
        <li><strong>Token Revocation:</strong> All active tokens are immediately invalidated</li>
        <li><strong>Credential Deletion:</strong> Signing keys and secrets are destroyed</li>
        <li><strong>Access Removal:</strong> FGA relationships and XAA grants are deleted</li>
        <li><strong>Record Retention:</strong> Audit logs are preserved per retention policy</li>
        <li><strong>Confirmation:</strong> Owner receives confirmation of complete de-provisioning</li>
      </ol>

      <Callout type="tip" title="Best Practice">
        Implement automated de-provisioning triggers for agents that have been
        inactive for extended periods. This prevents accumulation of dormant agents
        that could become security risks.
      </Callout>

      <h2>Governance Dashboard</h2>
      <p>
        Effective governance requires visibility. A governance dashboard provides
        real-time insights into your AI agent population:
      </p>

      <ul>
        <li><strong>Agent Inventory:</strong> Total count, by department, by risk level</li>
        <li><strong>Ownership Status:</strong> Agents with owners, orphaned agents, pending transfers</li>
        <li><strong>Access Review Status:</strong> Certification progress, overdue reviews</li>
        <li><strong>Activity Metrics:</strong> Active agents, dormant agents, anomaly rates</li>
        <li><strong>Compliance Score:</strong> Policy compliance, audit readiness</li>
      </ul>

      <h2>Best Practices</h2>
      <ul>
        <li>Never create agents without assigned human owners</li>
        <li>Configure inheritance policies before deploying agents at scale</li>
        <li>Set appropriate review frequencies based on agent risk levels</li>
        <li>Implement automatic dormant agent detection and retirement workflows</li>
        <li>Integrate governance events with SIEM for security correlation</li>
        <li>Train agent owners on their responsibilities and review procedures</li>
      </ul>

      <PageNavigation />
    </div>
  );
}
