import { Callout, CodeBlock } from "@/components";
import { PageNavigation } from "@/components/PageNavigation";

export const metadata = {
  title: "User Behavior Analytics - OktAIlearn",
  description: "Learn how Okta AI analyzes user behavior to detect anomalies and threats",
};

export default function UserBehaviorAnalytics() {
  return (
    <div className="prose max-w-none">
      <h1>User Behavior Analytics</h1>
      <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">
        User Behavior Analytics (UBA) uses machine learning to establish baseline
        behavior patterns for users and detect anomalies that may indicate compromised
        accounts or insider threats.
      </p>

      <Callout type="info" title="Key Concept">
        UBA builds a unique behavioral profile for each user based on their typical
        activities. Deviations from this profile trigger risk scores that can drive
        automated security responses.
      </Callout>

      <h2>Behavioral Profiling</h2>

      <h3>What Gets Analyzed</h3>
      <p>
        The UBA system continuously monitors and analyzes multiple dimensions of
        user activity:
      </p>

      <div className="not-prose grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
        <div className="p-4 rounded-lg border border-gray-200 dark:border-gray-800">
          <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Access Patterns</h4>
          <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
            <li>Login times and frequency</li>
            <li>Applications accessed</li>
            <li>Resources viewed or modified</li>
            <li>API usage patterns</li>
          </ul>
        </div>
        <div className="p-4 rounded-lg border border-gray-200 dark:border-gray-800">
          <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Location & Network</h4>
          <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
            <li>Geographic locations</li>
            <li>IP addresses and ranges</li>
            <li>Network types (corporate, VPN, public)</li>
            <li>Connection characteristics</li>
          </ul>
        </div>
        <div className="p-4 rounded-lg border border-gray-200 dark:border-gray-800">
          <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Device Information</h4>
          <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
            <li>Device types and models</li>
            <li>Operating systems</li>
            <li>Browser fingerprints</li>
            <li>Mobile vs desktop usage</li>
          </ul>
        </div>
        <div className="p-4 rounded-lg border border-gray-200 dark:border-gray-800">
          <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Data Interactions</h4>
          <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
            <li>File access and downloads</li>
            <li>Data volume transferred</li>
            <li>Sharing behaviors</li>
            <li>Sensitive data access</li>
          </ul>
        </div>
      </div>

      <h3>Building the Baseline</h3>
      <p>
        The AI model establishes baselines over time, typically requiring 2-4 weeks
        of activity data to build an accurate profile:
      </p>

      <CodeBlock language="json" filename="Example: User Behavioral Profile">
{`{
  "user_id": "00u123abc456def",
  "profile_maturity": "established",
  "baseline_period": "30_days",
  "typical_patterns": {
    "working_hours": {
      "start": "08:00",
      "end": "18:00",
      "timezone": "America/Los_Angeles",
      "weekend_activity": "rare"
    },
    "locations": {
      "primary": "San Francisco, CA",
      "secondary": ["Los Angeles, CA"],
      "travel_frequency": "monthly"
    },
    "applications": {
      "daily": ["email", "slack", "jira"],
      "weekly": ["salesforce", "confluence"],
      "rarely": ["admin-portal"]
    },
    "devices": {
      "primary": "MacBook Pro (corporate)",
      "secondary": "iPhone 14 (personal)"
    }
  },
  "risk_threshold": {
    "low": 20,
    "medium": 50,
    "high": 75
  }
}`}
      </CodeBlock>

      <h2>Anomaly Detection</h2>

      <h3>Types of Anomalies</h3>
      <p>
        UBA detects various types of deviations from established patterns:
      </p>

      <div className="not-prose overflow-x-auto my-6">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-100 dark:bg-gray-800">
              <th className="px-4 py-2 text-left font-semibold text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700">Anomaly Type</th>
              <th className="px-4 py-2 text-left font-semibold text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700">Example</th>
              <th className="px-4 py-2 text-left font-semibold text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700">Risk Level</th>
            </tr>
          </thead>
          <tbody className="text-gray-700 dark:text-gray-300">
            <tr>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Temporal</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Login at 3 AM when user never works nights</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Medium</td>
            </tr>
            <tr>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Geographic</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Access from a country never visited before</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">High</td>
            </tr>
            <tr>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Velocity</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Downloading 10x normal data volume</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">High</td>
            </tr>
            <tr>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Application</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">First-time access to admin tools</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Medium</td>
            </tr>
            <tr>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Device</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Login from completely new device type</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Medium</td>
            </tr>
            <tr>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Privilege</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Attempting to access resources outside role</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">High</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3>Risk Scoring Algorithm</h3>
      <p>
        Multiple anomalies are combined to produce an overall risk score using
        weighted factors:
      </p>

      <CodeBlock language="typescript" filename="Risk Score Calculation">
{`interface AnomalySignal {
  type: string;
  severity: number; // 1-100
  confidence: number; // 0-1
  weight: number;
}

function calculateRiskScore(signals: AnomalySignal[]): number {
  let totalWeight = 0;
  let weightedSum = 0;

  for (const signal of signals) {
    const contribution = signal.severity * signal.confidence * signal.weight;
    weightedSum += contribution;
    totalWeight += signal.weight;
  }

  // Normalize to 0-100 scale
  const baseScore = weightedSum / totalWeight;

  // Apply multiplier for multiple concurrent anomalies
  const anomalyCount = signals.filter(s => s.severity > 50).length;
  const multiplier = 1 + (anomalyCount - 1) * 0.2;

  return Math.min(100, baseScore * multiplier);
}`}
      </CodeBlock>

      <Callout type="warning" title="False Positives">
        Legitimate activities like business travel or project changes can trigger
        anomalies. UBA systems should include feedback mechanisms to learn from
        false positives and improve accuracy over time.
      </Callout>

      <h2>Peer Group Analysis</h2>
      <p>
        In addition to individual baselines, UBA compares users against their peer
        groups to identify outliers:
      </p>

      <h3>Peer Group Definition</h3>
      <ul>
        <li><strong>Department:</strong> Compare against colleagues in same team</li>
        <li><strong>Role:</strong> Compare against users with similar job functions</li>
        <li><strong>Location:</strong> Compare against users in same geographic region</li>
        <li><strong>Access Level:</strong> Compare against users with similar permissions</li>
      </ul>

      <h3>Outlier Detection</h3>
      <p>
        When a user&apos;s behavior deviates significantly from their peer group, it
        can indicate potential issues:
      </p>

      <CodeBlock language="json" filename="Example: Peer Group Anomaly">
{`{
  "alert_type": "peer_group_outlier",
  "user_id": "00u123abc456def",
  "peer_group": "Engineering Team",
  "anomaly": {
    "metric": "sensitive_file_access",
    "user_value": 47,
    "peer_average": 8,
    "peer_stddev": 3,
    "deviation_score": 13.0
  },
  "context": "User accessed 47 sensitive files in past 24h, peer average is 8",
  "recommended_action": "review_access_audit"
}`}
      </CodeBlock>

      <h2>Integration and Response</h2>

      <h3>Real-Time Alerts</h3>
      <p>Configure alerts based on risk thresholds and anomaly types:</p>

      <CodeBlock language="json" filename="Alert Configuration">
{`{
  "alert_rules": [
    {
      "name": "High Risk Session",
      "condition": "risk_score >= 75",
      "actions": ["slack_notification", "siem_event", "step_up_mfa"]
    },
    {
      "name": "Data Exfiltration Pattern",
      "condition": "download_volume > baseline * 5",
      "actions": ["block_downloads", "alert_security", "start_investigation"]
    },
    {
      "name": "Privilege Anomaly",
      "condition": "admin_access AND risk_score >= 50",
      "actions": ["require_mfa", "log_enhanced", "notify_manager"]
    }
  ]
}`}
      </CodeBlock>

      <h3>Investigation Workflow</h3>
      <p>
        When anomalies are detected, UBA provides context for security investigations:
      </p>

      <ul>
        <li>Timeline view of user activities leading up to anomaly</li>
        <li>Comparison against historical baseline</li>
        <li>Related events from other security tools</li>
        <li>Recommended response actions</li>
        <li>One-click remediation options</li>
      </ul>

      <h2>Best Practices</h2>

      <ul>
        <li><strong>Allow Baseline Learning:</strong> Don&apos;t enable automated responses until profiles mature</li>
        <li><strong>Tune Thresholds:</strong> Start with higher thresholds and adjust based on false positive rates</li>
        <li><strong>Context Matters:</strong> Consider business context (travel, projects) when investigating</li>
        <li><strong>Feedback Loops:</strong> Mark false positives to improve model accuracy</li>
        <li><strong>Privacy Considerations:</strong> Ensure monitoring complies with privacy regulations and policies</li>
        <li><strong>Regular Reviews:</strong> Periodically review and update peer group definitions</li>
      </ul>

      <Callout type="tip" title="Insider Threat Detection">
        UBA is particularly effective for detecting insider threats where traditional
        security tools fail. Focus on data access patterns and privilege usage for
        best results.
      </Callout>

      <PageNavigation />
    </div>
  );
}
