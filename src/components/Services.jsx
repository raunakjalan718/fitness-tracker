import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import ImageWithFallback from './ImageWithFallback';

const MODULES = [
  {
    title: 'Sport & Position Log',
    tag: '15 Disciplines + METs',
    image:
      'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?auto=format&fit=crop&w=800&q=80',
    featured: true,
  },
  {
    title: 'Smart Diet Planner',
    tag: 'Calories & Macros',
    image:
      'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=800&q=80',
    featured: false,
  },
  {
    title: 'Hydration & Sleep',
    tag: 'Daily Recovery Logs',
    image:
      'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=800&q=80',
    featured: false,
  },
  {
    title: '30-Day Analytics',
    tag: 'Interactive Charts',
    image:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
    featured: false,
  },
  {
    title: 'BMI & Weight Goals',
    tag: 'Body Composition',
    image:
      'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=800&q=80',
    featured: false,
  },
  {
    title: 'Fitness Score Index',
    tag: '0–100 Health Rating',
    image:
      'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=800&q=80',
    featured: false,
  },
];

export default function Services() {
  const trackRef = useRef(null);

  const scrollByAmount = (direction) => {
    if (!trackRef.current) return;
    const distance = direction === 'left' ? -340 : 340;
    trackRef.current.scrollBy({ left: distance, behavior: 'smooth' });
  };

  return (
    <section
      id="services"
      className="bg-bg-base py-20 sm:py-24 px-4 sm:px-6 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-xs sm:text-sm font-semibold text-accent mb-2.5">
            Core Modules
          </p>
          <h2 className="font-heading font-extrabold text-[clamp(1.65rem,3.8vw,2.75rem)] uppercase tracking-tight text-white leading-tight max-w-4xl mb-5">
            TRACK EVERY METRIC:{' '}
            <span className="text-accent">SMART HEALTH MODULES</span>{' '}
            TAILORED FOR YOU
          </h2>

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
            <p className="text-sm sm:text-base text-text-muted max-w-xl leading-relaxed">
              Vyro Athletics combines sport-specific energy tracking with automated meal
              and macro planning. Every module works together inside your
              browser to turn daily logs into clear, measurable progress.
            </p>

            {/* Carousel Controls */}
            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => scrollByAmount('left')}
                aria-label="Scroll modules left"
                className="w-11 h-11 rounded-full bg-bg-elevated hover:bg-white/15 border border-white/10 text-text-muted hover:text-white flex items-center justify-center transition-all active:scale-95"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollByAmount('right')}
                aria-label="Scroll modules right"
                className="w-11 h-11 rounded-full bg-accent hover:bg-accent-light text-white flex items-center justify-center shadow-accent-soft transition-all hover:scale-105 active:scale-95"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </motion.div>

        {/* Horizontally Scrollable Snap Carousel */}
        <div
          ref={trackRef}
          className="flex gap-5 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-4 cursor-grab active:cursor-grabbing"
        >
          {MODULES.map((mod, idx) => (
            <motion.div
              key={mod.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="snap-start shrink-0 w-[78vw] max-w-[300px] sm:w-[300px] md:w-[320px]"
            >
              <Link
                to="/signup"
                className="group relative block h-[255px] sm:h-[300px] rounded-3xl overflow-hidden bg-bg-surface border border-white/10 hover:border-accent/40 transition-all duration-300 hover:-translate-y-1.5"
              >
                <ImageWithFallback
                  src={mod.image}
                  alt={mod.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />

                <div className="absolute bottom-0 inset-x-0 p-5 flex items-end justify-between gap-3">
                  <div>
                    <span className="text-[11px] uppercase tracking-wider font-semibold text-accent-light block mb-0.5">
                      {mod.tag}
                    </span>
                    <h3 className="text-lg font-semibold text-white">
                      {mod.title}
                    </h3>
                  </div>

                  <span
                    className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${
                      mod.featured
                        ? 'bg-accent text-white shadow-accent-soft group-hover:scale-110'
                        : 'bg-white/15 backdrop-blur-md text-white group-hover:bg-accent group-hover:scale-110'
                    }`}
                  >
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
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
