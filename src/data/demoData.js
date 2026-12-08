/**
 * 30-day realistic sample dataset for FFL Fitness Tracker.
 * Dates are computed relative to today so charts and "Today" views are always live.
 */

import { getDaysAgoISO } from '../utils/helpers';
import { calculateCaloriesBurned } from '../utils/fitness';

export const DEMO_USER = {
  id: 'demo-user-ffl-001',
  email: 'demo@ffl.com',
  full_name: 'Arjun Mehta',
};

export const DEMO_PROFILE = {
  id: 'demo-user-ffl-001',
  full_name: 'Arjun Mehta',
  avatar: 'bolt',
  age: 22,
  gender: 'Male',
  height_cm: 177,
  weight_kg: 75.5,
  target_weight_kg: 73.0,
  primary_sport: 'Football',
  position: 'Midfielder',
  activity_level: 'Active',
  goal: 'Lose weight',
  diet_pref: 'Non-veg',
  allergies: 'None',
  onboarding_complete: true,
};

const ACTIVITY_PATTERN = [
  { sport: 'Football', position: 'Midfielder', duration_min: 75, intensity: 'High', notes: 'Full-pitch 7v7 scrimmage + sprint intervals' },
  { sport: 'Gym/Weight Training', position: 'Strength / Powerlifting', duration_min: 55, intensity: 'High', notes: 'Lower body squats, RDLs & core' },
  { sport: 'Running', position: 'Middle-distance', duration_min: 40, intensity: 'Medium', notes: '5km tempo pace around campus track' },
  { sport: 'Badminton', position: 'Singles', duration_min: 60, intensity: 'High', notes: 'Fast footwork & net rallies' },
  { sport: 'Swimming', position: 'Freestyle', duration_min: 45, intensity: 'Medium', notes: '1500m endurance laps + cooldown' },
  { sport: 'Yoga', position: 'Vinyasa Flow', duration_min: 35, intensity: 'Low', notes: 'Active mobility & hip-flexor recovery' },
  { sport: 'Cricket', position: 'All-rounder', duration_min: 90, intensity: 'Medium', notes: 'Net batting + fielding agility drills' },
  { sport: 'Cycling', position: 'Road Endurance', duration_min: 50, intensity: 'High', notes: 'Morning hill climb intervals' },
  { sport: 'Basketball', position: 'Point Guard', duration_min: 65, intensity: 'Very High', notes: 'Full-court pick-up + suicide sprints' },
];

export function generateDemoDataset() {
  const activityLogs = [];
  const dietLogs = [];
  const weightLogs = [];

  // Build 30 days of logs from day 29 ago up to day 0 (today)
  for (let daysAgo = 29; daysAgo >= 0; daysAgo -= 1) {
    const date = getDaysAgoISO(daysAgo);
    // Gradual weight reduction 78.0 -> 75.5 kg with realistic slight fluctuations
    const progressRatio = (29 - daysAgo) / 29;
    const microWave = Math.sin(daysAgo * 0.7) * 0.15;
    const currentWeight = Number(
      (78.0 - progressRatio * 2.5 + microWave).toFixed(1)
    );

    // Log weight every 2 days plus today
    if (daysAgo % 2 === 0 || daysAgo === 0) {
      weightLogs.push({
        id: `demo-w-${daysAgo}`,
        user_id: DEMO_USER.id,
        log_date: date,
        weight_kg: daysAgo === 0 ? 75.5 : currentWeight,
      });
    }

    // Include 26 active days out of 30 (leave 4 rest days in the past, always keep last 7 days active for streak!)
    const isRestDay = daysAgo > 7 && (daysAgo === 11 || daysAgo === 18 || daysAgo === 24);
    let burnedToday = 0;

    if (!isRestDay) {
      const template = ACTIVITY_PATTERN[(29 - daysAgo) % ACTIVITY_PATTERN.length];
      const burned = calculateCaloriesBurned({
        sport: template.sport,
        intensity: template.intensity,
        durationMin: template.duration_min,
        weightKg: currentWeight,
      });
      burnedToday = burned;

      activityLogs.push({
        id: `demo-act-${daysAgo}`,
        user_id: DEMO_USER.id,
        log_date: date,
        sport: template.sport,
        position: template.position,
        duration_min: template.duration_min,
        intensity: template.intensity,
        calories_burned: burned,
        notes: template.notes,
        created_at: `${date}T18:30:00.000Z`,
      });
    }

    // Diet log for every day (realistic macros aligned around ~2350-2650 kcal)
    const breakfast = 440 + ((daysAgo * 23) % 120);
    const lunch = 680 + ((daysAgo * 31) % 160);
    const snacks = 310 + ((daysAgo * 17) % 130);
    const dinner = 560 + ((daysAgo * 29) % 150) + (burnedToday > 500 ? 140 : 0);
    const totalCal = breakfast + lunch + snacks + dinner;

    dietLogs.push({
      id: `demo-diet-${daysAgo}`,
      user_id: DEMO_USER.id,
      log_date: date,
      breakfast_kcal: breakfast,
      lunch_kcal: lunch,
      snacks_kcal: snacks,
      dinner_kcal: dinner,
      calories_total: totalCal,
      protein_g: 128 + ((daysAgo * 7) % 28),
      carbs_g: 245 + ((daysAgo * 13) % 55),
      fat_g: 62 + ((daysAgo * 5) % 18),
      water_glasses: 9 + (daysAgo % 4),
      sleep_hours: Number((7.2 + (daysAgo % 4) * 0.4).toFixed(1)),
      created_at: `${date}T21:00:00.000Z`,
    });
  }

  // Sort logs newest-first for activity & diet, oldest-first for weight trend
  return {
    profile: { ...DEMO_PROFILE },
    activityLogs: activityLogs.reverse(),
    dietLogs: dietLogs.reverse(),
    weightLogs,
  };
}
