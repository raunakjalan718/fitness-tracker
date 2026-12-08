-- ============================================================
-- FFL Fitness Tracker — Complete Supabase PostgreSQL Schema
-- Run this entire script in your Supabase SQL Editor
-- ============================================================

-- Enable UUID generation extension if not already active
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ------------------------------------------------------------
-- 1. PROFILES TABLE
-- Stores athlete/user profile metrics & fitness preferences
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT NOT NULL DEFAULT 'Athlete',
  avatar TEXT DEFAULT 'bolt',
  age INTEGER DEFAULT 21,
  gender TEXT DEFAULT 'Male',
  height_cm NUMERIC(5,1) DEFAULT 175,
  weight_kg NUMERIC(5,1) DEFAULT 74,
  target_weight_kg NUMERIC(5,1) DEFAULT 72,
  primary_sport TEXT DEFAULT 'Football',
  position TEXT DEFAULT 'Midfielder',
  activity_level TEXT DEFAULT 'Moderate',
  goal TEXT DEFAULT 'Maintain',
  diet_pref TEXT DEFAULT 'Non-veg',
  allergies TEXT DEFAULT '',
  onboarding_complete BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ------------------------------------------------------------
-- 2. ACTIVITY LOGS TABLE
-- Stores daily sport & workout entries
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.activity_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  log_date DATE NOT NULL DEFAULT CURRENT_DATE,
  sport TEXT NOT NULL,
  position TEXT DEFAULT '',
  duration_min INTEGER NOT NULL CHECK (duration_min > 0),
  intensity TEXT NOT NULL DEFAULT 'Medium',
  calories_burned INTEGER NOT NULL DEFAULT 0,
  notes TEXT DEFAULT '',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_activity_logs_user_date
  ON public.activity_logs(user_id, log_date DESC);

-- ------------------------------------------------------------
-- 3. DIET LOGS TABLE
-- Stores daily meal calories, macros, hydration & sleep
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.diet_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  log_date DATE NOT NULL DEFAULT CURRENT_DATE,
  breakfast_kcal INTEGER NOT NULL DEFAULT 0,
  lunch_kcal INTEGER NOT NULL DEFAULT 0,
  snacks_kcal INTEGER NOT NULL DEFAULT 0,
  dinner_kcal INTEGER NOT NULL DEFAULT 0,
  calories_total INTEGER NOT NULL DEFAULT 0,
  protein_g NUMERIC(6,1) NOT NULL DEFAULT 0,
  carbs_g NUMERIC(6,1) NOT NULL DEFAULT 0,
  fat_g NUMERIC(6,1) NOT NULL DEFAULT 0,
  water_glasses INTEGER NOT NULL DEFAULT 0,
  sleep_hours NUMERIC(4,1) NOT NULL DEFAULT 7.5,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE (user_id, log_date)
);

CREATE INDEX IF NOT EXISTS idx_diet_logs_user_date
  ON public.diet_logs(user_id, log_date DESC);

-- ------------------------------------------------------------
-- 4. WEIGHT LOGS TABLE
-- Stores periodic body weight measurements
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.weight_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  log_date DATE NOT NULL DEFAULT CURRENT_DATE,
  weight_kg NUMERIC(5,1) NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE (user_id, log_date)
);

CREATE INDEX IF NOT EXISTS idx_weight_logs_user_date
  ON public.weight_logs(user_id, log_date ASC);

-- ------------------------------------------------------------
-- 5. ROW LEVEL SECURITY (RLS)
-- Each user can only view and modify their own rows
-- ------------------------------------------------------------
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.activity_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.diet_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.weight_logs ENABLE ROW LEVEL SECURITY;

-- Profiles policies
DROP POLICY IF EXISTS "Users can view own profile" ON public.profiles;
CREATE POLICY "Users can view own profile"
  ON public.profiles FOR SELECT
  USING (auth.uid() = id);

DROP POLICY IF EXISTS "Users can insert own profile" ON public.profiles;
CREATE POLICY "Users can insert own profile"
  ON public.profiles FOR INSERT
  WITH CHECK (auth.uid() = id);

DROP POLICY IF EXISTS "Users can update own profile" ON public.profiles;
CREATE POLICY "Users can update own profile"
  ON public.profiles FOR UPDATE
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

DROP POLICY IF EXISTS "Users can delete own profile" ON public.profiles;
CREATE POLICY "Users can delete own profile"
  ON public.profiles FOR DELETE
  USING (auth.uid() = id);

-- Activity logs policies
DROP POLICY IF EXISTS "Users can view own activity logs" ON public.activity_logs;
CREATE POLICY "Users can view own activity logs"
  ON public.activity_logs FOR SELECT
  USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can insert own activity logs" ON public.activity_logs;
CREATE POLICY "Users can insert own activity logs"
  ON public.activity_logs FOR INSERT
  WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can update own activity logs" ON public.activity_logs;
CREATE POLICY "Users can update own activity logs"
  ON public.activity_logs FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can delete own activity logs" ON public.activity_logs;
CREATE POLICY "Users can delete own activity logs"
  ON public.activity_logs FOR DELETE
  USING (auth.uid() = user_id);

-- Diet logs policies
DROP POLICY IF EXISTS "Users can view own diet logs" ON public.diet_logs;
CREATE POLICY "Users can view own diet logs"
  ON public.diet_logs FOR SELECT
  USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can insert own diet logs" ON public.diet_logs;
CREATE POLICY "Users can insert own diet logs"
  ON public.diet_logs FOR INSERT
  WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can update own diet logs" ON public.diet_logs;
CREATE POLICY "Users can update own diet logs"
  ON public.diet_logs FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can delete own diet logs" ON public.diet_logs;
CREATE POLICY "Users can delete own diet logs"
  ON public.diet_logs FOR DELETE
  USING (auth.uid() = user_id);

-- Weight logs policies
DROP POLICY IF EXISTS "Users can view own weight logs" ON public.weight_logs;
CREATE POLICY "Users can view own weight logs"
  ON public.weight_logs FOR SELECT
  USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can insert own weight logs" ON public.weight_logs;
CREATE POLICY "Users can insert own weight logs"
  ON public.weight_logs FOR INSERT
  WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can update own weight logs" ON public.weight_logs;
CREATE POLICY "Users can update own weight logs"
  ON public.weight_logs FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can delete own weight logs" ON public.weight_logs;
CREATE POLICY "Users can delete own weight logs"
  ON public.weight_logs FOR DELETE
  USING (auth.uid() = user_id);

-- ------------------------------------------------------------
-- 6. TRIGGER: AUTO-CREATE PROFILE ON NEW USER SIGNUP
-- ------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'full_name', 'FFL Athlete')
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();
