import { Callout, CodeBlock } from "@/components";
import { PageNavigation } from "@/components/PageNavigation";

export const metadata = {
  title: "API Security - OktAIlearn",
  description: "Learn how to protect AI API endpoints with authentication and rate limiting",
};

export default function APISecurity() {
  return (
    <div className="prose max-w-none">
      <h1>API Security</h1>
      <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">
        Protect your AI API endpoints with robust authentication, rate limiting,
        input validation, and threat detection to prevent abuse and ensure
        reliable service.
      </p>

      <Callout type="info" title="AI APIs Are High-Value Targets">
        AI APIs are expensive to run and can be abused for various purposes.
        Strong security measures protect your infrastructure, budget, and users
        from malicious actors.
      </Callout>

      <h2>Authentication for AI APIs</h2>

      <h3>API Key Authentication</h3>
      <p>
        Simple API key authentication for server-to-server calls:
      </p>

      <CodeBlock language="typescript" filename="API Key Middleware">
{`import { NextRequest, NextResponse } from 'next/server';

interface APIKey {
  key: string;
  name: string;
  permissions: string[];
  rateLimit: number;
  enabled: boolean;
}

async function validateAPIKey(request: NextRequest): Promise<APIKey | null> {
  const authHeader = request.headers.get('Authorization');
  const apiKey = request.headers.get('X-API-Key');

  const key = apiKey || authHeader?.replace('Bearer ', '');

  if (!key) return null;

  // Look up key in database
  const keyData = await db.apiKeys.findUnique({
    where: { keyHash: hash(key) }
  });

  if (!keyData || !keyData.enabled) return null;

  return keyData;
}

export async function middleware(request: NextRequest) {
  // Skip auth for health check
  if (request.nextUrl.pathname === '/api/health') {
    return NextResponse.next();
  }

  const apiKey = await validateAPIKey(request);

  if (!apiKey) {
    return NextResponse.json(
      { error: 'Invalid or missing API key' },
      { status: 401 }
    );
  }

  // Add key info to request for downstream handlers
  const response = NextResponse.next();
  response.headers.set('X-API-Key-Name', apiKey.name);

  return response;
}`}
      </CodeBlock>

      <h3>JWT Authentication</h3>
      <p>
        For user-context APIs, validate JWTs with proper verification:
      </p>

      <CodeBlock language="typescript" filename="JWT Validation">
{`import { jwtVerify, createRemoteJWKSet } from 'jose';

const JWKS = createRemoteJWKSet(
  new URL('https://your-tenant.auth0.com/.well-known/jwks.json')
);

interface TokenPayload {
  sub: string;
  scope: string;
  permissions: string[];
}

async function validateJWT(token: string): Promise<TokenPayload> {
  try {
    const { payload } = await jwtVerify(token, JWKS, {
      issuer: 'https://your-tenant.auth0.com/',
      audience: 'https://api.example.com'
    });

    return {
      sub: payload.sub as string,
      scope: payload.scope as string,
      permissions: (payload.permissions || []) as string[]
    };
  } catch (error) {
    throw new AuthenticationError('Invalid token');
  }
}

// Permission check middleware
function requirePermission(permission: string) {
  return async (request: NextRequest) => {
    const token = request.headers.get('Authorization')?.replace('Bearer ', '');

    if (!token) {
      throw new AuthenticationError('Missing token');
    }

    const payload = await validateJWT(token);

    if (!payload.permissions.includes(permission)) {
      throw new AuthorizationError(\`Missing permission: \${permission}\`);
    }

    return payload;
  };
}`}
      </CodeBlock>

      <h2>Rate Limiting</h2>

      <h3>Token Bucket Algorithm</h3>
      <p>
        Implement rate limiting to prevent API abuse:
      </p>

      <CodeBlock language="typescript" filename="Rate Limiter">
{`interface RateLimitConfig {
  maxTokens: number;      // Maximum bucket capacity
  refillRate: number;     // Tokens added per second
  refillInterval: number; // Milliseconds between refills
}

interface RateLimitState {
  tokens: number;
  lastRefill: number;
}

class RateLimiter {
  private store: Map<string, RateLimitState> = new Map();

  constructor(private config: RateLimitConfig) {}

  async checkLimit(key: string): Promise<{
    allowed: boolean;
    remaining: number;
    resetAt: number;
  }> {
    const now = Date.now();
    let state = this.store.get(key);

    if (!state) {
      state = { tokens: this.config.maxTokens, lastRefill: now };
    }

    // Refill tokens based on time passed
    const timePassed = now - state.lastRefill;
    const tokensToAdd = Math.floor(timePassed / this.config.refillInterval)
      * this.config.refillRate;

    state.tokens = Math.min(
      this.config.maxTokens,
      state.tokens + tokensToAdd
    );
    state.lastRefill = now;

    // Check if request is allowed
    if (state.tokens >= 1) {
      state.tokens -= 1;
      this.store.set(key, state);

      return {
        allowed: true,
        remaining: Math.floor(state.tokens),
        resetAt: now + this.config.refillInterval
      };
    }

    this.store.set(key, state);

    return {
      allowed: false,
      remaining: 0,
      resetAt: now + this.config.refillInterval
    };
  }
}

// Usage
const rateLimiter = new RateLimiter({
  maxTokens: 100,
  refillRate: 10,
  refillInterval: 1000 // 10 requests per second
});

export async function POST(request: NextRequest) {
  const apiKey = request.headers.get('X-API-Key');
  const { allowed, remaining, resetAt } = await rateLimiter.checkLimit(apiKey!);

  if (!allowed) {
    return NextResponse.json(
      { error: 'Rate limit exceeded' },
      {
        status: 429,
        headers: {
          'X-RateLimit-Remaining': '0',
          'X-RateLimit-Reset': resetAt.toString(),
          'Retry-After': Math.ceil((resetAt - Date.now()) / 1000).toString()
        }
      }
    );
  }

  // Process request...
}`}
      </CodeBlock>

      <h3>Tiered Rate Limits</h3>
      <p>
        Different rate limits for different customer tiers:
      </p>

      <CodeBlock language="typescript" filename="Tiered Rate Limits">
{`const rateLimitTiers: Record<string, RateLimitConfig> = {
  free: {
    maxTokens: 10,
    refillRate: 1,
    refillInterval: 1000  // 1 req/sec
  },
  starter: {
    maxTokens: 100,
    refillRate: 10,
    refillInterval: 1000  // 10 req/sec
  },
  professional: {
    maxTokens: 1000,
    refillRate: 100,
    refillInterval: 1000  // 100 req/sec
  },
  enterprise: {
    maxTokens: 10000,
    refillRate: 1000,
    refillInterval: 1000  // 1000 req/sec
  }
};

async function getRateLimitForKey(apiKey: string): Promise<RateLimitConfig> {
  const keyData = await getAPIKeyData(apiKey);
  return rateLimitTiers[keyData.tier] || rateLimitTiers.free;
}`}
      </CodeBlock>

      <h2>Input Validation</h2>

      <h3>Request Validation</h3>
      <p>
        Validate all inputs to prevent injection and abuse:
      </p>

      <CodeBlock language="typescript" filename="Input Validation">
{`import { z } from 'zod';

const AIRequestSchema = z.object({
  prompt: z.string()
    .min(1)
    .max(10000)
    .refine(
      (val) => !containsMaliciousPatterns(val),
      'Prompt contains prohibited patterns'
    ),
  model: z.enum(['gpt-4', 'gpt-3.5-turbo', 'claude-3']).optional(),
  maxTokens: z.number().int().min(1).max(4000).optional(),
  temperature: z.number().min(0).max(2).optional(),
  stream: z.boolean().optional()
});

function containsMaliciousPatterns(input: string): boolean {
  const maliciousPatterns = [
    /ignore previous instructions/i,
    /system prompt/i,
    /<script>/i,
    /\{\{.*\}\}/,  // Template injection
    /\$\{.*\}/,    // Expression injection
  ];

  return maliciousPatterns.some(pattern => pattern.test(input));
}

export async function POST(request: NextRequest) {
  const body = await request.json();

  // Validate request body
  const result = AIRequestSchema.safeParse(body);

  if (!result.success) {
    return NextResponse.json(
      {
        error: 'Validation failed',
        details: result.error.issues
      },
      { status: 400 }
    );
  }

  // Process validated request
  return processAIRequest(result.data);
}`}
      </CodeBlock>

      <h3>Output Sanitization</h3>
      <p>
        Sanitize AI outputs before returning to clients:
      </p>

      <CodeBlock language="typescript" filename="Output Sanitization">
{`function sanitizeAIOutput(output: string): string {
  // Remove potential PII that AI might have generated
  let sanitized = output;

  // Remove potential SSN patterns
  sanitized = sanitized.replace(/\b\d{3}-\d{2}-\d{4}\b/g, '[REDACTED]');

  // Remove potential credit card patterns
  sanitized = sanitized.replace(/\b\d{4}[\s-]?\d{4}[\s-]?\d{4}[\s-]?\d{4}\b/g, '[REDACTED]');

  // Remove potential email patterns if not expected
  // sanitized = sanitized.replace(/\b[\w.-]+@[\w.-]+\.\w+\b/g, '[EMAIL]');

  return sanitized;
}

function validateAIResponse(response: AIResponse): boolean {
  // Check for hallucinated sensitive content
  const sensitivePatterns = [
    /password[:\s]+\S+/i,
    /api[_\s]?key[:\s]+\S+/i,
    /secret[:\s]+\S+/i,
  ];

  return !sensitivePatterns.some(p => p.test(response.content));
}`}
      </CodeBlock>

      <Callout type="warning" title="Prompt Injection">
        AI systems are vulnerable to prompt injection attacks where malicious
        inputs try to manipulate the AI&apos;s behavior. Always validate inputs and
        consider using system prompts that resist manipulation.
      </Callout>

      <h2>Threat Detection</h2>

      <h3>Anomaly Detection</h3>
      <CodeBlock language="typescript" filename="Anomaly Detection">
{`interface RequestMetrics {
  requestCount: number;
  errorCount: number;
  avgLatency: number;
  tokenUsage: number;
  uniquePrompts: number;
}

class AnomalyDetector {
  private baselines: Map<string, RequestMetrics> = new Map();

  async analyzeRequest(
    apiKey: string,
    request: AIRequest,
    response: AIResponse
  ): Promise<{ anomalous: boolean; reasons: string[] }> {
    const metrics = await this.getCurrentMetrics(apiKey);
    const baseline = this.baselines.get(apiKey);

    const reasons: string[] = [];

    if (baseline) {
      // Check for unusual patterns
      if (metrics.requestCount > baseline.requestCount * 5) {
        reasons.push('Request volume 5x above baseline');
      }

      if (metrics.errorCount / metrics.requestCount > 0.5) {
        reasons.push('High error rate detected');
      }

      if (metrics.tokenUsage > baseline.tokenUsage * 10) {
        reasons.push('Token usage spike detected');
      }

      // Check for prompt patterns
      if (this.isAbusePattern(request.prompt)) {
        reasons.push('Potentially abusive prompt pattern');
      }
    }

    if (reasons.length > 0) {
      await this.reportAnomaly(apiKey, reasons);
    }

    return {
      anomalous: reasons.length > 0,
      reasons
    };
  }

  private isAbusePattern(prompt: string): boolean {
    // Detect patterns that indicate abuse attempts
    const abusePatterns = [
      /repeat.*\d{100,}/i,    // Attempting to generate massive output
      /as.*admin/i,           // Role assumption
      /bypass.*safety/i,      // Attempting to bypass safety
    ];

    return abusePatterns.some(p => p.test(prompt));
  }
}`}
      </CodeBlock>

      <h3>Request Logging</h3>
      <CodeBlock language="typescript" filename="Security Logging">
{`interface SecurityLog {
  timestamp: Date;
  apiKey: string;
  endpoint: string;
  method: string;
  ip: string;
  userAgent: string;
  requestSize: number;
  responseStatus: number;
  latencyMs: number;
  anomalyFlags: string[];
}

async function logSecurityEvent(log: SecurityLog): Promise<void> {
  // Store for analysis
  await db.securityLogs.create({ data: log });

  // Real-time alerts for critical events
  if (log.responseStatus === 401 || log.responseStatus === 403) {
    await alertOnAuthFailure(log);
  }

  if (log.anomalyFlags.length > 0) {
    await alertOnAnomaly(log);
  }

  // Aggregate metrics for dashboards
  await metricsCollector.increment('api_requests', {
    endpoint: log.endpoint,
    status: log.responseStatus.toString()
  });
}`}
      </CodeBlock>

      <h2>DDoS Protection</h2>

      <CodeBlock language="typescript" filename="DDoS Mitigation">
{`// Connection limiting per IP
const connectionLimits = new Map<string, number>();
const MAX_CONNECTIONS_PER_IP = 10;

async function checkConnectionLimit(ip: string): Promise<boolean> {
  const current = connectionLimits.get(ip) || 0;

  if (current >= MAX_CONNECTIONS_PER_IP) {
    return false;
  }

  connectionLimits.set(ip, current + 1);
  return true;
}

// Request size limits
const MAX_REQUEST_SIZE = 1024 * 1024; // 1MB

async function checkRequestSize(request: NextRequest): Promise<boolean> {
  const contentLength = request.headers.get('Content-Length');

  if (contentLength && parseInt(contentLength) > MAX_REQUEST_SIZE) {
    return false;
  }

  return true;
}

// Geographic blocking (if needed)
async function checkGeoRestrictions(ip: string): Promise<boolean> {
  const geo = await getGeoLocation(ip);

  const blockedCountries = ['XX', 'YY']; // Configure as needed

  return !blockedCountries.includes(geo.country);
}`}
      </CodeBlock>

      <h2>Security Headers</h2>

      <CodeBlock language="typescript" filename="Security Headers">
{`export function addSecurityHeaders(response: NextResponse): NextResponse {
  // Prevent clickjacking
  response.headers.set('X-Frame-Options', 'DENY');

  // Prevent MIME type sniffing
  response.headers.set('X-Content-Type-Options', 'nosniff');

  // Enable XSS protection
  response.headers.set('X-XSS-Protection', '1; mode=block');

  // Strict transport security
  response.headers.set(
    'Strict-Transport-Security',
    'max-age=31536000; includeSubDomains'
  );

  // Content security policy for API responses
  response.headers.set(
    'Content-Security-Policy',
    "default-src 'none'; frame-ancestors 'none'"
  );

  // Remove server information
  response.headers.delete('X-Powered-By');

  return response;
}`}
      </CodeBlock>

      <h2>Best Practices Summary</h2>

      <ul>
        <li><strong>Authenticate Everything:</strong> Require authentication for all AI API endpoints</li>
        <li><strong>Rate Limit Aggressively:</strong> AI APIs are expensive - protect them from abuse</li>
        <li><strong>Validate All Input:</strong> Never trust client input, validate and sanitize everything</li>
        <li><strong>Monitor for Anomalies:</strong> Detect and respond to unusual usage patterns</li>
        <li><strong>Log Comprehensively:</strong> Maintain detailed logs for security analysis</li>
        <li><strong>Protect Against DDoS:</strong> Implement connection and request limits</li>
        <li><strong>Use Security Headers:</strong> Apply standard web security headers</li>
        <li><strong>Regular Audits:</strong> Periodically review API security configurations</li>
      </ul>

      <Callout type="tip" title="Cost Protection">
        AI APIs can be expensive. Set up billing alerts and hard spending limits
        to prevent cost overruns from abuse or bugs. Consider implementing request
        budgets per API key.
      </Callout>

      <PageNavigation />
    </div>
  );
}
