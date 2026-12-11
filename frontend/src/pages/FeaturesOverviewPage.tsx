import React from 'react';
import {
  ArrowRight,
  Brain,
  CheckCircle2,
  Database,
  Eye,
  GitBranch,
  Layers,
  Search,
  Server,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import { RoutePath } from '../data/secureliData';
import {
  ALL_FEATURES,
  ARCHITECTURE_PLANES,
  CORE_STAGES,
  FeatureCategory,
  FeaturePriority,
  SECURELI_PROMISE,
  SECURELI_SUMMARY,
} from '../data/secureliSpecData';
import { Reveal, SpotlightCard, StaggerGrid, StaggerItem } from '../components/MotionPrimitives';

interface FeaturesOverviewPageProps {
  onNavigate: (path: RoutePath, hash?: string) => void;
  embedded?: boolean;
}

const STAGE_ICONS = {
  READ: Eye,
  UNDERSTAND: Brain,
  TRACK: GitBranch,
  PROTECT: ShieldAlert,
};

const CATEGORIES: ('ALL' | FeatureCategory)[] = [
  'ALL',
  'READ',
  'UNDERSTAND',
  'TRACK',
  'PROTECT',
  'PRODUCT EXPERIENCE',
  'PLATFORM AND SECURITY FOUNDATION',
];

const PRIORITIES: ('ALL' | 'P1' | 'P2' | 'P3')[] = ['ALL', 'P1', 'P2', 'P3'];

function priorityMatches(itemPriority: FeaturePriority, filter: 'ALL' | 'P1' | 'P2' | 'P3') {
  if (filter === 'ALL') return true;
  return itemPriority.includes(filter);
}

export function FeaturesOverviewPage({ onNavigate, embedded = false }: FeaturesOverviewPageProps) {
  const [categoryFilter, setCategoryFilter] = React.useState<'ALL' | FeatureCategory>('ALL');
  const [priorityFilter, setPriorityFilter] = React.useState<'ALL' | 'P1' | 'P2' | 'P3'>('ALL');
  const [searchQuery, setSearchQuery] = React.useState('');

  const filteredFeatures = ALL_FEATURES.filter((feat) => {
    const matchesCat = categoryFilter === 'ALL' || feat.category === categoryFilter;
    const matchesPri = priorityMatches(feat.priority, priorityFilter);
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      feat.title.toLowerCase().includes(q) ||
      feat.category.toLowerCase().includes(q) ||
      String(feat.id) === q;
    return matchesCat && matchesPri && matchesQuery;
  });

  return (
    <div className={embedded ? '' : 'py-16 sm:py-20'}>
      <div className={embedded ? 'space-y-12' : 'max-w-[1200px] mx-auto px-6 sm:px-8 space-y-16'}>
        {/* Hero Overview */}
        <section className="space-y-6 pb-10 border-b border-light-border dark:border-dark-border">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="font-mono text-mono-sm text-light-primary dark:text-accent">
              Secureli · Overview &amp; Complete Feature Architecture
            </p>
            <span className="font-mono text-mono-sm px-3 py-1 rounded bg-light-surface-elevated dark:bg-dark-surface-elevated border border-light-border dark:border-dark-border text-light-muted dark:text-dark-muted">
              68 Capabilities · Phase 1 (12-Week MVP) to Phase 3
            </span>
          </div>

          <h1 className="font-display text-headline-lg platinum-text max-w-4xl text-balance">
            An AI security engineer for your company’s private data.
          </h1>

          <p className="text-body-lg text-light-muted dark:text-dark-muted max-w-3xl">
            {SECURELI_SUMMARY}
          </p>

          <SpotlightCard className="p-6">
            <div className="flex flex-wrap items-center justify-between gap-6">
              <div className="space-y-1 max-w-3xl">
                <p className="font-mono text-mono-sm text-light-primary dark:text-platinum">
                  The Promise
                </p>
                <p className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                  “{SECURELI_PROMISE}”
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/auth')}
                className="relative overflow-hidden sheen-hover inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-light-primary dark:bg-gradient-to-b dark:from-white dark:to-slate-300 text-light-on-primary dark:text-on-accent font-label text-label-md font-semibold hover:opacity-95 whitespace-nowrap cursor-pointer"
              >
                <span>Try our AI security guard</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </SpotlightCard>
        </section>

        {/* 4 Ordered Stages */}
        <section className="space-y-6">
          <Reveal className="space-y-2">
            <p className="font-mono text-mono-sm text-light-primary dark:text-accent">
              Four things, in order
            </p>
            <h2 className="font-headline text-headline-md text-light-on-background dark:text-dark-on-background">
              Explore each dedicated product pillar
            </h2>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CORE_STAGES.map((stage) => {
              const Icon = STAGE_ICONS[stage.key];
              return (
                <StaggerItem key={stage.key} className="h-full">
                  <SpotlightCard className="p-7 h-full flex flex-col justify-between gap-6">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between gap-3">
                        <div className="inline-flex items-center gap-2.5">
                          <span className="font-mono text-mono-sm px-2.5 py-1 rounded bg-light-surface-elevated dark:bg-dark-surface-elevated border border-light-border dark:border-dark-border text-light-primary dark:text-platinum">
                            {stage.step} · {stage.key}
                          </span>
                          <Icon className="w-5 h-5 text-light-primary dark:text-platinum" aria-hidden="true" />
                        </div>
                        <span className="font-mono text-mono-sm text-light-muted dark:text-dark-muted">
                          {stage.featureRange}
                        </span>
                      </div>

                      <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                        {stage.tagline}
                      </h3>

                      <p className="text-body-md text-light-muted dark:text-dark-muted">
                        {stage.description}
                      </p>

                      <ul className="space-y-2 pt-2 border-t border-light-border dark:border-dark-border">
                        {stage.highlights.map((item) => (
                          <li key={item} className="flex items-start gap-2 text-body-md text-light-on-surface dark:text-dark-on-surface">
                            <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-1 shrink-0" aria-hidden="true" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex items-center justify-between pt-4">
                      <button
                        type="button"
                        onClick={() => onNavigate(stage.route)}
                        className="inline-flex items-center gap-2 min-h-[42px] px-4 py-2 rounded-lg bg-light-surface-elevated dark:bg-dark-surface-elevated border border-light-border dark:border-dark-border font-label text-label-md font-semibold text-light-on-surface dark:text-dark-on-surface hover:border-light-primary dark:hover:border-platinum transition-colors cursor-pointer"
                      >
                        <span>Open {stage.key} page</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </SpotlightCard>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </section>

        {/* How It's Built: Control Plane vs Data Plane + Roadmap */}
        <section className="space-y-8">
          <div className="space-y-2">
            <p className="font-mono text-mono-sm text-light-primary dark:text-accent">
              How it’s built
            </p>
            <h2 className="font-headline text-headline-md text-light-on-background dark:text-dark-on-background">
              Control plane separated from data plane—modular monolith + workers
            </h2>
            <p className="text-body-md text-light-muted dark:text-dark-muted max-w-3xl">
              Built on Postgres, Redis, S3, and an isolated job queue. Security, tenant
              isolation, and audit logging are built in from day one.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="rounded-[14px] bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border p-7 space-y-4">
              <div className="flex items-center gap-2.5 font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                <Layers className="w-5 h-5 text-light-primary dark:text-accent" aria-hidden="true" />
                <span>{ARCHITECTURE_PLANES.controlPlane.title}</span>
              </div>
              <p className="font-mono text-mono-sm text-light-muted dark:text-dark-muted">
                {ARCHITECTURE_PLANES.controlPlane.subtitle}
              </p>
              <ul className="space-y-2.5 pt-2 border-t border-light-border dark:border-dark-border text-body-md text-light-muted dark:text-dark-muted">
                {ARCHITECTURE_PLANES.controlPlane.items.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <ShieldCheck className="w-4 h-4 text-light-primary dark:text-accent mt-1 shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[14px] bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border p-7 space-y-4">
              <div className="flex items-center gap-2.5 font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                <Server className="w-5 h-5 text-light-primary dark:text-accent" aria-hidden="true" />
                <span>{ARCHITECTURE_PLANES.dataPlane.title}</span>
              </div>
              <p className="font-mono text-mono-sm text-light-muted dark:text-dark-muted">
                {ARCHITECTURE_PLANES.dataPlane.subtitle}
              </p>
              <ul className="space-y-2.5 pt-2 border-t border-light-border dark:border-dark-border text-body-md text-light-muted dark:text-dark-muted">
                {ARCHITECTURE_PLANES.dataPlane.items.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Database className="w-4 h-4 text-light-primary dark:text-accent mt-1 shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ARCHITECTURE_PLANES.roadmapPhases.map((phase) => (
              <div
                key={phase.phase}
                className="rounded-[14px] bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border p-6 space-y-3"
              >
                <p className="font-mono text-mono-sm text-light-primary dark:text-accent">
                  {phase.phase}
                </p>
                <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                  {phase.focus}
                </h3>
                <ul className="space-y-2 text-body-md text-light-muted dark:text-dark-muted pt-2 border-t border-light-border dark:border-dark-border">
                  {phase.items.map((it) => (
                    <li key={it}>• {it}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* All 68 Features Directory */}
        <section id="feature-matrix" className="space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-1">
              <p className="font-mono text-mono-sm text-light-primary dark:text-accent">
                All features in one list
              </p>
              <h2 className="font-headline text-headline-md text-light-on-background dark:text-dark-on-background">
                Complete 68-feature specification ({filteredFeatures.length} shown)
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('/guard')}
                className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded bg-accent text-on-accent font-label text-label-md font-semibold hover:opacity-90 cursor-pointer"
              >
                <span>Open AI Guard Console</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Filters */}
          <div className="flex flex-col gap-4 rounded-[14px] bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border p-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-1.5">
                {CATEGORIES.map((cat) => {
                  const active = categoryFilter === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setCategoryFilter(cat)}
                      className={`px-3 py-1.5 rounded text-mono-sm font-mono transition-colors cursor-pointer ${
                        active
                          ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-semibold'
                          : 'bg-light-surface-elevated dark:bg-dark-surface-elevated text-light-muted dark:text-dark-muted hover:text-light-on-surface dark:hover:text-dark-on-surface'
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-1.5">
                {PRIORITIES.map((pri) => {
                  const active = priorityFilter === pri;
                  return (
                    <button
                      key={pri}
                      type="button"
                      onClick={() => setPriorityFilter(pri)}
                      className={`px-2.5 py-1.5 rounded text-mono-sm font-mono border transition-colors cursor-pointer ${
                        active
                          ? 'border-light-primary dark:border-accent text-light-primary dark:text-accent bg-light-primary/10 dark:bg-accent/10'
                          : 'border-light-border dark:border-dark-border text-light-muted dark:text-dark-muted'
                      }`}
                    >
                      {pri === 'ALL' ? 'All Phases' : pri}
                    </button>
                  );
                })}
              </div>
            </div>

            <label className="relative w-full">
              <Search
                className="w-4 h-4 text-light-muted dark:text-dark-muted absolute left-3.5 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter 68 features by keyword (e.g. eBPF, S3, SimHash, MFA, story alerts, OCR)..."
                aria-label="Filter features"
                className="w-full min-h-[44px] pl-10 pr-4 rounded bg-light-background dark:bg-dark-background border border-light-border dark:border-dark-border text-body-md focus:outline-none focus:ring-2 focus:ring-light-primary dark:focus:ring-accent"
              />
            </label>
          </div>

          {/* Feature List Table */}
          <div className="rounded-[14px] bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-light-border dark:border-dark-border bg-light-surface-elevated dark:bg-dark-surface-elevated font-mono text-mono-sm text-light-muted dark:text-dark-muted">
                    <th scope="col" className="px-4 py-3 w-16">#</th>
                    <th scope="col" className="px-4 py-3">Category</th>
                    <th scope="col" className="px-4 py-3">Capability</th>
                    <th scope="col" className="px-4 py-3 w-24">Priority</th>
                    <th scope="col" className="px-4 py-3 w-36 text-right">Page</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-light-border dark:divide-dark-border text-body-md">
                  {filteredFeatures.map((feat) => (
                    <tr
                      key={feat.id}
                      className="hover:bg-light-surface-elevated/50 dark:hover:bg-dark-surface-elevated/40 transition-colors"
                    >
                      <td className="px-4 py-3 font-mono text-mono-sm text-light-muted dark:text-dark-muted tabular-nums">
                        {String(feat.id).padStart(2, '0')}
                      </td>
                      <td className="px-4 py-3 font-mono text-mono-sm text-light-primary dark:text-accent whitespace-nowrap">
                        {feat.category}
                      </td>
                      <td className="px-4 py-3 text-light-on-surface dark:text-dark-on-surface">
                        {feat.title}
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <span
                          className={`font-mono text-mono-sm px-2 py-0.5 rounded ${
                            feat.priority === 'P1'
                              ? 'bg-accent/15 text-light-primary dark:text-accent'
                              : feat.priority.includes('P2')
                              ? 'bg-warning/15 text-[#9E6306] dark:text-warning'
                              : 'bg-light-surface-elevated dark:bg-dark-surface-elevated text-light-muted dark:text-dark-muted'
                          }`}
                        >
                          {feat.priority}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-right whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => onNavigate(feat.route)}
                          className="font-mono text-mono-sm text-light-primary dark:text-accent hover:underline cursor-pointer"
                        >
                          Open {feat.route}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
