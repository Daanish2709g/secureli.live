import { RoutePath } from './secureliData';

export type FeatureCategory =
  | 'READ'
  | 'UNDERSTAND'
  | 'TRACK'
  | 'PROTECT'
  | 'PRODUCT EXPERIENCE'
  | 'PLATFORM AND SECURITY FOUNDATION';

export type FeaturePriority = 'P1' | 'P1-P2' | 'P2' | 'P2-P3' | 'P3';

export interface SpecFeature {
  id: number;
  category: FeatureCategory;
  title: string;
  priority: FeaturePriority;
  route: RoutePath;
}

export interface CoreStage {
  step: string;
  key: 'READ' | 'UNDERSTAND' | 'TRACK' | 'PROTECT';
  route: RoutePath;
  tagline: string;
  description: string;
  highlights: string[];
  featureRange: string;
}

export const SECURELI_PROMISE =
  'Find every sensitive file, see who can reach it and where it has been, and fix risky exposure in one click.';

export const SECURELI_SUMMARY =
  'Secureli is an AI security engineer for a company’s private data. Connect cloud and SaaS systems, choose what to protect, and let Secureli read safely, understand by meaning, track lineage and permissions, and fix risks in one click.';

export const CORE_STAGES: CoreStage[] = [
  {
    step: '01',
    key: 'READ',
    route: '/read',
    tagline: 'Reads the chosen data safely',
    description:
      'Read-only access across cloud storage, workspaces, and databases. Selective scope pickers ensure out-of-scope folders and drives are never touched.',
    highlights: [
      'Common connector interface (AWS S3, Google Workspace, M365, Slack, GitHub)',
      'File-to-text extraction (PDF, DOCX, XLSX, CSV, logs, emails) + OCR',
      'Webhook change detection with scheduled, resumable scans',
    ],
    featureRange: 'Features 1–10',
  },
  {
    step: '02',
    key: 'UNDERSTAND',
    route: '/understand',
    tagline: 'Understands what it is by meaning, not just pattern',
    description:
      'Combines deterministic regex & checksum detectors with embeddings and LLM classification for ambiguous content—complete with confidence scores and one-line explanations.',
    highlights: [
      'PII, PHI, financial, credentials, source code, and legal categories',
      'Contextual awareness + feedback loop to cut false positives',
      'Evaluation harness tracking precision & recall per release',
    ],
    featureRange: 'Features 11–20',
  },
  {
    step: '03',
    key: 'TRACK',
    route: '/track',
    tagline: 'Tracks where it stays and where it goes',
    description:
      'Builds a live inventory with permission exposure, exact/SimHash/embedding fingerprints, duplicate copy detection, and audit-log lineage graphs.',
    highlights: [
      'Public links, external shares, and over-permissioned user mapping',
      'Lineage graph: source, copies, current location, who and when',
      'Transformation detection, stale data reports, and eBPF/endpoint agents',
    ],
    featureRange: 'Features 21–31',
  },
  {
    step: '04',
    key: 'PROTECT',
    route: '/protect',
    tagline: 'Explains risks as short stories and fixes in one click',
    description:
      'Turns raw policy violations into human-readable story alerts with lineage paths and recommended fixes—supporting approval-gated one-click or opt-in auto-remediation.',
    highlights: [
      'Story alerts: who, what, when, where, lineage, why it matters, fix',
      'One-click remediation: revoke link, remove share, quarantine',
      'Human, service account & AI agent identity + overreach detection',
    ],
    featureRange: 'Features 32–44',
  },
];

