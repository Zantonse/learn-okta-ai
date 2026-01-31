import { Callout, CodeBlock } from "@/components";
import { PageNavigation } from "@/components/PageNavigation";

export const metadata = {
  title: "Agentic Workflows - OktAIlearn",
  description: "Learn about MCP, A2A Protocol, and MCP Gateway for secure agent communication patterns",
};

export default function AgenticWorkflows() {
  return (
    <div className="prose max-w-none">
      <h1>Agentic Workflows</h1>
      <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">
        Secure AI agent communication patterns using Model Context Protocol (MCP) for
        tool access, Agent-to-Agent (A2A) Protocol for collaboration, and MCP Gateway
        for protecting legacy systems.
      </p>

      <Callout type="info" title="Communication Patterns">
        AI agents need two types of communication: <strong>vertical</strong> (agent to
        tools and data sources) and <strong>horizontal</strong> (agent to other agents).
        MCP standardizes vertical communication while A2A enables horizontal collaboration.
      </Callout>

      <h2>Model Context Protocol (MCP)</h2>
      <p>
        MCP is an open standard that acts as a &quot;universal remote&quot; for AI,
        standardizing how a single agent connects to its external tools and data
        sources. Think of it as vertical communication&mdash;the agent reaching down
        to access capabilities.
      </p>

      <h3>MCP Architecture</h3>
      <p>
        An MCP server exposes capabilities to agent clients through a standardized
        interface:
      </p>

      <div className="not-prose overflow-x-auto my-6">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-100 dark:bg-gray-800">
              <th className="px-4 py-2 text-left font-semibold text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700">Capability</th>
              <th className="px-4 py-2 text-left font-semibold text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700">Description</th>
              <th className="px-4 py-2 text-left font-semibold text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700">Example</th>
            </tr>
          </thead>
          <tbody className="text-gray-700 dark:text-gray-300">
            <tr>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700 font-semibold">Prompts</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Pre-defined prompt templates for common operations</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">&quot;Summarize user permissions&quot;</td>
            </tr>
            <tr>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700 font-semibold">Resources</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Data sources the agent can read from</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">User directory, application catalog</td>
            </tr>
            <tr>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700 font-semibold">Tools</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Actions the agent can execute</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Create user, assign application, reset password</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3>Okta MCP Server</h3>
      <p>
        The Okta MCP Server translates an agent&apos;s natural language commands into
        structured API calls to Okta&apos;s identity APIs. This allows AI agents to
        manage identity operations without direct API integration:
      </p>

      <CodeBlock language="json" filename="Example: Okta MCP Server Capabilities">
{`{
  "server_info": {
    "name": "okta-mcp-server",
    "version": "1.0.0",
    "vendor": "Okta"
  },
  "capabilities": {
    "prompts": [
      {
        "name": "user_access_summary",
        "description": "Generate a summary of a user's application access"
      },
      {
        "name": "group_membership_report",
        "description": "List all members of a specified group"
      }
    ],
    "resources": [
      {
        "uri": "okta://users",
        "name": "User Directory",
        "description": "Access to user profiles and attributes"
      },
      {
        "uri": "okta://applications",
        "name": "Application Catalog",
        "description": "List of configured applications"
      }
    ],
    "tools": [
      {
        "name": "create_user",
        "description": "Create a new user in Okta",
        "input_schema": {
          "type": "object",
          "properties": {
            "email": { "type": "string" },
            "firstName": { "type": "string" },
            "lastName": { "type": "string" }
          },
          "required": ["email", "firstName", "lastName"]
        }
      },
      {
        "name": "assign_application",
        "description": "Assign an application to a user",
        "input_schema": {
          "type": "object",
          "properties": {
            "userId": { "type": "string" },
            "appId": { "type": "string" }
          },
          "required": ["userId", "appId"]
        }
      }
    ]
  }
}`}
      </CodeBlock>

      <h2>Agent-to-Agent (A2A) Protocol</h2>
      <p>
        While MCP handles vertical communication to tools, the A2A protocol enables
        horizontal communication between agents. It&apos;s designed for &quot;agent swarms&quot;
        where multiple, independent agents collaborate and delegate tasks to each other.
      </p>

      <h3>A2A vs MCP</h3>
      <div className="not-prose grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
        <div className="p-4 rounded-lg border border-blue-200 dark:border-blue-800 bg-blue-50 dark:bg-blue-900/20">
          <h4 className="font-semibold text-blue-700 dark:text-blue-300 mb-2">MCP (Vertical)</h4>
          <ul className="text-sm text-gray-600 dark:text-gray-400 list-disc list-inside space-y-1">
            <li>Agent to tools/data sources</li>
            <li>Hierarchical relationship</li>
            <li>OAuth-based authentication</li>
            <li>Standardized tool interface</li>
          </ul>
        </div>
        <div className="p-4 rounded-lg border border-purple-200 dark:border-purple-800 bg-purple-50 dark:bg-purple-900/20">
          <h4 className="font-semibold text-purple-700 dark:text-purple-300 mb-2">A2A (Horizontal)</h4>
          <ul className="text-sm text-gray-600 dark:text-gray-400 list-disc list-inside space-y-1">
            <li>Agent to other agents</li>
            <li>Peer relationship</li>
            <li>Flexible security schemes</li>
            <li>Skill discovery and delegation</li>
          </ul>
        </div>
      </div>

      <h3>A2A Capabilities</h3>
      <p>
        A2A standardizes how agents discover each other&apos;s skills and communicate
        as peers:
      </p>

      <CodeBlock language="json" filename="Example: A2A Agent Card">
{`{
  "agent_id": "agent-financial-analyst",
  "name": "Financial Analysis Agent",
  "description": "Analyzes financial data and generates reports",
  "skills": [
    {
      "id": "financial_analysis",
      "name": "Financial Data Analysis",
      "description": "Analyze datasets and identify trends",
      "input_modes": ["structured_data", "natural_language"],
      "output_modes": ["report", "chart_data"]
    },
    {
      "id": "report_generation",
      "name": "Report Generation",
      "description": "Generate formatted reports from analysis results",
      "input_modes": ["analysis_results"],
      "output_modes": ["pdf", "markdown"]
    }
  ],
  "authentication": {
    "schemes": ["oauth2", "mtls"],
    "oauth2": {
      "token_endpoint": "https://auth.example.com/oauth/token",
      "scopes": ["agent:invoke"]
    }
  },
  "endpoints": {
    "invoke": "https://agents.example.com/financial-analyst/invoke",
    "status": "https://agents.example.com/financial-analyst/status"
  }
}`}
      </CodeBlock>

      <h3>A2A Task Delegation</h3>
      <CodeBlock language="json" filename="Example: A2A Task Request">
{`// Orchestrator agent delegating to specialist agent
POST /financial-analyst/invoke HTTP/1.1
Host: agents.example.com
Authorization: Bearer <dpop-bound-token>
DPoP: <dpop-proof>

{
  "task_id": "task-q4-report-001",
  "skill": "financial_analysis",
  "input": {
    "mode": "structured_data",
    "data": {
      "source": "salesforce://opportunities",
      "filters": {
        "close_date": "2024-Q4",
        "status": "Closed Won"
      }
    }
  },
  "context": {
    "delegated_from": "user:alice@example.com",
    "purpose": "Q4 earnings report preparation",
    "fga_context": {
      "user": "user:alice",
      "delegated_to": "agent:orchestrator",
      "sub_delegated_to": "agent:financial-analyst"
    }
  },
  "callback": {
    "url": "https://agents.example.com/orchestrator/callback",
    "events": ["completed", "failed", "requires_approval"]
  }
}`}
      </CodeBlock>

      <h2>MCP Gateway</h2>
      <p>
        The MCP Gateway is a Policy Enforcement Point (PEP) that sits between AI
        agents and backend services. Its primary function is to protect services,
        especially legacy systems that cannot interpret modern security protocols.
      </p>

      <Callout type="warning" title="Security Critical">
        Legacy systems often lack support for DPoP, FGA, or even modern OAuth flows.
        The MCP Gateway bridges this gap by handling security checks before forwarding
        requests to unprotected backends.
      </Callout>

      <h3>Gateway Functions</h3>
      <div className="not-prose grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
        <div className="p-4 rounded-lg border border-gray-200 dark:border-gray-800">
          <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Request Interception</h4>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Intercepts all agent requests before they reach backend services.
          </p>
        </div>
        <div className="p-4 rounded-lg border border-gray-200 dark:border-gray-800">
          <h4 className="font-semibold text-gray-900 dark:text-white mb-2">FGA Authorization</h4>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Calls Okta FGA for real-time authorization decisions on each request.
          </p>
        </div>
        <div className="p-4 rounded-lg border border-gray-200 dark:border-gray-800">
          <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Protocol Translation</h4>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Converts modern auth (DPoP, XAA) to legacy formats (basic auth, API keys).
          </p>
        </div>
        <div className="p-4 rounded-lg border border-gray-200 dark:border-gray-800">
          <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Audit Logging</h4>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Records all requests and authorization decisions for compliance.
          </p>
        </div>
      </div>

      <h3>Gateway Flow</h3>
      <CodeBlock language="text" filename="MCP Gateway Authorization Flow">
{`1. Agent sends request to MCP Gateway
   ├── Request includes: DPoP-bound token, target resource, action
   └── Gateway validates DPoP proof

2. Gateway extracts authorization context
   ├── Agent identity (from token)
   ├── User delegation (from XAA context)
   └── Requested resource and action

3. Gateway calls Okta FGA
   ├── Query: "Can agent:X perform action:Y on resource:Z?"
   ├── Context: "Delegated from user:A"
   └── Response: { "allowed": true/false }

4. Based on FGA response:
   ├── If allowed: Forward request to backend (with credential translation)
   └── If denied: Return 403 with audit log entry

5. Gateway logs complete audit trail
   ├── Request details, authorization decision, response status
   └── Correlation IDs for end-to-end tracing`}
      </CodeBlock>

      <h2>Use Case: Financial Data Analysis</h2>
      <p>
        A practical example showing how MCP, A2A, and MCP Gateway work together:
      </p>

      <div className="not-prose my-6 p-6 bg-gray-50 dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800">
        <h4 className="font-semibold text-gray-900 dark:text-white mb-4">Scenario: Q4 Earnings Report Generation</h4>
        <ol className="text-sm text-gray-700 dark:text-gray-300 space-y-3">
          <li><strong>1. User Request:</strong> Analyst Alice asks the orchestrator agent to prepare Q4 earnings report</li>
          <li><strong>2. A2A Delegation:</strong> Orchestrator delegates data retrieval to Financial Analysis Agent</li>
          <li><strong>3. MCP Tool Access:</strong> Financial Agent uses Okta MCP Server to verify its permissions</li>
          <li><strong>4. XAA Token:</strong> Agent obtains DPoP-bound token for Salesforce via XAA</li>
          <li><strong>5. Salesforce Access:</strong> Agent queries Salesforce API with secure token</li>
          <li><strong>6. Legacy Database:</strong> For internal data, request goes through MCP Gateway</li>
          <li><strong>7. FGA Check:</strong> Gateway calls FGA to verify agent can access Q4 financial data</li>
          <li><strong>8. Data Retrieval:</strong> Permitted data is retrieved and returned to agent</li>
          <li><strong>9. A2A Callback:</strong> Financial Agent returns results to orchestrator</li>
          <li><strong>10. Report Delivery:</strong> Orchestrator compiles and delivers report to Alice</li>
        </ol>
      </div>

      <h2>Use Case: HR Automation</h2>
      <p>
        Another example demonstrating agent workflows in HR processes:
      </p>

      <div className="not-prose my-6 p-6 bg-gray-50 dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800">
        <h4 className="font-semibold text-gray-900 dark:text-white mb-4">Scenario: New Hire Onboarding</h4>
        <ol className="text-sm text-gray-700 dark:text-gray-300 space-y-3">
          <li><strong>1. Trigger:</strong> New hire record created in Workday (source of truth)</li>
          <li><strong>2. HR Agent Activation:</strong> HR Onboarding Agent receives webhook notification</li>
          <li><strong>3. MCP Tool Access:</strong> Agent uses Okta MCP Server to create user account</li>
          <li><strong>4. FGA Policy Check:</strong> FGA verifies agent can create users with &quot;probationary&quot; status</li>
          <li><strong>5. Account Creation:</strong> User created in Okta, AD account provisioned</li>
          <li><strong>6. A2A Collaboration:</strong> HR Agent delegates to IT Provisioning Agent for app access</li>
          <li><strong>7. Application Assignment:</strong> Standard apps assigned based on role/department</li>
          <li><strong>8. MCP Gateway:</strong> Legacy HR system updated via gateway with proper authorization</li>
          <li><strong>9. Audit Trail:</strong> All actions logged with agent IDs and FGA decisions</li>
          <li><strong>10. Notification:</strong> HR director (agent owner) receives summary of onboarding actions</li>
        </ol>
      </div>

      <h2>Security Considerations</h2>
      <ul>
        <li><strong>Always use DPoP:</strong> Tokens for MCP and A2A should be sender-constrained</li>
        <li><strong>Validate agent cards:</strong> Verify A2A agent identities before accepting delegations</li>
        <li><strong>Implement rate limiting:</strong> Protect MCP servers from agent abuse</li>
        <li><strong>Log all communications:</strong> Maintain audit trails for both MCP and A2A interactions</li>
        <li><strong>Scope delegations:</strong> A2A task requests should include minimal necessary permissions</li>
        <li><strong>Gateway everything:</strong> Route all legacy system access through MCP Gateway</li>
      </ul>

      <Callout type="tip" title="Best Practice">
        Design your agent architecture with clear boundaries: use MCP for tool access,
        A2A for agent collaboration, and always route through MCP Gateway when accessing
        systems that don&apos;t support modern security protocols.
      </Callout>

      <PageNavigation />
    </div>
  );
}
