import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronsRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function CtaBanner() {
  const { user } = useAuth();

  return (
    <section className="bg-bg-base py-16 sm:py-20 px-4 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5 }}
        className="max-w-6xl mx-auto relative rounded-3xl overflow-hidden bg-hero-radial border border-accent/25 p-8 sm:p-14 text-center shadow-2xl"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full bg-accent/20 blur-[100px]"
        />
        <div className="relative z-10 max-w-2xl mx-auto">
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-accent-light mb-3">
            Take Control Today
          </p>
          <h2 className="font-heading font-black text-[clamp(1.75rem,4vw,3rem)] uppercase tracking-tight text-white mb-4">
            Ready to track your <span className="text-accent">daily health?</span>
          </h2>
          <p className="text-sm sm:text-base text-text-muted mb-8">
            Record every sport session, receive tailored calorie and macro
            targets, and watch your health score climb—free in your browser.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              to={user ? '/dashboard' : '/signup'}
              className="inline-flex items-center gap-2 rounded-full bg-accent hover:bg-accent-light px-8 py-3.5 text-base font-bold text-white shadow-accent-glow transition-all hover:scale-[1.04] active:scale-[0.97]"
            >
              <span>{user ? 'Go to Dashboard' : 'Start Free Account'}</span>
              <ChevronsRight className="w-5 h-5" />
            </Link>
            {!user && (
              <Link
                to="/login"
                className="inline-flex items-center justify-center rounded-full border border-white/20 hover:border-accent px-7 py-3.5 text-sm font-semibold text-white hover:bg-white/5 transition-all"
              >
                Try Demo Account
              </Link>
            )}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