export const ARCHITECTURE_PLANES = {
  controlPlane: {
    title: 'Control Plane',
    subtitle: 'Web app, API, auth, policy & dashboard',
    items: [
      'React web console, investigation UI, and public REST API',
      'Authentication with MFA, SAML/OIDC SSO, and RBAC (admin, analyst, read-only, auditor)',
      'Multi-tenant Postgres with Row-Level Security (RLS) and per-tenant encryption keys',
      'Immutable audit log, consent-based support access, billing & compliance exports',
    ],
  },
  dataPlane: {
    title: 'Data Plane',
    subtitle: 'Connectors, queue, classification, fingerprinting & lineage',
    items: [
      'Modular monolith + isolated workers running on Postgres, Redis, S3, and job queue',
      'Read-only connector workers with rate limiting, retries, and resumable checkpoints',
      'Extraction & OCR pipeline + prompt-injection defenses for untrusted scanned content',
      'Hybrid detector engine (regex/checksum + embeddings + LLM) & SimHash/lineage indexer',
    ],
  },
  roadmapPhases: [
    {
      phase: 'Phase 1 · 12-Week MVP (P1)',
      focus: 'Core Read -> Understand -> Track -> Protect loop',
      items: [
        'AWS S3 & Google Workspace read-only connectors + selective scope picker',
        'Regex/checksum + semantic classification + feedback & evaluation harness',
        'Inventory, permission mapping, fingerprinting & audit-log lineage graph',
        'Story alerts, triage, one-click remediation with approval, Slack/email notifications',
        'MFA/SSO, RLS multi-tenancy, RBAC, immutable audit log, prompt-injection defense',
      ],
    },
    {
      phase: 'Phase 2 · Expansion (P2)',
      focus: 'Broad SaaS connectors, compliance & identity graph',
      items: [
        'M365, Slack, Azure Blob, GCP Storage, GitHub, Notion, Jira, OCR & custom data types',
        'Identity resolution (humans, service accounts, AI agents) & knowledge graph',
        'GDPR, HIPAA, SOC 2, PCI compliance reports + SIEM (Splunk, Sentinel, Datadog)',
        'eBPF Linux endpoint agent & opt-in logged auto-remediation',
      ],
    },
    {
      phase: 'Phase 3 · Predictive & Egress (P3)',
      focus: 'Databases, endpoint agents & AI overreach defense',
      items: [
        'Snowflake, Databricks, and relational warehouse connectors',
        'Windows & macOS endpoint agents + network and email egress tracking',
        'AI model and agent overreach detection + predictive risk scoring',
        'Data residency & regional deployment controls',
      ],
    },
  ],
};

