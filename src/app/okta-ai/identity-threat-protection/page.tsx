import { Callout, CodeBlock } from "@/components";
import { PageNavigation } from "@/components/PageNavigation";

export const metadata = {
  title: "Identity Threat Protection - OktAIlearn",
  description: "Learn how Okta AI detects and responds to identity-based threats",
};

export default function IdentityThreatProtection() {
  return (
    <div className="prose max-w-none">
      <h1>Identity Threat Protection</h1>
      <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">
        Okta&apos;s Identity Threat Protection uses AI to detect, investigate, and
        respond to identity-based attacks in real-time, protecting your organization
        from credential theft, account takeover, and unauthorized access.
      </p>

      <Callout type="info" title="Key Concept">
        Identity Threat Protection operates continuously in the background, analyzing
        every authentication event and user action to identify potential threats
        before they can cause harm.
      </Callout>

      <h2>Threat Detection Capabilities</h2>

      <h3>Credential-Based Attacks</h3>
      <p>
        Okta AI monitors for signs of credential compromise and blocks attacks
        attempting to use stolen credentials:
      </p>
      <ul>
        <li><strong>Credential Stuffing:</strong> Detection of automated login attempts using known breached credentials</li>
        <li><strong>Password Spraying:</strong> Identification of slow-rate attacks testing common passwords across many accounts</li>
        <li><strong>Phishing Detection:</strong> Recognition of logins from known phishing infrastructure</li>
        <li><strong>Leaked Credential Monitoring:</strong> Alerts when user credentials appear in dark web databases</li>
      </ul>

      <h3>Session-Based Attacks</h3>
      <p>
        Continuous session monitoring to detect hijacking and manipulation:
      </p>
      <ul>
        <li><strong>Session Hijacking:</strong> Detection of session tokens being used from unexpected locations or devices</li>
        <li><strong>Token Replay:</strong> Identification of attempts to reuse captured authentication tokens</li>
        <li><strong>Man-in-the-Middle:</strong> Recognition of proxy-based interception attempts</li>
      </ul>

      <h3>Account Takeover</h3>
      <p>
        Multi-signal analysis to detect when accounts may be compromised:
      </p>
      <ul>
        <li><strong>Impossible Travel:</strong> Logins from geographically impossible locations in short timeframes</li>
        <li><strong>Device Anomalies:</strong> Access from new or suspicious devices</li>
        <li><strong>Behavioral Changes:</strong> Sudden changes in access patterns or resource usage</li>
        <li><strong>Privilege Escalation:</strong> Unusual attempts to access higher-privilege resources</li>
      </ul>

      <h2>How Detection Works</h2>

      <h3>Signal Collection</h3>
      <p>
        Identity Threat Protection collects signals from multiple sources to build
        a comprehensive view of each authentication event:
      </p>

      <CodeBlock language="json" filename="Example: Authentication Event Signals">
{`{
  "event_type": "user.authentication",
  "signals": {
    "user_id": "00u123abc456def",
    "ip_address": "192.168.1.100",
    "geolocation": {
      "country": "US",
      "city": "San Francisco",
      "coordinates": [37.7749, -122.4194]
    },
    "device": {
      "fingerprint": "d3v1c3f1ng3rpr1nt",
      "type": "desktop",
      "os": "macOS 14.0",
      "browser": "Chrome 120"
    },
    "network": {
      "asn": "AS7922",
      "isp": "Comcast",
      "is_vpn": false,
      "is_tor": false,
      "is_proxy": false
    },
    "authentication": {
      "method": "password",
      "mfa_used": true,
      "mfa_type": "push"
    }
  }
}`}
      </CodeBlock>

      <h3>Risk Scoring</h3>
      <p>
        Each event receives a risk score based on multiple factors. The AI model
        considers historical patterns, threat intelligence, and real-time signals:
      </p>

      <div className="not-prose overflow-x-auto my-6">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-100 dark:bg-gray-800">
              <th className="px-4 py-2 text-left font-semibold text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700">Risk Factor</th>
              <th className="px-4 py-2 text-left font-semibold text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700">Weight</th>
              <th className="px-4 py-2 text-left font-semibold text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700">Description</th>
            </tr>
          </thead>
          <tbody className="text-gray-700 dark:text-gray-300">
            <tr>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">New Device</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Medium</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">First time seeing this device for user</td>
            </tr>
            <tr>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">New Location</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Medium</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Access from unfamiliar geography</td>
            </tr>
            <tr>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Impossible Travel</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">High</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Physically impossible location change</td>
            </tr>
            <tr>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Known Bad IP</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Critical</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">IP in threat intelligence database</td>
            </tr>
            <tr>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Leaked Credentials</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Critical</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">User credentials found in breach</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>Automated Response Actions</h2>
      <p>
        When threats are detected, Identity Threat Protection can automatically
        take action based on configurable policies:
      </p>

      <h3>Response Actions</h3>
      <ul>
        <li><strong>Deny Access:</strong> Block the authentication attempt entirely</li>
        <li><strong>Step-up Authentication:</strong> Require additional verification factors</li>
        <li><strong>Session Termination:</strong> End all active sessions for the user</li>
        <li><strong>Password Reset:</strong> Force password change on next login</li>
        <li><strong>Account Lock:</strong> Temporarily disable the account for investigation</li>
        <li><strong>Alert Only:</strong> Log the event and notify security team without blocking</li>
      </ul>

      <Callout type="warning" title="Policy Configuration">
        Response actions should be carefully configured to balance security with user
        experience. Overly aggressive policies can cause legitimate users to be locked
        out, while too lenient policies may allow attacks to succeed.
      </Callout>

      <h2>Integration with Security Stack</h2>
      <p>
        Identity Threat Protection integrates with your existing security tools:
      </p>

      <h3>SIEM Integration</h3>
      <CodeBlock language="json" filename="Example: SIEM Event Export">
{`{
  "timestamp": "2024-01-15T14:30:00Z",
  "event_type": "threat.detected",
  "severity": "high",
  "threat_type": "credential_stuffing",
  "user": "john.doe@example.com",
  "risk_score": 87,
  "action_taken": "step_up_mfa",
  "details": {
    "source_ip": "203.0.113.50",
    "attempts": 5,
    "credential_source": "breach_database_2023"
  }
}`}
      </CodeBlock>

      <h3>SOAR Playbooks</h3>
      <p>
        Trigger automated incident response workflows when specific threat patterns
        are detected, enabling rapid containment and investigation.
      </p>

      <h2>Best Practices</h2>
      <ul>
        <li>Start with monitoring mode to understand your baseline before enabling blocking actions</li>
        <li>Configure different response policies for different user groups (admins vs. regular users)</li>
        <li>Regularly review threat detection logs to tune sensitivity and reduce false positives</li>
        <li>Integrate with your SIEM for centralized monitoring and correlation</li>
        <li>Test incident response procedures periodically to ensure rapid reaction capability</li>
      </ul>

      <Callout type="tip" title="Pro Tip">
        Use the risk score thresholds to create graduated response policies. Low-risk
        events might just be logged, medium-risk events could trigger MFA, and high-risk
        events should block access and alert security teams.
      </Callout>

      <PageNavigation />
    </div>
  );
}
