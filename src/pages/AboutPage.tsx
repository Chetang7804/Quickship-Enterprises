import React from 'react';
import {
  ArrowRight,
  Compass,
  Eye,
  Gem,
  Globe,
  Mail,
  MapPin,
  Phone,
  Users,
} from 'lucide-react';
import {
  ABOUT_PAGE,
  IMAGES,
  PageRoute,
  PARTNER_COURIERS,
  SITE_INFO,
  STATS,
} from '../data/quickshipData';
import { SmartImage } from '../components/BrandMark';

interface AboutPageProps {
  onNavigate: (route: PageRoute) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div>
      {/* Hero Banner matching About Mockup */}
      <section className="relative overflow-hidden bg-[#F7F4FF] border-b border-violet-100">
        {/* Full-bleed Hero Background Image */}
        <div className="absolute inset-0">
          <SmartImage
            src={IMAGES.heroAbout}
            alt="QuickShip Enterprises corporate logistics headquarters building"
            className="h-full w-full object-cover object-right"
            fallbackLabel="QuickShip Logistics Hub"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-white via-white/92 lg:via-white/85 to-violet-950/10"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#F7F4FF]/45 via-transparent to-white/25"
          />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-22">
          <div className="max-w-xl space-y-4">
            <div className="flex items-center gap-2 text-xs font-bold text-violet-700">
              <button
                type="button"
                onClick={() => onNavigate('/')}
                className="hover:underline cursor-pointer"
              >
                Home
              </button>
              <span aria-hidden="true">/</span>
              <span>About Us</span>
            </div>
            <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-[#1E0B3B] leading-tight">
              About QuickShip
            </h1>
            <p className="text-lg font-medium text-violet-800">
              Moving Businesses Forward
            </p>
            <p className="text-base text-slate-700 max-w-xl">
              Delivering excellence across India and 220+ countries with reliable, transparent e-commerce shipping.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story + Quick Contact Card */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <span className="text-xs font-bold tracking-wide text-violet-700">
              Our Story · About Company
            </span>
            <h2 className="font-display text-3xl font-extrabold text-[#1E0B3B]">
              Quick Ship — {SITE_INFO.tagline}
            </h2>
            <p className="text-base leading-relaxed text-slate-600">
              {ABOUT_PAGE.company}
            </p>

            <div className="rounded-2xl border border-violet-200 bg-[#F7F4FF] p-6 space-y-3">
              <div className="font-display text-base font-bold text-[#1E0B3B]">
                Need help? Contact us
              </div>
              <div className="flex flex-wrap items-center gap-6 text-sm font-semibold text-violet-800">
                <a
                  href={`tel:${SITE_INFO.phone}`}
                  className="inline-flex items-center gap-2 hover:text-violet-950 tabular-nums"
                >
                  <Phone className="h-4 w-4 text-violet-700" />
                  <span>{SITE_INFO.phone}</span>
                </a>
                <a
                  href={`mailto:${SITE_INFO.email}`}
                  className="inline-flex items-center gap-2 hover:text-violet-950 break-all"
                >
                  <Mail className="h-4 w-4 text-violet-700" />
                  <span>{SITE_INFO.email}</span>
                </a>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="inline-flex items-center gap-2 rounded-xl bg-violet-700 px-6 py-3 text-sm font-semibold text-white hover:bg-violet-800 transition-colors cursor-pointer"
            >
              <span>Contact Us</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl overflow-hidden border border-violet-100 aspect-[4/3] bg-[#F7F4FF]">
              <SmartImage
                src={IMAGES.expressTruck}
                alt="QuickShip express delivery fleet"
                fallbackLabel="Pan-India Delivery Network"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-[#F7F4FF] border-y border-violet-100">
        <div className="mx-auto max-w-7xl grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="rounded-2xl border border-violet-100 bg-white p-7 space-y-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-100 text-violet-700">
              <Compass className="h-5 w-5" />
            </div>
            <h3 className="font-display text-xl font-bold text-[#1E0B3B]">
              Our Mission
            </h3>
            <p className="text-sm leading-relaxed text-slate-600">
              {ABOUT_PAGE.mission}
            </p>
          </div>

          <div className="rounded-2xl border border-violet-100 bg-white p-7 space-y-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-100 text-violet-700">
              <Eye className="h-5 w-5" />
            </div>
            <h3 className="font-display text-xl font-bold text-[#1E0B3B]">
              Our Vision
            </h3>
            <p className="text-sm leading-relaxed text-slate-600">
              {ABOUT_PAGE.vision}
            </p>
          </div>

          <div className="rounded-2xl border border-violet-100 bg-white p-7 space-y-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-100 text-violet-700">
              <Gem className="h-5 w-5" />
            </div>
            <h3 className="font-display text-xl font-bold text-[#1E0B3B]">
              Our Values
            </h3>
            <p className="text-sm leading-relaxed text-slate-600">
              {ABOUT_PAGE.values}
            </p>
          </div>
        </div>
      </section>

      {/* Reliable & Affordable + Stats + Features */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="mx-auto max-w-7xl space-y-12">
          <div className="max-w-3xl space-y-3">
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#1E0B3B]">
              {ABOUT_PAGE.reliableTitle}
            </h2>
            <p className="text-base leading-relaxed text-slate-600">
              {ABOUT_PAGE.reliableText}
            </p>
          </div>

          {/* Original Stats Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-violet-100 bg-[#F7F4FF] p-6 text-center"
              >
                <div className="font-display text-3xl font-extrabold text-violet-700 tabular-nums">
                  {stat.prefix}
                  {stat.value}
                </div>
                <div className="text-xs font-semibold text-slate-600 mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          {/* Why Choose Us Features */}
          <div className="space-y-6">
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <span className="text-xs font-bold tracking-wide text-violet-700">
                Why Choose Us
              </span>
              <h2 className="font-display text-3xl font-extrabold text-[#1E0B3B]">
                Optimize your business operations with our features
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {ABOUT_PAGE.features.map((feat) => (
                <div
                  key={feat.title}
                  className="rounded-2xl border border-violet-100 bg-white p-6 flex flex-col justify-between gap-5"
                >
                  <div className="space-y-2">
                    <h3 className="font-display text-lg font-bold text-[#1E0B3B]">
                      {feat.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-slate-600">
                      {feat.text}
                    </p>
                  </div>
                  <div>
                    <button
                      type="button"
                      onClick={() => onNavigate('/contact')}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-violet-200 px-4 py-2 text-xs font-semibold text-violet-800 hover:bg-violet-50 transition-colors cursor-pointer"
                    >
                      <span>Know More</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Our Network & Partners */}
          <div className="rounded-2xl border border-violet-100 bg-[#F7F4FF] p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="font-display text-2xl font-bold text-[#1E0B3B]">
                  Our Network
                </h3>
                <p className="text-sm text-slate-600">
                  A vast network of partners in India and worldwide.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('/signup')}
                  className="inline-flex items-center gap-2 rounded-xl bg-violet-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-violet-800 transition-colors cursor-pointer"
                >
                  <span>Free Sign Up</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/contact')}
                  className="inline-flex items-center gap-2 rounded-xl border border-violet-200 bg-white px-5 py-2.5 text-sm font-semibold text-violet-800 hover:bg-violet-50 transition-colors cursor-pointer"
                >
                  <span>Get in Touch</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="rounded-xl bg-white border border-violet-100 p-5 flex items-center gap-3.5">
                <Globe className="h-6 w-6 text-violet-700 shrink-0" />
                <div>
                  <div className="font-display text-xl font-extrabold text-[#1E0B3B] tabular-nums">
                    220+
                  </div>
                  <div className="text-xs text-slate-600">Countries</div>
                </div>
              </div>
              <div className="rounded-xl bg-white border border-violet-100 p-5 flex items-center gap-3.5">
                <MapPin className="h-6 w-6 text-violet-700 shrink-0" />
                <div>
                  <div className="font-display text-xl font-extrabold text-[#1E0B3B] tabular-nums">
                    29,000+
                  </div>
                  <div className="text-xs text-slate-600">Pin Codes</div>
                </div>
              </div>
              <div className="rounded-xl bg-white border border-violet-100 p-5 flex items-center gap-3.5">
                <Users className="h-6 w-6 text-violet-700 shrink-0" />
                <div>
                  <div className="font-display text-xl font-extrabold text-[#1E0B3B] tabular-nums">
                    +97K
                  </div>
                  <div className="text-xs text-slate-600">Satisfied Clients</div>
                </div>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-6 text-sm font-bold text-violet-900">
              <span className="text-xs font-semibold text-slate-500">
                Carrier Partners:
              </span>
              {PARTNER_COURIERS.map((p) => (
                <span key={p.name}>{p.name}</span>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
