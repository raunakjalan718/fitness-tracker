import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Zap,
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ChevronsRight,
  ArrowLeft,
  CheckCircle2,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { SPORTS_LIST, getSportByName } from '../data/sports';

const ACTIVITY_LEVELS = ['Sedentary', 'Light', 'Moderate', 'Active', 'Very Active'];
const GOALS = ['Lose weight', 'Maintain', 'Build muscle', 'Improve endurance'];
const DIET_PREFS = ['Non-veg', 'Veg', 'Eggetarian', 'Vegan'];

export default function Signup() {
  const { signUp, updateUserProfile, isDemoMode } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  // Step 1: Account creation | Step 2: Athlete Profile Onboarding
  const [step, setStep] = useState(1);

  // Step 1 fields
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPass, setShowPass] = useState(false);

  // Step 2 onboarding fields
  const [age, setAge] = useState(21);
  const [gender, setGender] = useState('Male');
  const [heightCm, setHeightCm] = useState(175);
  const [weightKg, setWeightKg] = useState(74);
  const [targetWeightKg, setTargetWeightKg] = useState(72);
  const [primarySport, setPrimarySport] = useState('Football');
  const [position, setPosition] = useState('Midfielder');
  const [activityLevel, setActivityLevel] = useState('Moderate');
  const [goal, setGoal] = useState('Build muscle');
  const [dietPref, setDietPref] = useState('Non-veg');
  const [allergies, setAllergies] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const availablePositions = getSportByName(primarySport).positions;

  const handleSportChange = (newSport) => {
    setPrimarySport(newSport);
    const firstPos = getSportByName(newSport).positions[0] || '';
    setPosition(firstPos);
  };

  const handleStep1Submit = async (e) => {
    e.preventDefault();
    setError('');

    if (fullName.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setSubmitting(true);
    try {
      await signUp({ fullName, email, password });
      showToast('Account created! Let’s personalize your athletic profile.', 'success');
      setStep(2);
    } catch (err) {
      setError(err.message || 'Sign up failed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleOnboardingSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await updateUserProfile({
        full_name: fullName.trim() || 'Vyro Athlete',
        age: Number(age),
        gender,
        height_cm: Number(heightCm),
        weight_kg: Number(weightKg),
        target_weight_kg: Number(targetWeightKg),
        primary_sport: primarySport,
        position,
        activity_level: activityLevel,
        goal,
        diet_pref: dietPref,
        allergies: allergies.trim(),
        onboarding_complete: true,
      });
      showToast('Profile saved! Welcome to your Vyro Athletics Dashboard.', 'success');
      navigate('/dashboard', { replace: true });
    } catch (err) {
      setError(err.message || 'Could not save profile.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.25 }}
      className="min-h-screen bg-bg-base bg-auth-radial relative flex items-center justify-center p-4 sm:p-6 overflow-hidden"
    >
      {/* Animated Orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 right-10 w-80 h-80 rounded-full bg-accent/15 blur-[110px] animate-pulse-glow"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 w-96 h-96 rounded-full bg-accent-dark/15 blur-[120px] animate-pulse-glow"
      />

      <div className="relative z-10 w-full max-w-xl">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm text-text-muted hover:text-white mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>

        <div className="rounded-3xl bg-bg-surface/90 backdrop-blur-xl border border-white/10 p-6 sm:p-8 shadow-2xl">
          {/* Header + Step Progress */}
          <div className="flex items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-2">
              <Zap className="w-6 h-6 text-accent fill-accent" />
              <span className="font-heading font-black text-base sm:text-lg tracking-wider text-white whitespace-nowrap">
                VYRO <span className="text-accent">ATHLETICS</span>
              </span>
              {isDemoMode && (
                <span className="ml-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-accent/15 text-accent-light border border-accent/30">
                  Demo Mode
                </span>
              )}
            </div>

            <div className="flex items-center gap-2 text-xs font-semibold">
              <span
                className={`px-2.5 py-1 rounded-full ${
                  step === 1
                    ? 'bg-accent text-white'
                    : 'bg-emerald-500/20 text-emerald-300'
                }`}
              >
                {step > 1 ? '✓ Account' : '1. Account'}
              </span>
              <span className="text-text-muted">→</span>
              <span
                className={`px-2.5 py-1 rounded-full ${
                  step === 2
                    ? 'bg-accent text-white'
                    : 'bg-bg-elevated text-text-muted'
                }`}
              >
                2. Athlete Setup
              </span>
            </div>
          </div>

          {error && (
            <div
              role="alert"
              className="mb-5 rounded-2xl bg-red-500/10 border border-red-500/30 px-4 py-3 text-sm text-red-300"
            >
              {error}
            </div>
          )}

          <AnimatePresence mode="wait">
            {step === 1 ? (
              <motion.form
                key="step1"
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 16 }}
                transition={{ duration: 0.22 }}
                onSubmit={handleStep1Submit}
                className="space-y-4"
                noValidate
              >
                <div>
                  <h1 className="font-heading font-extrabold text-2xl uppercase tracking-tight text-white mb-1">
                    Create Your <span className="text-accent">Account</span>
                  </h1>
                  <p className="text-sm text-text-muted">
                    Join Vyro Athletics to start tracking sports, calories, and recovery.
                  </p>
                </div>

                <div>
                  <label
                    htmlFor="signup-name"
                    className="block text-xs font-semibold uppercase tracking-wider text-text-muted mb-1.5"
                  >
                    Full Name
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-text-muted absolute left-4 top-1/2 -translate-y-1/2" />
                    <input
                      id="signup-name"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Rohan Verma"
                      required
                      className="w-full min-h-[46px] rounded-xl bg-bg-elevated border border-white/10 focus:border-accent pl-11 pr-4 text-sm text-white outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="signup-email"
                    className="block text-xs font-semibold uppercase tracking-wider text-text-muted mb-1.5"
                  >
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-text-muted absolute left-4 top-1/2 -translate-y-1/2" />
                    <input
                      id="signup-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="rohan@college.edu"
                      required
                      className="w-full min-h-[46px] rounded-xl bg-bg-elevated border border-white/10 focus:border-accent pl-11 pr-4 text-sm text-white outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="signup-password"
                      className="block text-xs font-semibold uppercase tracking-wider text-text-muted mb-1.5"
                    >
                      Password (min 6)
                    </label>
                    <div className="relative">
                      <Lock className="w-4 h-4 text-text-muted absolute left-4 top-1/2 -translate-y-1/2" />
                      <input
                        id="signup-password"
                        type={showPass ? 'text' : 'password'}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••"
                        required
                        className="w-full min-h-[46px] rounded-xl bg-bg-elevated border border-white/10 focus:border-accent pl-11 pr-10 text-sm text-white outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPass((p) => !p)}
                        aria-label={showPass ? 'Hide password' : 'Show password'}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-white"
                      >
                        {showPass ? (
                          <EyeOff className="w-4 h-4" />
                        ) : (
                          <Eye className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="signup-confirm"
                      className="block text-xs font-semibold uppercase tracking-wider text-text-muted mb-1.5"
                    >
                      Confirm Password
                    </label>
                    <div className="relative">
                      <Lock className="w-4 h-4 text-text-muted absolute left-4 top-1/2 -translate-y-1/2" />
                      <input
                        id="signup-confirm"
                        type={showPass ? 'text' : 'password'}
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="••••••"
                        required
                        className="w-full min-h-[46px] rounded-xl bg-bg-elevated border border-white/10 focus:border-accent pl-11 pr-4 text-sm text-white outline-none"
                      />
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full min-h-[48px] rounded-full bg-accent hover:bg-accent-light disabled:opacity-60 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-accent-soft transition-all"
                >
                  {submitting ? (
                    <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      <span>Continue to Profile Setup</span>
                      <ChevronsRight className="w-4 h-4" />
                    </>
                  )}
                </button>

                <p className="text-center text-sm text-text-muted pt-2">
                  Already have an account?{' '}
                  <Link
                    to="/login"
                    className="text-accent hover:text-accent-light font-semibold"
                  >
                    Sign in
                  </Link>
                </p>
              </motion.form>
            ) : (
              <motion.form
                key="step2"
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.22 }}
                onSubmit={handleOnboardingSubmit}
                className="space-y-4"
              >
                <div>
                  <h2 className="font-heading font-extrabold text-2xl uppercase tracking-tight text-white mb-1">
                    Athlete <span className="text-accent">Onboarding</span>
                  </h2>
                  <p className="text-sm text-text-muted">
                    Used to compute your exact BMR, MET calorie burn, and meal plan.
                  </p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-text-muted mb-1">
                      Age
                    </label>
                    <input
                      type="number"
                      min={13}
                      max={90}
                      value={age}
                      onChange={(e) => setAge(e.target.value)}
                      className="w-full min-h-[44px] rounded-xl bg-bg-elevated border border-white/10 focus:border-accent px-3 text-sm text-white outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-text-muted mb-1">
                      Gender
                    </label>
                    <select
                      value={gender}
                      onChange={(e) => setGender(e.target.value)}
                      className="w-full min-h-[44px] rounded-xl bg-bg-elevated border border-white/10 focus:border-accent px-3 text-sm text-white outline-none"
                    >
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <label className="block text-xs font-semibold text-text-muted mb-1">
                      Height (cm)
                    </label>
                    <input
                      type="number"
                      min={100}
                      max={240}
                      value={heightCm}
                      onChange={(e) => setHeightCm(e.target.value)}
                      className="w-full min-h-[44px] rounded-xl bg-bg-elevated border border-white/10 focus:border-accent px-3 text-sm text-white outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-text-muted mb-1">
                      Current Weight (kg)
                    </label>
                    <input
                      type="number"
                      step="0.1"
                      min={30}
                      max={220}
                      value={weightKg}
                      onChange={(e) => setWeightKg(e.target.value)}
                      className="w-full min-h-[44px] rounded-xl bg-bg-elevated border border-white/10 focus:border-accent px-3 text-sm text-white outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-text-muted mb-1">
                      Target Weight (kg)
                    </label>
                    <input
                      type="number"
                      step="0.1"
                      min={30}
                      max={220}
                      value={targetWeightKg}
                      onChange={(e) => setTargetWeightKg(e.target.value)}
                      className="w-full min-h-[44px] rounded-xl bg-bg-elevated border border-white/10 focus:border-accent px-3 text-sm text-white outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-text-muted mb-1">
                      Primary Sport
                    </label>
                    <select
                      value={primarySport}
                      onChange={(e) => handleSportChange(e.target.value)}
                      className="w-full min-h-[44px] rounded-xl bg-bg-elevated border border-white/10 focus:border-accent px-3 text-sm text-white outline-none"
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
                      value={position}
                      onChange={(e) => setPosition(e.target.value)}
                      className="w-full min-h-[44px] rounded-xl bg-bg-elevated border border-white/10 focus:border-accent px-3 text-sm text-white outline-none"
                    >
                      {availablePositions.map((p) => (
                        <option key={p} value={p}>
                          {p}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-text-muted mb-1">
                      Activity Level
                    </label>
                    <select
                      value={activityLevel}
                      onChange={(e) => setActivityLevel(e.target.value)}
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
                      Goal
                    </label>
                    <select
                      value={goal}
                      onChange={(e) => setGoal(e.target.value)}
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
                      value={dietPref}
                      onChange={(e) => setDietPref(e.target.value)}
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
                    Allergies (optional)
                  </label>
                  <input
                    type="text"
                    value={allergies}
                    onChange={(e) => setAllergies(e.target.value)}
                    placeholder="e.g., Peanuts, Lactose (or leave blank)"
                    className="w-full min-h-[44px] rounded-xl bg-bg-elevated border border-white/10 focus:border-accent px-3 text-sm text-white outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full min-h-[48px] rounded-full bg-accent hover:bg-accent-light disabled:opacity-60 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-accent-soft transition-all"
                >
                  {submitting ? (
                    <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Complete Setup &amp; Open Dashboard</span>
                    </>
                  )}
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}
