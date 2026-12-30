import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  Bus,
  CheckCircle2,
  Clock,
  Compass,
  Headphones,
  MapPin,
  Navigation,
  Plane,
  Quote,
  ShieldCheck,
  Sparkles,
  TrainFront,
} from 'lucide-react';
import { AnimatedCounter, CinematicImage } from './CinematicHelpers';

interface ModeFrame {
  label: string;
  src: string;
  fallbackSrc: string;
  alt: string;
}

interface TransportModeConfig {
  id: 'airways' | 'railways' | 'roadways';
  code: string;
  label: string;
  title: string;
  tagline: string;
  description: string;
  frames: ModeFrame[];
  motionClass: string;
  accentBg: string;
  accentText: string;
  accentBorder: string;
  pillClass: string;
  icon: typeof Plane;
  specs: { label: string; value: string }[];
  corridors: string[];
  features: string[];
}

const TRANSPORT_MODES: TransportModeConfig[] = [
  {
    id: 'airways',
    code: 'CHAPTER 01 • AIRWAYS',
    label: 'Air Travel',
    title: 'Domestic & International Aviation',
    tagline: 'Commercial wide-body flights linking Indian metro terminals with the world.',
    description:
      'Step aboard Dreamliner and A350 cabins departing Bengaluru, Mumbai, and New Delhi—complete with synchronized baggage handoffs, priority boarding lanes, and direct air-to-rail onward scheduling.',
    frames: [
      {
        label: 'Cruise Altitude',
        src: '/images/transport-airways.jpg',
        fallbackSrc: '/images/transport-airways.jpg',
        alt: 'Commercial wide-body passenger aircraft banking above sunlit clouds',
      },
      {
        label: 'Indian Carrier Fleet',
        src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Air_India_Boeing_787-8_(VT-ANB).jpg?width=1600',
        fallbackSrc: '/images/transport-airways.jpg',
        alt: 'Air India Boeing 787-8 Dreamliner commercial passenger aircraft',
      },
    ],
    motionClass: 'cinematic-ken-burns',
    accentBg: 'bg-[#0B192C]',
    accentText: 'text-[#2563EB]',
    accentBorder: 'border-blue-200/80',
    pillClass: 'bg-blue-50 text-[#1D4ED8] border-blue-200',
    icon: Plane,
    specs: [
      { label: 'Hub Coverage', value: '28+ Airports' },
      { label: 'Fleet Class', value: 'A350 • 787 Dreamliner' },
      { label: 'Transfer Sync', value: 'Rail & Coach Linked' },
    ],
    corridors: ['BLR → Paris / Zurich', 'DEL → Tokyo / London', 'BOM → Bali / Maldives'],
    features: [
      'Direct flagship carriers & coordinated terminal transfers',
      'Arrival gate pickups timed directly to express trains & coaches',
      'Flexible cabin class upgrades inside Smart Trip Planner',
    ],
  },
  {
    id: 'railways',
    code: 'CHAPTER 02 • RAILWAYS',
    label: 'Rail Travel',
    title: 'Indian Railways Express Network',
    tagline: 'WAP-7 hauled LHB rakes and Vande Bharat corridors across misty ghats and stations.',
    description:
      'Ride India’s iconic railway backbone—cream-and-crimson WAP-7 electric locomotives, stainless-steel LHB executive coaches, Konkan coastal viaducts, and heritage mountain lines to Ooty and Kerala.',
    frames: [
      {
        label: 'Western Ghats Viaduct',
        src: '/images/transport-railways.jpg',
        fallbackSrc: '/images/transport-railways.jpg',
        alt: 'Indian Railways WAP-7 electric locomotive hauling crimson LHB coaches over a Western Ghats viaduct',
      },
      {
        label: 'Duronto LHB Corridor',
        src: 'https://commons.wikimedia.org/wiki/Special:FilePath/22209_Mumbai_New_Delhi_Duronto_Express_with_HOG_equipped_Vadodara_based_WAP_7.jpg?width=1600',
        fallbackSrc: '/images/transport-railways.jpg',
        alt: 'Mumbai New Delhi Duronto Express headed by Indian Railways WAP-7 locomotive',
      },
    ],
    motionClass: 'cinematic-pan-x',
    accentBg: 'bg-[#7F1D1D]',
    accentText: 'text-[#B91C1C]',
    accentBorder: 'border-red-200/80',
    pillClass: 'bg-red-50 text-[#B91C1C] border-red-200',
    icon: TrainFront,
    specs: [
      { label: 'Network Reach', value: '7,300+ Stations' },
      { label: 'Rolling Stock', value: 'WAP-7 • LHB • VB' },
      { label: 'Classes', value: 'Exec Chair • 1A / 2A' },
    ],
    corridors: ['Konkan Coastal Rail', 'Bengaluru → Coimbatore / Ooty', 'Ernakulam Backwater Rail'],
    features: [
      'Confirmed executive chair car & 1AC/2AC sleeper routing',
      'Scenic Western Ghats, Konkan viaduct & Nilgiri mountain legs',
      'Station platform transfers synced with hotel check-in windows',
    ],
  },
  {
    id: 'roadways',
    code: 'CHAPTER 03 • ROADWAYS',
    label: 'Bus Travel',
    title: 'Luxury Intercity Coaches',
    tagline: 'Multi-axle touring coaches gliding across expressways and mountain passes.',
    description:
      'Traverse modern Indian highways and Sahyadri hill bends aboard Volvo 9600 & B11R multi-axle coaches equipped with wide tinted panoramic windows, ergonomic recliners, and real-time GPS dispatch.',
    frames: [
      {
        label: 'Sahyadri Expressway',
        src: '/images/transport-roadways.jpg',
        fallbackSrc: '/images/transport-roadways.jpg',
        alt: 'Multi-axle Indian luxury touring bus cruising along a scenic mountain expressway at golden hour',
      },
      {
        label: 'Airavat Club Class',
        src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Volvo_9400_B11R_Airavat_Club_Class.jpg?width=1600',
        fallbackSrc: '/images/transport-roadways.jpg',
        alt: 'Volvo multi-axle Indian intercity luxury highway passenger coach',
      },
    ],
    motionClass: 'cinematic-ken-burns',
    accentBg: 'bg-[#064E3B]',
    accentText: 'text-[#047857]',
    accentBorder: 'border-emerald-200/80',
    pillClass: 'bg-emerald-50 text-[#047857] border-emerald-200',
    icon: Bus,
    specs: [
      { label: 'Fleet Spec', value: 'Volvo 9600 / B11R' },
      { label: 'Active Routes', value: '450+ Highways' },
      { label: 'Tracking', value: 'Live GPS Telemetry' },
    ],
    corridors: ['Bengaluru → Ooty / Coorg', 'Mumbai → Goa / Pune', 'Madurai → Kodaikanal'],
    features: [
      'Calf-support semi-sleepers & dual-zone climate cabins',
      'Verified highway boarding lounges & dual-driver safety logs',
      'Seamless last-mile mountain climbs connecting rail & air hubs',
    ],
  },
];

