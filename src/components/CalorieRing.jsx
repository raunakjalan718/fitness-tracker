import React from 'react';
import { motion } from 'framer-motion';

export default function CalorieRing({ consumed = 0, target = 2400, burned = 0 }) {
  const size = 190;
  const strokeWidth = 14;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;

  const ratio = Math.min(consumed / Math.max(1, target), 1.15);
  const clampedRatio = Math.min(ratio, 1);
  const strokeDashoffset = circumference * (1 - clampedRatio);
  const remaining = target - consumed;
  const percent = Math.round((consumed / Math.max(1, target)) * 100);

  return (
    <div className="flex flex-col items-center justify-center">
      <div className="relative w-[190px] h-[190px] flex items-center justify-center">
        <svg width={size} height={size} className="-rotate-90">
          <defs>
            <linearGradient id="fflRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FF6B3D" />
              <stop offset="100%" stopColor="#FF4A1C" />
            </linearGradient>
          </defs>
          {/* Background Track */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="rgba(255,255,255,0.08)"
            strokeWidth={strokeWidth}
          />
          {/* Animated Progress Arc */}
          <motion.circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="url(#fflRingGrad)"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
          />
        </svg>

        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-text-muted">
            Consumed
          </span>
          <span className="font-heading font-black text-3xl text-white leading-tight">
            {consumed.toLocaleString()}
          </span>
          <span className="text-xs text-accent-light font-semibold">
            of {target.toLocaleString()} kcal ({percent}%)
          </span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 w-full mt-4">
        <div className="rounded-xl bg-bg-elevated p-3 text-center border border-white/5">
          <p className="text-[11px] text-text-muted">Remaining</p>
          <p className="font-heading font-bold text-sm text-white mt-0.5">
            {remaining >= 0 ? `${remaining} kcal` : `+${Math.abs(remaining)} over`}
          </p>
        </div>
        <div className="rounded-xl bg-bg-elevated p-3 text-center border border-white/5">
          <p className="text-[11px] text-text-muted">Workout Burn</p>
          <p className="font-heading font-bold text-sm text-accent mt-0.5">
            {burned} kcal
          </p>
        </div>
      </div>
    </div>
  );
}
