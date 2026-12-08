import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Zap,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ChevronsRight,
  Sparkles,
  ArrowLeft,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

export default function Login() {
  const { isDemoMode, signIn, loginDemo } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.from?.pathname || '/dashboard';

  const [email, setEmail] = useState(isDemoMode ? 'demo@ffl.com' : '');
  const [password, setPassword] = useState(isDemoMode ? 'demo123' : '');
  const [showPass, setShowPass] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!email.trim() || !email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    setSubmitting(true);
    try {
      await signIn(email, password);
      showToast('Welcome back to Vyro Athletics!', 'success');
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setError(err.message || 'Unable to sign in. Please check your credentials.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDemoLogin = async () => {
    setError('');
    setSubmitting(true);
    try {
      await loginDemo();
      showToast('Logged into Demo Athlete Account (30 days pre-loaded)!', 'success');
      navigate('/dashboard', { replace: true });
    } catch (err) {
      setError(err.message || 'Demo login failed.');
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
      {/* Animated background glow orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-accent/15 blur-[110px] animate-pulse-glow"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-accent-light/10 blur-[110px] animate-pulse-glow"
      />

      <div className="relative z-10 w-full max-w-md">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm text-text-muted hover:text-white mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>

        <div className="rounded-3xl bg-bg-surface/90 backdrop-blur-xl border border-white/10 p-6 sm:p-8 shadow-2xl">
          <div className="flex items-center justify-between mb-6">
            <Link to="/" className="inline-flex items-center gap-2">
              <Zap className="w-6 h-6 text-accent fill-accent" />
              <span className="font-heading font-black text-lg tracking-wider text-white">
                VYRO <span className="text-accent">ATHLETICS</span>
              </span>
            </Link>
            {isDemoMode && (
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-accent/15 text-accent-light border border-accent/30">
                Demo Mode
              </span>
            )}
          </div>

          <h1 className="font-heading font-extrabold text-2xl uppercase tracking-tight text-white mb-1">
            Welcome <span className="text-accent">Back</span>
          </h1>
          <p className="text-sm text-text-muted mb-6">
            Sign in to log today’s training and view your progress analytics.
          </p>

          {error && (
            <div
              role="alert"
              className="mb-5 rounded-2xl bg-red-500/10 border border-red-500/30 px-4 py-3 text-sm text-red-300"
            >
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div>
              <label
                htmlFor="login-email"
                className="block text-xs font-semibold uppercase tracking-wider text-text-muted mb-1.5"
              >
                Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-text-muted absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  id="login-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="athlete@example.com"
                  required
                  className="w-full min-h-[46px] rounded-xl bg-bg-elevated border border-white/10 focus:border-accent pl-11 pr-4 text-sm text-white placeholder:text-text-muted/50 outline-none transition-colors"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="login-password"
                className="block text-xs font-semibold uppercase tracking-wider text-text-muted mb-1.5"
              >
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-text-muted absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  id="login-password"
                  type={showPass ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="w-full min-h-[46px] rounded-xl bg-bg-elevated border border-white/10 focus:border-accent pl-11 pr-11 text-sm text-white placeholder:text-text-muted/50 outline-none transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPass((p) => !p)}
                  aria-label={showPass ? 'Hide password' : 'Show password'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-white p-1"
                >
                  {showPass ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full min-h-[48px] rounded-full bg-accent hover:bg-accent-light disabled:opacity-60 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-accent-soft transition-all hover:scale-[1.01] active:scale-[0.98]"
            >
              {submitting ? (
                <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <span>Sign In</span>
                  <ChevronsRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {isDemoMode && (
            <div className="mt-4 pt-4 border-t border-white/10">
              <button
                type="button"
                onClick={handleDemoLogin}
                disabled={submitting}
                className="w-full min-h-[46px] rounded-full bg-bg-elevated hover:bg-white/10 border border-accent/40 text-white font-semibold text-sm flex items-center justify-center gap-2 transition-all"
              >
                <Sparkles className="w-4 h-4 text-accent" />
                Try Demo Account (Instant Login)
              </button>
              <p className="text-[11px] text-text-muted text-center mt-2">
                Pre-filled with 30 days of realistic workout &amp; diet data.
              </p>
            </div>
          )}

          <p className="text-center text-sm text-text-muted mt-6">
            New to Vyro Athletics?{' '}
            <Link
              to="/signup"
              className="text-accent hover:text-accent-light font-semibold"
            >
              Create free account
            </Link>
          </p>
        </div>
      </div>
    </motion.div>
  );
}
