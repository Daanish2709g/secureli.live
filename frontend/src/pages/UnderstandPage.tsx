import React from 'react';
import {
  ArrowRight,
  Brain,
  CheckCircle2,
  Gauge,
  Plus,
  Sparkles,
  ThumbsDown,
  ThumbsUp,
} from 'lucide-react';
import { RoutePath } from '../data/secureliData';
import {
  ALL_FEATURES,
  CLASSIFICATION_SAMPLES,
  UnderstandCategory,
} from '../data/secureliSpecData';

interface UnderstandPageProps {
  onNavigate: (path: RoutePath, hash?: string) => void;
  embedded?: boolean;
}

const UNDERSTAND_FEATURES = ALL_FEATURES.filter((f) => f.category === 'UNDERSTAND');
const CATEGORIES: ('All' | UnderstandCategory)[] = [
  'All',
  'PII',
  'PHI',
  'Financial',
  'Credentials',
  'Source Code',
  'Legal',
];

export function UnderstandPage({ onNavigate, embedded = false }: UnderstandPageProps) {
  const [selectedCat, setSelectedCat] = React.useState<'All' | UnderstandCategory>('All');
  const [selectedSampleId, setSelectedSampleId] = React.useState(CLASSIFICATION_SAMPLES[0].id);
  const [feedback, setFeedback] = React.useState<Record<string, 'correct' | 'fp'>>({});
  const [customTypes, setCustomTypes] = React.useState<string[]>([
    'INTERNAL_PARTNER_CONTRACT_ID',
    'ACME_CUSTOMER_TENANT_UUID',
  ]);
  const [newCustomType, setNewCustomType] = React.useState('');

  const filtered = CLASSIFICATION_SAMPLES.filter(
    (s) => selectedCat === 'All' || s.category === selectedCat
  );
  const activeSample = filtered.find((s) => s.id === selectedSampleId) || filtered[0];

  const handleAddCustomType = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = newCustomType.trim().toUpperCase().replace(/\s+/g, '_');
    if (!cleaned || customTypes.includes(cleaned)) return;
    setCustomTypes((prev) => [...prev, cleaned]);
    setNewCustomType('');
  };

  return (
    <div className={embedded ? '' : 'py-16 sm:py-20'}>
      <div className={embedded ? 'space-y-12' : 'max-w-[1200px] mx-auto px-6 sm:px-8 space-y-14'}>
        {/* Header */}
        <div className="flex flex-wrap items-end justify-between gap-6 pb-8 border-b border-light-border dark:border-dark-border">
          <div className="max-w-3xl space-y-3">
            <p className="font-mono text-mono-sm text-light-primary dark:text-accent">
              Stage 02 · UNDERSTAND (Features 11–20)
            </p>
            <h1 className="font-display text-headline-lg text-light-on-background dark:text-dark-on-background text-balance">
              Understands data by meaning, not just brittle patterns.
            </h1>
            <p className="text-body-lg text-light-muted dark:text-dark-muted">
              Combines deterministic regex &amp; checksum detectors with embeddings and LLM
              disambiguation—returning a confidence score, a one-line explanation,
              entity links, and continuous precision/recall tracking.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/track')}
            className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-md font-semibold hover:opacity-90 whitespace-nowrap cursor-pointer"
          >
            <span>Next: 03 Track</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Interactive Semantic Classifier & Feedback Loop */}
        <section className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="font-headline text-headline-md text-light-on-background dark:text-dark-on-background">
              Semantic Classification &amp; Feedback Loop
            </h2>
            <div className="flex flex-wrap items-center gap-1 p-1 bg-light-surface-elevated dark:bg-dark-surface-elevated border border-light-border dark:border-dark-border rounded-lg">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCat(cat)}
                  className={`px-3 py-1.5 rounded text-label-md transition-colors cursor-pointer whitespace-nowrap ${
                    selectedCat === cat
                      ? 'bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface font-semibold'
                      : 'text-light-muted dark:text-dark-muted hover:text-light-on-surface dark:hover:text-dark-on-surface'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5 space-y-3">
              {filtered.map((item) => {
                const isSelected = activeSample?.id === item.id;
                const itemFb = feedback[item.id];
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedSampleId(item.id)}
                    className={`w-full text-left rounded-[14px] p-5 border transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-light-surface dark:bg-dark-surface border-light-primary dark:border-accent'
                        : 'bg-light-surface dark:bg-dark-surface border-light-border dark:border-dark-border hover:bg-light-surface-elevated/60 dark:hover:bg-dark-surface-elevated/50'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="font-mono text-mono-sm text-light-primary dark:text-accent">
                        {item.category} · {Math.round(item.confidence * 100)}% confidence
                      </span>
                      {itemFb && (
                        <span className="font-mono text-mono-sm text-light-muted dark:text-dark-muted">
                          {itemFb === 'correct' ? '✓ Confirmed' : '× False positive'}
                        </span>
                      )}
                    </div>
                    <div className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                      {item.fileName}
                    </div>
                    <div className="text-body-md text-light-muted dark:text-dark-muted">
                      {item.source}
                    </div>
                  </button>
                );
              })}
            </div>

            {activeSample && (
              <div className="lg:col-span-7 rounded-[14px] bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border p-6 sm:p-7 space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-light-border dark:border-dark-border">
                  <div>
                    <p className="font-mono text-mono-sm text-light-primary dark:text-accent">
                      {activeSample.detectorMode} · {activeSample.category}
                    </p>
                    <h3 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                      {activeSample.fileName}
                    </h3>
                  </div>
                  <div className="font-mono text-title-md text-light-primary dark:text-accent tabular-nums">
                    {(activeSample.confidence * 100).toFixed(0)}% score
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="p-4 rounded-lg bg-light-surface-elevated dark:bg-dark-surface-elevated border border-light-border dark:border-dark-border space-y-1">
                    <span className="font-mono text-mono-sm text-light-muted dark:text-dark-muted">
                      One-line explanation (Feature #14)
                    </span>
                    <p className="text-body-lg text-light-on-surface dark:text-dark-on-surface">
                      {activeSample.explanation}
                    </p>
                  </div>

                  <div className="p-4 rounded-lg bg-light-background dark:bg-dark-background border border-light-border dark:border-dark-border space-y-1">
                    <span className="font-mono text-mono-sm text-light-muted dark:text-dark-muted">
                      Contextual false-positive filter (Feature #15)
                    </span>
                    <p className="text-body-md text-light-muted dark:text-dark-muted">
                      {activeSample.contextFilterNote}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="p-4 rounded-lg border border-light-border dark:border-dark-border space-y-2">
                      <span className="font-mono text-mono-sm text-light-primary dark:text-accent">
                        Linked entities (Feature #20)
                      </span>
                      <ul className="space-y-1 text-body-md text-light-on-surface dark:text-dark-on-surface">
                        {activeSample.entities.map((ent) => (
                          <li key={ent}>• {ent}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="p-4 rounded-lg border border-light-border dark:border-dark-border space-y-2">
                      <span className="font-mono text-mono-sm text-light-primary dark:text-accent">
                        Nearest-neighbor similarity (Feature #16)
                      </span>
                      <ul className="space-y-1 font-mono text-mono-sm text-light-muted dark:text-dark-muted">
                        {activeSample.similarNeighbors.map((nb) => (
                          <li key={nb}>→ {nb}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Feedback loop */}
                <div className="pt-4 border-t border-light-border dark:border-dark-border flex flex-wrap items-center justify-between gap-4">
                  <span className="font-mono text-mono-sm text-light-muted dark:text-dark-muted">
                    Analyst feedback loop (Feature #17)
                  </span>
                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() =>
                        setFeedback((prev) => ({ ...prev, [activeSample.id]: 'correct' }))
                      }
                      className={`inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded border font-label text-label-md cursor-pointer ${
                        feedback[activeSample.id] === 'correct'
                          ? 'bg-accent text-on-accent border-transparent font-semibold'
                          : 'border-light-border dark:border-dark-border text-light-on-surface dark:text-dark-on-surface'
                      }`}
                    >
                      <ThumbsUp className="w-4 h-4" aria-hidden="true" />
                      <span>Confirm correct</span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setFeedback((prev) => ({ ...prev, [activeSample.id]: 'fp' }))
                      }
                      className={`inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded border font-label text-label-md cursor-pointer ${
                        feedback[activeSample.id] === 'fp'
                          ? 'bg-danger/15 text-[#B42318] dark:text-danger border-danger/40 font-semibold'
                          : 'border-light-border dark:border-dark-border text-light-muted dark:text-dark-muted'
                      }`}
                    >
                      <ThumbsDown className="w-4 h-4" aria-hidden="true" />
                      <span>Mark false positive</span>
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Evaluation Harness + Custom Data Types */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 rounded-[14px] bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border p-7 space-y-5">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <Gauge className="w-5 h-5 text-light-primary dark:text-accent" aria-hidden="true" />
                <h2 className="font-headline text-headline-md">Evaluation Harness (Feature #18)</h2>
              </div>
              <span className="font-mono text-mono-sm text-light-primary dark:text-accent">
                Release v1.12 · 2,400 labeled test docs
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-light-border dark:border-dark-border font-mono text-mono-sm text-light-muted dark:text-dark-muted">
                    <th className="py-2.5 pr-4">Category</th>
                    <th className="py-2.5 px-4">Precision</th>
                    <th className="py-2.5 px-4">Recall</th>
                    <th className="py-2.5 pl-4">F1</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-light-border dark:divide-dark-border font-mono text-mono-sm">
                  {[
                    { cat: 'Credentials (API keys / tokens)', p: '99.4%', r: '98.1%', f1: '98.7%' },
                    { cat: 'PII (PAN, SSN, Email, IBAN)', p: '97.8%', r: '96.5%', f1: '97.1%' },
                    { cat: 'PHI (Medical & ICD-10)', p: '95.2%', r: '93.9%', f1: '94.5%' },
                    { cat: 'Financial & Legal Contracts', p: '94.6%', r: '92.4%', f1: '93.5%' },
                  ].map((row) => (
                    <tr key={row.cat}>
                      <td className="py-3 pr-4 font-body text-body-md text-light-on-surface dark:text-dark-on-surface">
                        {row.cat}
                      </td>
                      <td className="py-3 px-4 text-light-primary dark:text-accent tabular-nums">{row.p}</td>
                      <td className="py-3 px-4 tabular-nums">{row.r}</td>
                      <td className="py-3 pl-4 tabular-nums">{row.f1}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-[14px] bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border p-7 space-y-5">
            <div className="flex items-center gap-2.5">
              <Sparkles className="w-5 h-5 text-light-primary dark:text-accent" aria-hidden="true" />
              <h2 className="font-headline text-headline-md">Custom Data Types (P2)</h2>
            </div>
            <p className="text-body-md text-light-muted dark:text-dark-muted">
              Define domain-specific classifiers for internal customer IDs, SKU codes, or
              proprietary project codenames.
            </p>
            <form onSubmit={handleAddCustomType} className="flex gap-2">
              <input
                type="text"
                value={newCustomType}
                onChange={(e) => setNewCustomType(e.target.value)}
                placeholder="e.g. PROJECT_APOLLO_KEY"
                className="flex-1 min-h-[42px] rounded bg-light-background dark:bg-dark-background border border-light-border dark:border-dark-border px-3 font-mono text-mono-sm focus:outline-none focus:ring-2 focus:ring-light-primary dark:focus:ring-accent"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1 min-h-[42px] px-3.5 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-md font-semibold cursor-pointer"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
                <span>Add</span>
              </button>
            </form>
            <div className="flex flex-wrap gap-2">
              {customTypes.map((ct) => (
                <span
                  key={ct}
                  className="font-mono text-mono-sm px-2.5 py-1 rounded bg-light-surface-elevated dark:bg-dark-surface-elevated border border-light-border dark:border-dark-border text-light-on-surface dark:text-dark-on-surface"
                >
                  {ct}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Feature Checklist 11-20 */}
        <section className="rounded-[14px] bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border p-7 space-y-5">
          <div className="flex items-center gap-2.5">
            <Brain className="w-5 h-5 text-light-primary dark:text-accent" aria-hidden="true" />
            <h2 className="font-headline text-headline-md">All UNDERSTAND capabilities (11–20)</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {UNDERSTAND_FEATURES.map((f) => (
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
