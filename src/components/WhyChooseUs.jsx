import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import ImageWithFallback from './ImageWithFallback';

const REASONS = [
  {
    accentWord: 'Science-Backed',
    restTitle: 'Calorie Engine',
    description:
      'Computes your Basal Metabolic Rate via the Mifflin-St Jeor equation, applies your activity multiplier, and adds MET-accurate calories burned from your exact sport, position, and intensity.',
  },
  {
    accentWord: 'Sport-Aware',
    restTitle: 'Macro Targets',
    description:
      'Automatically balances protein, carbohydrates, and healthy fats based on your athletic goal and training style—prioritizing higher glycogen carbs for endurance days and muscle-repair protein for strength sessions.',
  },
  {
    accentWord: 'Personalised',
    restTitle: 'Diet Plans',
    description:
      'Generates tailored Breakfast, Lunch, Pre/Post-Workout, and Dinner suggestions featuring Indian & global foods matched to your Veg, Non-veg, Eggetarian, or Vegan preference.',
  },
  {
    accentWord: 'Instant',
    restTitle: 'Progress Tracking',
    description:
      'Monitor 30-day calorie intake vs burn, weekly workout minutes, body weight trajectory, hydration, sleep quality, streaks, and your unified 0–100 Fitness Score.',
  },
];

export default function WhyChooseUs() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="bg-[#111317] py-20 sm:py-24 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <p className="text-xs sm:text-sm font-semibold text-accent mb-2.5">
            Why Vyro Athletics
          </p>
          <h2 className="font-heading font-extrabold text-[clamp(1.65rem,3.8vw,2.75rem)] uppercase tracking-tight text-white leading-tight max-w-3xl">
            WHY CHOOSE US FOR YOUR{' '}
            <span className="text-accent">HEALTH</span> JOURNEY?
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Athlete Image */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5"
          >
            <div className="relative h-[260px] sm:h-[380px] lg:h-full lg:min-h-[400px] rounded-3xl overflow-hidden border border-white/10 bg-bg-surface">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=900&q=80"
                alt="Focused athlete tracking health and daily recovery"
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
            </div>
          </motion.div>

          {/* Right Accordion */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7 flex flex-col gap-4 justify-center"
          >
            {REASONS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={item.accentWord}
                  className={`rounded-2xl border transition-colors duration-200 ${
                    isOpen
                      ? 'bg-bg-surface border-accent/35'
                      : 'bg-bg-surface/75 border-white/5 hover:border-white/15'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 p-5 sm:p-6 text-left"
                  >
                    <span className="text-lg sm:text-xl font-semibold text-white">
                      <span className="text-accent">{item.accentWord}</span>{' '}
                      {item.restTitle}
                    </span>
                    <span
                      className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 ${
                        isOpen ? 'text-accent rotate-0' : 'text-text-muted'
                      }`}
                    >
                      {isOpen ? (
                        <ArrowUpRight className="w-5 h-5" />
                      ) : (
                        <ArrowDownRight className="w-5 h-5" />
                      )}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <p className="px-5 sm:px-6 pb-6 text-sm sm:text-base text-text-muted leading-relaxed">
                          {item.description}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
