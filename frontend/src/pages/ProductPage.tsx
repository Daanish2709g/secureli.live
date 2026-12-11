import React from 'react';
import {
  AlertTriangle,
  CheckCheck,
  CheckCircle2,
  Download,
  IdCard,
  Search,
  User,
} from 'lucide-react';
import {
  ConnectorSource,
  EXTENDED_FINDINGS,
  RoutePath,
  downloadEvidenceBundle,
} from '../data/secureliData';

interface ProductPageProps {
  onNavigate: (path: RoutePath, hash?: string) => void;
  embedded?: boolean;
}

type SourceFilter = 'All' | ConnectorSource;

export function ProductPage({ onNavigate, embedded = false }: ProductPageProps) {
  const [sourceFilter, setSourceFilter] = React.useState<SourceFilter>('All');
  const [query, setQuery] = React.useState('');
  const [selectedId, setSelectedId] = React.useState<string>(
    EXTENDED_FINDINGS[0].id
  );
  const [queuedIds, setQueuedIds] = React.useState<string[]>([]);
  const [falsePositiveIds, setFalsePositiveIds] = React.useState<string[]>([]);

  const filtered = EXTENDED_FINDINGS.filter((item) => {
    const matchesSource =
      sourceFilter === 'All' || item.source === sourceFilter;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      item.asset.toLowerCase().includes(q) ||
      item.owner.toLowerCase().includes(q) ||
      item.exposureLabel.toLowerCase().includes(q);
    return matchesSource && matchesQuery;
  });

  const activeFinding =
    filtered.find((f) => f.id === selectedId) || filtered[0] || null;

  const toggleQueueFix = (id: string) => {
    setQueuedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const toggleFalsePositive = (id: string) => {
    setFalsePositiveIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  return (
    <div className={embedded ? '' : 'py-16 sm:py-20'}>
      <div className={embedded ? 'space-y-10' : 'max-w-[1200px] mx-auto px-6 sm:px-8 space-y-12'}>
        <div className="flex flex-wrap items-end justify-between gap-6 pb-8 border-b border-light-border dark:border-dark-border">
          <div className="max-w-2xl space-y-3">
            <p className="font-mono text-mono-sm text-light-primary dark:text-accent">
              Product explorer
            </p>
            <h1 className="font-display text-headline-lg text-light-on-background dark:text-dark-on-background text-balance">
              Inspect findings across Drive, S3, Slack, and GitHub.
            </h1>
            <p className="text-body-lg text-light-muted dark:text-dark-muted">
              Filter live sample detections, review the exact signal behind each
              flag, and queue owner notifications in one click.
            </p>
          </div>
          <button
            type="button"
            onClick={() => downloadEvidenceBundle(queuedIds, EXTENDED_FINDINGS)}
            className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border font-label text-label-md text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-elevated dark:hover:bg-dark-surface-elevated transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            <span>Export evidence bundle</span>
          </button>
        </div>

        {/* Filter bar */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-1 p-1 bg-light-surface-elevated dark:bg-dark-surface-elevated border border-light-border dark:border-dark-border rounded-lg">
            {(
              ['All', 'Google Drive', 'AWS S3', 'Slack', 'GitHub'] as SourceFilter[]
            ).map((src) => {
              const active = sourceFilter === src;
              return (
                <button
                  key={src}
                  type="button"
                  onClick={() => setSourceFilter(src)}
                  className={`px-3 py-1.5 text-label-md rounded transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface font-semibold'
                      : 'text-light-muted dark:text-dark-muted hover:text-light-on-surface dark:hover:text-dark-on-surface'
                  }`}
                >
                  {src}
                </button>
              );
            })}
          </div>

          <label className="relative w-full sm:w-72">
            <Search
              className="w-4 h-4 text-light-muted dark:text-dark-muted absolute left-3.5 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search asset, owner, exposure..."
              aria-label="Search findings"
              className="w-full min-h-[44px] pl-10 pr-3.5 rounded bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border text-body-md text-light-on-background dark:text-dark-on-background placeholder:text-light-muted/60 dark:placeholder:text-dark-muted/60 focus:outline-none focus:ring-2 focus:ring-light-primary dark:focus:ring-accent"
            />
          </label>
        </div>

        {/* Interactive Explorer */}
        <div className="rounded-[14px] bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border overflow-hidden">
          {filtered.length === 0 ? (
            <div className="p-12 text-center space-y-3">
              <p className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                No findings match your current filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSourceFilter('All');
                  setQuery('');
                }}
                className="min-h-[40px] px-4 py-2 rounded border border-light-border dark:border-dark-border font-label text-label-md hover:bg-light-surface-elevated dark:hover:bg-dark-surface-elevated cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-7 border-b lg:border-b-0 lg:border-r border-light-border dark:border-dark-border overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-light-border dark:border-dark-border text-light-muted dark:text-dark-muted font-label text-label-md">
                      <th scope="col" className="px-5 py-3">
                        Asset
                      </th>
                      <th scope="col" className="px-4 py-3">
                        Source
                      </th>
                      <th scope="col" className="px-4 py-3">
                        Status
                      </th>
                      <th scope="col" className="px-4 py-3">
                        Owner
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-light-border dark:divide-dark-border text-body-md">
                    {filtered.map((item) => {
                      const isSelected = activeFinding?.id === item.id;
                      const isQueued = queuedIds.includes(item.id);
                      const isSuppressed = falsePositiveIds.includes(item.id);
                      return (
                        <tr
                          key={item.id}
                          onClick={() => setSelectedId(item.id)}
                          className={`cursor-pointer transition-colors ${
                            isSelected
                              ? 'bg-light-primary/8 dark:bg-accent/5'
                              : 'hover:bg-light-surface-elevated/60 dark:hover:bg-dark-surface-elevated/50'
                          }`}
                        >
                          <td className="px-5 py-3.5 font-mono text-mono-sm text-light-on-surface dark:text-dark-on-surface whitespace-nowrap">
                            {item.asset}
                          </td>
                          <td className="px-4 py-3.5 text-light-muted dark:text-dark-muted whitespace-nowrap">
                            {item.source}
                          </td>
                          <td className="px-4 py-3.5 whitespace-nowrap">
                            {isSuppressed ? (
                              <span className="font-mono text-mono-sm text-light-muted dark:text-dark-muted">
                                False positive
                              </span>
                            ) : isQueued ? (
                              <span className="font-mono text-mono-sm text-light-primary dark:text-accent">
                                Fix queued
                              </span>
                            ) : (
                              <span
                                className={`font-mono text-mono-sm px-2 py-0.5 rounded ${
                                  item.severity === 'High'
                                    ? 'text-[#B42318] dark:text-danger bg-danger/10'
                                    : 'text-[#9E6306] dark:text-warning bg-warning/10'
                                }`}
                              >
                                {item.exposureLabel}
                              </span>
                            )}
                          </td>
                          <td className="px-4 py-3.5 font-mono text-mono-sm text-light-muted dark:text-dark-muted whitespace-nowrap">
                            {item.owner}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {activeFinding && (
                <div className="lg:col-span-5 p-6 flex flex-col justify-between gap-6 bg-light-surface-elevated/40 dark:bg-dark-surface-elevated/40">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-mono-sm text-light-muted dark:text-dark-muted">
                        {activeFinding.scopeDetail}
                      </span>
                      <span className="font-mono text-mono-sm text-light-muted dark:text-dark-muted tabular-nums">
                        {activeFinding.detectedAt}
                      </span>
                    </div>
                    <h2 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface break-all">
                      {activeFinding.asset}
                    </h2>
                    <div className="p-3 rounded bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border font-mono text-mono-sm text-light-on-surface dark:text-dark-on-surface">
                      {activeFinding.matchedRule}
                    </div>
                    <ul className="space-y-2.5 text-body-md text-light-muted dark:text-dark-muted">
                      {activeFinding.reasons.map((reason, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          {reason.kind === 'warning' && (
                            <AlertTriangle
                              className="w-[18px] h-[18px] text-[#9E6306] dark:text-warning mt-0.5 shrink-0"
                              aria-hidden="true"
                            />
                          )}
                          {reason.kind === 'danger' && (
                            <IdCard
                              className="w-[18px] h-[18px] text-[#B42318] dark:text-danger mt-0.5 shrink-0"
                              aria-hidden="true"
                            />
                          )}
                          {reason.kind === 'owner' && (
                            <User
                              className="w-[18px] h-[18px] text-light-primary dark:text-accent mt-0.5 shrink-0"
                              aria-hidden="true"
                            />
                          )}
                          <span>
                            {reason.text}
                            {reason.highlight && (
                              <strong className="text-light-on-surface dark:text-dark-on-surface font-medium">
                                {reason.highlight}
                              </strong>
                            )}
                            {reason.suffix}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-light-border dark:border-dark-border flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => toggleFalsePositive(activeFinding.id)}
                      className="min-h-[40px] px-3 py-1.5 rounded border border-light-border dark:border-dark-border font-label text-label-md text-light-muted dark:text-dark-muted hover:text-light-on-surface dark:hover:text-dark-on-surface cursor-pointer"
                    >
                      {falsePositiveIds.includes(activeFinding.id)
                        ? 'Restore finding'
                        : 'Mark false positive'}
                    </button>

                    <button
                      type="button"
                      onClick={() => toggleQueueFix(activeFinding.id)}
                      className={`inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded font-label text-label-md font-semibold transition-opacity whitespace-nowrap cursor-pointer ${
                        queuedIds.includes(activeFinding.id)
                          ? 'bg-light-surface dark:bg-dark-surface border border-light-primary/40 dark:border-accent/40 text-light-primary dark:text-accent'
                          : 'bg-accent text-on-accent hover:opacity-90'
                      }`}
                    >
                      {queuedIds.includes(activeFinding.id) ? (
                        <>
                          <CheckCheck className="w-[18px] h-[18px]" aria-hidden="true" />
                          <span>Queued for {activeFinding.owner}</span>
                        </>
                      ) : (
                        <>
                          <CheckCircle2 className="w-[18px] h-[18px]" aria-hidden="true" />
                          <span>Approve fix</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        <div className="rounded-[14px] bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border p-8 flex flex-wrap items-center justify-between gap-6">
          <div className="space-y-1">
            <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
              Ready to run this against your own Drive, S3, Slack and GitHub?
            </h2>
            <p className="text-body-md text-light-muted dark:text-dark-muted">
              Early-access teams receive a free first scan and a 90-day pilot.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/auth')}
            className="min-h-[44px] px-6 py-2.5 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-md font-semibold hover:opacity-90 whitespace-nowrap cursor-pointer"
          >
            Try our AI security guard
          </button>
        </div>
      </div>
    </div>
  );
}
