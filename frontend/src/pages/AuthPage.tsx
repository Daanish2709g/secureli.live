import React from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  CheckCircle2,
  KeyRound,
  Lock,
  LogOut,
  Mail,
  Shield,
  ShieldCheck,
  Sparkles,
  UserPlus,
} from 'lucide-react';
import { RoutePath } from '../data/secureliData';
import { BrandMark } from '../components/BrandMark';
import { SpotlightCard } from '../components/MotionPrimitives';

export interface AuthSession {
  email: string;
  name: string;
  company: string;
  role: 'Admin' | 'Analyst' | 'Read-only' | 'Auditor';
  method: 'Password + MFA' | 'Sign up + MFA' | 'SAML / OIDC SSO';
  region: string;
  isNewSignup?: boolean;
}

interface AuthPageProps {
  session: AuthSession | null;
  onAuthenticate: (session: AuthSession, destination: RoutePath) => void;
  onSignOut: () => void;
  onNavigate: (path: RoutePath, hash?: string) => void;
}

type AuthTab = 'signin' | 'signup' | 'sso' | 'reset';

export function AuthPage({
  session,
  onAuthenticate,
  onSignOut,
  onNavigate,
}: AuthPageProps) {
  const [tab, setTab] = React.useState<AuthTab>('signin');
  const [mfaPending, setMfaPending] = React.useState<AuthSession | null>(null);
  const [mfaCode, setMfaCode] = React.useState('');
  const [requireMfa, setRequireMfa] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);
  const [resetSent, setResetSent] = React.useState(false);

  // Sign in fields
  const [loginEmail, setLoginEmail] = React.useState('');
  const [loginPassword, setLoginPassword] = React.useState('');

  // Sign up fields
  const [signupName, setSignupName] = React.useState('');
  const [signupEmail, setSignupEmail] = React.useState('');
  const [signupCompany, setSignupCompany] = React.useState('');
  const [signupPassword, setSignupPassword] = React.useState('');
  const [signupRole, setSignupRole] = React.useState<AuthSession['role']>('Admin');
  const [signupRegion, setSignupRegion] = React.useState('us-east-1 (US)');

  // SSO fields
  const [ssoProvider, setSsoProvider] = React.useState('Okta SAML 2.0');
  const [ssoDomain, setSsoDomain] = React.useState('');

  // Reset field
  const [resetEmail, setResetEmail] = React.useState('');

  const completeOrPromptMfa = (candidate: AuthSession) => {
    setError(null);
    if (requireMfa && candidate.method !== 'SAML / OIDC SSO') {
      setMfaPending(candidate);
      setMfaCode('');
      return;
    }
    onAuthenticate(candidate, '/guard');
  };

  const handleSignInSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(loginEmail.trim())) {
      setError('Enter a valid work email address to sign in.');
      return;
    }
    if (loginPassword.trim().length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    const localName = loginEmail.split('@')[0].replace(/[._-]/g, ' ');
    const domain = loginEmail.split('@')[1]?.split('.')[0] || 'Acme';
    completeOrPromptMfa({
      email: loginEmail.trim(),
      name: localName.charAt(0).toUpperCase() + localName.slice(1),
      company: domain.charAt(0).toUpperCase() + domain.slice(1),
      role: 'Admin',
      method: 'Password + MFA',
      region: 'us-east-1 (US)',
      isNewSignup: false,
    });
  };

  const handleSignUpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!signupName.trim()) {
      setError('Enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(signupEmail.trim())) {
      setError('Enter a valid work email address.');
      return;
    }
    if (!signupCompany.trim()) {
      setError('Enter your company or workspace name.');
      return;
    }
    if (signupPassword.trim().length < 8) {
      setError('Create a password with at least 8 characters.');
      return;
    }
    completeOrPromptMfa({
      email: signupEmail.trim(),
      name: signupName.trim(),
      company: signupCompany.trim(),
      role: signupRole,
      method: 'Sign up + MFA',
      region: signupRegion,
      isNewSignup: true,
    });
  };

  const handleSsoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = ssoDomain.trim().replace(/^@/, '');
    if (!cleaned || !cleaned.includes('.')) {
      setError('Enter your corporate SSO domain (e.g. acme.com).');
      return;
    }
    onAuthenticate(
      {
        email: `security@${cleaned}`,
        name: 'Workspace Security Lead',
        company: cleaned.split('.')[0].toUpperCase(),
        role: 'Admin',
        method: 'SAML / OIDC SSO',
        region: 'us-east-1 (US)',
        isNewSignup: false,
      },
      '/guard'
    );
  };

  const handleVerifyMfa = (e: React.FormEvent) => {
    e.preventDefault();
    if (!mfaPending) return;
    if (mfaCode.trim().length < 6) {
      setError('Enter the 6-digit authenticator code (or click "Use demo code").');
      return;
    }
    onAuthenticate(mfaPending, '/guard');
  };

  const handleDemoAccess = () => {
    onAuthenticate(
      {
        email: 'priya@acme.io',
        name: 'Priya Nair',
        company: 'Acme Technologies',
        role: 'Admin',
        method: 'Password + MFA',
        region: 'ap-south-1 (Mumbai)',
        isNewSignup: true,
      },
      '/guard'
    );
  };

  return (
    <div className="py-14 sm:py-20 hero-grain cyber-grid">
      <div className="max-w-[1200px] mx-auto px-6 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left context column */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-5 space-y-6"
        >
          <div className="inline-flex items-center gap-3">
            <BrandMark size={38} animated />
            <p className="font-mono text-mono-sm text-light-primary dark:text-platinum">
              Secureli Portal · Authentication
            </p>
          </div>
          <h1 className="font-display text-headline-lg platinum-text text-balance">
            Sign in to enter your Secureli Security Portal.
          </h1>
          <p className="text-body-lg text-light-muted dark:text-dark-muted">
            Once authenticated, your workspace transitions directly into the dedicated
            Secureli AI Security Guard Portal—separate from the public site.
          </p>

          <SpotlightCard className="p-6 space-y-4">
            <h2 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
              Built-in access &amp; tenant isolation
            </h2>
            <ul className="space-y-3 text-body-md text-light-muted dark:text-dark-muted">
              <li className="flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-emerald-400 mt-1 shrink-0" />
                <span>MFA &amp; Enterprise SSO (SAML 2.0 / OIDC) enforced from day one.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Lock className="w-4 h-4 text-light-primary dark:text-platinum mt-1 shrink-0" />
                <span>Multi-tenant Row-Level Security with per-tenant encryption keys.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-light-primary dark:text-platinum mt-1 shrink-0" />
                <span>RBAC roles: Admin, Analyst, Read-only, and Auditor.</span>
              </li>
            </ul>
          </SpotlightCard>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={handleDemoAccess}
              className="relative overflow-hidden sheen-hover inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-lg bg-light-primary dark:bg-gradient-to-b dark:from-white dark:to-slate-300 text-light-on-primary dark:text-on-accent font-label text-label-md font-semibold hover:opacity-95 transition-opacity cursor-pointer shadow-md"
            >
              <Sparkles className="w-4 h-4" aria-hidden="true" />
              <span>Instant demo login (Enter Portal)</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/features')}
              className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-lg border border-light-border dark:border-dark-border font-label text-label-md text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-elevated dark:hover:bg-dark-surface-elevated transition-colors cursor-pointer"
            >
              <span>Explore all 68 features</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </motion.div>

        {/* Right interactive Auth Card */}
        <div className="lg:col-span-7 space-y-6">
          {session && (
            <div className="rounded-[14px] bg-light-surface dark:bg-dark-surface border border-light-primary/50 dark:border-accent/50 p-5 flex flex-wrap items-center justify-between gap-4">
              <div className="space-y-1">
                <p className="font-mono text-mono-sm text-light-primary dark:text-accent">
                  Active session · {session.method}
                </p>
                <p className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                  {session.name} ({session.email})
                </p>
                <p className="text-body-md text-light-muted dark:text-dark-muted">
                  Tenant: {session.company} · Role: {session.role} · {session.region}
                </p>
              </div>
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => onNavigate('/guard')}
                  className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-md font-semibold hover:opacity-90 cursor-pointer"
                >
                  <span>Open AI Security Guard</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={onSignOut}
                  className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-2 rounded border border-light-border dark:border-dark-border font-label text-label-md text-light-muted dark:text-dark-muted hover:text-light-on-surface dark:hover:text-dark-on-surface cursor-pointer"
                >
                  <LogOut className="w-4 h-4" aria-hidden="true" />
                  <span>Sign out</span>
                </button>
              </div>
            </div>
          )}

          <div className="rounded-[14px] bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border p-6 sm:p-8 space-y-6">
            {mfaPending ? (
              <form onSubmit={handleVerifyMfa} className="space-y-5">
                <div className="flex items-center justify-between gap-4 pb-4 border-b border-light-border dark:border-dark-border">
                  <div>
                    <p className="font-mono text-mono-sm text-light-primary dark:text-accent">
                      Step 2 of 2 · Multi-Factor Authentication
                    </p>
                    <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                      Verify authenticator code
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setMfaPending(null);
                      setError(null);
                    }}
                    className="font-mono text-mono-sm text-light-muted dark:text-dark-muted hover:underline cursor-pointer"
                  >
                    Back
                  </button>
                </div>

                <p className="text-body-md text-light-muted dark:text-dark-muted">
                  Enter the 6-digit TOTP code for{' '}
                  <span className="font-mono text-light-on-surface dark:text-dark-on-surface">
                    {mfaPending.email}
                  </span>{' '}
                  ({mfaPending.company}).
                </p>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                    6-digit MFA code
                  </span>
                  <input
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    value={mfaCode}
                    onChange={(e) => {
                      setMfaCode(e.target.value.replace(/\D/g, ''));
                      setError(null);
                    }}
                    placeholder="482910"
                    className="min-h-[44px] rounded bg-light-background dark:bg-dark-background border border-light-border dark:border-dark-border px-3.5 font-mono text-body-lg tracking-widest text-light-on-background dark:text-dark-on-background focus:outline-none focus:ring-2 focus:ring-light-primary dark:focus:ring-accent"
                  />
                </label>

                {error && (
                  <p role="alert" className="font-mono text-mono-sm text-[#B42318] dark:text-danger">
                    {error}
                  </p>
                )}

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="submit"
                    className="min-h-[44px] px-6 py-2.5 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-md font-semibold hover:opacity-90 cursor-pointer"
                  >
                    Verify &amp; enter AI Security Guard
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMfaCode('482910');
                      setError(null);
                    }}
                    className="min-h-[44px] px-4 py-2 rounded border border-light-border dark:border-dark-border font-mono text-mono-sm text-light-muted dark:text-dark-muted hover:text-light-on-surface dark:hover:text-dark-on-surface cursor-pointer"
                  >
                    Fill demo code (482910)
                  </button>
                </div>
              </form>
            ) : (
              <>
                {/* Mode selector tabs */}
                <div className="flex flex-wrap items-center gap-1 p-1 bg-light-surface-elevated dark:bg-dark-surface-elevated border border-light-border dark:border-dark-border rounded-lg">
                  {[
                    { id: 'signin' as AuthTab, label: 'Sign in / Login' },
                    { id: 'signup' as AuthTab, label: 'Sign up' },
                    { id: 'sso' as AuthTab, label: 'SSO (SAML / OIDC)' },
                    { id: 'reset' as AuthTab, label: 'Forgot password' },
                  ].map((item) => {
                    const active = tab === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setTab(item.id);
                          setError(null);
                          setResetSent(false);
                        }}
                        className={`px-3.5 py-2 text-label-md rounded transition-colors cursor-pointer whitespace-nowrap ${
                          active
                            ? 'bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface font-semibold'
                            : 'text-light-muted dark:text-dark-muted hover:text-light-on-surface dark:hover:text-dark-on-surface'
                        }`}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>

                {tab === 'signin' && (
                  <form onSubmit={handleSignInSubmit} noValidate className="space-y-4">
                    <div className="flex items-center gap-2 font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                      <KeyRound className="w-5 h-5 text-light-primary dark:text-accent" aria-hidden="true" />
                      <span>Login to your Secureli control plane</span>
                    </div>

                    <label className="flex flex-col gap-1.5">
                      <span className="font-label text-label-md">Work email *</span>
                      <input
                        type="email"
                        value={loginEmail}
                        onChange={(e) => {
                          setLoginEmail(e.target.value);
                          setError(null);
                        }}
                        placeholder="priya@acme.io"
                        className="min-h-[44px] rounded bg-light-background dark:bg-dark-background border border-light-border dark:border-dark-border px-3.5 text-body-md focus:outline-none focus:ring-2 focus:ring-light-primary dark:focus:ring-accent"
                      />
                    </label>

                    <label className="flex flex-col gap-1.5">
                      <div className="flex items-center justify-between">
                        <span className="font-label text-label-md">Password *</span>
                        <button
                          type="button"
                          onClick={() => setTab('reset')}
                          className="font-mono text-mono-sm text-light-primary dark:text-accent hover:underline cursor-pointer"
                        >
                          Forgot password?
                        </button>
                      </div>
                      <input
                        type="password"
                        value={loginPassword}
                        onChange={(e) => {
                          setLoginPassword(e.target.value);
                          setError(null);
                        }}
                        placeholder="••••••••••••"
                        className="min-h-[44px] rounded bg-light-background dark:bg-dark-background border border-light-border dark:border-dark-border px-3.5 text-body-md focus:outline-none focus:ring-2 focus:ring-light-primary dark:focus:ring-accent"
                      />
                    </label>

                    <label className="flex items-center gap-2.5 text-body-md text-light-muted dark:text-dark-muted cursor-pointer">
                      <input
                        type="checkbox"
                        checked={requireMfa}
                        onChange={(e) => setRequireMfa(e.target.checked)}
                        className="w-4 h-4 accent-light-primary dark:accent-accent"
                      />
                      <span>Enforce MFA TOTP verification step (Feature #55)</span>
                    </label>

                    {error && (
                      <p role="alert" className="font-mono text-mono-sm text-[#B42318] dark:text-danger">
                        {error}
                      </p>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                      <button
                        type="submit"
                        className="min-h-[44px] px-6 py-2.5 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-md font-semibold hover:opacity-90 cursor-pointer"
                      >
                        Sign in to AI Security Guard
                      </button>
                      <button
                        type="button"
                        onClick={() => setTab('signup')}
                        className="font-label text-label-md text-light-muted dark:text-dark-muted hover:text-light-on-surface dark:hover:text-dark-on-surface cursor-pointer"
                      >
                        New team? Create account
                      </button>
                    </div>
                  </form>
                )}

                {tab === 'signup' && (
                  <form onSubmit={handleSignUpSubmit} noValidate className="space-y-4">
                    <div className="flex items-center gap-2 font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                      <UserPlus className="w-5 h-5 text-light-primary dark:text-accent" aria-hidden="true" />
                      <span>Create your tenant &amp; start 10-minute onboarding</span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <label className="flex flex-col gap-1.5">
                        <span className="font-label text-label-md">Full name *</span>
                        <input
                          type="text"
                          value={signupName}
                          onChange={(e) => {
                            setSignupName(e.target.value);
                            setError(null);
                          }}
                          placeholder="Priya Nair"
                          className="min-h-[44px] rounded bg-light-background dark:bg-dark-background border border-light-border dark:border-dark-border px-3.5 text-body-md focus:outline-none focus:ring-2 focus:ring-light-primary dark:focus:ring-accent"
                        />
                      </label>
                      <label className="flex flex-col gap-1.5">
                        <span className="font-label text-label-md">Work email *</span>
                        <input
                          type="email"
                          value={signupEmail}
                          onChange={(e) => {
                            setSignupEmail(e.target.value);
                            setError(null);
                          }}
                          placeholder="priya@acme.io"
                          className="min-h-[44px] rounded bg-light-background dark:bg-dark-background border border-light-border dark:border-dark-border px-3.5 text-body-md focus:outline-none focus:ring-2 focus:ring-light-primary dark:focus:ring-accent"
                        />
                      </label>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <label className="flex flex-col gap-1.5">
                        <span className="font-label text-label-md">Company / Tenant name *</span>
                        <input
                          type="text"
                          value={signupCompany}
                          onChange={(e) => {
                            setSignupCompany(e.target.value);
                            setError(null);
                          }}
                          placeholder="Acme Technologies"
                          className="min-h-[44px] rounded bg-light-background dark:bg-dark-background border border-light-border dark:border-dark-border px-3.5 text-body-md focus:outline-none focus:ring-2 focus:ring-light-primary dark:focus:ring-accent"
                        />
                      </label>
                      <label className="flex flex-col gap-1.5">
                        <span className="font-label text-label-md">Password (min 8 chars) *</span>
                        <input
                          type="password"
                          value={signupPassword}
                          onChange={(e) => {
                            setSignupPassword(e.target.value);
                            setError(null);
                          }}
                          placeholder="••••••••••••"
                          className="min-h-[44px] rounded bg-light-background dark:bg-dark-background border border-light-border dark:border-dark-border px-3.5 text-body-md focus:outline-none focus:ring-2 focus:ring-light-primary dark:focus:ring-accent"
                        />
                      </label>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <label className="flex flex-col gap-1.5">
                        <span className="font-label text-label-md">Initial RBAC role</span>
                        <select
                          value={signupRole}
                          onChange={(e) => setSignupRole(e.target.value as AuthSession['role'])}
                          className="min-h-[44px] rounded bg-light-background dark:bg-dark-background border border-light-border dark:border-dark-border px-3.5 text-body-md focus:outline-none focus:ring-2 focus:ring-light-primary dark:focus:ring-accent"
                        >
                          <option value="Admin">Admin</option>
                          <option value="Analyst">Analyst</option>
                          <option value="Read-only">Read-only</option>
                          <option value="Auditor">Auditor</option>
                        </select>
                      </label>
                      <label className="flex flex-col gap-1.5">
                        <span className="font-label text-label-md">Data residency region</span>
                        <select
                          value={signupRegion}
                          onChange={(e) => setSignupRegion(e.target.value)}
                          className="min-h-[44px] rounded bg-light-background dark:bg-dark-background border border-light-border dark:border-dark-border px-3.5 text-body-md focus:outline-none focus:ring-2 focus:ring-light-primary dark:focus:ring-accent"
                        >
                          <option value="us-east-1 (US)">us-east-1 (US)</option>
                          <option value="eu-central-1 (Frankfurt)">eu-central-1 (Frankfurt)</option>
                          <option value="ap-south-1 (Mumbai)">ap-south-1 (Mumbai)</option>
                        </select>
                      </label>
                    </div>

                    {error && (
                      <p role="alert" className="font-mono text-mono-sm text-[#B42318] dark:text-danger">
                        {error}
                      </p>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                      <button
                        type="submit"
                        className="min-h-[44px] px-6 py-2.5 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-md font-semibold hover:opacity-90 cursor-pointer"
                      >
                        Create account &amp; launch Guard
                      </button>
                      <button
                        type="button"
                        onClick={() => setTab('signin')}
                        className="font-label text-label-md text-light-muted dark:text-dark-muted hover:text-light-on-surface dark:hover:text-dark-on-surface cursor-pointer"
                      >
                        Already have an account? Sign in
                      </button>
                    </div>
                  </form>
                )}

                {tab === 'sso' && (
                  <form onSubmit={handleSsoSubmit} noValidate className="space-y-4">
                    <div className="flex items-center gap-2 font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                      <Shield className="w-5 h-5 text-light-primary dark:text-accent" aria-hidden="true" />
                      <span>Enterprise Single Sign-On (SAML 2.0 / OIDC)</span>
                    </div>
                    <p className="text-body-md text-light-muted dark:text-dark-muted">
                      Authenticate via your corporate identity provider with enforced
                      per-tenant RLS isolation and SCIM group mapping.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <label className="flex flex-col gap-1.5">
                        <span className="font-label text-label-md">Identity Provider</span>
                        <select
                          value={ssoProvider}
                          onChange={(e) => setSsoProvider(e.target.value)}
                          className="min-h-[44px] rounded bg-light-background dark:bg-dark-background border border-light-border dark:border-dark-border px-3.5 text-body-md focus:outline-none focus:ring-2 focus:ring-light-primary dark:focus:ring-accent"
                        >
                          <option value="Okta SAML 2.0">Okta SAML 2.0</option>
                          <option value="Google Workspace OIDC">Google Workspace OIDC</option>
                          <option value="Microsoft Entra ID">Microsoft Entra ID</option>
                          <option value="Generic OIDC">Generic OIDC</option>
                        </select>
                      </label>
                      <label className="flex flex-col gap-1.5">
                        <span className="font-label text-label-md">Corporate domain *</span>
                        <input
                          type="text"
                          value={ssoDomain}
                          onChange={(e) => {
                            setSsoDomain(e.target.value);
                            setError(null);
                          }}
                          placeholder="acme.io"
                          className="min-h-[44px] rounded bg-light-background dark:bg-dark-background border border-light-border dark:border-dark-border px-3.5 text-body-md focus:outline-none focus:ring-2 focus:ring-light-primary dark:focus:ring-accent"
                        />
                      </label>
                    </div>

                    {error && (
                      <p role="alert" className="font-mono text-mono-sm text-[#B42318] dark:text-danger">
                        {error}
                      </p>
                    )}

                    <button
                      type="submit"
                      className="min-h-[44px] px-6 py-2.5 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-md font-semibold hover:opacity-90 cursor-pointer"
                    >
                      Continue with {ssoProvider}
                    </button>
                  </form>
                )}

                {tab === 'reset' && (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(resetEmail.trim())) {
                        setError('Enter a valid work email address.');
                        return;
                      }
                      setError(null);
                      setResetSent(true);
                    }}
                    noValidate
                    className="space-y-4"
                  >
                    <div className="flex items-center gap-2 font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                      <Mail className="w-5 h-5 text-light-primary dark:text-accent" aria-hidden="true" />
                      <span>Reset your password</span>
                    </div>
                    {resetSent ? (
                      <div className="p-4 rounded bg-light-surface-elevated dark:bg-dark-surface-elevated border border-light-border dark:border-dark-border space-y-2">
                        <p className="font-mono text-mono-sm text-light-primary dark:text-accent">
                          Recovery link queued
                        </p>
                        <p className="text-body-md text-light-muted dark:text-dark-muted">
                          If an account exists for <span className="font-mono">{resetEmail}</span>,
                          a password reset link has been logged for verification.
                        </p>
                      </div>
                    ) : (
                      <>
                        <label className="flex flex-col gap-1.5">
                          <span className="font-label text-label-md">Work email *</span>
                          <input
                            type="email"
                            value={resetEmail}
                            onChange={(e) => {
                              setResetEmail(e.target.value);
                              setError(null);
                            }}
                            placeholder="priya@acme.io"
                            className="min-h-[44px] rounded bg-light-background dark:bg-dark-background border border-light-border dark:border-dark-border px-3.5 text-body-md focus:outline-none focus:ring-2 focus:ring-light-primary dark:focus:ring-accent"
                          />
                        </label>
                        {error && (
                          <p role="alert" className="font-mono text-mono-sm text-[#B42318] dark:text-danger">
                            {error}
                          </p>
                        )}
                        <button
                          type="submit"
                          className="min-h-[44px] px-6 py-2.5 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-md font-semibold hover:opacity-90 cursor-pointer"
                        >
                          Send reset link
                        </button>
                      </>
                    )}
                  </form>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
