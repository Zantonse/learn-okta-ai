import { Callout, CodeBlock } from "@/components";
import { PageNavigation } from "@/components/PageNavigation";

export const metadata = {
  title: "Agent Access Control - OktAIlearn",
  description: "Learn about XAA, DPoP, and Fine-Grained Authorization for securing AI agent access",
};

export default function AgentAccessControl() {
  return (
    <div className="prose max-w-none">
      <h1>Agent Access Control</h1>
      <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">
        Okta&apos;s Zero Trust architecture for AI agents combines Cross-App Access (XAA)
        for secure delegation, Proof-of-Possession (DPoP) for token binding, and
        Fine-Grained Authorization (FGA) for dynamic, relationship-based access control.
      </p>

      <Callout type="info" title="Zero Trust Principle">
        Every agent access request is continuously verified. No agent is trusted by
        default, regardless of network location or previous authentication. Identity,
        context, and authorization are validated for every action.
      </Callout>

      <h2>Cross-App Access (XAA)</h2>
      <p>
        Cross-App Access is Okta&apos;s implementation of the emerging IETF standard,
        the &quot;Identity Assertion JWT Authorization Grant&quot; (ID-JAG). It addresses
        the shadow AI problem by bringing Okta into the authorization loop for every
        agent-driven interaction.
      </p>

      <h3>How XAA Works</h3>
      <p>
        When an AI agent needs to act on a user&apos;s behalf, it cannot simply use
        stored credentials or long-lived tokens. Instead, XAA requires the agent to
        obtain a delegated token through Okta:
      </p>

      <ol>
        <li><strong>User Authorization:</strong> User grants the agent permission to act on their behalf</li>
        <li><strong>Identity Assertion:</strong> Agent presents its identity and the user&apos;s delegation grant to Okta</li>
        <li><strong>Policy Evaluation:</strong> Okta evaluates enterprise policies for this agent-user-app combination</li>
        <li><strong>Token Issuance:</strong> If approved, Okta issues a scoped, short-lived token</li>
        <li><strong>API Access:</strong> Agent uses the token to access the target application</li>
      </ol>

      <CodeBlock language="json" filename="Example: XAA Token Request">
{`POST /oauth2/token HTTP/1.1
Host: your-org.okta.com
Content-Type: application/x-www-form-urlencoded

grant_type=urn:ietf:params:oauth:grant-type:jwt-bearer
&assertion=eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9...
&client_id=agent-invoice-bot
&scope=salesforce:read salesforce:write
&resource=https://api.salesforce.com`}
      </CodeBlock>

      <h3>Benefits of XAA</h3>
      <div className="not-prose grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
        <div className="p-4 rounded-lg border border-gray-200 dark:border-gray-800">
          <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Centralized Control</h4>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Enterprise policies determine which agents can access which applications,
            replacing unmanageable user-level consents.
          </p>
        </div>
        <div className="p-4 rounded-lg border border-gray-200 dark:border-gray-800">
          <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Visibility</h4>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Every agent-to-application connection is logged and auditable through
            Okta&apos;s central identity platform.
          </p>
        </div>
        <div className="p-4 rounded-lg border border-gray-200 dark:border-gray-800">
          <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Scope Limitation</h4>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Tokens are scoped to specific resources and actions, enforcing least
            privilege at the protocol level.
          </p>
        </div>
        <div className="p-4 rounded-lg border border-gray-200 dark:border-gray-800">
          <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Short-Lived Tokens</h4>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Delegated tokens have limited lifetimes, reducing the window of
            opportunity for token theft.
          </p>
        </div>
      </div>

      <h2>Proof-of-Possession (DPoP)</h2>
      <p>
        Demonstrated Proof-of-Possession (DPoP) cryptographically binds access tokens
        to the specific agent they were issued to. Even if an attacker steals a token,
        it is useless without the corresponding private key.
      </p>

      <h3>How DPoP Works</h3>
      <ol>
        <li><strong>Key Generation:</strong> Agent generates a public/private key pair</li>
        <li><strong>DPoP Proof:</strong> When requesting a token, agent signs a proof with its private key</li>
        <li><strong>Token Binding:</strong> Okta binds the issued token to the agent&apos;s public key</li>
        <li><strong>Proof Verification:</strong> Every API request requires a fresh DPoP proof</li>
        <li><strong>Key Validation:</strong> Resource server validates the proof matches the bound token</li>
      </ol>

      <CodeBlock language="javascript" filename="Example: DPoP Proof Generation">
{`// DPoP Proof JWT Header
{
  "alg": "ES256",
  "typ": "dpop+jwt",
  "jwk": {
    "kty": "EC",
    "crv": "P-256",
    "x": "l8tFrhx-34tV3hRICRDY9zCkDlpBhF42UiUc_96Fqc",
    "y": "9VE4jf_Ok_o64zbTTlcuNJLEP6Y7TvnzYnKzK6lEdw"
  }
}

// DPoP Proof JWT Payload
{
  "jti": "unique-proof-id-123",
  "htm": "POST",
  "htu": "https://api.salesforce.com/data/v55/query",
  "iat": 1706745600,
  "ath": "fUHyO2r2Z3DZ53EsNrWBb0xWXoaNy59IiKCAqksmQEo"
}`}
      </CodeBlock>

      <Callout type="warning" title="Security Note">
        DPoP tokens are &quot;sender-constrained&quot;&mdash;they can only be used by the
        entity that possesses the private key. This prevents token replay attacks,
        man-in-the-middle attacks, and token exfiltration from compromised agents.
      </Callout>

      <h2>Fine-Grained Authorization (FGA)</h2>
      <p>
        Traditional Role-Based Access Control (RBAC) uses static roles that cannot
        handle the dynamic nature of AI agents. Okta FGA implements a Relationship-Based
        Access Control (ReBAC) model inspired by Google&apos;s Zanzibar system.
      </p>

      <h3>ReBAC vs RBAC</h3>
      <div className="not-prose overflow-x-auto my-6">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-100 dark:bg-gray-800">
              <th className="px-4 py-2 text-left font-semibold text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700">Aspect</th>
              <th className="px-4 py-2 text-left font-semibold text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700">RBAC</th>
              <th className="px-4 py-2 text-left font-semibold text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700">ReBAC (FGA)</th>
            </tr>
          </thead>
          <tbody className="text-gray-700 dark:text-gray-300">
            <tr>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Model</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Users have roles, roles have permissions</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Entities have relationships to objects</td>
            </tr>
            <tr>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Delegation</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Difficult to express</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Native: &quot;User A delegates to Agent B&quot;</td>
            </tr>
            <tr>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Granularity</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Coarse (role-level)</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Fine (object-level)</td>
            </tr>
            <tr>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Dynamic Changes</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Requires role reassignment</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Update relationships instantly</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3>FGA as Policy Decision Point</h3>
      <p>
        Okta FGA acts as a central Policy Decision Point (PDP) that evaluates access
        based on relationships between entities. Applications query FGA for authorization
        decisions rather than implementing their own logic.
      </p>

      <CodeBlock language="json" filename="Example: FGA Authorization Check">
{`// Check: Can Agent B read Document C on behalf of User A?

POST /stores/{store_id}/check HTTP/1.1
Host: api.fga.okta.com

{
  "tuple_key": {
    "user": "agent:invoice-bot",
    "relation": "can_read",
    "object": "document:quarterly-report-q4"
  },
  "contextual_tuples": {
    "tuple_keys": [
      {
        "user": "user:alice",
        "relation": "delegated_read",
        "object": "agent:invoice-bot"
      }
    ]
  }
}

// Response
{
  "allowed": true,
  "resolution": "user:alice is viewer of document:quarterly-report-q4
                AND user:alice delegated_read to agent:invoice-bot"
}`}
      </CodeBlock>

      <h3>FGA for RAG Systems</h3>
      <p>
        Retrieval-Augmented Generation (RAG) systems retrieve documents to provide
        context for LLM responses. FGA can check permissions on each retrieved document
        before it reaches the LLM, preventing data leakage:
      </p>

      <CodeBlock language="javascript" filename="Example: RAG with FGA Permission Filtering">
{`async function retrieveWithPermissions(query, userId, agentId) {
  // 1. Retrieve potentially relevant documents
  const candidates = await vectorDB.search(query, { limit: 20 });

  // 2. Batch check permissions via FGA
  const permissionChecks = candidates.map(doc => ({
    tuple_key: {
      user: \`agent:\${agentId}\`,
      relation: "can_read",
      object: \`document:\${doc.id}\`
    },
    contextual_tuples: {
      tuple_keys: [{
        user: \`user:\${userId}\`,
        relation: "delegated_read",
        object: \`agent:\${agentId}\`
      }]
    }
  }));

  const results = await fga.batchCheck(permissionChecks);

  // 3. Filter to only permitted documents
  const permitted = candidates.filter((_, i) => results[i].allowed);

  // 4. Pass only permitted documents to LLM
  return permitted;
}`}
      </CodeBlock>

      <Callout type="tip" title="Best Practice">
        Always perform FGA checks before passing any retrieved content to an LLM.
        This prevents indirect data leakage where sensitive information could be
        included in model responses.
      </Callout>

      <h2>Putting It Together</h2>
      <p>
        XAA, DPoP, and FGA work together to provide comprehensive access control:
      </p>

      <ol>
        <li><strong>XAA</strong> ensures the agent has enterprise-approved delegation to access an application</li>
        <li><strong>DPoP</strong> ensures the token cannot be stolen or replayed</li>
        <li><strong>FGA</strong> ensures the agent can only access specific resources the user has permitted</li>
      </ol>

      <div className="not-prose my-6 p-6 bg-gray-50 dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800">
        <h4 className="font-semibold text-gray-900 dark:text-white mb-4">Example Flow: Agent Accessing Customer Data</h4>
        <ol className="text-sm text-gray-700 dark:text-gray-300 space-y-2">
          <li>1. Agent requests XAA token for Salesforce access, signed with DPoP key</li>
          <li>2. Okta validates agent identity, user delegation, and enterprise policy</li>
          <li>3. Okta issues DPoP-bound token with limited scope and lifetime</li>
          <li>4. Agent queries Salesforce API with token and fresh DPoP proof</li>
          <li>5. For each customer record, Salesforce calls FGA to check agent permissions</li>
          <li>6. FGA evaluates relationships: user delegated access, agent can read customer</li>
          <li>7. Only permitted records are returned to the agent</li>
        </ol>
      </div>

      <h2>Best Practices</h2>
      <ul>
        <li>Implement XAA for all agent-to-application connections to ensure centralized policy enforcement</li>
        <li>Require DPoP for all agent tokens to prevent token theft and replay attacks</li>
        <li>Use FGA for resource-level authorization rather than relying on broad scopes</li>
        <li>Design FGA models that explicitly represent delegation relationships</li>
        <li>Implement permission checking in RAG pipelines before LLM processing</li>
        <li>Monitor and alert on authorization denials to detect potential misconfigurations or attacks</li>
      </ul>

      <PageNavigation />
    </div>
  );
}
