import { Callout, CodeBlock } from "@/components";
import { PageNavigation } from "@/components/PageNavigation";

export const metadata = {
  title: "Adaptive MFA - OktAIlearn",
  description: "Learn how Okta AI provides intelligent, risk-based multi-factor authentication",
};

export default function AdaptiveMFA() {
  return (
    <div className="prose max-w-none">
      <h1>Adaptive MFA</h1>
      <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">
        Adaptive MFA uses AI to intelligently adjust authentication requirements
        based on real-time risk assessment, balancing security with user experience
        by only challenging users when necessary.
      </p>

      <Callout type="info" title="Key Principle">
        Traditional MFA treats every login the same. Adaptive MFA recognizes that
        a user logging in from their usual device and location presents different
        risk than someone accessing from an unfamiliar environment.
      </Callout>

      <h2>How Adaptive MFA Works</h2>

      <h3>Risk Assessment</h3>
      <p>
        Every authentication attempt is evaluated against multiple risk signals
        to determine the appropriate level of verification:
      </p>

      <div className="not-prose my-6 p-6 bg-gray-50 dark:bg-gray-900 rounded-lg">
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-4">
            <div className="flex-shrink-0 w-24 text-center">
              <div className="text-2xl font-bold text-green-600 dark:text-green-400">Low</div>
              <div className="text-xs text-gray-500">Risk Score 0-30</div>
            </div>
            <div className="flex-grow h-2 bg-green-200 dark:bg-green-800 rounded" />
            <div className="flex-shrink-0 text-sm text-gray-600 dark:text-gray-400">Password only</div>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex-shrink-0 w-24 text-center">
              <div className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">Medium</div>
              <div className="text-xs text-gray-500">Risk Score 31-60</div>
            </div>
            <div className="flex-grow h-2 bg-yellow-200 dark:bg-yellow-800 rounded" />
            <div className="flex-shrink-0 text-sm text-gray-600 dark:text-gray-400">Push notification</div>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex-shrink-0 w-24 text-center">
              <div className="text-2xl font-bold text-orange-600 dark:text-orange-400">High</div>
              <div className="text-xs text-gray-500">Risk Score 61-80</div>
            </div>
            <div className="flex-grow h-2 bg-orange-200 dark:bg-orange-800 rounded" />
            <div className="flex-shrink-0 text-sm text-gray-600 dark:text-gray-400">Biometric + Push</div>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex-shrink-0 w-24 text-center">
              <div className="text-2xl font-bold text-red-600 dark:text-red-400">Critical</div>
              <div className="text-xs text-gray-500">Risk Score 81-100</div>
            </div>
            <div className="flex-grow h-2 bg-red-200 dark:bg-red-800 rounded" />
            <div className="flex-shrink-0 text-sm text-gray-600 dark:text-gray-400">Deny or Admin review</div>
          </div>
        </div>
      </div>

      <h3>Context Signals</h3>
      <p>The AI considers multiple contextual factors when calculating risk:</p>

      <ul>
        <li><strong>Device Trust:</strong> Is this a known, managed, or new device?</li>
        <li><strong>Location:</strong> Is the user in a familiar location or traveling?</li>
        <li><strong>Network:</strong> Is the connection from a corporate network, home, or public WiFi?</li>
        <li><strong>Time:</strong> Is this during normal working hours for the user?</li>
        <li><strong>Behavior:</strong> Does this match the user&apos;s typical access patterns?</li>
        <li><strong>Application Sensitivity:</strong> How critical is the resource being accessed?</li>
      </ul>

      <h2>Policy Configuration</h2>

      <h3>Creating Adaptive Policies</h3>
      <p>
        Adaptive MFA policies define which factors are required based on risk
        levels and resource sensitivity:
      </p>

      <CodeBlock language="json" filename="Example: Adaptive MFA Policy">
{`{
  "policy_name": "Corporate Applications",
  "conditions": {
    "applications": ["salesforce", "workday", "jira"],
    "user_groups": ["all_employees"]
  },
  "rules": [
    {
      "risk_level": "low",
      "required_factors": ["password"],
      "session_lifetime": "8h"
    },
    {
      "risk_level": "medium",
      "required_factors": ["password", "push"],
      "session_lifetime": "4h"
    },
    {
      "risk_level": "high",
      "required_factors": ["password", "biometric", "push"],
      "session_lifetime": "1h"
    },
    {
      "risk_level": "critical",
      "action": "deny",
      "notify": ["security-team@example.com"]
    }
  ]
}`}
      </CodeBlock>

      <h3>Factor Hierarchy</h3>
      <p>
        Configure which authentication factors are available and their relative
        strength for step-up challenges:
      </p>

      <div className="not-prose overflow-x-auto my-6">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-100 dark:bg-gray-800">
              <th className="px-4 py-2 text-left font-semibold text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700">Factor Type</th>
              <th className="px-4 py-2 text-left font-semibold text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700">Assurance Level</th>
              <th className="px-4 py-2 text-left font-semibold text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700">User Experience</th>
            </tr>
          </thead>
          <tbody className="text-gray-700 dark:text-gray-300">
            <tr>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">FIDO2/WebAuthn</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Highest</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Excellent (biometric)</td>
            </tr>
            <tr>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Hardware Token</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Highest</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Good</td>
            </tr>
            <tr>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Okta Verify Push</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">High</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Excellent</td>
            </tr>
            <tr>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">TOTP (Authenticator App)</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Medium</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Good</td>
            </tr>
            <tr>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">SMS OTP</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Low</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Fair</td>
            </tr>
            <tr>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Email OTP</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Low</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Fair</td>
            </tr>
          </tbody>
        </table>
      </div>

      <Callout type="warning" title="SMS Deprecation">
        SMS-based OTP is increasingly vulnerable to SIM swapping attacks. Consider
        requiring stronger factors for high-risk scenarios and sensitive applications.
      </Callout>

      <h2>Implementation Patterns</h2>

      <h3>Trusted Device Flow</h3>
      <p>
        For users with registered, trusted devices, streamline the authentication
        experience while maintaining security:
      </p>

      <CodeBlock language="typescript" filename="Trusted Device Check">
{`// Check if device is trusted for reduced friction
async function checkDeviceTrust(deviceId: string, userId: string) {
  const device = await oktaClient.getDevice(deviceId);

  if (device.trustLevel === 'managed') {
    // Corporate-managed device - lowest friction
    return { requiredFactors: ['password'] };
  } else if (device.trustLevel === 'registered') {
    // User-registered device - moderate friction
    return { requiredFactors: ['password', 'push'] };
  } else {
    // Unknown device - full verification
    return { requiredFactors: ['password', 'push', 'biometric'] };
  }
}`}
      </CodeBlock>

      <h3>Step-Up Authentication</h3>
      <p>
        Implement step-up challenges for sensitive operations within an authenticated
        session:
      </p>

      <CodeBlock language="typescript" filename="Step-Up for Sensitive Action">
{`// Require additional verification for sensitive operations
async function performSensitiveAction(sessionToken: string) {
  const session = await oktaClient.getSession(sessionToken);
  const currentAssurance = session.amr; // Authentication methods used

  // Check if session has required assurance level
  if (!currentAssurance.includes('mfa')) {
    // Trigger step-up authentication
    const stepUpResponse = await oktaClient.stepUp({
      sessionToken,
      requiredFactors: ['push', 'biometric'],
      reason: 'This action requires additional verification'
    });

    return stepUpResponse;
  }

  // Proceed with sensitive action
  return performAction();
}`}
      </CodeBlock>

      <h2>Best Practices</h2>

      <ul>
        <li><strong>Start Conservative:</strong> Begin with stricter policies and relax based on data</li>
        <li><strong>Monitor False Positives:</strong> Track when legitimate users are unnecessarily challenged</li>
        <li><strong>Segment by Risk:</strong> Apply different policies to different user populations</li>
        <li><strong>Enable Self-Service:</strong> Let users register trusted devices to reduce friction</li>
        <li><strong>Regular Reviews:</strong> Periodically audit policies against threat landscape changes</li>
      </ul>

      <Callout type="tip" title="User Communication">
        When implementing Adaptive MFA, communicate with users about why they might
        sometimes see additional challenges. Transparency builds trust and reduces
        support tickets.
      </Callout>

      <h2>Metrics to Track</h2>
      <ul>
        <li>MFA challenge rate by risk level</li>
        <li>Authentication success rate after MFA</li>
        <li>False positive rate (legitimate users blocked)</li>
        <li>Time to complete authentication</li>
        <li>Factor usage distribution</li>
        <li>Attack attempts blocked</li>
      </ul>

      <PageNavigation />
    </div>
  );
}
