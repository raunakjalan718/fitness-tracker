import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const FAQS = [
  {
    question: 'How does Vyro Athletics calculate my daily calorie and macro suggestions?',
    answer:
      'Vyro Athletics uses the Mifflin-St Jeor equation for your Basal Metabolic Rate (BMR), scales it by your activity level to estimate TDEE, and adds MET-calibrated calories burned from your logged sport. Protein, carbs, and fats adapt to your goal and whether you trained in an endurance or strength discipline.',
  },
  {
    question: 'Do I need a paid account or external API to run this app?',
    answer:
      'No! All calculations run locally in your browser in pure JavaScript. Authentication and data storage use Supabase free tier—or run automatically in Demo Mode with localStorage if no Supabase keys are configured.',
  },
  {
    question: 'What sports and positions are supported?',
    answer:
      'You can log 15 sports including Football, Cricket, Basketball, Badminton, Tennis, Volleyball, Swimming, Running, Cycling, Hockey, Kabaddi, Gym/Weight Training, Yoga, Athletics, and Table Tennis—each with dynamic sport-specific positions and roles.',
  },
  {
    question: 'Can I track vegetarian or vegan Indian meal plans?',
    answer:
      'Yes. Set your diet preference (Veg, Non-veg, Vegan, or Eggetarian) in onboarding or your Profile page. The meal planner automatically suggests balanced Indian & athlete-friendly meals such as paneer, dal, chilla, soya chunks, eggs, or grilled chicken.',
  },
  {
    question: 'How is the 0–100 Fitness Score computed?',
    answer:
      'Your Fitness Score combines 7-day workout consistency (30 pts), daily calorie adherence (25 pts), protein target adherence (20 pts), hydration intake (15 pts), and sleep quality (10 pts).',
  },
];

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="bg-[#111317] py-20 sm:py-24 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <p className="text-xs sm:text-sm font-semibold text-accent mb-2">FAQ</p>
          <h2 className="font-heading font-extrabold text-[clamp(1.6rem,3.6vw,2.5rem)] uppercase tracking-tight text-white">
            FREQUENTLY ASKED <span className="text-accent">QUESTIONS</span>
          </h2>
        </motion.div>

        <div className="space-y-3.5">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.question}
                className={`rounded-2xl border transition-colors ${
                  isOpen
                    ? 'bg-bg-surface border-accent/35'
                    : 'bg-bg-surface/70 border-white/10 hover:border-white/20'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 p-5 text-left"
                >
                  <span className="font-semibold text-white text-sm sm:text-base">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-accent shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22 }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 pb-5 text-sm text-text-muted leading-relaxed">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
