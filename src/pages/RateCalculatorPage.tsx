import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Calculator,
  CheckCircle2,
  PackageCheck,
  ShieldCheck,
  Truck,
  Zap,
} from 'lucide-react';
import {
  COURIER_RATE_CONFIG,
  IMAGES,
  PageRoute,
} from '../data/quickshipData';
import { SmartImage } from '../components/BrandMark';

interface RateCalculatorPageProps {
  onNavigate: (route: PageRoute) => void;
  onBookCourier?: (booking: {
    courier: string;
    rate: number;
    mode: string;
    eta: string;
    paymentMode: 'Prepaid' | 'COD';
    weight: string;
    pickupPin: string;
    deliveryPin: string;
  }) => void;
}

export function RateCalculatorPage({
  onNavigate,
  onBookCourier,
}: RateCalculatorPageProps) {
  const [pickupPin, setPickupPin] = useState('560001');
  const [deliveryPin, setDeliveryPin] = useState('110001');
  const [weight, setWeight] = useState('1.0');
  const [length, setLength] = useState('10');
  const [width, setWidth] = useState('10');
  const [height, setHeight] = useState('10');
  const [shipmentValue, setShipmentValue] = useState('1000');
  const [paymentMode, setPaymentMode] = useState<'Prepaid' | 'COD'>('Prepaid');
  const [calculatedAt, setCalculatedAt] = useState(0);
  const [bookedCourier, setBookedCourier] = useState<string | null>(null);
  const [pinError, setPinError] = useState<string | null>(null);

  const parsedMetrics = useMemo(() => {
    const actualWeight = Math.max(0.2, parseFloat(weight) || 1.0);
    const l = Math.max(1, parseFloat(length) || 10);
    const w = Math.max(1, parseFloat(width) || 10);
    const h = Math.max(1, parseFloat(height) || 10);
    const volumetricWeight = (l * w * h) / 5000;
    const chargeableWeight = Math.max(actualWeight, volumetricWeight);
    const valueNum = Math.max(0, parseFloat(shipmentValue) || 1000);

    // Zone factor based on pincode prefix difference
    const pPrefix = parseInt(pickupPin.slice(0, 2) || '56', 10);
    const dPrefix = parseInt(deliveryPin.slice(0, 2) || '11', 10);
    const isSameZone = Math.abs(pPrefix - dPrefix) <= 5;
    const zoneFactor = isSameZone ? 0.9 : 1.0;
    const codFee = paymentMode === 'COD' ? Math.max(35, Math.round(valueNum * 0.02)) : 0;

    return {
      actualWeight,
      volumetricWeight,
      chargeableWeight,
      zoneFactor,
      codFee,
    };
  }, [weight, length, width, height, shipmentValue, pickupPin, deliveryPin, paymentMode, calculatedAt]);

  const computedRates = useMemo(() => {
    const halfKgSlabs = Math.max(1, Math.ceil(parsedMetrics.chargeableWeight / 0.5) - 1);
    return COURIER_RATE_CONFIG.map((c) => {
      const raw = (c.baseRate + halfKgSlabs * c.perHalfKg) * parsedMetrics.zoneFactor + parsedMetrics.codFee;
      const rate = Math.round(raw);
      return {
        ...c,
        rate,
      };
    });
  }, [parsedMetrics]);

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^\d{6}$/.test(pickupPin.trim()) || !/^\d{6}$/.test(deliveryPin.trim())) {
      setPinError('Please enter valid 6-digit pickup and delivery pincodes.');
      return;
    }
    setPinError(null);
    setBookedCourier(null);
    setCalculatedAt((c) => c + 1);
  };

  const handleBook = (row: (typeof computedRates)[number]) => {
    setBookedCourier(row.courier);
    if (onBookCourier) {
      onBookCourier({
        courier: row.courier,
        rate: row.rate,
        mode: row.mode,
        eta: row.eta,
        paymentMode,
        weight: `${parsedMetrics.chargeableWeight.toFixed(1)} kg`,
        pickupPin,
        deliveryPin,
      });
    }
  };

  return (
    <div>
      {/* Hero Banner matching Shipping Calculator Mockup */}
      <section className="relative overflow-hidden bg-[#F7F4FF] border-b border-violet-100">
        {/* Full-bleed Hero Background Image */}
        <div className="absolute inset-0">
          <SmartImage
            src={IMAGES.rateCalculator}
            alt="Digital shipping calculator resting on stacked delivery parcels"
            className="h-full w-full object-cover object-right"
            fallbackLabel="Shipping Rate Calculator"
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
              <span>Instant Multi-Courier Quotes</span>
              <span aria-hidden="true">·</span>
              <span>29,000+ Pin Codes</span>
            </div>
            <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-[#1E0B3B] leading-tight">
              Shipping Rate Calculator
            </h1>
            <p className="text-base sm:text-lg text-slate-700 max-w-xl">
              Check the best rates across multiple couriers in seconds.
            </p>
          </div>
        </div>
      </section>

      {/* Main Calculator Form + Comparison Table */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-[#F7F4FF]/60">
        <div className="mx-auto max-w-5xl space-y-8">
          {/* Shipment Details Card */}
          <form
            onSubmit={handleCalculate}
            className="rounded-2xl border border-violet-200/80 bg-white p-6 sm:p-8 shadow-sm space-y-6"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-violet-100 pb-4">
              <h2 className="font-display text-xl font-bold text-[#1E0B3B]">
                Enter Shipment Details
              </h2>
              <span className="text-xs font-mono text-slate-500 tabular-nums">
                Chargeable Weight: {parsedMetrics.chargeableWeight.toFixed(2)} kg (Volumetric:{' '}
                {parsedMetrics.volumetricWeight.toFixed(2)} kg)
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="calc-pickup"
                  className="block text-xs font-semibold text-[#1E0B3B] mb-1.5"
                >
                  Pickup Pincode
                </label>
                <input
                  id="calc-pickup"
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  value={pickupPin}
                  onChange={(e) => setPickupPin(e.target.value)}
                  placeholder="e.g. 560001"
                  className="w-full rounded-xl border border-violet-200 bg-violet-50/30 px-4 py-2.5 text-sm font-mono text-[#1E0B3B] focus:border-violet-600 focus:bg-white focus:outline-none tabular-nums"
                />
              </div>

              <div>
                <label
                  htmlFor="calc-delivery"
                  className="block text-xs font-semibold text-[#1E0B3B] mb-1.5"
                >
                  Delivery Pincode
                </label>
                <input
                  id="calc-delivery"
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  value={deliveryPin}
                  onChange={(e) => setDeliveryPin(e.target.value)}
                  placeholder="e.g. 110001"
                  className="w-full rounded-xl border border-violet-200 bg-violet-50/30 px-4 py-2.5 text-sm font-mono text-[#1E0B3B] focus:border-violet-600 focus:bg-white focus:outline-none tabular-nums"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div>
                <label
                  htmlFor="calc-weight"
                  className="block text-xs font-semibold text-[#1E0B3B] mb-1.5"
                >
                  Parcel Weight (kg)
                </label>
                <input
                  id="calc-weight"
                  type="number"
                  step="0.1"
                  min="0.1"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  placeholder="e.g. 1.0"
                  className="w-full rounded-xl border border-violet-200 bg-violet-50/30 px-4 py-2.5 text-sm font-mono text-[#1E0B3B] focus:border-violet-600 focus:bg-white focus:outline-none tabular-nums"
                />
              </div>

              <div>
                <label
                  htmlFor="calc-length"
                  className="block text-xs font-semibold text-[#1E0B3B] mb-1.5"
                >
                  Length (cm)
                </label>
                <input
                  id="calc-length"
                  type="number"
                  min="1"
                  value={length}
                  onChange={(e) => setLength(e.target.value)}
                  placeholder="e.g. 10"
                  className="w-full rounded-xl border border-violet-200 bg-violet-50/30 px-4 py-2.5 text-sm font-mono text-[#1E0B3B] focus:border-violet-600 focus:bg-white focus:outline-none tabular-nums"
                />
              </div>

              <div>
                <label
                  htmlFor="calc-width"
                  className="block text-xs font-semibold text-[#1E0B3B] mb-1.5"
                >
                  Width (cm)
                </label>
                <input
                  id="calc-width"
                  type="number"
                  min="1"
                  value={width}
                  onChange={(e) => setWidth(e.target.value)}
                  placeholder="e.g. 10"
                  className="w-full rounded-xl border border-violet-200 bg-violet-50/30 px-4 py-2.5 text-sm font-mono text-[#1E0B3B] focus:border-violet-600 focus:bg-white focus:outline-none tabular-nums"
                />
              </div>

              <div>
                <label
                  htmlFor="calc-height"
                  className="block text-xs font-semibold text-[#1E0B3B] mb-1.5"
                >
                  Height (cm)
                </label>
                <input
                  id="calc-height"
                  type="number"
                  min="1"
                  value={height}
                  onChange={(e) => setHeight(e.target.value)}
                  placeholder="e.g. 10"
                  className="w-full rounded-xl border border-violet-200 bg-violet-50/30 px-4 py-2.5 text-sm font-mono text-[#1E0B3B] focus:border-violet-600 focus:bg-white focus:outline-none tabular-nums"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 items-end">
              <div>
                <label
                  htmlFor="calc-value"
                  className="block text-xs font-semibold text-[#1E0B3B] mb-1.5"
                >
                  Shipment Value (₹)
                </label>
                <input
                  id="calc-value"
                  type="number"
                  min="0"
                  value={shipmentValue}
                  onChange={(e) => setShipmentValue(e.target.value)}
                  placeholder="e.g. 1000"
                  className="w-full rounded-xl border border-violet-200 bg-violet-50/30 px-4 py-2.5 text-sm font-mono text-[#1E0B3B] focus:border-violet-600 focus:bg-white focus:outline-none tabular-nums"
                />
              </div>

              <div>
                <span className="block text-xs font-semibold text-[#1E0B3B] mb-1.5">
                  Payment Mode
                </span>
                <div className="grid grid-cols-2 gap-2 rounded-xl bg-violet-50 p-1 border border-violet-100">
                  <button
                    type="button"
                    onClick={() => setPaymentMode('Prepaid')}
                    className={`rounded-lg py-2 text-sm font-semibold transition-colors cursor-pointer ${
                      paymentMode === 'Prepaid'
                        ? 'bg-violet-700 text-white shadow-sm'
                        : 'text-violet-900 hover:bg-white'
                    }`}
                  >
                    Prepaid
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMode('COD')}
                    className={`rounded-lg py-2 text-sm font-semibold transition-colors cursor-pointer ${
                      paymentMode === 'COD'
                        ? 'bg-violet-700 text-white shadow-sm'
                        : 'text-violet-900 hover:bg-white'
                    }`}
                  >
                    COD
                  </button>
                </div>
              </div>
            </div>

            {pinError && (
              <p role="alert" className="text-xs font-semibold text-red-600">
                {pinError}
              </p>
            )}

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-violet-700 px-6 py-3.5 text-sm font-semibold text-white shadow-sm shadow-violet-900/15 hover:bg-violet-800 transition-colors cursor-pointer"
            >
              <Calculator className="h-4 w-4" />
              <span>Calculate Rates</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          {/* Best Rates Comparison Table */}
          <div className="rounded-2xl border border-violet-200/80 bg-white overflow-hidden shadow-sm">
            <div className="px-6 py-5 border-b border-violet-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <h2 className="font-display text-xl font-bold text-[#1E0B3B]">
                Best Rates Comparison
              </h2>
              <span className="text-xs text-slate-500 font-mono tabular-nums">
                {pickupPin} → {deliveryPin} · {paymentMode}
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#F7F4FF] border-b border-violet-100 text-xs font-bold text-[#1E0B3B]">
                    <th className="py-3.5 px-6">Courier</th>
                    <th className="py-3.5 px-6">Rate (₹)</th>
                    <th className="py-3.5 px-6">Mode</th>
                    <th className="py-3.5 px-6">Est. Delivery</th>
                    <th className="py-3.5 px-6 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-violet-100 text-sm">
                  {computedRates.map((row) => (
                    <tr
                      key={row.courier}
                      className="hover:bg-violet-50/40 transition-colors"
                    >
                      <td className="py-4 px-6 font-display font-bold text-[#1E0B3B]">
                        <div className="flex items-center gap-2.5">
                          <span>{row.courier}</span>
                          {row.badge && (
                            <span
                              className={`text-[11px] font-semibold px-2 py-0.5 rounded-md ${
                                row.badge === 'Cheapest'
                                  ? 'bg-emerald-50 text-emerald-700'
                                  : 'bg-violet-100 text-violet-700'
                              }`}
                            >
                              {row.badge}
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="py-4 px-6 font-mono font-bold text-violet-800 tabular-nums">
                        ₹{row.rate}
                      </td>
                      <td className="py-4 px-6 text-slate-600">{row.mode}</td>
                      <td className="py-4 px-6 text-slate-600 tabular-nums">
                        {row.eta}
                      </td>
                      <td className="py-4 px-6 text-right">
                        <button
                          type="button"
                          onClick={() => handleBook(row)}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-violet-700 px-4 py-2 text-xs font-semibold text-white hover:bg-violet-800 transition-colors whitespace-nowrap cursor-pointer"
                        >
                          <span>Book</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {bookedCourier && (
              <div
                role="status"
                className="m-6 rounded-xl border border-emerald-200 bg-emerald-50 px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="flex items-center gap-2.5 text-sm font-medium text-emerald-900">
                  <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0" />
                  <span>
                    Selected <strong>{bookedCourier}</strong> for {pickupPin} →{' '}
                    {deliveryPin} ({paymentMode}). Continue in your Merchant Workspace or request a quote.
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('/dashboard')}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Open Merchant Workspace</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            )}

            {/* Trust Strip matching Mockup Bottom */}
            <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-violet-100 border-t border-violet-100 bg-[#F7F4FF]/70">
              <div className="flex items-center justify-center gap-2 py-4 px-4 text-xs font-semibold text-[#1E0B3B]">
                <Zap className="h-4 w-4 text-violet-700" />
                <span>Best Rates</span>
              </div>
              <div className="flex items-center justify-center gap-2 py-4 px-4 text-xs font-semibold text-[#1E0B3B]">
                <Truck className="h-4 w-4 text-violet-700" />
                <span>Multiple Couriers</span>
              </div>
              <div className="flex items-center justify-center gap-2 py-4 px-4 text-xs font-semibold text-[#1E0B3B]">
                <ShieldCheck className="h-4 w-4 text-violet-700" />
                <span>100% Secure</span>
              </div>
            </div>
          </div>

          {/* International Starting Rate Note */}
          <div className="rounded-2xl border border-violet-100 bg-white p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-100 text-violet-700">
                <PackageCheck className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display text-sm font-bold text-[#1E0B3B]">
                  Shipping Internationally?
                </h3>
                <p className="text-xs text-slate-600">
                  International Shipping starts from ₹300 per kg* across 220+ countries.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="inline-flex items-center gap-1.5 rounded-xl border border-violet-200 px-4 py-2 text-xs font-semibold text-violet-800 hover:bg-violet-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Request International Quote</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
