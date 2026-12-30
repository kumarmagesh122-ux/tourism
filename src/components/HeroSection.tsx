import { useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Globe, MapPin, Radio, Search, Star } from 'lucide-react';
import { HeroAirplaneScene } from './three/HeroAirplaneScene';

const POPULAR_TAGS = [
  { label: 'Bali', slug: 'bali' },
  { label: 'Switzerland', slug: 'switzerland' },
  { label: 'Kerala', slug: 'kerala' },
  { label: 'Paris', slug: 'paris' },
];

const LANDMARK_PINS = [
  {
    id: 'paris',
    label: 'Paris, France',
    rating: '4.9',
    positionClass: 'left-[53%] bottom-[27%]',
    featured: true,
    floatDelay: 0.2,
  },
  {
    id: 'rome',
    label: 'Rome, Italy',
    rating: '4.8',
    positionClass: 'left-[60.5%] bottom-[17%]',
    featured: false,
    floatDelay: 0.8,
  },
  {
    id: 'london',
    label: 'London, UK',
    rating: '4.9',
    positionClass: 'left-[69%] bottom-[34%]',
    featured: false,
    floatDelay: 1.2,
  },
  {
    id: 'new-york',
    label: 'New York, USA',
    rating: '4.8',
    positionClass: 'left-[77.5%] bottom-[31%]',
    featured: false,
    floatDelay: 0.5,
  },
  {
    id: 'tokyo',
    label: 'Tokyo, Japan',
    rating: '4.9',
    positionClass: 'left-[87%] bottom-[22%]',
    featured: false,
    floatDelay: 1.5,
  },
];