export const ALL_FEATURES: SpecFeature[] = [
  // READ (1-10)
  { id: 1, category: 'READ', title: 'Connector framework with a common interface', priority: 'P1', route: '/read' },
  { id: 2, category: 'READ', title: 'AWS S3 connector, read-only IAM role', priority: 'P1', route: '/read' },
  { id: 3, category: 'READ', title: 'Google Workspace connector: Drive and Gmail metadata, read-only OAuth', priority: 'P1', route: '/read' },
  { id: 4, category: 'READ', title: 'Selective scope picker: choose folders, buckets, drives; the rest is ignored', priority: 'P1', route: '/read' },
  { id: 5, category: 'READ', title: 'File-to-text extraction: PDF, DOCX, XLSX, CSV, logs, emails', priority: 'P1', route: '/read' },
  { id: 6, category: 'READ', title: 'OCR for images and scanned files', priority: 'P2', route: '/read' },
  { id: 7, category: 'READ', title: 'Change detection via webhooks, with scheduled scan fallback', priority: 'P1', route: '/read' },
  { id: 8, category: 'READ', title: 'Rate limiting, retries, resumable scans', priority: 'P1', route: '/read' },
  { id: 9, category: 'READ', title: 'Microsoft 365, Slack, Azure Blob, GCP Storage, GitHub, Notion, Jira connectors', priority: 'P2', route: '/read' },
  { id: 10, category: 'READ', title: 'Snowflake, Databricks, other databases', priority: 'P2-P3', route: '/read' },

  // UNDERSTAND (11-20)
  { id: 11, category: 'UNDERSTAND', title: 'Regex and checksum detectors: cards, national IDs, API keys', priority: 'P1', route: '/understand' },
  { id: 12, category: 'UNDERSTAND', title: 'Semantic classification: embeddings plus LLM for ambiguous cases', priority: 'P1', route: '/understand' },
  { id: 13, category: 'UNDERSTAND', title: 'Data categories: PII, PHI, financial, credentials, source code, legal', priority: 'P1', route: '/understand' },
  { id: 14, category: 'UNDERSTAND', title: 'Confidence score and one-line explanation per label', priority: 'P1', route: '/understand' },
  { id: 15, category: 'UNDERSTAND', title: 'Contextual awareness to cut false positives', priority: 'P1', route: '/understand' },
  { id: 16, category: 'UNDERSTAND', title: 'Nearest-neighbor similarity search', priority: 'P1-P2', route: '/understand' },
  { id: 17, category: 'UNDERSTAND', title: 'Feedback loop: mark false positive or correct', priority: 'P1', route: '/understand' },
  { id: 18, category: 'UNDERSTAND', title: 'Evaluation harness: labeled test set, precision and recall per release', priority: 'P1', route: '/understand' },
  { id: 19, category: 'UNDERSTAND', title: 'Custom data types defined by the customer', priority: 'P2', route: '/understand' },
  { id: 20, category: 'UNDERSTAND', title: 'Entity modeling: link people, accounts, projects across files', priority: 'P2', route: '/understand' },

  // TRACK (21-31)
  { id: 21, category: 'TRACK', title: 'Sensitive data inventory: asset, location, label, owner', priority: 'P1', route: '/track' },
  { id: 22, category: 'TRACK', title: 'Permission and exposure mapping: public links, external shares, over-permissioned users', priority: 'P1', route: '/track' },
  { id: 23, category: 'TRACK', title: 'Data fingerprinting: exact hash, SimHash, embeddings', priority: 'P1', route: '/track' },
  { id: 24, category: 'TRACK', title: 'Duplicate and copy detection', priority: 'P1', route: '/track' },
  { id: 25, category: 'TRACK', title: 'Lineage from platform audit logs', priority: 'P1', route: '/track' },
  { id: 26, category: 'TRACK', title: 'Lineage graph view: source, copies, current location, who and when', priority: 'P1', route: '/track' },
  { id: 27, category: 'TRACK', title: 'Stale and orphaned sensitive data report', priority: 'P2', route: '/track' },
  { id: 28, category: 'TRACK', title: 'Transformation detection: copied, renamed, masked, embedded', priority: 'P2', route: '/track' },
  { id: 29, category: 'TRACK', title: 'eBPF Linux endpoint agent', priority: 'P2', route: '/track' },
  { id: 30, category: 'TRACK', title: 'Windows and macOS endpoint agents', priority: 'P3', route: '/track' },
  { id: 31, category: 'TRACK', title: 'Network and email egress tracking', priority: 'P3', route: '/track' },

  // PROTECT (32-44)
  { id: 32, category: 'PROTECT', title: 'Policy engine, basic rules (P1); advanced and automated policies (P3)', priority: 'P1', route: '/protect' },
  { id: 33, category: 'PROTECT', title: 'Rule-based risk detection: public link, external share, bulk download, first-time access, off-hours', priority: 'P1', route: '/protect' },
  { id: 34, category: 'PROTECT', title: 'Story alerts: who, what, when, where, lineage path, why it matters, recommended fix', priority: 'P1', route: '/protect' },
  { id: 35, category: 'PROTECT', title: 'Alert triage: severity, status, assignment, snooze, suppress', priority: 'P1', route: '/protect' },
  { id: 36, category: 'PROTECT', title: 'One-click remediation with approval: revoke link, remove share, quarantine', priority: 'P1-P2', route: '/protect' },
  { id: 37, category: 'PROTECT', title: 'Auto-remediation, opt-in per policy, logged and reversible', priority: 'P2', route: '/protect' },
  { id: 38, category: 'PROTECT', title: 'Notifications: email and Slack (P1); Teams, webhook, PagerDuty (P2)', priority: 'P1', route: '/protect' },
  { id: 39, category: 'PROTECT', title: 'Identity resolution for humans, service accounts, AI agents', priority: 'P2', route: '/protect' },
  { id: 40, category: 'PROTECT', title: 'Behavioral baselines and anomaly detection', priority: 'P2', route: '/protect' },
  { id: 41, category: 'PROTECT', title: 'Knowledge graph of identities, roles, data, systems, actions', priority: 'P2', route: '/protect' },
  { id: 42, category: 'PROTECT', title: 'Insider-risk and exfiltration-staging detection', priority: 'P2-P3', route: '/protect' },
  { id: 43, category: 'PROTECT', title: 'AI model and agent overreach detection', priority: 'P3', route: '/protect' },
  { id: 44, category: 'PROTECT', title: 'Predictive risk scoring, once real behavioral data exists', priority: 'P3', route: '/protect' },

  // PRODUCT EXPERIENCE (45-54)
  { id: 45, category: 'PRODUCT EXPERIENCE', title: 'Onboarding flow: connect, pick scope, first results in under 10 minutes', priority: 'P1', route: '/guard' },
  { id: 46, category: 'PRODUCT EXPERIENCE', title: 'Dashboard: protected assets, risk summary, top exposures, trends', priority: 'P1', route: '/guard' },
  { id: 47, category: 'PRODUCT EXPERIENCE', title: 'Asset detail page: labels, permissions, copies, history', priority: 'P1', route: '/guard' },
  { id: 48, category: 'PRODUCT EXPERIENCE', title: 'Investigation view: alert to full story to lineage graph', priority: 'P1-P2', route: '/protect' },
  { id: 49, category: 'PRODUCT EXPERIENCE', title: 'Search and filters across assets and alerts', priority: 'P1', route: '/product' },
  { id: 50, category: 'PRODUCT EXPERIENCE', title: 'Compliance reports and exports: GDPR, HIPAA, SOC 2, PCI', priority: 'P2', route: '/guard' },
  { id: 51, category: 'PRODUCT EXPERIENCE', title: 'Scheduled and executive reports', priority: 'P2', route: '/guard' },
  { id: 52, category: 'PRODUCT EXPERIENCE', title: 'Public REST API and webhooks', priority: 'P2', route: '/guard' },
  { id: 53, category: 'PRODUCT EXPERIENCE', title: 'SIEM integrations: Splunk, Sentinel, Datadog', priority: 'P2', route: '/guard' },
  { id: 54, category: 'PRODUCT EXPERIENCE', title: 'Ticketing integrations: Jira, ServiceNow', priority: 'P2-P3', route: '/guard' },

  // PLATFORM AND SECURITY FOUNDATION (55-68)
  { id: 55, category: 'PLATFORM AND SECURITY FOUNDATION', title: 'Authentication with MFA and SSO (SAML/OIDC)', priority: 'P1', route: '/auth' },
  { id: 56, category: 'PLATFORM AND SECURITY FOUNDATION', title: 'Multi-tenancy with Row-Level Security and per-tenant encryption keys', priority: 'P1', route: '/security' },
  { id: 57, category: 'PLATFORM AND SECURITY FOUNDATION', title: 'Role-based access control: admin, analyst, read-only, auditor', priority: 'P1', route: '/guard' },
  { id: 58, category: 'PLATFORM AND SECURITY FOUNDATION', title: 'Immutable audit log of all user and system actions', priority: 'P1', route: '/guard' },
  { id: 59, category: 'PLATFORM AND SECURITY FOUNDATION', title: 'Secrets management for connector credentials', priority: 'P1', route: '/security' },
  { id: 60, category: 'PLATFORM AND SECURITY FOUNDATION', title: 'Encryption in transit and at rest', priority: 'P1', route: '/security' },
  { id: 61, category: 'PLATFORM AND SECURITY FOUNDATION', title: 'Prompt-injection defenses for scanned content', priority: 'P1', route: '/security' },
  { id: 62, category: 'PLATFORM AND SECURITY FOUNDATION', title: 'Data retention, deletion controls, tenant data export', priority: 'P1-P2', route: '/guard' },
  { id: 63, category: 'PLATFORM AND SECURITY FOUNDATION', title: 'Billing, plans, usage metering', priority: 'P1-P2', route: '/pricing' },
  { id: 64, category: 'PLATFORM AND SECURITY FOUNDATION', title: 'Admin console with consent-based support access', priority: 'P2', route: '/guard' },
  { id: 65, category: 'PLATFORM AND SECURITY FOUNDATION', title: 'Observability: logs, metrics, traces, uptime alerts', priority: 'P1', route: '/security' },
  { id: 66, category: 'PLATFORM AND SECURITY FOUNDATION', title: 'Backups, restore drills, disaster recovery', priority: 'P1', route: '/security' },
  { id: 67, category: 'PLATFORM AND SECURITY FOUNDATION', title: 'SOC 2 readiness, pen testing, vulnerability management', priority: 'P1', route: '/security' },
  { id: 68, category: 'PLATFORM AND SECURITY FOUNDATION', title: 'Data residency and region choice', priority: 'P3', route: '/guard' },
];

