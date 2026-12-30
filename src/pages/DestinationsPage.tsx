import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, Clock, MapPin, Search } from 'lucide-react';
import { DESTINATIONS } from '../data/destinations';

const REGIONS = ['All', 'Asia', 'Europe', 'India', 'North America', 'Middle East'] as const;

export function DestinationsPage() {
  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') || '');

  useEffect(() => {
    const paramQ = searchParams.get('q');
    if (paramQ !== null) setQuery(paramQ);
  }, [searchParams]);
  const [region, setRegion] = useState<string>('All');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'duration'>('featured');

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = DESTINATIONS.filter((d) => {
      const okRegion = region === 'All' || d.region === region;
      const okQuery =
        !q ||
        d.name.toLowerCase().includes(q) ||
        d.country.toLowerCase().includes(q) ||
        d.tagline.toLowerCase().includes(q) ||
        d.experienceTags.some((t) => t.toLowerCase().includes(q));
      return okRegion && okQuery;
    });

    if (sortBy === 'price-asc') {
      return [...filtered].sort((a, b) => a.startingPriceUsd - b.startingPriceUsd);
    }
    if (sortBy === 'duration') {
      return [...filtered].sort((a, b) => b.durationDays - a.durationDays);
    }
    return filtered;
  }, [query, region, sortBy]);

  return (
    <div className="min-h-screen bg-[#F8FAFC] pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-2xl">
          <span className="inline-block px-3 py-1 rounded-full bg-white border border-slate-200 text-[#0B192C] text-[11px] font-bold uppercase tracking-[0.14em] mb-3">
            12 Connected Destinations
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#0B192C] leading-tight">
            Explore the <span className="font-serif italic font-semibold text-[#2563EB]">network.</span>
          </h1>
          <p className="mt-4 text-slate-600 text-base leading-relaxed">
            Search across domestic Indian rail-and-highway hubs and international aviation routes to
            view complete guides, interactive maps, budgets, and multi-modal booking options.
          </p>
        </div>

        {/* Search & Filters Bar */}
        <div className="mt-10 bg-white rounded-3xl p-4 sm:p-5 border border-slate-200/80 shadow-sm flex flex-col lg:flex-row gap-4 lg:items-center justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Bali, Tokyo, Switzerland, Ooty..."
              aria-label="Search all destinations"
              className="w-full pl-11 pr-4 py-2.5 rounded-full bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {REGIONS.map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRegion(r)}
                className={`px-3.5 py-2 rounded-full text-xs font-semibold transition cursor-pointer ${
                  region === r
                    ? 'bg-brand-teal text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {r}
              </button>
            ))}
          </div>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
            aria-label="Sort destinations"
            className="px-4 py-2.5 rounded-full bg-slate-100 text-xs font-semibold text-slate-700 focus:outline-none cursor-pointer"
          >
            <option value="featured">Sort: Featured</option>
            <option value="price-asc">Sort: Starting Price (Low → High)</option>
            <option value="duration">Sort: Longest Duration</option>
          </select>
        </div>

        {/* Grid */}
        {list.length === 0 ? (
          <div className="mt-12 bg-white rounded-3xl p-12 text-center border border-slate-200">
            <h2 className="text-xl font-bold text-slate-900">No destinations found</h2>
            <p className="text-sm text-slate-500 mt-1">
              Try clearing your search filter to view all 12 destinations.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setRegion('All');
              }}
              className="mt-5 px-6 py-2.5 rounded-full bg-brand-orange text-white text-xs font-semibold cursor-pointer"
            >
              Show All Destinations
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {list.map((dest) => (
              <Link
                key={dest.slug}
                to={`/destinations/${dest.slug}`}
                className="group bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-2xl transition-all duration-300 flex flex-col"
              >
                <div className="relative h-60 overflow-hidden bg-slate-200">
                  <img
                    src={dest.heroImage}
                    alt={`${dest.name}, ${dest.country}`}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-transparent to-transparent" />
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/90 backdrop-blur text-slate-900 text-[11px] font-bold inline-flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-brand-orange" />
                    {dest.country}
                  </span>
                  <span className="absolute top-4 right-4 px-2.5 py-1 rounded-full bg-slate-950/65 text-white text-[11px] font-bold">
                    {dest.number}
                  </span>
                  <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-white">
                    <h2 className="text-2xl font-extrabold">{dest.name}</h2>
                    <span className="text-sm font-bold text-orange-300">
                      From ${dest.startingPriceUsd.toLocaleString()}
                    </span>
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {dest.shortDescription}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                      <Clock className="w-3.5 h-3.5 text-brand-orange" />
                      {dest.duration}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-teal group-hover:text-brand-orange transition">
                      Explore Destination
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
