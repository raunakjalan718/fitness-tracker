import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Save,
  RotateCcw,
  LogOut,
  Zap,
  Flame,
  Trophy,
  Activity,
  Shield,
} from 'lucide-react';
import AppShell from '../components/AppShell';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { SPORTS_LIST, getSportByName } from '../data/sports';
import { calculateBMI } from '../utils/fitness';
import { seedDemoData } from '../services/dataService';

const AVATAR_PRESETS = [
  { id: 'initials', label: 'Initials', icon: null },
  { id: 'bolt', label: 'Lightning', icon: Zap },
  { id: 'flame', label: 'Fire', icon: Flame },
  { id: 'trophy', label: 'Trophy', icon: Trophy },
  { id: 'shield', label: 'Athlete', icon: Shield },
];

const ACTIVITY_LEVELS = ['Sedentary', 'Light', 'Moderate', 'Active', 'Very Active'];
const GOALS = ['Lose weight', 'Maintain', 'Build muscle', 'Improve endurance'];
const DIET_PREFS = ['Non-veg', 'Veg', 'Eggetarian', 'Vegan'];

export default function Profile() {
  const {
    user,
    profile,
    isDemoMode,
    updateUserProfile,
    refreshProfile,
    signOut,
  } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    full_name: '',
    avatar: 'bolt',
    age: 22,
    gender: 'Male',
    height_cm: 175,
    weight_kg: 74,
    target_weight_kg: 72,
    primary_sport: 'Football',
    position: 'Midfielder',
    activity_level: 'Moderate',
    goal: 'Maintain',
    diet_pref: 'Non-veg',
    allergies: '',
  });
  const [saving, setSaving] = useState(false);
  const [resetting, setResetting] = useState(false);

  useEffect(() => {
    if (profile) {
      setForm({
        full_name: profile.full_name || user?.full_name || '',
        avatar: profile.avatar || 'bolt',
        age: profile.age || 22,
        gender: profile.gender || 'Male',
        height_cm: profile.height_cm || 175,
        weight_kg: profile.weight_kg || 74,
        target_weight_kg: profile.target_weight_kg || 72,
        primary_sport: profile.primary_sport || 'Football',
        position:
          profile.position ||
          getSportByName(profile.primary_sport || 'Football').positions[0],
        activity_level: profile.activity_level || 'Moderate',
        goal: profile.goal || 'Maintain',
        diet_pref: profile.diet_pref || 'Non-veg',
        allergies: profile.allergies || '',
      });
    }
  }, [profile, user]);

  const availablePositions = getSportByName(form.primary_sport).positions;

  const handleField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSportChange = (newSport) => {
    const firstPos = getSportByName(newSport).positions[0] || '';
    setForm((prev) => ({
      ...prev,
      primary_sport: newSport,
      position: firstPos,
    }));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await updateUserProfile({
        ...form,
        age: Number(form.age),
        height_cm: Number(form.height_cm),
        weight_kg: Number(form.weight_kg),
        target_weight_kg: Number(form.target_weight_kg),
        onboarding_complete: true,
      });
      showToast('Profile & fitness goals updated!', 'success');
    } catch (err) {
      showToast(err.message || 'Could not update profile', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleResetDemo = async () => {
    if (!user?.id) return;
    setResetting(true);
    try {
      await seedDemoData(user.id);
      await refreshProfile();
      showToast('Demo dataset restored to 30-day baseline!', 'info');
    } catch (err) {
      showToast(err.message || 'Reset failed', 'error');
    } finally {
      setResetting(false);
    }
  };

  const handleLogout = async () => {
    try {
      navigate('/', { replace: true });
      await signOut();
      showToast('Logged out successfully', 'info');
    } catch (err) {
      showToast(err.message || 'Logout failed', 'error');
    }
  };

  const bmi = calculateBMI({
    weightKg: form.weight_kg,
    heightCm: form.height_cm,
  });

  const initials = (form.full_name || 'FFL')
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const ActiveAvatarPreset = AVATAR_PRESETS.find((a) => a.id === form.avatar);
  const AvatarIcon = ActiveAvatarPreset?.icon;

  return (
    <AppShell>
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
        className="space-y-6 max-w-5xl"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-accent mb-1">
              Athlete Settings
            </p>
            <h1 className="font-heading font-black text-2xl sm:text-3xl uppercase tracking-tight text-white">
              Your <span className="text-accent">Profile</span>
            </h1>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={handleResetDemo}
              disabled={resetting}
              className="inline-flex items-center gap-2 rounded-full bg-bg-surface hover:bg-bg-elevated border border-white/15 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white transition-all"
            >
              <RotateCcw className="w-4 h-4 text-accent" />
              {resetting
                ? 'Restoring...'
                : isDemoMode
                  ? 'Reset demo data'
                  : 'Load demo data'}
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-2 rounded-full bg-red-500/10 hover:bg-red-500/20 border border-red-500/30 px-4 py-2.5 text-xs sm:text-sm font-semibold text-red-300 transition-all"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Summary + BMI Gauge Card */}
          <div className="lg:col-span-4 space-y-6">
            <div className="rounded-3xl bg-bg-surface border border-white/10 p-6 text-center">
              <div className="w-20 h-20 rounded-2xl bg-accent/20 border border-accent/40 text-accent flex items-center justify-center mx-auto mb-4 font-heading font-black text-2xl shadow-accent-soft">
                {AvatarIcon ? <AvatarIcon className="w-9 h-9" /> : initials}
              </div>
              <h2 className="font-heading font-bold text-lg text-white">
                {form.full_name || 'FFL Athlete'}
              </h2>
              <p className="text-xs text-text-muted mt-0.5">{user?.email}</p>
              <div className="mt-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-bg-elevated border border-white/10 text-xs font-semibold text-white">
                <Activity className="w-3.5 h-3.5 text-accent" />
                {form.primary_sport} • {form.position}
              </div>

              {/* Avatar Picker */}
              <div className="mt-6 pt-5 border-t border-white/10">
                <p className="text-xs font-semibold uppercase tracking-wider text-text-muted mb-3">
                  Choose Avatar Badge
                </p>
                <div className="flex justify-center gap-2">
                  {AVATAR_PRESETS.map((preset) => {
                    const Icon = preset.icon;
                    const active = form.avatar === preset.id;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => handleField('avatar', preset.id)}
                        title={preset.label}
                        className={`w-10 h-10 rounded-xl flex items-center justify-center text-xs font-bold border transition-all ${
                          active
                            ? 'bg-accent border-accent text-white shadow-accent-soft'
                            : 'bg-bg-elevated border-white/10 text-text-muted hover:text-white'
                        }`}
                      >
                        {Icon ? <Icon className="w-4 h-4" /> : initials}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* BMI Gauge Card */}
            <div className="rounded-3xl bg-bg-surface border border-white/10 p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-heading text-sm font-extrabold uppercase text-white">
                  Body Mass Index (BMI)
                </h3>
                <span
                  className="px-2.5 py-0.5 rounded-full text-xs font-bold"
                  style={{
                    backgroundColor: `${bmi.color}22`,
                    color: bmi.color,
                  }}
                >
                  {bmi.category}
                </span>
              </div>

              <div className="font-heading font-black text-4xl text-white">
                {bmi.value}
                <span className="text-xs font-medium text-text-muted ml-1.5">
                  kg/m²
                </span>
              </div>

              {/* Colored BMI Gauge */}
              <div className="relative pt-2">
                <div className="h-3 rounded-full overflow-hidden flex">
                  <div className="w-[18%] bg-sky-400" title="Underweight (<18.5)" />
                  <div className="w-[32%] bg-emerald-400" title="Healthy (18.5-24.9)" />
                  <div className="w-[25%] bg-amber-400" title="Overweight (25-29.9)" />
                  <div className="w-[25%] bg-red-500" title="Obese (30+)" />
                </div>
                <div
                  className="absolute top-0.5 -translate-x-1/2 w-4 h-4 rounded-full bg-white border-2 border-bg-base shadow-lg transition-all duration-500"
                  style={{ left: `${bmi.percentage}%` }}
                />
                <div className="flex justify-between text-[10px] text-text-muted mt-1.5">
                  <span>15</span>
                  <span>18.5</span>
                  <span>25</span>
                  <span>30</span>
                  <span>35+</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Editable Form */}
          <form
            onSubmit={handleSave}
            className="lg:col-span-8 rounded-3xl bg-bg-surface border border-white/10 p-6 space-y-5"
          >
            <h2 className="font-heading text-base font-extrabold uppercase text-white border-b border-white/10 pb-3">
              Personal Metrics &amp; Preferences
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-text-muted mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={form.full_name}
                  onChange={(e) => handleField('full_name', e.target.value)}
                  className="w-full min-h-[44px] rounded-xl bg-bg-elevated border border-white/10 focus:border-accent px-3.5 text-sm text-white outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-text-muted mb-1">
                  Gender
                </label>
                <select
                  value={form.gender}
                  onChange={(e) => handleField('gender', e.target.value)}
                  className="w-full min-h-[44px] rounded-xl bg-bg-elevated border border-white/10 focus:border-accent px-3.5 text-sm text-white outline-none"
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div>
                <label className="block text-xs font-semibold text-text-muted mb-1">
                  Age
                </label>
                <input
                  type="number"
                  min={13}
                  max={90}
                  value={form.age}
                  onChange={(e) => handleField('age', e.target.value)}
                  className="w-full min-h-[44px] rounded-xl bg-bg-elevated border border-white/10 focus:border-accent px-3 text-sm text-white outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-text-muted mb-1">
                  Height (cm)
                </label>
                <input
                  type="number"
                  min={100}
                  max={240}
                  value={form.height_cm}
                  onChange={(e) => handleField('height_cm', e.target.value)}
                  className="w-full min-h-[44px] rounded-xl bg-bg-elevated border border-white/10 focus:border-accent px-3 text-sm text-white outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-text-muted mb-1">
                  Weight (kg)
                </label>
                <input
                  type="number"
                  step="0.1"
                  min={30}
                  max={220}
                  value={form.weight_kg}
                  onChange={(e) => handleField('weight_kg', e.target.value)}
                  className="w-full min-h-[44px] rounded-xl bg-bg-elevated border border-white/10 focus:border-accent px-3 text-sm text-white outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-text-muted mb-1">
                  Target (kg)
                </label>
                <input
                  type="number"
                  step="0.1"
                  min={30}
                  max={220}
                  value={form.target_weight_kg}
                  onChange={(e) => handleField('target_weight_kg', e.target.value)}
                  className="w-full min-h-[44px] rounded-xl bg-bg-elevated border border-white/10 focus:border-accent px-3 text-sm text-white outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-text-muted mb-1">
                  Primary Sport
                </label>
                <select
                  value={form.primary_sport}
                  onChange={(e) => handleSportChange(e.target.value)}
                  className="w-full min-h-[44px] rounded-xl bg-bg-elevated border border-white/10 focus:border-accent px-3.5 text-sm text-white outline-none"
                >
                  {SPORTS_LIST.map((s) => (
                    <option key={s.name} value={s.name}>
                      {s.emoji} {s.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-text-muted mb-1">
                  Usual Position / Role
                </label>
                <select
                  value={form.position}
                  onChange={(e) => handleField('position', e.target.value)}
                  className="w-full min-h-[44px] rounded-xl bg-bg-elevated border border-white/10 focus:border-accent px-3.5 text-sm text-white outline-none"
                >
                  {availablePositions.map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-text-muted mb-1">
                  Activity Level
                </label>
                <select
                  value={form.activity_level}
                  onChange={(e) => handleField('activity_level', e.target.value)}
                  className="w-full min-h-[44px] rounded-xl bg-bg-elevated border border-white/10 focus:border-accent px-3 text-sm text-white outline-none"
                >
                  {ACTIVITY_LEVELS.map((lvl) => (
                    <option key={lvl} value={lvl}>
                      {lvl}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-text-muted mb-1">
                  Primary Goal
                </label>
                <select
                  value={form.goal}
                  onChange={(e) => handleField('goal', e.target.value)}
                  className="w-full min-h-[44px] rounded-xl bg-bg-elevated border border-white/10 focus:border-accent px-3 text-sm text-white outline-none"
                >
                  {GOALS.map((g) => (
                    <option key={g} value={g}>
                      {g}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-text-muted mb-1">
                  Diet Preference
                </label>
                <select
                  value={form.diet_pref}
                  onChange={(e) => handleField('diet_pref', e.target.value)}
                  className="w-full min-h-[44px] rounded-xl bg-bg-elevated border border-white/10 focus:border-accent px-3 text-sm text-white outline-none"
                >
                  {DIET_PREFS.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-text-muted mb-1">
                Allergies / Dietary Notes (Optional)
              </label>
              <input
                type="text"
                value={form.allergies}
                onChange={(e) => handleField('allergies', e.target.value)}
                placeholder="e.g., Nuts, Shellfish, Lactose"
                className="w-full min-h-[44px] rounded-xl bg-bg-elevated border border-white/10 focus:border-accent px-3.5 text-sm text-white outline-none"
              />
            </div>

            <div className="pt-2 flex justify-end">
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-2 rounded-full bg-accent hover:bg-accent-light disabled:opacity-60 px-7 py-3 text-sm font-bold text-white shadow-accent-soft transition-all hover:scale-[1.02]"
              >
                <Save className="w-4 h-4" />
                {saving ? 'Saving...' : 'Save Profile Changes'}
              </button>
            </div>
          </form>
        </div>
      </motion.div>
    </AppShell>
  );
}
