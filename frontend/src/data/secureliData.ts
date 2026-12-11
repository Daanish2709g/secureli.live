export type RoutePath =
  | '/'
  | '/auth'
  | '/features'
  | '/read'
  | '/understand'
  | '/track'
  | '/protect'
  | '/guard'
  | '/product'
  | '/security'
  | '/pricing'
  | '/about'
  | '/privacy'
  | '/terms';

export type ConnectorSource = 'Google Drive' | 'AWS S3' | 'Slack' | 'GitHub';
export type ExposureSeverity = 'High' | 'Medium';

export interface InventoryFinding {
  id: string;
  asset: string;
  source: ConnectorSource;
  exposureLabel: string;
  severity: ExposureSeverity;
  owner: string;
  ownerChannel: string;
  actionSummary: string;
  reasons: {
    kind: 'warning' | 'danger' | 'owner';
    text: string;
    highlight?: string;
    suffix?: string;
  }[];
  matchedRule: string;
  detectedAt: string;
  scopeDetail: string;
}

export const HERO_FINDINGS: InventoryFinding[] = [
  {
    id: 'gdrive-q3-exports',
    asset: 'Q3_Customer_Exports.csv',
    source: 'Google Drive',
    exposureLabel: 'Anyone with link',
    severity: 'High',
    owner: '@priya',
    ownerChannel: '#finance-ops',
    actionSummary: 'Restrict link & notify @priya',
    reasons: [
      {
        kind: 'warning',
        text: 'Sharing set to ',
        highlight: 'Anyone with the link',
        suffix: ' (external).',
      },
      {
        kind: 'danger',
        text: 'Detected 1,420 customer emails and PAN identifiers.',
      },
      {
        kind: 'owner',
        text: 'Owner @priya active in #finance-ops on Slack.',
      },
    ],
    matchedRule: 'PII_PAN_INDIA + EMAIL_LIST + DRIVE_LINK_PUBLIC',
    detectedAt: 'Today, 09:14 UTC',
    scopeDetail: 'Finance Shared Drive / Exports',
  },
  {
    id: 'aws-prod-invoices',
    asset: 's3://prod-invoices-backup',
    source: 'AWS S3',
    exposureLabel: 'Public ACL',
    severity: 'Medium',
    owner: '@arjun',
    ownerChannel: '#infra-alerts',
    actionSummary: 'Block public ACL & notify @arjun',
    reasons: [
      {
        kind: 'warning',
        text: 'Bucket ACL permits ',
        highlight: 'AllUsers read listing',
        suffix: ' on /2026-q2/ prefix.',
      },
      {
        kind: 'danger',
        text: 'Contains 384 PDF tax invoices with billing addresses and GSTINs.',
      },
      {
        kind: 'owner',
        text: 'Owner @arjun active in #infra-alerts on Slack.',
      },
    ],
    matchedRule: 'S3_PUBLIC_ACL + TAX_INVOICE_SCHEMA',
    detectedAt: 'Today, 08:42 UTC',
    scopeDetail: 'ap-south-1 · prod-account',
  },
  {
    id: 'slack-ops-aws-key',
    asset: '#ops-deployments · msg',
    source: 'Slack',
    exposureLabel: 'Live AWS key',
    severity: 'High',
    owner: '@meera',
    ownerChannel: '#ops-deployments',
    actionSummary: 'Rotate key & notify @meera',
    reasons: [
      {
        kind: 'warning',
        text: 'Posted in ',
        highlight: '32-member channel',
        suffix: ' including 4 external contractor guests.',
      },
      {
        kind: 'danger',
        text: 'Active AKIA* access key verified against IAM read-only metadata.',
      },
      {
        kind: 'owner',
        text: 'Owner @meera active in #ops-deployments on Slack.',
      },
    ],
    matchedRule: 'AWS_ACCESS_KEY_ID + CHANNEL_EXTERNAL_GUESTS',
    detectedAt: 'Yesterday, 18:20 UTC',
    scopeDetail: 'Slack Workspace · #ops-deployments',
  },
  {
    id: 'github-stripe-secret',
    asset: 'billing-worker/.env.local',
    source: 'GitHub',
    exposureLabel: 'Stripe secret',
    severity: 'Medium',
    owner: '@rohan',
    ownerChannel: '#backend-eng',
    actionSummary: 'Revoke key & notify @rohan',
    reasons: [
      {
        kind: 'warning',
        text: 'Committed to ',
        highlight: 'internal-mirror branch',
        suffix: ' synced with partner fork.',
      },
      {
        kind: 'danger',
        text: 'Detected live sk_live_* Stripe secret key in plain text.',
      },
      {
        kind: 'owner',
        text: 'Owner @rohan active in #backend-eng on Slack.',
      },
    ],
    matchedRule: 'STRIPE_LIVE_SECRET + REPO_MIRROR_SYNC',
    detectedAt: 'Yesterday, 14:05 UTC',
    scopeDetail: 'github.com/acme/billing-worker',
  },
];

