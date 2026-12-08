import React from 'react';
import { motion } from 'framer-motion';

export default function MacroBars({
  protein = 0,
  proteinTarget = 140,
  carbs = 0,
  carbsTarget = 260,
  fat = 0,
  fatTarget = 65,
}) {
  const macros = [
    {
      label: 'Protein',
      current: Math.round(protein),
      target: Math.round(proteinTarget),
      barColor: 'bg-accent',
      badgeColor: 'text-accent-light',
      unit: 'g',
    },
    {
      label: 'Carbohydrates',
      current: Math.round(carbs),
      target: Math.round(carbsTarget),
      barColor: 'bg-amber-400',
      badgeColor: 'text-amber-300',
      unit: 'g',
    },
    {
      label: 'Healthy Fats',
      current: Math.round(fat),
      target: Math.round(fatTarget),
      barColor: 'bg-emerald-400',
      badgeColor: 'text-emerald-300',
      unit: 'g',
    },
  ];

  return (
    <div className="space-y-4">
      {macros.map((m, idx) => {
        const pct = Math.min(
          Math.round((m.current / Math.max(1, m.target)) * 100),
          100
        );
        return (
          <div key={m.label} className="space-y-1.5">
            <div className="flex items-center justify-between text-xs sm:text-sm">
              <span className="font-semibold text-white">{m.label}</span>
              <span className="text-text-muted">
                <strong className={m.badgeColor}>
                  {m.current}
                  {m.unit}
                </strong>{' '}
                / {m.target}
                {m.unit} ({pct}%)
              </span>
            </div>
            <div className="h-2.5 w-full rounded-full bg-bg-elevated overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${pct}%` }}
                transition={{ duration: 0.75, delay: idx * 0.1, ease: 'easeOut' }}
                className={`h-full rounded-full ${m.barColor}`}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
