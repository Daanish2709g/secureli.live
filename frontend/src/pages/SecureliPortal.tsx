import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Activity,
  Brain,
  Contrast,
  Eye,
  FileSpreadsheet,
  GitBranch,
  Layers,
  LayoutDashboard,
  Lock,
  LogOut,
  Menu,
  Rocket,
  Search,
  ShieldAlert,
  ShieldCheck,
  X,
} from 'lucide-react';
import { RoutePath } from '../data/secureliData';
import { AuthSession } from './AuthPage';
import { BrandMark } from '../components/BrandMark';
import { GuardConsolePage } from './GuardConsolePage';
import { ReadPage } from './ReadPage';
import { UnderstandPage } from './UnderstandPage';
import { TrackPage } from './TrackPage';
import { ProtectPage } from './ProtectPage';
import { ProductPage } from './ProductPage';
import { FeaturesOverviewPage } from './FeaturesOverviewPage';

export type PortalSection =
  | 'dashboard'
  | 'onboarding'
  | 'read'
  | 'understand'
  | 'track'
  | 'protect'
  | 'explorer'
  | 'integrations'
  | 'governance'
  | 'capabilities';

interface SecureliPortalProps {
  session: AuthSession;
  isDark: boolean;
  onToggleTheme: () => void;
  onSignOut: () => void;
}

const PORTAL_NAV: {
  group: string;
  items: { id: PortalSection; label: string; badge?: string; icon: React.ComponentType<{ className?: string }> }[];
}[] = [
  {
    group: 'Workspace',
    items: [
      { id: 'dashboard', label: 'Command Center', icon: LayoutDashboard },
      { id: 'onboarding', label: 'Onboarding (<10m)', badge: 'Setup', icon: Rocket },
      { id: 'explorer', label: 'Findings Explorer', icon: Search },
    ],
  },
  {
    group: 'AI Security Pipeline',
    items: [
      { id: 'read', label: '01 · Read', badge: '1–10', icon: Eye },
      { id: 'understand', label: '02 · Understand', badge: '11–20', icon: Brain },
      { id: 'track', label: '03 · Track', badge: '21–31', icon: GitBranch },
      { id: 'protect', label: '04 · Protect', badge: '32–44', icon: ShieldAlert },
    ],
  },
  {
    group: 'Platform & Compliance',
    items: [
      { id: 'integrations', label: 'Compliance & SIEM', badge: '45–54', icon: FileSpreadsheet },
      { id: 'governance', label: 'Governance & Audit', badge: '55–68', icon: Lock },
      { id: 'capabilities', label: '68 Capabilities', icon: Layers },
    ],
  },
];