export interface ReadConnector {
  id: string;
  name: string;
  authMode: string;
  phase: FeaturePriority;
  status: 'Connected' | 'Ready' | 'Planned';
  syncMethod: string;
  rateLimit: string;
  scopes: { id: string; label: string; kind: string; defaultIncluded: boolean; objects: string }[];
}

export const READ_CONNECTORS: ReadConnector[] = [
  {
    id: 'aws-s3',
    name: 'AWS S3',
    authMode: 'Read-only IAM Role (External ID)',
    phase: 'P1',
    status: 'Connected',
    syncMethod: 'EventBridge webhook + 6h resumable checkpoint',
    rateLimit: '450 req/s · Exponential backoff',
    scopes: [
      { id: 's3-prod-inv', label: 's3://prod-invoices-backup', kind: 'Bucket', defaultIncluded: true, objects: '18,420 files' },
      { id: 's3-stage-db', label: 's3://staging-db-snapshots', kind: 'Bucket', defaultIncluded: true, objects: '142 snapshots' },
      { id: 's3-logs-pub', label: 's3://cdn-public-assets', kind: 'Bucket', defaultIncluded: false, objects: '94,100 objects (ignored)' },
    ],
  },
  {
    id: 'google-workspace',
    name: 'Google Workspace (Drive & Gmail)',
    authMode: 'Read-only OAuth 2.0 (drive.metadata.readonly)',
    phase: 'P1',
    status: 'Connected',
    syncMethod: 'Drive Changes API webhook + scheduled delta',
    rateLimit: '180 req/min · Token-bucket',
    scopes: [
      { id: 'gd-fin', label: 'Shared Drive / Finance Operations', kind: 'Drive', defaultIncluded: true, objects: '4,210 docs & sheets' },
      { id: 'gd-hr', label: 'Shared Drive / People & Payroll', kind: 'Drive', defaultIncluded: true, objects: '1,890 files' },
      { id: 'gd-mkt', label: 'Shared Drive / Brand & Public Press', kind: 'Drive', defaultIncluded: false, objects: '6,300 files (ignored)' },
    ],
  },
  {
    id: 'slack',
    name: 'Slack Enterprise',
    authMode: 'Read-only Bot Token (channels:history, files:read)',
    phase: 'P2',
    status: 'Connected',
    syncMethod: 'Events API webhook + cursor pagination',
    rateLimit: 'Tier-3 · Resumable cursor',
    scopes: [
      { id: 'sl-ops', label: '#ops-deployments', kind: 'Channel', defaultIncluded: true, objects: '12,400 msgs' },
      { id: 'sl-fin', label: '#finance-ops', kind: 'Channel', defaultIncluded: true, objects: '8,150 msgs' },
      { id: 'sl-social', label: '#random & #watercooler', kind: 'Channel', defaultIncluded: false, objects: 'Ignored by policy' },
    ],
  },
  {
    id: 'github-m365',
    name: 'GitHub, M365, Notion, Jira, Azure, GCP',
    authMode: 'Read-only App / Service Principal',
    phase: 'P2',
    status: 'Ready',
    syncMethod: 'App webhooks + incremental delta',
    rateLimit: 'Adaptive per-tenant quota',
    scopes: [
      { id: 'gh-core', label: 'acme/billing-worker & acme/core-api', kind: 'Repos', defaultIncluded: true, objects: '48 repos' },
      { id: 'nt-wiki', label: 'Notion / Engineering Runbooks', kind: 'Workspace', defaultIncluded: true, objects: '1,120 pages' },
      { id: 'db-snow', label: 'Snowflake & Databricks (P2–P3)', kind: 'Warehouse', defaultIncluded: false, objects: 'Schema sampling queued' },
    ],
  },
];

