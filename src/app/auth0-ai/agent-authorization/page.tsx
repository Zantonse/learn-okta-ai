import { Callout, CodeBlock } from "@/components";
import { PageNavigation } from "@/components/PageNavigation";

export const metadata = {
  title: "Agent Authorization - OktAIlearn",
  description: "Learn how to implement fine-grained authorization for AI agents",
};

export default function AgentAuthorization() {
  return (
    <div className="prose max-w-none">
      <h1>Agent Authorization</h1>
      <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">
        Implement fine-grained authorization for AI agents that act on behalf of
        users, ensuring they have appropriate permissions while maintaining
        security and auditability.
      </p>

      <Callout type="info" title="The Agent Challenge">
        AI agents are autonomous systems that perform tasks for users. Unlike direct
        user actions, agent actions require careful permission boundaries, explicit
        consent, and comprehensive audit trails.
      </Callout>

      <h2>Understanding AI Agents</h2>

      <h3>Types of AI Agents</h3>
      <div className="not-prose grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
        <div className="p-4 rounded-lg border border-gray-200 dark:border-gray-800">
          <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Task Agents</h4>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
            Perform specific, bounded tasks like scheduling meetings or summarizing documents.
          </p>
          <span className="text-xs px-2 py-1 bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300 rounded">Low Risk</span>
        </div>
        <div className="p-4 rounded-lg border border-gray-200 dark:border-gray-800">
          <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Assistant Agents</h4>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
            Help users with various tasks, may access multiple data sources and services.
          </p>
          <span className="text-xs px-2 py-1 bg-yellow-100 dark:bg-yellow-900 text-yellow-700 dark:text-yellow-300 rounded">Medium Risk</span>
        </div>
        <div className="p-4 rounded-lg border border-gray-200 dark:border-gray-800">
          <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Autonomous Agents</h4>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
            Operate independently with minimal supervision, can initiate actions proactively.
          </p>
          <span className="text-xs px-2 py-1 bg-orange-100 dark:bg-orange-900 text-orange-700 dark:text-orange-300 rounded">High Risk</span>
        </div>
        <div className="p-4 rounded-lg border border-gray-200 dark:border-gray-800">
          <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Multi-Agent Systems</h4>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
            Multiple agents collaborating, potentially with cascading permissions.
          </p>
          <span className="text-xs px-2 py-1 bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-300 rounded">Critical Risk</span>
        </div>
      </div>

      <h2>Authorization Models</h2>

      <h3>Delegated Authorization</h3>
      <p>
        Users explicitly grant agents permission to act on their behalf with
        specific scopes and constraints:
      </p>

      <CodeBlock language="typescript" filename="Agent Authorization Grant">
{`interface AgentGrant {
  grantId: string;
  userId: string;
  agentId: string;
  scopes: string[];
  constraints: {
    maxActions?: number;
    expiresAt?: Date;
    allowedResources?: string[];
    requireApproval?: string[];
  };
  createdAt: Date;
  revokedAt?: Date;
}

async function createAgentGrant(
  userId: string,
  agentId: string,
  requestedScopes: string[]
): Promise<AgentGrant> {
  // Verify user can delegate these scopes
  const userScopes = await getUserScopes(userId);
  const validScopes = requestedScopes.filter(s => userScopes.includes(s));

  if (validScopes.length === 0) {
    throw new Error('User cannot delegate any of the requested scopes');
  }

  // Create time-limited grant
  const grant: AgentGrant = {
    grantId: generateSecureId(),
    userId,
    agentId,
    scopes: validScopes,
    constraints: {
      maxActions: 100,
      expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000), // 24 hours
    },
    createdAt: new Date()
  };

  await saveGrant(grant);

  // Log for audit
  await auditLog({
    event: 'agent_grant_created',
    userId,
    agentId,
    scopes: validScopes
  });

  return grant;
}`}
      </CodeBlock>

      <h3>Constrained Permissions</h3>
      <p>
        Apply constraints that limit what agents can do even within their granted scopes:
      </p>

      <CodeBlock language="typescript" filename="Permission Constraints">
{`interface PermissionConstraint {
  type: 'resource' | 'action' | 'time' | 'rate' | 'approval';
  value: any;
}

const agentConstraints: Record<string, PermissionConstraint[]> = {
  'email_assistant': [
    { type: 'action', value: ['read', 'draft'] }, // Cannot send
    { type: 'rate', value: { max: 50, period: '1h' } },
  ],
  'calendar_agent': [
    { type: 'action', value: ['read', 'create', 'update'] },
    { type: 'resource', value: ['personal_calendar'] }, // Not shared calendars
    { type: 'approval', value: ['delete'] }, // Requires user approval to delete
  ],
  'data_analyst': [
    { type: 'action', value: ['read', 'aggregate'] },
    { type: 'resource', value: ['analytics_*'] }, // Only analytics tables
    { type: 'time', value: { hours: [9, 17] } }, // Business hours only
  ]
};

async function checkAgentPermission(
  agentId: string,
  action: string,
  resource: string
): Promise<{ allowed: boolean; requiresApproval: boolean }> {
  const constraints = agentConstraints[agentId] || [];

  for (const constraint of constraints) {
    switch (constraint.type) {
      case 'action':
        if (!constraint.value.includes(action)) {
          return { allowed: false, requiresApproval: false };
        }
        break;
      case 'resource':
        const patterns = constraint.value as string[];
        const matches = patterns.some(p =>
          new RegExp(p.replace('*', '.*')).test(resource)
        );
        if (!matches) {
          return { allowed: false, requiresApproval: false };
        }
        break;
      case 'approval':
        if (constraint.value.includes(action)) {
          return { allowed: true, requiresApproval: true };
        }
        break;
    }
  }

  return { allowed: true, requiresApproval: false };
}`}
      </CodeBlock>

      <Callout type="warning" title="Principle of Least Privilege">
        Always grant agents the minimum permissions needed for their function.
        It&apos;s easier to expand permissions later than to recover from a security
        incident caused by over-privileged agents.
      </Callout>

      <h2>Consent and Approval Workflows</h2>

      <h3>User Consent Flow</h3>
      <p>
        Before an agent can act on behalf of a user, obtain explicit consent:
      </p>

      <CodeBlock language="typescript" filename="Consent Flow">
{`interface ConsentRequest {
  agentId: string;
  agentName: string;
  requestedScopes: string[];
  scopeDescriptions: Record<string, string>;
  purpose: string;
  duration: string;
}

async function requestAgentConsent(
  userId: string,
  request: ConsentRequest
): Promise<string> {
  // Create pending consent record
  const consentId = await createPendingConsent({
    userId,
    ...request,
    status: 'pending',
    createdAt: new Date()
  });

  // Return consent URL for user to review and approve
  return \`/consent/\${consentId}\`;
}

// User consent page handler
async function handleConsentDecision(
  consentId: string,
  decision: 'approve' | 'deny',
  modifications?: { scopes?: string[]; duration?: string }
): Promise<void> {
  const consent = await getConsent(consentId);

  if (decision === 'approve') {
    // Create the agent grant with any user modifications
    const grant = await createAgentGrant(
      consent.userId,
      consent.agentId,
      modifications?.scopes || consent.requestedScopes
    );

    await updateConsent(consentId, {
      status: 'approved',
      grantId: grant.grantId,
      approvedAt: new Date()
    });
  } else {
    await updateConsent(consentId, {
      status: 'denied',
      deniedAt: new Date()
    });
  }
}`}
      </CodeBlock>

      <h3>Action Approval</h3>
      <p>
        For sensitive actions, require real-time user approval:
      </p>

      <CodeBlock language="typescript" filename="Action Approval Flow">
{`interface ActionApprovalRequest {
  requestId: string;
  agentId: string;
  userId: string;
  action: string;
  resource: string;
  context: string;
  expiresAt: Date;
}

async function requestActionApproval(
  request: Omit<ActionApprovalRequest, 'requestId' | 'expiresAt'>
): Promise<ActionApprovalRequest> {
  const approvalRequest: ActionApprovalRequest = {
    ...request,
    requestId: generateSecureId(),
    expiresAt: new Date(Date.now() + 5 * 60 * 1000) // 5 minute timeout
  };

  await saveApprovalRequest(approvalRequest);

  // Notify user (push notification, email, etc.)
  await notifyUser(request.userId, {
    type: 'action_approval_required',
    title: 'Agent Action Requires Approval',
    body: \`\${request.agentId} wants to \${request.action} \${request.resource}\`,
    approvalUrl: \`/approve/\${approvalRequest.requestId}\`
  });

  return approvalRequest;
}

async function waitForApproval(requestId: string): Promise<boolean> {
  // Poll or use websocket for approval status
  const timeout = 5 * 60 * 1000;
  const startTime = Date.now();

  while (Date.now() - startTime < timeout) {
    const request = await getApprovalRequest(requestId);

    if (request.status === 'approved') return true;
    if (request.status === 'denied') return false;

    await sleep(1000);
  }

  // Timeout - treat as denied
  return false;
}`}
      </CodeBlock>

      <h2>Audit and Monitoring</h2>

      <h3>Comprehensive Audit Trail</h3>
      <p>
        Log all agent actions for security review and compliance:
      </p>

      <CodeBlock language="typescript" filename="Agent Audit Logging">
{`interface AgentAuditEntry {
  timestamp: Date;
  agentId: string;
  userId: string;
  grantId: string;
  action: string;
  resource: string;
  result: 'success' | 'denied' | 'error';
  details: Record<string, any>;
  riskScore?: number;
}

async function logAgentAction(entry: AgentAuditEntry): Promise<void> {
  // Calculate risk score based on action sensitivity
  entry.riskScore = calculateActionRisk(entry);

  // Store in audit log
  await auditStore.insert(entry);

  // Real-time monitoring alerts
  if (entry.riskScore > 70) {
    await alertSecurityTeam({
      type: 'high_risk_agent_action',
      entry
    });
  }

  // Anomaly detection
  const isAnomalous = await detectAnomaly(entry);
  if (isAnomalous) {
    await handleAnomalousAction(entry);
  }
}

function calculateActionRisk(entry: AgentAuditEntry): number {
  let risk = 0;

  // Base risk by action type
  const actionRisks: Record<string, number> = {
    'read': 10,
    'create': 30,
    'update': 40,
    'delete': 70,
    'execute': 80,
    'admin': 100
  };
  risk += actionRisks[entry.action] || 50;

  // Adjust for resource sensitivity
  if (entry.resource.includes('financial')) risk += 20;
  if (entry.resource.includes('pii')) risk += 20;
  if (entry.resource.includes('admin')) risk += 30;

  return Math.min(100, risk);
}`}
      </CodeBlock>

      <h2>Revocation and Emergency Stop</h2>

      <CodeBlock language="typescript" filename="Grant Revocation">
{`// Revoke a specific grant
async function revokeAgentGrant(
  grantId: string,
  reason: string
): Promise<void> {
  const grant = await getGrant(grantId);

  if (!grant || grant.revokedAt) {
    throw new Error('Grant not found or already revoked');
  }

  // Mark grant as revoked
  await updateGrant(grantId, {
    revokedAt: new Date(),
    revocationReason: reason
  });

  // Invalidate any active tokens
  await invalidateAgentTokens(grant.agentId, grant.userId);

  // Log revocation
  await auditLog({
    event: 'agent_grant_revoked',
    grantId,
    userId: grant.userId,
    agentId: grant.agentId,
    reason
  });
}

// Emergency stop - revoke all grants for an agent
async function emergencyStopAgent(
  agentId: string,
  reason: string
): Promise<void> {
  const grants = await getActiveGrantsForAgent(agentId);

  for (const grant of grants) {
    await revokeAgentGrant(grant.grantId, \`Emergency stop: \${reason}\`);
  }

  // Disable agent entirely
  await disableAgent(agentId);

  // Alert administrators
  await alertAdmins({
    type: 'agent_emergency_stop',
    agentId,
    reason,
    affectedUsers: grants.length
  });
}`}
      </CodeBlock>

      <h2>Best Practices</h2>

      <ul>
        <li><strong>Explicit Consent:</strong> Always get clear user consent before agents act</li>
        <li><strong>Time-Limited Grants:</strong> Use short expiration times and require re-authorization</li>
        <li><strong>Scope Constraints:</strong> Limit agents to the minimum necessary permissions</li>
        <li><strong>Action Approval:</strong> Require human approval for sensitive or irreversible actions</li>
        <li><strong>Comprehensive Auditing:</strong> Log all agent actions with context for review</li>
        <li><strong>Easy Revocation:</strong> Make it simple for users to revoke agent access</li>
        <li><strong>Anomaly Detection:</strong> Monitor for unusual agent behavior patterns</li>
        <li><strong>Emergency Procedures:</strong> Have clear processes to stop agents quickly</li>
      </ul>

      <Callout type="tip" title="Trust Hierarchy">
        Implement different trust levels for agents. New or third-party agents should
        have stricter constraints than well-established internal agents with proven
        track records.
      </Callout>

      <PageNavigation />
    </div>
  );
}
