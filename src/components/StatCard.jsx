import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function StatCard({
  label,
  value,
  suffix = '',
  sublabel,
  icon: Icon,
  highlight = false,
  delay = 0,
}) {
  const numericTarget = Number(value) || 0;
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    let frame = 0;
    const totalFrames = 26;
    const timer = setInterval(() => {
      frame += 1;
      const progress = frame / totalFrames;
      setDisplayValue(Math.round(numericTarget * progress));
      if (frame >= totalFrames) {
        setDisplayValue(numericTarget);
        clearInterval(timer);
      }
    }, 20);
    return () => clearInterval(timer);
  }, [numericTarget]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay }}
      className={`rounded-2xl p-3.5 sm:p-5 border transition-all duration-200 hover:-translate-y-0.5 ${
        highlight
          ? 'bg-gradient-to-br from-accent/20 via-bg-surface to-bg-surface border-accent/40 shadow-accent-soft'
          : 'bg-bg-surface border-white/10 hover:border-white/20'
      }`}
    >
      <div className="flex items-center justify-between gap-2 mb-2.5 sm:mb-3">
        <span className="text-[11px] sm:text-xs font-medium text-text-muted truncate">
          {label}
        </span>
        {Icon && (
          <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-accent/15 text-accent flex items-center justify-center shrink-0">
            <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </span>
        )}
      </div>

      <div className="font-heading font-extrabold text-xl sm:text-2xl xl:text-3xl text-white tracking-tight">
        {displayValue.toLocaleString()}
        {suffix && (
          <span className="text-accent text-xs sm:text-base ml-0.5">{suffix}</span>
        )}
      </div>

      {sublabel && (
        <p className="text-[11px] sm:text-xs text-text-muted mt-1 truncate">
          {sublabel}
        </p>
      )}
    </motion.div>
  );
}
