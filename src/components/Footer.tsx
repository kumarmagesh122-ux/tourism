import { Link } from 'react-router-dom';
import { Globe, Instagram, Youtube, Twitter, Mail } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

export function Footer() {
  return (
    <footer className="bg-[#081424] text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" aria-label="WhereTo Home" className="inline-flex items-center">
              <BrandLogo variant="dark" className="h-10 sm:h-11 w-auto" />
            </Link>
            <p className="text-slate-300/80 text-sm leading-relaxed max-w-sm">
              India&apos;s unified multi-modal mobility and destination platform—connecting aviation
              hubs, Indian Railways express corridors, and luxury highway coaches across 12 iconic
              retreats.
            </p>
            <div className="flex items-center gap-2 text-[11px] font-semibold text-slate-400">
              <span>Bengaluru</span>
              <span>•</span>
              <span>Mumbai</span>
              <span>•</span>
              <span>New Delhi</span>
            </div>
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Whereto on Instagram"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-brand-orange flex items-center justify-center transition"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Whereto on YouTube"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-brand-orange flex items-center justify-center transition"
              >
                <Youtube className="w-4 h-4" />
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Whereto on X"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-brand-orange flex items-center justify-center transition"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <Link
                to="/contact"
                aria-label="Contact Whereto"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-brand-orange flex items-center justify-center transition"
              >
                <Mail className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Explore */}
          <div>
            <h3 className="font-bold text-sm uppercase tracking-wider text-sky-200 mb-4">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm text-sky-100/75">
              <li>
                <Link to="/destinations" className="hover:text-brand-orange transition">
                  Explore Destinations
                </Link>
              </li>
              <li>
                <Link to="/experiences" className="hover:text-brand-orange transition">
                  Travel Experiences
                </Link>
              </li>
              <li>
                <Link to="/planner" className="hover:text-brand-orange transition">
                  Trip Planner
                </Link>
              </li>
              <li>
                <Link to="/#guide" className="hover:text-brand-orange transition">
                  Travel Guides
                </Link>
              </li>
              <li>
                <Link to="/booking" className="hover:text-brand-orange transition">
                  Booking &amp; Enquiries
                </Link>
              </li>
            </ul>
          </div>

          {/* Featured Stops */}
          <div>
            <h3 className="font-bold text-sm uppercase tracking-wider text-sky-200 mb-4">
              Top Destinations
            </h3>
            <ul className="space-y-2.5 text-sm text-sky-100/75">
              <li>
                <Link to="/destinations/bali" className="hover:text-brand-orange transition">
                  Bali, Indonesia
                </Link>
              </li>
              <li>
                <Link to="/destinations/tokyo" className="hover:text-brand-orange transition">
                  Tokyo, Japan
                </Link>
              </li>
              <li>
                <Link to="/destinations/paris" className="hover:text-brand-orange transition">
                  Paris, France
                </Link>
              </li>
              <li>
                <Link to="/destinations/switzerland" className="hover:text-brand-orange transition">
                  Swiss Alps, Switzerland
                </Link>
              </li>
              <li>
                <Link to="/destinations/kerala" className="hover:text-brand-orange transition">
                  Kerala Backwaters, India
                </Link>
              </li>
            </ul>
          </div>

          {/* Company & Legal */}
          <div>
            <h3 className="font-bold text-sm uppercase tracking-wider text-sky-200 mb-4">
              Company
            </h3>
            <ul className="space-y-2.5 text-sm text-sky-100/75">
              <li>
                <Link to="/about" className="hover:text-brand-orange transition">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-brand-orange transition">
                  Contact
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="hover:text-brand-orange transition">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-brand-orange transition">
                  Terms and Conditions
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-sky-100/60">
          <p>© {new Date().getFullYear()} WHERETO Travel Studio. All rights reserved.</p>
          <p className="inline-flex items-center gap-1.5">
            <Globe className="w-3.5 h-3.5 text-brand-orange" />
            Curated global itineraries across 12 iconic destinations.
          </p>
        </div>
      </div>
    </footer>
  );
}
