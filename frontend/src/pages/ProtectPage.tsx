import React from 'react';
import {
  ArrowRight,
  Bell,
  Bot,
  CheckCheck,
  CheckCircle2,
  Clock,
  EyeOff,
  ShieldAlert,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import { RoutePath } from '../data/secureliData';
import { ALL_FEATURES, STORY_ALERTS, StoryAlert } from '../data/secureliSpecData';

interface ProtectPageProps {
  onNavigate: (path: RoutePath, hash?: string) => void;
  embedded?: boolean;
}

const PROTECT_FEATURES = ALL_FEATURES.filter((f) => f.category === 'PROTECT');

export function ProtectPage({ onNavigate, embedded = false }: ProtectPageProps) {
  const [alerts, setAlerts] = React.useState<StoryAlert[]>(STORY_ALERTS);
  const [selectedId, setSelectedId] = React.useState(STORY_ALERTS[0].id);
  const [autoPolicies, setAutoPolicies] = React.useState<Record<string, boolean>>({
    'public-link-revoke': false,
    'ai-oauth-clamp': true,
    'off-hours-quarantine': false,
  });

  const activeAlert = alerts.find((a) => a.id === selectedId) || alerts[0];

  const updateAlertStatus = (id: string, status: StoryAlert['status']) => {
    setAlerts((prev) => prev.map((a) => (a.id === id ? { ...a, status } : a)));
  };

  return (
    <div className={embedded ? '' : 'py-16 sm:py-20'}>
      <div className={embedded ? 'space-y-12' : 'max-w-[1200px] mx-auto px-6 sm:px-8 space-y-14'}>
        {/* Header */}
        <div className="flex flex-wrap items-end justify-between gap-6 pb-8 border-b border-light-border dark:border-dark-border">
          <div className="max-w-3xl space-y-3">
            <p className="font-mono text-mono-sm text-light-primary dark:text-accent">
              Stage 04 · PROTECT (Features 32–44)
            </p>
            <h1 className="font-display text-headline-lg text-light-on-background dark:text-dark-on-background text-balance">
              Explains every risk as a clear story—and fixes it in one click.
            </h1>
            <p className="text-body-lg text-light-muted dark:text-dark-muted">
              Turns policy triggers across humans, service accounts, and AI agents into
              actionable story alerts with full lineage, triage controls, and reversible
              one-click or opt-in auto-remediation.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/guard')}
            className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-md font-semibold hover:opacity-90 whitespace-nowrap cursor-pointer"
          >
            <span>Open AI Security Guard Console</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Interactive Story Alerts & Investigation View */}
        <section className="space-y-6">
          <div className="space-y-1">
            <h2 className="font-headline text-headline-md text-light-on-background dark:text-dark-on-background">
              Story Alerts &amp; One-Click Remediation (Features 34–38, 48)
            </h2>
            <p className="text-body-md text-light-muted dark:text-dark-muted">
              Who, what, when, where, lineage path, why it matters, and recommended fix—with
              instant triage and approval-gated remediation.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5 space-y-3">
              {alerts.map((alert) => {
                const isSelected = alert.id === activeAlert.id;
                return (
                  <button
                    key={alert.id}
                    type="button"
                    onClick={() => setSelectedId(alert.id)}
                    className={`w-full text-left rounded-[14px] p-5 border transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-light-surface dark:bg-dark-surface border-light-primary dark:border-accent'
                        : 'bg-light-surface dark:bg-dark-surface border-light-border dark:border-dark-border hover:bg-light-surface-elevated/60 dark:hover:bg-dark-surface-elevated/50'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span
                        className={`font-mono text-mono-sm px-2 py-0.5 rounded ${
                          alert.severity === 'Critical'
                            ? 'bg-danger/15 text-[#B42318] dark:text-danger'
                            : 'bg-warning/15 text-[#9E6306] dark:text-warning'
                        }`}
                      >
                        {alert.severity} · {alert.identityType}
                      </span>
                      <span className="font-mono text-mono-sm text-light-primary dark:text-accent">
                        {alert.status}
                      </span>
                    </div>
                    <div className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                      {alert.title}
                    </div>
                    <div className="font-mono text-mono-sm text-light-muted dark:text-dark-muted mt-1">
                      Assignee: {alert.assignee}
                    </div>
                  </button>
                );
              })}
            </div>

            {activeAlert && (
              <div className="lg:col-span-7 rounded-[14px] bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border p-6 sm:p-7 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-light-border dark:border-dark-border">
                  <div>
                    <p className="font-mono text-mono-sm text-light-primary dark:text-accent">
                      {activeAlert.ruleTriggered}
                    </p>
                    <h3 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                      {activeAlert.title}
                    </h3>
                  </div>
                  <span className="font-mono text-mono-sm px-2.5 py-1 rounded bg-light-surface-elevated dark:bg-dark-surface-elevated border border-light-border dark:border-dark-border">
                    Status: {activeAlert.status}
                  </span>
                </div>

                {/* Story breakdown */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-body-md">
                  <div className="p-3.5 rounded bg-light-surface-elevated/60 dark:bg-dark-surface-elevated/60">
                    <span className="font-mono text-mono-sm text-light-muted dark:text-dark-muted">Who</span>
                    <div className="text-light-on-surface dark:text-dark-on-surface">{activeAlert.who}</div>
                  </div>
                  <div className="p-3.5 rounded bg-light-surface-elevated/60 dark:bg-dark-surface-elevated/60">
                    <span className="font-mono text-mono-sm text-light-muted dark:text-dark-muted">When</span>
                    <div className="text-light-on-surface dark:text-dark-on-surface">{activeAlert.when}</div>
                  </div>
                  <div className="p-3.5 rounded bg-light-surface-elevated/60 dark:bg-dark-surface-elevated/60 sm:col-span-2">
                    <span className="font-mono text-mono-sm text-light-muted dark:text-dark-muted">What &amp; Where</span>
                    <div className="text-light-on-surface dark:text-dark-on-surface">
                      {activeAlert.what} — {activeAlert.where}
                    </div>
                  </div>
                  <div className="p-3.5 rounded bg-light-background dark:bg-dark-background border border-light-border dark:border-dark-border sm:col-span-2">
                    <span className="font-mono text-mono-sm text-light-primary dark:text-accent">Lineage path</span>
                    <div className="font-mono text-mono-sm text-light-on-surface dark:text-dark-on-surface mt-1">
                      {activeAlert.lineagePath}
                    </div>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <span className="font-mono text-mono-sm text-warning">Why it matters</span>
                  <p className="text-body-md text-light-muted dark:text-dark-muted">
                    {activeAlert.whyItMatters}
                  </p>
                </div>

                <div className="p-4 rounded-lg bg-light-primary/8 dark:bg-accent/8 border border-light-primary/30 dark:border-accent/30 space-y-1">
                  <span className="font-mono text-mono-sm text-light-primary dark:text-accent">
                    Recommended fix
                  </span>
                  <p className="text-body-md text-light-on-surface dark:text-dark-on-surface">
                    {activeAlert.recommendedFix}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-light-border dark:border-dark-border">
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => updateAlertStatus(activeAlert.id, 'Snoozed')}
                      className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-1.5 rounded border border-light-border dark:border-dark-border font-label text-label-md text-light-muted dark:text-dark-muted hover:text-light-on-surface dark:hover:text-dark-on-surface cursor-pointer"
                    >
                      <Clock className="w-4 h-4" aria-hidden="true" />
                      <span>Snooze 24h</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => updateAlertStatus(activeAlert.id, 'Suppressed')}
                      className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-1.5 rounded border border-light-border dark:border-dark-border font-label text-label-md text-light-muted dark:text-dark-muted hover:text-light-on-surface dark:hover:text-dark-on-surface cursor-pointer"
                    >
                      <EyeOff className="w-4 h-4" aria-hidden="true" />
                      <span>Suppress</span>
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      updateAlertStatus(
                        activeAlert.id,
                        activeAlert.status === 'Remediated' ? 'Open' : 'Remediated'
                      )
                    }
                    className={`inline-flex items-center gap-2 min-h-[44px] px-5 py-2 rounded font-label text-label-md font-semibold cursor-pointer ${
                      activeAlert.status === 'Remediated'
                        ? 'bg-light-surface-elevated dark:bg-dark-surface-elevated border border-light-primary dark:border-accent text-light-primary dark:text-accent'
                        : 'bg-accent text-on-accent hover:opacity-90'
                    }`}
                  >
                    {activeAlert.status === 'Remediated' ? (
                      <>
                        <CheckCheck className="w-4 h-4" aria-hidden="true" />
                        <span>Remediated (Undo)</span>
                      </>
                    ) : (
                      <>
                        <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                        <span>{activeAlert.remediationActionLabel}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Opt-in Auto-Remediation, Notification Routing & Identity / AI Agent Overreach */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="rounded-[14px] bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border p-6 space-y-4">
            <div className="flex items-center gap-2 font-title text-title-md">
              <Zap className="w-5 h-5 text-light-primary dark:text-accent" aria-hidden="true" />
              <span>Opt-in Auto-Remediation (P2)</span>
            </div>
            <p className="text-body-md text-light-muted dark:text-dark-muted">
              Enable logged, reversible auto-fixes per policy rule.
            </p>
            <div className="space-y-2.5">
              {[
                { id: 'public-link-revoke', label: 'Auto-revoke public PII links' },
                { id: 'ai-oauth-clamp', label: 'Clamp over-scoped AI OAuth tokens' },
                { id: 'off-hours-quarantine', label: 'Quarantine off-hours bulk dumps' },
              ].map((pol) => (
                <label key={pol.id} className="flex items-center justify-between gap-2 text-body-md cursor-pointer">
                  <span>{pol.label}</span>
                  <input
                    type="checkbox"
                    checked={!!autoPolicies[pol.id]}
                    onChange={() =>
                      setAutoPolicies((prev) => ({ ...prev, [pol.id]: !prev[pol.id] }))
                    }
                    className="w-4 h-4 accent-light-primary dark:accent-accent"
                  />
                </label>
              ))}
            </div>
          </div>

          <div className="rounded-[14px] bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border p-6 space-y-3">
            <div className="flex items-center gap-2 font-title text-title-md">
              <Bell className="w-5 h-5 text-light-primary dark:text-accent" aria-hidden="true" />
              <span>Notification Routing</span>
            </div>
            <p className="text-body-md text-light-muted dark:text-dark-muted">
              P1: Email &amp; Slack owner routing. P2: Microsoft Teams, custom signed
              webhooks, and PagerDuty escalation for critical exposures.
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              {['Slack (P1)', 'Email (P1)', 'MS Teams (P2)', 'Webhook (P2)', 'PagerDuty (P2)'].map((ch) => (
                <span
                  key={ch}
                  className="font-mono text-mono-sm px-2.5 py-1 rounded bg-light-surface-elevated dark:bg-dark-surface-elevated border border-light-border dark:border-dark-border"
                >
                  {ch}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-[14px] bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border p-6 space-y-3">
            <div className="flex items-center gap-2 font-title text-title-md">
              <Bot className="w-5 h-5 text-light-primary dark:text-accent" aria-hidden="true" />
              <span>Identity, Knowledge Graph &amp; AI Overreach</span>
            </div>
            <p className="text-body-md text-light-muted dark:text-dark-muted">
              Resolves humans, service accounts, and AI agents into a behavioral knowledge
              graph—detecting insider staging, AI agent overreach, and predictive risk (P2–P3).
            </p>
          </div>
        </section>

        {/* Feature Checklist 32-44 */}
        <section className="rounded-[14px] bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border p-7 space-y-5">
          <div className="flex items-center gap-2.5">
            <ShieldAlert className="w-5 h-5 text-light-primary dark:text-accent" aria-hidden="true" />
            <h2 className="font-headline text-headline-md">All PROTECT capabilities (32–44)</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {PROTECT_FEATURES.map((f) => (
              <div
                key={f.id}
                className="flex items-start justify-between gap-3 p-3.5 rounded bg-light-surface-elevated/60 dark:bg-dark-surface-elevated/60 border border-light-border dark:border-dark-border"
              >
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-light-primary dark:text-accent mt-1 shrink-0" aria-hidden="true" />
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
        </section>
      </div>
    </div>
  );
}
