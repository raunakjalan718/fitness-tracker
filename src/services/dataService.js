/**
 * Unified Data Access Layer (src/services/dataService.js)
 * Automatically switches between Supabase PostgreSQL and localStorage Demo Mode
 * depending on `isDemoMode`. UI components never need to know which backend is active.
 */

import { supabase, isDemoMode } from '../lib/supabaseClient';
import { generateDemoDataset, DEMO_PROFILE } from '../data/demoData';
import { formatDateISO } from '../utils/helpers';

const STORAGE_KEYS = {
  PROFILE: 'ffl_demo_profile',
  ACTIVITIES: 'ffl_demo_activity_logs',
  DIETS: 'ffl_demo_diet_logs',
  WEIGHTS: 'ffl_demo_weight_logs',
};

function ensureDemoStorageInitialized() {
  if (!localStorage.getItem(STORAGE_KEYS.PROFILE)) {
    const seed = generateDemoDataset();
    localStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(seed.profile));
    localStorage.setItem(
      STORAGE_KEYS.ACTIVITIES,
      JSON.stringify(seed.activityLogs)
    );
    localStorage.setItem(STORAGE_KEYS.DIETS, JSON.stringify(seed.dietLogs));
    localStorage.setItem(STORAGE_KEYS.WEIGHTS, JSON.stringify(seed.weightLogs));
  }
}

