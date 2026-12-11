import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Layout } from './components/Layout';
import { RoutePath } from './data/secureliData';
import { AuthPage, AuthSession } from './pages/AuthPage';
import { FeaturesOverviewPage } from './pages/FeaturesOverviewPage';
import { HomePage } from './pages/HomePage';
import { ProductPage } from './pages/ProductPage';
import { ProtectPage } from './pages/ProtectPage';
import { ReadPage } from './pages/ReadPage';
import {
  AboutPage,
  PricingPage,
  PrivacyPage,
  SecurityPage,
  TermsPage,
} from './pages/SecondaryPages';
import { SecureliPortal } from './pages/SecureliPortal';
import { TrackPage } from './pages/TrackPage';
import { UnderstandPage } from './pages/UnderstandPage';

const VALID_PATHS: RoutePath[] = [
  '/',
  '/auth',
  '/features',
  '/read',
  '/understand',
  '/track',
  '/protect',
  '/guard',
  '/product',
  '/security',
  '/pricing',
  '/about',
  '/privacy',
  '/terms',
];

const SESSION_KEY = 'secureli_auth_session';

function parsePath(pathname: string): RoutePath {
  return VALID_PATHS.includes(pathname as RoutePath)
    ? (pathname as RoutePath)
    : '/';
}

function loadSession(): AuthSession | null {
  try {
    const raw = window.sessionStorage.getItem(SESSION_KEY);
    return raw ? (JSON.parse(raw) as AuthSession) : null;
  } catch {
    return null;
  }
}

export default function App() {
  const [currentPath, setCurrentPath] = React.useState<RoutePath>(() =>
    parsePath(window.location.pathname)
  );
  const [isDark, setIsDark] = React.useState<boolean>(() =>
    document.documentElement.classList.contains('dark')
  );
  const [session, setSession] = React.useState<AuthSession | null>(() => loadSession());

  React.useEffect(() => {
    const onPopState = () => {
      setCurrentPath(parsePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const handleToggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    if (next) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const handleNavigate = (path: RoutePath, hash?: string) => {
    if (path !== currentPath) {
      window.history.pushState({}, '', hash ? `${path}#${hash}` : path);
      setCurrentPath(path);
    }

    if (hash) {
      requestAnimationFrame(() => {
        setTimeout(() => {
          const el = document.getElementById(hash);
          el?.scrollIntoView({ behavior: 'smooth' });
        }, 40);
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleAuthenticate = (nextSession: AuthSession, _destination: RoutePath) => {
    setSession(nextSession);
    try {
      window.sessionStorage.setItem(SESSION_KEY, JSON.stringify(nextSession));
    } catch {
      // Ignore storage errors in restricted environments
    }
    window.history.pushState({}, '', '/guard');
    setCurrentPath('/guard');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSignOut = () => {
    setSession(null);
    try {
      window.sessionStorage.removeItem(SESSION_KEY);
    } catch {
      // Ignore storage errors
    }
    window.history.pushState({}, '', '/');
    setCurrentPath('/');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Once logged in, show the dedicated Secureli Portal exclusively (no pre-signin site)
  if (session) {
    return (
      <SecureliPortal
        session={session}
        isDark={isDark}
        onToggleTheme={handleToggleTheme}
        onSignOut={handleSignOut}
      />
    );
  }

  return (
    <Layout
      currentPath={currentPath}
      onNavigate={handleNavigate}
      isDark={isDark}
      onToggleTheme={handleToggleTheme}
      session={null}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={currentPath}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        >
          {currentPath === '/' && <HomePage onNavigate={handleNavigate} />}
          {(currentPath === '/auth' || currentPath === '/guard') && (
            <AuthPage
              session={null}
              onAuthenticate={handleAuthenticate}
              onSignOut={handleSignOut}
              onNavigate={handleNavigate}
            />
          )}
          {currentPath === '/features' && <FeaturesOverviewPage onNavigate={handleNavigate} />}
          {currentPath === '/read' && <ReadPage onNavigate={handleNavigate} />}
          {currentPath === '/understand' && <UnderstandPage onNavigate={handleNavigate} />}
          {currentPath === '/track' && <TrackPage onNavigate={handleNavigate} />}
          {currentPath === '/protect' && <ProtectPage onNavigate={handleNavigate} />}
          {currentPath === '/product' && <ProductPage onNavigate={handleNavigate} />}
          {currentPath === '/security' && <SecurityPage onNavigate={handleNavigate} />}
          {currentPath === '/pricing' && <PricingPage onNavigate={handleNavigate} />}
          {currentPath === '/about' && <AboutPage onNavigate={handleNavigate} />}
          {currentPath === '/privacy' && <PrivacyPage />}
          {currentPath === '/terms' && <TermsPage />}
        </motion.div>
      </AnimatePresence>
    </Layout>
  );
}