export const EXTENDED_FINDINGS: InventoryFinding[] = [
  ...HERO_FINDINGS,
  {
    id: 'gdrive-payroll-2026',
    asset: 'FY26_Compensation_Bands.xlsx',
    source: 'Google Drive',
    exposureLabel: 'Org-wide edit',
    severity: 'Medium',
    owner: '@kavya',
    ownerChannel: '#people-ops',
    actionSummary: 'Restrict to HR group & notify @kavya',
    reasons: [
      {
        kind: 'warning',
        text: 'Permissions set to ',
        highlight: 'Everyone at Acme can edit',
        suffix: '.',
      },
      {
        kind: 'danger',
        text: 'Contains employee salaries, bank IFSC codes, and PAN numbers.',
      },
      {
        kind: 'owner',
        text: 'Owner @kavya active in #people-ops on Slack.',
      },
    ],
    matchedRule: 'PAYROLL_TABLE + DRIVE_DOMAIN_WIDE_EDIT',
    detectedAt: '2 days ago',
    scopeDetail: 'People Ops / Compensation',
  },
  {
    id: 'aws-staging-dump',
    asset: 's3://staging-db-snapshots',
    source: 'AWS S3',
    exposureLabel: 'Unencrypted snapshot',
    severity: 'High',
    owner: '@arjun',
    ownerChannel: '#infra-alerts',
    actionSummary: 'Enable SSE-KMS & notify @arjun',
    reasons: [
      {
        kind: 'warning',
        text: 'Cross-account policy allows ',
        highlight: 'legacy vendor role',
        suffix: ' read access.',
      },
      {
        kind: 'danger',
        text: 'Production customer table dump copied to staging without masking.',
      },
      {
        kind: 'owner',
        text: 'Owner @arjun active in #infra-alerts on Slack.',
      },
    ],
    matchedRule: 'SQL_DUMP_PII + CROSS_ACCOUNT_POLICY',
    detectedAt: '3 days ago',
    scopeDetail: 'us-east-1 · staging-account',
  },
];

export interface StoreSummary {
  id: string;
  name: string;
  source: ConnectorSource;
  countLabel: string;
  tone: 'accent' | 'warning' | 'danger';
  details: string[];
}

export const STORE_SUMMARIES: StoreSummary[] = [
  {
    id: 'store-gdrive',
    name: 'Google Drive',
    source: 'Google Drive',
    countLabel: '14 exposed links',
    tone: 'accent',
    details: [
      'Q3_Customer_Exports.csv · Anyone with link',
      'FY26_Compensation_Bands.xlsx · Domain-wide edit',
      '12 partner onboarding folders · Stale guest access',
    ],
  },
  {
    id: 'store-s3',
    name: 'AWS S3',
    source: 'AWS S3',
    countLabel: '2 public buckets',
    tone: 'warning',
    details: [
      's3://prod-invoices-backup · Public ACL enabled',
      's3://staging-db-snapshots · Legacy vendor cross-account read',
    ],
  },
  {
    id: 'store-slack-gh',
    name: 'Slack & GitHub',
    source: 'Slack',
    countLabel: '5 active tokens',
    tone: 'danger',
    details: [
      '#ops-deployments · Live AWS access key',
      'billing-worker/.env.local · Stripe live key',
      '3 webhook signing secrets in archived channels',
    ],
  },
];

export interface SignalSample {
  id: string;
  pattern: string;
  asset: string;
  context: string;
}