function readLocal(key, fallback = []) {
  ensureDemoStorageInitialized();
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeLocal(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

// ------------------------------------------------------------------
// PROFILE
// ------------------------------------------------------------------
export async function getProfile(userId) {
  if (isDemoMode) {
    return readLocal(STORAGE_KEYS.PROFILE, DEMO_PROFILE);
  }

  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .maybeSingle();

  if (error) throw error;
  return data;
}

export async function saveProfile(userId, updates) {
  if (isDemoMode) {
    const current = readLocal(STORAGE_KEYS.PROFILE, DEMO_PROFILE);
    const updated = { ...current, ...updates, id: userId };
    writeLocal(STORAGE_KEYS.PROFILE, updated);

    // Also update today's weight log if weight_kg changed
    if (updates.weight_kg) {
      await addWeightLog(userId, formatDateISO(), Number(updates.weight_kg));
    }
    return updated;
  }

  const payload = { id: userId, ...updates };
  const { data, error } = await supabase
    .from('profiles')
    .upsert(payload, { onConflict: 'id' })
    .select()
    .single();

  if (error) throw error;

  if (updates.weight_kg) {
    await addWeightLog(userId, formatDateISO(), Number(updates.weight_kg));
  }
  return data;
}

// ------------------------------------------------------------------
// ACTIVITY LOGS
// ------------------------------------------------------------------
export async function getActivityLogs(userId) {
  if (isDemoMode) {
    const logs = readLocal(STORAGE_KEYS.ACTIVITIES, []);
    return [...logs].sort((a, b) => b.log_date.localeCompare(a.log_date));
  }

  const { data, error } = await supabase
    .from('activity_logs')
    .select('*')
    .eq('user_id', userId)
    .order('log_date', { ascending: false })
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data || [];
}

export async function addActivityLog(userId, entry) {
  if (isDemoMode) {
    const logs = readLocal(STORAGE_KEYS.ACTIVITIES, []);
    const newEntry = {
      id: `act-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      user_id: userId,
      created_at: new Date().toISOString(),
      ...entry,
    };
    const updated = [newEntry, ...logs];
    writeLocal(STORAGE_KEYS.ACTIVITIES, updated);
    return newEntry;
  }

  const { data, error } = await supabase
    .from('activity_logs')
    .insert({ user_id: userId, ...entry })
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function deleteActivityLog(userId, logId) {
  if (isDemoMode) {
    const logs = readLocal(STORAGE_KEYS.ACTIVITIES, []);
    const filtered = logs.filter((l) => l.id !== logId);
    writeLocal(STORAGE_KEYS.ACTIVITIES, filtered);
    return true;
  }

  const { error } = await supabase
    .from('activity_logs')
    .delete()
    .eq('id', logId)
    .eq('user_id', userId);

  if (error) throw error;
  return true;
}

// ------------------------------------------------------------------
// DIET LOGS
// ------------------------------------------------------------------
export async function getDietLogs(userId) {
  if (isDemoMode) {
    const logs = readLocal(STORAGE_KEYS.DIETS, []);
    return [...logs].sort((a, b) => b.log_date.localeCompare(a.log_date));
  }

  const { data, error } = await supabase
    .from('diet_logs')
    .select('*')
    .eq('user_id', userId)
    .order('log_date', { ascending: false });

  if (error) throw error;
  return data || [];
}

export async function saveDietLog(userId, entry) {
  const logDate = entry.log_date || formatDateISO();

  if (isDemoMode) {
    const logs = readLocal(STORAGE_KEYS.DIETS, []);
    const existingIndex = logs.findIndex((d) => d.log_date === logDate);
    const record = {
      id:
        existingIndex >= 0
          ? logs[existingIndex].id
          : `diet-${Date.now()}`,
      user_id: userId,
      log_date: logDate,
      created_at: new Date().toISOString(),
      ...entry,
    };

    if (existingIndex >= 0) {
      logs[existingIndex] = record;
    } else {
      logs.unshift(record);
    }
    writeLocal(STORAGE_KEYS.DIETS, logs);
    return record;
  }

  const { data, error } = await supabase
    .from('diet_logs')
    .upsert(
      { user_id: userId, log_date: logDate, ...entry },
      { onConflict: 'user_id,log_date' }
    )
    .select()
    .single();

  if (error) throw error;
  return data;
}

// ------------------------------------------------------------------
// WEIGHT LOGS
// ------------------------------------------------------------------
export async function getWeightLogs(userId) {
  if (isDemoMode) {
    const logs = readLocal(STORAGE_KEYS.WEIGHTS, []);
    return [...logs].sort((a, b) => a.log_date.localeCompare(b.log_date));
  }

  const { data, error } = await supabase
    .from('weight_logs')
    .select('*')
    .eq('user_id', userId)
    .order('log_date', { ascending: true });

  if (error) throw error;
  return data || [];
}

export async function addWeightLog(userId, logDate, weightKg) {
  if (isDemoMode) {
    const logs = readLocal(STORAGE_KEYS.WEIGHTS, []);
    const idx = logs.findIndex((w) => w.log_date === logDate);
    const record = {
      id: idx >= 0 ? logs[idx].id : `w-${Date.now()}`,
      user_id: userId,
      log_date: logDate,
      weight_kg: Number(weightKg),
    };
    if (idx >= 0) logs[idx] = record;
    else logs.push(record);
    writeLocal(STORAGE_KEYS.WEIGHTS, logs);
    return record;
  }

  const { data, error } = await supabase
    .from('weight_logs')
    .upsert(
      { user_id: userId, log_date: logDate, weight_kg: Number(weightKg) },
      { onConflict: 'user_id,log_date' }
    )
    .select()
    .single();

  if (error) throw error;
  return data;
}

// ------------------------------------------------------------------
// SEED / RESET DEMO DATA
// ------------------------------------------------------------------
export async function seedDemoData(userId) {
  const seed = generateDemoDataset();

  if (isDemoMode) {
    writeLocal(STORAGE_KEYS.PROFILE, { ...seed.profile, id: userId || seed.profile.id });
    writeLocal(STORAGE_KEYS.ACTIVITIES, seed.activityLogs);
    writeLocal(STORAGE_KEYS.DIETS, seed.dietLogs);
    writeLocal(STORAGE_KEYS.WEIGHTS, seed.weightLogs);
    return true;
  }

  // Insert sample data into real Supabase account for the signed-in user
  const { error: profErr } = await supabase
    .from('profiles')
    .upsert(
      {
        id: userId,
        age: seed.profile.age,
        gender: seed.profile.gender,
        height_cm: seed.profile.height_cm,
        weight_kg: seed.profile.weight_kg,
        target_weight_kg: seed.profile.target_weight_kg,
        primary_sport: seed.profile.primary_sport,
        position: seed.profile.position,
        activity_level: seed.profile.activity_level,
        goal: seed.profile.goal,
        diet_pref: seed.profile.diet_pref,
        onboarding_complete: true,
      },
      { onConflict: 'id' }
    );
  if (profErr) throw profErr;

  const actRows = seed.activityLogs.map(({ id, ...rest }) => ({
    ...rest,
    user_id: userId,
  }));
  const { error: actErr } = await supabase.from('activity_logs').insert(actRows);
  if (actErr) throw actErr;

  const dietRows = seed.dietLogs.map(({ id, ...rest }) => ({
    ...rest,
    user_id: userId,
  }));
  const { error: dietErr } = await supabase
    .from('diet_logs')
    .upsert(dietRows, { onConflict: 'user_id,log_date' });
  if (dietErr) throw dietErr;

  const weightRows = seed.weightLogs.map(({ id, ...rest }) => ({
    ...rest,
    user_id: userId,
  }));
  const { error: weightErr } = await supabase
    .from('weight_logs')
    .upsert(weightRows, { onConflict: 'user_id,log_date' });
  if (weightErr) throw weightErr;

  return true;
}
