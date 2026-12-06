import React from 'react';
import { Contrast, Menu, X } from 'lucide-react';
import { RoutePath } from '../data/secureliData';

interface LayoutProps {
  currentPath: RoutePath;
  onNavigate: (path: RoutePath, hash?: string) => void;
  isDark: boolean;
  onToggleTheme: () => void;
  children: React.ReactNode;
}

export function BrandMark() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="64 64 384 384"
      width="24"
      height="24"
      aria-hidden="true"
      className="shrink-0"
    >
      <path
        d="M371 229.5 A118 118 0 1 1 282.5 141"
        fill="none"
        className="stroke-light-primary dark:stroke-accent"
        strokeWidth="34"
        strokeLinecap="round"
      />
      <circle cx="256" cy="256" r="48" className="fill-light-primary dark:fill-accent" />
      <circle
        cx="376"
        cy="136"
        r="15"
        className="fill-light-primary dark:fill-accent"
        fillOpacity="0.75"
      />
      <circle
        cx="414"
        cy="98"
        r="9"
        className="fill-light-primary dark:fill-accent"
        fillOpacity="0.4"
      />
    </svg>
  );
}

export function Layout({
  currentPath,
  onNavigate,
  isDark,
  onToggleTheme,
  children,
}: LayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const navItems: { label: string; path: RoutePath }[] = [
    { label: 'Product', path: '/product' },
    { label: 'Security', path: '/security' },
    { label: 'Pricing', path: '/pricing' },
  ];

  const footerItems: { label: string; path: RoutePath }[] = [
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
      {/* 1. Sticky Nav with background blur */}
      <header className="sticky top-0 z-50 border-b border-light-border dark:border-dark-border bg-light-background/80 dark:bg-dark-background/80 backdrop-blur-md">
        <div className="max-w-[1200px] mx-auto px-6 sm:px-8 h-16 flex items-center justify-between gap-6">
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, '/')}
            className="flex items-center gap-2.5 font-headline text-title-md tracking-tight text-light-on-background dark:text-dark-on-background whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-accent rounded"
          >
            <BrandMark />
            <span>secureli</span>
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-8"
          >
            {navItems.map((item) => {
              const active = currentPath === item.path;
              return (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => handleLinkClick(e, item.path)}
                  className={`text-body-md whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-accent rounded px-1 py-0.5 ${
                    active
                      ? 'text-light-on-background dark:text-dark-on-background font-medium underline underline-offset-8 decoration-light-primary dark:decoration-accent'
                      : 'text-light-muted dark:text-dark-muted hover:text-light-on-background dark:hover:text-dark-on-background'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              id="theme-toggle"
              onClick={onToggleTheme}
              aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
              title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="inline-flex items-center justify-center w-[44px] h-[44px] rounded bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-elevated dark:hover:bg-dark-surface-elevated transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-accent cursor-pointer"
            >
              <Contrast className="w-[18px] h-[18px]" aria-hidden="true" />
            </button>
            <a
              href="/#early-access"
              onClick={(e) => handleLinkClick(e, '/', 'early-access')}
              className="inline-flex items-center justify-center min-h-[44px] px-4 py-2 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-md font-semibold hover:opacity-90 transition-opacity duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-accent"
            >
              Get early access
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden inline-flex items-center justify-center w-[44px] h-[44px] rounded bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border text-light-on-surface dark:text-dark-on-surface"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="md:hidden border-t border-light-border dark:border-dark-border bg-light-surface dark:bg-dark-surface px-6 py-4 flex flex-col gap-3"
          >
            {navItems.map((item) => (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => handleLinkClick(e, item.path)}
                className={`min-h-[44px] flex items-center text-body-md font-medium ${
                  currentPath === item.path
                    ? 'text-light-primary dark:text-accent'
                    : 'text-light-muted dark:text-dark-muted'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>
        )}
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
