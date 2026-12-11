import React from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Database,
  FileText,
  FolderCheck,
  RefreshCw,
  ScanText,
  Webhook,
} from 'lucide-react';
import { RoutePath } from '../data/secureliData';
import { ALL_FEATURES, READ_CONNECTORS } from '../data/secureliSpecData';

interface ReadPageProps {
  onNavigate: (path: RoutePath, hash?: string) => void;
  embedded?: boolean;
}

const READ_FEATURES = ALL_FEATURES.filter((f) => f.category === 'READ');

export function ReadPage({ onNavigate, embedded = false }: ReadPageProps) {
  const [selectedConnectorId, setSelectedConnectorId] = React.useState(READ_CONNECTORS[0].id);
  const [includedScopes, setIncludedScopes] = React.useState<Record<string, boolean>>(() => {
    const init: Record<string, boolean> = {};
    READ_CONNECTORS.forEach((conn) => {
      conn.scopes.forEach((sc) => {
        init[sc.id] = sc.defaultIncluded;
      });
    });
    return init;
  });
  const [lastTriggeredScan, setLastTriggeredScan] = React.useState<string | null>(null);

  const activeConnector =
    READ_CONNECTORS.find((c) => c.id === selectedConnectorId) || READ_CONNECTORS[0];

  const toggleScope = (scopeId: string) => {
    setIncludedScopes((prev) => ({ ...prev, [scopeId]: !prev[scopeId] }));
  };

  const includedCount = activeConnector.scopes.filter((s) => includedScopes[s.id]).length;

  return (
    <div className={embedded ? '' : 'py-16 sm:py-20'}>
      <div className={embedded ? 'space-y-12' : 'max-w-[1200px] mx-auto px-6 sm:px-8 space-y-14'}>
        {/* Header */}
        <div className="flex flex-wrap items-end justify-between gap-6 pb-8 border-b border-light-border dark:border-dark-border">
          <div className="max-w-3xl space-y-3">
            <p className="font-mono text-mono-sm text-light-primary dark:text-accent">
              Stage 01 · READ (Features 1–10)
            </p>
            <h1 className="font-display text-headline-lg text-light-on-background dark:text-dark-on-background text-balance">
              Reads your chosen data safely—read-only access, nothing else touched.
            </h1>
            <p className="text-body-lg text-light-muted dark:text-dark-muted">
              A unified connector framework with selective scope picking, file-to-text
              extraction, OCR for scanned documents, webhook change detection, and
              resumable rate-limited scans.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/understand')}
            className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-md font-semibold hover:opacity-90 whitespace-nowrap cursor-pointer"
          >
            <span>Next: 02 Understand</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Interactive Connector & Selective Scope Picker */}
        <section className="space-y-6">
          <div className="space-y-1">
            <h2 className="font-headline text-headline-md text-light-on-background dark:text-dark-on-background">
              Interactive Connector Framework &amp; Selective Scope Picker
            </h2>
            <p className="text-body-md text-light-muted dark:text-dark-muted">
              Select a connector to inspect its read-only IAM/OAuth configuration and toggle
              which folders, buckets, or channels Secureli reads (the rest are ignored).
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5 space-y-3">
              {READ_CONNECTORS.map((conn) => {
                const active = conn.id === activeConnector.id;
                return (
                  <button
                    key={conn.id}
                    type="button"
                    onClick={() => setSelectedConnectorId(conn.id)}
                    className={`w-full text-left rounded-[14px] p-5 border transition-colors cursor-pointer ${
                      active
                        ? 'bg-light-surface dark:bg-dark-surface border-light-primary dark:border-accent'
                        : 'bg-light-surface dark:bg-dark-surface border-light-border dark:border-dark-border hover:bg-light-surface-elevated/60 dark:hover:bg-dark-surface-elevated/50'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                        {conn.name}
                      </span>
                      <span className="font-mono text-mono-sm px-2 py-0.5 rounded bg-accent/15 text-light-primary dark:text-accent">
                        {conn.phase} · {conn.status}
                      </span>
                    </div>
                    <p className="font-mono text-mono-sm text-light-muted dark:text-dark-muted">
                      {conn.authMode}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-7 rounded-[14px] bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border p-6 sm:p-7 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-light-border dark:border-dark-border">
                <div>
                  <p className="font-mono text-mono-sm text-light-primary dark:text-accent">
                    {activeConnector.authMode}
                  </p>
                  <h3 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                    {activeConnector.name} Scope Picker
                  </h3>
                </div>
                <span className="font-mono text-mono-sm text-light-muted dark:text-dark-muted">
                  {includedCount} of {activeConnector.scopes.length} in scope
                </span>
              </div>

              <div className="space-y-3">
                {activeConnector.scopes.map((scope) => {
                  const enabled = !!includedScopes[scope.id];
                  return (
                    <label
                      key={scope.id}
                      className={`flex items-center justify-between gap-4 p-4 rounded-lg border cursor-pointer transition-colors ${
                        enabled
                          ? 'bg-light-primary/6 dark:bg-accent/6 border-light-primary/40 dark:border-accent/40'
                          : 'bg-light-surface-elevated/50 dark:bg-dark-surface-elevated/50 border-light-border dark:border-dark-border opacity-75'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <input
                          type="checkbox"
                          checked={enabled}
                          onChange={() => toggleScope(scope.id)}
                          className="w-4 h-4 mt-1 accent-light-primary dark:accent-accent"
                        />
                        <div>
                          <div className="font-mono text-mono-sm text-light-on-surface dark:text-dark-on-surface">
                            {scope.label}
                          </div>
                          <div className="text-body-md text-light-muted dark:text-dark-muted">
                            {scope.kind} · {scope.objects}
                          </div>
                        </div>
                      </div>
                      <span
                        className={`font-mono text-mono-sm px-2 py-0.5 rounded whitespace-nowrap ${
                          enabled
                            ? 'text-light-primary dark:text-accent bg-accent/15'
                            : 'text-light-muted dark:text-dark-muted bg-light-surface dark:bg-dark-surface'
                        }`}
                      >
                        {enabled ? 'In scope' : 'Ignored'}
                      </span>
                    </label>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-light-border dark:border-dark-border">
                <div className="p-3.5 rounded bg-light-surface-elevated dark:bg-dark-surface-elevated">
                  <div className="flex items-center gap-2 font-mono text-mono-sm text-light-primary dark:text-accent mb-1">
                    <Webhook className="w-4 h-4" aria-hidden="true" />
                    <span>Change detection</span>
                  </div>
                  <p className="text-body-md text-light-muted dark:text-dark-muted">
                    {activeConnector.syncMethod}
                  </p>
                </div>
                <div className="p-3.5 rounded bg-light-surface-elevated dark:bg-dark-surface-elevated">
                  <div className="flex items-center gap-2 font-mono text-mono-sm text-light-primary dark:text-accent mb-1">
                    <RefreshCw className="w-4 h-4" aria-hidden="true" />
                    <span>Rate limits &amp; checkpoints</span>
                  </div>
                  <p className="text-body-md text-light-muted dark:text-dark-muted">
                    {activeConnector.rateLimit}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() =>
                    setLastTriggeredScan(
                      `${activeConnector.name} (${includedCount} scopes) checkpoint resumed at ${new Date().toLocaleTimeString()}`
                    )
                  }
                  className="min-h-[44px] px-5 py-2.5 rounded bg-accent text-on-accent font-label text-label-md font-semibold hover:opacity-90 cursor-pointer"
                >
                  Run resumable read-only scan
                </button>
                {lastTriggeredScan && (
                  <span className="font-mono text-mono-sm text-light-primary dark:text-accent">
                    ✓ {lastTriggeredScan}
                  </span>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Extraction & OCR + Connector Roadmap */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="rounded-[14px] bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border p-6 space-y-3">
            <FileText className="w-5 h-5 text-light-primary dark:text-accent" aria-hidden="true" />
            <h3 className="font-title text-title-md">File-to-text extraction (P1)</h3>
            <p className="text-body-md text-light-muted dark:text-dark-muted">
              Normalizes PDF, DOCX, XLSX, CSV, application logs, and email threads inside
              your isolated data plane before classification.
            </p>
          </div>
          <div className="rounded-[14px] bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border p-6 space-y-3">
            <ScanText className="w-5 h-5 text-light-primary dark:text-accent" aria-hidden="true" />
            <h3 className="font-title text-title-md">OCR for images &amp; scans (P2)</h3>
            <p className="text-body-md text-light-muted dark:text-dark-muted">
              Extracts sensitive IDs, tax forms, and medical records embedded inside PNG/JPG
              screenshots and scanned PDF documents.
            </p>
          </div>
          <div className="rounded-[14px] bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border p-6 space-y-3">
            <Database className="w-5 h-5 text-light-primary dark:text-accent" aria-hidden="true" />
            <h3 className="font-title text-title-md">Warehouses &amp; Databases (P2–P3)</h3>
            <p className="text-body-md text-light-muted dark:text-dark-muted">
              Extends the common connector interface to Snowflake, Databricks, and
              relational schemas using bounded read-only sampling.
            </p>
          </div>
        </section>

        {/* Feature Checklist 1-10 */}
        <section className="rounded-[14px] bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border p-7 space-y-5">
          <div className="flex items-center gap-2.5">
            <FolderCheck className="w-5 h-5 text-light-primary dark:text-accent" aria-hidden="true" />
            <h2 className="font-headline text-headline-md">All READ capabilities (1–10)</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {READ_FEATURES.map((f) => (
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