export type UnderstandCategory =
  | 'PII'
  | 'PHI'
  | 'Financial'
  | 'Credentials'
  | 'Source Code'
  | 'Legal';

export interface ClassificationSample {
  id: string;
  fileName: string;
  source: string;
  category: UnderstandCategory;
  detectorMode: 'Regex + Checksum' | 'Embeddings + LLM' | 'Hybrid Context';
  confidence: number;
  explanation: string;
  contextFilterNote: string;
  entities: string[];
  similarNeighbors: string[];
}

export const CLASSIFICATION_SAMPLES: ClassificationSample[] = [
  {
    id: 'cls-1',
    fileName: 'Q3_Customer_Exports.csv',
    source: 'Google Drive · Finance Operations',
    category: 'PII',
    detectorMode: 'Regex + Checksum',
    confidence: 0.98,
    explanation: '1,420 valid PAN checksums and work emails under column header "tax_id".',
    contextFilterNote: 'Context rule verified real customer table (not synthetic test fixture).',
    entities: ['Priya Nair (@priya)', 'Acme Billing Accounts', 'Project Atlas'],
    similarNeighbors: ['Q2_Customer_Exports.csv (97% match)', 'partner_reconcile_v2.xlsx (91% match)'],
  },
  {
    id: 'cls-2',
    fileName: 'clinic_onboarding_scan_04.pdf',
    source: 'AWS S3 · prod-invoices-backup',
    category: 'PHI',
    detectorMode: 'Embeddings + LLM',
    confidence: 0.94,
    explanation: 'OCR extracted patient diagnosis codes (ICD-10) paired with policy member IDs.',
    contextFilterNote: 'Disambiguated from anonymized aggregate clinic stats via patient DOB proximity.',
    entities: ['HealthBenefit Plan #402', 'Member Care Ops'],
    similarNeighbors: ['claims_batch_sept.pdf (93% match)', 'intake_form_template.docx (86% match)'],
  },
  {
    id: 'cls-3',
    fileName: 'FY26_Compensation_Bands.xlsx',
    source: 'Google Drive · People & Payroll',
    category: 'Financial',
    detectorMode: 'Hybrid Context',
    confidence: 0.96,
    explanation: 'Payroll sheet containing IBAN/IFSC routing codes, base salary tiers, and bonus formulas.',
    contextFilterNote: 'Elevated from generic spreadsheet using header semantics + HR folder context.',
    entities: ['Kavya Rao (@kavya)', 'FY26 Compensation Cycle'],
    similarNeighbors: ['executive_equity_grant.xlsx (89% match)'],
  },
  {
    id: 'cls-4',
    fileName: '#ops-deployments · snippet',
    source: 'Slack · #ops-deployments',
    category: 'Credentials',
    detectorMode: 'Regex + Checksum',
    confidence: 0.99,
    explanation: 'High-entropy AWS Access Key ID (AKIA*) paired with secret token assignment.',
    contextFilterNote: 'Passed false-positive filter: excluded docs/example placeholder strings.',
    entities: ['Meera Iyer (@meera)', 'iam-deploy-prod'],
    similarNeighbors: ['billing-worker/.env.local (95% match)'],
  },
  {
    id: 'cls-5',
    fileName: 'pricing_engine_proprietary.py',
    source: 'GitHub · acme/core-api (mirror)',
    category: 'Source Code',
    detectorMode: 'Embeddings + LLM',
    confidence: 0.91,
    explanation: 'Proprietary risk underwriting algorithm with internal API gateway endpoints.',
    contextFilterNote: 'Distinguished internal proprietary code from OSS MIT-licensed dependencies.',
    entities: ['Rohan Verma (@rohan)', 'Core Pricing Service'],
    similarNeighbors: ['risk_model_v3.ipynb (90% match)'],
  },
  {
    id: 'cls-6',
    fileName: 'SeriesB_SPA_Redline_v4.docx',
    source: 'Google Drive · Legal & Board',
    category: 'Legal',
    detectorMode: 'Embeddings + LLM',
    confidence: 0.95,
    explanation: 'Unredacted M&A / financing stock purchase agreement with cap-table annex.',
    contextFilterNote: 'Identified binding signature block and confidential NDA schedule.',
    entities: ['Board Counsel', 'Series B Financing'],
    similarNeighbors: ['investor_side_letter_final.pdf (92% match)'],
  },
];

