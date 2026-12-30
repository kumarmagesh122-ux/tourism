import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  BookmarkCheck,
  Calendar,
  Car,
  Compass,
  Download,
  Hotel,
  Loader2,
  MapPin,
  Navigation,
  Sparkles,
  Users,
  Wallet,
  AlertCircle,
} from 'lucide-react';
import { DESTINATIONS } from '../data/destinations';
import { generateItinerary } from '../utils/itineraryGenerator';
import type { GeneratedItinerary } from '../types/travel';

const PREFERENCE_OPTIONS = [
  'Culture & Museums',
  'Food & Gastronomy',
  'Nature & Trails',
  'Photography',
  'Relaxation & Spa',
  'Nightlife & Skylines',
];

const BUDGET_TIERS = ['Essential', 'Comfort', 'Luxury'] as const;
const ACCOMMODATION_TYPES = [
  'Boutique Hotel',
  'Eco Resort',
  'Luxury Villa',
  'City Heritage Stay',
] as const;
const TRAVEL_STYLES = ['Relaxed', 'Balanced', 'Explorer'] as const;

const TRANSIT_MODES = [
  'Multi-Modal (Air + Rail + Road)',
  'Airways Priority',
  'Indian Railways Express',
  'Luxury Intercity Coach',
] as const;

const MODE_PARAM_MAP: Record<string, (typeof TRANSIT_MODES)[number]> = {
  airways: 'Airways Priority',
  railways: 'Indian Railways Express',
  roadways: 'Luxury Intercity Coach',
};

function addDaysIso(baseDate: Date, offset: number): string {
  const d = new Date(baseDate);
  d.setDate(d.getDate() + offset);
  return d.toISOString().split('T')[0];
}

