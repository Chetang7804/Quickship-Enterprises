import React, { useState } from 'react';
import {
  ArrowRight,
  Calculator,
  Check,
  Globe,
  Headphones,
  Plus,
  RefreshCw,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import {
  AUTO_NDR,
  IMAGES,
  KEY_ADVANTAGES,
  PageRoute,
  SERVICE_CARDS,
} from '../data/quickshipData';
import { SmartImage } from '../components/BrandMark';

interface ServicesPageProps {
  onNavigate: (route: PageRoute) => void;
}

export function ServicesPage({ onNavigate }: ServicesPageProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <div>
      {/* Hero Banner matching Services Mockup */}
      <section className="relative overflow-hidden bg-[#F7F4FF] border-b border-violet-100">
        {/* Full-bleed Hero Background Image */}
        <div className="absolute inset-0">
          <SmartImage
            src={IMAGES.heroServices}
            alt="Cargo aircraft flying over maritime container port"
            className="h-full w-full object-cover object-right"
            fallbackLabel="Comprehensive Logistics Fleet"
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

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="max-w-xl space-y-5">
            <span className="text-xs font-bold tracking-wide text-violet-700">
              Our Services
            </span>
            <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-[#1E0B3B] leading-tight">
              Comprehensive Logistics Solutions
            </h1>
            <p className="text-base sm:text-lg text-slate-700 max-w-xl">
              Explore courier and logistics services for domestic shipping, international shipments and business delivery requirements.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className="inline-flex items-center gap-2 rounded-xl bg-violet-700 px-6 py-3 text-sm font-semibold text-white shadow-sm shadow-violet-900/20 hover:bg-violet-800 transition-colors cursor-pointer"
              >
                <span>Get Started</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/rate-calculator')}
                className="inline-flex items-center gap-2 rounded-xl border border-violet-200 bg-white/95 px-5 py-3 text-sm font-semibold text-violet-800 hover:bg-violet-50 transition-colors cursor-pointer"
              >
                <Calculator className="h-4 w-4 text-violet-700" />
                <span>Calculate Rates</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 6-Card Services Grid */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="font-display text-3xl font-extrabold text-[#1E0B3B]">
                Our Services
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Explore our courier, shipping and logistics services for different business and delivery requirements.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/rate-calculator')}
              className="text-sm font-semibold text-violet-700 hover:text-violet-900 inline-flex items-center gap-1.5 cursor-pointer"
            >
              <span>Calculate Shipping Rates</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICE_CARDS.map((card) => {
              const isOpen = expandedId === card.id;
              return (
                <div
                  key={card.id}
                  className="rounded-2xl border border-violet-100 bg-white overflow-hidden flex flex-col justify-between hover:border-violet-300 transition-colors"
                >
                  <div>
                    <div className="relative aspect-[16/10] bg-[#F7F4FF] overflow-hidden">
                      {card.image ? (
                        <SmartImage
                          src={card.image}
                          alt={card.title}
                          fallbackLabel={card.title}
                        />
                      ) : (
                        <div className="h-full w-full flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-violet-100 via-purple-50 to-white p-6">
                          <div className="h-14 w-14 rounded-2xl bg-violet-700 text-white flex items-center justify-center shadow-sm">
                            <RefreshCw className="h-7 w-7" />
                          </div>
                          <span className="font-display text-sm font-bold text-violet-950">
                            Reverse Pickup Services
                          </span>
                        </div>
                      )}
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedId(isOpen ? null : card.id)
                        }
                        aria-label={`Toggle details for ${card.title}`}
                        className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-violet-700 text-white shadow-md hover:bg-violet-800 transition-colors cursor-pointer"
                      >
                        <Plus
                          className={`h-5 w-5 transition-transform ${
                            isOpen ? 'rotate-45' : ''
                          }`}
                        />
                      </button>
                    </div>

                    <div className="p-6 text-center space-y-2">
                      <h3 className="font-display text-xl font-bold text-[#1E0B3B]">
                        {card.title}
                      </h3>
                      <p className="text-sm font-medium text-violet-700">
                        {card.subtitle}
                      </p>
                      <p className="text-sm text-slate-600 leading-relaxed pt-1">
                        {card.description}
                      </p>

                      {isOpen && (
                        <ul className="mt-4 pt-4 border-t border-violet-100 space-y-2 text-left">
                          {card.highlights.map((h) => (
                            <li
                              key={h}
                              className="flex items-center gap-2 text-xs font-medium text-[#1E0B3B]"
                            >
                              <Check className="h-4 w-4 text-violet-700 shrink-0" />
                              <span>{h}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose QuickShip 4-Column Strip */}
      <section className="py-14 px-4 sm:px-6 lg:px-8 bg-[#F7F4FF] border-y border-violet-100">
        <div className="mx-auto max-w-7xl space-y-10">
          <div className="text-center space-y-2">
            <h2 className="font-display text-3xl font-extrabold text-[#1E0B3B]">
              Why Choose QuickShip?
            </h2>
            <p className="text-sm text-slate-600">{KEY_ADVANTAGES.text}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="rounded-2xl border border-violet-100 bg-white p-6 text-center space-y-2">
              <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-violet-100 text-violet-700">
                <Zap className="h-5 w-5" />
              </div>
              <h3 className="font-display text-base font-bold text-[#1E0B3B]">
                Courier Solutions
              </h3>
              <p className="text-xs text-slate-600">For Different Delivery Requirements</p>
            </div>
            <div className="rounded-2xl border border-violet-100 bg-white p-6 text-center space-y-2">
              <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-violet-100 text-violet-700">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <h3 className="font-display text-base font-bold text-[#1E0B3B]">
                Secure Handling
              </h3>
              <p className="text-xs text-slate-600">With Care</p>
            </div>
            <div className="rounded-2xl border border-violet-100 bg-white p-6 text-center space-y-2">
              <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-violet-100 text-violet-700">
                <Globe className="h-5 w-5" />
              </div>
              <h3 className="font-display text-base font-bold text-[#1E0B3B]">
                Shipping Assistance
              </h3>
              <p className="text-xs text-slate-600">Get Support With Your Shipping Enquiries</p>
            </div>
            <div className="rounded-2xl border border-violet-100 bg-white p-6 text-center space-y-2">
              <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-violet-100 text-violet-700">
                <Headphones className="h-5 w-5" />
              </div>
              <h3 className="font-display text-base font-bold text-[#1E0B3B]">
                Customer Assistance
              </h3>
              <p className="text-xs text-slate-600">Contact Our Team for Assistance</p>
            </div>
          </div>

          <div className="rounded-2xl bg-[#240E4A] p-8 text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-1.5 max-w-2xl">
              <h3 className="font-display text-xl font-bold">{AUTO_NDR.title}</h3>
              <p className="text-sm text-violet-200">{AUTO_NDR.sub}</p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#240E4A] hover:bg-violet-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Request Custom Plan</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
