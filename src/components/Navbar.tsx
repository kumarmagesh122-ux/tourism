import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  ChevronDown,
  Globe,
  Home,
  Mail,
  Menu,
  Star,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { BrandLogo } from './BrandLogo';

const NAV_LINKS = [
  { label: 'Home', to: '/', icon: Home, hasCaret: false },
  { label: 'Destinations', to: '/destinations', icon: Globe, hasCaret: true },
  { label: 'Experiences', to: '/experiences', icon: Star, hasCaret: true },
  { label: 'Trip Planner', to: '/planner', icon: Calendar, hasCaret: false },
  { label: 'Travel Guides', to: '/#guide', icon: BookOpen, hasCaret: false },
  { label: 'Contact', to: '/contact', icon: Mail, hasCaret: false },
] as const;

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const isLightPage = location.pathname !== '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleLinkClick = (to: string) => {
    setMobileOpen(false);
    if (to === '/#guide') {
      if (location.pathname !== '/') {
        navigate('/');
        setTimeout(() => {
          document.getElementById('guide')?.scrollIntoView({ behavior: 'smooth' });
        }, 120);
      } else {
        document.getElementById('guide')?.scrollIntoView({ behavior: 'smooth' });
      }
      return;
    }
    navigate(to);
  };

  return (
    <header className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[94%] max-w-7xl">
      <nav
        aria-label="Primary navigation"
        className={`relative flex items-center justify-between px-4 sm:px-5 py-2.5 rounded-full backdrop-blur-2xl border transition-all duration-300 ${
          scrolled || isLightPage
            ? 'bg-[#0B192C]/92 border-slate-300/20 shadow-[0_14px_38px_rgba(2,12,24,0.45),inset_0_1px_0_rgba(255,255,255,0.14)]'
            : 'bg-[#0B192C]/68 border-white/20 shadow-[0_12px_34px_rgba(2,12,24,0.3),inset_0_1px_0_rgba(255,255,255,0.2)]'
        }`}
      >
        {/* Left: Official WhereTo Brand Logo */}
        <Link
          to="/"
          aria-label="WhereTo Home"
          className="flex items-center py-0.5 pl-1 pr-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-full shrink-0"
        >
          <BrandLogo variant="dark" responsive className="h-8 md:h-9 w-auto" />
        </Link>

        {/* Center: Clean Linear-Inspired Translucent Navigation Pills */}
        <div className="hidden lg:flex items-center gap-1.5">
          {NAV_LINKS.map((item) => {
            const Icon = item.icon;
            const isActive =
              item.to === '/'
                ? location.pathname === '/' && location.hash !== '#guide'
                : location.pathname.startsWith(item.to);

            return (
              <button
                key={item.label}
                type="button"
                onClick={() => handleLinkClick(item.to)}
                className={`cursor-pointer inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-medium tracking-tight border transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 ${
                  isActive
                    ? 'bg-[#2563EB]/25 text-white border-sky-300/50 shadow-[0_0_18px_rgba(56,189,248,0.28)] font-semibold'
                    : 'bg-white/[0.05] text-slate-100/85 border-white/10 hover:bg-white/[0.12] hover:border-white/25 hover:text-white'
                }`}
              >
                <Icon
                  className={`w-3.5 h-3.5 ${
                    isActive ? 'text-sky-300' : 'text-slate-300/80'
                  }`}
                />
                <span>{item.label}</span>
                {item.hasCaret && (
                  <ChevronDown className="w-3 h-3 opacity-65 -ml-0.5" />
                )}
              </button>
            );
          })}
        </div>

        {/* Right: Primary Multi-Modal CTA + Mobile Menu Button */}
        <div className="flex items-center gap-2.5">
          <Link
            to="/planner"
            className="hidden sm:inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-white text-[#0B192C] text-xs font-bold tracking-tight shadow-[0_6px_20px_rgba(11,25,44,0.28)] hover:bg-sky-50 hover:-translate-y-0.5 transition-all"
          >
            <span>Plan a Trip</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#2563EB]" />
          </Link>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/20 transition"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Responsive Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden mt-3 p-4 rounded-3xl bg-[#0B192C]/96 backdrop-blur-2xl border border-white/15 shadow-2xl text-white"
          >
            <div className="pb-3 mb-2 border-b border-white/10 px-2 flex items-center justify-between">
              <BrandLogo variant="dark" className="h-8 w-auto" />
              <span className="text-[10px] font-semibold uppercase tracking-widest text-sky-300">
                Air • Rail • Road
              </span>
            </div>
            <div className="flex flex-col gap-1.5">
              {NAV_LINKS.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => handleLinkClick(item.to)}
                    className="flex items-center gap-3 text-left px-4 py-3 rounded-2xl text-sm font-medium text-white/90 hover:bg-white/10 hover:text-sky-300 transition"
                  >
                    <Icon className="w-4 h-4 text-sky-400" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
              <div className="pt-3 mt-2 border-t border-white/12 flex flex-col gap-2">
                <Link
                  to="/planner"
                  className="w-full py-3 rounded-2xl bg-white text-[#0B192C] text-sm font-bold text-center shadow-lg"
                >
                  Plan a Trip →
                </Link>
                <Link
                  to="/booking"
                  className="w-full py-3 rounded-2xl bg-[#2563EB] text-white text-sm font-semibold text-center"
                >
                  Book / Enquire Now
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
