import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Lock,
  Mail,
  Phone,
  ShieldCheck,
  User,
  Building2,
} from 'lucide-react';
import { PageRoute, SITE_INFO } from '../data/quickshipData';

interface AuthPageProps {
  initialMode?: 'login' | 'signup';
  onNavigate: (route: PageRoute) => void;
  onAuthSuccess: (userName: string) => void;
}

export function AuthPage({
  initialMode = 'login',
  onNavigate,
  onAuthSuccess,
}: AuthPageProps) {
  const [mode, setMode] = useState<'login' | 'signup'>(initialMode);
  const [showPassword, setShowPassword] = useState(false);
  const [name, setName] = useState('');
  const [business, setBusiness] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [agreed, setAgreed] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setMode(initialMode);
    setError(null);
  }, [initialMode]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.trim().length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    if (mode === 'signup') {
      if (!name.trim()) {
        setError('Please enter your full name.');
        return;
      }
      if (phone.trim() && !/^[0-9+\s-]{7,15}$/.test(phone.trim())) {
        setError('Please enter a valid phone number.');
        return;
      }
      if (!agreed) {
        setError('Please accept the Terms and Conditions and Privacy Policy.');
        return;
      }
    }

    setError(null);
    const displayName =
      mode === 'signup'
        ? name.trim()
        : email.split('@')[0] || 'Merchant';
    onAuthSuccess(displayName);
    onNavigate('/dashboard');
  };

  return (
    <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#F7F4FF] min-h-[calc(100vh-140px)] flex items-center">
      <div className="mx-auto max-w-5xl w-full rounded-2xl border border-violet-200 bg-white shadow-xl shadow-violet-950/5 overflow-hidden grid grid-cols-1 lg:grid-cols-12">
        {/* Left Deep Purple Brand & Benefits Panel */}
        <div className="lg:col-span-5 bg-gradient-to-br from-[#240E4A] via-violet-900 to-purple-800 p-8 sm:p-10 text-white flex flex-col justify-between gap-8">
          <div className="space-y-4">
            <span className="text-xs font-bold tracking-wide text-violet-300">
              {SITE_INFO.brandName}
            </span>
            <h1 className="font-display text-3xl font-extrabold leading-tight">
              {mode === 'login'
                ? 'Welcome back to your shipping workspace'
                : 'Start shipping smarter across 29,000+ pin codes'}
            </h1>
            <p className="text-sm leading-relaxed text-violet-200/90">
              Manage domestic and international orders, compare multi-courier rates, and automate COD remittances from one unified platform.
            </p>
          </div>

          <ul className="space-y-3.5 text-sm">
            {[
              'Early COD remittance within 2 days of delivery',
              'AI/ML courier selection reducing RTO by 30%',
              'Pan-India coverage across 29,000+ pin codes',
              'One-click integration with 50+ marketplaces',
            ].map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-violet-100">
                <CheckCircle2 className="h-4 w-4 text-violet-300 shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="pt-4 border-t border-white/15 flex items-center gap-2 text-xs text-violet-200">
            <ShieldCheck className="h-4 w-4 text-violet-300 shrink-0" />
            <span>Need help? Call {SITE_INFO.phone} ({SITE_INFO.hours})</span>
          </div>
        </div>

        {/* Right Form Panel */}
        <div className="lg:col-span-7 p-8 sm:p-10 space-y-6">
          {/* Segmented Mode Tabs */}
          <div className="grid grid-cols-2 gap-1 rounded-xl bg-violet-50 p-1 border border-violet-100">
            <button
              type="button"
              onClick={() => {
                setMode('login');
                setError(null);
              }}
              className={`rounded-lg py-2.5 text-sm font-semibold transition-colors cursor-pointer ${
                mode === 'login'
                  ? 'bg-violet-700 text-white shadow-sm'
                  : 'text-violet-900 hover:bg-white'
              }`}
            >
              Login
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('signup');
                setError(null);
              }}
              className={`rounded-lg py-2.5 text-sm font-semibold transition-colors cursor-pointer ${
                mode === 'signup'
                  ? 'bg-violet-700 text-white shadow-sm'
                  : 'text-violet-900 hover:bg-white'
              }`}
            >
              Sign Up
            </button>
          </div>

          <div>
            <h2 className="font-display text-2xl font-extrabold text-[#1E0B3B]">
              {mode === 'login' ? 'Sign in to your account' : 'Create your merchant account'}
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              {mode === 'login'
                ? 'Access your Merchant or Admin dashboard.'
                : 'Fill in your details to get started with QuickShip Enterprises.'}
            </p>
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            {mode === 'signup' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="auth-name"
                    className="block text-xs font-semibold text-[#1E0B3B] mb-1.5"
                  >
                    Full Name <span className="text-violet-600">*</span>
                  </label>
                  <div className="relative">
                    <User className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      id="auth-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Anita Singh"
                      className="w-full rounded-xl border border-violet-200 bg-violet-50/30 pl-10 pr-4 py-2.5 text-sm text-[#1E0B3B] focus:border-violet-600 focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="auth-business"
                    className="block text-xs font-semibold text-[#1E0B3B] mb-1.5"
                  >
                    Business / Store Name
                  </label>
                  <div className="relative">
                    <Building2 className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      id="auth-business"
                      type="text"
                      value={business}
                      onChange={(e) => setBusiness(e.target.value)}
                      placeholder="ABC Logistics"
                      className="w-full rounded-xl border border-violet-200 bg-violet-50/30 pl-10 pr-4 py-2.5 text-sm text-[#1E0B3B] focus:border-violet-600 focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            )}

            <div className={mode === 'signup' ? 'grid grid-cols-1 sm:grid-cols-2 gap-4' : ''}>
              <div>
                <label
                  htmlFor="auth-email"
                  className="block text-xs font-semibold text-[#1E0B3B] mb-1.5"
                >
                  Email Address <span className="text-violet-600">*</span>
                </label>
                <div className="relative">
                  <Mail className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    id="auth-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full rounded-xl border border-violet-200 bg-violet-50/30 pl-10 pr-4 py-2.5 text-sm text-[#1E0B3B] focus:border-violet-600 focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              {mode === 'signup' && (
                <div>
                  <label
                    htmlFor="auth-phone"
                    className="block text-xs font-semibold text-[#1E0B3B] mb-1.5"
                  >
                    Phone Number
                  </label>
                  <div className="relative">
                    <Phone className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      id="auth-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="7697414880"
                      className="w-full rounded-xl border border-violet-200 bg-violet-50/30 pl-10 pr-4 py-2.5 text-sm text-[#1E0B3B] focus:border-violet-600 focus:bg-white focus:outline-none tabular-nums"
                    />
                  </div>
                </div>
              )}
            </div>

            <div>
              <label
                htmlFor="auth-password"
                className="block text-xs font-semibold text-[#1E0B3B] mb-1.5"
              >
                Password <span className="text-violet-600">*</span>
              </label>
              <div className="relative">
                <Lock className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="auth-password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Minimum 6 characters"
                  className="w-full rounded-xl border border-violet-200 bg-violet-50/30 pl-10 pr-11 py-2.5 text-sm text-[#1E0B3B] focus:border-violet-600 focus:bg-white focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-violet-700 cursor-pointer"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {mode === 'signup' && (
              <label className="flex items-start gap-2.5 text-xs text-slate-600 cursor-pointer">
                <input
                  type="checkbox"
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                  className="mt-0.5 rounded border-violet-300 text-violet-700 focus:ring-violet-600"
                />
                <span>
                  I agree to the{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('/terms-and-conditions')}
                    className="font-semibold text-violet-700 hover:underline cursor-pointer"
                  >
                    Terms and Conditions
                  </button>{' '}
                  and{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('/privacy-policy')}
                    className="font-semibold text-violet-700 hover:underline cursor-pointer"
                  >
                    Privacy Policy
                  </button>
                  .
                </span>
              </label>
            )}

            {error && (
              <p role="alert" className="text-xs font-semibold text-red-600">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-violet-700 px-6 py-3 text-sm font-semibold text-white shadow-sm shadow-violet-900/15 hover:bg-violet-800 transition-colors cursor-pointer"
            >
              <span>
                {mode === 'login' ? 'Sign In to Dashboard' : 'Create Free Account'}
              </span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          <div className="pt-2 border-t border-violet-100 flex items-center justify-between text-xs text-slate-500">
            <span>
              {mode === 'login'
                ? "Don't have an account?"
                : 'Already registered with QuickShip?'}
            </span>
            <button
              type="button"
              onClick={() => {
                setMode(mode === 'login' ? 'signup' : 'login');
                setError(null);
              }}
              className="font-semibold text-violet-700 hover:underline cursor-pointer"
            >
              {mode === 'login' ? 'Create an account' : 'Sign in instead'}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
