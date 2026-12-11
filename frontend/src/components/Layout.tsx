import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Contrast, Menu, ShieldCheck, X } from 'lucide-react';
import { RoutePath } from '../data/secureliData';
import { AuthSession } from '../pages/AuthPage';
import { BrandMark as HexBrandMark } from './BrandMark';
import { ScrollProgressLine } from './MotionPrimitives';

interface LayoutProps {
  currentPath: RoutePath;
  onNavigate: (path: RoutePath, hash?: string) => void;
  isDark: boolean;
  onToggleTheme: () => void;
  session: AuthSession | null;
  children: React.ReactNode;
}

export function BrandMark() {
  return <HexBrandMark size={26} />;
}

export function Layout({
  currentPath,
  onNavigate,
  isDark,
  onToggleTheme,
  session,
  children,
}: LayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const navItems: { label: string; path: RoutePath }[] = [
    { label: 'Overview', path: '/features' },
    { label: 'Read', path: '/read' },
    { label: 'Understand', path: '/understand' },
    { label: 'Track', path: '/track' },
    { label: 'Protect', path: '/protect' },
    { label: 'Security', path: '/security' },
    { label: 'Pricing', path: '/pricing' },
  ];

  const footerItems: { label: string; path: RoutePath }[] = [
    { label: 'Overview', path: '/features' },
    { label: 'Read', path: '/read' },
    { label: 'Understand', path: '/understand' },
    { label: 'Track', path: '/track' },
    { label: 'Protect', path: '/protect' },
    { label: 'AI Guard', path: '/guard' },
    { label: 'Product', path: '/product' },
    { label: 'Security', path: '/security' },
    { label: 'Pricing', path: '/pricing' },
    { label: 'About', path: '/about' },
    { label: 'Privacy', path: '/privacy' },
    { label: 'Terms', path: '/terms' },
  ];

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    path: RoutePath,
    hash?: string
  ) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(path, hash);
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-background dark:bg-dark-background text-light-on-background dark:text-dark-on-background">
      <ScrollProgressLine />
      {/* 1. Sticky Nav with background blur */}
      <header className="sticky top-0 z-50 border-b border-light-border dark:border-dark-border bg-light-background/80 dark:bg-dark-background/80 backdrop-blur-xl">
        <div className="max-w-[1200px] mx-auto px-6 sm:px-8 h-16 flex items-center justify-between gap-6">
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, '/')}
            className="flex items-center gap-2.5 font-headline text-title-md tracking-tight text-light-on-background dark:text-dark-on-background whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-accent rounded"
          >
            <BrandMark />
            <span className="platinum-text font-semibold">secureli</span>
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-2"
          >
            {navItems.map((item) => {
              const active = currentPath === item.path;
              return (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => handleLinkClick(e, item.path)}
                  className={`relative text-body-md whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-accent rounded-lg px-3 py-1.5 ${
                    active
                      ? 'text-light-on-background dark:text-platinum font-medium'
                      : 'text-light-muted dark:text-dark-muted hover:text-light-on-background dark:hover:text-platinum'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="public-nav-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      className="absolute inset-0 rounded-lg bg-light-surface-elevated dark:bg-dark-surface-elevated border border-light-border dark:border-dark-border"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              id="theme-toggle"
              onClick={onToggleTheme}
              aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
              title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="inline-flex items-center justify-center w-[44px] h-[44px] rounded-lg bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-elevated dark:hover:bg-dark-surface-elevated transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-accent cursor-pointer"
            >
              <Contrast className="w-[18px] h-[18px]" aria-hidden="true" />
            </button>
            {session && (
              <a
                href="/auth"
                onClick={(e) => handleLinkClick(e, '/auth')}
                title={`Signed in as ${session.email}`}
                className="hidden sm:inline-flex items-center gap-1.5 min-h-[44px] px-3 py-2 rounded-lg bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border font-mono text-mono-sm text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-elevated dark:hover:bg-dark-surface-elevated transition-colors whitespace-nowrap shrink-0"
              >
                <ShieldCheck className="w-4 h-4 text-emerald-400" aria-hidden="true" />
                <span>{session.company}</span>
              </a>
            )}
            <a
              href={session ? '/guard' : '/auth'}
              onClick={(e) => handleLinkClick(e, session ? '/guard' : '/auth')}
              className="relative overflow-hidden sheen-hover inline-flex items-center justify-center min-h-[44px] px-4 py-2 rounded-lg bg-light-primary dark:bg-gradient-to-b dark:from-white dark:to-slate-300 text-light-on-primary dark:text-on-accent font-label text-label-md font-semibold hover:opacity-95 transition-all duration-150 whitespace-nowrap shrink-0 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-accent"
            >
              Try our AI security guard
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="lg:hidden inline-flex items-center justify-center w-[44px] h-[44px] rounded-lg bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border text-light-on-surface dark:text-dark-on-surface"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.nav
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              aria-label="Mobile navigation"
              className="lg:hidden border-t border-light-border dark:border-dark-border bg-light-surface dark:bg-dark-surface px-6 py-4 flex flex-col gap-2 overflow-hidden"
            >
              {[
                ...navItems,
                { label: 'Product Explorer', path: '/product' as RoutePath },
                { label: 'Sign in / Sign up', path: '/auth' as RoutePath },
              ].map((item) => (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => handleLinkClick(e, item.path)}
                  className={`min-h-[44px] flex items-center text-body-md font-medium ${
                    currentPath === item.path
                      ? 'text-light-primary dark:text-platinum'
                      : 'text-light-muted dark:text-dark-muted'
                  }`}
                >
                  {item.label}
                </a>
              ))}
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      <main className="flex-1">{children}</main>

      {/* 12. Footer */}
      <footer className="border-t border-light-border dark:border-dark-border py-12">
        <div className="max-w-[1200px] mx-auto px-6 sm:px-8 flex flex-wrap items-center justify-between gap-6">
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, '/')}
            className="font-mono text-mono-sm text-light-muted dark:text-dark-muted hover:text-light-on-background dark:hover:text-dark-on-background transition-colors"
          >
            © 2026 secureli.
          </a>
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-6 text-body-md text-light-muted dark:text-dark-muted"
          >
            {footerItems.map((item) => (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => handleLinkClick(e, item.path)}
                className={`whitespace-nowrap shrink-0 transition-colors hover:text-light-on-background dark:hover:text-dark-on-background ${
                  currentPath === item.path
                    ? 'text-light-on-background dark:text-dark-on-background font-medium'
                    : ''
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </footer>
    </div>
  );
}