export function HeroSection() {
  const heroRef = useRef<HTMLElement | null>(null);
  const [heroQuery, setHeroQuery] = useState('');
  const [activePin, setActivePin] = useState<string>('paris');
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const navigate = useNavigate();

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = heroQuery.trim();
    navigate(q ? `/destinations?q=${encodeURIComponent(q)}` : '/destinations');
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const nx = e.clientX / window.innerWidth - 0.5;
    const ny = e.clientY / window.innerHeight - 0.5;
    setParallax({ x: nx * -14, y: ny * -10 });
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-screen w-full overflow-hidden hero-golden-sky flex items-center"
    >
      {/* Cinematic Golden-Hour 3D Landscape with subtle depth parallax & slow atmospheric breath */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <motion.img
          src="/images/hero-golden-horizon.jpg"
          alt="Golden hour coastal skyline with Eiffel Tower, Colosseum, Big Ben, Statue of Liberty, Japanese Pagoda and ROAM glass sculpture"
          animate={{
            x: parallax.x,
            y: parallax.y,
            scale: [1.03, 1.055, 1.03],
          }}
          transition={{
            x: { type: 'spring', stiffness: 45, damping: 20 },
            y: { type: 'spring', stiffness: 45, damping: 20 },
            scale: { duration: 18, repeat: Infinity, ease: 'easeInOut' },
          }}
          className="w-full h-full object-cover object-right lg:object-center will-change-transform"
        />

        {/* Subtle left atmospheric legibility veil preserving golden-hour horizon */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#87B4DC]/62 via-[#9DC2E2]/20 to-transparent lg:via-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0d1f30]/35 to-transparent"
        />
      </div>

      {/* Drifting Foreground Volumetric Sunset Clouds */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-12 -left-16 w-[440px] h-[210px] rounded-full bg-gradient-to-tr from-[#ffe4bd]/45 via-white/30 to-transparent blur-3xl z-10 animate-cloud-left"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 right-[5%] w-[480px] h-[190px] rounded-full bg-gradient-to-tl from-[#ffd49e]/40 via-white/25 to-transparent blur-3xl z-10 animate-cloud-right"
      />

      {/* Rotating Volumetric God Rays & Pulsing Solar Flare */}
      <div
        aria-hidden="true"
        className="hero-godrays absolute inset-0 pointer-events-none z-10"
      />
      <motion.div
        aria-hidden="true"
        animate={{ scale: [1, 1.09, 1], opacity: [0.55, 0.85, 0.55] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="hero-sun absolute right-[11%] top-[10%] w-[260px] h-[260px] sm:w-[360px] sm:h-[360px] rounded-full pointer-events-none z-10 mix-blend-screen"
      />

      {/* Live Interactive 3D Commercial Jetliner + Vapor Trails + Golden Dust Motes */}
      <HeroAirplaneScene triggerRef={heroRef} />

      {/* Interactive Floating Glass Micro-Cards & Landmark Pins (Desktop / Tablet) */}
      <div className="hidden lg:block absolute inset-0 z-30 pointer-events-none">
        {/* Live 3D View Tag with gentle floating drift */}
        <motion.button
          type="button"
          onClick={() => document.getElementById('pack')?.scrollIntoView({ behavior: 'smooth' })}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: [0, -6, 0] }}
          transition={{
            opacity: { delay: 0.55, duration: 0.6 },
            y: { delay: 0.55, duration: 4.2, repeat: Infinity, ease: 'easeInOut' },
          }}
          className="pointer-events-auto cursor-pointer absolute left-[40.5%] bottom-[34%] flex flex-col items-center group"
        >
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/75 backdrop-blur-xl border border-white/80 shadow-[0_10px_28px_rgba(6,24,44,0.2)] text-[11px] font-bold text-slate-800 group-hover:bg-white transition">
            <Radio className="w-3.5 h-3.5 text-brand-orange animate-pulse" />
            Live 3D View
          </span>
          <span className="w-[1px] h-5 bg-white/70" />
          <span className="w-2.5 h-2.5 rounded-full bg-white shadow-[0_0_10px_rgba(255,255,255,0.95)] ring-2 ring-brand-orange/60" />
        </motion.button>

        {/* Interactive Landmark Glass Micro-Pins */}
        {LANDMARK_PINS.map((pin) => {
          const isShown = activePin === pin.id || pin.featured;
          return (
            <motion.div
              key={pin.id}
              onMouseEnter={() => setActivePin(pin.id)}
              animate={{ y: [0, -5, 0] }}
              transition={{
                delay: pin.floatDelay,
                duration: 4.8,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className={`pointer-events-auto absolute ${pin.positionClass} flex flex-col items-center`}
            >
              {isShown && (
                <Link
                  to={`/destinations/${pin.id}`}
                  className="mb-1.5 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white/82 backdrop-blur-xl border border-white/85 shadow-[0_12px_30px_rgba(6,24,44,0.22)] text-[11.5px] font-bold text-slate-800 hover:bg-white hover:scale-105 transition-all whitespace-nowrap"
                >
                  <MapPin className="w-3.5 h-3.5 text-brand-orange shrink-0" />
                  <span>{pin.label}</span>
                  <span className="text-slate-300">•</span>
                  <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                  <span>{pin.rating}</span>
                </Link>
              )}
              <Link
                to={`/destinations/${pin.id}`}
                aria-label={`Explore ${pin.label}`}
                className={`w-3 h-3 rounded-full transition-transform hover:scale-125 ${
                  activePin === pin.id
                    ? 'bg-brand-orange ring-4 ring-white/80 shadow-[0_0_14px_rgba(255,107,43,0.9)]'
                    : 'bg-white/90 ring-2 ring-brand-orange/70 shadow-md'
                }`}
              />
            </motion.div>
          );
        })}
      </div>

      {/* Left Foreground Luxury Editorial Content with Staggered Entrance */}
      <div className="relative z-30 max-w-7xl mx-auto px-6 w-full pt-28 pb-20 pointer-events-none">
        <div className="max-w-xl pointer-events-auto">
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/38 backdrop-blur-xl border border-white/60 text-[11px] font-bold uppercase tracking-[0.14em] text-[#0B192C] mb-6 shadow-[0_8px_24px_rgba(6,24,44,0.12)]"
          >
            <span className="w-4 h-4 rounded-full bg-gradient-to-br from-[#2563EB] to-[#0EA5E9] flex items-center justify-center text-white shadow-[0_0_10px_rgba(37,99,235,0.65)]">
              <Globe className="w-2.5 h-2.5" />
            </span>
            Indian Multi-Modal Network • Air • Rail • Road
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.18 }}
            className="font-sans text-5xl sm:text-6xl lg:text-[4.65rem] font-extrabold text-[#0B192C] leading-[1.02] tracking-[-0.03em] drop-shadow-[0_2px_14px_rgba(255,255,255,0.45)]"
          >
            Where to
            <br />
            <span className="font-serif italic font-semibold text-liquid-gold pr-2">
              next?
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.28 }}
            className="mt-5 text-[#0F172A] text-base sm:text-[17px] font-medium leading-relaxed max-w-md drop-shadow-[0_1px_8px_rgba(255,255,255,0.5)]"
          >
            One connected platform uniting international airways, Indian Railways express corridors,
            and luxury intercity coaches—discover destinations and book seamlessly.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.38 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <a
              href="#destinations"
              className="btn-coral-3d btn-sheen relative overflow-hidden inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-white font-semibold text-sm hover:-translate-y-0.5 transition-all"
            >
              <span>Explore Destinations</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <Link
              to="/planner"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white/30 backdrop-blur-xl text-white font-semibold text-sm border border-white/65 shadow-[0_8px_24px_rgba(6,24,44,0.18),inset_0_1px_0_rgba(255,255,255,0.5)] hover:bg-white/45 hover:-translate-y-0.5 transition-all"
            >
              Plan Your Trip
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.48 }}
            className="mt-8 max-w-[490px]"
          >
            <form
              onSubmit={handleHeroSearch}
              className="bg-white/75 backdrop-blur-2xl rounded-full p-1.5 pl-4 flex items-center shadow-[0_18px_45px_rgba(6,24,44,0.22),inset_0_1px_0_rgba(255,255,255,0.85)] border border-white/80"
            >
              <Search className="w-4 h-4 text-slate-500 mr-2.5 shrink-0" />
              <input
                type="search"
                value={heroQuery}
                onChange={(e) => setHeroQuery(e.target.value)}
                placeholder="Search Bali, Switzerland, Kerala, Paris..."
                aria-label="Quick destination search"
                className="w-full bg-transparent text-sm text-slate-900 placeholder-slate-500 focus:outline-none"
              />
              <button
                type="submit"
                className="px-6 py-2.5 rounded-full bg-gradient-to-b from-[#173454] to-[#0B1D33] text-white text-xs font-bold tracking-wide shadow-md hover:from-[#1F446E] hover:to-[#102845] transition shrink-0 cursor-pointer border border-white/15"
              >
                Search
              </button>
            </form>

            <div className="mt-3 flex flex-wrap items-center gap-2 pl-2">
              <span className="text-[11px] font-semibold text-white/90 drop-shadow">
                Popular:
              </span>
              {POPULAR_TAGS.map((tag) => (
                <Link
                  key={tag.slug}
                  to={`/destinations/${tag.slug}`}
                  className="px-3 py-1 rounded-full bg-slate-900/35 hover:bg-brand-orange backdrop-blur-md border border-white/30 text-[11px] font-semibold text-white transition"
                >
                  {tag.label}
                </Link>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
