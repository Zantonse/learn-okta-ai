import { FeatureCard, Callout } from "@/components";
import { PageNavigation } from "@/components/PageNavigation";

export const metadata = {
  title: "Okta AI Overview - OktAIlearn",
  description: "Learn about Okta AI's suite of AI-powered identity security features",
};

export default function OktaAIOverview() {
  return (
    <div className="prose max-w-none">
      <h1>Okta AI</h1>
      <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">
        Okta AI brings the power of artificial intelligence to identity security,
        providing intelligent threat detection, adaptive authentication, and
        automated governance capabilities.
      </p>

      <Callout type="info" title="What is Okta AI?">
        Okta AI is a suite of AI-powered features integrated into the Okta platform
        that enhance security, streamline identity management, and provide intelligent
        insights across your organization.
      </Callout>

      <h2>Core Capabilities</h2>
      <p>
        Okta AI leverages machine learning and advanced analytics to provide
        proactive security measures and intelligent automation across identity
        management workflows.
      </p>

      <div className="not-prose grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
        <FeatureCard
          title="Identity Threat Protection"
          description="Real-time threat detection using AI to identify and respond to identity-based attacks before they succeed."
          href="/okta-ai/identity-threat-protection"
          color="blue"
        />
        <FeatureCard
          title="Adaptive MFA"
          description="Context-aware authentication that adjusts security requirements based on risk signals and user behavior."
          href="/okta-ai/adaptive-mfa"
          color="purple"
        />
        <FeatureCard
          title="User Behavior Analytics"
          description="Continuous monitoring and analysis of user activities to detect anomalies and assess risk in real-time."
          href="/okta-ai/user-behavior-analytics"
          color="green"
        />
        <FeatureCard
          title="Governance & Lifecycle"
          description="AI-driven access reviews, certification campaigns, and intelligent recommendations for identity lifecycle."
          href="/okta-ai/governance"
          color="orange"
        />
      </div>

      <h2>How Okta AI Works</h2>
      <p>
        Okta AI analyzes signals from across your identity infrastructure to build
        a comprehensive understanding of normal behavior patterns. When anomalies
        are detected, the system can automatically respond with appropriate security
        measures.
      </p>

      <h3>Signal Collection</h3>
      <ul>
        <li><strong>Authentication Events:</strong> Login attempts, MFA challenges, password changes</li>
        <li><strong>Access Patterns:</strong> Application usage, resource access, API calls</li>
        <li><strong>Context Signals:</strong> Device information, location, network characteristics</li>
        <li><strong>Third-party Intelligence:</strong> Threat feeds, credential breach databases</li>
      </ul>

      <h3>AI Analysis</h3>
      <ul>
        <li><strong>Behavioral Baselines:</strong> Learn normal patterns for users and groups</li>
        <li><strong>Anomaly Detection:</strong> Identify deviations from established patterns</li>
        <li><strong>Risk Scoring:</strong> Calculate real-time risk scores for sessions and actions</li>
        <li><strong>Threat Correlation:</strong> Connect signals across events to identify attacks</li>
      </ul>

      <h3>Automated Response</h3>
      <ul>
        <li><strong>Step-up Authentication:</strong> Require additional verification for risky actions</li>
        <li><strong>Session Termination:</strong> End compromised sessions immediately</li>
        <li><strong>Access Revocation:</strong> Remove permissions when threats are detected</li>
        <li><strong>Alert Generation:</strong> Notify security teams of critical events</li>
      </ul>

      <h2>Benefits</h2>

      <div className="not-prose grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
        <div className="p-4 rounded-lg border border-gray-200 dark:border-gray-800">
          <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Reduced Risk</h4>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Proactively identify and mitigate threats before they cause damage.
          </p>
        </div>
        <div className="p-4 rounded-lg border border-gray-200 dark:border-gray-800">
          <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Better User Experience</h4>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Only challenge users when necessary, reducing friction for legitimate access.
          </p>
        </div>
        <div className="p-4 rounded-lg border border-gray-200 dark:border-gray-800">
          <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Operational Efficiency</h4>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Automate routine security decisions and focus teams on high-value activities.
          </p>
        </div>
        <div className="p-4 rounded-lg border border-gray-200 dark:border-gray-800">
          <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Compliance Support</h4>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Meet regulatory requirements with comprehensive audit trails and controls.
          </p>
        </div>
      </div>

      <Callout type="tip" title="Getting Started">
        Start with Identity Threat Protection to establish baseline security, then
        layer in Adaptive MFA and User Behavior Analytics for comprehensive coverage.
      </Callout>

      <PageNavigation />
    </div>
  );
}
