import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  Compass,
  MapPin,
  Search,
} from 'lucide-react';
import { DESTINATIONS } from '../data/destinations';

const REGIONS = ['All', 'Asia', 'Europe', 'India', 'North America', 'Middle East'] as const;

interface CardTheme {
  shell: string;
  glow: string;
  badge: string;
  button: string;
}

function getCardTheme(slug: string, isPrimary: boolean): CardTheme {
  switch (slug) {
    case 'bali':
      return {
        shell:
          'from-[#6F5738]/75 via-[#2C2C2E]/85 to-[#1C1A19]/92 border-[#F7C775]/80 shadow-[0_22px_50px_-12px_rgba(255,153,51,0.35),0_0_26px_rgba(247,199,117,0.22)]',
        glow: 'bg-gradient-to-b from-amber-300/20 via-transparent to-orange-500/25',
        badge: 'bg-gradient-to-br from-[#FBE08B] to-[#E59934] text-slate-950',
        button:
          'bg-gradient-to-r from-[#FCE28B] via-[#F2B84B] to-[#DE9126] text-slate-950 font-extrabold shadow-[0_6px_20px_rgba(242,184,75,0.4)]',
      };
    case 'tokyo':
      return {
        shell:
          'from-[#476E96]/70 via-[#313B57]/85 to-[#231F35]/92 border-rose-300/45 shadow-[0_22px_48px_-12px_rgba(244,63,94,0.25)]',
        glow: 'bg-gradient-to-b from-sky-300/15 via-transparent to-rose-500/22',
        badge: 'bg-slate-900/65 text-white border border-white/25',
        button:
          'bg-slate-950/55 border border-white/25 text-white hover:bg-gradient-to-r hover:from-[#FCE28B] hover:to-[#DE9126] hover:text-slate-950 hover:border-transparent',
      };
    case 'paris':
      return {
        shell:
          'from-[#4B5EA8]/75 via-[#3B3984]/86 to-[#241E5C]/94 border-indigo-300/50 shadow-[0_22px_48px_-12px_rgba(99,102,241,0.32)]',
        glow: 'bg-gradient-to-b from-indigo-300/18 via-transparent to-violet-600/25',
        badge: 'bg-slate-900/65 text-white border border-white/25',
        button:
          'bg-slate-950/55 border border-white/25 text-white hover:bg-gradient-to-r hover:from-[#FCE28B] hover:to-[#DE9126] hover:text-slate-950 hover:border-transparent',
      };
    case 'kerala':
      return {
        shell:
          'from-[#115E59]/75 via-[#0B3B3A]/88 to-[#052426]/95 border-emerald-300/45 shadow-[0_22px_48px_-12px_rgba(16,185,129,0.26)]',
        glow: 'bg-gradient-to-b from-emerald-300/15 via-transparent to-teal-700/25',
        badge: 'bg-slate-900/65 text-white border border-white/25',
        button:
          'bg-slate-950/55 border border-white/25 text-white hover:bg-gradient-to-r hover:from-[#FCE28B] hover:to-[#DE9126] hover:text-slate-950 hover:border-transparent',
      };
    case 'switzerland':
      return {
        shell:
          'from-[#1D4ED8]/70 via-[#1E3A6E]/86 to-[#0E1E3D]/95 border-sky-300/50 shadow-[0_22px_48px_-12px_rgba(56,189,248,0.28)]',
        glow: 'bg-gradient-to-b from-sky-300/18 via-transparent to-blue-700/25',
        badge: 'bg-slate-900/65 text-white border border-white/25',
        button:
          'bg-slate-950/55 border border-white/25 text-white hover:bg-gradient-to-r hover:from-[#FCE28B] hover:to-[#DE9126] hover:text-slate-950 hover:border-transparent',
      };
    case 'dubai':
      return {
        shell:
          'from-[#92400E]/75 via-[#4A2511]/88 to-[#271409]/95 border-amber-300/55 shadow-[0_22px_48px_-12px_rgba(245,158,11,0.3)]',
        glow: 'bg-gradient-to-b from-amber-300/18 via-transparent to-orange-700/25',
        badge: 'bg-slate-900/65 text-white border border-white/25',
        button:
          'bg-slate-950/55 border border-white/25 text-white hover:bg-gradient-to-r hover:from-[#FCE28B] hover:to-[#DE9126] hover:text-slate-950 hover:border-transparent',
      };
    default:
      return {
        shell: isPrimary
          ? 'from-[#0E4D64]/75 via-[#073142]/88 to-[#041F2B]/95 border-cyan-300/50 shadow-[0_22px_48px_-12px_rgba(34,211,238,0.26)]'
          : 'from-[#0E4D64]/70 via-[#073142]/86 to-[#041F2B]/94 border-cyan-200/30 shadow-[0_20px_44px_-14px_rgba(2,20,28,0.55)]',
        glow: 'bg-gradient-to-b from-cyan-300/15 via-transparent to-teal-700/25',
        badge: 'bg-slate-900/65 text-white border border-white/25',
        button:
          'bg-slate-950/55 border border-white/25 text-white hover:bg-gradient-to-r hover:from-[#FCE28B] hover:to-[#DE9126] hover:text-slate-950 hover:border-transparent',
      };
  }
}

