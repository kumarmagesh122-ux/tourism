import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Compass,
  Calendar,
  Briefcase,
  Lightbulb,
  Wallet,
  AlertCircle,
  Loader2,
  ArrowRight,
} from 'lucide-react';
import { GuideBookScene } from './three/GuideBookScene';

const GUIDE_TOPICS = [
  {
    id: 'hidden',
    label: 'Hidden Destinations',
    icon: Compass,
    title: '48 Under-the-Radar Sanctuaries',
    summary:
      'Skip overcrowded viewpoints for Berijam’s pine-wrapped reservoir, quiet shola trails in Ooty, and secret north-coast coves in Bali.',
  },
  {
    id: 'seasonal',
    label: 'Seasonal Windows',
    icon: Calendar,
    title: 'Month-by-Month Sweet Spots',
    summary:
      'Pinpoint shoulder-season airfare dips in Tokyo cherry blossom season, Maldives dry atoll months, and crisp September alpine rail corridors.',
  },
  {
    id: 'packing',
    label: 'Packing Guides',
    icon: Briefcase,
    title: 'One-Carry-On Blueprints',
    summary:
      'Modular capsule wardrobes tested across tropical islands, desert evenings, and sub-zero mountain passes without checked-baggage fees.',
  },
  {
    id: 'tips',
    label: 'Travel Tips',
    icon: Lightbulb,
    title: 'Seamless Transit Hacks',
    summary:
      'IC card rail shortcuts in Japan, early-morning monument slots in Rome, and offline topographic map caching before boarding.',
  },
  {
    id: 'budget',
    label: 'Budget Planning',
    icon: Wallet,
    title: 'Transparent Daily Budgets',
    summary:
      'Realistic per-day meal, transit, and boutique-stay benchmarks across 12 destinations so your trip cost never surprises you.',
  },
];

export function TravelGuideSection() {
  const [activeTopic, setActiveTopic] = useState(GUIDE_TOPICS[0].id);
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  const currentTopic = GUIDE_TOPICS.find((t) => t.id === activeTopic) ?? GUIDE_TOPICS[0];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setStatus('error');
      setFeedback('Please enter a valid email address.');
      return;
    }

    setStatus('loading');
    setFeedback('');
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim() }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus('error');
        setFeedback(data.error || 'Could not subscribe right now.');
        return;
      }
      setStatus('success');
      setFeedback(data.message || 'Your 2027 Travel Guide is on the way!');
      setEmail('');
    } catch {
      setStatus('error');
      setFeedback('Unable to reach the subscription server. Ensure the API server is running.');
    }
  };

  return (
    <section id="guide" className="bg-[#0B192C] text-white py-24 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        <div className="rounded-3xl bg-gradient-to-br from-[#0F2744] to-[#081526] p-8 md:p-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center border border-white/12 shadow-2xl">
          {/* Left: Guide Highlights & Email Subscription */}
          <div className="lg:col-span-7">
            <span className="text-xs font-bold uppercase tracking-widest text-sky-400">
              Free Digital Edition • Multi-Modal Handbook
            </span>
            <h2 className="text-4xl md:text-5xl font-extrabold mt-2 leading-tight">
              Get the 2027
              <br />
              <span className="font-serif italic text-sky-300">Travel Guide.</span>
            </h2>
            <p className="mt-4 text-slate-300/85 text-sm max-w-lg leading-relaxed">
              Curated hidden destinations, flight + rail + highway transfer timing, carry-on packing
              blueprints, and transparent budget breakdowns—delivered directly to your inbox.
            </p>

            {/* Interactive Topic Pills */}
            <div className="mt-6 flex flex-wrap gap-2">
              {GUIDE_TOPICS.map((topic) => {
                const Icon = topic.icon;
                const active = topic.id === activeTopic;
                return (
                  <button
                    key={topic.id}
                    type="button"
                    onClick={() => setActiveTopic(topic.id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer ${
                      active
                        ? 'bg-[#2563EB] text-white shadow'
                        : 'bg-white/10 text-slate-200 hover:bg-white/20'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    {topic.label}
                  </button>
                );
              })}
            </div>

            <div className="mt-4 p-4 rounded-2xl bg-black/25 border border-white/10">
              <p className="text-xs font-bold uppercase tracking-wider text-sky-300">
                {currentTopic.title}
              </p>
              <p className="text-xs text-slate-300/85 mt-1 leading-relaxed">
                {currentTopic.summary}
              </p>
            </div>

            {/* Newsletter Subscription Form */}
            <form onSubmit={handleSubmit} className="mt-7 flex flex-col sm:flex-row gap-3 max-w-lg">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                aria-label="Email address for 2027 Travel Guide"
                className="flex-1 px-5 py-3.5 rounded-full bg-white text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
              />
              <button
                type="submit"
                disabled={status === 'loading'}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#2563EB] text-white font-semibold text-sm hover:bg-blue-600 transition shrink-0 disabled:opacity-70 cursor-pointer"
              >
                {status === 'loading' ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    Send Guide
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>

            {status === 'success' && (
              <p className="mt-3 text-xs text-emerald-300 inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                {feedback}
              </p>
            )}
            {status === 'error' && (
              <p className="mt-3 text-xs text-rose-300 inline-flex items-center gap-1.5">
                <AlertCircle className="w-4 h-4 shrink-0" />
                {feedback}
              </p>
            )}
          </div>

          {/* Right: Interactive 3D Book */}
          <div className="lg:col-span-5 h-72 md:h-88 relative flex items-center justify-center">
            <GuideBookScene />
          </div>
        </div>

        {/* SECTION 09 — FINAL CINEMATIC CTA */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="mt-14 relative rounded-3xl overflow-hidden border border-white/15 bg-[#071322] p-8 sm:p-14 text-center shadow-2xl"
        >
          <img
            src="/images/transport-airways.jpg"
            alt="Commercial passenger flight soaring above sunlit clouds"
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover opacity-35 cinematic-ken-burns"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#071322]/95 via-[#071322]/65 to-[#071322]/75" />

          <div className="relative z-10 max-w-2xl mx-auto">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-bold uppercase tracking-[0.16em] text-sky-300 mb-4">
              Airways • Railways • Roadways
            </span>
            <h3 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
              Ready for seamless <span className="font-serif italic text-sky-300">departure?</span>
            </h3>
            <p className="mt-3 text-sm sm:text-base text-slate-200/85 leading-relaxed">
              Combine flights, Indian Railways express corridors, and luxury highway coaches into
              one verified itinerary crafted around your dates.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
              <Link
                to="/planner"
                className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white text-[#071322] text-xs sm:text-sm font-bold shadow-lg hover:bg-sky-50 transition"
              >
                <span>Launch Smart Trip Planner</span>
                <ArrowRight className="w-4 h-4 text-[#2563EB] transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                to="/booking"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#2563EB] text-white text-xs sm:text-sm font-bold hover:bg-blue-600 transition shadow-lg"
              >
                Reserve / Enquire Now
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
