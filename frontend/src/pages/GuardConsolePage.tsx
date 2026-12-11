import React from 'react';
import {
  Activity,
  ArrowRight,
  CheckCircle2,
  Download,
  FileSpreadsheet,
  Key,
  LayoutDashboard,
  Lock,
  LogOut,
  Rocket,
  Server,
  Settings2,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import { EXTENDED_FINDINGS, RoutePath, downloadEvidenceBundle } from '../data/secureliData';
import { ALL_FEATURES, COMPLIANCE_FRAMEWORKS } from '../data/secureliSpecData';
import { AuthSession } from './AuthPage';

interface GuardConsolePageProps {
  session: AuthSession | null;
  onNavigate: (path: RoutePath, hash?: string) => void;
  onSignOut: () => void;
  embedded?: boolean;
  forcedTab?: GuardTab;
}

type GuardTab = 'dashboard' | 'onboarding' | 'integrations' | 'governance';

const PRODUCT_FEATURES = ALL_FEATURES.filter((f) => f.category === 'PRODUCT EXPERIENCE');

export function GuardConsolePage({
  session,
  onNavigate,
  onSignOut,
  embedded = false,
  forcedTab,
}: GuardConsolePageProps) {
  const [activeTab, setActiveTab] = React.useState<GuardTab>(() =>
    forcedTab || (session?.isNewSignup ? 'onboarding' : 'dashboard')
  );

  React.useEffect(() => {
    if (forcedTab) {
      setActiveTab(forcedTab);
    }
  }, [forcedTab]);
  const [selectedAssetId, setSelectedAssetId] = React.useState(EXTENDED_FINDINGS[0].id);

  // Onboarding wizard state (Feature #45)
  const [onboardStep, setOnboardStep] = React.useState<1 | 2 | 3>(1);
  const [selectedSources, setSelectedSources] = React.useState<string[]>([
    'Google Workspace',
    'AWS S3',
  ]);
  const [scanComplete, setScanComplete] = React.useState(false);

  // Integrations & governance toggles
  const [connectedSiems, setConnectedSiems] = React.useState<string[]>(['Datadog']);
  const [connectedTickets, setConnectedTickets] = React.useState<string[]>(['Jira']);
  const [supportConsent, setSupportConsent] = React.useState(false);
  const [retentionDays, setRetentionDays] = React.useState('365');
  const [residency, setResidency] = React.useState(session?.region || 'us-east-1 (US)');
  const [reportNotice, setReportNotice] = React.useState<string | null>(null);

  if (!session) {
    return (
      <div className="py-20">
        <div className="max-w-2xl mx-auto px-6 sm:px-8">
          <div className="rounded-[14px] bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border p-8 sm:p-10 space-y-6 text-center">
            <p className="font-mono text-mono-sm text-light-primary dark:text-accent">
              Authentication Required · Feature #55
            </p>
            <h1 className="font-display text-headline-lg text-light-on-background dark:text-dark-on-background">
              Sign in to access your AI Security Guard.
            </h1>
            <p className="text-body-lg text-light-muted dark:text-dark-muted">
              Login, create a workspace, or use Enterprise SSO (SAML / OIDC) with MFA
              to launch onboarding and inspect your protected data plane.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('/auth')}
                className="inline-flex items-center gap-2 min-h-[44px] px-6 py-2.5 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-md font-semibold hover:opacity-90 cursor-pointer"
              >
                <span>Go to Sign in / Sign up</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/features')}
                className="min-h-[44px] px-5 py-2.5 rounded border border-light-border dark:border-dark-border font-label text-label-md text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-elevated dark:hover:bg-dark-surface-elevated cursor-pointer"
              >
                View 68-feature specification
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const activeAsset =
    EXTENDED_FINDINGS.find((f) => f.id === selectedAssetId) || EXTENDED_FINDINGS[0];

  const toggleSource = (name: string) => {
    setSelectedSources((prev) =>
      prev.includes(name) ? prev.filter((x) => x !== name) : [...prev, name]
    );
  };

  const toggleItem = (
    item: string,
    setter: React.Dispatch<React.SetStateAction<string[]>>
  ) => {
    setter((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
    );
  };

  return (
    <div className={embedded ? 'space-y-8' : 'py-12 sm:py-16'}>
      <div className={embedded ? 'space-y-8' : 'max-w-[1200px] mx-auto px-6 sm:px-8 space-y-10'}>
        {!embedded && (
          <>
            {/* Workspace Header */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-light-border dark:border-dark-border">
              <div className="space-y-1">
                <p className="font-mono text-mono-sm text-light-primary dark:text-accent">
                  AI Security Guard Console · {session.company} ({session.role})
                </p>
                <h1 className="font-display text-headline-md text-light-on-background dark:text-dark-on-background">
                  Welcome, {session.name}
                </h1>
                <p className="font-mono text-mono-sm text-light-muted dark:text-dark-muted">
                  {session.email} · {session.method} · Region: {residency}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => onNavigate('/auth')}
                  className="min-h-[40px] px-3.5 py-2 rounded border border-light-border dark:border-dark-border font-label text-label-md text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-elevated dark:hover:bg-dark-surface-elevated cursor-pointer"
                >
                  Switch account
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onSignOut();
                    onNavigate('/auth');
                  }}
                  className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded border border-light-border dark:border-dark-border font-label text-label-md text-light-muted dark:text-dark-muted hover:text-light-on-surface dark:hover:text-dark-on-surface cursor-pointer"
                >
                  <LogOut className="w-4 h-4" aria-hidden="true" />
                  <span>Sign out</span>
                </button>
              </div>
            </div>

            {/* Sub-navigation Tabs */}
            <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-light-surface-elevated dark:bg-dark-surface-elevated border border-light-border dark:border-dark-border rounded-lg w-fit">
              {[
                { id: 'dashboard' as GuardTab, label: 'Dashboard & Assets', icon: LayoutDashboard },
                { id: 'onboarding' as GuardTab, label: 'Onboarding (<10m)', icon: Rocket },
                { id: 'integrations' as GuardTab, label: 'Compliance & SIEM', icon: FileSpreadsheet },
                { id: 'governance' as GuardTab, label: 'Platform & Governance', icon: Settings2 },
              ].map((t) => {
                const Icon = t.icon;
                const active = activeTab === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setActiveTab(t.id)}
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded text-label-md transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface font-semibold'
                        : 'text-light-muted dark:text-dark-muted hover:text-light-on-surface dark:hover:text-dark-on-surface'
                    }`}
                  >
                    <Icon className="w-4 h-4 text-light-primary dark:text-accent" aria-hidden="true" />
                    <span>{t.label}</span>
                  </button>
                );
              })}
            </div>
          </>
        )}

        {/* TAB 1: DASHBOARD & ASSET DETAIL */}
        {activeTab === 'dashboard' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: 'Protected sensitive assets', value: '24,692', delta: '+1,420 today' },
                { label: 'Open story alerts', value: '6', delta: '2 Critical · 4 Medium' },
                { label: 'Exposures fixed (30d)', value: '38', delta: '100% owner-approved' },
                { label: 'Classifier F1 score', value: '97.1%', delta: 'Release v1.12 harness' },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-[14px] bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border p-5 space-y-1.5"
                >
                  <p className="font-mono text-mono-sm text-light-muted dark:text-dark-muted">
                    {stat.label}
                  </p>
                  <p className="font-display text-headline-lg text-light-on-background dark:text-dark-on-background tabular-nums">
                    {stat.value}
                  </p>
                  <p className="font-mono text-mono-sm text-light-primary dark:text-accent">
                    {stat.delta}
                  </p>
                </div>
              ))}
            </div>

            {/* Quick pillar jumps */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              {[
                { label: '01 · Read Connectors', path: '/read' as RoutePath },
                { label: '02 · Understand Classifier', path: '/understand' as RoutePath },
                { label: '03 · Track Lineage Graph', path: '/track' as RoutePath },
                { label: '04 · Protect Story Alerts', path: '/protect' as RoutePath },
              ].map((link) => (
                <button
                  key={link.path}
                  type="button"
                  onClick={() => onNavigate(link.path)}
                  className="flex items-center justify-between gap-2 p-4 rounded-[14px] bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border font-mono text-mono-sm text-light-on-surface dark:text-dark-on-surface hover:border-light-primary dark:hover:border-accent transition-colors cursor-pointer"
                >
                  <span>{link.label}</span>
                  <ArrowRight className="w-4 h-4 text-light-primary dark:text-accent shrink-0" />
                </button>
              ))}
            </div>

            {/* Top Exposures + Asset Detail Page */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-6 rounded-[14px] bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border overflow-hidden">
                <div className="px-5 py-4 border-b border-light-border dark:border-dark-border flex items-center justify-between">
                  <h2 className="font-title text-title-md">Top sensitive exposures</h2>
                  <button
                    type="button"
                    onClick={() => onNavigate('/product')}
                    className="font-mono text-mono-sm text-light-primary dark:text-accent hover:underline cursor-pointer"
                  >
                    Full search &amp; filter
                  </button>
                </div>
                <div className="divide-y divide-light-border dark:divide-dark-border">
                  {EXTENDED_FINDINGS.map((item) => {
                    const selected = item.id === activeAsset.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setSelectedAssetId(item.id)}
                        className={`w-full text-left px-5 py-4 flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                          selected
                            ? 'bg-light-primary/8 dark:bg-accent/8'
                            : 'hover:bg-light-surface-elevated/60 dark:hover:bg-dark-surface-elevated/50'
                        }`}
                      >
                        <div>
                          <div className="font-mono text-mono-sm text-light-on-surface dark:text-dark-on-surface">
                            {item.asset}
                          </div>
                          <div className="text-body-md text-light-muted dark:text-dark-muted">
                            {item.source} · {item.owner}
                          </div>
                        </div>
                        <span
                          className={`font-mono text-mono-sm px-2 py-0.5 rounded whitespace-nowrap ${
                            item.severity === 'High'
                              ? 'bg-danger/15 text-[#B42318] dark:text-danger'
                              : 'bg-warning/15 text-[#9E6306] dark:text-warning'
                          }`}
                        >
                          {item.exposureLabel}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Asset Detail Panel (Feature #47) */}
              <div className="lg:col-span-6 rounded-[14px] bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border p-6 space-y-5">
                <div className="flex items-center justify-between gap-2 pb-4 border-b border-light-border dark:border-dark-border">
                  <div>
                    <p className="font-mono text-mono-sm text-light-primary dark:text-accent">
                      Asset Detail View (Feature #47)
                    </p>
                    <h3 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface break-all">
                      {activeAsset.asset}
                    </h3>
                  </div>
                  <span className="font-mono text-mono-sm text-light-muted dark:text-dark-muted">
                    {activeAsset.detectedAt}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3 text-body-md">
                  <div className="p-3 rounded bg-light-surface-elevated dark:bg-dark-surface-elevated">
                    <div className="font-mono text-mono-sm text-light-muted dark:text-dark-muted">Location</div>
                    <div>{activeAsset.scopeDetail}</div>
                  </div>
                  <div className="p-3 rounded bg-light-surface-elevated dark:bg-dark-surface-elevated">
                    <div className="font-mono text-mono-sm text-light-muted dark:text-dark-muted">Owner</div>
                    <div className="font-mono">{activeAsset.owner} ({activeAsset.ownerChannel})</div>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="font-mono text-mono-sm text-light-muted dark:text-dark-muted">
                    Labels &amp; permissions history
                  </div>
                  <div className="p-3 rounded bg-light-background dark:bg-dark-background border border-light-border dark:border-dark-border font-mono text-mono-sm">
                    {activeAsset.matchedRule}
                  </div>
                  <ul className="space-y-1.5 text-body-md text-light-muted dark:text-dark-muted">
                    {activeAsset.reasons.map((r, i) => (
                      <li key={i}>
                        • {r.text}
                        {r.highlight && (
                          <strong className="text-light-on-surface dark:text-dark-on-surface">
                            {r.highlight}
                          </strong>
                        )}
                        {r.suffix}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => onNavigate('/track')}
                    className="min-h-[40px] px-4 py-2 rounded border border-light-border dark:border-dark-border font-label text-label-md hover:bg-light-surface-elevated dark:hover:bg-dark-surface-elevated cursor-pointer"
                  >
                    View copies &amp; lineage graph
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('/protect')}
                    className="min-h-[40px] px-4 py-2 rounded bg-accent text-on-accent font-label text-label-md font-semibold hover:opacity-90 cursor-pointer"
                  >
                    Investigate &amp; remediate
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: ONBOARDING FLOW (<10 MIN) */}
        {activeTab === 'onboarding' && (
          <div className="rounded-[14px] bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border p-7 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-light-border dark:border-dark-border">
              <div>
                <p className="font-mono text-mono-sm text-light-primary dark:text-accent">
                  Feature #45 · First results in under 10 minutes
                </p>
                <h2 className="font-headline text-headline-md">
                  Connect, pick scope, run first read-only scan
                </h2>
              </div>
              <div className="flex items-center gap-2 font-mono text-mono-sm">
                {[1, 2, 3].map((step) => (
                  <button
                    key={step}
                    type="button"
                    onClick={() => setOnboardStep(step as 1 | 2 | 3)}
                    className={`px-3 py-1 rounded border cursor-pointer ${
                      onboardStep === step
                        ? 'border-light-primary dark:border-accent text-light-primary dark:text-accent bg-accent/10'
                        : 'border-light-border dark:border-dark-border text-light-muted dark:text-dark-muted'
                    }`}
                  >
                    Step {step}
                  </button>
                ))}
              </div>
            </div>

            {onboardStep === 1 && (
              <div className="space-y-5">
                <h3 className="font-title text-title-md">
                  1. Connect read-only cloud &amp; SaaS connectors
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { name: 'Google Workspace', detail: 'Read-only OAuth (Drive & Gmail metadata)' },
                    { name: 'AWS S3', detail: 'Read-only IAM Role with External ID' },
                    { name: 'Slack', detail: 'Read-only Bot Token (channels:history)' },
                    { name: 'GitHub', detail: 'Read-only GitHub App for selected repos' },
                  ].map((src) => {
                    const checked = selectedSources.includes(src.name);
                    return (
                      <label
                        key={src.name}
                        className={`flex items-start gap-3 p-4 rounded-lg border cursor-pointer ${
                          checked
                            ? 'border-light-primary dark:border-accent bg-light-primary/6 dark:bg-accent/6'
                            : 'border-light-border dark:border-dark-border'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleSource(src.name)}
                          className="w-4 h-4 mt-1 accent-light-primary dark:accent-accent"
                        />
                        <div>
                          <div className="font-title text-title-md">{src.name}</div>
                          <div className="text-body-md text-light-muted dark:text-dark-muted">
                            {src.detail}
                          </div>
                        </div>
                      </label>
                    );
                  })}
                </div>
                <button
                  type="button"
                  onClick={() => setOnboardStep(2)}
                  className="min-h-[44px] px-6 py-2.5 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-md font-semibold cursor-pointer"
                >
                  Continue to Scope Picker →
                </button>
              </div>
            )}

            {onboardStep === 2 && (
              <div className="space-y-5">
                <h3 className="font-title text-title-md">
                  2. Choose folders, buckets &amp; drives (everything else is ignored)
                </h3>
                <p className="text-body-md text-light-muted dark:text-dark-muted">
                  Selected connectors: {selectedSources.join(', ') || 'None'}. Only explicit
                  allow-listed paths are scanned inside your VPC.
                </p>
                <div className="p-4 rounded-lg bg-light-surface-elevated dark:bg-dark-surface-elevated font-mono text-mono-sm space-y-1.5">
                  <div>✓ include: Shared Drive / Finance Operations</div>
                  <div>✓ include: s3://prod-invoices-backup</div>
                  <div>× ignore:  Shared Drive / Public Brand Assets</div>
                  <div>× ignore:  Private employee DMs &amp; personal drives</div>
                </div>
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => setOnboardStep(1)}
                    className="min-h-[44px] px-4 py-2 rounded border border-light-border dark:border-dark-border font-label text-label-md cursor-pointer"
                  >
                    Back
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setScanComplete(true);
                      setOnboardStep(3);
                    }}
                    className="min-h-[44px] px-6 py-2.5 rounded bg-accent text-on-accent font-label text-label-md font-semibold cursor-pointer"
                  >
                    Start initial read-only scan →
                  </button>
                </div>
              </div>
            )}

            {onboardStep === 3 && (
              <div className="space-y-5">
                <div className="inline-flex items-center gap-2 font-mono text-mono-sm text-light-primary dark:text-accent">
                  <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                  <span>{scanComplete ? 'Initial scan finished in 4m 18s' : 'Ready to inspect results'}</span>
                </div>
                <h3 className="font-headline text-headline-md">
                  Discovered 6 high-priority exposures across {selectedSources.length} connected stores.
                </h3>
                <p className="text-body-md text-light-muted dark:text-dark-muted">
                  Story alerts and lineage graphs are ready for review. Every remediation
                  requires explicit approval before touching permissions.
                </p>
                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => setActiveTab('dashboard')}
                    className="min-h-[44px] px-5 py-2.5 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-md font-semibold cursor-pointer"
                  >
                    Open Dashboard
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('/protect')}
                    className="min-h-[44px] px-5 py-2.5 rounded border border-light-border dark:border-dark-border font-label text-label-md cursor-pointer"
                  >
                    Review Story Alerts
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 3: COMPLIANCE REPORTS, REST API, SIEM & TICKETING */}
        {activeTab === 'integrations' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {COMPLIANCE_FRAMEWORKS.map((fw) => (
                <div
                  key={fw.id}
                  className="rounded-[14px] bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border p-5 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-title text-title-md">{fw.name}</span>
                      <span className="font-mono text-mono-sm text-light-primary dark:text-accent">
                        {fw.readiness}
                      </span>
                    </div>
                    <div className="font-mono text-mono-sm text-light-muted dark:text-dark-muted">
                      {fw.controlsCovered}
                    </div>
                    <p className="text-body-md text-light-muted dark:text-dark-muted">
                      {fw.summary}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      downloadEvidenceBundle([EXTENDED_FINDINGS[0].id], EXTENDED_FINDINGS);
                      setReportNotice(`${fw.name} evidence bundle exported.`);
                    }}
                    className="inline-flex items-center justify-center gap-1.5 min-h-[40px] px-3 py-2 rounded border border-light-border dark:border-dark-border font-label text-label-md hover:bg-light-surface-elevated dark:hover:bg-dark-surface-elevated cursor-pointer"
                  >
                    <Download className="w-4 h-4" aria-hidden="true" />
                    <span>Export report</span>
                  </button>
                </div>
              ))}
            </div>

            {reportNotice && (
              <p className="font-mono text-mono-sm text-light-primary dark:text-accent">
                ✓ {reportNotice}
              </p>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="rounded-[14px] bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border p-6 space-y-4">
                <div className="flex items-center gap-2 font-title text-title-md">
                  <Terminal className="w-5 h-5 text-light-primary dark:text-accent" aria-hidden="true" />
                  <span>Public REST API &amp; Webhooks (P2)</span>
                </div>
                <div className="p-3 rounded bg-light-background dark:bg-dark-background border border-light-border dark:border-dark-border font-mono text-mono-sm break-all">
                  GET /v1/findings?severity=critical<br />
                  Authorization: Bearer sec_live_99a1...4f02
                </div>
                <p className="text-body-md text-light-muted dark:text-dark-muted">
                  Signed HMAC-SHA256 webhook payloads on new story alerts and remediations.
                </p>
              </div>

              <div className="rounded-[14px] bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border p-6 space-y-4">
                <div className="flex items-center gap-2 font-title text-title-md">
                  <Activity className="w-5 h-5 text-light-primary dark:text-accent" aria-hidden="true" />
                  <span>SIEM Integrations (P2)</span>
                </div>
                <div className="space-y-2.5">
                  {['Splunk HEC', 'Microsoft Sentinel', 'Datadog Logs'].map((siem) => (
                    <label key={siem} className="flex items-center justify-between text-body-md cursor-pointer">
                      <span>{siem}</span>
                      <input
                        type="checkbox"
                        checked={connectedSiems.includes(siem)}
                        onChange={() => toggleItem(siem, setConnectedSiems)}
                        className="w-4 h-4 accent-light-primary dark:accent-accent"
                      />
                    </label>
                  ))}
                </div>
              </div>

              <div className="rounded-[14px] bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border p-6 space-y-4">
                <div className="flex items-center gap-2 font-title text-title-md">
                  <Server className="w-5 h-5 text-light-primary dark:text-accent" aria-hidden="true" />
                  <span>Ticketing Integrations (P2–P3)</span>
                </div>
                <div className="space-y-2.5">
                  {['Jira Cloud', 'ServiceNow ITSM'].map((tkt) => (
                    <label key={tkt} className="flex items-center justify-between text-body-md cursor-pointer">
                      <span>{tkt}</span>
                      <input
                        type="checkbox"
                        checked={connectedTickets.includes(tkt)}
                        onChange={() => toggleItem(tkt, setConnectedTickets)}
                        className="w-4 h-4 accent-light-primary dark:accent-accent"
                      />
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: PLATFORM & SECURITY GOVERNANCE */}
        {activeTab === 'governance' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="rounded-[14px] bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border p-6 space-y-4">
                <div className="flex items-center gap-2 font-title text-title-md">
                  <Key className="w-5 h-5 text-light-primary dark:text-accent" aria-hidden="true" />
                  <span>RBAC &amp; Multi-Tenancy (Features 56–57)</span>
                </div>
                <p className="text-body-md text-light-muted dark:text-dark-muted">
                  Postgres Row-Level Security isolates tenant rows with per-tenant KMS keys.
                  Roles: Admin, Analyst, Read-only, Auditor.
                </p>
                <div className="grid grid-cols-2 gap-2 font-mono text-mono-sm">
                  {['Admin: Full policy + keys', 'Analyst: Triage + remediate', 'Read-only: View findings', 'Auditor: Immutable logs'].map((r) => (
                    <div key={r} className="p-2.5 rounded bg-light-surface-elevated dark:bg-dark-surface-elevated">
                      {r}
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-[14px] bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border p-6 space-y-4">
                <div className="flex items-center gap-2 font-title text-title-md">
                  <Lock className="w-5 h-5 text-light-primary dark:text-accent" aria-hidden="true" />
                  <span>Retention, Residency &amp; Support Access (Features 62, 64, 68)</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <label className="flex flex-col gap-1">
                    <span className="font-mono text-mono-sm text-light-muted dark:text-dark-muted">
                      Metadata retention
                    </span>
                    <select
                      value={retentionDays}
                      onChange={(e) => setRetentionDays(e.target.value)}
                      className="min-h-[40px] rounded bg-light-background dark:bg-dark-background border border-light-border dark:border-dark-border px-3 text-body-md"
                    >
                      <option value="90">90 days</option>
                      <option value="365">365 days</option>
                      <option value="730">730 days (SOC 2)</option>
                    </select>
                  </label>
                  <label className="flex flex-col gap-1">
                    <span className="font-mono text-mono-sm text-light-muted dark:text-dark-muted">
                      Data residency (P3)
                    </span>
                    <select
                      value={residency}
                      onChange={(e) => setResidency(e.target.value)}
                      className="min-h-[40px] rounded bg-light-background dark:bg-dark-background border border-light-border dark:border-dark-border px-3 text-body-md"
                    >
                      <option value="us-east-1 (US)">us-east-1 (US)</option>
                      <option value="eu-central-1 (Frankfurt)">eu-central-1 (Frankfurt)</option>
                      <option value="ap-south-1 (Mumbai)">ap-south-1 (Mumbai)</option>
                    </select>
                  </label>
                </div>
                <label className="flex items-center justify-between gap-2 pt-2 text-body-md cursor-pointer">
                  <span>Consent-based time-limited support access (Feature #64)</span>
                  <input
                    type="checkbox"
                    checked={supportConsent}
                    onChange={() => setSupportConsent((v) => !v)}
                    className="w-4 h-4 accent-light-primary dark:accent-accent"
                  />
                </label>
              </div>
            </div>

            {/* Immutable Audit Log (Feature #58) */}
            <div className="rounded-[14px] bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border p-6 space-y-4">
              <div className="flex items-center gap-2 font-title text-title-md">
                <ShieldCheck className="w-5 h-5 text-light-primary dark:text-accent" aria-hidden="true" />
                <span>Immutable Audit Log (Feature #58)</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse font-mono text-mono-sm">
                  <thead>
                    <tr className="border-b border-light-border dark:border-dark-border text-light-muted dark:text-dark-muted">
                      <th className="py-2 pr-4">Timestamp</th>
                      <th className="py-2 px-4">Actor</th>
                      <th className="py-2 px-4">Action</th>
                      <th className="py-2 pl-4">Target / Integrity Hash</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-light-border dark:divide-dark-border">
                    {[
                      { ts: '2026-12-08 18:10:04 UTC', actor: session.email, action: 'AUTH_SESSION_ESTABLISHED', hash: 'sha256:88fa1c...02d1' },
                      { ts: '2026-12-08 17:42:19 UTC', actor: 'system/scanner-worker', action: 'SCOPE_SCAN_COMPLETED', hash: 'sha256:4b120e...9a77' },
                      { ts: '2026-12-08 16:05:51 UTC', actor: '@priya', action: 'REMEDIATION_APPROVED', hash: 'sha256:c719da...3e14' },
                    ].map((row) => (
                      <tr key={row.hash}>
                        <td className="py-2.5 pr-4 whitespace-nowrap">{row.ts}</td>
                        <td className="py-2.5 px-4 whitespace-nowrap">{row.actor}</td>
                        <td className="py-2.5 px-4 text-light-primary dark:text-accent whitespace-nowrap">{row.action}</td>
                        <td className="py-2.5 pl-4 text-light-muted dark:text-dark-muted whitespace-nowrap">{row.hash}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Product Experience Checklist */}
        <section className="rounded-[14px] bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border p-7 space-y-4">
          <h2 className="font-title text-title-md">Product Experience Capabilities (45–54)</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {PRODUCT_FEATURES.map((f) => (
              <div
                key={f.id}
                className="flex items-start justify-between gap-3 p-3 rounded bg-light-surface-elevated/60 dark:bg-dark-surface-elevated/60 border border-light-border dark:border-dark-border"
              >
                <span className="text-body-md">
                  <span className="font-mono text-mono-sm text-light-muted dark:text-dark-muted mr-2">
                    #{f.id}
                  </span>
                  {f.title}
                </span>
                <span className="font-mono text-mono-sm px-2 py-0.5 rounded bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border shrink-0">
                  {f.priority}
                </span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
