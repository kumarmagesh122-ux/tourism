import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Car,
  Compass,
  Hotel,
  MapPin,
  Plane,
  Sparkles,
  Utensils,
  Wallet,
  X,
} from 'lucide-react';
import { getDestinationBySlug, DESTINATIONS } from '../data/destinations';
import { DestinationMap } from '../components/DestinationMap';

export function DestinationDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const destination = slug ? getDestinationBySlug(slug) : undefined;
  const [lightboxImage, setLightboxImage] = useState<{ url: string; caption: string } | null>(
    null
  );

  if (!destination) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-6 pt-28 pb-20 text-center">
        <h1 className="text-4xl font-extrabold text-slate-900">Destination not found</h1>
        <p className="mt-3 text-slate-600 max-w-md">
          We couldn’t find that destination in our curated collection. Explore all 12 destinations
          below.
        </p>
        <Link
          to="/destinations"
          className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-brand-orange text-white font-semibold text-sm"
        >
          Browse All Destinations
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  const estimatedTotalForTrip =
    destination.budgetBreakdown.flightsEstimateUsd +
    destination.budgetBreakdown.stayPerNightUsd * Math.max(destination.durationDays - 1, 1) +
    destination.budgetBreakdown.foodAndTransportPerDayUsd * destination.durationDays +
    destination.budgetBreakdown.activitiesEstimateUsd;

  const related = DESTINATIONS.filter((d) => d.slug !== destination.slug).slice(0, 3);

  return (
    <article className="bg-[#F7F9FC] min-h-screen">
      {/* Full-Screen Destination Hero */}
      <section className="relative min-h-[82vh] flex items-end pb-16 pt-32 overflow-hidden bg-slate-950 text-white">
        <img
          src={destination.heroImage}
          alt={`${destination.name}, ${destination.country}`}
          className="absolute inset-0 w-full h-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/45 to-slate-950/30" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
          <Link
            to="/destinations"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/15 backdrop-blur-md text-xs font-semibold text-white hover:bg-white/25 transition mb-6"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            All Destinations
          </Link>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-2xl">
              <div className="flex flex-wrap items-center gap-2.5 mb-3">
                <span className="px-3 py-1 rounded-full bg-brand-orange text-white text-xs font-bold uppercase tracking-wider">
                  {destination.country}
                </span>
                <span className="px-3 py-1 rounded-full bg-white/15 backdrop-blur text-xs font-semibold">
                  {destination.duration}
                </span>
                <span className="px-3 py-1 rounded-full bg-white/15 backdrop-blur text-xs font-semibold">
                  From ${destination.startingPriceUsd.toLocaleString()}
                </span>
              </div>

              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-none">
                {destination.name}
              </h1>
              <p className="mt-4 text-lg sm:text-xl text-slate-200 font-serif italic">
                {destination.tagline}
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                to={`/booking?destination=${destination.slug}`}
                className="inline-flex items-center gap-2 px-7 py-4 rounded-full bg-brand-orange text-white font-semibold text-sm shadow-xl shadow-orange-500/30 hover:bg-orange-600 transition"
              >
                Enquire Now / Book This Trip
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to={`/planner?destination=${destination.slug}`}
                className="inline-flex items-center gap-2 px-6 py-4 rounded-full bg-white text-slate-900 font-semibold text-sm hover:bg-sky-50 transition"
              >
                Customize Itinerary
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-16 space-y-16">
        {/* Overview & Best Time to Visit */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-orange">
              Destination Overview
            </span>
            <h2 className="text-3xl font-extrabold text-slate-900 mt-1">
              Why visit {destination.name}
            </h2>
            <p className="mt-4 text-slate-600 text-base leading-relaxed">
              {destination.overview}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {destination.experienceTags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-full bg-sky-50 text-brand-teal text-xs font-semibold"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 bg-brand-teal text-white rounded-3xl p-8 shadow-lg flex flex-col justify-between">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-orange-300">
                <Calendar className="w-4 h-4" />
                Best Time to Visit
              </span>
              <h3 className="text-2xl font-extrabold mt-2">
                {destination.bestTimeToVisit.season}
              </h3>
              <p className="mt-3 text-sky-100/85 text-sm leading-relaxed">
                {destination.bestTimeToVisit.weather}
              </p>
            </div>

            <div className="mt-6 pt-5 border-t border-white/15 flex items-center justify-between text-sm">
              <span className="text-sky-200">Typical Temperatures</span>
              <span className="font-extrabold text-lg text-white">
                {destination.bestTimeToVisit.temperature}
              </span>
            </div>
          </div>
        </div>

        {/* Top Tourist Attractions + Interactive Location Map */}
        <section>
          <div className="mb-8">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-orange">
              Interactive Location Map &amp; Landmarks
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-1">
              Top tourist attractions
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-4">
              {destination.topAttractions.map((attr, idx) => (
                <div
                  key={attr.name}
                  className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm flex gap-4 items-start"
                >
                  <span className="w-8 h-8 rounded-full bg-brand-orange text-white text-xs font-extrabold flex items-center justify-center shrink-0">
                    {idx + 1}
                  </span>
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-brand-teal">
                      {attr.category}
                    </span>
                    <h3 className="font-bold text-slate-900 text-base">{attr.name}</h3>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                      {attr.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="lg:col-span-7">
              <DestinationMap
                center={destination.coordinates}
                destinationName={destination.name}
                attractions={destination.topAttractions}
              />
              <p className="mt-2.5 text-xs text-slate-500 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-brand-orange" />
                Click any numbered pin on the map to inspect attraction coordinates and details.
              </p>
            </div>
          </div>
        </section>

        {/* Popular Activities & Local Transportation */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-orange">
              <Sparkles className="w-4 h-4" />
              Curated Experiences
            </span>
            <h2 className="text-2xl font-extrabold text-slate-900 mt-1">Popular activities</h2>
            <ul className="mt-5 space-y-3.5">
              {destination.popularActivities.map((act) => (
                <li key={act} className="flex items-start gap-3 text-sm text-slate-700">
                  <span className="w-2 h-2 rounded-full bg-brand-orange mt-2 shrink-0" />
                  <span>{act}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-teal">
              <Car className="w-4 h-4 text-brand-orange" />
              Getting Around
            </span>
            <h2 className="text-2xl font-extrabold text-slate-900 mt-1">Local transportation</h2>
            <div className="mt-4 p-4 rounded-2xl bg-sky-50 border border-sky-100 flex items-center gap-3">
              <Plane className="w-5 h-5 text-brand-teal shrink-0" />
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  Primary Gateway
                </p>
                <p className="text-sm font-bold text-slate-900">
                  {destination.localTransportation.airport}
                </p>
              </div>
            </div>
            <ul className="mt-5 space-y-3">
              {destination.localTransportation.gettingAround.map((mode) => (
                <li key={mode} className="flex items-start gap-3 text-sm text-slate-700">
                  <Compass className="w-4 h-4 text-brand-teal mt-0.5 shrink-0" />
                  <span>{mode}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Accommodation Options */}
        <section>
          <div className="mb-6">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-orange">
              <Hotel className="w-4 h-4" />
              Handpicked Stays
            </span>
            <h2 className="text-3xl font-extrabold text-slate-900 mt-1">Accommodation options</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {destination.accommodations.map((stay) => (
              <div
                key={stay.name}
                className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <span className="inline-block px-3 py-1 rounded-full bg-slate-100 text-brand-teal text-xs font-bold">
                    {stay.tier}
                  </span>
                  <h3 className="text-xl font-extrabold text-slate-900 mt-3">{stay.name}</h3>
                  <p className="text-xs text-slate-500 mt-1">{stay.area}</p>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-100 flex items-baseline justify-between">
                  <span className="text-xs text-slate-500">Est. nightly rate</span>
                  <span className="text-xl font-extrabold text-brand-orange">
                    ${stay.pricePerNightUsd}
                    <span className="text-xs text-slate-400 font-normal">/night</span>
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Food & Culture + Estimated Trip Budget */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-6 bg-white rounded-3xl p-8 border border-slate-100 shadow-sm">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-orange">
              <Utensils className="w-4 h-4" />
              Culinary &amp; Traditions
            </span>
            <h2 className="text-2xl font-extrabold text-slate-900 mt-1">Food and local culture</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-700">
              {destination.foodAndCulture.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-teal mt-2 shrink-0" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-xs font-bold uppercase tracking-wider text-slate-400">
              Must-Try Local Dishes
            </p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {destination.foodAndCulture.mustTryDishes.map((dish) => (
                <span
                  key={dish}
                  className="px-3.5 py-1.5 rounded-full bg-orange-50 border border-orange-100 text-xs font-semibold text-slate-800"
                >
                  {dish}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 bg-brand-darkTeal text-white rounded-3xl p-8 shadow-lg flex flex-col justify-between">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-orange-300">
                <Wallet className="w-4 h-4" />
                Budget Guide ({destination.duration})
              </span>
              <h2 className="text-2xl font-extrabold mt-1">Estimated trip budget</h2>

              <div className="mt-5 space-y-3 text-sm">
                <div className="flex justify-between py-2 border-b border-white/10">
                  <span className="text-sky-100/80">Round-trip flights (est.)</span>
                  <span className="font-bold">
                    ${destination.budgetBreakdown.flightsEstimateUsd.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between py-2 border-b border-white/10">
                  <span className="text-sky-100/80">
                    Accommodation ({Math.max(destination.durationDays - 1, 1)} nights @ $
                    {destination.budgetBreakdown.stayPerNightUsd}/nt)
                  </span>
                  <span className="font-bold">
                    $
                    {(
                      destination.budgetBreakdown.stayPerNightUsd *
                      Math.max(destination.durationDays - 1, 1)
                    ).toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between py-2 border-b border-white/10">
                  <span className="text-sky-100/80">
                    Food &amp; local transit ({destination.durationDays} days @ $
                    {destination.budgetBreakdown.foodAndTransportPerDayUsd}/day)
                  </span>
                  <span className="font-bold">
                    $
                    {(
                      destination.budgetBreakdown.foodAndTransportPerDayUsd *
                      destination.durationDays
                    ).toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between py-2 border-b border-white/10">
                  <span className="text-sky-100/80">Curated tours &amp; entries</span>
                  <span className="font-bold">
                    ${destination.budgetBreakdown.activitiesEstimateUsd.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 flex items-center justify-between">
              <div>
                <p className="text-xs text-sky-200">Estimated Per-Traveller Total</p>
                <p className="text-3xl font-extrabold text-brand-orange">
                  ${estimatedTotalForTrip.toLocaleString()}
                </p>
              </div>
              <Link
                to={`/booking?destination=${destination.slug}`}
                className="px-6 py-3 rounded-full bg-brand-orange text-white text-xs font-bold hover:bg-orange-600 transition"
              >
                Book / Enquire Now
              </Link>
            </div>
          </div>
        </div>

        {/* Photo Gallery */}
        <section>
          <div className="mb-6">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-orange">
              Visual Highlights
            </span>
            <h2 className="text-3xl font-extrabold text-slate-900 mt-1">Photo gallery</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {destination.gallery.map((photo) => (
              <button
                key={photo.caption}
                type="button"
                onClick={() => setLightboxImage(photo)}
                className="group relative rounded-3xl overflow-hidden h-64 shadow-md hover:shadow-xl transition text-left cursor-pointer"
              >
                <img
                  src={photo.url}
                  alt={photo.caption}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                <p className="absolute bottom-4 left-4 right-4 text-xs font-semibold text-white">
                  {photo.caption}
                </p>
              </button>
            ))}
          </div>
        </section>

        {/* Bottom CTA Banner */}
        <div className="rounded-3xl bg-gradient-to-r from-brand-teal to-sky-900 text-white p-8 sm:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-xl">
          <div>
            <h2 className="text-3xl font-extrabold">
              Ready for <span className="font-serif italic text-brand-orange">{destination.name}?</span>
            </h2>
            <p className="mt-2 text-sky-100/85 text-sm max-w-xl">
              Lock in dates or request a tailored itinerary from our travel specialists. No payment
              is charged until your schedule is confirmed.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              to={`/booking?destination=${destination.slug}`}
              className="px-7 py-3.5 rounded-full bg-brand-orange text-white font-semibold text-sm hover:bg-orange-600 transition"
            >
              Enquire Now / Book This Trip
            </Link>
            <Link
              to={`/planner?destination=${destination.slug}`}
              className="px-6 py-3.5 rounded-full bg-white text-slate-900 font-semibold text-sm hover:bg-sky-50 transition"
            >
              Open Trip Planner
            </Link>
          </div>
        </div>

        {/* More Destinations */}
        <section>
          <h3 className="text-xl font-extrabold text-slate-900 mb-5">Continue exploring</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map((rel) => (
              <Link
                key={rel.slug}
                to={`/destinations/${rel.slug}`}
                className="group rounded-3xl overflow-hidden bg-white border border-slate-100 shadow-sm hover:shadow-lg transition"
              >
                <div className="h-44 overflow-hidden">
                  <img
                    src={rel.heroImage}
                    alt={rel.name}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-brand-orange">
                    {rel.country} • {rel.duration}
                  </p>
                  <h4 className="text-lg font-extrabold text-slate-900 mt-1">{rel.name}</h4>
                  <p className="text-xs text-slate-600 mt-1 line-clamp-2">{rel.shortDescription}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>

      {/* Lightbox Modal */}
      {lightboxImage && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxImage(null)}
          className="fixed inset-0 z-50 bg-slate-950/88 backdrop-blur-md flex items-center justify-center p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full bg-slate-900 rounded-3xl overflow-hidden shadow-2xl"
          >
            <button
              type="button"
              aria-label="Close photo preview"
              onClick={() => setLightboxImage(null)}
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-brand-orange transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={lightboxImage.url}
              alt={lightboxImage.caption}
              className="w-full max-h-[75vh] object-cover"
            />
            <p className="p-4 text-sm text-white font-medium">{lightboxImage.caption}</p>
          </div>
        </div>
      )}
    </article>
  );
}
