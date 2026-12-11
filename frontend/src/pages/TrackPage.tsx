import React from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Copy,
  Cpu,
  Fingerprint,
  GitBranch,
  GlobeLock,
  Monitor,
} from 'lucide-react';
import { RoutePath } from '../data/secureliData';
import { ALL_FEATURES, TRACKED_LINEAGE_ASSETS } from '../data/secureliSpecData';

interface TrackPageProps {
  onNavigate: (path: RoutePath, hash?: string) => void;
  embedded?: boolean;
}

const TRACK_FEATURES = ALL_FEATURES.filter((f) => f.category === 'TRACK');

export function TrackPage({ onNavigate, embedded = false }: TrackPageProps) {
  const [selectedAssetId, setSelectedAssetId] = React.useState(TRACKED_LINEAGE_ASSETS[0].id);
  const activeAsset =
    TRACKED_LINEAGE_ASSETS.find((a) => a.id === selectedAssetId) ||
    TRACKED_LINEAGE_ASSETS[0];

  return (
    <div className={embedded ? '' : 'py-16 sm:py-20'}>
      <div className={embedded ? 'space-y-12' : 'max-w-[1200px] mx-auto px-6 sm:px-8 space-y-14'}>
        {/* Header */}
        <div className="flex flex-wrap items-end justify-between gap-6 pb-8 border-b border-light-border dark:border-dark-border">
          <div className="max-w-3xl space-y-3">
            <p className="font-mono text-mono-sm text-light-primary dark:text-accent">
              Stage 03 · TRACK (Features 21–31)
            </p>
            <h1 className="font-display text-headline-lg text-light-on-background dark:text-dark-on-background text-balance">
              Tracks where sensitive data stays, where it copies, and who can reach it.
            </h1>
            <p className="text-body-lg text-light-muted dark:text-dark-muted">
              Combines exact hashes, SimHash, and embeddings with platform audit logs to
              map duplicates, transformations, stale files, and live lineage graphs.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/protect')}
            className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-md font-semibold hover:opacity-90 whitespace-nowrap cursor-pointer"
          >
            <span>Next: 04 Protect</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Interactive Lineage Graph & Fingerprinting */}
        <section className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="font-headline text-headline-md text-light-on-background dark:text-dark-on-background">
              Interactive Lineage Graph &amp; Copy Detection
            </h2>
            <div className="flex flex-wrap gap-2">
              {TRACKED_LINEAGE_ASSETS.map((asset) => (
                <button
                  key={asset.id}
                  type="button"
                  onClick={() => setSelectedAssetId(asset.id)}
                  className={`px-4 py-2 rounded font-mono text-mono-sm border transition-colors cursor-pointer ${
                    activeAsset.id === asset.id
                      ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary border-transparent font-semibold'
                      : 'bg-light-surface dark:bg-dark-surface border-light-border dark:border-dark-border text-light-muted dark:text-dark-muted'
                  }`}
                >
                  {asset.title}
                </button>
              ))}
            </div>
          </div>

          {/* Fingerprint & Summary Bar */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="rounded-[14px] bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border p-5 space-y-1">
              <div className="flex items-center gap-1.5 font-mono text-mono-sm text-light-primary dark:text-accent">
                <Fingerprint className="w-4 h-4" aria-hidden="true" />
                <span>Exact &amp; SimHash</span>
              </div>
              <div className="font-mono text-mono-sm text-light-on-surface dark:text-dark-on-surface break-all">
                {activeAsset.exactHash}
              </div>
              <div className="font-mono text-mono-sm text-light-muted dark:text-dark-muted break-all">
                {activeAsset.simHash}
              </div>
            </div>

            <div className="rounded-[14px] bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border p-5 space-y-1">
              <div className="flex items-center gap-1.5 font-mono text-mono-sm text-light-primary dark:text-accent">
                <Copy className="w-4 h-4" aria-hidden="true" />
                <span>Detected Copies</span>
              </div>
              <div className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface tabular-nums">
                {activeAsset.copiesCount} locations
              </div>
              <div className="text-body-md text-light-muted dark:text-dark-muted">
                Owner: {activeAsset.owner}
              </div>
            </div>

            <div className="rounded-[14px] bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border p-5 space-y-1">
              <div className="font-mono text-mono-sm text-warning">Exposure Map</div>
              <div className="text-body-md text-light-on-surface dark:text-dark-on-surface">
                {activeAsset.exposureSummary}
              </div>
            </div>

            <div className="rounded-[14px] bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border p-5 space-y-1">
              <div className="font-mono text-mono-sm text-light-muted dark:text-dark-muted">
                Stale &amp; Orphaned Report
              </div>
              <div className="text-body-md text-light-on-surface dark:text-dark-on-surface">
                {activeAsset.staleStatus}
              </div>
            </div>
          </div>

          {/* Visual Lineage Timeline / Graph */}
          <div className="rounded-[14px] bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border p-6 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                Source → Copies → Current Location (Audit Log Lineage)
              </h3>
              <span className="font-mono text-mono-sm text-light-muted dark:text-dark-muted">
                Includes actor, timestamp, transformation &amp; exposure tag
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {activeAsset.nodes.map((node, index) => (
                <div
                  key={node.id}
                  className="relative rounded-xl bg-light-surface-elevated/70 dark:bg-dark-surface-elevated/70 border border-light-border dark:border-dark-border p-5 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-mono-sm px-2 py-0.5 rounded bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border text-light-primary dark:text-accent">
                        0{index + 1} · {node.stage}
                      </span>
                      <span className="font-mono text-mono-sm text-light-muted dark:text-dark-muted">
                        {node.system}
                      </span>
                    </div>
                    <div className="font-mono text-mono-sm text-light-on-surface dark:text-dark-on-surface break-words">
                      {node.location}
                    </div>
                    <div className="text-body-md text-light-muted dark:text-dark-muted">
                      {node.transform}
                    </div>
                  </div>

                  <div className="space-y-2 pt-3 border-t border-light-border dark:border-dark-border font-mono text-mono-sm">
                    <div className="text-light-on-surface dark:text-dark-on-surface">
                      Actor: {node.actor}
                    </div>
                    <div className="text-light-muted dark:text-dark-muted">
                      {node.timestamp}
                    </div>
                    {node.riskTag && (
                      <div className="inline-block px-2 py-0.5 rounded bg-danger/15 text-[#B42318] dark:text-danger">
                        {node.riskTag}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Endpoint Agents & Egress Tracking Roadmap */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="rounded-[14px] bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border p-6 space-y-3">
            <Cpu className="w-5 h-5 text-light-primary dark:text-accent" aria-hidden="true" />
            <h3 className="font-title text-title-md">eBPF Linux endpoint agent (P2)</h3>
            <p className="text-body-md text-light-muted dark:text-dark-muted">
              Kernel-level file read, process lineage, and outbound socket telemetry on
              production servers without sidecar performance drag.
            </p>
          </div>
          <div className="rounded-[14px] bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border p-6 space-y-3">
            <Monitor className="w-5 h-5 text-light-primary dark:text-accent" aria-hidden="true" />
            <h3 className="font-title text-title-md">Windows &amp; macOS agents (P3)</h3>
            <p className="text-body-md text-light-muted dark:text-dark-muted">
              Tracks sensitive exports copied onto developer laptops, local repos, or
              removable storage before upload.
            </p>
          </div>
          <div className="rounded-[14px] bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border p-6 space-y-3">
            <GlobeLock className="w-5 h-5 text-light-primary dark:text-accent" aria-hidden="true" />
            <h3 className="font-title text-title-md">Network &amp; email egress (P3)</h3>
            <p className="text-body-md text-light-muted dark:text-dark-muted">
              Correlates fingerprinted data leaving corporate domains via SMTP attachments,
              curl uploads, or unsanctioned AI web apps.
            </p>
          </div>
        </section>

        {/* Feature Checklist 21-31 */}
        <section className="rounded-[14px] bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border p-7 space-y-5">
          <div className="flex items-center gap-2.5">
            <GitBranch className="w-5 h-5 text-light-primary dark:text-accent" aria-hidden="true" />
            <h2 className="font-headline text-headline-md">All TRACK capabilities (21–31)</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {TRACK_FEATURES.map((f) => (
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
