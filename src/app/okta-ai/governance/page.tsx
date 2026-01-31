import { Callout, CodeBlock } from "@/components";
import { PageNavigation } from "@/components/PageNavigation";

export const metadata = {
  title: "Governance & Lifecycle - OktAIlearn",
  description: "Learn how Okta AI enhances identity governance with intelligent recommendations",
};

export default function Governance() {
  return (
    <div className="prose max-w-none">
      <h1>Governance & Lifecycle</h1>
      <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">
        Okta AI enhances identity governance with intelligent access recommendations,
        automated certification campaigns, and lifecycle management that reduces
        risk while improving operational efficiency.
      </p>

      <Callout type="info" title="Key Value">
        Traditional governance processes are manual, time-consuming, and prone to
        rubber-stamping. AI-powered governance provides context-aware recommendations
        that help reviewers make better decisions faster.
      </Callout>

      <h2>AI-Powered Access Reviews</h2>

      <h3>Smart Recommendations</h3>
      <p>
        Instead of presenting reviewers with raw access lists, Okta AI analyzes
        usage patterns and provides intelligent recommendations:
      </p>

      <div className="not-prose my-6 p-6 bg-gray-50 dark:bg-gray-900 rounded-lg">
        <h4 className="font-semibold text-gray-900 dark:text-white mb-4">Review Dashboard</h4>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-900/20 rounded border border-green-200 dark:border-green-800">
            <div>
              <div className="font-medium text-gray-900 dark:text-white">Salesforce - Read Access</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Used 45 times in past 90 days</div>
            </div>
            <div className="px-3 py-1 bg-green-100 dark:bg-green-800 text-green-700 dark:text-green-300 rounded text-sm font-medium">
              Recommend: Keep
            </div>
          </div>
          <div className="flex items-center justify-between p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded border border-yellow-200 dark:border-yellow-800">
            <div>
              <div className="font-medium text-gray-900 dark:text-white">AWS Console - Admin</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Used 2 times in past 90 days</div>
            </div>
            <div className="px-3 py-1 bg-yellow-100 dark:bg-yellow-800 text-yellow-700 dark:text-yellow-300 rounded text-sm font-medium">
              Recommend: Review
            </div>
          </div>
          <div className="flex items-center justify-between p-3 bg-red-50 dark:bg-red-900/20 rounded border border-red-200 dark:border-red-800">
            <div>
              <div className="font-medium text-gray-900 dark:text-white">Legacy CRM - Full Access</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Never used in past 90 days</div>
            </div>
            <div className="px-3 py-1 bg-red-100 dark:bg-red-800 text-red-700 dark:text-red-300 rounded text-sm font-medium">
              Recommend: Remove
            </div>
          </div>
        </div>
      </div>

      <h3>Recommendation Factors</h3>
      <p>
        The AI considers multiple factors when generating access recommendations:
      </p>

      <ul>
        <li><strong>Usage Frequency:</strong> How often the access is actually used</li>
        <li><strong>Peer Comparison:</strong> Whether similar users have this access</li>
        <li><strong>Role Alignment:</strong> Whether access matches job responsibilities</li>
        <li><strong>Risk Level:</strong> Sensitivity of the resource being accessed</li>
        <li><strong>Historical Decisions:</strong> Past certification decisions for similar cases</li>
        <li><strong>Compliance Requirements:</strong> Regulatory and policy constraints</li>
      </ul>

      <h2>Certification Campaigns</h2>

      <h3>Campaign Configuration</h3>
      <p>
        Create targeted certification campaigns with AI-optimized workflows:
      </p>

      <CodeBlock language="json" filename="Campaign Configuration">
{`{
  "campaign_name": "Q1 2024 Access Review",
  "scope": {
    "applications": ["salesforce", "workday", "aws"],
    "user_groups": ["all_employees"],
    "exclude_groups": ["contractors_temporary"]
  },
  "ai_settings": {
    "auto_approve_threshold": 0.95,
    "auto_revoke_threshold": 0.05,
    "recommendation_enabled": true,
    "peer_analysis_enabled": true
  },
  "schedule": {
    "start_date": "2024-01-15",
    "due_date": "2024-01-31",
    "reminder_days": [7, 3, 1]
  },
  "reviewers": {
    "type": "manager",
    "fallback": "app_owner",
    "escalation_days": 5
  }
}`}
      </CodeBlock>

      <h3>Automated Actions</h3>
      <p>
        Configure thresholds for automated certification decisions:
      </p>

      <div className="not-prose overflow-x-auto my-6">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-100 dark:bg-gray-800">
              <th className="px-4 py-2 text-left font-semibold text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700">Confidence Level</th>
              <th className="px-4 py-2 text-left font-semibold text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700">Action</th>
              <th className="px-4 py-2 text-left font-semibold text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700">Example</th>
            </tr>
          </thead>
          <tbody className="text-gray-700 dark:text-gray-300">
            <tr>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">95%+ Keep</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Auto-approve</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Daily-used email access</td>
            </tr>
            <tr>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">5% or less Keep</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Auto-revoke</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Never-used legacy app</td>
            </tr>
            <tr>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">5-95%</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Human review</td>
              <td className="px-4 py-2 border border-gray-200 dark:border-gray-700">Infrequent admin access</td>
            </tr>
          </tbody>
        </table>
      </div>

      <Callout type="warning" title="Automation Limits">
        Even with high-confidence recommendations, maintain human oversight for
        sensitive resources and privileged access. Automation should reduce burden,
        not eliminate accountability.
      </Callout>

      <h2>Lifecycle Automation</h2>

      <h3>Joiner Recommendations</h3>
      <p>
        When new employees join, AI recommends appropriate access based on their role:
      </p>

      <CodeBlock language="json" filename="Joiner Access Recommendation">
{`{
  "user": {
    "name": "Jane Smith",
    "department": "Engineering",
    "title": "Senior Software Engineer",
    "manager": "john.doe@example.com"
  },
  "recommended_access": {
    "high_confidence": [
      {
        "app": "GitHub Enterprise",
        "role": "Developer",
        "reason": "100% of Engineering team has this access",
        "confidence": 0.99
      },
      {
        "app": "Jira",
        "role": "User",
        "reason": "Standard for all employees",
        "confidence": 0.98
      }
    ],
    "medium_confidence": [
      {
        "app": "AWS Console",
        "role": "Developer",
        "reason": "85% of Senior Engineers have this access",
        "confidence": 0.72
      }
    ],
    "requires_approval": [
      {
        "app": "Production Database",
        "role": "Read-only",
        "reason": "Sensitive resource - manager approval required",
        "confidence": 0.65
      }
    ]
  }
}`}
      </CodeBlock>

      <h3>Mover Adjustments</h3>
      <p>
        When employees change roles, AI identifies access that should be modified:
      </p>

      <ul>
        <li><strong>Remove:</strong> Access specific to old role</li>
        <li><strong>Keep:</strong> Access common to both roles</li>
        <li><strong>Add:</strong> Access required for new role</li>
        <li><strong>Review:</strong> Access that needs manager decision</li>
      </ul>

      <h3>Leaver Processing</h3>
      <p>
        Automated offboarding with risk-based prioritization:
      </p>

      <CodeBlock language="typescript" filename="Leaver Processing Flow">
{`async function processLeaver(userId: string, terminationDate: Date) {
  // Get all user access
  const accessList = await getU serAccess(userId);

  // Prioritize by risk
  const prioritized = accessList.sort((a, b) => {
    // Critical access revoked immediately
    if (a.riskLevel === 'critical') return -1;
    if (b.riskLevel === 'critical') return 1;

    // Then by data sensitivity
    return b.dataSensitivity - a.dataSensitivity;
  });

  // Execute revocations
  for (const access of prioritized) {
    await revokeAccess({
      userId,
      appId: access.appId,
      reason: 'employee_termination',
      effectiveDate: terminationDate
    });

    // Log for compliance
    await auditLog({
      action: 'access_revoked',
      userId,
      appId: access.appId,
      trigger: 'automated_offboarding'
    });
  }
}`}
      </CodeBlock>

      <h2>Access Intelligence</h2>

      <h3>Entitlement Discovery</h3>
      <p>
        AI continuously analyzes access patterns to identify optimization opportunities:
      </p>

      <ul>
        <li><strong>Unused Entitlements:</strong> Access that&apos;s been granted but never used</li>
        <li><strong>Over-Provisioned Users:</strong> Users with more access than needed</li>
        <li><strong>Role Mining:</strong> Suggest new roles based on common access patterns</li>
        <li><strong>Toxic Combinations:</strong> Identify separation of duties violations</li>
      </ul>

      <h3>Compliance Insights</h3>
      <CodeBlock language="json" filename="Compliance Dashboard Data">
{`{
  "compliance_summary": {
    "overall_score": 87,
    "areas": {
      "least_privilege": {
        "score": 82,
        "issues": 45,
        "recommendations": "Remove 45 unused admin entitlements"
      },
      "separation_of_duties": {
        "score": 94,
        "issues": 3,
        "recommendations": "Review 3 users with conflicting access"
      },
      "certification_coverage": {
        "score": 91,
        "issues": 8,
        "recommendations": "Include 8 applications in next campaign"
      },
      "orphaned_accounts": {
        "score": 78,
        "issues": 12,
        "recommendations": "Investigate 12 accounts with no owner"
      }
    }
  }
}`}
      </CodeBlock>

      <h2>Best Practices</h2>

      <ul>
        <li><strong>Start with Discovery:</strong> Run access analysis before first certification to understand landscape</li>
        <li><strong>Gradual Automation:</strong> Begin with recommendations only, then enable auto-actions after validation</li>
        <li><strong>Train Reviewers:</strong> Help managers understand AI recommendations and when to override</li>
        <li><strong>Monitor Metrics:</strong> Track rubber-stamping rates and override patterns</li>
        <li><strong>Regular Role Reviews:</strong> Use role mining insights to refine your role model</li>
        <li><strong>Feedback Integration:</strong> Capture reasons for overrides to improve recommendations</li>
      </ul>

      <Callout type="tip" title="Quick Win">
        Start by identifying and removing unused access. This immediately reduces
        risk and demonstrates value without requiring cultural change around
        certification processes.
      </Callout>

      <PageNavigation />
    </div>
  );
}
