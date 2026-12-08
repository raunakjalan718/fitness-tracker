import React, { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Flame,
  Utensils,
  Beef,
  Clock,
  Zap,
  Award,
  PlusCircle,
  Droplets,
  Trophy,
  ArrowRight,
  Database,
  Sparkles,
  CheckCircle2,
  Lock,
} from 'lucide-react';
import AppShell from '../components/AppShell';
import StatCard from '../components/StatCard';
import CalorieRing from '../components/CalorieRing';
import MacroBars from '../components/MacroBars';
import ChartCards from '../components/ChartCards';
import { DashboardSkeleton } from '../components/Loader';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import {
  getActivityLogs,
  getDietLogs,
  getWeightLogs,
  seedDemoData,
} from '../services/dataService';
import {
  generateDailySuggestions,
  calculateFitnessScore,
  calculateStreak,
  computeBadges,
} from '../utils/fitness';
import {
  formatDateISO,
  formatReadableDate,
  getDailyMotivation,
  getDaysAgoISO,
  getTodayFormatted,
  clamp,
} from '../utils/helpers';
import { getSportByName } from '../data/sports';

const BADGE_ICONS = {
  Flame,
  Beef,
  Droplets,
  Trophy,
  Zap,
};

export default function Dashboard() {
  const { user, profile, isDemoMode, refreshProfile } = useAuth();
  const { showToast } = useToast();

  const [activityLogs, setActivityLogs] = useState([]);
  const [dietLogs, setDietLogs] = useState([]);
  const [weightLogs, setWeightLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [seeding, setSeeding] = useState(false);

  const loadAll = useCallback(async () => {
    if (!user?.id) return;
    setLoading(true);
    try {
      const [acts, diets, weights] = await Promise.all([
        getActivityLogs(user.id),
        getDietLogs(user.id),
        getWeightLogs(user.id),
      ]);
      setActivityLogs(acts);
      setDietLogs(diets);
      setWeightLogs(weights);
    } catch (err) {
      showToast(err.message || 'Failed to load dashboard data', 'error');
    } finally {
      setLoading(false);
    }
  }, [user?.id, showToast]);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  const handleLoadSupabaseDemo = async () => {
    if (!user?.id) return;
    setSeeding(true);
    try {
      await seedDemoData(user.id);
      await refreshProfile();
      await loadAll();
      showToast('30 days of sample fitness data loaded into your account!', 'success');
    } catch (err) {
      showToast(err.message || 'Could not load demo data', 'error');
    } finally {
      setSeeding(false);
    }
  };

  const todayISO = formatDateISO();
  const todayActivities = activityLogs.filter((a) => a.log_date === todayISO);
  const todayDiet = dietLogs.find((d) => d.log_date === todayISO);

  // Run client-side suggestion engine
  const suggestions = generateDailySuggestions({
    profile: profile || {},
    todayActivities,
  });

  const caloriesConsumedToday = Number(todayDiet?.calories_total || 0);
  const proteinToday = Number(todayDiet?.protein_g || 0);
  const carbsToday = Number(todayDiet?.carbs_g || 0);
  const fatToday = Number(todayDiet?.fat_g || 0);
  const streak = calculateStreak(activityLogs);

  const fitnessScoreData = calculateFitnessScore({
    activityLogs,
    dietLogs,
    targetCalories: suggestions.targetCalories,
    proteinTarget: suggestions.proteinTarget,
    waterTargetGlasses: suggestions.waterTargetGlasses,
  });

  const badges = computeBadges({
    activityLogs,
    dietLogs,
    proteinTarget: suggestions.proteinTarget,
  });

  // Weekly workout minutes goal (250 mins/week)
  const last7Dates = new Set(
    Array.from({ length: 7 }, (_, i) => getDaysAgoISO(i))
  );
  const weeklyMinutes = activityLogs
    .filter((a) => last7Dates.has(a.log_date))
    .reduce((sum, a) => sum + Number(a.duration_min || 0), 0);
  const weeklyGoalMin = 250;
  const weeklyPct = Math.round(clamp((weeklyMinutes / weeklyGoalMin) * 100, 0, 100));

  // Weight goal progress
  const startWeight =
    weightLogs.length > 0
      ? Number(weightLogs[0].weight_kg)
      : Number(profile?.weight_kg || 75);
  const currentWeight =
    weightLogs.length > 0
      ? Number(weightLogs[weightLogs.length - 1].weight_kg)
      : Number(profile?.weight_kg || 75);
  const targetWeight = Number(profile?.target_weight_kg || 72);
  const totalDelta = Math.abs(startWeight - targetWeight);
  const coveredDelta = Math.abs(startWeight - currentWeight);
  const weightGoalPct =
    totalDelta < 0.1
      ? 100
      : Math.round(clamp((coveredDelta / totalDelta) * 100, 0, 100));

  const firstName =
    (profile?.full_name || user?.full_name || 'Athlete').split(' ')[0];

  const isEmpty = activityLogs.length === 0 && dietLogs.length === 0;

  return (
    <AppShell>
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
        className="space-y-6"
      >
        {/* Top Greeting Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-accent mb-1">
              {getTodayFormatted()}
            </p>
            <h1 className="font-heading font-black text-2xl sm:text-3xl uppercase tracking-tight text-white">
              Hey, <span className="text-accent">{firstName}</span> 👋
            </h1>
            <p className="text-sm text-text-muted mt-1">{getDailyMotivation()}</p>
          </div>

          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
            {!isDemoMode && (
              <button
                type="button"
                onClick={handleLoadSupabaseDemo}
                disabled={seeding}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-bg-surface hover:bg-bg-elevated border border-white/15 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white transition-all disabled:opacity-60"
              >
                <Database className="w-4 h-4 text-accent" />
                {seeding ? 'Loading Sample Data...' : 'Load demo data into my account'}
              </button>
            )}
            <Link
              to="/log"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-accent hover:bg-accent-light px-6 py-3 text-sm font-bold text-white shadow-accent-soft transition-all hover:scale-[1.03]"
            >
              <PlusCircle className="w-4 h-4" />
              Log Today’s Activity &amp; Diet
            </Link>
          </div>
        </div>

        {loading ? (
          <DashboardSkeleton />
        ) : isEmpty ? (
          /* Empty State for Fresh Accounts */
          <div className="rounded-3xl bg-bg-surface border border-white/10 p-10 text-center max-w-2xl mx-auto my-10">
            <div className="w-16 h-16 rounded-2xl bg-accent/15 border border-accent/30 flex items-center justify-center mx-auto mb-5">
              <Zap className="w-8 h-8 text-accent fill-accent" />
            </div>
            <h2 className="font-heading font-extrabold text-2xl uppercase text-white mb-2">
              Your Arena Awaits
            </h2>
            <p className="text-sm text-text-muted mb-7 max-w-md mx-auto">
              You haven’t logged any workouts or meals yet. Record today’s sport
              session to unlock live calorie, macro, and diet suggestions!
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Link
                to="/log"
                className="inline-flex items-center gap-2 rounded-full bg-accent hover:bg-accent-light px-7 py-3 text-sm font-bold text-white shadow-accent-soft"
              >
                <PlusCircle className="w-4 h-4" />
                Log First Workout
              </Link>
              {!isDemoMode && (
                <button
                  type="button"
                  onClick={handleLoadSupabaseDemo}
                  disabled={seeding}
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 hover:border-accent px-6 py-3 text-sm font-semibold text-white"
                >
                  <Database className="w-4 h-4 text-accent" />
                  {seeding ? 'Seeding...' : 'Load demo data into my account'}
                </button>
              )}
            </div>
          </div>
        ) : (
          <>
            {/* Top 6 Stat Cards */}
            <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3 sm:gap-4">
              <StatCard
                label="Burned Today"
                value={suggestions.caloriesBurned}
                suffix=" kcal"
                sublabel={`${todayActivities.length} session(s) today`}
                icon={Flame}
                delay={0.02}
              />
              <StatCard
                label="Consumed Today"
                value={caloriesConsumedToday}
                suffix=" kcal"
                sublabel={`Target: ${suggestions.targetCalories} kcal`}
                icon={Utensils}
                delay={0.05}
              />
              <StatCard
                label="Protein Today"
                value={Math.round(proteinToday)}
                suffix="g"
                sublabel={`Target: ${suggestions.proteinTarget}g`}
                icon={Beef}
                delay={0.08}
              />
              <StatCard
                label="Minutes Today"
                value={suggestions.totalMinutes}
                suffix="m"
                sublabel={`Weekly: ${weeklyMinutes}m`}
                icon={Clock}
                delay={0.11}
              />
              <StatCard
                label="Active Streak"
                value={streak}
                suffix="d"
                sublabel={streak > 0 ? 'Keep the chain alive!' : 'Log today to start'}
                icon={Zap}
                delay={0.14}
              />
              <StatCard
                label="Fitness Score"
                value={fitnessScoreData.score}
                suffix="/100"
                sublabel="Consistency & Fueling"
                icon={Award}
                highlight
                delay={0.17}
              />
            </div>

            {/* Calorie Ring + Macros + Fitness Score Breakdown */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-4 rounded-3xl bg-bg-surface border border-white/10 p-6 flex flex-col justify-between">
                <div className="mb-3">
                  <h2 className="font-heading text-sm font-extrabold uppercase tracking-wide text-white">
                    Today’s Energy Balance
                  </h2>
                  <p className="text-xs text-text-muted">
                    Dynamic target for {profile?.goal || 'your goal'}
                  </p>
                </div>
                <CalorieRing
                  consumed={caloriesConsumedToday}
                  target={suggestions.targetCalories}
                  burned={suggestions.caloriesBurned}
                />
              </div>

              <div className="lg:col-span-8 rounded-3xl bg-bg-surface border border-white/10 p-6 flex flex-col justify-between gap-6">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <div>
                      <h2 className="font-heading text-sm font-extrabold uppercase tracking-wide text-white">
                        Macronutrient Targets
                      </h2>
                      <p className="text-xs text-text-muted">
                        Calibrated for {suggestions.sportCategory} training ({suggestions.sportName})
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-bg-elevated border border-white/10 text-xs font-semibold text-sky-300">
                      <Droplets className="w-3.5 h-3.5" />
                      Water Goal: {(suggestions.waterTargetMl / 1000).toFixed(1)}L ({suggestions.waterTargetGlasses} glasses)
                    </span>
                  </div>

                  <MacroBars
                    protein={proteinToday}
                    proteinTarget={suggestions.proteinTarget}
                    carbs={carbsToday}
                    carbsTarget={suggestions.carbsTarget}
                    fat={fatToday}
                    fatTarget={suggestions.fatTarget}
                  />
                </div>

                {/* Fitness Score Pillar Breakdown */}
                <div className="pt-4 border-t border-white/10">
                  <p className="text-xs font-semibold uppercase tracking-wider text-text-muted mb-3">
                    Fitness Score Breakdown ({fitnessScoreData.score}/100)
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                    {[
                      { label: 'Consistency', val: fitnessScoreData.breakdown.consistency, max: 30 },
                      { label: 'Calories', val: fitnessScoreData.breakdown.calories, max: 25 },
                      { label: 'Protein', val: fitnessScoreData.breakdown.protein, max: 20 },
                      { label: 'Hydration', val: fitnessScoreData.breakdown.hydration, max: 15 },
                      { label: 'Sleep', val: fitnessScoreData.breakdown.sleep, max: 10 },
                    ].map((p) => (
                      <div
                        key={p.label}
                        className="rounded-xl bg-bg-elevated p-2.5 border border-white/5"
                      >
                        <p className="text-[11px] text-text-muted">{p.label}</p>
                        <p className="font-heading font-bold text-sm text-white">
                          {p.val}
                          <span className="text-xs text-text-muted">/{p.max}</span>
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Today's Suggested Plan + Recent Activities */}
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
              {/* Suggested Diet Plan */}
              <div className="xl:col-span-7 rounded-3xl bg-bg-surface border border-accent/25 p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                  <div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-accent mb-1">
                      <Sparkles className="w-3.5 h-3.5" />
                      Today’s Suggested Plan ({profile?.diet_pref || 'Non-veg'})
                    </span>
                    <h2 className="font-heading text-lg font-extrabold uppercase text-white">
                      {suggestions.targetCalories} kcal • {suggestions.proteinTarget}g Protein •{' '}
                      {suggestions.carbsTarget}g Carbs • {suggestions.fatTarget}g Fat
                    </h2>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-5">
                  {[
                    { slot: 'Breakfast', meal: suggestions.mealPlan.breakfast },
                    { slot: 'Lunch', meal: suggestions.mealPlan.lunch },
                    { slot: 'Pre / Post Workout', meal: suggestions.mealPlan.prePostWorkout },
                    { slot: 'Dinner', meal: suggestions.mealPlan.dinner },
                  ].map(({ slot, meal }) => (
                    <div
                      key={slot}
                      className="rounded-2xl bg-bg-elevated p-4 border border-white/5"
                    >
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span className="text-xs font-bold uppercase tracking-wider text-accent-light">
                          {slot}
                        </span>
                        <span className="text-xs font-semibold text-white">
                          ~{meal.calories} kcal
                        </span>
                      </div>
                      <p className="text-sm font-semibold text-white leading-snug mb-1.5">
                        {meal.name}
                      </p>
                      <p className="text-[11px] text-text-muted">
                        P: {meal.protein}g • C: {meal.carbs}g • F: {meal.fat}g
                      </p>
                    </div>
                  ))}
                </div>

                <div className="rounded-2xl bg-[#1a110c] border border-accent/20 p-4 text-xs text-text-muted space-y-1.5">
                  <p>
                    <strong className="text-white">Pre-workout tip:</strong>{' '}
                    {suggestions.tips.preWorkout}
                  </p>
                  <p>
                    <strong className="text-white">Recovery tip:</strong>{' '}
                    {suggestions.tips.recovery}
                  </p>
                </div>
              </div>

              {/* Recent Activities */}
              <div className="xl:col-span-5 rounded-3xl bg-bg-surface border border-white/10 p-6 flex flex-col">
                <div className="flex items-center justify-between gap-2 mb-4">
                  <h2 className="font-heading text-sm font-extrabold uppercase tracking-wide text-white">
                    Recent Activities
                  </h2>
                  <Link
                    to="/history"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-accent hover:text-accent-light"
                  >
                    View All <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>

                <div className="space-y-3 flex-1">
                  {activityLogs.slice(0, 5).map((act) => {
                    const sportMeta = getSportByName(act.sport);
                    return (
                      <div
                        key={act.id}
                        className="flex items-center justify-between gap-3 rounded-2xl bg-bg-elevated p-3.5 border border-white/5"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span className="w-10 h-10 rounded-xl bg-accent/15 flex items-center justify-center text-lg shrink-0">
                            {sportMeta.emoji}
                          </span>
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-white truncate">
                              {act.sport}
                              {act.position ? ` • ${act.position}` : ''}
                            </p>
                            <p className="text-xs text-text-muted">
                              {formatReadableDate(act.log_date)} • {act.duration_min} min •{' '}
                              {act.intensity}
                            </p>
                          </div>
                        </div>
                        <span className="text-sm font-heading font-bold text-accent shrink-0">
                          {act.calories_burned} kcal
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* 5 Interactive Recharts */}
            <ChartCards
              activityLogs={activityLogs}
              dietLogs={dietLogs}
              weightLogs={weightLogs}
              proteinTarget={suggestions.proteinTarget}
            />

            {/* Goal Progress & Achievement Badges */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Goals */}
              <div className="lg:col-span-5 rounded-3xl bg-bg-surface border border-white/10 p-6 space-y-5">
                <h2 className="font-heading text-sm font-extrabold uppercase tracking-wide text-white">
                  Goal Milestones
                </h2>

                <div>
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="font-semibold text-white">
                      Weight Target ({currentWeight} kg → {targetWeight} kg)
                    </span>
                    <span className="text-accent font-bold">{weightGoalPct}%</span>
                  </div>
                  <div className="h-2.5 rounded-full bg-bg-elevated overflow-hidden">
                    <div
                      className="h-full rounded-full bg-accent transition-all duration-700"
                      style={{ width: `${weightGoalPct}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="font-semibold text-white">
                      Weekly Training Goal ({weeklyMinutes} / {weeklyGoalMin} min)
                    </span>
                    <span className="text-emerald-400 font-bold">{weeklyPct}%</span>
                  </div>
                  <div className="h-2.5 rounded-full bg-bg-elevated overflow-hidden">
                    <div
                      className="h-full rounded-full bg-emerald-400 transition-all duration-700"
                      style={{ width: `${weeklyPct}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Badges */}
              <div className="lg:col-span-7 rounded-3xl bg-bg-surface border border-white/10 p-6">
                <h2 className="font-heading text-sm font-extrabold uppercase tracking-wide text-white mb-4">
                  Athletic Badges
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                  {badges.map((badge) => {
                    const Icon = BADGE_ICONS[badge.icon] || Trophy;
                    return (
                      <div
                        key={badge.id}
                        className={`rounded-2xl p-3.5 border transition-all ${
                          badge.unlocked
                            ? 'bg-accent/10 border-accent/35'
                            : 'bg-bg-elevated/50 border-white/5 opacity-60'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 mb-1.5">
                          <span
                            className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                              badge.unlocked
                                ? 'bg-accent text-white'
                                : 'bg-white/10 text-text-muted'
                            }`}
                          >
                            <Icon className="w-4 h-4" />
                          </span>
                          {badge.unlocked ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                          ) : (
                            <Lock className="w-3.5 h-3.5 text-text-muted" />
                          )}
                        </div>
                        <p className="text-xs font-bold text-white">{badge.title}</p>
                        <p className="text-[11px] text-text-muted mt-0.5 leading-snug">
                          {badge.description}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </>
        )}
      </motion.div>
    </AppShell>
  );
}
