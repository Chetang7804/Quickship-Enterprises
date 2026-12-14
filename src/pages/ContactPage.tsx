import React from 'react';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { IMAGES, PageRoute, SITE_INFO } from '../data/quickshipData';
import { SmartImage } from '../components/BrandMark';
import { QuoteForm } from '../components/QuoteForm';

interface ContactPageProps {
  onNavigate: (route: PageRoute) => void;
}

export function ContactPage({ onNavigate }: ContactPageProps) {
  return (
    <div>
      {/* Hero Banner matching Contact Mockup */}
      <section className="relative overflow-hidden bg-[#F7F4FF] border-b border-violet-100">
        {/* Full-bleed Hero Background Image */}
        <div className="absolute inset-0">
          <SmartImage
            src={IMAGES.supportAgent}
            alt="QuickShip Enterprises customer support specialist"
            className="h-full w-full object-cover object-right"
            fallbackLabel="Dedicated Logistics Support"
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
              <span>Contact Us</span>
            </div>
            <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-[#1E0B3B] leading-tight">
              Get in Touch
            </h1>
            <p className="text-base sm:text-lg text-slate-700 max-w-xl">
              We&apos;re here to help! Reach out to us for any queries, custom shipping quotes, or dedicated support.
            </p>
          </div>
        </div>
      </section>

      {/* Main 2-Column Contact Layout */}
      <section className="py-14 px-4 sm:px-6 lg:px-8 bg-[#F7F4FF]/60">
        <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Send us a Message + Business Hours */}
          <div className="lg:col-span-7 space-y-6">
            <div className="rounded-2xl border border-violet-200/80 bg-white p-6 sm:p-8 shadow-sm">
              <div className="mb-6 space-y-1">
                <span className="text-xs font-bold tracking-wide text-violet-700">
                  Any Question? Write Down And Send Us
                </span>
                <h2 className="font-display text-2xl font-extrabold text-[#1E0B3B]">
                  Send us a Message
                </h2>
              </div>

              <QuoteForm
                fields={[
                  { name: 'name', label: 'Your Name', placeholder: 'Enter your name', required: true },
                  { name: 'email', label: 'Email Address', placeholder: 'Enter your email', required: true, type: 'email', inputMode: 'email' },
                  { name: 'phone', label: 'Phone Number', placeholder: 'Enter phone number', type: 'tel', inputMode: 'tel', full: true },
                  { name: 'message', label: 'Your Message', placeholder: 'Enter your message or shipping requirements', required: true, multiline: true, full: true },
                ]}
                submitLabel="Send Message"
                layout="stack"
                confirmationMessage="Message received! Our Indore support desk will contact you shortly."
              />
            </div>

            <div className="rounded-2xl border border-violet-100 bg-white p-6 flex items-center gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-100 text-violet-700">
                <Clock className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display text-base font-bold text-[#1E0B3B]">
                  Business Hours
                </h3>
                <p className="text-sm text-slate-600 tabular-nums">
                  {SITE_INFO.hours} · Sun: Closed
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Information + Office Map */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl border border-violet-200/80 bg-white p-6 sm:p-8 space-y-6 shadow-sm">
              <h2 className="font-display text-2xl font-extrabold text-[#1E0B3B]">
                Contact Information
              </h2>

              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-100 text-violet-700">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-slate-500">Make a Call</div>
                    <a
                      href={`tel:${SITE_INFO.phone}`}
                      className="font-display text-base font-bold text-[#1E0B3B] hover:text-violet-700 tabular-nums"
                    >
                      {SITE_INFO.phone}
                    </a>
                    <div className="text-xs text-slate-500 mt-0.5">{SITE_INFO.hours}</div>
                  </div>
                </div>

                <div className="flex items-start gap-4 border-t border-violet-100 pt-5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-100 text-violet-700">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-slate-500">Send a Mail</div>
                    <a
                      href={`mailto:${SITE_INFO.email}`}
                      className="font-display text-sm font-bold text-[#1E0B3B] hover:text-violet-700 break-all"
                    >
                      {SITE_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 border-t border-violet-100 pt-5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-100 text-violet-700">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-slate-500">Main Office</div>
                    <p className="text-sm font-bold text-[#1E0B3B]">
                      {SITE_INFO.contactAddressLine1}
                    </p>
                    <p className="text-sm text-slate-600 mt-0.5">
                      {SITE_INFO.contactAddressLine2}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Our Office Location Stylized Vector Map */}
            <div className="rounded-2xl border border-violet-200/80 bg-white p-6 space-y-4 shadow-sm">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-lg font-bold text-[#1E0B3B]">
                  Our Office Location
                </h3>
                <span className="text-xs font-semibold text-violet-700">
                  Indore, MP 452001
                </span>
              </div>

              <div className="rounded-xl overflow-hidden border border-violet-100 bg-[#F7F4FF]">
                <svg
                  viewBox="0 0 400 200"
                  className="w-full h-48 block"
                  role="img"
                  aria-label="Map showing QuickShip Enterprises office in Scheme No 71, Indore"
                >
                  <rect width="400" height="200" fill="#F5F3FF" />
                  {/* City grid blocks */}
                  <path d="M0 45 H400 M0 105 H400 M0 155 H400" stroke="#E9D5FF" strokeWidth="6" />
                  <path d="M75 0 V200 M185 0 V200 M310 0 V200" stroke="#E9D5FF" strokeWidth="6" />
                  <path d="M0 175 L400 35" stroke="#DDD6FE" strokeWidth="8" />
                  <rect x="95" y="55" width="70" height="40" rx="6" fill="#EDE9FE" />
                  <rect x="205" y="115" width="85" height="32" rx="6" fill="#EDE9FE" />
                  {/* Location Pin */}
                  <circle cx="195" cy="100" r="24" fill="#7C3AED" opacity="0.16" />
                  <path
                    d="M195 66c-10.5 0-19 8.5-19 19 0 14.2 19 33 19 33s19-18.8 19-33c0-10.5-8.5-19-19-19z"
                    fill="#6D28D9"
                  />
                  <circle cx="195" cy="85" r="7" fill="#FFFFFF" />
                  {/* Label */}
                  <rect x="220" y="72" width="122" height="30" rx="8" fill="#FFFFFF" stroke="#DDD6FE" />
                  <text
                    x="281"
                    y="91"
                    textAnchor="middle"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                    fontSize="12"
                    fontWeight="700"
                    fill="#1E0B3B"
                  >
                    QuickShip Hub
                  </text>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