export const SIGNAL_SAMPLES: SignalSample[] = [
  {
    id: 'sig-aws',
    pattern: 'Matched pattern: AWS_ACCESS_KEY_ID + repo visibility: public',
    asset: 'infra-scripts/deploy.sh',
    context: 'Detected key prefix AKIA* alongside public repository visibility flag.',
  },
  {
    id: 'sig-pan',
    pattern: 'Matched pattern: INDIA_PAN_REGEX + column header: "tax_id" + link: anyone',
    asset: 'Q3_Customer_Exports.csv',
    context: '1,420 valid PAN checksums found in file shared outside organization.',
  },
];

export interface ConnectedAiApp {
  id: string;
  name: string;
  provider: string;
  defaultScope: string;
  restrictedScope: string;
  riskTone: 'warning' | 'accent';
  lastAccessed: string;
  dataTouched: string;
}

export const CONNECTED_AI_APPS: ConnectedAiApp[] = [
  {
    id: 'ai-meeting',
    name: 'AI Meeting Assistant',
    provider: 'OAuth · Google Workspace',
    defaultScope: 'Drive: Read all',
    restrictedScope: 'Drive: #meetings folder only',
    riskTone: 'warning',
    lastAccessed: '14 mins ago',
    dataTouched: 'Can currently read Finance & HR shared drives',
  },
  {
    id: 'ai-code-review',
    name: 'Code Review Bot',
    provider: 'GitHub App · Read-only',
    defaultScope: 'GitHub: Allowed repos only',
    restrictedScope: 'GitHub: Allowed repos only',
    riskTone: 'accent',
    lastAccessed: '2 hours ago',
    dataTouched: 'Scoped strictly to 4 frontend & API repositories',
  },
];

export interface TrustPillar {
  id: string;
  title: string;
  summary: string;
  technicalNote: string;
}

export const TRUST_PILLARS: TrustPillar[] = [
  {
    id: 'readonly',
    title: 'Read-only by default',
    summary: 'OAuth and IAM policies request metadata-read permissions first.',
    technicalNote: 'No write scope is requested until your team explicitly approves a remediation task.',
  },
  {
    id: 'scoped',
    title: 'Scoped to your selection',
    summary: 'Choose specific Shared Drives, S3 buckets, Slack channels, or GitHub repos.',
    technicalNote: 'Exclude private DMs, personal drives, or sandbox buckets with glob rules.',
  },
  {
    id: 'audit',
    title: 'Full audit trail',
    summary: 'Every scan, flag decision, and remediation action is cryptographically timestamped.',
    technicalNote: 'Export immutable JSON or CSV evidence bundles formatted for DPDP, SOC 2, and ISO 27001.',
  },
  {
    id: 'in-account',
    title: 'In-account scanning',
    summary: 'The lightweight scanner container executes inside your own AWS or GCP VPC.',
    technicalNote: 'Raw file contents never leave your perimeter; only finding metadata reaches the control plane.',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const HOME_FAQS: FaqItem[] = [
  {
    question: 'What does secureli read?',
    answer:
      'Metadata first: names, owners, sharing and permissions. It reads file content only where those signals show risk.',
  },
  {
    question: 'Does my data leave my cloud?',
    answer:
      'The scanner is designed to run in your own cloud account, so file contents stay with you.',
  },
  {
    question: 'Does secureli make me compliant?',
    answer:
      'No tool does. secureli helps you find and fix exposure and keeps the evidence reviewers ask for.',
  },
];

export function downloadEvidenceBundle(approvedIds: string[], findings: InventoryFinding[]) {
  const payload = {
    generatedAt: new Date().toISOString(),
    frameworks: ['DPDP Act 2023', 'SOC 2 Type II', 'ISO/IEC 27001:2022'],
    scannerMode: 'in-account-read-only',
    summary: {
      totalFindingsReviewed: findings.length,
      remediationsApproved: approvedIds.length,
    },
    records: findings.map((f) => ({
      id: f.id,
      asset: f.asset,
      source: f.source,
      exposure: f.exposureLabel,
      severity: f.severity,
      owner: f.owner,
      rule: f.matchedRule,
      status: approvedIds.includes(f.id) ? 'remediation_queued' : 'open_review',
      detectedAt: f.detectedAt,
    })),
  };

  const blob = new Blob([JSON.stringify(payload, null, 2)], {
    type: 'application/json',
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `secureli-evidence-bundle-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
