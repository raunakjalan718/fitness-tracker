import React from 'react';
import { motion } from 'framer-motion';
import { Activity, Utensils, TrendingUp } from 'lucide-react';

const APP_FEATURES = [
  {
    icon: Activity,
    title: 'Daily Sport & Position Log',
    description:
      'Pick from 15 sports with position-specific roles, duration sliders, and intensity levels to calculate MET-accurate calorie expenditure.',
  },
  {
    icon: Utensils,
    title: 'Calorie & Diet Suggestions',
    description:
      'Instant client-side BMR, TDEE, protein, carb/fat splits, hydration goals, and tailored Veg/Non-veg/Vegan meal plans.',
  },
  {
    icon: TrendingUp,
    title: 'Interactive Progress Charts',
    description:
      'Track 30-day calorie balance, weekly workout minutes, weight trends, sport distribution, streaks, and your 0–100 Fitness Score.',
  },
];

export default function FeaturesStrip() {
  return (
    <section id="project" className="bg-bg-base py-20 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <p className="text-xs sm:text-sm font-semibold text-accent mb-2">
            Inside The Tracker
          </p>
          <h2 className="font-heading font-extrabold text-[clamp(1.6rem,3.6vw,2.5rem)] uppercase tracking-tight text-white">
            BUILT FOR <span className="text-accent">EVERYDAY</span> ATHLETES
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {APP_FEATURES.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <motion.div
                key={feat.title}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.1 }}
                className="rounded-3xl bg-bg-surface border border-white/10 hover:border-accent/40 p-7 transition-all duration-300 hover:-translate-y-1.5 group"
              >
                <div className="w-12 h-12 rounded-2xl bg-accent/15 border border-accent/30 flex items-center justify-center text-accent mb-5 group-hover:bg-accent group-hover:text-white transition-colors">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-heading text-lg font-extrabold uppercase text-white mb-2.5">
                  {feat.title}
                </h3>
                <p className="text-sm text-text-muted leading-relaxed">
                  {feat.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
