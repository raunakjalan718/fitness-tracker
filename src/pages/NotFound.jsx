import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Zap, Home, LayoutDashboard } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function NotFound() {
  const { user } = useAuth();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-bg-base bg-hero-radial flex items-center justify-center p-6 text-center"
    >
      <div className="max-w-md">
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          className="w-16 h-16 rounded-2xl bg-accent/20 border border-accent/40 flex items-center justify-center mx-auto mb-6 shadow-accent-glow"
        >
          <Zap className="w-8 h-8 text-accent fill-accent" />
        </motion.div>

        <h1 className="font-heading font-black text-7xl sm:text-8xl text-white tracking-tighter mb-2">
          4<span className="text-accent">0</span>4
        </h1>
        <h2 className="font-heading font-bold text-xl uppercase text-white mb-3">
          Off Track! Page Not Found
        </h2>
        <p className="text-sm text-text-muted mb-8">
          Looks like you ran past the boundary line. Head back to the arena and
          keep pushing your limits.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full bg-accent hover:bg-accent-light px-6 py-3 text-sm font-bold text-white shadow-accent-soft transition-all"
          >
            <Home className="w-4 h-4" />
            Back Home
          </Link>
          {user && (
            <Link
              to="/dashboard"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 hover:border-accent px-6 py-3 text-sm font-semibold text-white transition-all"
            >
              <LayoutDashboard className="w-4 h-4" />
              Dashboard
            </Link>
          )}
        </div>
      </div>
    </motion.div>
  );
}
