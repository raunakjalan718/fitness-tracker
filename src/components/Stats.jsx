import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Play } from 'lucide-react';
import ImageWithFallback from './ImageWithFallback';
import Modal from './Modal';

const STATS_DATA = [
  { target: 15, suffix: '+', label: 'Tracked Sports' },
  { target: 27, suffix: 'K+', label: 'Health Logs Recorded' },
  { target: 60, suffix: '+', label: 'Sport Roles & Positions' },
  { target: 100, suffix: '%', label: 'Client-Side Privacy' },
];

function AnimatedCounter({ target, suffix }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const duration = 1100;
    const stepTime = 24;
    const steps = Math.ceil(duration / stepTime);
    const increment = target / steps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [isInView, target]);

  return (
    <span ref={ref} className="font-heading font-extrabold text-3xl sm:text-4xl text-white">
      {count}
      <span className="text-accent">{suffix}</span>
    </span>
  );
}

export default function Stats() {
  const [tourOpen, setTourOpen] = useState(false);

  return (
    <section
      id="about"
      className="relative bg-[#111317] py-20 sm:py-24 px-4 sm:px-6 overflow-hidden"
    >
      {/* Subtle watermark lightning bolt */}
      <svg
        aria-hidden="true"
        viewBox="0 0 200 280"
        className="pointer-events-none absolute -right-10 top-6 w-64 sm:w-80 text-white/[0.025]"
        fill="currentColor"
      >
        <path d="M120 0L10 155h75L60 280l130-165h-78L120 0z" />
      </svg>

      <div className="relative z-10 max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-xs sm:text-sm font-semibold text-accent mb-2.5">
            About The App
          </p>
          <h2 className="font-heading font-extrabold text-[clamp(1.75rem,4vw,2.85rem)] uppercase tracking-tight text-white mb-4 leading-tight">
            YOUR <span className="text-accent">HEALTH</span> JOURNEY STARTS HERE
          </h2>
          <p className="text-sm sm:text-base text-text-muted max-w-2xl leading-relaxed mb-10">
            Vyro Athletics turns your daily sport activity, diet,
            hydration, and sleep into clear health intelligence. With
            science-backed formulas and live visual analytics, you can monitor
            every habit and stay aligned with your body goals.
          </p>
        </motion.div>

        {/* 4 Stat Counters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 mb-12"
        >
          {STATS_DATA.map((item) => (
            <div key={item.label} className="space-y-1">
              <AnimatedCounter target={item.target} suffix={item.suffix} />
              <p className="text-xs sm:text-sm text-text-muted font-medium">
                {item.label}
              </p>
            </div>
          ))}
        </motion.div>

        {/* Wide Video-Style Preview Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, delay: 0.15 }}
          className="relative rounded-3xl overflow-hidden border border-white/10 group cursor-pointer shadow-2xl"
          onClick={() => setTourOpen(true)}
          role="button"
          tabIndex={0}
          aria-label="Preview Vyro Athletics workflow"
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') setTourOpen(true);
          }}
        >
          <div className="aspect-[16/9] sm:aspect-[21/10] w-full overflow-hidden">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1400&q=80"
              alt="Athlete measuring daily training and health metrics"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-black/20 flex items-center justify-center">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border border-white/50 bg-black/45 backdrop-blur-md flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:bg-accent group-hover:border-accent group-hover:shadow-accent-glow">
              <Play className="w-6 h-6 sm:w-7 sm:h-7 text-white fill-white ml-1" />
            </div>
          </div>
        </motion.div>
      </div>

      <Modal
        isOpen={tourOpen}
        onClose={() => setTourOpen(false)}
        title="Inside Vyro Health & Nutrition Engine"
        maxWidth="max-w-xl"
      >
        <div className="space-y-4">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=1100&q=80"
            alt="Vyro Athletics health tracking overview"
            className="w-full h-60 object-cover rounded-2xl border border-white/10"
          />
          <p className="text-sm text-text-muted leading-relaxed">
            Whether you play Football, Cricket, Badminton, Swim, or lift
            weights, Vyro logs your session duration and intensity, computes MET
            calories burned, and instantly updates your daily calorie, protein,
            carb, fat, and hydration targets.
          </p>
        </div>
      </Modal>
    </section>
  );
}
