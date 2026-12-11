import React from 'react';
import { Check, CheckCircle2, Lock, Server, ShieldCheck } from 'lucide-react';
import { RoutePath, TRUST_PILLARS } from '../data/secureliData';
import { ALL_FEATURES } from '../data/secureliSpecData';

const PLATFORM_SECURITY_FEATURES = ALL_FEATURES.filter(
  (f) => f.category === 'PLATFORM AND SECURITY FOUNDATION'
);

interface PageNavProps {
  onNavigate: (path: RoutePath, hash?: string) => void;
}

export function SecurityPage({ onNavigate }: PageNavProps) {
  return (
    <div className="py-16 sm:py-20">
      <div className="max-w-[1200px] mx-auto px-6 sm:px-8 space-y-14">
        <div className="max-w-3xl space-y-4">
          <p className="font-mono text-mono-sm text-light-primary dark:text-accent">
            Security architecture
          </p>
          <h1 className="font-display text-headline-lg text-light-on-background dark:text-dark-on-background text-balance">
            Built so your security and infra leads can sign off on day one.
          </h1>
          <p className="text-body-lg text-light-muted dark:text-dark-muted">
            secureli separates metadata indexing from content inspection and runs
            the scanner container inside your own cloud perimeter.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {TRUST_PILLARS.map((pillar) => (
            <div
              key={pillar.id}
              className="rounded-[14px] bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border p-8 space-y-3"
            >
              <div className="flex items-center gap-2.5 font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                <ShieldCheck
                  className="w-5 h-5 text-light-primary dark:text-accent shrink-0"
                  aria-hidden="true"
                />
                <span>{pillar.title}</span>
              </div>
              <p className="text-body-lg text-light-on-surface dark:text-dark-on-surface">
                {pillar.summary}
              </p>
              <p className="text-body-md text-light-muted dark:text-dark-muted">
                {pillar.technicalNote}
              </p>
            </div>
          ))}
        </div>

        <div className="rounded-[14px] bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border p-8 space-y-6">
          <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
            Data handling guarantees
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2 font-title text-title-md">
                <Server
                  className="w-5 h-5 text-light-primary dark:text-accent"
                  aria-hidden="true"
                />
                <span>In-VPC execution</span>
              </div>
              <p className="text-body-md text-light-muted dark:text-dark-muted">
                Deploy via Terraform or AWS CloudFormation in under 5 minutes.
                Raw files never leave your region.
              </p>
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-2 font-title text-title-md">
                <Lock
                  className="w-5 h-5 text-light-primary dark:text-accent"
                  aria-hidden="true"
                />
                <span>TLS 1.3 &amp; KMS</span>
              </div>
              <p className="text-body-md text-light-muted dark:text-dark-muted">
                Finding metadata is encrypted in transit and at rest with
                customer-managed KMS keys when requested.
              </p>
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-2 font-title text-title-md">
                <ShieldCheck
                  className="w-5 h-5 text-light-primary dark:text-accent"
                  aria-hidden="true"
                />
                <span>Explicit approval gates</span>
              </div>
              <p className="text-body-md text-light-muted dark:text-dark-muted">
                secureli never mutates permissions silently. Every fix requires
                an explicit owner or admin click.
              </p>
            </div>
          </div>
          <div className="pt-4 border-t border-light-border dark:border-dark-border flex flex-wrap justify-between gap-3">
            <button
              type="button"
              onClick={() => onNavigate('/features')}
              className="min-h-[44px] px-5 py-2.5 rounded border border-light-border dark:border-dark-border font-label text-label-md hover:bg-light-surface-elevated dark:hover:bg-dark-surface-elevated cursor-pointer"
            >
              Explore all 68 platform features
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/auth')}
              className="min-h-[44px] px-6 py-2.5 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-md font-semibold hover:opacity-90 cursor-pointer"
            >
              Try our AI security guard
            </button>
          </div>
        </div>

        <div className="rounded-[14px] bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border p-8 space-y-5">
          <div className="space-y-1">
            <p className="font-mono text-mono-sm text-light-primary dark:text-accent">
              Platform and Security Foundation (Features 55–68)
            </p>
            <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
              Tenant isolation, prompt-injection defense, and auditability from day one
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {PLATFORM_SECURITY_FEATURES.map((f) => (
              <div
                key={f.id}
                className="flex items-start justify-between gap-3 p-3.5 rounded bg-light-surface-elevated/60 dark:bg-dark-surface-elevated/60 border border-light-border dark:border-dark-border"
              >
                <div className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="w-4 h-4 text-light-primary dark:text-accent mt-1 shrink-0"
                    aria-hidden="true"
                  />
                  <span className="text-body-md text-light-on-surface dark:text-dark-on-surface">
                    <span className="font-mono text-mono-sm text-light-muted dark:text-dark-muted mr-2">
                      #{f.id}
                    </span>
                    {f.title}
                  </span>
                </div>
                <span className="font-mono text-mono-sm px-2 py-0.5 rounded bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border shrink-0">
                  {f.priority}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function PricingPage({ onNavigate }: PageNavProps) {
  const [annual, setAnnual] = React.useState(true);

  const tiers = [
    {
      name: 'Early-Access Pilot',
      price: '$0',
      period: '90-day pilot',
      description:
        'Full read-only scan across Google Drive, AWS S3, Slack and GitHub with guided remediation.',
      items: [
        'Free initial exposure audit',
        'All 4 core connectors included',
        'Slack owner notifications',
        '1 evidence export bundle (DPDP / SOC 2)',
      ],
      cta: 'Start 90-day pilot',
      highlighted: false,
    },
    {
      name: 'Growth Team',
      price: annual ? '$390' : '$490',
      period: 'per month · up to 150 seats',
      description:
        'Continuous monitoring, AI app permission governance, and unlimited compliance exports.',
      items: [
        'Continuous in-account scanning',
        'AI OAuth & token monitoring',
        'Custom regex & company naming rules',
        'Unlimited DPDP / SOC 2 / ISO 27001 bundles',
      ],
      cta: 'Lock early-access rate',
      highlighted: true,
    },
    {
      name: 'Scale',
      price: 'Custom',
      period: '200+ seats · multi-account',
      description:
        'Dedicated VPC deployment, customer-managed KMS keys, and multi-workspace Slack routing.',
      items: [
        'Multi-AWS account & multi-workspace',
        'Customer-managed encryption keys',
        'Dedicated onboarding engineer',
        'Custom retention & SIEM webhook sink',
      ],
      cta: 'Talk to founders',
      highlighted: false,
    },
  ];

  return (
    <div className="py-16 sm:py-20">
      <div className="max-w-[1200px] mx-auto px-6 sm:px-8 space-y-12">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <p className="font-mono text-mono-sm text-light-primary dark:text-accent">
              Published pricing
            </p>
            <h1 className="font-display text-headline-lg text-light-on-background dark:text-dark-on-background text-balance">
              Predictable pricing, free 90-day early-access pilot.
            </h1>
            <p className="text-body-lg text-light-muted dark:text-dark-muted">
              Start with a free scan of your existing stores before paying a
              cent.
            </p>
          </div>

          <div className="flex items-center gap-1 p-1 bg-light-surface-elevated dark:bg-dark-surface-elevated border border-light-border dark:border-dark-border rounded-lg">
            <button
              type="button"
              onClick={() => setAnnual(true)}
              className={`px-3 py-1.5 text-label-md rounded transition-colors cursor-pointer whitespace-nowrap ${
                annual
                  ? 'bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface font-semibold'
                  : 'text-light-muted dark:text-dark-muted'
              }`}
            >
              Annual billing (20% off)
            </button>
            <button
              type="button"
              onClick={() => setAnnual(false)}
              className={`px-3 py-1.5 text-label-md rounded transition-colors cursor-pointer whitespace-nowrap ${
                !annual
                  ? 'bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface font-semibold'
                  : 'text-light-muted dark:text-dark-muted'
              }`}
            >
              Monthly
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={`rounded-[14px] bg-light-surface dark:bg-dark-surface border p-8 flex flex-col justify-between gap-8 ${
                tier.highlighted
                  ? 'border-light-primary dark:border-accent'
                  : 'border-light-border dark:border-dark-border'
              }`}
            >
              <div className="space-y-4">
                <div className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                  {tier.name}
                </div>
                <div>
                  <div className="font-display text-headline-lg text-light-on-background dark:text-dark-on-background tabular-nums">
                    {tier.price}
                  </div>
                  <div className="font-mono text-mono-sm text-light-muted dark:text-dark-muted mt-1">
                    {tier.period}
                  </div>
                </div>
                <p className="text-body-md text-light-muted dark:text-dark-muted">
                  {tier.description}
                </p>
                <ul className="space-y-2.5 pt-2 border-t border-light-border dark:border-dark-border">
                  {tier.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-body-md text-light-on-surface dark:text-dark-on-surface"
                    >
                      <Check
                        className="w-4 h-4 text-light-primary dark:text-accent mt-1 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => onNavigate('/auth')}
                className={`min-h-[44px] w-full px-4 py-2.5 rounded font-label text-label-md font-semibold transition-opacity cursor-pointer ${
                  tier.highlighted
                    ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary hover:opacity-90'
                    : 'bg-light-surface-elevated dark:bg-dark-surface-elevated border border-light-border dark:border-dark-border text-light-on-surface dark:text-dark-on-surface hover:opacity-90'
                }`}
              >
                {tier.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function AboutPage({ onNavigate }: PageNavProps) {
  return (
    <div className="py-16 sm:py-20">
      <div className="max-w-[1200px] mx-auto px-6 sm:px-8 max-w-3xl space-y-8">
        <p className="font-mono text-mono-sm text-light-primary dark:text-accent">
          About secureli
        </p>
        <h1 className="font-display text-headline-lg text-light-on-background dark:text-dark-on-background text-balance">
          Data visibility built for teams without a dedicated security org.
        </h1>
        <p className="text-body-lg text-light-muted dark:text-dark-muted">
          Most data security platforms are built for Fortune 500 SOC teams with
          months to tune noisy alerts. Growing engineering and finance teams
          need the opposite: fast read-only visibility, plain-English reasons
          why something was flagged, and a clean handoff to the teammate who
          owns the file.
        </p>
        <div className="rounded-[14px] bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border p-8 space-y-4">
          <h2 className="font-title text-title-md">Our operating principles</h2>
          <ul className="space-y-3 text-body-md text-light-muted dark:text-dark-muted">
            <li>1. Explain every flag with human-readable evidence.</li>
            <li>2. Never extract customer file contents outside your cloud.</li>
            <li>3. Route fixes to asset owners in Slack instead of burying them in dashboards.</li>
          </ul>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('/auth')}
          className="min-h-[44px] px-6 py-2.5 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-md font-semibold hover:opacity-90 cursor-pointer"
        >
          Try our AI security guard
        </button>
      </div>
    </div>
  );
}

export function PrivacyPage() {
  return (
    <div className="py-16 sm:py-20">
      <div className="max-w-[1200px] mx-auto px-6 sm:px-8 max-w-3xl space-y-6">
        <p className="font-mono text-mono-sm text-light-primary dark:text-accent">
          Privacy notice · Effective 2026
        </p>
        <h1 className="font-display text-headline-lg text-light-on-background dark:text-dark-on-background">
          Privacy Policy
        </h1>
        <p className="text-body-md text-light-muted dark:text-dark-muted">
          secureli processes only the minimum workspace metadata required to
          identify exposed links, public buckets, and leaked credentials. File
          inspection happens inside your own cloud account via our read-only
          scanner image.
        </p>
        <div className="space-y-4 text-body-md text-light-muted dark:text-dark-muted">
          <h2 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
            Information we collect
          </h2>
          <p>
            When you request early access, we store your work email, name,
            company name, and team size solely to provision your pilot
            environment. We never sell or share customer metadata with third
            parties.
          </p>
          <h2 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
            Data deletion
          </h2>
          <p>
            You may revoke connector OAuth tokens or IAM roles at any time and
            request immediate deletion of all indexed finding metadata.
          </p>
        </div>
      </div>
    </div>
  );
}

export function TermsPage() {
  return (
    <div className="py-16 sm:py-20">
      <div className="max-w-[1200px] mx-auto px-6 sm:px-8 max-w-3xl space-y-6">
        <p className="font-mono text-mono-sm text-light-primary dark:text-accent">
          Legal · Effective 2026
        </p>
        <h1 className="font-display text-headline-lg text-light-on-background dark:text-dark-on-background">
          Terms of Service
        </h1>
        <p className="text-body-md text-light-muted dark:text-dark-muted">
          By participating in the secureli 90-day early-access pilot, your
          organization receives read-only scanning access and compliance
          evidence exports for authorized internal accounts only.
        </p>
        <div className="space-y-4 text-body-md text-light-muted dark:text-dark-muted">
          <h2 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
            Authorized environments
          </h2>
          <p>
            You represent that you have administrative authorization to connect
            the Google Drive, AWS S3, Slack, and GitHub workspaces scoped during
            onboarding.
          </p>
          <h2 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
            Compliance disclaimer
          </h2>
          <p>
            secureli provides visibility, remediation workflows, and audit
            evidence bundles to support DPDP, SOC 2, and ISO 27001 reviews, and
            does not constitute legal certification.
          </p>
        </div>
      </div>
    </div>
  );
}
