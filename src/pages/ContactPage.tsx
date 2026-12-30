import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowRight,
  Bus,
  CheckCircle2,
  Clock,
  Compass,
  Mail,
  MapPin,
  Phone,
  Plane,
  Send,
  ShieldCheck,
  TrainFront,
} from 'lucide-react';
import { CinematicImage } from '../components/CinematicHelpers';

const TRANSPORT_OPTIONS = [
  {
    id: 'Multi-modal Travel',
    label: 'Multi-modal Travel',
    icon: Compass,
    image: '/images/hero-golden-horizon.jpg',
    fallback: '/images/transport-airways.jpg',
    caption: 'Synchronized Air, Rail & Expressway Connections',
  },
  {
    id: 'Airways',
    label: 'Airways',
    icon: Plane,
    image: '/images/transport-airways.jpg',
    fallback: '/images/transport-airways.jpg',
    caption: 'Domestic & International Aviation Concierge',
  },
  {
    id: 'Railways',
    label: 'Railways',
    icon: TrainFront,
    image: '/images/transport-railways.jpg',
    fallback: '/images/transport-railways.jpg',
    caption: 'WAP-7 Express, LHB & Vande Bharat Corridors',
  },
  {
    id: 'Roadways',
    label: 'Roadways',
    icon: Bus,
    image: '/images/transport-roadways.jpg',
    fallback: '/images/transport-roadways.jpg',
    caption: 'Multi-Axle Volvo Coaches & Highland Transfers',
  },
  {
    id: 'Other Enquiries',
    label: 'Other Enquiries',
    icon: ShieldCheck,
    image: '/images/transport-airways.jpg',
    fallback: '/images/transport-airways.jpg',
    caption: 'Corporate Charters, Group Desk & Media',
  },
] as const;

type TransportType = (typeof TRANSPORT_OPTIONS)[number]['id'];

const CONCIERGE_DETAILS = [
  {
    icon: MapPin,
    label: 'Office Locations',
    value:
      'UB City Concierge Wing, Bengaluru • Bandra Kurla Complex, Mumbai • Connaught Place, New Delhi',
    href: undefined,
  },
  {
    icon: Mail,
    label: 'Official Email',
    value: 'concierge@whereto.in',
    href: 'mailto:concierge@whereto.in',
  },
  {
    icon: Phone,
    label: 'Concierge Helpline',
    value: '+91 80 4120 8900',
    href: 'tel:+918041208900',
  },
  {
    icon: Clock,
    label: 'Business Hours',
    value: 'Mon – Sat, 08:00 – 21:00 IST • 24/7 Priority Dispatch for Active Trips',
    href: undefined,
  },
] as const;

