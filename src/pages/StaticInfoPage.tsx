import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

interface StaticInfoPageProps {
  badge: string;
  title: string;
  accentWord: string;
  paragraphs: string[];
}

export function StaticInfoPage({
  badge,
  title,
  accentWord,
  paragraphs,
}: StaticInfoPageProps) {
  return (
    <div className="min-h-screen bg-[#F7F9FC] pt-32 pb-24 px-6">
      <div className="max-w-3xl mx-auto bg-white rounded-3xl p-8 sm:p-12 border border-slate-200/80 shadow-sm">
        <span className="inline-block px-3 py-1 rounded-full bg-sky-100 text-brand-teal text-xs font-bold uppercase tracking-wider mb-3">
          {badge}
        </span>
        <h1 className="text-4xl font-extrabold text-slate-900">
          {title} <span className="font-serif italic text-brand-orange">{accentWord}</span>
        </h1>
        <div className="mt-6 space-y-4 text-slate-600 text-sm sm:text-base leading-relaxed">
          {paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <div className="mt-8 pt-6 border-t border-slate-100 flex flex-wrap gap-3">
          <Link
            to="/destinations"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-brand-teal text-white text-xs font-bold hover:bg-brand-orange transition"
          >
            Explore Destinations
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <Link
            to="/booking"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-slate-100 text-slate-800 text-xs font-bold hover:bg-slate-200 transition"
          >
            Submit an Enquiry
          </Link>
        </div>
      </div>
    </div>
  );
}
