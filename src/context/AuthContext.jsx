import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react';
import { supabase, isDemoMode } from '../lib/supabaseClient';
import { DEMO_PROFILE, DEMO_USER } from '../data/demoData';
import { getProfile, saveProfile, seedDemoData } from '../services/dataService';

const AuthContext = createContext(null);

const DEMO_SESSION_KEY = 'ffl_demo_session';
const DEMO_USERS_KEY = 'ffl_demo_accounts';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadUserProfile = useCallback(async (uid) => {
    if (!uid) {
      setProfile(null);
      return null;
    }
    try {
      const data = await getProfile(uid);
      setProfile(data);
      return data;
    } catch (err) {
      console.error('Failed to load profile:', err);
      return null;
    }
  }, []);

  // Initialize auth state on mount
  useEffect(() => {
    let mounted = true;

    async function initAuth() {
      if (isDemoMode) {
        try {
          const savedSession = localStorage.getItem(DEMO_SESSION_KEY);
          if (savedSession) {
            const parsedUser = JSON.parse(savedSession);
            if (mounted) {
              setUser(parsedUser);
              await loadUserProfile(parsedUser.id);
            }
          }
        } catch {
          localStorage.removeItem(DEMO_SESSION_KEY);
        } finally {
          if (mounted) setLoading(false);
        }
        return;
      }

      // Real Supabase session initialization
      try {
        const {
          data: { session },
        } = await supabase.auth.getSession();

        if (mounted && session?.user) {
          setUser(session.user);
          await loadUserProfile(session.user.id);
        }
      } catch (err) {
        console.error('Supabase getSession error:', err);
      } finally {
        if (mounted) setLoading(false);
      }
    }

    initAuth();

    if (!isDemoMode && supabase) {
      const {
        data: { subscription },
      } = supabase.auth.onAuthStateChange(async (_event, session) => {
        if (!mounted) return;
        const currentUser = session?.user ?? null;
        setUser(currentUser);
        if (currentUser) {
          await loadUserProfile(currentUser.id);
        } else {
          setProfile(null);
        }
        setLoading(false);
      });

      return () => {
        mounted = false;
        subscription.unsubscribe();
      };
    }

    return () => {
      mounted = false;
    };
  }, [loadUserProfile]);

  // Sign in with email & password
  const signIn = async (email, password) => {
    if (isDemoMode) {
      const cleanEmail = email.trim().toLowerCase();
      // Built-in demo user
      if (cleanEmail === 'demo@ffl.com' && password === 'demo123') {
        localStorage.setItem(DEMO_SESSION_KEY, JSON.stringify(DEMO_USER));
        setUser(DEMO_USER);
        await loadUserProfile(DEMO_USER.id);
        return { user: DEMO_USER };
      }

      // Check locally signed-up demo accounts
      const accounts = JSON.parse(
        localStorage.getItem(DEMO_USERS_KEY) || '[]'
      );
      const found = accounts.find(
        (acc) => acc.email === cleanEmail && acc.password === password
      );
      if (!found) {
        throw new Error(
          'Invalid credentials. Use demo@ffl.com / demo123 or click "Try Demo Account".'
        );
      }

      const sessionUser = {
        id: found.id,
        email: found.email,
        full_name: found.full_name,
      };
      localStorage.setItem(DEMO_SESSION_KEY, JSON.stringify(sessionUser));
      setUser(sessionUser);
      await loadUserProfile(sessionUser.id);
      return { user: sessionUser };
    }

    const { data, error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
    if (error) throw error;
    setUser(data.user);
    await loadUserProfile(data.user.id);
    return data;
  };

  // Instant one-click demo login
  const loginDemo = async () => {
    if (!isDemoMode) {
      throw new Error('Demo quick-login is only available in Demo Mode.');
    }
    // Ensure demo data exists in localStorage
    if (!localStorage.getItem('ffl_demo_profile')) {
      await seedDemoData(DEMO_USER.id);
    }
    localStorage.setItem(DEMO_SESSION_KEY, JSON.stringify(DEMO_USER));
    setUser(DEMO_USER);
    const prof = await loadUserProfile(DEMO_USER.id);
    return { user: DEMO_USER, profile: prof };
  };

  // Sign up new user
  const signUp = async ({ fullName, email, password }) => {
    if (isDemoMode) {
      const cleanEmail = email.trim().toLowerCase();
      const newUser = {
        id: `demo-user-${Date.now()}`,
        email: cleanEmail,
        full_name: fullName.trim(),
      };
      const accounts = JSON.parse(
        localStorage.getItem(DEMO_USERS_KEY) || '[]'
      );
      if (accounts.some((a) => a.email === cleanEmail)) {
        throw new Error('An account with this email already exists in Demo Mode.');
      }
      accounts.push({ ...newUser, password });
      localStorage.setItem(DEMO_USERS_KEY, JSON.stringify(accounts));
      localStorage.setItem(DEMO_SESSION_KEY, JSON.stringify(newUser));

      // Initialize fresh profile for onboarding
      const initialProfile = {
        ...DEMO_PROFILE,
        id: newUser.id,
        full_name: fullName.trim(),
        onboarding_complete: false,
      };
      await saveProfile(newUser.id, initialProfile);
      setUser(newUser);
      setProfile(initialProfile);
      return { user: newUser };
    }

    const { data, error } = await supabase.auth.signUp({
      email: email.trim(),
      password,
      options: {
        data: {
          full_name: fullName.trim(),
        },
      },
    });
    if (error) throw error;

    if (data.user) {
      setUser(data.user);
      // Upsert full name cleanly
      const prof = await saveProfile(data.user.id, {
        full_name: fullName.trim(),
        onboarding_complete: false,
      });
      setProfile(prof);
    }
    return data;
  };

  // Sign out
  const signOut = async () => {
    if (isDemoMode) {
      localStorage.removeItem(DEMO_SESSION_KEY);
      setUser(null);
      setProfile(null);
      return;
    }
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
    setUser(null);
    setProfile(null);
  };

  const updateUserProfile = async (updates) => {
    if (!user) return null;
    const updated = await saveProfile(user.id, updates);
    setProfile(updated);
    return updated;
  };

  const refreshProfile = async () => {
    if (!user) return null;
    return loadUserProfile(user.id);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        loading,
        isDemoMode,
        signIn,
        signUp,
        signOut,
        loginDemo,
        updateUserProfile,
        refreshProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return ctx;
}