export interface LineageNode {
  id: string;
  stage: 'Source' | 'Transformation' | 'Copy' | 'Exposure';
  location: string;
  system: string;
  actor: string;
  timestamp: string;
  transform: string;
  fingerprint: string;
  riskTag?: string;
}

export interface TrackedLineageAsset {
  id: string;
  title: string;
  category: UnderstandCategory;
  owner: string;
  exactHash: string;
  simHash: string;
  copiesCount: number;
  staleStatus: string;
  exposureSummary: string;
  nodes: LineageNode[];
}

export const TRACKED_LINEAGE_ASSETS: TrackedLineageAsset[] = [
  {
    id: 'lin-q3',
    title: 'Q3_Customer_Exports.csv',
    category: 'PII',
    owner: '@priya',
    exactHash: 'sha256:9f84c2...18a4',
    simHash: 'simhash:0x7a92f104e812',
    copiesCount: 4,
    staleStatus: 'Active · 2 orphaned copies (>90d untouched)',
    exposureSummary: 'Public Drive link + unmasked staging S3 dump',
    nodes: [
      {
        id: 'n1',
        stage: 'Source',
        location: 'Postgres prod_customers (read export)',
        system: 'Production DB',
        actor: 'svc-billing-etl',
        timestamp: '2026-12-01 06:10 UTC',
        transform: 'Exported CSV',
        fingerprint: 'sha256:9f84c2...18a4',
      },
      {
        id: 'n2',
        stage: 'Copy',
        location: 'Google Drive / Finance / Q3_Customer_Exports.csv',
        system: 'Google Drive',
        actor: '@priya',
        timestamp: '2026-12-01 09:14 UTC',
        transform: 'Uploaded · Exact match',
        fingerprint: 'sha256:9f84c2...18a4',
        riskTag: 'Anyone with link',
      },
      {
        id: 'n3',
        stage: 'Transformation',
        location: 's3://staging-db-snapshots/q3_customers_copy.parquet',
        system: 'AWS S3',
        actor: '@arjun',
        timestamp: '2026-12-03 22:41 UTC',
        transform: 'Renamed & converted (98% SimHash)',
        fingerprint: 'simhash:0x7a92f104e812',
        riskTag: 'Vendor cross-account read',
      },
      {
        id: 'n4',
        stage: 'Exposure',
        location: 'Slack #finance-ops external guest thread',
        system: 'Slack',
        actor: '@priya',
        timestamp: '2026-12-05 11:08 UTC',
        transform: 'Link shared with 2 contractor guests',
        fingerprint: 'url-ref:gdrive/q3',
        riskTag: 'External share',
      },
    ],
  },
  {
    id: 'lin-stripe',
    title: 'billing-worker/.env.local',
    category: 'Credentials',
    owner: '@rohan',
    exactHash: 'sha256:31b0e9...77d2',
    simHash: 'simhash:0x14cc8890ab31',
    copiesCount: 3,
    staleStatus: 'Orphaned mirror branch · Last touched 18d ago',
    exposureSummary: 'Live sk_live_* key synced to partner fork',
    nodes: [
      {
        id: 'm1',
        stage: 'Source',
        location: 'Dev laptop / billing-worker/.env.local',
        system: 'Endpoint (macOS)',
        actor: '@rohan',
        timestamp: '2026-11-19 16:02 UTC',
        transform: 'Created secret file',
        fingerprint: 'sha256:31b0e9...77d2',
      },
      {
        id: 'm2',
        stage: 'Copy',
        location: 'GitHub acme/billing-worker (internal-mirror)',
        system: 'GitHub',
        actor: '@rohan',
        timestamp: '2026-11-19 16:09 UTC',
        transform: 'Force-pushed commit',
        fingerprint: 'sha256:31b0e9...77d2',
        riskTag: 'Partner fork access',
      },
      {
        id: 'm3',
        stage: 'Exposure',
        location: 'Slack #ops-deployments snippet',
        system: 'Slack',
        actor: '@meera',
        timestamp: '2026-12-06 18:20 UTC',
        transform: 'Snippet pasted (masked prefix, full secret)',
        fingerprint: 'simhash:0x14cc8890ab31',
        riskTag: '4 external guests in channel',
      },
    ],
  },
];

