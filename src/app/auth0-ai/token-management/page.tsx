import { Callout, CodeBlock } from "@/components";
import { PageNavigation } from "@/components/PageNavigation";

export const metadata = {
  title: "Token Management - OktAIlearn",
  description: "Learn secure token handling strategies for AI applications",
};

export default function TokenManagement() {
  return (
    <div className="prose max-w-none">
      <h1>Token Management</h1>
      <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">
        Implement secure token handling strategies for AI applications, including
        access tokens, API keys, and credentials for LLM services and machine-to-machine
        authentication.
      </p>

      <Callout type="info" title="Token Security in AI">
        AI applications often handle multiple types of credentials: user tokens,
        service API keys, and LLM provider credentials. Proper management of these
        tokens is critical to prevent unauthorized access and data breaches.
      </Callout>

      <h2>Types of Tokens in AI Systems</h2>

      <div className="not-prose overflow-x-auto my-6">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-100 dark:bg-gray-800">
              <th className="px-4 py-2 text-left font-semibold text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700">Token Type</th>
              <th className="px-4 py-2 text-left font-semibold text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700">Purpose</th>
              <th className="px-4 py-2 text-left font-semibold text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700">Lifetime</th>
              <th className="px-4 py-2 text-left font-semibold text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700">Storage</th>
            </tr>
          </thead>
          <tbody className="text-gray-700 dark:text-gray-300">
            <tr>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">User Access Token</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Authenticate user requests</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Short (1-24 hours)</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Memory/Secure cookie</td>
            </tr>
            <tr>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Refresh Token</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Obtain new access tokens</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Medium (days-weeks)</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Encrypted storage</td>
            </tr>
            <tr>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">LLM API Key</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Access AI services</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Long (until rotated)</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Secrets manager</td>
            </tr>
            <tr>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Service Token</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">M2M authentication</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Short (minutes-hours)</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Runtime only</td>
            </tr>
            <tr>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Agent Token</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">AI agent operations</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Very short (task-scoped)</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Runtime only</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>Secure Token Storage</h2>

      <h3>Never Store in Code</h3>
      <p>
        API keys and secrets should never be hardcoded or committed to version control:
      </p>

      <CodeBlock language="typescript" filename="Bad vs Good Token Handling">
{`// BAD - Never do this
const OPENAI_API_KEY = 'sk-abc123...'; // Hardcoded secret!

// GOOD - Use environment variables
const OPENAI_API_KEY = process.env.OPENAI_API_KEY;

// BETTER - Use a secrets manager
import { SecretManager } from './secrets';

async function getOpenAIKey(): Promise<string> {
  return SecretManager.getSecret('openai-api-key');
}`}
      </CodeBlock>

      <h3>Secrets Management</h3>
      <p>
        Use a dedicated secrets manager for sensitive credentials:
      </p>

      <CodeBlock language="typescript" filename="Secrets Manager Integration">
{`import { SecretsManagerClient, GetSecretValueCommand } from '@aws-sdk/client-secrets-manager';

class SecretManager {
  private static client = new SecretsManagerClient({ region: 'us-east-1' });
  private static cache = new Map<string, { value: string; expiresAt: number }>();

  static async getSecret(secretId: string): Promise<string> {
    // Check cache first
    const cached = this.cache.get(secretId);
    if (cached && cached.expiresAt > Date.now()) {
      return cached.value;
    }

    // Fetch from secrets manager
    const command = new GetSecretValueCommand({ SecretId: secretId });
    const response = await this.client.send(command);

    const value = response.SecretString!;

    // Cache for 5 minutes
    this.cache.set(secretId, {
      value,
      expiresAt: Date.now() + 5 * 60 * 1000
    });

    return value;
  }

  static async rotateSecret(secretId: string): Promise<void> {
    // Generate new secret value
    const newValue = generateSecureKey();

    // Update in secrets manager
    await this.client.send(new PutSecretValueCommand({
      SecretId: secretId,
      SecretString: newValue
    }));

    // Clear cache
    this.cache.delete(secretId);

    // Log rotation
    await auditLog({
      event: 'secret_rotated',
      secretId,
      timestamp: new Date()
    });
  }
}`}
      </CodeBlock>

      <Callout type="warning" title="Token Exposure">
        Never expose API keys in client-side code or logs. If an LLM API key is
        exposed, attackers can make expensive API calls at your expense and
        potentially access sensitive data.
      </Callout>

      <h2>Token Lifecycle Management</h2>

      <h3>Short-Lived Tokens</h3>
      <p>
        Issue short-lived tokens for AI operations to limit exposure:
      </p>

      <CodeBlock language="typescript" filename="Short-Lived Token Generation">
{`interface AIOperationToken {
  token: string;
  userId: string;
  scopes: string[];
  issuedAt: Date;
  expiresAt: Date;
  maxOperations: number;
  operationsUsed: number;
}

async function issueAIOperationToken(
  userId: string,
  scopes: string[],
  options: { ttlSeconds?: number; maxOperations?: number } = {}
): Promise<AIOperationToken> {
  const { ttlSeconds = 300, maxOperations = 10 } = options;

  const token: AIOperationToken = {
    token: generateSecureToken(),
    userId,
    scopes,
    issuedAt: new Date(),
    expiresAt: new Date(Date.now() + ttlSeconds * 1000),
    maxOperations,
    operationsUsed: 0
  };

  await tokenStore.save(token.token, token);

  return token;
}

async function validateAIToken(token: string): Promise<AIOperationToken | null> {
  const stored = await tokenStore.get(token);

  if (!stored) return null;
  if (stored.expiresAt < new Date()) return null;
  if (stored.operationsUsed >= stored.maxOperations) return null;

  return stored;
}

async function consumeTokenOperation(token: string): Promise<boolean> {
  const stored = await validateAIToken(token);
  if (!stored) return false;

  stored.operationsUsed++;
  await tokenStore.save(token, stored);

  return true;
}`}
      </CodeBlock>

      <h3>Token Refresh Strategy</h3>
      <p>
        Implement proactive token refresh to avoid interruptions:
      </p>

      <CodeBlock language="typescript" filename="Proactive Token Refresh">
{`class TokenManager {
  private accessToken: string | null = null;
  private refreshToken: string | null = null;
  private expiresAt: Date | null = null;

  async getAccessToken(): Promise<string> {
    // Refresh if token expires within 5 minutes
    const bufferMs = 5 * 60 * 1000;

    if (!this.accessToken || !this.expiresAt ||
        this.expiresAt.getTime() - Date.now() < bufferMs) {
      await this.refreshAccessToken();
    }

    return this.accessToken!;
  }

  private async refreshAccessToken(): Promise<void> {
    if (!this.refreshToken) {
      throw new Error('No refresh token available');
    }

    const response = await fetch('https://auth.example.com/oauth/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        grant_type: 'refresh_token',
        refresh_token: this.refreshToken,
        client_id: process.env.AUTH0_CLIENT_ID
      })
    });

    const data = await response.json();

    this.accessToken = data.access_token;
    this.refreshToken = data.refresh_token || this.refreshToken;
    this.expiresAt = new Date(Date.now() + data.expires_in * 1000);
  }
}`}
      </CodeBlock>

      <h2>Machine-to-Machine Tokens</h2>

      <h3>Client Credentials Flow</h3>
      <p>
        Use client credentials for service-to-service authentication:
      </p>

      <CodeBlock language="typescript" filename="M2M Token Acquisition">
{`async function getM2MToken(
  audience: string,
  scopes: string[]
): Promise<string> {
  const response = await fetch('https://your-tenant.auth0.com/oauth/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      grant_type: 'client_credentials',
      client_id: process.env.AUTH0_M2M_CLIENT_ID,
      client_secret: await SecretManager.getSecret('auth0-m2m-secret'),
      audience,
      scope: scopes.join(' ')
    })
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(\`M2M token error: \${data.error_description}\`);
  }

  return data.access_token;
}

// Usage for calling AI services
async function callAIService(request: AIRequest): Promise<AIResponse> {
  const token = await getM2MToken(
    'https://ai-service.example.com',
    ['ai:read', 'ai:generate']
  );

  const response = await fetch('https://ai-service.example.com/generate', {
    method: 'POST',
    headers: {
      'Authorization': \`Bearer \${token}\`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(request)
  });

  return response.json();
}`}
      </CodeBlock>

      <h2>Token Security Best Practices</h2>

      <h3>Defense in Depth</h3>
      <CodeBlock language="typescript" filename="Multi-Layer Token Security">
{`// Layer 1: Encryption at rest
const encryptedToken = await encrypt(token, encryptionKey);

// Layer 2: Secure transport (always HTTPS)
const response = await fetch('https://api.example.com', {
  headers: { 'Authorization': \`Bearer \${token}\` }
});

// Layer 3: Token binding (tie to specific context)
function createBoundToken(token: string, context: TokenContext): string {
  return sign({ token, ...context }, signingKey);
}

// Layer 4: Audit all token usage
async function auditTokenUsage(
  token: string,
  action: string,
  result: 'success' | 'failure'
): Promise<void> {
  await auditLog({
    tokenHash: hash(token), // Never log actual tokens
    action,
    result,
    timestamp: new Date(),
    ip: getClientIP(),
    userAgent: getUserAgent()
  });
}`}
      </CodeBlock>

      <h3>Token Revocation</h3>
      <CodeBlock language="typescript" filename="Token Revocation System">
{`class TokenRevocationService {
  // Revoke a specific token
  async revokeToken(token: string, reason: string): Promise<void> {
    const tokenHash = hash(token);

    // Add to revocation list
    await this.revocationList.add({
      tokenHash,
      revokedAt: new Date(),
      reason
    });

    // Clear from cache
    await this.tokenCache.delete(tokenHash);

    await auditLog({
      event: 'token_revoked',
      tokenHash,
      reason
    });
  }

  // Revoke all tokens for a user
  async revokeAllUserTokens(userId: string, reason: string): Promise<void> {
    const tokens = await this.getTokensForUser(userId);

    for (const token of tokens) {
      await this.revokeToken(token, reason);
    }
  }

  // Check if token is revoked
  async isRevoked(token: string): Promise<boolean> {
    const tokenHash = hash(token);
    return this.revocationList.has(tokenHash);
  }
}`}
      </CodeBlock>

      <h2>Monitoring and Alerts</h2>

      <CodeBlock language="typescript" filename="Token Monitoring">
{`interface TokenMetrics {
  tokenId: string;
  usageCount: number;
  lastUsed: Date;
  uniqueIPs: Set<string>;
  errorRate: number;
}

async function monitorTokenUsage(tokenId: string): Promise<void> {
  const metrics = await getTokenMetrics(tokenId);

  // Alert on suspicious patterns
  if (metrics.uniqueIPs.size > 10) {
    await alert({
      type: 'token_ip_anomaly',
      message: \`Token \${tokenId} used from \${metrics.uniqueIPs.size} IPs\`,
      severity: 'high'
    });
  }

  if (metrics.errorRate > 0.5) {
    await alert({
      type: 'token_error_spike',
      message: \`Token \${tokenId} has \${metrics.errorRate * 100}% error rate\`,
      severity: 'medium'
    });
  }

  // Check for unusual usage volume
  const baseline = await getUsageBaseline(tokenId);
  if (metrics.usageCount > baseline * 3) {
    await alert({
      type: 'token_usage_spike',
      message: \`Token usage 3x above baseline\`,
      severity: 'medium'
    });
  }
}`}
      </CodeBlock>

      <h2>Best Practices Summary</h2>

      <ul>
        <li><strong>Never Expose:</strong> Keep API keys and secrets server-side only</li>
        <li><strong>Short Lifetimes:</strong> Use the shortest practical token lifetime</li>
        <li><strong>Secure Storage:</strong> Use secrets managers, never hardcode credentials</li>
        <li><strong>Regular Rotation:</strong> Rotate long-lived credentials periodically</li>
        <li><strong>Audit Usage:</strong> Log and monitor all token usage patterns</li>
        <li><strong>Quick Revocation:</strong> Have processes to revoke compromised tokens immediately</li>
        <li><strong>Least Privilege:</strong> Issue tokens with minimum necessary scopes</li>
        <li><strong>Encrypt:</strong> Encrypt tokens at rest and in transit</li>
      </ul>

      <Callout type="tip" title="LLM API Key Safety">
        For LLM providers like OpenAI, use organization-level API keys with
        spending limits, and monitor usage closely. Consider using separate
        keys for development and production environments.
      </Callout>

      <PageNavigation />
    </div>
  );
}