const STATS = [
  { target: 28, suffix: '+', decimals: 0, label: 'Connected Indian & Global Airport Hubs' },
  { target: 7300, suffix: '+', decimals: 0, label: 'Indian Railways Stations Integrated' },
  { target: 450, suffix: '+', decimals: 0, label: 'Luxury Intercity Highway Corridors' },
  { target: 99.4, suffix: '%', decimals: 1, label: 'Multi-Modal Connection Reliability' },
];

const SERVICE_FEATURES = [
  {
    icon: Plane,
    title: 'Single-Ticket Gate Sync',
    desc: 'International & domestic flight arrivals aligned with buffer-protected rail and coach departures.',
  },
  {
    icon: TrainFront,
    title: 'LHB & Vande Bharat Routing',
    desc: 'Executive chair car and first-AC rail segments mapped station-to-station across scenic corridors.',
  },
  {
    icon: Bus,
    title: 'Verified Multi-Axle Coaches',
    desc: 'Live GPS telemetry, curated highway lounges, and steep-ghat certified luxury fleet partners.',
  },
  {
    icon: Briefcase,
    title: 'Weather-Smart Packing Studio',
    desc: 'Interactive 3D carry-on checklist adapted to tropical coasts, alpine summits, and monsoon rails.',
  },
  {
    icon: Compass,
    title: 'Interactive Attraction Maps',
    desc: 'Zoomable Leaflet route pins, transit terminals, and estimated daily distance planning.',
  },
  {
    icon: Headphones,
    title: '24/7 Indian Mobility Desk',
    desc: 'Real humans monitoring Bengaluru, Mumbai, and Delhi connections without automated loops.',
  },
];

