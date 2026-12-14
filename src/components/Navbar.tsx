import React, { useState } from 'react';
import { Phone, Mail, Menu, X, ArrowRight, LogIn, LayoutDashboard } from 'lucide-react';
import { NAV_LINKS, PageRoute, SITE_INFO } from '../data/quickshipData';
import { QuickShipLogo } from './BrandMark';

interface NavbarProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
  loggedInUser?: string | null;
}

export function Navbar({ currentRoute, onNavigate, loggedInUser }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (route: PageRoute) => {
    setMobileOpen(false);
    onNavigate(route);
  };

  return (
    <div className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-violet-100">
      {/* Top Utility Bar */}
      <div className="bg-[#240E4A] text-violet-100 text-xs">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 h-9">
          <div className="flex items-center gap-4 sm:gap-6 overflow-hidden">
            <a
              href={`tel:${SITE_INFO.phone}`}
              className="inline-flex items-center gap-1.5 text-violet-100 hover:text-white transition-colors whitespace-nowrap shrink-0 tabular-nums"
            >
              <Phone className="h-3.5 w-3.5 text-violet-300" />
              <span>{SITE_INFO.phone}</span>
            </a>
            <span className="hidden sm:inline text-violet-400/50" aria-hidden="true">|</span>
            <a
              href={`mailto:${SITE_INFO.email}`}
              className="hidden sm:inline-flex items-center gap-1.5 text-violet-100 hover:text-white transition-colors truncate"
            >
              <Mail className="h-3.5 w-3.5 text-violet-300 shrink-0" />
              <span className="truncate">{SITE_INFO.email}</span>
            </a>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={() => handleLinkClick('/login')}
              className={`inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                currentRoute === '/login' || currentRoute === '/signup'
                  ? 'text-white font-semibold'
                  : 'text-violet-100 hover:text-white'
              }`}
            >
              <LogIn className="h-3.5 w-3.5 text-violet-300" />
              <span>{loggedInUser ? loggedInUser : 'Login / Sign Up'}</span>
            </button>
            <span className="text-violet-400/50" aria-hidden="true">|</span>
            <button
              type="button"
              onClick={() => handleLinkClick('/dashboard')}
              className={`inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                currentRoute === '/dashboard'
                  ? 'text-white font-semibold'
                  : 'text-violet-100 hover:text-white'
              }`}
            >
              <LayoutDashboard className="h-3.5 w-3.5 text-violet-300" />
              <span>Dashboard</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main 3-Zone Header */}
      <header className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8 h-16">
        <button
          type="button"
          onClick={() => handleLinkClick('/')}
          className="text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 rounded-lg cursor-pointer shrink-0"
          aria-label="QuickShip Enterprises Home"
        >
          <QuickShipLogo compact />
        </button>

        <nav className="hidden lg:flex items-center gap-7" aria-label="Primary Navigation">
          {NAV_LINKS.map((item) => {
            const active = currentRoute === item.to;
            return (
              <button
                key={item.to}
                type="button"
                onClick={() => handleLinkClick(item.to)}
                className={`relative py-1.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active
                    ? 'text-violet-700 font-semibold'
                    : 'text-slate-700 hover:text-violet-700'
                }`}
              >
                {item.label}
                {active && (
                  <span className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-violet-700" />
                )}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick('/contact')}
            className="hidden sm:inline-flex items-center gap-2 rounded-xl bg-violet-700 px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-violet-900/15 hover:bg-violet-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 focus-visible:ring-offset-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Get a Quote</span>
            <ArrowRight className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-xl border border-violet-200 text-violet-900 hover:bg-violet-50 transition-colors cursor-pointer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-violet-100 bg-white px-4 py-4 shadow-lg">
          <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
            {NAV_LINKS.map((item) => {
              const active = currentRoute === item.to;
              return (
                <button
                  key={item.to}
                  type="button"
                  onClick={() => handleLinkClick(item.to)}
                  className={`flex items-center justify-between rounded-xl px-4 py-3 text-left text-sm font-medium transition-colors cursor-pointer ${
                    active
                      ? 'bg-violet-50 text-violet-700 font-semibold'
                      : 'text-slate-700 hover:bg-violet-50/60 hover:text-violet-700'
                  }`}
                >
                  <span>{item.label}</span>
                  {active && <span className="h-2 w-2 rounded-full bg-violet-700" />}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => handleLinkClick('/login')}
              className="flex items-center justify-between rounded-xl px-4 py-3 text-left text-sm font-medium text-slate-700 hover:bg-violet-50/60 hover:text-violet-700 transition-colors cursor-pointer"
            >
              <span>Login / Sign Up</span>
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('/dashboard')}
              className="flex items-center justify-between rounded-xl px-4 py-3 text-left text-sm font-medium text-slate-700 hover:bg-violet-50/60 hover:text-violet-700 transition-colors cursor-pointer"
            >
              <span>Merchant &amp; Admin Dashboard</span>
            </button>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => handleLinkClick('/contact')}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-violet-700 px-5 py-3 text-sm font-semibold text-white hover:bg-violet-800 transition-colors cursor-pointer"
              >
                <span>Get a Quote</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </nav>
        </div>
      )}
    </div>
  );
}
