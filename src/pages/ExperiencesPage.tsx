import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Compass } from 'lucide-react';
import { EXPERIENCES } from '../data/experiences';
import { DESTINATIONS } from '../data/destinations';

export function ExperiencesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialSlug = searchParams.get('category') || EXPERIENCES[0].slug;
  const [selectedSlug, setSelectedSlug] = useState(initialSlug);

  useEffect(() => {
    const param = searchParams.get('category');
    if (param && EXPERIENCES.some((e) => e.slug === param)) {
      setSelectedSlug(param);
    }
  }, [searchParams]);

  const activeExp = EXPERIENCES.find((e) => e.slug === selectedSlug) ?? EXPERIENCES[0];
  const matchingDestinations = DESTINATIONS.filter((d) =>
    activeExp.recommendedDestinations.includes(d.slug)
  );

  const handleSelect = (slug: string) => {
    setSelectedSlug(slug);
    setSearchParams({ category: slug });
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200 text-[#0B192C] text-[11px] font-bold uppercase tracking-[0.14em] mb-3">
            <Compass className="w-3.5 h-3.5 text-[#2563EB]" />8 Signature Travel Categories
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#0B192C] leading-tight">
            Travel <span className="font-serif italic font-semibold text-[#2563EB]">Experiences.</span>
          </h1>
          <p className="mt-4 text-slate-600 text-base leading-relaxed">
            Choose the rhythm of your journey—from volcanic summit treks and overwater reefs to
            scenic Indian Railways hill corridors and multi-generational family escapes.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-10 flex flex-wrap gap-2.5">
          {EXPERIENCES.map((exp) => {
            const active = exp.slug === activeExp.slug;
            return (
              <button
                key={exp.id}
                type="button"
                onClick={() => handleSelect(exp.slug)}
                className={`px-4 py-2.5 rounded-full text-xs font-bold transition cursor-pointer ${
                  active
                    ? 'bg-brand-teal text-white shadow-md'
                    : 'bg-white border border-slate-200 text-slate-700 hover:border-brand-orange'
                }`}
              >
                {exp.title}
              </button>
            );
          })}
        </div>

        {/* Featured Active Experience Spotlight */}
        <div className="mt-8 bg-white rounded-3xl overflow-hidden shadow-lg border border-slate-100 grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-6 relative min-h-[320px] lg:min-h-[420px]">
            <img
              src={activeExp.image}
              alt={activeExp.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-white">
              <span className="px-3 py-1 rounded-full bg-brand-orange text-xs font-bold">
                {activeExp.typicalDuration}
              </span>
              <span className="text-sm font-bold">
                From ${activeExp.startingPriceUsd.toLocaleString()}
              </span>
            </div>
          </div>

          <div className="lg:col-span-6 p-8 sm:p-10 flex flex-col justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-brand-orange">
                {activeExp.subtitle}
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-1">
                {activeExp.title}
              </h2>
              <p className="mt-4 text-slate-600 text-base leading-relaxed">
                {activeExp.description}
              </p>

              <div className="mt-6 space-y-2.5">
                {activeExp.highlights.map((h) => (
                  <div key={h} className="flex items-center gap-2.5 text-sm text-slate-800">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span className="font-medium">{h}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to={`/planner?style=${encodeURIComponent(activeExp.title)}`}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-brand-orange text-white text-sm font-semibold hover:bg-orange-600 transition"
              >
                Plan a {activeExp.title} Trip
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/booking"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-slate-100 text-slate-900 text-sm font-semibold hover:bg-slate-200 transition"
              >
                Enquire Now
              </Link>
            </div>
          </div>
        </div>

        {/* Recommended Destinations for this Experience */}
        <div className="mt-14">
          <h3 className="text-2xl font-extrabold text-slate-900 mb-6">
            Recommended destinations for{' '}
            <span className="font-serif italic text-brand-orange">{activeExp.title}</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {matchingDestinations.map((dest) => (
              <Link
                key={dest.slug}
                to={`/destinations/${dest.slug}`}
                className="group bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition"
              >
                <div className="h-44 overflow-hidden">
                  <img
                    src={dest.heroImage}
                    alt={dest.name}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-brand-orange">
                    {dest.country} • {dest.duration}
                  </p>
                  <h4 className="text-lg font-extrabold text-slate-900 mt-1">{dest.name}</h4>
                  <p className="text-xs text-slate-600 mt-1 line-clamp-2">
                    {dest.shortDescription}
                  </p>
                  <div className="mt-4 flex items-center justify-between text-xs font-bold text-brand-teal">
                    <span>From ${dest.startingPriceUsd.toLocaleString()}</span>
                    <span className="inline-flex items-center gap-1 group-hover:text-brand-orange">
                      Explore <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* All 8 Categories Grid */}
        <div className="mt-16">
          <h3 className="text-2xl font-extrabold text-slate-900 mb-6">All experience categories</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {EXPERIENCES.map((exp) => (
              <button
                key={exp.id}
                type="button"
                onClick={() => {
                  handleSelect(exp.slug);
                  window.scrollTo({ top: 180, behavior: 'smooth' });
                }}
                className={`text-left rounded-3xl overflow-hidden border transition cursor-pointer bg-white ${
                  exp.slug === activeExp.slug
                    ? 'border-brand-orange ring-2 ring-brand-orange/30 shadow-md'
                    : 'border-slate-100 hover:shadow-lg'
                }`}
              >
                <div className="h-36 overflow-hidden">
                  <img src={exp.image} alt={exp.title} className="w-full h-full object-cover" />
                </div>
                <div className="p-4">
                  <h4 className="font-extrabold text-slate-900 text-base">{exp.title}</h4>
                  <p className="text-xs text-slate-500 mt-1 line-clamp-2">{exp.subtitle}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
