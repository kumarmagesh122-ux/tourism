import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Compass,
  Info,
  Loader2,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { DESTINATIONS } from '../data/destinations';

const PACKAGES = [
  {
    name: 'Essential Escape',
    multiplier: 1,
    description: 'Boutique stays, airport transfers & curated city guide',
  },
  {
    name: 'Signature Curated',
    multiplier: 1.35,
    description: '4–5 star resorts, private day excursions & local guides',
  },
  {
    name: 'Private Luxury',
    multiplier: 1.95,
    description: 'Flagship luxury suites, chauffeur transit & VIP access',
  },
] as const;

const TRANSIT_PREFERENCES = [
  'Multi-Modal (Air + Rail + Road)',
  'Airways Priority',
  'Indian Railways Express (LHB / VB)',
  'Luxury Intercity Coach (Volvo 9600)',
] as const;

const MODE_QUERY_MAP: Record<string, (typeof TRANSIT_PREFERENCES)[number]> = {
  airways: 'Airways Priority',
  railways: 'Indian Railways Express (LHB / VB)',
  roadways: 'Luxury Intercity Coach (Volvo 9600)',
};

function defaultDate(daysOffset: number): string {
  const d = new Date();
  d.setDate(d.getDate() + daysOffset);
  return d.toISOString().split('T')[0];
}

interface ConfirmedBooking {
  referenceCode: string;
  fullName: string;
  email: string;
  mobile: string;
  destinationName: string;
  departureDate: string;
  returnDate: string;
  adults: number;
  children: number;
  packageTier: string;
  estimatedTotalUsd: number;
  specialRequirements: string;
}

