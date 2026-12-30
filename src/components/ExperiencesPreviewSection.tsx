import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Compass } from 'lucide-react';
import { EXPERIENCES } from '../data/experiences';

export function ExperiencesPreviewSection() {
  return (
    <section id="experiences" className="py-24 bg-[#F8FAFC] border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
        >
          <div>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200 text-[#0B192C] text-[11px] font-bold uppercase tracking-[0.14em] mb-3">
              <Compass className="w-3.5 h-3.5 text-[#2563EB]" />
              Curated Mobility &amp; Travel Styles
            </span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-[#0B192C] leading-tight">
              Travel by <span className="font-serif italic font-semibold text-[#2563EB]">experience.</span>
            </h2>
          </div>

          <Link
            to="/experiences"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0B192C] text-white text-xs font-semibold hover:bg-[#2563EB] transition self-start md:self-auto"
          >
            Explore All 8 Experiences
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {EXPERIENCES.map((exp, idx) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
            >
              <Link
                to={`/experiences?category=${exp.slug}`}
                className="group relative rounded-3xl overflow-hidden bg-[#0B192C] h-80 flex flex-col justify-end p-6 border border-slate-200/80 shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
              >
                <img
                  src={exp.image}
                  alt={exp.title}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#071322]/95 via-[#071322]/35 to-transparent" />

                <div className="relative z-10 text-white">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-sky-300">
                    {exp.typicalDuration} • From ${exp.startingPriceUsd.toLocaleString()}
                  </span>
                  <h3 className="text-xl font-extrabold mt-1">{exp.title}</h3>
                  <p className="text-xs text-slate-200/90 mt-1.5 line-clamp-2 leading-relaxed">
                    {exp.description}
                  </p>
                  <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-white group-hover:text-sky-300 transition">
                    Explore Category
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