const TESTIMONIALS = [
  {
    quote:
      'Connected our Mumbai flight straight into a coastal Konkan LHB sleeper and a Volvo highland transfer to Munnar without hunting across four different booking apps.',
    author: 'Raghavendra Nair',
    role: 'Architect • Mumbai → Kochi',
    mode: 'Airways + Indian Railways',
  },
  {
    quote:
      'Every terminal pickup, WAP-7 train coach number, and Nilgiri highway bus departure synced effortlessly for our whole family—pure travel calm.',
    author: 'Ananya Deshmukh',
    role: 'Product Lead • Bengaluru → Ooty',
    mode: 'Railways + Roadways',
  },
  {
    quote:
      'The photography, transparent daily cost model, and seamless European flight connection from Delhi made planning feel like an Apple product launch.',
    author: 'Vikramaditya Mehta',
    role: 'Founder • New Delhi → Zurich',
    mode: 'International Airways',
  },
];

export function TransportModesSection() {
  const introRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: introRef,
    offset: ['start end', 'end start'],
  });
  const introParallaxY = useTransform(scrollYProgress, [0, 1], [-24, 24]);

  const [focusedMode, setFocusedMode] = useState<'all' | 'airways' | 'railways' | 'roadways'>('all');
  const [frameIndexMap, setFrameIndexMap] = useState<Record<string, number>>({
    airways: 0,
    railways: 0,
    roadways: 0,
  });
  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const [pausedCarousel, setPausedCarousel] = useState(false);

  useEffect(() => {
    if (pausedCarousel) return;
    const timer = setInterval(() => {
      setTestimonialIdx((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [pausedCarousel]);

  const visibleModes =
    focusedMode === 'all'
      ? TRANSPORT_MODES
      : TRANSPORT_MODES.filter((m) => m.id === focusedMode);

  return (
    <section id="network" className="relative bg-white overflow-hidden">
      {/* =========================================================
          CHAPTER 00 — CINEMATIC ABOUT / INTRODUCTION BANNER
          ========================================================= */}
      <div
        ref={introRef}
        className="relative bg-[#071322] text-white py-20 lg:py-24 border-y border-white/10 overflow-hidden"
      >
        {/* Subtle Parallax Scenic Transportation Panorama */}
        <motion.div
          style={{ y: introParallaxY }}
          aria-hidden="true"
          className="absolute inset-0 -top-10 -bottom-10 pointer-events-none"
        >
          <img
            src="/images/transport-railways.jpg"
            alt=""
            className="w-full h-full object-cover opacity-25 cinematic-ken-burns"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#071322] via-[#071322]/90 to-[#071322]/75" />
        </motion.div>

        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-7"
            >
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-sky-300 text-[11px] font-bold uppercase tracking-[0.16em] mb-4">
                <ShieldCheck className="w-3.5 h-3.5 text-sky-400" />
                India Multi-Modal Ecosystem
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.06]">
                Crafted like aviation.
                <br />
                <span className="font-serif italic font-semibold text-sky-300">
                  Connected across sky, rail &amp; road.
                </span>
              </h2>
              <p className="mt-4 text-slate-300 text-sm sm:text-base max-w-2xl leading-relaxed">
                From wide-body international gateways in Bengaluru, Mumbai, and New Delhi to iconic
                Indian Railways viaducts and Volvo 9600 highway climbs, every leg transitions cleanly
                into the next.
              </p>
            </motion.div>

            {/* Quick Mode Filter Capsule */}
            <div className="lg:col-span-5 flex lg:justify-end">
              <div
                role="tablist"
                aria-label="Filter transportation modes"
                className="inline-flex flex-wrap gap-1.5 p-1.5 rounded-full bg-white/10 backdrop-blur-xl border border-white/15"
              >
                {(
                  [
                    { id: 'all', label: 'All Modes' },
                    { id: 'airways', label: 'Airways' },
                    { id: 'railways', label: 'Railways' },
                    { id: 'roadways', label: 'Roadways' },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={focusedMode === tab.id}
                    onClick={() => setFocusedMode(tab.id)}
                    className={`px-4 py-2 rounded-full text-xs font-semibold transition cursor-pointer ${
                      focusedMode === tab.id
                        ? 'bg-white text-[#071322] shadow-sm'
                        : 'text-slate-200 hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Animated Numerical Statistics Counters */}
          <div className="mt-14 pt-10 border-t border-white/10 grid grid-cols-2 lg:grid-cols-4 gap-6">
            {STATS.map((st, idx) => (
              <motion.div
                key={st.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="rounded-2xl bg-white/[0.04] border border-white/10 p-5"
              >
                <p className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                  <AnimatedCounter
                    target={st.target}
                    suffix={st.suffix}
                    decimals={st.decimals}
                  />
                </p>
                <p className="mt-1.5 text-xs text-slate-300/85 leading-snug">{st.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* =========================================================
          CHAPTERS 01–03 — AIRWAYS, RAILWAYS & ROADWAYS SHOWCASE
          ========================================================= */}
      <div className="max-w-7xl mx-auto px-6 py-20 lg:py-24 space-y-10">
        {visibleModes.map((mode, idx) => {
          const Icon = mode.icon;
          const reversed = idx % 2 === 1;
          const activeFrameIdx = frameIndexMap[mode.id] ?? 0;
          const activeFrame = mode.frames[activeFrameIdx] ?? mode.frames[0];

          return (
            <motion.article
              key={mode.id}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.16 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className={`rounded-3xl bg-[#F8FAFC] border ${mode.accentBorder} overflow-hidden shadow-[0_18px_45px_-22px_rgba(11,25,44,0.2)] grid grid-cols-1 lg:grid-cols-12`}
            >
              {/* Cinematic Photorealistic Viewport */}
              <div
                className={`lg:col-span-6 relative min-h-[300px] sm:min-h-[360px] lg:min-h-[440px] overflow-hidden bg-[#0B192C] ${
                  reversed ? 'lg:order-2' : ''
                }`}
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeFrame.src}
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.6 }}
                    className="absolute inset-0"
                  >
                    <CinematicImage
                      src={activeFrame.src}
                      fallbackSrc={activeFrame.fallbackSrc}
                      alt={activeFrame.alt}
                      className={`w-full h-full object-cover ${mode.motionClass}`}
                    />
                  </motion.div>
                </AnimatePresence>

                <div className="absolute inset-0 bg-gradient-to-t from-[#071322]/85 via-[#071322]/20 to-[#071322]/25 pointer-events-none" />

                {/* Top Chapter Tag & Real Photo Switcher */}
                <div className="absolute top-5 inset-x-5 flex flex-wrap items-center justify-between gap-2 z-10">
                  <span
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-[11px] font-bold tracking-wider backdrop-blur-md bg-white/95 ${mode.accentText} border-white`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    {mode.code}
                  </span>

                  <div className="inline-flex items-center gap-1 p-1 rounded-full bg-[#071322]/75 backdrop-blur-md border border-white/15">
                    {mode.frames.map((frame, fIdx) => (
                      <button
                        key={frame.label}
                        type="button"
                        onClick={() =>
                          setFrameIndexMap((prev) => ({ ...prev, [mode.id]: fIdx }))
                        }
                        className={`px-2.5 py-1 rounded-full text-[10px] font-bold transition cursor-pointer ${
                          activeFrameIdx === fIdx
                            ? 'bg-white text-[#071322]'
                            : 'text-slate-200 hover:text-white'
                        }`}
                      >
                        {frame.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Specs Telemetry Row */}
                <div className="absolute bottom-5 left-5 right-5 grid grid-cols-3 gap-2.5 z-10">
                  {mode.specs.map((spec) => (
                    <div
                      key={spec.label}
                      className="rounded-xl bg-[#071322]/78 backdrop-blur-md border border-white/15 px-3 py-2.5 text-white"
                    >
                      <p className="text-[10px] uppercase tracking-wider text-slate-300 font-semibold">
                        {spec.label}
                      </p>
                      <p className="text-xs sm:text-sm font-bold mt-0.5 truncate">{spec.value}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Editorial Story & Corridor Actions */}
              <div
                className={`lg:col-span-6 p-7 sm:p-10 flex flex-col justify-between bg-white ${
                  reversed ? 'lg:order-1' : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-bold ${mode.pillClass}`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      {mode.label}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-400">
                      <Clock className="w-3.5 h-3.5" />
                      Live Schedule Sync
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0B192C] mt-4">
                    {mode.title}
                  </h3>
                  <p className="mt-1.5 text-sm font-semibold text-slate-700">{mode.tagline}</p>
                  <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                    {mode.description}
                  </p>

                  <ul className="mt-5 space-y-2">
                    {mode.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 font-medium"
                      >
                        <CheckCircle2 className={`w-4 h-4 shrink-0 mt-0.5 ${mode.accentText}`} />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 pt-5 border-t border-slate-100">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                      Active Signature Corridors
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {mode.corridors.map((c) => (
                        <span
                          key={c}
                          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-semibold"
                        >
                          <MapPin className={`w-3 h-3 ${mode.accentText}`} />
                          {c}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap gap-3">
                  <Link
                    to={`/planner?mode=${mode.id}`}
                    className={`group inline-flex items-center gap-2 px-6 py-3 rounded-full text-white text-xs font-bold shadow-sm hover:opacity-90 transition ${mode.accentBg}`}
                  >
                    <span>Plan with {mode.label}</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </Link>
                  <Link
                    to={`/booking?mode=${mode.id}`}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-slate-100 hover:bg-slate-200 text-[#0B192C] text-xs font-semibold transition"
                  >
                    Enquire / Reserve
                  </Link>
                </div>
              </div>
            </motion.article>
          );
        })}

        {/* =========================================================
            FEATURES & SERVICES GRID
            ========================================================= */}
        <div className="pt-14 border-t border-slate-200/80">
          <div className="max-w-2xl mb-8">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#2563EB]">
              <Navigation className="w-3.5 h-3.5" />
              Engineered Mobility Services
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0B192C] mt-1">
              Built to remove friction between every terminal.
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {SERVICE_FEATURES.map((feat, idx) => {
              const Icon = feat.icon;
              return (
                <motion.div
                  key={feat.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  className="group rounded-2xl bg-[#F8FAFC] border border-slate-200/85 p-6 hover:bg-white hover:border-blue-300/80 hover:-translate-y-1 hover:shadow-lg transition-all duration-300"
                >
                  <span className="w-10 h-10 rounded-xl bg-[#0B192C] text-white inline-flex items-center justify-center group-hover:bg-[#2563EB] group-hover:scale-105 transition-all">
                    <Icon className="w-4 h-4" />
                  </span>
                  <h4 className="mt-4 text-base font-bold text-[#0B192C]">{feat.title}</h4>
                  <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {feat.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* =========================================================
            TESTIMONIALS CAROUSEL + PREVIEW CARDS
            ========================================================= */}
        <div
          onMouseEnter={() => setPausedCarousel(true)}
          onMouseLeave={() => setPausedCarousel(false)}
          className="pt-14 border-t border-slate-200/80"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                <Sparkles className="w-3.5 h-3.5" />
                Verified Traveller Stories
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0B192C] mt-1">
                Calm, punctual journeys across India &amp; beyond.
              </h3>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous testimonial"
                onClick={() =>
                  setTestimonialIdx(
                    (prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length
                  )
                }
                className="w-9 h-9 rounded-full bg-slate-100 hover:bg-[#0B192C] hover:text-white flex items-center justify-center transition cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Next testimonial"
                onClick={() =>
                  setTestimonialIdx((prev) => (prev + 1) % TESTIMONIALS.length)
                }
                className="w-9 h-9 rounded-full bg-slate-100 hover:bg-[#0B192C] hover:text-white flex items-center justify-center transition cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Active Spotlight Carousel */}
            <div className="lg:col-span-7 rounded-3xl bg-[#0B192C] text-white p-7 sm:p-9 flex flex-col justify-between relative overflow-hidden">
              <Quote className="w-8 h-8 text-sky-400/40 mb-4" />
              <AnimatePresence mode="wait">
                <motion.div
                  key={testimonialIdx}
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -16 }}
                  transition={{ duration: 0.35 }}
                >
                  <p className="text-base sm:text-xl font-medium leading-relaxed text-slate-100">
                    &ldquo;{TESTIMONIALS[testimonialIdx].quote}&rdquo;
                  </p>
                  <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="text-sm font-extrabold text-white">
                        {TESTIMONIALS[testimonialIdx].author}
                      </p>
                      <p className="text-xs text-slate-300 mt-0.5">
                        {TESTIMONIALS[testimonialIdx].role}
                      </p>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-semibold text-sky-300">
                      {TESTIMONIALS[testimonialIdx].mode}
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Secondary Preview List */}
            <div className="lg:col-span-5 flex flex-col gap-3">
              {TESTIMONIALS.map((t, i) => {
                const active = i === testimonialIdx;
                return (
                  <button
                    key={t.author}
                    type="button"
                    onClick={() => setTestimonialIdx(i)}
                    className={`text-left rounded-2xl p-4 border transition-all cursor-pointer ${
                      active
                        ? 'bg-blue-50/70 border-blue-300 shadow-sm'
                        : 'bg-[#F8FAFC] border-slate-200/80 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-extrabold text-[#0B192C]">{t.author}</span>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#2563EB]">
                        {t.mode}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 mt-1 line-clamp-1">{t.quote}</p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
