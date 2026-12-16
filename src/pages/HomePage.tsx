import React, { useState } from 'react';
import {
  ArrowRight,
  Box,
  Calculator,
  Check,
  Clock,
  Globe,
  Headphones,
  Mail,
  MapPin,
  Package,
  Phone,
  Plane,
  Plug,
  RefreshCw,
  ShieldCheck,
  Star,
  Truck,
  Wallet,
  Warehouse,
  Zap,
} from 'lucide-react';
import {
  ABOUT_ENTERPRISE,
  AUTO_NDR,
  DATA_POWER,
  EARLY_COD,
  HERO_QUICK_SERVICES,
  IMAGES,
  INTERNATIONAL_SHIPPING,
  KEY_ADVANTAGES,
  ONBOARDING_STEPS,
  PageRoute,
  PARTNER_COURIERS,
  SITE_INFO,
  STATS,
  TESTIMONIALS,
} from '../data/quickshipData';
import { SmartImage } from '../components/BrandMark';
import { QuoteForm } from '../components/QuoteForm';

interface HomePageProps {
  onNavigate: (route: PageRoute) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const [activeShippingTab, setActiveShippingTab] = useState(
    ABOUT_ENTERPRISE.tabs[0].id
  );

  const activeTabInfo =
    ABOUT_ENTERPRISE.tabs.find((t) => t.id === activeShippingTab) ||
    ABOUT_ENTERPRISE.tabs[0];

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-[#F7F4FF] border-b border-violet-100">
        {/* Full-bleed Hero Background Image */}
        <div className="absolute inset-0">
          <SmartImage
            src={IMAGES.heroFleet}
            alt="QuickShip Enterprises courier and logistics services"
            className="h-full w-full object-cover object-right"
            fallbackLabel="Global & Domestic Fleet Network"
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

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-14 pb-24 lg:pt-20 lg:pb-28">
          <div className="max-w-2xl space-y-6">
            <div className="flex items-center gap-2 text-xs font-semibold text-violet-700 tracking-wide">
              <span>Domestic Courier Services</span>
              <span aria-hidden="true">·</span>
              <span>International Shipping</span>
              <span aria-hidden="true">·</span>
              <span>B2B Courier</span>
              <span aria-hidden="true">·</span>
              <span>E-commerce Shipping</span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight text-[#1E0B3B] leading-[1.08]">
              Reliable Shipping Solutions for Growing Businesses
            </h1>

            <p className="max-w-xl text-base sm:text-lg leading-relaxed text-slate-700">
              Simplify your domestic, international and e-commerce shipping with QuickShip Enterprises. We help businesses and online sellers manage their courier requirements with practical logistics solutions.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className="inline-flex items-center gap-2 rounded-xl bg-violet-700 px-6 py-3.5 text-sm font-semibold text-white shadow-sm shadow-violet-900/20 hover:bg-violet-800 transition-colors cursor-pointer"
              >
                <span>Start Shipping</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/rate-calculator')}
                className="inline-flex items-center gap-2 rounded-xl border border-violet-200 bg-white/95 px-5 py-3.5 text-sm font-semibold text-violet-800 hover:bg-violet-50 transition-colors cursor-pointer"
              >
                <Calculator className="h-4 w-4 text-violet-700" />
                <span>Calculate Rates</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. QUICK SERVICE BAR (6-item Strip matching Hero Mockup) */}
      <section className="relative z-20 -mt-10 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl rounded-2xl border border-violet-100 bg-white shadow-lg shadow-violet-950/5">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 divide-y sm:divide-y-0 sm:divide-x divide-violet-100">
            {HERO_QUICK_SERVICES.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.route)}
                className="group flex flex-col items-center justify-center gap-2 p-5 text-center hover:bg-violet-50/70 transition-colors first:rounded-tl-2xl last:rounded-br-2xl lg:first:rounded-l-2xl lg:last:rounded-r-2xl cursor-pointer"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-100 text-violet-700 group-hover:bg-violet-700 group-hover:text-white transition-colors">
                  {renderServiceIcon(item.icon)}
                </div>
                <div>
                  <div className="font-display text-sm font-bold text-[#1E0B3B]">
                    {item.title}
                  </div>
                  <div className="text-xs text-slate-500 mt-0.5">{item.subtitle}</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 3. KEY METRICS STRIP */}
      <section className="py-10 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="mx-auto max-w-7xl rounded-2xl border border-violet-100 bg-white p-6 sm:p-8 grid grid-cols-2 sm:grid-cols-4 gap-6 items-center">
          {STATS.map((stat) => (
            <div key={stat.label} className="text-center">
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
      </section>

      {/* 4. QUICK QUOTE CALLOUT */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 bg-[#F7F4FF] border-y border-violet-100">
        <div className="mx-auto max-w-7xl rounded-2xl border border-violet-200/80 bg-white p-6 sm:p-8 shadow-sm">
          <div className="mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <h2 className="font-display text-2xl font-bold text-[#1E0B3B]">
                Our team is just a call away.
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Get the best rates for Domestic &amp; International shipping — fill the form to receive your custom quote.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/rate-calculator')}
              className="text-sm font-semibold text-violet-700 hover:text-violet-900 inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Calculator className="h-4 w-4" />
              <span>Open Rate Calculator</span>
            </button>
          </div>

          <QuoteForm
            fields={[
              { name: 'name', label: 'Name', placeholder: 'Your name', required: true },
              { name: 'phone', label: 'Phone No.', placeholder: '10-digit mobile', required: true, type: 'tel', inputMode: 'tel' },
              { name: 'email', label: 'Email', placeholder: 'you@company.com', required: true, type: 'email', inputMode: 'email' },
              { name: 'pin', label: 'Pin code', placeholder: 'e.g. 452001', inputMode: 'numeric' },
              { name: 'volume', label: 'Monthly Volume', placeholder: 'e.g. 500', inputMode: 'numeric' },
            ]}
            submitLabel="Get Started"
            layout="row"
          />
        </div>
      </section>

      {/* 5. INTERNATIONAL SHIPPING MADE EASY */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="text-xs font-bold tracking-wide text-violet-700">
              {INTERNATIONAL_SHIPPING.kicker}
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#1E0B3B] leading-tight">
              {INTERNATIONAL_SHIPPING.title}
            </h2>
            <p className="text-base leading-relaxed text-slate-600">
              {INTERNATIONAL_SHIPPING.text}
            </p>
            <ul className="space-y-3 pt-1">
              {INTERNATIONAL_SHIPPING.points.map((pt) => (
                <li key={pt} className="flex items-center gap-3 text-sm font-medium text-[#1E0B3B]">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-violet-100 text-violet-700">
                    <Check className="h-3.5 w-3.5" strokeWidth={3} />
                  </span>
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
            <div className="pt-2 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className="inline-flex items-center gap-2 rounded-xl bg-violet-700 px-5 py-3 text-sm font-semibold text-white hover:bg-violet-800 transition-colors cursor-pointer"
              >
                <span>Contact Now</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/rate-calculator')}
                className="inline-flex items-center gap-2 rounded-xl border border-violet-200 px-5 py-3 text-sm font-semibold text-violet-800 hover:bg-violet-50 transition-colors cursor-pointer"
              >
                <span>Check Rates</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl overflow-hidden border border-violet-100 aspect-[4/3] bg-[#F7F4FF]">
              <SmartImage
                src={IMAGES.oceanCargo}
                alt="International ocean and air cargo shipping"
                fallbackLabel="International Shipping Solutions"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 6. KEY ADVANTAGES THAT MAKE US DIFFERENT */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-[#F7F4FF] border-y border-violet-100">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl mx-auto text-center space-y-3 mb-12">
            <span className="text-xs font-bold tracking-wide text-violet-700">
              {KEY_ADVANTAGES.kicker}
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#1E0B3B]">
              {KEY_ADVANTAGES.title}
            </h2>
            <p className="text-base text-slate-600">{KEY_ADVANTAGES.text}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {KEY_ADVANTAGES.items.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-violet-100 bg-white p-6 space-y-3 hover:border-violet-300 transition-colors"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-100 text-violet-700">
                  {renderAdvantageIcon(item.icon)}
                </div>
                <h3 className="font-display text-lg font-bold text-[#1E0B3B]">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-slate-600">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. ABOUT QUICKSHIP ENTERPRISES (Interactive Shipping Modes) */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <div className="rounded-2xl overflow-hidden border border-violet-100 aspect-[16/10] bg-[#F7F4FF]">
              <SmartImage
                src={IMAGES.warehouseTeam}
                alt="QuickShip Enterprises fulfillment center operations"
                fallbackLabel="QuickShip Courier and Logistics Services"
              />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <div className="flex items-center gap-3 text-xs font-bold text-violet-700">
              <span>{ABOUT_ENTERPRISE.kicker}</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 text-emerald-700">
                <ShieldCheck className="h-3.5 w-3.5" />
                {ABOUT_ENTERPRISE.badge}
              </span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#1E0B3B] leading-tight">
              {ABOUT_ENTERPRISE.title}
            </h2>

            <p className="text-base leading-relaxed text-slate-600">
              {ABOUT_ENTERPRISE.text}
            </p>

            {/* Interactive Segmented Tabs */}
            <div className="space-y-3 pt-1">
              <div className="inline-flex flex-wrap items-center gap-1.5 rounded-xl bg-violet-50 p-1.5 border border-violet-100">
                {ABOUT_ENTERPRISE.tabs.map((tab) => {
                  const selected = tab.id === activeShippingTab;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveShippingTab(tab.id)}
                      className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                        selected
                          ? 'bg-violet-700 text-white shadow-sm'
                          : 'text-violet-900 hover:bg-white'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
              <p className="text-sm text-slate-600 leading-relaxed bg-[#F7F4FF] rounded-xl p-4 border border-violet-100">
                {activeTabInfo.detail}
              </p>
            </div>

            <div className="pt-1">
              <button
                type="button"
                onClick={() => onNavigate('/about')}
                className="inline-flex items-center gap-2 rounded-xl bg-violet-700 px-5 py-3 text-sm font-semibold text-white hover:bg-violet-800 transition-colors cursor-pointer"
              >
                <span>Read More</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 8. AUTO NDR FOLLOWUPS + HARNESSING DATA POWER */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-[#F7F4FF] border-y border-violet-100">
        <div className="mx-auto max-w-7xl space-y-14">
          {/* Auto NDR Panel */}
          <div className="rounded-2xl border border-violet-200 bg-white p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <h2 className="font-display text-3xl font-extrabold text-[#1E0B3B]">
                {AUTO_NDR.title}
              </h2>
              <h3 className="font-display text-lg font-semibold text-violet-700">
                {AUTO_NDR.sub}
              </h3>
              <p className="text-base leading-relaxed text-slate-600">{AUTO_NDR.text}</p>
              <button
                type="button"
                onClick={() => onNavigate('/dashboard')}
                className="inline-flex items-center gap-2 rounded-xl bg-violet-700 px-5 py-3 text-sm font-semibold text-white hover:bg-violet-800 transition-colors cursor-pointer"
              >
                <span>View NDR Workspace</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden border border-violet-100 aspect-[4/3]">
                <SmartImage
                  src={IMAGES.airFreight}
                  alt="NDR management and courier logistics services"
                  fallbackLabel="NDR Management and Follow-ups"
                />
              </div>
            </div>
          </div>

          {/* Harnessing Data Power */}
          <div>
            <div className="max-w-3xl mx-auto text-center space-y-3 mb-10">
              <span className="text-xs font-bold tracking-wide text-violet-700">
                {DATA_POWER.kicker}
              </span>
              <h2 className="font-display text-3xl font-extrabold text-[#1E0B3B]">
                {DATA_POWER.title}
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {DATA_POWER.items.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-violet-100 bg-white p-6 space-y-3"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-100 text-violet-700">
                    {renderDataIcon(item.icon)}
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#1E0B3B]">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-600">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 9. 6-STEP ONBOARDING */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl space-y-2 mb-10">
            <span className="text-xs font-bold tracking-wide text-violet-700">
              {ONBOARDING_STEPS.kicker}
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#1E0B3B]">
              {ONBOARDING_STEPS.title}
            </h2>
          </div>

          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {ONBOARDING_STEPS.items.map((step, index) => (
              <li
                key={step.title}
                className="rounded-2xl border border-violet-100 bg-[#F7F4FF]/60 p-6 space-y-3"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-violet-700 font-mono text-sm font-bold text-white tabular-nums">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="font-display text-lg font-bold text-[#1E0B3B]">
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed text-slate-600">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 10. EARLY COD (Deep Royal Purple Contrast Section) */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-[#240E4A] text-white">
        <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-4">
            <span className="text-xs font-bold tracking-wide text-violet-300">
              {EARLY_COD.kicker}
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
              {EARLY_COD.title}
            </h2>
            <p className="text-lg font-medium text-violet-100">{EARLY_COD.sub}</p>
            <p className="text-sm text-violet-200/80">{EARLY_COD.closing}</p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-bold text-[#240E4A] hover:bg-violet-100 transition-colors cursor-pointer"
              >
                <span>Contact Now</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-3">
            <h3 className="font-display text-sm font-semibold text-violet-200 mb-3">
              Benefits of Early COD
            </h3>
            {EARLY_COD.benefits.map((benefit) => (
              <div
                key={benefit}
                className="flex items-center gap-3.5 rounded-xl border border-white/10 bg-white/5 px-5 py-4"
              >
                <Wallet className="h-5 w-5 text-violet-300 shrink-0" />
                <span className="text-sm font-medium text-white">{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. REVIEWS & TESTIMONIALS */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="mx-auto max-w-7xl space-y-10">
          {/* Google Reviews Bar */}
          <div className="rounded-2xl bg-gradient-to-r from-[#2E1065] to-violet-700 p-6 sm:p-8 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-display text-xl font-bold">{TESTIMONIALS.headline}</h3>
              <p className="text-xs font-medium text-violet-200 mt-1">
                {TESTIMONIALS.strip}
              </p>
            </div>
            <div className="sm:text-right">
              <div className="font-display text-lg font-extrabold">
                {TESTIMONIALS.google}
              </div>
              <div className="text-xs text-violet-200 tabular-nums">
                {TESTIMONIALS.count}
              </div>
            </div>
          </div>

          <div className="max-w-2xl mx-auto text-center space-y-2">
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#1E0B3B]">
              {TESTIMONIALS.title}
            </h2>
            <p className="text-base text-slate-600">{TESTIMONIALS.text}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.items.map((item) => (
              <div
                key={item.name}
                className="rounded-2xl border border-violet-100 bg-[#F7F4FF]/50 p-6 flex flex-col justify-between gap-5"
              >
                <div className="space-y-4">
                  <div
                    className="flex items-center gap-1 text-amber-500"
                    aria-label={`Rated ${item.rating} out of 5`}
                  >
                    {[0, 1, 2, 3, 4].map((idx) => (
                      <Star
                        key={idx}
                        className={`h-4 w-4 ${
                          idx < Math.round(item.rating)
                            ? 'fill-amber-400 text-amber-400'
                            : 'text-slate-300'
                        }`}
                      />
                    ))}
                    <span className="ml-2 text-xs font-mono font-semibold text-slate-600 tabular-nums">
                      {item.rating.toFixed(1)}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-slate-700">
                    “{item.quote}”
                  </p>
                </div>

                <div className="flex items-center gap-3 pt-2 border-t border-violet-100">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-violet-700 font-display text-sm font-bold text-white">
                    {item.name[0]}
                  </span>
                  <div>
                    <div className="font-display text-sm font-bold text-[#1E0B3B]">
                      {item.name}
                    </div>
                    <div className="text-xs text-slate-500">{item.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Partners Row */}
          <div className="pt-4">
            <div className="rounded-2xl border border-violet-100 bg-[#F7F4FF] p-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[#1E0B3B]">
                    Trusted Carrier Network
                  </h3>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Our courier partners support a range of domestic and international shipping requirements.
                  </p>
                </div>
                
                <div className="homepage-partner-marquee">
                  <div className="homepage-partner-track">
                    {[...PARTNER_COURIERS, ...PARTNER_COURIERS].map(
                      (partner, index) => (
                      <div className="homepage-partner-item" key={index}>
                        <img
                        src={new URL(`../assets/images/partners/${partner.name.toLowerCase().replaceAll(" ", "-")}.png`, import.meta.url).href}
                        alt={partner.name}
                        />
                          </div>
                          )
                          )}
                          </div>
                        </div>


              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 12. READY TO SHIP & HEAD OFFICE CTA */}
      <section className="py-14 px-4 sm:px-6 lg:px-8 bg-[#F7F4FF] border-t border-violet-100">
        <div className="mx-auto max-w-7xl space-y-8">
          <div className="rounded-2xl border border-violet-100 bg-white p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-5">
              <span className="text-xs font-bold tracking-wide text-violet-700">
                Don&apos;t Know What To Start With?
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#1E0B3B]">
                Courier and Logistics Solutions for Every Need
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-1">
                <div className="space-y-1">
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold text-violet-700">
                    <MapPin className="h-3.5 w-3.5" />
                    <span>Head Office</span>
                  </div>
                  <p className="text-xs leading-relaxed text-slate-600">
                    {SITE_INFO.address}
                  </p>
                </div>
                <div className="space-y-1">
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold text-violet-700">
                    <Phone className="h-3.5 w-3.5" />
                    <span>Phone</span>
                  </div>
                  <p className="text-sm font-semibold text-[#1E0B3B] tabular-nums">
                    <a href={`tel:${SITE_INFO.phone}`} className="hover:text-violet-700">
                      {SITE_INFO.phone}
                    </a>
                  </p>
                </div>
                <div className="space-y-1">
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold text-violet-700">
                    <Mail className="h-3.5 w-3.5" />
                    <span>Email</span>
                  </div>
                  <p className="text-xs font-medium text-[#1E0B3B] break-all">
                    <a
                      href={`mailto:${SITE_INFO.email}`}
                      className="hover:text-violet-700"
                    >
                      {SITE_INFO.email}
                    </a>
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end justify-end gap-3">
              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-violet-700 px-6 py-3.5 text-sm font-semibold text-white hover:bg-violet-800 transition-colors cursor-pointer"
              >
                <span>Elevate Your Business</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/rate-calculator')}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-violet-200 px-6 py-3 text-sm font-semibold text-violet-800 hover:bg-violet-50 transition-colors cursor-pointer"
              >
                <Calculator className="h-4 w-4" />
                <span>Estimate Shipping Cost</span>
              </button>
            </div>
          </div>

          {/* Bottom Gradient Callout matching Mockup */}
          <div className="rounded-2xl bg-gradient-to-r from-[#240E4A] via-violet-800 to-purple-700 px-8 py-8 text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="hidden sm:flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-violet-200">
                <Headphones className="h-6 w-6" />
              </div>
              <div>
                <h2 className="font-display text-2xl font-extrabold">
                  Ready to Ship? Get Started Today!
                </h2>
                <p className="text-sm text-violet-100/85 mt-1">
                  Experience hassle-free logistics with QuickShip Enterprises.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-bold text-[#240E4A] hover:bg-violet-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Get a Quote</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

function renderServiceIcon(name: string) {
  switch (name) {
    case 'globe':
      return <Globe className="h-5 w-5" />;
    case 'plane':
      return <Plane className="h-5 w-5" />;
    case 'zap':
      return <Zap className="h-5 w-5" />;
    case 'truck':
      return <Truck className="h-5 w-5" />;
    case 'warehouse':
      return <Warehouse className="h-5 w-5" />;
    case 'refresh':
      return <RefreshCw className="h-5 w-5" />;
    default:
      return <Package className="h-5 w-5" />;
  }
}

function renderAdvantageIcon(name: string) {
  switch (name) {
    case 'zap':
      return <Zap className="h-5 w-5" />;
    case 'pin':
      return <MapPin className="h-5 w-5" />;
    case 'wallet':
      return <Wallet className="h-5 w-5" />;
    case 'map':
      return <Globe className="h-5 w-5" />;
    default:
      return <Package className="h-5 w-5" />;
  }
}

function renderDataIcon(name: string) {
  switch (name) {
    case 'refresh':
      return <RefreshCw className="h-5 w-5" />;
    case 'wallet':
      return <Wallet className="h-5 w-5" />;
    case 'clock':
      return <Clock className="h-5 w-5" />;
    case 'plug':
      return <Plug className="h-5 w-5" />;
    default:
      return <Zap className="h-5 w-5" />;
  }
}