export function BookingPage() {
  const [searchParams] = useSearchParams();
  const paramDest = searchParams.get('destination') || 'bali';
  const paramDep = searchParams.get('departure') || defaultDate(30);
  const paramRet = searchParams.get('return') || defaultDate(35);
  const paramAdults = Number(searchParams.get('adults')) || 2;
  const paramMode = searchParams.get('mode') || '';

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [destinationSlug, setDestinationSlug] = useState(
    DESTINATIONS.some((d) => d.slug === paramDest) ? paramDest : 'bali'
  );
  const [transitPreference, setTransitPreference] = useState<(typeof TRANSIT_PREFERENCES)[number]>(
    MODE_QUERY_MAP[paramMode] ?? 'Multi-Modal (Air + Rail + Road)'
  );
  const [departureDate, setDepartureDate] = useState(paramDep);
  const [returnDate, setReturnDate] = useState(paramRet);
  const [adults, setAdults] = useState(Math.max(1, paramAdults));
  const [children, setChildren] = useState(0);
  const [packageTier, setPackageTier] =
    useState<(typeof PACKAGES)[number]['name']>('Signature Curated');
  const [specialRequirements, setSpecialRequirements] = useState('');

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState('');
  const [loading, setLoading] = useState(false);
  const [confirmed, setConfirmed] = useState<ConfirmedBooking | null>(null);

  const selectedDest = useMemo(
    () => DESTINATIONS.find((d) => d.slug === destinationSlug) ?? DESTINATIONS[0],
    [destinationSlug]
  );

  const selectedPackage = useMemo(
    () => PACKAGES.find((p) => p.name === packageTier) ?? PACKAGES[1],
    [packageTier]
  );

  const nights = useMemo(() => {
    const s = new Date(departureDate);
    const e = new Date(returnDate);
    const diff = Math.round((e.getTime() - s.getTime()) / (1000 * 60 * 60 * 24));
    return Number.isFinite(diff) && diff > 0 ? diff : selectedDest.durationDays - 1;
  }, [departureDate, returnDate, selectedDest.durationDays]);

  const estimatedTotalUsd = useMemo(() => {
    const basePerAdult =
      (selectedDest.startingPriceUsd / Math.max(selectedDest.durationDays - 1, 1)) * nights;
    const travellersEquivalent = adults + children * 0.6;
    return Math.round(basePerAdult * travellersEquivalent * selectedPackage.multiplier);
  }, [selectedDest, nights, adults, children, selectedPackage]);

  const validateClient = () => {
    const errs: Record<string, string> = {};
    if (fullName.trim().length < 2) {
      errs.fullName = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      errs.email = 'Please enter a valid email address.';
    }
    if (!/^[+\d\s()-]{7,20}$/.test(mobile.trim())) {
      errs.mobile = 'Please enter a valid mobile number (7–20 digits).';
    }
    if (!departureDate || !returnDate || new Date(returnDate) <= new Date(departureDate)) {
      errs.dates = 'Return date must be after departure date.';
    }
    if (adults < 1) {
      errs.adults = 'At least 1 adult is required.';
    }
    if (children < 0) {
      errs.children = 'Children count cannot be negative.';
    }
    setFieldErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError('');
    if (!validateClient()) return;

    setLoading(true);
    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: fullName.trim(),
          email: email.trim(),
          mobile: mobile.trim(),
          destinationSlug: selectedDest.slug,
          destinationName: `${selectedDest.name}, ${selectedDest.country}`,
          departureDate,
          returnDate,
          adults,
          children,
          packageTier,
          specialRequirements: [
            `Preferred Mode: ${transitPreference}`,
            specialRequirements.trim(),
          ]
            .filter(Boolean)
            .join(' | '),
          estimatedTotalUsd,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        if (data.fieldErrors) setFieldErrors(data.fieldErrors);
        setSubmitError(data.error || 'Please review the highlighted fields.');
        setLoading(false);
        return;
      }

      setConfirmed(data.booking);
      setLoading(false);
    } catch {
      setLoading(false);
      setSubmitError(
        'Could not connect to the booking server. Ensure the backend API is running and try again.'
      );
    }
  };

  if (confirmed) {
    return (
      <div className="min-h-screen bg-[#F7F9FC] pt-32 pb-24 px-6">
        <div className="max-w-2xl mx-auto bg-white rounded-3xl p-8 sm:p-12 shadow-xl border border-slate-100">
          <div className="w-14 h-14 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center mb-5">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-600">
            Booking Enquiry Confirmed
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-1">
            We’ve received your trip request!
          </h1>
          <p className="mt-3 text-slate-600 text-sm leading-relaxed">
            Thank you, <strong>{confirmed.fullName}</strong>. Your reservation enquiry has been
            logged under reference{' '}
            <span className="px-2.5 py-0.5 rounded-md bg-slate-100 font-mono font-bold text-slate-900">
              {confirmed.referenceCode}
            </span>
            . A WHERETO travel specialist will verify live availability and email{' '}
            <strong>{confirmed.email}</strong> within 4 business hours.
          </p>

          <div className="mt-6 p-4 rounded-2xl bg-sky-50 border border-sky-200 flex items-start gap-3 text-xs text-brand-teal">
            <Info className="w-4 h-4 shrink-0 mt-0.5 text-brand-orange" />
            <span>
              <strong>No online payment charged:</strong> Online card checkout is only enabled once
              live payment gateway credentials are configured and itinerary availability is confirmed.
            </span>
          </div>

          <div className="mt-7 border-t border-b border-slate-100 py-5 space-y-2.5 text-sm">
            <div className="flex justify-between">
              <span className="text-slate-500">Destination</span>
              <span className="font-bold text-slate-900">{confirmed.destinationName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Travel Dates</span>
              <span className="font-bold text-slate-900">
                {confirmed.departureDate} → {confirmed.returnDate}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Travellers</span>
              <span className="font-bold text-slate-900">
                {confirmed.adults} Adults{confirmed.children > 0 ? `, ${confirmed.children} Children` : ''}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Package Tier</span>
              <span className="font-bold text-slate-900">{confirmed.packageTier}</span>
            </div>
            <div className="flex justify-between pt-2 border-t border-slate-100">
              <span className="font-bold text-slate-900">Estimated Total Cost</span>
              <span className="text-xl font-extrabold text-brand-orange">
                ${confirmed.estimatedTotalUsd.toLocaleString()} USD
              </span>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to={`/destinations/${destinationSlug}`}
              className="px-6 py-3 rounded-full bg-brand-teal text-white text-xs font-bold hover:bg-brand-orange transition"
            >
              Back to Destination Guide
            </Link>
            <button
              type="button"
              onClick={() => {
                setConfirmed(null);
                setSpecialRequirements('');
              }}
              className="px-6 py-3 rounded-full bg-slate-100 text-slate-800 text-xs font-bold hover:bg-slate-200 transition cursor-pointer"
            >
              Submit Another Enquiry
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200 text-[#0B192C] text-[11px] font-bold uppercase tracking-[0.14em] mb-3">
            <Compass className="w-3.5 h-3.5 text-[#2563EB]" />
            Multi-Modal Booking &amp; Enquiry
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-[#0B192C] leading-tight">
            Reserve your <span className="font-serif italic font-semibold text-[#2563EB]">journey.</span>
          </h1>
          <p className="mt-3 text-slate-600 text-base leading-relaxed">
            Submit your destination, travel dates, preferred Air / Rail / Coach transit mode, and
            package tier with zero upfront card charge.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Booking Form */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200/80 space-y-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="booking-name"
                  className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5"
                >
                  Full Name *
                </label>
                <input
                  id="booking-name"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Alex Rivera"
                  className="w-full px-4 py-3 rounded-2xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange"
                />
                {fieldErrors.fullName && (
                  <p className="mt-1 text-xs text-rose-600">{fieldErrors.fullName}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="booking-email"
                  className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5"
                >
                  Email Address *
                </label>
                <input
                  id="booking-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@example.com"
                  className="w-full px-4 py-3 rounded-2xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange"
                />
                {fieldErrors.email && (
                  <p className="mt-1 text-xs text-rose-600">{fieldErrors.email}</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="booking-mobile"
                  className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5"
                >
                  Mobile Number *
                </label>
                <input
                  id="booking-mobile"
                  type="tel"
                  required
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  placeholder="+1 415 555 0142"
                  className="w-full px-4 py-3 rounded-2xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange"
                />
                {fieldErrors.mobile && (
                  <p className="mt-1 text-xs text-rose-600">{fieldErrors.mobile}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="booking-transit"
                  className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5"
                >
                  Preferred Transit Mode
                </label>
                <select
                  id="booking-transit"
                  value={transitPreference}
                  onChange={(e) =>
                    setTransitPreference(e.target.value as (typeof TRANSIT_PREFERENCES)[number])
                  }
                  className="w-full px-4 py-3 rounded-2xl bg-slate-50 border border-slate-200 text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                >
                  {TRANSIT_PREFERENCES.map((mode) => (
                    <option key={mode} value={mode}>
                      {mode}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="booking-destination"
                  className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5"
                >
                  Destination *
                </label>
                <select
                  id="booking-destination"
                  value={destinationSlug}
                  onChange={(e) => setDestinationSlug(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl bg-slate-50 border border-slate-200 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-brand-orange"
                >
                  {DESTINATIONS.map((d) => (
                    <option key={d.slug} value={d.slug}>
                      {d.name}, {d.country} (From ${d.startingPriceUsd})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="booking-dep"
                  className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5"
                >
                  Departure Date *
                </label>
                <input
                  id="booking-dep"
                  type="date"
                  required
                  value={departureDate}
                  onChange={(e) => setDepartureDate(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange"
                />
              </div>

              <div>
                <label
                  htmlFor="booking-ret"
                  className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5"
                >
                  Return Date *
                </label>
                <input
                  id="booking-ret"
                  type="date"
                  required
                  value={returnDate}
                  onChange={(e) => setReturnDate(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange"
                />
              </div>
            </div>
            {fieldErrors.dates && (
              <p className="text-xs text-rose-600 -mt-3">{fieldErrors.dates}</p>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="booking-adults"
                  className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5"
                >
                  Adults *
                </label>
                <input
                  id="booking-adults"
                  type="number"
                  min={1}
                  max={20}
                  value={adults}
                  onChange={(e) => setAdults(Math.max(1, Number(e.target.value)))}
                  className="w-full px-4 py-3 rounded-2xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange"
                />
              </div>

              <div>
                <label
                  htmlFor="booking-children"
                  className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5"
                >
                  Children
                </label>
                <input
                  id="booking-children"
                  type="number"
                  min={0}
                  max={15}
                  value={children}
                  onChange={(e) => setChildren(Math.max(0, Number(e.target.value)))}
                  className="w-full px-4 py-3 rounded-2xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange"
                />
              </div>
            </div>

            {/* Package Selection */}
            <div>
              <span className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                Package Selection
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {PACKAGES.map((pkg) => {
                  const selected = pkg.name === packageTier;
                  return (
                    <button
                      key={pkg.name}
                      type="button"
                      onClick={() => setPackageTier(pkg.name)}
                      className={`p-4 rounded-2xl border text-left transition cursor-pointer ${
                        selected
                          ? 'bg-brand-teal text-white border-brand-teal shadow-md'
                          : 'bg-slate-50 border-slate-200 text-slate-800 hover:border-brand-orange'
                      }`}
                    >
                      <p className="font-bold text-sm">{pkg.name}</p>
                      <p
                        className={`text-[11px] mt-1 leading-snug ${
                          selected ? 'text-sky-100/85' : 'text-slate-500'
                        }`}
                      >
                        {pkg.description}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label
                htmlFor="booking-notes"
                className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5"
              >
                Special Requirements
              </label>
              <textarea
                id="booking-notes"
                rows={3}
                value={specialRequirements}
                onChange={(e) => setSpecialRequirements(e.target.value)}
                placeholder="Dietary preferences, honeymoon room setup, wheelchair access, preferred flight timing..."
                className="w-full px-4 py-3 rounded-2xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange"
              />
            </div>

            {submitError && (
              <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-xs text-rose-700 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                {submitError}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 rounded-full bg-brand-orange text-white font-bold text-sm hover:bg-orange-600 transition shadow-lg shadow-orange-500/25 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Submitting Enquiry...
                </>
              ) : (
                <>
                  Submit Booking Enquiry
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Right Summary Card */}
          <aside className="lg:col-span-5 bg-brand-darkTeal text-white rounded-3xl overflow-hidden shadow-xl">
            <div className="h-48 relative">
              <img
                src={selectedDest.heroImage}
                alt={selectedDest.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-darkTeal via-brand-darkTeal/30 to-transparent" />
              <div className="absolute bottom-4 left-6 right-6">
                <p className="text-xs font-bold uppercase tracking-wider text-orange-300">
                  Booking Summary
                </p>
                <h2 className="text-2xl font-extrabold">
                  {selectedDest.name}, {selectedDest.country}
                </h2>
              </div>
            </div>

            <div className="p-7 space-y-4 text-sm">
              <div className="flex justify-between items-center py-2 border-b border-white/10">
                <span className="inline-flex items-center gap-2 text-sky-100/80">
                  <Calendar className="w-4 h-4 text-brand-orange" />
                  Duration
                </span>
                <span className="font-bold">
                  {nights} Nights ({departureDate} → {returnDate})
                </span>
              </div>

              <div className="flex justify-between items-center py-2 border-b border-white/10">
                <span className="inline-flex items-center gap-2 text-sky-100/80">
                  <Users className="w-4 h-4 text-brand-orange" />
                  Party Size
                </span>
                <span className="font-bold">
                  {adults} Adults{children > 0 ? `, ${children} Children` : ''}
                </span>
              </div>

              <div className="flex justify-between items-center py-2 border-b border-white/10">
                <span className="text-sky-100/80">Selected Package</span>
                <span className="font-bold text-orange-300">{packageTier}</span>
              </div>

              <div className="pt-2">
                <p className="text-xs text-sky-200">Estimated Total Cost</p>
                <p className="text-4xl font-extrabold text-brand-orange mt-1">
                  ${estimatedTotalUsd.toLocaleString()}
                  <span className="text-sm font-normal text-sky-100/75"> USD</span>
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-white/10 border border-white/10 text-xs text-sky-100/85 space-y-2">
                <p className="font-bold text-white inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  Transparent Enquiry Flow
                </p>
                <p className="leading-relaxed">
                  Submitting this form sends a verified enquiry to our travel desk without charging
                  any payment. Payment links are issued only after flight &amp; hotel confirmation.
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