export function DestinationsShowcase() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [regionFilter, setRegionFilter] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeIndex, setActiveIndex] = useState<number>(0);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return DESTINATIONS.filter((d) => {
      const matchesRegion = regionFilter === 'All' || d.region === regionFilter;
      const matchesQuery =
        !q ||
        d.name.toLowerCase().includes(q) ||
        d.country.toLowerCase().includes(q) ||
        d.shortDescription.toLowerCase().includes(q);
      return matchesRegion && matchesQuery;
    });
  }, [regionFilter, searchQuery]);

  useEffect(() => {
    setActiveIndex(0);
    if (trackRef.current) {
      trackRef.current.scrollTo({ left: 0, behavior: 'smooth' });
    }
  }, [regionFilter, searchQuery]);

  const handleTrackScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    const cardStep = 316;
    const idx = Math.round(el.scrollLeft / cardStep);
    setActiveIndex(Math.min(Math.max(idx, 0), Math.max(filtered.length - 1, 0)));
  };

  const scrollTrack = (direction: 'left' | 'right') => {
    if (!trackRef.current) return;
    const amount = direction === 'left' ? -316 : 316;
    trackRef.current.scrollBy({ left: amount, behavior: 'smooth' });
  };

  const scrollToCard = (index: number) => {
    if (!trackRef.current) return;
    trackRef.current.scrollTo({ left: index * 316, behavior: 'smooth' });
    setActiveIndex(index);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (trackRef.current) {
      trackRef.current.scrollTo({ left: 0, behavior: 'smooth' });
    }
  };

  const indicatorCount = Math.min(filtered.length, 5);

  return (
    <section
      id="destinations"
      className="relative bg-gradient-to-br from-[#071322] via-[#0B1F33] to-[#08192C] text-white py-20 lg:py-24 overflow-hidden"
    >
      {/* Scoped Lightweight Cinematic Animations */}
      <style>{`
        @keyframes destPlaneGlide {
          0% { transform: translate(-24px, 12px) rotate(-14deg); opacity: 0.85; }
          50% { transform: translate(18px, -10px) rotate(-11deg); opacity: 1; }
          100% { transform: translate(-24px, 12px) rotate(-14deg); opacity: 0.85; }
        }
        @keyframes destCloudFloat {
          0%, 100% { transform: translateX(0px); }
          50% { transform: translateX(22px); }
        }
        @keyframes destSparkleFloat {
          0%, 100% { opacity: 0.25; transform: translateY(0px) scale(0.9); }
          50% { opacity: 0.9; transform: translateY(-8px) scale(1.15); }
        }
        .dest-plane-glide {
          animation: destPlaneGlide 11s ease-in-out infinite;
        }
        .dest-cloud-float {
          animation: destCloudFloat 14s ease-in-out infinite;
        }
        .dest-sparkle {
          animation: destSparkleFloat 4.8s ease-in-out infinite;
        }
        .cinematic-dest-card {
          transform-style: preserve-3d;
          transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.35s ease, border-color 0.35s ease;
        }
        .cinematic-dest-card:hover {
          transform: translateY(-10px) rotateX(4deg) rotateY(-4deg) scale(1.02);
        }
        @media (prefers-reduced-motion: reduce) {
          .dest-plane-glide, .dest-cloud-float, .dest-sparkle {
            animation: none !important;
          }
        }
      `}</style>

      {/* Atmospheric Cyan & Golden Glow Pools */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-[28%] w-[520px] h-[520px] rounded-full bg-cyan-400/12 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[18%] right-[8%] w-[460px] h-[460px] rounded-full bg-amber-400/10 blur-[130px]"
      />

      {/* Subtle Dotted World Map SVG Behind Cards */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-6 w-[78%] max-w-[1000px] opacity-20 select-none"
      >
        <svg viewBox="0 0 800 420" fill="none" className="w-full h-auto">
          <defs>
            <pattern id="dotWorldPattern" x="0" y="0" width="12" height="12" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1.5" fill="#7DD3FC" />
            </pattern>
            <mask id="worldMask">
              <path
                d="M110 120 C150 90, 240 80, 270 125 C290 155, 250 190, 210 210 C190 220, 185 270, 160 285 C135 270, 125 220, 105 185 C85 155, 90 135, 110 120 Z"
                fill="white"
              />
              <path
                d="M340 95 C410 75, 530 70, 620 110 C680 138, 690 200, 645 235 C590 275, 535 245, 495 270 C455 295, 435 335, 395 330 C365 320, 360 250, 330 220 C300 185, 305 110, 340 95 Z"
                fill="white"
              />
              <path
                d="M615 280 C650 265, 710 285, 725 325 C735 355, 690 385, 645 375 C605 365, 595 300, 615 280 Z"
                fill="white"
              />
            </mask>
          </defs>
          <rect width="800" height="420" fill="url(#dotWorldPattern)" mask="url(#worldMask)" />
        </svg>
      </div>

      {/* Floating Clouds */}
      <div
        aria-hidden="true"
        className="dest-cloud-float pointer-events-none absolute top-24 left-[18%] w-56 h-16 rounded-full bg-sky-100/12 blur-xl"
      />
      <div
        aria-hidden="true"
        className="dest-cloud-float pointer-events-none absolute bottom-10 right-[6%] w-72 h-20 rounded-full bg-sky-100/10 blur-2xl"
        style={{ animationDelay: '3s' }}
      />

      {/* Animated Airplane Travelling Across Upper-Right Sky */}
      <div
        aria-hidden="true"
        className="dest-plane-glide pointer-events-none hidden md:flex items-center absolute top-14 right-[10%] z-10 select-none"
      >
        <svg viewBox="0 0 220 60" fill="none" className="w-52 h-auto">
          <defs>
            <linearGradient id="destContrail" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
              <stop offset="100%" stopColor="#E0F2FE" stopOpacity="0.6" />
            </linearGradient>
          </defs>
          <path d="M10 42 Q 90 36, 165 26" stroke="url(#destContrail)" strokeWidth="3" strokeLinecap="round" />
          <path d="M22 46 Q 98 40, 166 29" stroke="url(#destContrail)" strokeWidth="1.5" strokeLinecap="round" />
          {/* Sleek Metallic Jet Silhouette */}
          <path
            d="M162 27 L194 21 L204 20 L197 25 L178 29 L185 38 L178 39 L169 30 L158 31 L152 38 L148 37 L153 30 L146 29 L142 22 L147 22 L154 27 Z"
            fill="#F8FAFC"
          />
          <path d="M164 26 L176 11 L181 11 L173 25 Z" fill="#CBD5E1" />
        </svg>
      </div>

      {/* Subtle Golden Particles */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {[
          'top-[22%] left-[38%]',
          'top-[35%] right-[32%]',
          'bottom-[24%] left-[46%]',
          'top-[16%] right-[22%]',
          'bottom-[18%] right-[14%]',
        ].map((pos, idx) => (
          <span
            key={pos}
            style={{ animationDelay: `${idx * 0.9}s` }}
            className={`dest-sparkle absolute ${pos} w-1.5 h-1.5 rounded-full bg-amber-300 shadow-[0_0_10px_rgba(252,211,77,0.9)]`}
          />
        ))}
      </div>

      {/* Tropical Scenery Framing Bottom-Left */}
      <svg
        aria-hidden="true"
        viewBox="0 0 260 220"
        fill="none"
        className="pointer-events-none absolute bottom-0 left-0 w-44 sm:w-56 opacity-75 select-none"
      >
        <path
          d="M-10 220 C20 160, 45 120, 72 82"
          stroke="#0F3D2E"
          strokeWidth="9"
          strokeLinecap="round"
        />
        <path d="M70 84 C30 62, 5 72, -10 92 C18 88, 45 86, 70 84 Z" fill="#166534" />
        <path d="M72 82 C42 42, 12 38, -8 48 C22 52, 48 66, 72 82 Z" fill="#15803D" />
        <path d="M72 82 C88 45, 118 35, 148 44 C118 54, 94 68, 72 82 Z" fill="#22C55E" fillOpacity="0.8" />
        <path d="M72 84 C106 72, 134 86, 152 108 C122 96, 98 90, 72 84 Z" fill="#166534" />
        <path d="M-12 220 C35 188, 75 186, 118 220 Z" fill="#064E3B" />
      </svg>

      {/* Main Two-Column Grid */}
      <div className="relative z-20 max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* LEFT: Wooden Signpost + Heading + Description + Search Bar + Region Filters */}
          <div className="lg:col-span-4 space-y-5">
            {/* Crafted 3D Wooden Directional Signpost */}
            <div className="relative w-64 h-48 select-none" aria-hidden="true">
              {/* Textured Wood Post */}
              <div className="absolute left-[46%] -translate-x-1/2 bottom-0 w-5 h-44 rounded-t-full bg-gradient-to-r from-[#5A3820] via-[#7A4E2D] to-[#4A2D18] shadow-xl border-x border-amber-950/40" />
              {/* Green Vine Leaves on Post */}
              <span className="absolute left-[43%] top-2 w-3 h-3 rounded-full bg-emerald-500 rotate-45 shadow" />
              <span className="absolute left-[48%] top-20 w-3 h-2.5 rounded-full bg-emerald-400 -rotate-12 shadow" />
              <span className="absolute left-[42%] bottom-5 w-3.5 h-3 rounded-full bg-emerald-500 rotate-12 shadow" />

              {/* BALI → (Vibrant Orange) */}
              <div
                className="absolute top-3 left-4 px-5 py-2 bg-gradient-to-r from-[#FF8B3D] to-[#EA580C] text-white font-extrabold text-xs tracking-wider shadow-[0_10px_20px_rgba(234,88,12,0.4)] -rotate-3 border-t border-white/35"
                style={{ clipPath: 'polygon(0% 10%, 88% 0%, 100% 50%, 88% 100%, 0% 90%)' }}
              >
                BALI →
              </div>

              {/* ← TOKYO (Coral-Pink) */}
              <div
                className="absolute top-12 right-1 px-5 py-2 bg-gradient-to-r from-[#E11D48] to-[#FB7185] text-white font-extrabold text-xs tracking-wider shadow-[0_10px_20px_rgba(225,29,72,0.4)] rotate-2 border-t border-white/35"
                style={{ clipPath: 'polygon(12% 0%, 100% 10%, 100% 90%, 12% 100%, 0% 50%)' }}
              >
                ← TOKYO
              </div>

              {/* PARIS → (Royal Blue) */}
              <div
                className="absolute top-24 left-2 px-5 py-2 bg-gradient-to-r from-[#3B82F6] to-[#1D4ED8] text-white font-extrabold text-xs tracking-wider shadow-[0_10px_20px_rgba(37,99,235,0.4)] -rotate-2 border-t border-white/35"
                style={{ clipPath: 'polygon(0% 10%, 88% 0%, 100% 50%, 88% 100%, 0% 90%)' }}
              >
                PARIS →
              </div>

              {/* ← KERALA (Teal-Cyan) */}
              <div
                className="absolute top-34 right-2 px-5 py-2 bg-gradient-to-r from-[#0891B2] to-[#2DD4BF] text-white font-extrabold text-xs tracking-wider shadow-[0_10px_20px_rgba(8,145,178,0.4)] rotate-3 border-t border-white/35"
                style={{ clipPath: 'polygon(12% 0%, 100% 10%, 100% 90%, 12% 100%, 0% 50%)' }}
              >
                ← KERALA
              </div>
            </div>

            {/* Heading */}
            <div>
              <h2 className="font-serif text-4xl sm:text-5xl lg:text-[3.35rem] font-bold leading-[1.03] tracking-tight text-white">
                Pick your
                <br />
                <span className="italic font-semibold text-[#F6C46A] drop-shadow-[0_4px_18px_rgba(246,196,106,0.35)]">
                  next
                </span>{' '}
                stop.
              </h2>
              <p className="mt-3.5 text-sky-100/80 text-sm leading-relaxed max-w-sm">
                Explore 12 handpicked international and Himalayan-to-coastal destinations. Hover for
                3D depth or click any card to open its full travel guide.
              </p>
            </div>

            {/* Destination Search Bar with Glowing Circular Search Button */}
            <form
              onSubmit={handleSearchSubmit}
              className="flex items-center p-1.5 pl-4 rounded-full bg-[#021C25]/80 backdrop-blur-xl border border-cyan-300/25 shadow-[0_12px_30px_rgba(2,18,24,0.45),inset_0_1px_0_rgba(255,255,255,0.1)]"
            >
              <Search className="w-4 h-4 text-cyan-200/75 mr-2.5 shrink-0" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Bali, Switzerland, Ooty..."
                aria-label="Search destinations"
                className="w-full bg-transparent text-sm text-white placeholder:text-sky-100/50 focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Search destinations"
                className="w-9 h-9 shrink-0 rounded-full bg-gradient-to-br from-[#FCE28B] via-[#F2B84B] to-[#DE9126] text-slate-950 flex items-center justify-center shadow-[0_0_18px_rgba(242,184,75,0.65)] hover:scale-105 transition cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            {/* Functional Region Filter Buttons */}
            <div className="flex flex-wrap gap-2">
              {REGIONS.map((region) => {
                const active = regionFilter === region;
                return (
                  <button
                    key={region}
                    type="button"
                    onClick={() => setRegionFilter(region)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                      active
                        ? 'bg-gradient-to-r from-[#FCE28B] via-[#F2B84B] to-[#DE9126] text-slate-950 shadow-[0_0_18px_rgba(242,184,75,0.45)]'
                        : 'bg-[#03212C]/80 border border-cyan-300/20 text-sky-100/85 hover:border-cyan-200/45 hover:bg-white/10'
                    }`}
                  >
                    {region}
                  </button>
                );
              })}
            </div>

            {/* Carousel Controls & View All Link */}
            <div className="flex items-center justify-between pt-1">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => scrollTrack('left')}
                  aria-label="Scroll destinations left"
                  className="w-9 h-9 rounded-full bg-white/10 border border-cyan-200/20 hover:bg-[#F2B84B] hover:text-slate-950 flex items-center justify-center transition cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollTrack('right')}
                  aria-label="Scroll destinations right"
                  className="w-9 h-9 rounded-full bg-white/10 border border-cyan-200/20 hover:bg-[#F2B84B] hover:text-slate-950 flex items-center justify-center transition cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
              <Link
                to="/destinations"
                className="text-xs font-bold uppercase tracking-wider text-cyan-200 hover:text-[#F6C46A] transition inline-flex items-center gap-1.5"
              >
                View All 12
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* RIGHT: Cinematic Horizontal Glass Destination Cards + Vertical Indicator */}
          <div className="lg:col-span-8 relative flex items-center">
            {filtered.length === 0 ? (
              <div className="w-full rounded-3xl bg-white/10 backdrop-blur-xl border border-white/15 p-10 text-center">
                <p className="text-lg font-bold">No destinations match “{searchQuery}”</p>
                <p className="text-sm text-sky-100/75 mt-1">
                  Try clearing your search or selecting All regions.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setRegionFilter('All');
                  }}
                  className="mt-4 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#FCE28B] to-[#DE9126] text-slate-950 text-xs font-extrabold cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <>
                <div
                  ref={trackRef}
                  onScroll={handleTrackScroll}
                  className="flex gap-5 overflow-x-auto no-scrollbar py-8 px-2 pr-8 snap-x snap-mandatory w-full"
                  style={{ perspective: '1200px' }}
                >
                  {filtered.map((dest, idx) => {
                    const theme = getCardTheme(dest.slug, idx === 0);
                    return (
                      <Link
                        key={dest.slug}
                        to={`/destinations/${dest.slug}`}
                        className={`cinematic-dest-card group relative snap-start shrink-0 w-[268px] sm:w-[288px] rounded-[28px] overflow-hidden border bg-gradient-to-b backdrop-blur-xl flex flex-col justify-between p-3.5 ${theme.shell} focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300`}
                      >
                        {/* Ambient Interior Glow */}
                        <div
                          aria-hidden="true"
                          className={`pointer-events-none absolute inset-0 ${theme.glow}`}
                        />

                        {/* Large Rounded Landscape Photograph */}
                        <div className="relative h-52 w-full rounded-[22px] overflow-hidden bg-slate-900/60">
                          <img
                            src={dest.heroImage}
                            alt={`${dest.name}, ${dest.country}`}
                            loading="lazy"
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-108"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-slate-950/35" />

                          {/* Top Country Pill & Number Badge */}
                          <div className="absolute top-3 inset-x-3 flex items-center justify-between">
                            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-950/45 backdrop-blur-md border border-white/20 text-[10px] font-bold uppercase tracking-wider text-white">
                              <MapPin className="w-3 h-3 text-amber-300" />
                              {dest.country}
                            </span>
                            <span
                              className={`w-7 h-7 rounded-full text-[11px] font-extrabold flex items-center justify-center shadow ${theme.badge}`}
                            >
                              {dest.number}
                            </span>
                          </div>

                          {/* Floating Glass Duration & Price Strip */}
                          <div className="absolute bottom-2.5 inset-x-2.5 px-3 py-1.5 rounded-full bg-slate-950/65 backdrop-blur-md border border-white/15 flex items-center justify-between text-[11px] text-white font-semibold">
                            <span className="inline-flex items-center gap-1.5">
                              <Clock className="w-3 h-3 text-amber-300" />
                              {dest.duration}
                            </span>
                            <span className="text-white/40">|</span>
                            <span className="font-bold text-white">
                              From ${dest.startingPriceUsd.toLocaleString()}
                            </span>
                          </div>
                        </div>

                        {/* Lower Copy + Explore Destination CTA */}
                        <div className="relative z-10 px-1.5 pt-4 pb-1.5 flex-1 flex flex-col justify-between">
                          <div>
                            <div className="flex items-center justify-between gap-2 mb-1">
                              <h3 className="font-sans text-xl font-extrabold tracking-tight text-white leading-tight">
                                {dest.name}
                              </h3>
                              <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-white/10 text-sky-200 border border-white/15 shrink-0">
                                {dest.region === 'India' ? 'Air • Rail • Road' : 'Airways Hub'}
                              </span>
                            </div>
                            <p className="mt-1 text-xs text-slate-200/85 leading-relaxed line-clamp-2">
                              {dest.shortDescription}
                            </p>
                          </div>

                          <div className="mt-4 flex items-center justify-between">
                            <span
                              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold transition-all ${theme.button}`}
                            >
                              <span>Explore Destination</span>
                              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                            </span>
                          </div>
                        </div>
                      </Link>
                    );
                  })}
                </div>

                {/* Vertical Destination Carousel Indicator on Right Edge */}
                {indicatorCount > 1 && (
                  <div
                    aria-label="Destination carousel indicators"
                    className="hidden sm:flex flex-col items-center gap-2 pl-2 shrink-0"
                  >
                    {Array.from({ length: indicatorCount }).map((_, idx) => {
                      const isActive = idx === activeIndex % indicatorCount;
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => scrollToCard(idx)}
                          aria-label={`Jump to destination ${idx + 1}`}
                          className={`rounded-full transition-all cursor-pointer ${
                            isActive
                              ? 'w-2.5 h-2.5 bg-[#F6C46A] shadow-[0_0_12px_rgba(246,196,106,0.95)]'
                              : 'w-1.5 h-1.5 bg-white/35 hover:bg-white/65'
                          }`}
                        />
                      );
                    })}
                  </div>
                )}
              </>
            )}
          </div>
        </div>

        {/* Bottom Subtle "Explore the World" Compass Divider */}
        <div className="mt-8 flex items-center justify-center gap-4 text-[11px] uppercase tracking-[0.28em] text-cyan-100/55">
          <span className="h-[1px] w-16 sm:w-32 bg-gradient-to-r from-transparent to-cyan-200/30" />
          <span className="inline-flex items-center gap-2">
            <Compass className="w-3.5 h-3.5 text-[#F6C46A]" />
            Explore the World
          </span>
          <span className="h-[1px] w-16 sm:w-32 bg-gradient-to-l from-transparent to-cyan-200/30" />
        </div>
      </div>
    </section>
  );
}
