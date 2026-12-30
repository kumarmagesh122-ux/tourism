import { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { BrandLogo } from './components/BrandLogo';
import { HomePage } from './pages/HomePage';
import { DestinationsPage } from './pages/DestinationsPage';
import { DestinationDetailPage } from './pages/DestinationDetailPage';
import { ExperiencesPage } from './pages/ExperiencesPage';
import { TripPlannerPage } from './pages/TripPlannerPage';
import { BookingPage } from './pages/BookingPage';
import { ContactPage } from './pages/ContactPage';
import { StaticInfoPage } from './pages/StaticInfoPage';

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [pathname, hash]);

  return null;
}

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -6 }}
        transition={{ duration: 0.24, ease: 'easeOut' }}
        className="flex-1"
      >
        <Routes location={location}>
          <Route path="/" element={<HomePage />} />
          <Route path="/destinations" element={<DestinationsPage />} />
          <Route path="/destinations/:slug" element={<DestinationDetailPage />} />
          <Route path="/experiences" element={<ExperiencesPage />} />
          <Route path="/planner" element={<TripPlannerPage />} />
          <Route path="/booking" element={<BookingPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route
            path="/about"
            element={
              <StaticInfoPage
                badge="Our Story"
                title="About"
                accentWord="Whereto."
                paragraphs={[
                  'WHERETO was founded to unify Indian and international travel—connecting Airways, Indian Railways express corridors, and luxury intercity highway coaches into one calm, visual booking experience.',
                  'From international aviation capitals and Indian Ocean atolls to misty Western Ghats hill stations in Kerala, Ooty, and Kodaikanal, every route balances punctual multi-modal transfers with authentic photography and transparent budgets.',
                ]}
              />
            }
          />
          <Route
            path="/privacy"
            element={
              <StaticInfoPage
                badge="Legal"
                title="Privacy"
                accentWord="Policy."
                paragraphs={[
                  'WHERETO collects only the contact details, trip preferences, and itinerary selections you explicitly submit through our Trip Planner, 2027 Travel Guide subscription, and Booking Enquiry forms.',
                  'We never sell traveller data to third-party brokers. Enquiry records are retained solely to prepare availability checks and requested itineraries, and you may request deletion at any time via concierge@whereto.in.',
                ]}
              />
            }
          />
          <Route
            path="/terms"
            element={
              <StaticInfoPage
                badge="Legal"
                title="Terms &"
                accentWord="Conditions."
                paragraphs={[
                  'All trip estimates, flight benchmarks, rail tiers, and seasonal hotel prices displayed on WHERETO serve as planning guidance until live carrier and property inventory is confirmed in writing by our concierge team.',
                  'Submitting a booking enquiry does not charge your payment card. Payment links are issued exclusively after itinerary dates, traveller names, and cancellation windows are mutually approved.',
                ]}
              />
            }
          />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

export default function App() {
  const [showSplash, setShowSplash] = useState(() => {
    if (typeof window === 'undefined') return false;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (!showSplash) return;
    const timer = setTimeout(() => setShowSplash(false), 550);
    return () => clearTimeout(timer);
  }, [showSplash]);

  return (
    <BrowserRouter>
      <ScrollToTop />
      <AnimatePresence>
        {showSplash && (
          <motion.div
            key="whereto-splash"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            aria-label="Loading WhereTo"
            className="fixed inset-0 z-[100] bg-[#071322] flex flex-col items-center justify-center gap-4 pointer-events-none"
          >
            <BrandLogo variant="dark" className="h-12 sm:h-14 w-auto" />
            <div className="w-28 h-0.5 rounded-full bg-white/15 overflow-hidden">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '100%' }}
                transition={{ duration: 0.55, ease: 'easeInOut' }}
                className="w-full h-full bg-gradient-to-r from-sky-400 to-blue-500"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <div className="min-h-screen flex flex-col bg-[#F8FAFC]">
        <Navbar />
        <AnimatedRoutes />
        <Footer />
      </div>
    </BrowserRouter>
  );
}
