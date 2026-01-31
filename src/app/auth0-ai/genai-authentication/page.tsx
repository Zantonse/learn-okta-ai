import { Callout, CodeBlock } from "@/components";
import { PageNavigation } from "@/components/PageNavigation";

export const metadata = {
  title: "GenAI Authentication - OktAIlearn",
  description: "Learn how to implement secure authentication for generative AI applications",
};

export default function GenAIAuthentication() {
  return (
    <div className="prose max-w-none">
      <h1>GenAI Authentication</h1>
      <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">
        Implement secure authentication patterns for applications using generative
        AI and large language models, ensuring users are properly authenticated
        before interacting with AI features.
      </p>

      <Callout type="info" title="Why GenAI Needs Special Consideration">
        AI features often have access to sensitive data and can take actions on
        behalf of users. Strong authentication ensures only authorized users can
        access AI capabilities and that AI responses are appropriately scoped.
      </Callout>

      <h2>Authentication Patterns</h2>

      <h3>Pattern 1: Pre-AI Authentication</h3>
      <p>
        Authenticate users before they can access any AI features. This is the
        simplest and most secure pattern for most applications:
      </p>

      <CodeBlock language="typescript" filename="Pre-AI Authentication Flow">
{`import { Auth0Client } from '@auth0/auth0-spa-js';

const auth0 = new Auth0Client({
  domain: 'your-tenant.auth0.com',
  clientId: 'your-client-id',
  authorizationParams: {
    redirect_uri: window.location.origin,
    audience: 'https://api.example.com',
    scope: 'openid profile email ai:chat ai:generate'
  }
});

// Require authentication before AI interaction
async function startAIChat() {
  const isAuthenticated = await auth0.isAuthenticated();

  if (!isAuthenticated) {
    // Redirect to login
    await auth0.loginWithRedirect({
      appState: { returnTo: '/ai-chat' }
    });
    return;
  }

  // Get access token with AI scopes
  const token = await auth0.getTokenSilently();

  // Initialize AI chat with authenticated context
  initializeAIChat(token);
}`}
      </CodeBlock>

      <h3>Pattern 2: Progressive Authentication</h3>
      <p>
        Allow anonymous AI interactions for basic features, then require
        authentication for sensitive or personalized capabilities:
      </p>

      <CodeBlock language="typescript" filename="Progressive Authentication">
{`async function handleAIRequest(request: AIRequest) {
  const user = await getCurrentUser();

  // Basic AI features available to all
  if (request.type === 'general_query') {
    return processGeneralQuery(request);
  }

  // Personalized features require authentication
  if (request.type === 'personalized' && !user) {
    return {
      error: 'authentication_required',
      message: 'Please sign in to access personalized AI features',
      loginUrl: getLoginUrl()
    };
  }

  // Sensitive actions require step-up authentication
  if (request.type === 'sensitive_action') {
    const hasStrongAuth = await verifyStrongAuthentication(user);

    if (!hasStrongAuth) {
      return {
        error: 'step_up_required',
        message: 'This action requires additional verification',
        stepUpUrl: getStepUpUrl()
      };
    }
  }

  return processAIRequest(request, user);
}`}
      </CodeBlock>

      <h3>Pattern 3: Session-Based AI Context</h3>
      <p>
        Maintain user context across AI conversations while ensuring proper
        session management:
      </p>

      <CodeBlock language="typescript" filename="Session-Based AI Context">
{`interface AISession {
  userId: string;
  sessionId: string;
  permissions: string[];
  contextWindow: Message[];
  createdAt: Date;
  expiresAt: Date;
}

class AISessionManager {
  async createSession(accessToken: string): Promise<AISession> {
    // Validate token and extract user info
    const tokenPayload = await validateToken(accessToken);

    // Create session with appropriate permissions
    const session: AISession = {
      userId: tokenPayload.sub,
      sessionId: generateSecureId(),
      permissions: this.extractAIPermissions(tokenPayload.scope),
      contextWindow: [],
      createdAt: new Date(),
      expiresAt: new Date(Date.now() + SESSION_DURATION)
    };

    // Store session securely
    await this.sessionStore.save(session);

    return session;
  }

  async validateSession(sessionId: string): Promise<AISession | null> {
    const session = await this.sessionStore.get(sessionId);

    if (!session || session.expiresAt < new Date()) {
      return null;
    }

    return session;
  }

  async addMessage(sessionId: string, message: Message): Promise<void> {
    const session = await this.validateSession(sessionId);

    if (!session) {
      throw new Error('Invalid or expired session');
    }

    // Ensure user can only add to their own session
    session.contextWindow.push(message);

    // Trim context window if too large
    if (session.contextWindow.length > MAX_CONTEXT_MESSAGES) {
      session.contextWindow = session.contextWindow.slice(-MAX_CONTEXT_MESSAGES);
    }

    await this.sessionStore.save(session);
  }
}`}
      </CodeBlock>

      <h2>Scoped AI Permissions</h2>

      <h3>Defining AI Scopes</h3>
      <p>
        Create granular scopes for different AI capabilities:
      </p>

      <div className="not-prose overflow-x-auto my-6">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-100 dark:bg-gray-800">
              <th className="px-4 py-2 text-left font-semibold text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700">Scope</th>
              <th className="px-4 py-2 text-left font-semibold text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700">Description</th>
              <th className="px-4 py-2 text-left font-semibold text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700">Risk Level</th>
            </tr>
          </thead>
          <tbody className="text-gray-700 dark:text-gray-300">
            <tr>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700 font-mono text-sm">ai:chat</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Basic chat interactions</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Low</td>
            </tr>
            <tr>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700 font-mono text-sm">ai:generate</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Content generation</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Low</td>
            </tr>
            <tr>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700 font-mono text-sm">ai:read_data</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Access user data for context</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Medium</td>
            </tr>
            <tr>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700 font-mono text-sm">ai:execute</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Execute AI-suggested actions</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">High</td>
            </tr>
            <tr>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700 font-mono text-sm">ai:admin</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Manage AI configurations</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Critical</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3>Enforcing Scopes in AI Requests</h3>
      <CodeBlock language="typescript" filename="Scope Enforcement">
{`async function handleAIRequest(request: AIRequest, token: string) {
  // Decode and validate token
  const claims = await validateToken(token);
  const scopes = claims.scope?.split(' ') || [];

  // Map request types to required scopes
  const requiredScopes = {
    'chat': ['ai:chat'],
    'generate_content': ['ai:generate'],
    'query_data': ['ai:chat', 'ai:read_data'],
    'execute_action': ['ai:execute'],
  };

  const required = requiredScopes[request.type] || [];

  // Check all required scopes are present
  const hasAllScopes = required.every(s => scopes.includes(s));

  if (!hasAllScopes) {
    throw new InsufficientScopeError(
      \`This operation requires scopes: \${required.join(', ')}\`
    );
  }

  // Process request with authorized scopes
  return processWithScopes(request, scopes);
}`}
      </CodeBlock>

      <Callout type="warning" title="Scope Creep">
        Avoid requesting more scopes than necessary. Users are less likely to
        consent to broad AI permissions, and excessive scopes increase risk if
        tokens are compromised.
      </Callout>

      <h2>Securing AI API Calls</h2>

      <h3>Backend Token Handling</h3>
      <p>
        When your application calls AI services (like OpenAI) on behalf of users,
        keep API keys secure on the backend:
      </p>

      <CodeBlock language="typescript" filename="Secure AI API Proxy">
{`// API route that proxies AI requests
export async function POST(request: Request) {
  // Validate user's access token
  const authHeader = request.headers.get('Authorization');
  const userToken = authHeader?.replace('Bearer ', '');

  if (!userToken) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const user = await validateUserToken(userToken);

  if (!user) {
    return Response.json({ error: 'Invalid token' }, { status: 401 });
  }

  // Check user has AI permissions
  if (!user.permissions.includes('ai:chat')) {
    return Response.json({ error: 'Forbidden' }, { status: 403 });
  }

  const { prompt } = await request.json();

  // Call AI service with server-side API key
  const aiResponse = await openai.chat.completions.create({
    model: 'gpt-4',
    messages: [{ role: 'user', content: prompt }],
    user: user.id // For AI provider's abuse tracking
  });

  // Log for auditing
  await logAIInteraction({
    userId: user.id,
    prompt,
    response: aiResponse.choices[0].message.content,
    timestamp: new Date()
  });

  return Response.json(aiResponse);
}`}
      </CodeBlock>

      <h2>Multi-Factor Authentication for AI</h2>
      <p>
        Require MFA for sensitive AI operations:
      </p>

      <CodeBlock language="typescript" filename="MFA for AI Actions">
{`async function executeAIAction(action: AIAction, user: User) {
  // Define which AI actions require MFA
  const mfaRequiredActions = [
    'send_email',
    'modify_data',
    'make_purchase',
    'access_sensitive_info'
  ];

  if (mfaRequiredActions.includes(action.type)) {
    // Check if user has completed MFA recently
    const mfaStatus = await checkMFAStatus(user.id);

    if (!mfaStatus.verified || mfaStatus.age > MFA_MAX_AGE) {
      // Trigger MFA challenge
      return {
        status: 'mfa_required',
        challengeId: await initiateM FAChallenge(user.id),
        message: 'Please verify your identity to complete this action'
      };
    }
  }

  // Execute the AI action
  return performAction(action, user);
}`}
      </CodeBlock>

      <h2>Best Practices</h2>

      <ul>
        <li><strong>Always Authenticate:</strong> Require authentication before AI interactions that access user data</li>
        <li><strong>Use Short-Lived Tokens:</strong> Issue tokens with limited lifetime for AI sessions</li>
        <li><strong>Implement Rate Limiting:</strong> Prevent abuse by limiting AI requests per user</li>
        <li><strong>Log All Interactions:</strong> Maintain audit trails of AI usage for security and compliance</li>
        <li><strong>Validate AI Output:</strong> Don&apos;t blindly trust AI-generated content before displaying or executing</li>
        <li><strong>User Context:</strong> Pass user ID to AI providers for abuse tracking</li>
      </ul>

      <Callout type="tip" title="User Experience">
        Balance security with usability. Allow basic AI interactions with minimal
        friction, but require stronger authentication for actions that could have
        real-world consequences.
      </Callout>

      <PageNavigation />
    </div>
  );
}