export interface StoryAlert {
  id: string;
  title: string;
  severity: 'Critical' | 'High' | 'Medium';
  status: 'Open' | 'Remediated' | 'Snoozed' | 'Suppressed';
  assignee: string;
  identityType: 'Human' | 'Service Account' | 'AI Agent';
  ruleTriggered: string;
  who: string;
  what: string;
  when: string;
  where: string;
  lineagePath: string;
  whyItMatters: string;
  recommendedFix: string;
  remediationActionLabel: string;
  autoRemediationEligible: boolean;
  channels: string[];
}

export const STORY_ALERTS: StoryAlert[] = [
  {
    id: 'alt-1',
    title: 'External link exposure on customer PAN export',
    severity: 'Critical',
    status: 'Open',
    assignee: '@priya',
    identityType: 'Human',
    ruleTriggered: 'PUBLIC_LINK + PII_PAN_INDIA + BULK_RECORDS',
    who: '@priya (Finance Ops) via Google Drive sharing',
    what: 'Q3_Customer_Exports.csv containing 1,420 customer emails and PAN numbers',
    when: 'Today · 09:14 UTC (off-hours bulk share)',
    where: 'Finance Shared Drive -> shared link accessed by 2 external contractor IPs',
    lineagePath: 'prod_customers -> Google Drive -> s3://staging-db-snapshots -> Slack #finance-ops',
    whyItMatters:
      'Anyone holding the URL can download unmasked PII outside the corporate identity boundary, triggering DPDP and SOC 2 disclosure risk.',
    recommendedFix: 'Revoke public link, restrict to Finance-Only IAM group, and notify @priya in Slack.',
    remediationActionLabel: 'Revoke link & restrict access',
    autoRemediationEligible: true,
    channels: ['Slack #finance-ops', 'Email', 'PagerDuty'],
  },
  {
    id: 'alt-2',
    title: 'AI Meeting Assistant over-scoped to HR & Finance Drives',
    severity: 'High',
    status: 'Open',
    assignee: '@sec-admin',
    identityType: 'AI Agent',
    ruleTriggered: 'AI_AGENT_OVERREACH + FIRST_TIME_SENSITIVE_READ',
    who: 'AI Meeting Assistant (OAuth App ID 8842-bot)',
    what: 'Enumerated 42 files inside People & Payroll including FY26_Compensation_Bands.xlsx',
    when: '14 mins ago · First-time read outside #meetings folder',
    where: 'Google Workspace OAuth token with broad drive.readonly scope',
    lineagePath: 'People Shared Drive -> OAuth token -> Third-party AI transcription cache',
    whyItMatters:
      'An AI assistant provisioned for meeting notes now holds read tokens over executive compensation and employee bank routing records.',
    recommendedFix: 'Downgrade OAuth scope to #meetings folder only and revoke cached access.',
    remediationActionLabel: 'Scope OAuth to #meetings only',
    autoRemediationEligible: true,
    channels: ['Slack #security-triage', 'Microsoft Teams'],
  },
  {
    id: 'alt-3',
    title: 'Unmasked production snapshot read by legacy vendor role',
    severity: 'High',
    status: 'Open',
    assignee: '@arjun',
    identityType: 'Service Account',
    ruleTriggered: 'CROSS_ACCOUNT_POLICY + UNMASKED_PHI_PII',
    who: 'arn:aws:iam::992104:role/legacy-bi-vendor (Service Account)',
    what: 's3://staging-db-snapshots/q3_customers_copy.parquet bulk GET (1.4 GB)',
    when: 'Yesterday · 23:48 UTC (off-hours bulk download)',
    where: 'AWS S3 us-east-1 · staging-account',
    lineagePath: 'prod_customers -> staging snapshot -> external vendor AWS account',
    whyItMatters:
      'A decommissioned BI vendor IAM trust policy still permits bulk downloads of unmasked production records.',
    recommendedFix: 'Quarantine bucket prefix, remove vendor trust policy, and enforce SSE-KMS.',
    remediationActionLabel: 'Remove vendor policy & quarantine',
    autoRemediationEligible: false,
    channels: ['Slack #infra-alerts', 'Webhook -> Sentinel SIEM'],
  },
];

export const COMPLIANCE_FRAMEWORKS = [
  {
    id: 'soc2',
    name: 'SOC 2 Type II',
    readiness: '94%',
    controlsCovered: 'CC6.1, CC6.6, CC7.2',
    summary: 'Access reviews, encryption evidence, and immutable remediation trail.',
  },
  {
    id: 'gdpr',
    name: 'GDPR / DPDP',
    readiness: '91%',
    controlsCovered: 'Art. 32, Art. 33, Consent & Retention',
    summary: 'PII inventory mapping, cross-border residency checks, and deletion logs.',
  },
  {
    id: 'hipaa',
    name: 'HIPAA Security Rule',
    readiness: '88%',
    controlsCovered: '§164.312(a)(1), §164.312(b)',
    summary: 'PHI OCR discovery, bucket access controls, and audit log verification.',
  },
  {
    id: 'pci',
    name: 'PCI DSS 4.0',
    readiness: '96%',
    controlsCovered: 'Req. 3, Req. 7, Req. 10',
    summary: 'Luhn-validated PAN detection, secret quarantine, and access scoping.',
  },
];
