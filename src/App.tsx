import React from 'react';
import { Layout } from './components/Layout';
import { RoutePath } from './data/secureliData';
import { HomePage } from './pages/HomePage';
import { ProductPage } from './pages/ProductPage';
import {
  AboutPage,
  PricingPage,
  PrivacyPage,
  SecurityPage,
  TermsPage,
} from './pages/SecondaryPages';

const VALID_PATHS: RoutePath[] = [
  '/',
  '/product',
  '/security',
  '/pricing',
  '/about',
  '/privacy',
  '/terms',
];

function parsePath(pathname: string): RoutePath {
  return VALID_PATHS.includes(pathname as RoutePath)
    ? (pathname as RoutePath)
    : '/';
}

export default function App() {
  const [currentPath, setCurrentPath] = React.useState<RoutePath>(() =>
    parsePath(window.location.pathname)
  );
  const [isDark, setIsDark] = React.useState<boolean>(() =>
    document.documentElement.classList.contains('dark')
  );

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

  return (
    <Layout
      currentPath={currentPath}
      onNavigate={handleNavigate}
      isDark={isDark}
      onToggleTheme={handleToggleTheme}
    >
      {currentPath === '/' && <HomePage onNavigate={handleNavigate} />}
      {currentPath === '/product' && <ProductPage onNavigate={handleNavigate} />}
      {currentPath === '/security' && <SecurityPage onNavigate={handleNavigate} />}
      {currentPath === '/pricing' && <PricingPage onNavigate={handleNavigate} />}
      {currentPath === '/about' && <AboutPage onNavigate={handleNavigate} />}
      {currentPath === '/privacy' && <PrivacyPage />}
      {currentPath === '/terms' && <TermsPage />}
    </Layout>
  );
}
