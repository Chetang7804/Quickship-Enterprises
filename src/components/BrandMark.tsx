import React, { useState } from 'react';
import { Package } from 'lucide-react';
import quickShipLogo from '../assets/images/quickship-logo.jpeg';

export function QuickShipLogo({
  dark = false,
  compact = false,
}: {
  dark?: boolean;
  compact?: boolean;
}) {
  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      {/* Company Logo */}
      <img
        src={quickShipLogo}
        alt="QuickShip Logo"
        className="h-10 w-10 object-contain rounded-lg"
      />

      {/* Company Name */}
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-lg font-extrabold tracking-tight ${
            dark ? 'text-white' : 'text-black'
          }`}
        >
          QuickShip{' '}
          <span className="text-violet-700 font-semibold">
            Enterprises
          </span>
        </span>

        {!compact && (
          <span
            className={`text-[11px] font-medium tracking-wide mt-0.5 ${
              dark ? 'text-violet-200/80' : 'text-slate-500'
            }`}
          >
            Hassle Free Shipping
          </span>
        )}
      </span>
    </span>
  );
}

interface SmartImageProps {
  src: string | null;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function SmartImage({
  src,
  alt,
  className = 'h-full w-full object-cover',
  fallbackLabel,
}: SmartImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-violet-100 via-purple-50 to-white p-6 text-center"
        role="img"
        aria-label={alt}
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-600/10 text-violet-700">
          <Package className="h-6 w-6" />
        </div>
        {fallbackLabel && (
          <span className="font-display text-sm font-semibold text-violet-950">
            {fallbackLabel}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
