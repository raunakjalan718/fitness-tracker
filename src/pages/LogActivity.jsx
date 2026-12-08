import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Activity,
  Utensils,
  Droplets,
  Moon,
  Sparkles,
  Flame,
  Plus,
  Minus,
  CheckCircle2,
} from 'lucide-react';
import AppShell from '../components/AppShell';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { SPORTS_LIST, INTENSITY_LEVELS, getSportByName } from '../data/sports';
import { QUICK_ADD_FOODS } from '../data/foods';
import { generateDailySuggestions } from '../utils/fitness';
import { formatDateISO } from '../utils/helpers';
import { addActivityLog, saveDietLog } from '../services/dataService';

export default function LogActivity() {
  const { user, profile } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const defaultSport = profile?.primary_sport || 'Football';
  const defaultPos =
    profile?.position || getSportByName(defaultSport).positions[0];

  // Activity fields
  const [logDate, setLogDate] = useState(formatDateISO());
  const [sport, setSport] = useState(defaultSport);
  const [position, setPosition] = useState(defaultPos);
  const [durationMin, setDurationMin] = useState(60);
  const [intensity, setIntensity] = useState('High');
  const [notes, setNotes] = useState('');

  // Diet fields
  const [breakfastKcal, setBreakfastKcal] = useState(420);
  const [lunchKcal, setLunchKcal] = useState(680);
  const [snacksKcal, setSnacksKcal] = useState(260);
  const [dinnerKcal, setDinnerKcal] = useState(550);
  const [proteinG, setProteinG] = useState(115);
  const [carbsG, setCarbsG] = useState(220);
  const [fatG, setFatG] = useState(58);
  const [waterGlasses, setWaterGlasses] = useState(9);
  const [sleepHours, setSleepHours] = useState(7.5);

  const [saving, setSaving] = useState(false);

  const selectedSportObj = getSportByName(sport);

  const handleSportChange = (newSport) => {
    setSport(newSport);
    const firstPos = getSportByName(newSport).positions[0] || '';
    setPosition(firstPos);
  };

  const handleQuickAddFood = (food) => {
    if (food.meal === 'Breakfast') {
      setBreakfastKcal((v) => Number(v) + food.calories);
    } else if (food.meal === 'Lunch') {
      setLunchKcal((v) => Number(v) + food.calories);
    } else if (food.meal === 'Dinner') {
      setDinnerKcal((v) => Number(v) + food.calories);
    } else {
      setSnacksKcal((v) => Number(v) + food.calories);
    }
    setProteinG((v) => Number(v) + food.protein);
    setCarbsG((v) => Number(v) + food.carbs);
    setFatG((v) => Number(v) + food.fat);
    showToast(`Added ${food.name} (+${food.calories} kcal, +${food.protein}g P)`, 'info', 2200);
  };

  const totalCaloriesConsumed =
    Number(breakfastKcal || 0) +
    Number(lunchKcal || 0) +
    Number(snacksKcal || 0) +
    Number(dinnerKcal || 0);

  // Live Smart Suggestion Side Panel computed in real time
  const liveSuggestion = useMemo(() => {
    return generateDailySuggestions({
      profile: profile || {},
      liveWorkout: {
        sport,
        position,
        duration_min: Number(durationMin),
        intensity,
      },
    });
  }, [profile, sport, position, durationMin, intensity]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user?.id) return;
    if (Number(durationMin) < 5) {
      showToast('Workout duration must be at least 5 minutes.', 'error');
      return;
    }

    setSaving(true);
    try {
      await addActivityLog(user.id, {
        log_date: logDate,
        sport,
        position,
        duration_min: Number(durationMin),
        intensity,
        calories_burned: liveSuggestion.caloriesBurned,
        notes: notes.trim(),
      });

      await saveDietLog(user.id, {
        log_date: logDate,
        breakfast_kcal: Number(breakfastKcal || 0),
        lunch_kcal: Number(lunchKcal || 0),
        snacks_kcal: Number(snacksKcal || 0),
        dinner_kcal: Number(dinnerKcal || 0),
        calories_total: totalCaloriesConsumed,
        protein_g: Number(proteinG || 0),
        carbs_g: Number(carbsG || 0),
        fat_g: Number(fatG || 0),
        water_glasses: Number(waterGlasses || 0),
        sleep_hours: Number(sleepHours || 7.5),
      });

      showToast(
        `Saved ${sport} (${liveSuggestion.caloriesBurned} kcal burned) & daily nutrition!`,
        'success'
      );
      navigate('/dashboard');
    } catch (err) {
      showToast(err.message || 'Failed to save logs', 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <AppShell>
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
      >
        <div className="mb-5 sm:mb-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-accent mb-1">
            Daily Logger
          </p>
          <h1 className="font-heading font-black text-2xl sm:text-3xl uppercase tracking-tight text-white">
            Today’s <span className="text-accent">Activity &amp; Diet</span>
          </h1>
          <p className="text-sm text-text-muted mt-1">
            Record your sport session and meals—watch smart calorie &amp; macro
            suggestions adapt live.
          </p>

          {/* Compact Live Summary Strip on Mobile/Tablet */}
          <div className="lg:hidden mt-4 rounded-2xl bg-gradient-to-r from-[#23130c] to-bg-surface border border-accent/35 p-3.5 grid grid-cols-3 gap-2 text-center">
            <div>
              <p className="text-[10px] uppercase tracking-wider text-text-muted">
                Est. Burn
              </p>
              <p className="font-heading font-extrabold text-base text-accent">
                {liveSuggestion.caloriesBurned} kcal
              </p>
            </div>
            <div className="border-x border-white/10">
              <p className="text-[10px] uppercase tracking-wider text-text-muted">
                Daily Target
              </p>
              <p className="font-heading font-extrabold text-base text-white">
                {liveSuggestion.targetCalories} kcal
              </p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-wider text-text-muted">
                Protein Goal
              </p>
              <p className="font-heading font-extrabold text-base text-accent-light">
                {liveSuggestion.proteinTarget}g
              </p>
            </div>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
        >
          {/* Left Form Sections */}
          <div className="lg:col-span-7 xl:col-span-8 space-y-6">
            {/* A) SPORT / ACTIVITY */}
            <section className="rounded-3xl bg-bg-surface border border-white/10 p-4 sm:p-6 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-xl bg-accent/15 text-accent flex items-center justify-center shrink-0">
                    <Activity className="w-5 h-5" />
                  </span>
                  <div>
                    <h2 className="font-heading text-sm sm:text-base font-extrabold uppercase text-white">
                      A. Sport &amp; Training Session
                    </h2>
                    <p className="text-xs text-text-muted">
                      Select sport, position, duration, and effort intensity
                    </p>
                  </div>
                </div>

                <input
                  type="date"
                  value={logDate}
                  max={formatDateISO()}
                  onChange={(e) => setLogDate(e.target.value)}
                  aria-label="Log date"
                  className="w-full sm:w-auto min-h-[44px] rounded-xl bg-bg-elevated border border-white/10 focus:border-accent px-3 text-base sm:text-sm text-white outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="log-sport"
                    className="block text-xs font-semibold uppercase tracking-wider text-text-muted mb-1.5"
                  >
                    Sport / Discipline
                  </label>
                  <select
                    id="log-sport"
                    value={sport}
                    onChange={(e) => handleSportChange(e.target.value)}
                    className="w-full min-h-[46px] rounded-xl bg-bg-elevated border border-white/10 focus:border-accent px-3.5 text-sm text-white outline-none"
                  >
                    {SPORTS_LIST.map((s) => (
                      <option key={s.name} value={s.name}>
                        {s.emoji} {s.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="log-position"
                    className="block text-xs font-semibold uppercase tracking-wider text-text-muted mb-1.5"
                  >
                    Position / Role ({selectedSportObj.emoji})
                  </label>
                  <select
                    id="log-position"
                    value={position}
                    onChange={(e) => setPosition(e.target.value)}
                    className="w-full min-h-[46px] rounded-xl bg-bg-elevated border border-white/10 focus:border-accent px-3.5 text-sm text-white outline-none"
                  >
                    {selectedSportObj.positions.map((pos) => (
                      <option key={pos} value={pos}>
                        {pos}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Duration Slider + Input */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label
                    htmlFor="log-duration-num"
                    className="text-xs font-semibold uppercase tracking-wider text-text-muted"
                  >
                    Duration (Minutes)
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      id="log-duration-num"
                      type="number"
                      min={5}
                      max={300}
                      value={durationMin}
                      onChange={(e) =>
                        setDurationMin(
                          Math.min(300, Math.max(5, Number(e.target.value) || 5))
                        )
                      }
                      className="w-20 min-h-[38px] rounded-lg bg-bg-elevated border border-white/10 focus:border-accent px-2.5 text-center text-sm font-bold text-white outline-none"
                    />
                    <span className="text-xs text-text-muted">min</span>
                  </div>
                </div>
                <input
                  type="range"
                  min={5}
                  max={300}
                  step={5}
                  value={durationMin}
                  onChange={(e) => setDurationMin(Number(e.target.value))}
                  aria-label="Workout duration slider"
                  className="w-full ffl-slider"
                />
                <div className="flex justify-between text-[11px] text-text-muted mt-1">
                  <span>5 min</span>
                  <span>150 min</span>
                  <span>300 min</span>
                </div>
              </div>

              {/* Intensity Segmented Control */}
              <div>
                <span className="block text-xs font-semibold uppercase tracking-wider text-text-muted mb-2">
                  Session Intensity
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {INTENSITY_LEVELS.map((lvl) => {
                    const active = intensity === lvl;
                    return (
                      <button
                        key={lvl}
                        type="button"
                        onClick={() => setIntensity(lvl)}
                        className={`min-h-[44px] rounded-xl text-xs sm:text-sm font-semibold border transition-all ${
                          active
                            ? 'bg-accent border-accent text-white shadow-accent-soft'
                            : 'bg-bg-elevated border-white/10 text-text-muted hover:text-white hover:border-white/25'
                        }`}
                      >
                        {lvl}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label
                  htmlFor="log-notes"
                  className="block text-xs font-semibold uppercase tracking-wider text-text-muted mb-1.5"
                >
                  Session Notes (Optional)
                </label>
                <textarea
                  id="log-notes"
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g., High-tempo 5v5 match, felt strong in second half..."
                  className="w-full rounded-xl bg-bg-elevated border border-white/10 focus:border-accent p-3 text-sm text-white placeholder:text-text-muted/50 outline-none resize-none"
                />
              </div>
            </section>

            {/* B) DIET LOG FOR TODAY */}
            <section className="rounded-3xl bg-bg-surface border border-white/10 p-4 sm:p-6 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-xl bg-accent/15 text-accent flex items-center justify-center shrink-0">
                    <Utensils className="w-5 h-5" />
                  </span>
                  <div>
                    <h2 className="font-heading text-sm sm:text-base font-extrabold uppercase text-white">
                      B. Today’s Diet, Hydration &amp; Sleep
                    </h2>
                    <p className="text-xs text-text-muted">
                      Tap quick-add food chips or enter meal totals directly
                    </p>
                  </div>
                </div>

                <span className="self-start sm:self-auto px-3 py-1.5 rounded-full bg-bg-elevated border border-white/10 text-xs font-bold text-white">
                  Total: <span className="text-accent">{totalCaloriesConsumed}</span> kcal
                </span>
              </div>

              {/* Quick-Add Food Chips */}
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-text-muted mb-2.5">
                  Quick-Add Foods (adds kcal + macros)
                </p>
                <div className="flex flex-wrap gap-2">
                  {QUICK_ADD_FOODS.map((food) => (
                    <button
                      key={food.id}
                      type="button"
                      onClick={() => handleQuickAddFood(food)}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-bg-elevated hover:bg-accent/20 border border-white/10 hover:border-accent/50 text-xs font-medium text-white transition-all active:scale-95"
                    >
                      <Plus className="w-3.5 h-3.5 text-accent" />
                      <span>{food.name}</span>
                      <span className="text-[10px] text-text-muted">
                        ({food.calories})
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Meal Calories Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { label: 'Breakfast (kcal)', val: breakfastKcal, set: setBreakfastKcal },
                  { label: 'Lunch (kcal)', val: lunchKcal, set: setLunchKcal },
                  { label: 'Snacks (kcal)', val: snacksKcal, set: setSnacksKcal },
                  { label: 'Dinner (kcal)', val: dinnerKcal, set: setDinnerKcal },
                ].map((meal) => (
                  <div key={meal.label}>
                    <label className="block text-[11px] font-semibold text-text-muted mb-1">
                      {meal.label}
                    </label>
                    <input
                      type="number"
                      min={0}
                      value={meal.val}
                      onChange={(e) => meal.set(e.target.value)}
                      className="w-full min-h-[44px] rounded-xl bg-bg-elevated border border-white/10 focus:border-accent px-3 text-sm font-semibold text-white outline-none"
                    />
                  </div>
                ))}
              </div>

              {/* Macros Row */}
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-accent-light mb-1">
                    Protein (g)
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={proteinG}
                    onChange={(e) => setProteinG(e.target.value)}
                    className="w-full min-h-[44px] rounded-xl bg-bg-elevated border border-white/10 focus:border-accent px-3 text-sm font-semibold text-white outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-amber-300 mb-1">
                    Carbs (g)
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={carbsG}
                    onChange={(e) => setCarbsG(e.target.value)}
                    className="w-full min-h-[44px] rounded-xl bg-bg-elevated border border-white/10 focus:border-accent px-3 text-sm font-semibold text-white outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-emerald-300 mb-1">
                    Fat (g)
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={fatG}
                    onChange={(e) => setFatG(e.target.value)}
                    className="w-full min-h-[44px] rounded-xl bg-bg-elevated border border-white/10 focus:border-accent px-3 text-sm font-semibold text-white outline-none"
                  />
                </div>
              </div>

              {/* Water & Sleep */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="rounded-2xl bg-bg-elevated p-4 border border-white/5 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <Droplets className="w-5 h-5 text-sky-400" />
                    <div>
                      <p className="text-xs font-bold text-white">Water Intake</p>
                      <p className="text-[11px] text-text-muted">250ml glasses</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setWaterGlasses((w) => Math.max(0, w - 1))}
                      aria-label="Decrease water glasses"
                      className="w-10 h-10 rounded-xl bg-bg-surface hover:bg-white/10 border border-white/10 flex items-center justify-center text-white"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-8 text-center font-heading font-bold text-base text-white">
                      {waterGlasses}
                    </span>
                    <button
                      type="button"
                      onClick={() => setWaterGlasses((w) => w + 1)}
                      aria-label="Increase water glasses"
                      className="w-10 h-10 rounded-xl bg-accent hover:bg-accent-light flex items-center justify-center text-white"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="rounded-2xl bg-bg-elevated p-4 border border-white/5 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <Moon className="w-5 h-5 text-indigo-400" />
                    <div>
                      <p className="text-xs font-bold text-white">Sleep Hours</p>
                      <p className="text-[11px] text-text-muted">Recovery target: 7–9h</p>
                    </div>
                  </div>
                  <input
                    type="number"
                    step="0.5"
                    min={0}
                    max={16}
                    value={sleepHours}
                    onChange={(e) => setSleepHours(e.target.value)}
                    aria-label="Sleep hours"
                    className="w-20 min-h-[42px] rounded-xl bg-bg-surface border border-white/10 focus:border-accent px-2.5 text-center font-bold text-sm text-white outline-none"
                  />
                </div>
              </div>
            </section>
          </div>

          {/* Right Live Smart Suggestion Panel */}
          <aside className="lg:col-span-5 xl:col-span-4 lg:sticky lg:top-6 space-y-5">
            <div className="rounded-3xl bg-gradient-to-b from-[#23130c] via-bg-surface to-bg-surface border border-accent/35 p-6 shadow-2xl space-y-5">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-accent">
                  <Sparkles className="w-4 h-4" />
                  Live Smart Suggestion
                </span>
                <span className="text-xl">{selectedSportObj.emoji}</span>
              </div>

              {/* Estimated Burn */}
              <div className="rounded-2xl bg-black/30 border border-white/10 p-4 flex items-center justify-between">
                <div>
                  <p className="text-xs text-text-muted">Estimated Burn</p>
                  <p className="font-heading font-black text-3xl text-white">
                    {liveSuggestion.caloriesBurned}
                    <span className="text-sm font-bold text-accent ml-1">kcal</span>
                  </p>
                </div>
                <div className="w-12 h-12 rounded-2xl bg-accent/20 text-accent flex items-center justify-center">
                  <Flame className="w-6 h-6" />
                </div>
              </div>

              {/* Recommended Daily Intake */}
              <div className="space-y-3">
                <p className="text-xs font-bold uppercase tracking-wider text-text-muted">
                  Recommended Intake Today
                </p>
                <div className="grid grid-cols-2 gap-2.5">
                  <div className="rounded-xl bg-bg-elevated p-3 border border-white/5">
                    <p className="text-[11px] text-text-muted">Daily Calories</p>
                    <p className="font-heading font-extrabold text-lg text-white">
                      {liveSuggestion.targetCalories} <span className="text-xs text-accent">kcal</span>
                    </p>
                  </div>
                  <div className="rounded-xl bg-bg-elevated p-3 border border-white/5">
                    <p className="text-[11px] text-text-muted">Protein Target</p>
                    <p className="font-heading font-extrabold text-lg text-accent-light">
                      {liveSuggestion.proteinTarget}g
                    </p>
                  </div>
                  <div className="rounded-xl bg-bg-elevated p-3 border border-white/5">
                    <p className="text-[11px] text-text-muted">Carbs Target</p>
                    <p className="font-heading font-extrabold text-lg text-amber-300">
                      {liveSuggestion.carbsTarget}g
                    </p>
                  </div>
                  <div className="rounded-xl bg-bg-elevated p-3 border border-white/5">
                    <p className="text-[11px] text-text-muted">Fats Target</p>
                    <p className="font-heading font-extrabold text-lg text-emerald-300">
                      {liveSuggestion.fatTarget}g
                    </p>
                  </div>
                </div>

                <div className="rounded-xl bg-bg-elevated p-3 border border-white/5 flex items-center justify-between text-xs">
                  <span className="text-text-muted">Hydration Goal</span>
                  <span className="font-bold text-sky-300">
                    {(liveSuggestion.waterTargetMl / 1000).toFixed(1)}L ({liveSuggestion.waterTargetGlasses} glasses)
                  </span>
                </div>
              </div>

              {/* Sport-Specific Tips */}
              <div className="rounded-2xl bg-bg-elevated/80 border border-white/5 p-4 space-y-2 text-xs text-text-muted">
                <p>
                  <strong className="text-white">Pre-Workout:</strong>{' '}
                  {liveSuggestion.tips.preWorkout}
                </p>
                <p>
                  <strong className="text-white">Post-Workout:</strong>{' '}
                  {liveSuggestion.tips.postWorkout}
                </p>
              </div>

              <button
                type="submit"
                disabled={saving}
                className="w-full min-h-[50px] rounded-full bg-accent hover:bg-accent-light disabled:opacity-60 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-accent-glow transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                {saving ? (
                  <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    <CheckCircle2 className="w-5 h-5" />
                    <span>Save Activity &amp; Diet Log</span>
                  </>
                )}
              </button>
            </div>
          </aside>
        </form>
      </motion.div>
    </AppShell>
  );
}