export function TripPlannerPage() {
  const [searchParams] = useSearchParams();
  const initialDestSlug = searchParams.get('destination') || 'bali';
  const initialStyleNote = searchParams.get('style');
  const initialModeParam = searchParams.get('mode') || '';

  const today = new Date();
  const [destinationSlug, setDestinationSlug] = useState(
    DESTINATIONS.some((d) => d.slug === initialDestSlug) ? initialDestSlug : 'bali'
  );
  const [departureCity, setDepartureCity] = useState('Bengaluru (BLR)');
  const [transitMode, setTransitMode] = useState<(typeof TRANSIT_MODES)[number]>(
    MODE_PARAM_MAP[initialModeParam] ?? 'Multi-Modal (Air + Rail + Road)'
  );
  const [startDate, setStartDate] = useState(addDaysIso(today, 30));
  const [endDate, setEndDate] = useState(addDaysIso(today, 34));
  const [travellers, setTravellers] = useState(2);
  const [budgetTier, setBudgetTier] = useState<(typeof BUDGET_TIERS)[number]>('Comfort');
  const [accommodationType, setAccommodationType] =
    useState<(typeof ACCOMMODATION_TYPES)[number]>('Boutique Hotel');
  const [travelStyle, setTravelStyle] = useState<(typeof TRAVEL_STYLES)[number]>('Balanced');
  const [preferences, setPreferences] = useState<string[]>(
    initialStyleNote
      ? ['Culture & Museums', 'Photography', 'Nature & Trails']
      : ['Food & Gastronomy', 'Photography']
  );

  const [itinerary, setItinerary] = useState<GeneratedItinerary | null>(() => {
    const dest = DESTINATIONS.find((d) => d.slug === initialDestSlug) ?? DESTINATIONS[0];
    return generateItinerary({
      destination: dest,
      departureCity: 'London',
      startDate: addDaysIso(today, 30),
      endDate: addDaysIso(today, 34),
      travellers: 2,
      budgetTier: 'Comfort',
      accommodationType: 'Boutique Hotel',
      travelStyle: 'Balanced',
      preferences: ['Food & Gastronomy', 'Photography'],
    });
  });

  const [formError, setFormError] = useState('');
  const [saveState, setSaveState] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle');
  const [saveMessage, setSaveMessage] = useState('');

  const selectedDestination = useMemo(
    () => DESTINATIONS.find((d) => d.slug === destinationSlug) ?? DESTINATIONS[0],
    [destinationSlug]
  );

  const togglePreference = (pref: string) => {
    setPreferences((prev) =>
      prev.includes(pref) ? prev.filter((p) => p !== pref) : [...prev, pref]
    );
  };

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    setSaveState('idle');
    setSaveMessage('');

    if (!departureCity.trim()) {
      setFormError('Please enter your departure city or airport.');
      return;
    }
    if (!startDate || !endDate || new Date(endDate) <= new Date(startDate)) {
      setFormError('Return date must be at least 1 day after your departure date.');
      return;
    }
    if (travellers < 1 || travellers > 20) {
      setFormError('Number of travellers must be between 1 and 20.');
      return;
    }

    const result = generateItinerary({
      destination: selectedDestination,
      departureCity: departureCity.trim(),
      startDate,
      endDate,
      travellers,
      budgetTier,
      accommodationType,
      travelStyle,
      preferences: Array.from(new Set([...preferences, `Transit: ${transitMode}`])),
    });
    setItinerary(result);
  };

  const handleSaveItinerary = async () => {
    if (!itinerary) return;
    setSaveState('saving');
    setSaveMessage('');

    try {
      const res = await fetch('/api/itineraries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(itinerary),
      });
      const data = await res.json();
      if (!res.ok) {
        setSaveState('error');
        setSaveMessage(data.error || 'Could not save itinerary.');
        return;
      }
      setSaveState('saved');
      setSaveMessage('Itinerary saved to your trip workspace!');
    } catch {
      setSaveState('error');
      setSaveMessage('Unable to reach server to save itinerary. Ensure backend server is running.');
    }
  };

  const handleDownloadItinerary = () => {
    if (!itinerary) return;
    const lines = [
      'WHERETO — CUSTOM TRAVEL ITINERARY',
      '========================================',
      `Destination: ${itinerary.destinationName}`,
      `Departure City: ${itinerary.departureCity}`,
      `Dates: ${itinerary.startDate} to ${itinerary.endDate} (${itinerary.days.length} Days)`,
      `Travellers: ${itinerary.travellers}`,
      `Budget Tier: ${itinerary.budgetTier} | Stay: ${itinerary.accommodationType} | Style: ${itinerary.travelStyle}`,
      `Preferences: ${itinerary.preferences.join(', ') || 'General Sightseeing'}`,
      `Estimated Total (incl. est. flights): $${itinerary.totalEstimatedCostUsd.toLocaleString()} USD`,
      '',
      'DAY-BY-DAY PLAN:',
      ...itinerary.days.flatMap((d) => [
        `--- Day ${d.dayNumber}: ${d.title} ---`,
        `  Morning:   ${d.morningActivity}`,
        `  Afternoon: ${d.afternoonAttraction}`,
        `  Evening:   ${d.eveningExperience}`,
        `  Distance:  ~${d.distanceKm} km | Transit: ${d.transportMode}`,
        `  Stay:      ${d.staySuggestion}`,
        `  Est. Cost: $${d.estimatedDayCostUsd.toLocaleString()} USD`,
        '',
      ]),
      'Crafted by WHERETO — Where to Next?',
    ];

    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `whereto-itinerary-${itinerary.destinationSlug}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200 text-[#0B192C] text-[11px] font-bold uppercase tracking-[0.14em] mb-3">
            <Compass className="w-3.5 h-3.5 text-[#2563EB]" />
            Multi-Modal Smart Trip Planner
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-[#0B192C] leading-tight">
            Build your <span className="font-serif italic font-semibold text-[#2563EB]">day-by-day</span> route.
          </h1>
          <p className="mt-3 text-slate-600 text-base leading-relaxed">
            Configure your destination, departure hub, preferred Airways / Railways / Roadways transit
            mode, budget, and pace to generate a synchronized itinerary.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Form Panel */}
          <form
            onSubmit={handleGenerate}
            className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200/80 space-y-5"
          >
            <div>
              <label
                htmlFor="planner-destination"
                className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5"
              >
                Destination
              </label>
              <select
                id="planner-destination"
                value={destinationSlug}
                onChange={(e) => setDestinationSlug(e.target.value)}
                className="w-full px-4 py-3 rounded-2xl bg-slate-50 border border-slate-200 text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-orange"
              >
                {DESTINATIONS.map((d) => (
                  <option key={d.slug} value={d.slug}>
                    {d.name}, {d.country} (Recommended: {d.duration})
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="planner-departure"
                  className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5"
                >
                  Departure City
                </label>
                <input
                  id="planner-departure"
                  type="text"
                  required
                  value={departureCity}
                  onChange={(e) => setDepartureCity(e.target.value)}
                  placeholder="e.g. London, New York, Bengaluru"
                  className="w-full px-4 py-3 rounded-2xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-orange"
                />
              </div>

              <div>
                <label
                  htmlFor="planner-travellers"
                  className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5"
                >
                  Travellers
                </label>
                <input
                  id="planner-travellers"
                  type="number"
                  min={1}
                  max={20}
                  required
                  value={travellers}
                  onChange={(e) => setTravellers(Number(e.target.value))}
                  className="w-full px-4 py-3 rounded-2xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-orange"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="planner-start"
                  className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5"
                >
                  Start Date
                </label>
                <input
                  id="planner-start"
                  type="date"
                  required
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-orange"
                />
              </div>
              <div>
                <label
                  htmlFor="planner-end"
                  className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5"
                >
                  End Date
                </label>
                <input
                  id="planner-end"
                  type="date"
                  required
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-orange"
                />
              </div>
            </div>

            <div>
              <span className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                Preferred Transit Mode
              </span>
              <div className="grid grid-cols-2 gap-2">
                {TRANSIT_MODES.map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setTransitMode(mode)}
                    className={`px-3 py-2.5 rounded-xl text-[11px] font-bold border transition cursor-pointer text-left ${
                      transitMode === mode
                        ? 'bg-[#0B192C] text-white border-[#0B192C]'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-[#2563EB]'
                    }`}
                  >
                    {mode}
                  </button>
                ))}
              </div>
            </div>

            {/* Budget Range */}
            <div>
              <span className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                Budget Range
              </span>
              <div className="grid grid-cols-3 gap-2">
                {BUDGET_TIERS.map((tier) => (
                  <button
                    key={tier}
                    type="button"
                    onClick={() => setBudgetTier(tier)}
                    className={`py-2.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
                      budgetTier === tier
                        ? 'bg-brand-teal text-white border-brand-teal'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-brand-orange'
                    }`}
                  >
                    {tier}
                  </button>
                ))}
              </div>
            </div>

            {/* Accommodation & Style */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="planner-stay"
                  className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5"
                >
                  Accommodation Type
                </label>
                <select
                  id="planner-stay"
                  value={accommodationType}
                  onChange={(e) =>
                    setAccommodationType(e.target.value as (typeof ACCOMMODATION_TYPES)[number])
                  }
                  className="w-full px-4 py-3 rounded-2xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-orange"
                >
                  {ACCOMMODATION_TYPES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="planner-style"
                  className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5"
                >
                  Travel Style
                </label>
                <select
                  id="planner-style"
                  value={travelStyle}
                  onChange={(e) =>
                    setTravelStyle(e.target.value as (typeof TRAVEL_STYLES)[number])
                  }
                  className="w-full px-4 py-3 rounded-2xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-orange"
                >
                  {TRAVEL_STYLES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Preferences */}
            <div>
              <span className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                Travel Preferences
              </span>
              <div className="flex flex-wrap gap-2">
                {PREFERENCE_OPTIONS.map((pref) => {
                  const active = preferences.includes(pref);
                  return (
                    <button
                      key={pref}
                      type="button"
                      onClick={() => togglePreference(pref)}
                      className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition cursor-pointer ${
                        active
                          ? 'bg-orange-50 border-brand-orange text-brand-orange'
                          : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      {pref}
                    </button>
                  );
                })}
              </div>
            </div>

            {formError && (
              <div className="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-xs text-rose-700 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                {formError}
              </div>
            )}

            <button
              type="submit"
              className="w-full py-4 rounded-full bg-brand-orange text-white font-bold text-sm hover:bg-orange-600 transition shadow-lg shadow-orange-500/25 flex items-center justify-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              Generate Day-by-Day Itinerary
            </button>
          </form>

          {/* Right Output Panel */}
          <div className="lg:col-span-7 space-y-6">
            {itinerary && (
              <>
                {/* Overview Card */}
                <div className="bg-brand-teal text-white rounded-3xl p-7 shadow-xl">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-orange-300">
                        {itinerary.days.length}-Day {itinerary.travelStyle} Blueprint
                      </span>
                      <h2 className="text-2xl sm:text-3xl font-extrabold mt-1">
                        {itinerary.departureCity} → {itinerary.destinationName}
                      </h2>
                    </div>

                    <div className="text-left sm:text-right">
                      <p className="text-xs text-sky-200">Estimated Total Trip Cost</p>
                      <p className="text-3xl font-extrabold text-brand-orange">
                        ${itinerary.totalEstimatedCostUsd.toLocaleString()}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 pt-5 border-t border-white/15 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-orange-300 shrink-0" />
                      <span>
                        {itinerary.startDate} → {itinerary.endDate}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-orange-300 shrink-0" />
                      <span>{itinerary.travellers} Travellers</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Hotel className="w-4 h-4 text-orange-300 shrink-0" />
                      <span>{itinerary.accommodationType}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Wallet className="w-4 h-4 text-orange-300 shrink-0" />
                      <span>{itinerary.budgetTier} Tier</span>
                    </div>
                  </div>

                  {/* Save / Download / Book Actions */}
                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={handleSaveItinerary}
                      disabled={saveState === 'saving'}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-slate-900 text-xs font-bold hover:bg-sky-50 transition cursor-pointer disabled:opacity-70"
                    >
                      {saveState === 'saving' ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      ) : (
                        <BookmarkCheck className="w-3.5 h-3.5 text-brand-orange" />
                      )}
                      {saveState === 'saved' ? 'Saved' : 'Save Itinerary'}
                    </button>

                    <button
                      type="button"
                      onClick={handleDownloadItinerary}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/15 hover:bg-white/25 text-white text-xs font-bold transition cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      Download Itinerary (.txt)
                    </button>

                    <Link
                      to={`/booking?destination=${itinerary.destinationSlug}&departure=${itinerary.startDate}&return=${itinerary.endDate}&adults=${itinerary.travellers}`}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-brand-orange hover:bg-orange-600 text-white text-xs font-bold transition ml-auto"
                    >
                      Book This Trip
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>

                  {saveMessage && (
                    <p
                      className={`mt-3 text-xs font-semibold ${
                        saveState === 'error' ? 'text-rose-300' : 'text-emerald-300'
                      }`}
                    >
                      {saveMessage}
                    </p>
                  )}
                </div>

                {/* Day-by-Day Cards */}
                <div className="space-y-4">
                  {itinerary.days.map((day) => (
                    <div
                      key={day.dayNumber}
                      className="bg-white rounded-3xl p-6 border border-slate-200/75 shadow-sm"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-100">
                        <div className="flex items-center gap-3">
                          <span className="px-3 py-1 rounded-full bg-brand-orange text-white text-xs font-extrabold">
                            Day {day.dayNumber}
                          </span>
                          <h3 className="text-lg font-extrabold text-slate-900">{day.title}</h3>
                        </div>
                        <span className="text-sm font-extrabold text-brand-teal">
                          Est. ${day.estimatedDayCostUsd.toLocaleString()}
                        </span>
                      </div>

                      <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4 text-xs leading-relaxed">
                        <div className="p-3.5 rounded-2xl bg-sky-50/70">
                          <p className="font-bold uppercase tracking-wider text-brand-teal mb-1">
                            Morning
                          </p>
                          <p className="text-slate-700">{day.morningActivity}</p>
                        </div>
                        <div className="p-3.5 rounded-2xl bg-orange-50/70">
                          <p className="font-bold uppercase tracking-wider text-brand-orange mb-1">
                            Afternoon Attraction
                          </p>
                          <p className="text-slate-700">{day.afternoonAttraction}</p>
                        </div>
                        <div className="p-3.5 rounded-2xl bg-slate-50">
                          <p className="font-bold uppercase tracking-wider text-slate-600 mb-1">
                            Evening
                          </p>
                          <p className="text-slate-700">{day.eveningExperience}</p>
                        </div>
                      </div>

                      <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-600">
                        <span className="inline-flex items-center gap-1.5">
                          <Navigation className="w-3.5 h-3.5 text-brand-orange" />
                          <strong>Distance:</strong> ~{day.distanceKm} km
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Car className="w-3.5 h-3.5 text-brand-teal" />
                          <strong>Transport:</strong> {day.transportMode}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-brand-orange" />
                          <strong>Stay:</strong> {day.staySuggestion}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