export function ContactPage() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const bgParallaxY = useTransform(scrollYProgress, [0, 1], [0, 36]);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [transportType, setTransportType] = useState<TransportType>('Multi-modal Travel');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  const activeMedia =
    TRANSPORT_OPTIONS.find((opt) => opt.id === transportType) ?? TRANSPORT_OPTIONS[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};

    if (name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please provide a valid email address.';
    }
    if (phone.trim() && !/^[+\d\s()-]{7,20}$/.test(phone.trim())) {
      nextErrors.phone = 'Enter a valid phone number (7–20 digits).';
    }
    if (subject.trim().length < 3) {
      nextErrors.subject = 'Please add a brief subject for your enquiry.';
    }
    if (message.trim().length < 8) {
      nextErrors.message = 'Please share a few details about your journey or question.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSent(true);
  };

  return (
    <div ref={sectionRef} className="relative min-h-screen bg-[#F8FAFC] pt-28 pb-24 overflow-hidden">
      {/* Subtle Top Atmospheric Gradient Wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[440px] bg-gradient-to-b from-[#EAF2FB] via-[#F4F8FD] to-transparent"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Hero Introduction */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="max-w-3xl"
        >
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200/90 shadow-xs text-[#0B192C] text-[11px] font-bold uppercase tracking-[0.16em] mb-5">
            <span className="w-2 h-2 rounded-full bg-[#FF6B2B]" />
            Multi-Modal Concierge Desk
          </span>

          <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold text-[#0B192C] leading-[1.05] tracking-tight">
            Let&apos;s Plan Your{' '}
            <span className="font-serif italic font-semibold text-[#2563EB]">
              Next Journey.
            </span>
          </h1>

          <p className="mt-4 text-slate-600 text-base sm:text-lg leading-relaxed max-w-2xl">
            From international flights to Indian railway journeys and premium road travel, our
            mobility specialists are here to make every connection effortless.
          </p>
        </motion.div>

        {/* Sophisticated Two-Column Composition */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* LEFT COLUMN: Premium Contact Information & Cinematic Transportation Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-5 relative rounded-3xl overflow-hidden bg-[#071322] text-white border border-white/15 shadow-[0_24px_60px_-20px_rgba(7,19,34,0.55)] flex flex-col justify-between"
          >
            {/* Dynamic Transportation Photograph with Subtle Scroll Parallax & Gradient Scrim */}
            <motion.div
              style={{ y: bgParallaxY }}
              aria-hidden="true"
              className="absolute inset-0 -top-6 -bottom-10 pointer-events-none"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeMedia.image}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.55 }}
                  className="absolute inset-0"
                >
                  <CinematicImage
                    src={activeMedia.image}
                    fallbackSrc={activeMedia.fallback}
                    alt={activeMedia.caption}
                    loading="eager"
                    className="w-full h-full object-cover opacity-45 cinematic-ken-burns"
                  />
                </motion.div>
              </AnimatePresence>
              <div className="absolute inset-0 bg-gradient-to-b from-[#071322]/75 via-[#0B192C]/88 to-[#071322]/96" />
            </motion.div>

            {/* Card Foreground Content */}
            <div className="relative z-10 p-7 sm:p-9 flex-1 flex flex-col justify-between gap-8">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-[11px] font-semibold tracking-wider uppercase text-sky-300">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#FF6B2B]" />
                    Direct Specialist Desk
                  </span>
                  <span className="text-[11px] font-medium text-slate-300 truncate">
                    {activeMedia.id}
                  </span>
                </div>

                <h2 className="mt-6 text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                  Connect With Our Team
                </h2>
                <p className="mt-2 text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {activeMedia.caption}. Reach our Indian operations curators for tailored routing,
                  carrier changes, or charter coordination.
                </p>

                {/* Staggered Concierge Contact Details */}
                <div className="mt-7 space-y-3.5">
                  {CONCIERGE_DETAILS.map((item, idx) => {
                    const Icon = item.icon;
                    const inner = (
                      <div className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-white/[0.06] hover:bg-white/[0.1] border border-white/10 hover:border-sky-300/35 transition-all duration-200">
                        <span className="w-9 h-9 rounded-xl bg-[#2563EB]/25 border border-sky-400/25 text-sky-300 flex items-center justify-center shrink-0 mt-0.5">
                          <Icon className="w-4 h-4" />
                        </span>
                        <div className="min-w-0">
                          <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400">
                            {item.label}
                          </p>
                          <p className="mt-0.5 text-xs sm:text-[13px] font-medium text-slate-100 leading-relaxed">
                            {item.value}
                          </p>
                        </div>
                      </div>
                    );

                    return (
                      <motion.div
                        key={item.label}
                        initial={{ opacity: 0, x: -12 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.4, delay: 0.18 + idx * 0.08 }}
                      >
                        {item.href ? (
                          <a href={item.href} className="block focus:outline-none">
                            {inner}
                          </a>
                        ) : (
                          inner
                        )}
                      </motion.div>
                    );
                  })}
                </div>
              </div>

              {/* Card Bottom CTA Strip */}
              <div className="pt-5 border-t border-white/12 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-bold text-white">Ready to confirm travel dates?</p>
                  <p className="text-[11px] text-slate-300">
                    Submit a full reservation request with zero upfront charge.
                  </p>
                </div>
                <Link
                  to="/booking"
                  className="group inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#071322] text-xs font-bold hover:bg-sky-50 transition shrink-0"
                >
                  <span>Booking Form</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#FF6B2B] transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </motion.div>

          {/* RIGHT COLUMN: Linear-Inspired Concierge Enquiry Form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16 }}
            className="lg:col-span-7 bg-white rounded-3xl p-7 sm:p-10 border border-slate-200/90 shadow-[0_20px_50px_-24px_rgba(11,25,44,0.12)] flex flex-col justify-center"
          >
            <AnimatePresence mode="wait">
              {sent ? (
                <motion.div
                  key="contact-confirmation"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="py-10 text-center space-y-4"
                >
                  <div className="w-14 h-14 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-emerald-600">
                      Enquiry Received
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B192C] mt-1">
                      Thank you, {name}.
                    </h2>
                    <p className="mt-2 text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                      Our <strong>{transportType}</strong> concierge team has logged your request
                      regarding &ldquo;{subject}&rdquo; and will respond to{' '}
                      <strong className="text-[#0B192C]">{email}</strong> shortly.
                    </p>
                  </div>

                  <div className="pt-4 flex flex-wrap justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setSent(false);
                        setSubject('');
                        setMessage('');
                        setErrors({});
                      }}
                      className="px-6 py-3 rounded-full bg-[#0B192C] text-white text-xs font-bold hover:bg-[#2563EB] transition cursor-pointer"
                    >
                      Send Another Enquiry
                    </button>
                    <Link
                      to="/destinations"
                      className="px-6 py-3 rounded-full bg-slate-100 text-[#0B192C] text-xs font-bold hover:bg-slate-200 transition"
                    >
                      Explore Destinations
                    </Link>
                  </div>
                </motion.div>
              ) : (
                <form key="contact-form" onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="border-b border-slate-100 pb-4">
                    <h2 className="text-xl sm:text-2xl font-extrabold text-[#0B192C]">
                      Concierge Enquiry Form
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-500 mt-1">
                      Select a transportation mode to tailor our specialist routing response.
                    </p>
                  </div>

                  {/* Transportation Type Interactive Selector */}
                  <div>
                    <span className="block text-[11px] font-bold uppercase tracking-[0.12em] text-slate-500 mb-2">
                      Transportation Type
                    </span>
                    <div
                      role="radiogroup"
                      aria-label="Transportation Type"
                      className="flex flex-wrap gap-2"
                    >
                      {TRANSPORT_OPTIONS.map((opt) => {
                        const Icon = opt.icon;
                        const selected = transportType === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            role="radio"
                            aria-checked={selected}
                            onClick={() => setTransportType(opt.id)}
                            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                              selected
                                ? 'bg-[#0B192C] text-white border-[#0B192C] shadow-sm'
                                : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-[#2563EB] hover:bg-white'
                            }`}
                          >
                            <Icon
                              className={`w-3.5 h-3.5 ${
                                selected ? 'text-[#FF6B2B]' : 'text-slate-400'
                              }`}
                            />
                            <span>{opt.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Name & Email Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-[11px] font-bold uppercase tracking-[0.12em] text-slate-500 mb-1.5"
                      >
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Aarav Sharma"
                        className="w-full h-12 px-4 rounded-xl bg-slate-50/70 border border-slate-200 text-sm text-[#0B192C] placeholder:text-slate-400 transition-all focus:bg-white focus:outline-none focus:border-[#2563EB] focus:ring-4 focus:ring-blue-500/10"
                      />
                      {errors.name && (
                        <p className="mt-1 text-xs text-rose-600">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-[11px] font-bold uppercase tracking-[0.12em] text-slate-500 mb-1.5"
                      >
                        Email Address *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="aarav@example.in"
                        className="w-full h-12 px-4 rounded-xl bg-slate-50/70 border border-slate-200 text-sm text-[#0B192C] placeholder:text-slate-400 transition-all focus:bg-white focus:outline-none focus:border-[#2563EB] focus:ring-4 focus:ring-blue-500/10"
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-rose-600">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  {/* Phone & Subject Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-[11px] font-bold uppercase tracking-[0.12em] text-slate-500 mb-1.5"
                      >
                        Phone Number
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98450 12345"
                        className="w-full h-12 px-4 rounded-xl bg-slate-50/70 border border-slate-200 text-sm text-[#0B192C] placeholder:text-slate-400 transition-all focus:bg-white focus:outline-none focus:border-[#2563EB] focus:ring-4 focus:ring-blue-500/10"
                      />
                      {errors.phone && (
                        <p className="mt-1 text-xs text-rose-600">{errors.phone}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-subject"
                        className="block text-[11px] font-bold uppercase tracking-[0.12em] text-slate-500 mb-1.5"
                      >
                        Subject *
                      </label>
                      <input
                        id="contact-subject"
                        type="text"
                        required
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        placeholder="e.g. Bengaluru to Ooty rail + coach connection"
                        className="w-full h-12 px-4 rounded-xl bg-slate-50/70 border border-slate-200 text-sm text-[#0B192C] placeholder:text-slate-400 transition-all focus:bg-white focus:outline-none focus:border-[#2563EB] focus:ring-4 focus:ring-blue-500/10"
                      />
                      {errors.subject && (
                        <p className="mt-1 text-xs text-rose-600">{errors.subject}</p>
                      )}
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label
                      htmlFor="contact-msg"
                      className="block text-[11px] font-bold uppercase tracking-[0.12em] text-slate-500 mb-1.5"
                    >
                      Message *
                    </label>
                    <textarea
                      id="contact-msg"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share your preferred departure city, travel dates, passenger count, or special requirements..."
                      className="w-full px-4 py-3 rounded-xl bg-slate-50/70 border border-slate-200 text-sm text-[#0B192C] placeholder:text-slate-400 transition-all focus:bg-white focus:outline-none focus:border-[#2563EB] focus:ring-4 focus:ring-blue-500/10 resize-y"
                    />
                    {errors.message && (
                      <p className="mt-1 text-xs text-rose-600">{errors.message}</p>
                    )}
                  </div>

                  {/* Submit CTA & SLA Note */}
                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <button
                      type="submit"
                      className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-[#0B192C] hover:bg-[#2563EB] text-white text-sm font-bold tracking-wide shadow-[0_12px_28px_-8px_rgba(11,25,44,0.45)] hover:shadow-[0_16px_32px_-8px_rgba(37,99,235,0.45)] hover:-translate-y-0.5 transition-all cursor-pointer"
                    >
                      <Send className="w-4 h-4 text-[#FF6B2B] group-hover:text-white transition-colors" />
                      <span>Send Your Enquiry</span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </button>

                    <span className="text-xs text-slate-400 font-medium text-center sm:text-right">
                      Typical specialist response under 4 business hours.
                    </span>
                  </div>
                </form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
