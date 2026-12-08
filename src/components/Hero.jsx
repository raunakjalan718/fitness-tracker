import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Play, Plus, Star, ChevronsRight, Sparkles, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Modal from './Modal';
import ImageWithFallback from './ImageWithFallback';

const HERO_CHIPS = [
  '15+ Sports Log',
  'Calorie & Macros',
  'Smart Diet Plans',
  'Hydration & Sleep',
  'BMI & Weight',
  'Progress Charts',
];

const AVATARS = [
  {
    src: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
    alt: 'Tracker User Priya',
  },
  {
    src: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
    alt: 'Tracker User Aarav',
  },
  {
    src: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=150&q=80',
    alt: 'Tracker User Neha',
  },
];

export default function Hero() {
  const { user } = useAuth();
  const [videoOpen, setVideoOpen] = useState(false);
  const [activeChip, setActiveChip] = useState('15+ Sports Log');

  const scrollToModules = (chip) => {
    setActiveChip(chip);
    document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="top"
      className="relative min-h-[88svh] sm:min-h-[92vh] bg-hero-radial pt-24 pb-12 sm:pt-32 sm:pb-20 px-4 sm:px-6 overflow-hidden flex items-center"
    >
      {/* Pulsing ambient orange aura behind the athlete */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[4%] top-[18%] w-[320px] h-[320px] sm:w-[540px] sm:h-[540px] rounded-full bg-accent/25 blur-[120px] animate-pulse-glow"
      />

      {/* Right-aligned Athlete Hero Image */}
      <div className="pointer-events-none absolute inset-y-0 right-0 w-full lg:w-[58%] flex items-end justify-end overflow-hidden">
        <motion.div
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
          className="relative w-full h-full flex items-end justify-end"
        >
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1552674605-db6ffd4facb5?auto=format&fit=crop&w=1200&q=85"
            alt="Runner tracking daily athletic health and performance"
            eager
            className="w-full h-full object-cover object-top lg:object-center opacity-30 sm:opacity-45 lg:opacity-90 animate-float-slow"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B0D10] via-[#1a0d08]/80 lg:via-[#1a0d08]/35 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D10] via-[#0B0D10]/20 to-[#0B0D10]/60" />
        </motion.div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-6xl mx-auto w-full">
        <div className="max-w-2xl">
          {/* Headline with custom lightning-bolt 'O' accent */}
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            aria-label="Track Your Health & Limits"
            className="font-heading font-black text-[clamp(2.15rem,7.2vw,4.5rem)] leading-[1.04] tracking-tight text-white mb-4 sm:mb-5"
          >
            Track Y
            <span
              aria-hidden="true"
              className="inline-flex items-center justify-center align-baseline mx-[0.02em] relative top-[0.06em]"
            >
              <svg
                viewBox="0 0 64 64"
                className="w-[0.76em] h-[0.76em] drop-shadow-[0_0_16px_rgba(255,74,28,0.55)]"
              >
                <circle cx="32" cy="32" r="30" fill="#FFFFFF" />
                <path
                  d="M36 9L17 35h13l-3 20 20-27H34l2-19z"
                  fill="#240f07"
                />
              </svg>
            </span>
            ur
            <br />
            Health &amp; Limits
          </motion.h1>

          {/* Lead Copy */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12 }}
            className="text-base sm:text-lg text-text-muted max-w-lg leading-relaxed mb-8"
          >
            Log daily sports, meals, hydration, and sleep in one smart health
            tracker—get instant calorie, macro, and personalized diet suggestions
            built around your workout.
          </motion.p>

          {/* CTA Buttons Row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.22 }}
            className="flex flex-col sm:flex-row sm:items-center gap-3.5 sm:gap-6 mb-8"
          >
            <Link
              to={user ? '/dashboard' : '/signup'}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-accent hover:bg-accent-light px-7 py-3.5 text-sm sm:text-base font-bold text-white shadow-accent-glow transition-all hover:scale-[1.04] active:scale-[0.97]"
            >
              <span>{user ? 'Open Dashboard' : 'Start Tracking'}</span>
              <ChevronsRight className="w-5 h-5" />
            </Link>

            <button
              type="button"
              onClick={() => setVideoOpen(true)}
              className="w-full sm:w-auto inline-flex items-center justify-center sm:justify-start gap-3 group text-sm sm:text-base font-semibold text-white hover:text-accent-light transition-colors py-1"
            >
              <span className="w-11 h-11 rounded-full bg-accent group-hover:bg-accent-light flex items-center justify-center shadow-accent-soft transition-transform group-hover:scale-110">
                <Play className="w-4 h-4 text-white fill-white ml-0.5" />
              </span>
              <span>Watch App Tour</span>
            </button>
          </motion.div>

          {/* Social Proof Avatar Stack */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.32 }}
            className="mb-10"
          >
            <div className="flex items-center -space-x-2.5 mb-2.5">
              {AVATARS.map((av) => (
                <ImageWithFallback
                  key={av.alt}
                  src={av.src}
                  alt={av.alt}
                  eager
                  className="w-10 h-10 rounded-full object-cover ring-2 ring-[#1a0d08]"
                />
              ))}
              <Link
                to="/login"
                aria-label="Try Demo Account"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-accent border border-white/25 flex items-center justify-center text-white transition-colors"
              >
                <Plus className="w-4 h-4" />
              </Link>
            </div>
            <div className="flex items-center gap-1 mb-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className="w-3.5 h-3.5 text-accent fill-accent"
                />
              ))}
            </div>
            <p className="text-xs font-semibold text-white/90">
              1.7k active trackers
            </p>
          </motion.div>

          {/* Bottom Outlined Health Tracker Chips */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.42 }}
            className="flex flex-wrap gap-2 sm:gap-2.5 max-w-xl"
          >
            {HERO_CHIPS.map((chip) => {
              const isSelected = activeChip === chip;
              return (
                <button
                  key={chip}
                  type="button"
                  onClick={() => scrollToModules(chip)}
                  className={`px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full text-xs sm:text-sm font-medium border transition-all duration-200 active:scale-95 ${
                    isSelected
                      ? 'bg-accent/20 border-accent text-white shadow-accent-soft'
                      : 'bg-[#1a110c]/75 border-[#ff4a1c]/35 text-text-muted hover:bg-accent hover:border-accent hover:text-white'
                  }`}
                >
                  {chip}
                </button>
              );
            })}
          </motion.div>
        </div>
      </div>

      {/* App Tour Modal */}
      <Modal
        isOpen={videoOpen}
        onClose={() => setVideoOpen(false)}
        title="FFL Health Tracker Walkthrough"
        maxWidth="max-w-2xl"
      >
        <div className="space-y-4">
          <div className="relative rounded-2xl overflow-hidden aspect-video bg-bg-base border border-white/10">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?auto=format&fit=crop&w=1200&q=80"
              alt="Athlete tracking daily run and health metrics"
              className="w-full h-full object-cover opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-transparent flex flex-col justify-end p-6">
              <span className="inline-flex items-center gap-1.5 w-fit px-3 py-1 rounded-full bg-accent text-white text-xs font-bold mb-2">
                <Sparkles className="w-3.5 h-3.5" />
                ALL-IN-ONE HEALTH ENGINE
              </span>
              <h4 className="font-heading font-extrabold text-xl text-white uppercase">
                How FFL Tracks Your Daily Health
              </h4>
              <p className="text-sm text-text-muted mt-1">
                Log any of 15 sports, meals, water intake, and sleep—our
                client-side engine computes MET burn, BMR/TDEE, macros, and a
                daily meal plan in real time.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-text-muted">
            {[
              'MET-calibrated burn per sport & role',
              'Personalized Veg/Non-veg meal plans',
              '30-day interactive Recharts trends',
            ].map((point) => (
              <div
                key={point}
                className="flex items-center gap-2 rounded-xl bg-bg-elevated p-3 border border-white/5"
              >
                <CheckCircle2 className="w-4 h-4 text-accent shrink-0" />
                <span className="text-white/90 font-medium">{point}</span>
              </div>
            ))}
          </div>
          <div className="flex justify-end pt-1">
            <Link
              to="/login"
              onClick={() => setVideoOpen(false)}
              className="inline-flex items-center gap-2 rounded-full bg-accent hover:bg-accent-light px-6 py-2.5 text-sm font-bold text-white shadow-accent-soft transition-all"
            >
              Try Demo Account
              <ChevronsRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </Modal>
    </section>
  );
}
