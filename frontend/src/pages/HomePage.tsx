import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertTriangle,
  ArrowRight,
  Check,
  CheckCheck,
  CheckCircle2,
  ChevronDown,
  Download,
  IdCard,
  KeyRound,
  Link2,
  Network,
  RotateCcw,
  ShieldCheck,
  User,
} from 'lucide-react';
import {
  CONNECTED_AI_APPS,
  ConnectorSource,
  HERO_FINDINGS,
  HOME_FAQS,
  RoutePath,
  SIGNAL_SAMPLES,
  STORE_SUMMARIES,
  TRUST_PILLARS,
  downloadEvidenceBundle,
} from '../data/secureliData';
import {
  HeroHexShowcase,
  Reveal,
  ScannerBeam,
  SpotlightCard,
  StaggerGrid,
  StaggerItem,
  TelemetryMarquee,
} from '../components/MotionPrimitives';

interface HomePageProps {
  onNavigate: (path: RoutePath, hash?: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const [selectedFindingId, setSelectedFindingId] = React.useState<string>(
    HERO_FINDINGS[0].id
  );
  const [approvedFindingIds, setApprovedFindingIds] = React.useState<string[]>([
    HERO_FINDINGS[0].id,
  ]);
  const [heroApprovedIds, setHeroApprovedIds] = React.useState<string[]>([]);
  const [activeStoreId, setActiveStoreId] = React.useState<string | null>(null);
  const [signalIndex, setSignalIndex] = React.useState(0);
  const [signalFeedback, setSignalFeedback] = React.useState<
    Record<string, 'right' | 'wrong' | null>
  >({});
  const [restrictedAiIds, setRestrictedAiIds] = React.useState<string[]>([]);
  const [exportedBundleAt, setExportedBundleAt] = React.useState<string | null>(null);
  const [selectedTrustId, setSelectedTrustId] = React.useState<string>(
    TRUST_PILLARS[0].id
  );
  const [openFaqIndex, setOpenFaqIndex] = React.useState<number | null>(0);

  // Early access form state
  const [email, setEmail] = React.useState('');
  const [name, setName] = React.useState('');
  const [company, setCompany] = React.useState('');
  const [teamSize, setTeamSize] = React.useState('51-200');
  const [worry, setWorry] = React.useState('');
  const [formError, setFormError] = React.useState<string | null>(null);
  const [submittedRequest, setSubmittedRequest] = React.useState<{
    email: string;
    company: string;
    teamSize: string;
  } | null>(null);

  const selectedFinding =
    HERO_FINDINGS.find((f) => f.id === selectedFindingId) || HERO_FINDINGS[0];
  const isHeroFindingQueued = heroApprovedIds.includes(selectedFinding.id);

  const activeSignal = SIGNAL_SAMPLES[signalIndex];
  const activeSignalDecision = signalFeedback[activeSignal.id] ?? null;

  const activeStore = STORE_SUMMARIES.find((s) => s.id === activeStoreId) || null;
  const activeTrust =
    TRUST_PILLARS.find((p) => p.id === selectedTrustId) || TRUST_PILLARS[0];

  const handleSelectConnector = (source: ConnectorSource) => {
    const match = HERO_FINDINGS.find((f) => f.source === source);
    if (match) {
      setSelectedFindingId(match.id);
      const mockEl = document.getElementById('live-inventory-mock');
      mockEl?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const handleToggleHeroApprove = (id: string) => {
    setHeroApprovedIds((prev) =>
      prev.includes(id) ? prev : [...prev, id]
    );
    setApprovedFindingIds((prev) =>
      prev.includes(id) ? prev : [...prev, id]
    );
  };

  const handleToggleAiRestriction = (id: string) => {
    setRestrictedAiIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleExportEvidence = () => {
    downloadEvidenceBundle(
      Array.from(new Set([...heroApprovedIds, ...approvedFindingIds])),
      HERO_FINDINGS
    );
    setExportedBundleAt(
      new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    );
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedEmail = email.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!trimmedEmail || !emailPattern.test(trimmedEmail)) {
      setFormError('Enter a valid work email address.');
      return;
    }
    setFormError(null);
    setSubmittedRequest({
      email: trimmedEmail,
      company: company.trim() || 'your team',
      teamSize,
    });
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {/* 2. Hero */}
      <section className="relative overflow-hidden hero-grain cyber-grid pt-14 sm:pt-20 pb-20 sm:pb-24 border-b border-light-border dark:border-dark-border">
        <div className="relative max-w-[1200px] mx-auto px-6 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border font-mono text-mono-sm text-light-primary dark:text-platinum mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>AI security engineer for private data</span>
              </div>
              <h1 className="font-display text-display-xl platinum-text text-balance mb-6">
                Stop guessing where your sensitive data is.
              </h1>
              <p className="text-body-lg text-light-muted dark:text-dark-muted max-w-2xl mb-8">
                secureli reads your chosen Google Drive, AWS, Slack and GitHub data safely,
                understands what is sensitive by meaning, tracks lineage and permissions,
                and fixes risky exposure in one click.
              </p>
              <div className="flex flex-wrap items-center gap-3.5 mb-5">
                <button
                  type="button"
                  onClick={() => onNavigate('/auth')}
                  className="relative overflow-hidden sheen-hover inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 rounded-lg bg-light-primary dark:bg-gradient-to-b dark:from-white dark:to-slate-300 text-light-on-primary dark:text-on-accent font-label text-label-md font-semibold hover:opacity-95 transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer shadow-lg"
                >
                  <span>Try our AI security guard</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/features')}
                  className="inline-flex items-center justify-center min-h-[46px] px-5 py-3 rounded-lg bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border text-light-on-surface dark:text-dark-on-surface font-label text-label-md font-medium hover:bg-light-surface-elevated dark:hover:bg-dark-surface-elevated transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Explore 68 features
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('how-it-works')}
                  className="inline-flex items-center justify-center min-h-[46px] px-4 py-3 font-label text-label-md text-light-muted dark:text-dark-muted hover:text-light-on-background dark:hover:text-platinum transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  See how it works
                </button>
              </div>
              <p className="font-mono text-mono-sm text-light-muted dark:text-dark-muted">
                Read-only access. In-VPC execution. First results in under 10 minutes.
              </p>
            </motion.div>

            <div className="lg:col-span-5">
              <HeroHexShowcase />
            </div>
          </div>

          {/* Hero Interactive Product Mock */}
          <Reveal delay={0.15}>
            <div
              id="live-inventory-mock"
              className="relative mt-14 rounded-[14px] bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border metallic-surface overflow-hidden"
            >
              <ScannerBeam />
              <div className="px-5 py-3 border-b border-light-border dark:border-dark-border bg-light-surface-elevated dark:bg-dark-surface-elevated flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-danger/70" aria-hidden="true" />
                  <span className="w-2.5 h-2.5 rounded-full bg-warning/70" aria-hidden="true" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" aria-hidden="true" />
                  <span className="ml-2 font-mono text-mono-sm text-light-muted dark:text-dark-muted">
                    Live inventory · 4 connectors
                  </span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="font-mono text-mono-sm text-light-muted dark:text-dark-muted">
                    Sample data · Select a row to inspect
                  </span>
                  <button
                    type="button"
                    onClick={() => onNavigate('/product')}
                    className="font-mono text-mono-sm text-light-primary dark:text-platinum hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Open full explorer
                  </button>
                </div>
              </div>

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
                        Exposure
                      </th>
                      <th scope="col" className="px-4 py-3">
                        Owner
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-light-border dark:divide-dark-border text-body-md">
                    {HERO_FINDINGS.map((row) => {
                      const isSelected = row.id === selectedFinding.id;
                      const isQueued = heroApprovedIds.includes(row.id);
                      const isHigh = row.severity === 'High';
                      return (
                        <tr
                          key={row.id}
                          onClick={() => setSelectedFindingId(row.id)}
                          tabIndex={0}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              setSelectedFindingId(row.id);
                            }
                          }}
                          aria-selected={isSelected}
                          className={`cursor-pointer transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-light-primary dark:focus-visible:ring-accent ${
                            isSelected
                              ? 'bg-light-primary/8 dark:bg-accent/5'
                              : 'hover:bg-light-surface-elevated/60 dark:hover:bg-dark-surface-elevated/50'
                          }`}
                        >
                          <td className="px-5 py-3.5 font-mono text-mono-sm text-light-on-surface dark:text-dark-on-surface whitespace-nowrap">
                            {row.asset}
                          </td>
                          <td className="px-4 py-3.5 text-light-muted dark:text-dark-muted whitespace-nowrap">
                            {row.source}
                          </td>
                          <td className="px-4 py-3.5 whitespace-nowrap">
                            {isQueued ? (
                              <span className="font-mono text-mono-sm text-light-primary dark:text-accent">
                                Fix queued
                              </span>
                            ) : (
                              <span
                                className={`font-mono text-mono-sm px-2 py-0.5 rounded ${
                                  isHigh
                                    ? 'text-[#B42318] dark:text-danger bg-danger/10'
                                    : 'text-[#9E6306] dark:text-warning bg-warning/10'
                                }`}
                              >
                                {row.exposureLabel}
                              </span>
                            )}
                          </td>
                          <td className="px-4 py-3.5 font-mono text-mono-sm text-light-muted dark:text-dark-muted tabular-nums whitespace-nowrap">
                            {row.owner}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Why flagged panel */}
              <div className="lg:col-span-5 p-6 flex flex-col justify-between gap-5 bg-light-surface-elevated/40 dark:bg-dark-surface-elevated/40">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={selectedFinding.id}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ duration: 0.2 }}
                    className="flex flex-col gap-3"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`font-mono text-mono-sm tracking-wide ${
                          selectedFinding.severity === 'High'
                            ? 'text-[#B42318] dark:text-danger'
                            : 'text-[#9E6306] dark:text-warning'
                        }`}
                      >
                        Why flagged
                      </span>
                      <span className="font-mono text-mono-sm text-light-muted dark:text-dark-muted tabular-nums">
                        Severity: {selectedFinding.severity}
                      </span>
                    </div>
                    <h2 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface break-all">
                      {selectedFinding.asset}
                    </h2>
                    <ul className="space-y-2.5 text-body-md text-light-muted dark:text-dark-muted">
                      {selectedFinding.reasons.map((reason, idx) => (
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
                  </motion.div>
                </AnimatePresence>

                <div className="pt-4 border-t border-light-border dark:border-dark-border flex flex-wrap items-center justify-between gap-3">
                  <span className="text-label-md text-light-muted dark:text-dark-muted">
                    {selectedFinding.actionSummary}
                  </span>
                  <button
                    type="button"
                    id="hero-approve-btn"
                    onClick={() => handleToggleHeroApprove(selectedFinding.id)}
                    className={`inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded font-label text-label-md font-semibold transition-opacity duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                      isHeroFindingQueued
                        ? 'bg-light-surface dark:bg-dark-surface border border-light-primary/40 dark:border-accent/40 text-light-primary dark:text-accent'
                        : 'bg-accent text-on-accent hover:opacity-90'
                    }`}
                  >
                    {isHeroFindingQueued ? (
                      <>
                        <CheckCheck className="w-[18px] h-[18px]" aria-hidden="true" />
                        <span>Fix queued for {selectedFinding.owner}</span>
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
            </div>
          </div>
          </Reveal>
        </div>
      </section>

      <TelemetryMarquee />

      {/* 3. Works with strip */}
      <section className="py-10 border-b border-light-border dark:border-dark-border">
        <div className="max-w-[1200px] mx-auto px-6 sm:px-8 flex flex-wrap items-center justify-between gap-6">
          <span className="font-mono text-mono-sm text-light-muted dark:text-dark-muted tracking-wide">
            Works with
          </span>
          <div className="flex flex-wrap items-center gap-6 sm:gap-10 font-headline text-title-md text-light-muted dark:text-dark-muted">
            {(['Google Drive', 'AWS S3', 'Slack', 'GitHub'] as ConnectorSource[]).map(
              (connector) => (
                <button
                  key={connector}
                  type="button"
                  onClick={() => handleSelectConnector(connector)}
                  className="hover:text-light-on-background dark:hover:text-dark-on-background transition-colors duration-150 cursor-pointer whitespace-nowrap"
                >
                  {connector}
                </button>
              )
            )}
          </div>
        </div>
      </section>

      {/* 4. Problem strip */}
      <section className="py-20 sm:py-24 border-b border-light-border dark:border-dark-border">
        <div className="max-w-[1200px] mx-auto px-6 sm:px-8">
          <Reveal>
            <h2 className="font-headline text-headline-lg text-light-on-background dark:text-dark-on-background max-w-2xl mb-12 text-balance">
              Sensitive data spreads faster than anyone can track.
            </h2>
          </Reveal>
          <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <StaggerItem>
              <SpotlightCard className="p-6 h-full">
                <Link2
                  className="w-6 h-6 text-[#B42318] dark:text-danger mb-4"
                  aria-hidden="true"
                />
                <p className="text-body-lg text-light-on-surface dark:text-dark-on-surface">
                  Customer records sit in shared drives with “anyone with the link”
                  access.
                </p>
              </SpotlightCard>
            </StaggerItem>
            <StaggerItem>
              <SpotlightCard className="p-6 h-full">
                <KeyRound
                  className="w-6 h-6 text-[#9E6306] dark:text-warning mb-4"
                  aria-hidden="true"
                />
                <p className="text-body-lg text-light-on-surface dark:text-dark-on-surface">
                  API keys and credentials end up in repos and chat threads.
                </p>
              </SpotlightCard>
            </StaggerItem>
            <StaggerItem>
              <SpotlightCard className="p-6 h-full">
                <Network
                  className="w-6 h-6 text-light-primary dark:text-platinum mb-4"
                  aria-hidden="true"
                />
                <p className="text-body-lg text-light-on-surface dark:text-dark-on-surface">
                  AI tools get connected to company accounts with broad permissions.
                </p>
              </SpotlightCard>
            </StaggerItem>
          </StaggerGrid>
        </div>
      </section>

      {/* 5. How it works */}
      <section
        id="how-it-works"
        className="py-20 sm:py-24 border-b border-light-border dark:border-dark-border"
      >
        <div className="max-w-[1200px] mx-auto px-6 sm:px-8">
          <Reveal>
            <h2 className="font-headline text-headline-lg text-light-on-background dark:text-dark-on-background mb-14">
              How it works
            </h2>
          </Reveal>
          <StaggerGrid className="relative grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="hidden md:block origin-left absolute top-5 left-12 right-12 h-px bg-gradient-to-r from-light-border via-light-primary/60 to-light-border dark:from-dark-border dark:via-platinum/50 dark:to-dark-border"
              aria-hidden="true"
            />
            <StaggerItem className="relative flex flex-col gap-3">
              <div className="w-10 h-10 rounded-full bg-light-surface dark:bg-dark-surface border border-light-border dark:border-white/20 flex items-center justify-center font-mono text-mono-sm text-light-primary dark:text-platinum z-10 tabular-nums shadow-md">
                1
              </div>
              <h3 className="font-title text-title-md text-light-on-background dark:text-dark-on-background">
                Connect.
              </h3>
              <p className="text-body-md text-light-muted dark:text-dark-muted">
                Give secureli read-only access to Google Drive, AWS S3, Slack and
                GitHub.
              </p>
            </StaggerItem>
            <StaggerItem className="relative flex flex-col gap-3">
              <div className="w-10 h-10 rounded-full bg-light-surface dark:bg-dark-surface border border-light-border dark:border-white/20 flex items-center justify-center font-mono text-mono-sm text-light-primary dark:text-platinum z-10 tabular-nums shadow-md">
                2
              </div>
              <h3 className="font-title text-title-md text-light-on-background dark:text-dark-on-background">
                Understand.
              </h3>
              <p className="text-body-md text-light-muted dark:text-dark-muted">
                secureli finds sensitive data and shows, for each finding, why it
                was flagged and how serious it is.
              </p>
            </StaggerItem>
            <StaggerItem className="relative flex flex-col gap-3">
              <div className="w-10 h-10 rounded-full bg-light-surface dark:bg-dark-surface border border-light-border dark:border-white/20 flex items-center justify-center font-mono text-mono-sm text-light-primary dark:text-platinum z-10 tabular-nums shadow-md">
                3
              </div>
              <h3 className="font-title text-title-md text-light-on-background dark:text-dark-on-background">
                Fix.
              </h3>
              <p className="text-body-md text-light-muted dark:text-dark-muted">
                Approve one-click fixes. Owners get the task in Slack.
              </p>
            </StaggerItem>
          </StaggerGrid>
        </div>
      </section>

      {/* 6. Five Features (alternating layout) */}
      <section className="py-20 sm:py-24 border-b border-light-border dark:border-dark-border">
        <div className="max-w-[1200px] mx-auto px-6 sm:px-8 space-y-20">
          {/* Feature 1: Map it */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-3">
              <h3 className="font-headline text-headline-md text-light-on-background dark:text-dark-on-background">
                Map it: know what you hold and who can reach it.
              </h3>
              <p className="text-body-lg text-light-muted dark:text-dark-muted">
                A live inventory of the files, buckets and messages that contain
                customer, employee or credential data, with owners and sharing
                settings.
              </p>
            </div>
            <div className="lg:col-span-7 rounded-[14px] bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border p-6 space-y-4">
              <div className="flex items-center justify-between font-mono text-mono-sm text-light-muted dark:text-dark-muted">
                <span>Inventory · 3 sensitive stores</span>
                <span>Sample data</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-body-md">
                {STORE_SUMMARIES.map((store) => {
                  const isOpen = activeStoreId === store.id;
                  const toneColor =
                    store.tone === 'accent'
                      ? 'text-light-primary dark:text-accent'
                      : store.tone === 'warning'
                      ? 'text-[#9E6306] dark:text-warning'
                      : 'text-[#B42318] dark:text-danger';
                  return (
                    <button
                      key={store.id}
                      type="button"
                      onClick={() =>
                        setActiveStoreId(isOpen ? null : store.id)
                      }
                      aria-expanded={isOpen}
                      className={`text-left p-3.5 rounded bg-light-surface-elevated dark:bg-dark-surface-elevated border transition-colors duration-150 cursor-pointer ${
                        isOpen
                          ? 'border-light-primary dark:border-accent'
                          : 'border-light-border dark:border-dark-border hover:border-light-muted dark:hover:border-dark-muted'
                      }`}
                    >
                      <div className={`font-mono text-mono-sm ${toneColor}`}>
                        {store.name}
                      </div>
                      <div className="mt-1 font-medium text-light-on-surface dark:text-dark-on-surface tabular-nums">
                        {store.countLabel}
                      </div>
                    </button>
                  );
                })}
              </div>
              {activeStore && (
                <div className="pt-3 border-t border-light-border dark:border-dark-border space-y-1.5">
                  <div className="font-mono text-mono-sm text-light-muted dark:text-dark-muted">
                    {activeStore.name} exposure sample
                  </div>
                  <ul className="space-y-1 text-body-md text-light-on-surface dark:text-dark-on-surface">
                    {activeStore.details.map((detail) => (
                      <li key={detail} className="font-mono text-mono-sm">
                        · {detail}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>

          {/* Feature 2: Explain it */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 lg:order-1 order-2 rounded-[14px] bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border p-6 space-y-4">
              <div className="flex items-center justify-between gap-2 font-mono text-mono-sm text-light-muted dark:text-dark-muted">
                <span>Signal breakdown</span>
                <button
                  type="button"
                  onClick={() =>
                    setSignalIndex((i) => (i + 1) % SIGNAL_SAMPLES.length)
                  }
                  className="inline-flex items-center gap-1 hover:text-light-on-background dark:hover:text-dark-on-background cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Next sample</span>
                </button>
              </div>
              <div className="space-y-1">
                <p className="font-mono text-mono-sm text-light-on-surface dark:text-dark-on-surface">
                  {activeSignal.pattern}
                </p>
                <p className="text-body-md text-light-muted dark:text-dark-muted">
                  {activeSignal.asset} · {activeSignal.context}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    setSignalFeedback((prev) => ({
                      ...prev,
                      [activeSignal.id]: 'right',
                    }))
                  }
                  className={`min-h-[40px] px-3.5 py-1.5 rounded border font-label text-label-md transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                    activeSignalDecision === 'right'
                      ? 'bg-light-primary/15 dark:bg-accent/15 border-light-primary dark:border-accent text-light-primary dark:text-accent font-semibold'
                      : 'border-light-primary/40 dark:border-accent/40 text-light-primary dark:text-accent hover:bg-light-primary/10 dark:hover:bg-accent/10'
                  }`}
                >
                  {activeSignalDecision === 'right'
                    ? 'Marked right'
                    : 'Mark right'}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setSignalFeedback((prev) => ({
                      ...prev,
                      [activeSignal.id]: 'wrong',
                    }))
                  }
                  className={`min-h-[40px] px-3.5 py-1.5 rounded border font-label text-label-md transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                    activeSignalDecision === 'wrong'
                      ? 'bg-light-surface-elevated dark:bg-dark-surface-elevated border-light-on-surface dark:border-dark-on-surface text-light-on-surface dark:text-dark-on-surface font-semibold'
                      : 'border-light-border dark:border-dark-border text-light-muted dark:text-dark-muted hover:text-light-on-surface dark:hover:text-dark-on-surface'
                  }`}
                >
                  {activeSignalDecision === 'wrong'
                    ? 'Suppressed false positive'
                    : 'Mark wrong (false positive)'}
                </button>
              </div>
            </div>
            <div className="lg:col-span-5 lg:order-2 order-1 space-y-3">
              <h3 className="font-headline text-headline-md text-light-on-background dark:text-dark-on-background">
                Explain it: every finding comes with its reasons.
              </h3>
              <p className="text-body-lg text-light-muted dark:text-dark-muted">
                See the signal behind each flag, then mark it right or wrong.
                secureli learns how your company names and uses its data.
              </p>
            </div>
          </div>

          {/* Feature 3: Fix it */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-3">
              <h3 className="font-headline text-headline-md text-light-on-background dark:text-dark-on-background">
                Fix it: changes your team can approve in one click.
              </h3>
              <p className="text-body-lg text-light-muted dark:text-dark-muted">
                Close public links, stale external access and open buckets. The
                owner is notified and every change is logged.
              </p>
            </div>
            <div className="lg:col-span-7 rounded-[14px] bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border p-6 flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="font-mono text-mono-sm text-light-muted dark:text-dark-muted">
                  Sample data · Slack task
                </div>
                <div className="text-body-md mt-1">
                  Sent to{' '}
                  <span className="font-mono text-mono-sm text-light-primary dark:text-accent">
                    @priya
                  </span>
                  : Restrict{' '}
                  <span className="font-mono text-mono-sm">
                    Q3_Customer_Exports.csv
                  </span>{' '}
                  to org-only
                </div>
              </div>
              <button
                type="button"
                onClick={() =>
                  setApprovedFindingIds((prev) =>
                    prev.includes(HERO_FINDINGS[0].id)
                      ? prev.filter((id) => id !== HERO_FINDINGS[0].id)
                      : [...prev, HERO_FINDINGS[0].id]
                  )
                }
                className={`inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-1.5 rounded font-mono text-mono-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  approvedFindingIds.includes(HERO_FINDINGS[0].id)
                    ? 'text-light-primary dark:text-accent bg-light-primary/10 dark:bg-accent/10'
                    : 'text-light-muted dark:text-dark-muted border border-light-border dark:border-dark-border hover:text-light-on-surface dark:hover:text-dark-on-surface'
                }`}
              >
                {approvedFindingIds.includes(HERO_FINDINGS[0].id) && (
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                )}
                <span>
                  {approvedFindingIds.includes(HERO_FINDINGS[0].id)
                    ? 'Approved'
                    : 'Approve task'}
                </span>
              </button>
            </div>
          </div>

          {/* Feature 4: Watch AI access */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 lg:order-1 order-2 rounded-[14px] bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border p-6 space-y-3">
              <div className="flex items-center justify-between font-mono text-mono-sm text-light-muted dark:text-dark-muted">
                <span>Connected AI apps</span>
                <span>Sample data</span>
              </div>
              {CONNECTED_AI_APPS.map((app, index) => {
                const isRestricted = restrictedAiIds.includes(app.id);
                const scopeText = isRestricted
                  ? app.restrictedScope
                  : app.defaultScope;
                const isWarning = app.riskTone === 'warning' && !isRestricted;
                return (
                  <div
                    key={app.id}
                    className={`flex flex-wrap items-center justify-between gap-3 py-2.5 ${
                      index < CONNECTED_AI_APPS.length - 1
                        ? 'border-b border-light-border dark:border-dark-border'
                        : ''
                    }`}
                  >
                    <div>
                      <div className="font-medium text-light-on-surface dark:text-dark-on-surface">
                        {app.name}
                      </div>
                      <div className="font-mono text-mono-sm text-light-muted dark:text-dark-muted">
                        {app.provider}
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span
                        className={`font-mono text-mono-sm ${
                          isWarning
                            ? 'text-[#9E6306] dark:text-warning'
                            : 'text-light-primary dark:text-accent'
                        }`}
                      >
                        {scopeText}
                      </span>
                      {app.riskTone === 'warning' && (
                        <button
                          type="button"
                          onClick={() => handleToggleAiRestriction(app.id)}
                          className="min-h-[36px] px-3 py-1 rounded border border-light-border dark:border-dark-border font-label text-label-md text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-elevated dark:hover:bg-dark-surface-elevated transition-colors whitespace-nowrap cursor-pointer"
                        >
                          {isRestricted ? 'Reset scope' : 'Restrict scope'}
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="lg:col-span-5 lg:order-2 order-1 space-y-3">
              <h3 className="font-headline text-headline-md text-light-on-background dark:text-dark-on-background">
                Watch AI access: see which AI tools can reach your data.
              </h3>
              <p className="text-body-lg text-light-muted dark:text-dark-muted">
                List connected AI apps and what they can read, then set rules for
                what’s allowed.
              </p>
            </div>
          </div>

          {/* Feature 5: Prove it */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-3">
              <h3 className="font-headline text-headline-md text-light-on-background dark:text-dark-on-background">
                Prove it: evidence ready when someone asks.
              </h3>
              <p className="text-body-lg text-light-muted dark:text-dark-muted">
                Export a record of what was exposed, what you fixed and when,
                shaped for DPDP, SOC 2 and ISO 27001 reviews.
              </p>
            </div>
            <div className="lg:col-span-7 rounded-[14px] bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border p-6 flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="font-mono text-mono-sm text-light-muted dark:text-dark-muted">
                  Sample data · Audit log
                </div>
                <div className="text-body-md mt-1 text-light-on-surface dark:text-dark-on-surface">
                  DPDP / SOC 2 / ISO 27001 remediation evidence bundle
                </div>
                {exportedBundleAt && (
                  <div className="font-mono text-mono-sm text-light-primary dark:text-accent mt-1">
                    Exported JSON evidence bundle at {exportedBundleAt}
                  </div>
                )}
              </div>
              <button
                type="button"
                onClick={handleExportEvidence}
                className="inline-flex items-center gap-2 min-h-[40px] px-3.5 py-1.5 rounded font-mono text-mono-sm text-light-on-surface dark:text-dark-on-surface border border-light-border dark:border-dark-border hover:bg-light-surface-elevated dark:hover:bg-dark-surface-elevated transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>Ready to export</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Security & Trust Grid + 8. Who it's for + 9. Early-access offer */}
      <section className="py-20 sm:py-24 border-b border-light-border dark:border-dark-border">
        <div className="max-w-[1200px] mx-auto px-6 sm:px-8 space-y-12 sm:space-y-16">
          <div className="rounded-[14px] bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border p-6 sm:p-8 space-y-6">
            <h2 className="font-headline text-headline-md text-light-on-background dark:text-dark-on-background">
              Built so you can give it access to your systems.
            </h2>
            <p className="text-body-lg text-light-muted dark:text-dark-muted max-w-3xl">
              Read-only by default, you choose what gets scanned, every action is
              logged, and data is encrypted in transit and at rest. Scans run
              inside your own cloud account.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
              {TRUST_PILLARS.map((pillar) => {
                const isSelected = activeTrust.id === pillar.id;
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    onClick={() => setSelectedTrustId(pillar.id)}
                    className={`text-left p-4 rounded bg-light-surface-elevated dark:bg-dark-surface-elevated border font-label text-label-md transition-colors duration-150 cursor-pointer ${
                      isSelected
                        ? 'border-light-primary dark:border-accent text-light-on-surface dark:text-dark-on-surface'
                        : 'border-light-border dark:border-dark-border text-light-muted dark:text-dark-muted hover:text-light-on-surface dark:hover:text-dark-on-surface'
                    }`}
                  >
                    {pillar.title}
                  </button>
                );
              })}
            </div>
            <div className="pt-4 border-t border-light-border dark:border-dark-border flex flex-wrap items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2 font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                  <ShieldCheck
                    className="w-5 h-5 text-light-primary dark:text-accent shrink-0"
                    aria-hidden="true"
                  />
                  <span>{activeTrust.summary}</span>
                </div>
                <p className="text-body-md text-light-muted dark:text-dark-muted">
                  {activeTrust.technicalNote}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/security')}
                className="font-mono text-mono-sm text-light-primary dark:text-accent hover:underline whitespace-nowrap shrink-0 cursor-pointer"
              >
                Read security architecture
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="rounded-[14px] bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border p-8 space-y-3">
              <span className="font-mono text-mono-sm text-light-primary dark:text-accent tracking-wide">
                Who it’s for
              </span>
              <p className="text-body-lg text-light-on-surface dark:text-dark-on-surface">
                Founders, engineering leads and compliance owners at growing teams
                who need to know where sensitive data sits, without hiring a
                security team.
              </p>
            </div>
            <div className="rounded-[14px] bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border p-8 space-y-3">
              <span className="font-mono text-mono-sm text-light-primary dark:text-accent tracking-wide">
                Early-access offer
              </span>
              <p className="text-body-lg text-light-on-surface dark:text-dark-on-surface">
                Published pricing at launch. Early-access teams get a free first
                scan and a 90-day pilot.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 10. FAQ Accordion */}
      <section className="py-20 sm:py-24 border-b border-light-border dark:border-dark-border">
        <div className="max-w-[1200px] mx-auto px-6 sm:px-8">
          <div className="max-w-3xl">
            <h2 className="font-headline text-headline-lg text-light-on-background dark:text-dark-on-background mb-10">
              Questions
            </h2>
            <div className="divide-y divide-light-border dark:divide-dark-border border-y border-light-border dark:border-dark-border">
              {HOME_FAQS.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div key={faq.question} className="py-5">
                    <button
                      type="button"
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full flex items-center justify-between gap-4 text-left font-title text-title-md text-light-on-background dark:text-dark-on-background cursor-pointer"
                    >
                      <span>{faq.question}</span>
                      <ChevronDown
                        className={`w-5 h-5 text-light-muted dark:text-dark-muted shrink-0 transition-transform duration-150 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.p
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.22 }}
                          className="overflow-hidden mt-3 text-body-md text-light-muted dark:text-dark-muted"
                        >
                          {faq.answer}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 11. Final CTA + Early-access form */}
      <section id="early-access" className="py-20 sm:py-24">
        <div className="max-w-[1200px] mx-auto px-6 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-4">
            <h2 className="font-headline text-headline-lg text-light-on-background dark:text-dark-on-background text-balance">
              Find your first exposed file today.
            </h2>
            <p className="text-body-lg text-light-muted dark:text-dark-muted">
              Early-access teams get a free first scan and a 90-day pilot.
            </p>
          </div>

          <div className="lg:col-span-7 rounded-[14px] bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border p-6 sm:p-8">
            {submittedRequest ? (
              <div className="space-y-4 py-4">
                <div className="inline-flex items-center gap-2 font-mono text-mono-sm text-light-primary dark:text-accent">
                  <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                  <span>Early-access request received</span>
                </div>
                <h3 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                  We reserved a 90-day pilot slot for {submittedRequest.company}.
                </h3>
                <p className="text-body-md text-light-muted dark:text-dark-muted">
                  Onboarding instructions for your read-only scan ({submittedRequest.teamSize}{' '}
                  team) have been queued for{' '}
                  <span className="font-mono text-light-on-surface dark:text-dark-on-surface">
                    {submittedRequest.email}
                  </span>
                  .
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmittedRequest(null);
                    setEmail('');
                    setName('');
                    setCompany('');
                    setWorry('');
                  }}
                  className="min-h-[44px] px-4 py-2 rounded border border-light-border dark:border-dark-border font-label text-label-md text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-elevated dark:hover:bg-dark-surface-elevated transition-colors cursor-pointer"
                >
                  Submit another request
                </button>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} noValidate className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                      Work email *
                    </span>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (formError) setFormError(null);
                      }}
                      placeholder="you@company.com"
                      className="min-h-[44px] rounded bg-light-background dark:bg-dark-background border border-light-border dark:border-dark-border px-3.5 text-body-md text-light-on-background dark:text-dark-on-background placeholder:text-light-muted/60 dark:placeholder:text-dark-muted/60 focus:outline-none focus:ring-2 focus:ring-light-primary dark:focus:ring-accent"
                    />
                  </label>
                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                      Name
                    </span>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Priya Nair"
                      className="min-h-[44px] rounded bg-light-background dark:bg-dark-background border border-light-border dark:border-dark-border px-3.5 text-body-md text-light-on-background dark:text-dark-on-background placeholder:text-light-muted/60 dark:placeholder:text-dark-muted/60 focus:outline-none focus:ring-2 focus:ring-light-primary dark:focus:ring-accent"
                    />
                  </label>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                      Company
                    </span>
                    <input
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Acme Technologies"
                      className="min-h-[44px] rounded bg-light-background dark:bg-dark-background border border-light-border dark:border-dark-border px-3.5 text-body-md text-light-on-background dark:text-dark-on-background placeholder:text-light-muted/60 dark:placeholder:text-dark-muted/60 focus:outline-none focus:ring-2 focus:ring-light-primary dark:focus:ring-accent"
                    />
                  </label>
                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                      Team size
                    </span>
                    <select
                      value={teamSize}
                      onChange={(e) => setTeamSize(e.target.value)}
                      className="min-h-[44px] rounded bg-light-background dark:bg-dark-background border border-light-border dark:border-dark-border px-3.5 text-body-md text-light-on-background dark:text-dark-on-background focus:outline-none focus:ring-2 focus:ring-light-primary dark:focus:ring-accent"
                    >
                      <option value="1-10">1-10</option>
                      <option value="11-50">11-50</option>
                      <option value="51-200">51-200</option>
                      <option value="201-500">201-500</option>
                      <option value="500+">500+</option>
                    </select>
                  </label>
                </div>

                <label className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between">
                    <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                      What worries you most?
                    </span>
                    <span className="font-mono text-mono-sm text-light-muted dark:text-dark-muted tabular-nums">
                      {worry.length}/500
                    </span>
                  </div>
                  <textarea
                    rows={3}
                    maxLength={500}
                    value={worry}
                    onChange={(e) => setWorry(e.target.value)}
                    placeholder="Optional (500 characters max)"
                    className="rounded bg-light-background dark:bg-dark-background border border-light-border dark:border-dark-border p-3.5 text-body-md text-light-on-background dark:text-dark-on-background placeholder:text-light-muted/60 dark:placeholder:text-dark-muted/60 focus:outline-none focus:ring-2 focus:ring-light-primary dark:focus:ring-accent"
                  />
                </label>

                {formError && (
                  <p
                    role="alert"
                    className="font-mono text-mono-sm text-[#B42318] dark:text-danger"
                  >
                    {formError}
                  </p>
                )}

                <button
                  type="submit"
                  className="min-h-[44px] px-6 py-2.5 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-md font-semibold hover:opacity-90 transition-opacity duration-150 cursor-pointer"
                >
                  Get early access
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
