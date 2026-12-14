import React from 'react';
import { Phone, Mail, MapPin, MessageCircle } from 'lucide-react';
import {
  FOOTER_DESCRIPTION,
  FOOTER_SERVICES,
  NAV_LINKS,
  PageRoute,
  POLICY_LINKS,
  SITE_INFO,
} from '../data/quickshipData';
import { QuickShipLogo } from './BrandMark';

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <>
      <footer className="bg-[#1A0938] text-violet-100 border-t border-violet-900/60">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
            {/* Brand Column */}
            <div className="space-y-4">
              <QuickShipLogo dark />
              <p className="text-sm leading-relaxed text-violet-200/80">
                {FOOTER_DESCRIPTION}
              </p>
              <div className="flex items-center gap-3 pt-1">
                <a
                  href={SITE_INFO.facebook}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Facebook"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white hover:bg-violet-600 transition-colors"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5Z" />
                  </svg>
                </a>
                <a
                  href={SITE_INFO.instagram}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white hover:bg-violet-600 transition-colors"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <rect x="2" y="2" width="20" height="20" rx="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Quick Links - 100% internal routes, never redirects to old website */}
            <div>
              <h4 className="font-display text-sm font-semibold tracking-wide text-white mb-4">
                Quick Links
              </h4>
              <ul className="space-y-2.5 text-sm">
                {NAV_LINKS.map((link) => (
                  <li key={link.to}>
                    <button
                      type="button"
                      onClick={() => onNavigate(link.to)}
                      className="text-violet-200/80 hover:text-white transition-colors cursor-pointer text-left"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('/login')}
                    className="text-violet-200/80 hover:text-white transition-colors cursor-pointer text-left"
                  >
                    Login / Sign Up
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('/dashboard')}
                    className="text-violet-200/80 hover:text-white transition-colors cursor-pointer text-left"
                  >
                    Dashboard
                  </button>
                </li>
                {POLICY_LINKS.map((link) => (
                  <li key={link.to}>
                    <button
                      type="button"
                      onClick={() => onNavigate(link.to)}
                      className="text-violet-200/80 hover:text-white transition-colors cursor-pointer text-left"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Our Service */}
            <div>
              <h4 className="font-display text-sm font-semibold tracking-wide text-white mb-4">
                Our Service
              </h4>
              <ul className="space-y-2.5 text-sm text-violet-200/80">
                {FOOTER_SERVICES.map((service) => (
                  <li key={service}>
                    <button
                      type="button"
                      onClick={() => onNavigate('/services')}
                      className="hover:text-white transition-colors cursor-pointer text-left"
                    >
                      {service}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Free Estimate */}
            <div>
              <h4 className="font-display text-sm font-semibold tracking-wide text-white mb-4">
                Free Estimate
              </h4>
              <div className="space-y-3 text-sm text-violet-200/85">
                <a
                  href={`tel:${SITE_INFO.phone}`}
                  className="flex items-start gap-2.5 hover:text-white transition-colors tabular-nums"
                >
                  <Phone className="h-4 w-4 text-violet-400 shrink-0 mt-0.5" />
                  <span>Call Us: {SITE_INFO.phone}</span>
                </a>
                <a
                  href={`mailto:${SITE_INFO.email}`}
                  className="flex items-start gap-2.5 hover:text-white transition-colors break-all"
                >
                  <Mail className="h-4 w-4 text-violet-400 shrink-0 mt-0.5" />
                  <span>{SITE_INFO.email}</span>
                </a>
                <div className="flex items-start gap-2.5">
                  <MapPin className="h-4 w-4 text-violet-400 shrink-0 mt-0.5" />
                  <span>{SITE_INFO.address}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-violet-300/75">
            <span>Copyright © 2026 Quick Ship: Hassle Free Shipping</span>
            <span>Indore, Madhya Pradesh · Pan-India &amp; 220+ Countries</span>
          </div>
        </div>
      </footer>

      {/* WhatsApp Floating Action Button */}
      <a
        href={SITE_INFO.whatsapp}
        target="_blank"
        rel="noreferrer"
        aria-label="WhatsApp us"
        className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-2 rounded-full bg-violet-700 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-950/25 hover:bg-violet-800 transition-colors"
      >
        <MessageCircle className="h-5 w-5" />
        <span className="hidden sm:inline">WhatsApp us</span>
      </a>
    </>
  );
}