export function SecureliPortal({
  session,
  isDark,
  onToggleTheme,
  onSignOut,
}: SecureliPortalProps) {
  const [section, setSection] = React.useState<PortalSection>(() =>
    session.isNewSignup ? 'onboarding' : 'dashboard'
  );
  const [mobileOpen, setMobileOpen] = React.useState(false);

  const handleInternalNavigate = (path: RoutePath) => {
    const map: Partial<Record<RoutePath, PortalSection>> = {
      '/guard': 'dashboard',
      '/read': 'read',
      '/understand': 'understand',
      '/track': 'track',
      '/protect': 'protect',
      '/product': 'explorer',
      '/features': 'capabilities',
      '/security': 'governance',
      '/auth': 'governance',
    };
    const next = map[path];
    if (next) {
      setSection(next);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const activeLabel =
    PORTAL_NAV.flatMap((g) => g.items).find((i) => i.id === section)?.label ||
    'Command Center';

  return (
    <div className="min-h-screen flex bg-light-background dark:bg-dark-background text-light-on-background dark:text-dark-on-background">
      {/* Desktop Portal Sidebar */}
      <aside className="hidden lg:flex lg:w-[272px] lg:flex-col lg:fixed lg:inset-y-0 border-r border-light-border dark:border-dark-border bg-light-surface dark:bg-dark-surface z-40">
        <div className="h-16 px-5 border-b border-light-border dark:border-dark-border flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <BrandMark size={26} />
            <span className="font-headline text-title-md tracking-tight">secureli</span>
            <span className="font-mono text-[10px] uppercase tracking-widest px-1.5 py-0.5 rounded bg-light-surface-elevated dark:bg-dark-surface-elevated border border-light-border dark:border-dark-border text-light-muted dark:text-slate-300">
              Portal
            </span>
          </div>
        </div>

        {/* Tenant Identity Card */}
        <div className="p-4 border-b border-light-border dark:border-dark-border">
          <div className="p-3.5 rounded-xl bg-light-surface-elevated/80 dark:bg-dark-surface-elevated/90 border border-light-border dark:border-dark-border space-y-1">
            <div className="flex items-center justify-between gap-2">
              <span className="font-title text-label-md text-light-on-surface dark:text-platinum truncate">
                {session.company}
              </span>
              <span className="inline-flex items-center gap-1 font-mono text-[10px] text-emerald-500">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                VPC
              </span>
            </div>
            <div className="font-mono text-mono-sm text-light-muted dark:text-dark-muted truncate">
              {session.role} · {session.region}
            </div>
          </div>
        </div>

        {/* Navigation Groups */}
        <nav aria-label="Portal navigation" className="flex-1 overflow-y-auto p-3 space-y-6">
          {PORTAL_NAV.map((group) => (
            <div key={group.group} className="space-y-1">
              <p className="px-3 font-mono text-[11px] uppercase tracking-wider text-light-muted dark:text-dark-muted mb-2">
                {group.group}
              </p>
              {group.items.map((item) => {
                const Icon = item.icon;
                const active = section === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSection(item.id)}
                    className={`relative w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-lg text-label-md transition-colors cursor-pointer ${
                      active
                        ? 'text-light-on-primary dark:text-dark-on-primary font-semibold'
                        : 'text-light-muted dark:text-dark-muted hover:text-light-on-surface dark:hover:text-platinum hover:bg-light-surface-elevated/60 dark:hover:bg-dark-surface-elevated/60'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="portal-sidebar-active"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                        className="absolute inset-0 rounded-lg bg-light-primary dark:bg-dark-primary"
                      />
                    )}
                    <span className="relative z-10 flex items-center gap-2.5 truncate">
                      <Icon className="w-4 h-4 shrink-0" />
                      <span className="truncate">{item.label}</span>
                    </span>
                    {item.badge && (
                      <span
                        className={`relative z-10 font-mono text-[10px] px-1.5 py-0.5 rounded ${
                          active
                            ? 'bg-black/15 dark:bg-black/15'
                            : 'bg-light-surface-elevated dark:bg-dark-surface-elevated'
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          ))}
        </nav>

        {/* User Footer */}
        <div className="p-4 border-t border-light-border dark:border-dark-border space-y-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-full bg-light-primary dark:bg-platinum text-light-on-primary dark:text-on-accent flex items-center justify-center font-mono text-mono-sm font-semibold shrink-0">
              {session.name.slice(0, 2).toUpperCase()}
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-label-md font-medium truncate">{session.name}</div>
              <div className="font-mono text-[11px] text-light-muted dark:text-dark-muted truncate">
                {session.email}
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={onSignOut}
            className="w-full inline-flex items-center justify-center gap-2 min-h-[38px] px-3 py-1.5 rounded-lg border border-light-border dark:border-dark-border font-label text-label-md text-light-muted dark:text-dark-muted hover:text-light-on-surface dark:hover:text-platinum hover:bg-light-surface-elevated dark:hover:bg-dark-surface-elevated transition-colors cursor-pointer"
          >
            <LogOut className="w-4 h-4" aria-hidden="true" />
            <span>Sign out to public site</span>
          </button>
        </div>
      </aside>

      {/* Main Portal Content Area */}
      <div className="flex-1 lg:pl-[272px] flex flex-col min-w-0">
        {/* Top Portal Command Bar */}
        <header className="sticky top-0 z-30 h-16 border-b border-light-border dark:border-dark-border bg-light-background/85 dark:bg-dark-background/85 backdrop-blur-md px-4 sm:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle portal navigation"
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-title text-title-md truncate">{activeLabel}</span>
                <span className="hidden sm:inline-flex items-center gap-1.5 font-mono text-[11px] px-2 py-0.5 rounded-full bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border text-light-muted dark:text-slate-300">
                  <Activity className="w-3 h-3 text-emerald-400" aria-hidden="true" />
                  <span>Data Plane Active</span>
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <div className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border font-mono text-mono-sm text-light-muted dark:text-dark-muted">
              <ShieldCheck className="w-4 h-4 text-emerald-400" aria-hidden="true" />
              <span>{session.method}</span>
            </div>
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
              className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border hover:bg-light-surface-elevated dark:hover:bg-dark-surface-elevated transition-colors cursor-pointer"
            >
              <Contrast className="w-[18px] h-[18px]" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onSignOut}
              className="lg:hidden inline-flex items-center gap-1.5 min-h-[40px] px-3 py-1.5 rounded-lg border border-light-border dark:border-dark-border font-label text-label-md cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>Sign out</span>
            </button>
          </div>
        </header>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden border-b border-light-border dark:border-dark-border bg-light-surface dark:bg-dark-surface px-4 py-4 space-y-4 overflow-hidden"
            >
              {PORTAL_NAV.map((group) => (
                <div key={group.group} className="space-y-1">
                  <p className="font-mono text-[11px] uppercase text-light-muted dark:text-dark-muted px-2">
                    {group.group}
                  </p>
                  <div className="grid grid-cols-2 gap-1.5">
                    {group.items.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setSection(item.id);
                          setMobileOpen(false);
                        }}
                        className={`text-left px-3 py-2 rounded-lg text-label-md cursor-pointer ${
                          section === item.id
                            ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-semibold'
                            : 'bg-light-surface-elevated dark:bg-dark-surface-elevated text-light-muted dark:text-dark-muted'
                        }`}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Portal View Router with Smooth Motion Transitions */}
        <main className="flex-1 cyber-grid">
          <AnimatePresence mode="wait">
            <motion.div
              key={section}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="p-4 sm:p-8 max-w-[1280px] mx-auto"
            >
              {(section === 'dashboard' ||
                section === 'onboarding' ||
                section === 'integrations' ||
                section === 'governance') && (
                <GuardConsolePage
                  session={session}
                  onNavigate={handleInternalNavigate}
                  onSignOut={onSignOut}
                  embedded
                  forcedTab={
                    section === 'onboarding'
                      ? 'onboarding'
                      : section === 'integrations'
                      ? 'integrations'
                      : section === 'governance'
                      ? 'governance'
                      : 'dashboard'
                  }
                />
              )}
              {section === 'read' && (
                <ReadPage onNavigate={handleInternalNavigate} embedded />
              )}
              {section === 'understand' && (
                <UnderstandPage onNavigate={handleInternalNavigate} embedded />
              )}
              {section === 'track' && (
                <TrackPage onNavigate={handleInternalNavigate} embedded />
              )}
              {section === 'protect' && (
                <ProtectPage onNavigate={handleInternalNavigate} embedded />
              )}
              {section === 'explorer' && (
                <ProductPage onNavigate={handleInternalNavigate} embedded />
              )}
              {section === 'capabilities' && (
                <FeaturesOverviewPage onNavigate={handleInternalNavigate} embedded />
              )}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
