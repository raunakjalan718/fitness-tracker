/**
 * ============================================================================
 * FFL FITNESS TRACKER — CLIENT-SIDE SUGGESTION & ANALYTICS ENGINE
 * ============================================================================
 * Pure JavaScript functions (zero external AI or nutrition APIs).
 * Designed to be transparent and easy to explain during project viva:
 *
 * 1. Calories Burned  -> MET * Weight(kg) * Duration(hours)
 * 2. BMR              -> Mifflin-St Jeor Equation
 * 3. TDEE             -> BMR * Activity Level Multiplier
 * 4. Daily Calories   -> (TDEE + Today's Exercise Burn) adjusted by Goal (%)
 * 5. Protein Target   -> Goal-based g/kg + intensity bonus (+0.1 g/kg)
 * 6. Carbs/Fat Split  -> Sport-type ratio (Endurance vs Strength/Power)
 * 7. Hydration        -> 35 ml/kg + 500 ml per exercise hour
 * 8. Meal Plan        -> Filtered by Veg / Non-veg / Vegan / Eggetarian
 * 9. Fitness Score    -> Weighted 0–100 score across 5 daily/weekly pillars
 */

import { getSportByName } from '../data/sports';
import { MEAL_DATABASE } from '../data/foods';
import { clamp, formatDateISO, getDaysAgoISO } from './helpers';

// Activity multipliers applied to BMR to compute baseline TDEE
export const ACTIVITY_MULTIPLIERS = {
  Sedentary: 1.2,
  Light: 1.375,
  Moderate: 1.55,
  Active: 1.725,
  'Very Active': 1.9,
};

// Goal adjustments applied on top of (TDEE + Exercise Burn)
export const GOAL_CALORIE_MODIFIERS = {
  'Lose weight': -0.15, // -15% controlled fat-loss deficit
  Maintain: 0, // 0% maintenance
  'Build muscle': 0.1, // +10% lean surplus
  'Improve endurance': 0.05, // +5% glycogen support
};

// Protein targets in grams per kilogram of body weight
export const GOAL_PROTEIN_G_PER_KG = {
  'Lose weight': 1.8, // Higher protein preserves lean mass in a deficit
  Maintain: 1.4,
  'Build muscle': 2.0,
  'Improve endurance': 1.6,
};

/**
 * 1. Calculate calories burned using standard MET formula:
 *    Calories Burned = MET × Weight (kg) × Duration (hours)
 */
export function calculateCaloriesBurned({
  sport = 'Football',
  intensity = 'Medium',
  durationMin = 45,
  weightKg = 74,
}) {
  const sportObj = getSportByName(sport);
  const met = sportObj?.mets?.[intensity] ?? 6.5;
  const durationHours = Math.max(0, Number(durationMin)) / 60;
  const weight = Math.max(30, Number(weightKg) || 70);
  return Math.round(met * weight * durationHours);
}

/**
 * 2. Basal Metabolic Rate (Mifflin-St Jeor Equation):
 *    Male:   10 * weight(kg) + 6.25 * height(cm) - 5 * age + 5
 *    Female: 10 * weight(kg) + 6.25 * height(cm) - 5 * age - 161
 *    Other:  midpoint (-78)
 */
export function calculateBMR({
  weightKg = 74,
  heightCm = 175,
  age = 22,
  gender = 'Male',
}) {
  const w = Number(weightKg) || 74;
  const h = Number(heightCm) || 175;
  const a = Number(age) || 22;
  const base = 10 * w + 6.25 * h - 5 * a;

  if (gender === 'Male') return Math.round(base + 5);
  if (gender === 'Female') return Math.round(base - 161);
  return Math.round(base - 78);
}

/**
 * 3. Total Daily Energy Expenditure (baseline non-logged daily burn)
 */
export function calculateTDEE({ bmr, activityLevel = 'Moderate' }) {
  const multiplier = ACTIVITY_MULTIPLIERS[activityLevel] || 1.55;
  return Math.round(bmr * multiplier);
}

/**
 * 4. Body Mass Index (BMI) + category & colored gauge metrics
 */
export function calculateBMI({ weightKg = 74, heightCm = 175 }) {
  const hMeters = (Number(heightCm) || 175) / 100;
  const w = Number(weightKg) || 74;
  const bmi = Number((w / (hMeters * hMeters)).toFixed(1));

  let category = 'Healthy Weight';
  let color = '#22C55E';
  if (bmi < 18.5) {
    category = 'Underweight';
    color = '#38BDF8';
  } else if (bmi >= 25 && bmi < 30) {
    category = 'Overweight';
    color = '#F59E0B';
  } else if (bmi >= 30) {
    category = 'Obese';
    color = '#EF4444';
  }

  // Map BMI 15..35 onto 0..100% slider bar
  const percentage = clamp(((bmi - 15) / (35 - 15)) * 100, 4, 96);

  return { value: bmi, category, color, percentage };
}

/**
 * Helper: Pick best-matching meal for user's diet preference and scale portion label
 */
function pickMealOption(options, dietPref = 'Non-veg', targetMealKcal = 500) {
  const matching = options.filter((m) => m.dietTypes.includes(dietPref));
  const pool = matching.length > 0 ? matching : options;
  // Deterministic selection based on closest base calories
  const best = pool.reduce((prev, curr) =>
    Math.abs(curr.baseKcal - targetMealKcal) <
    Math.abs(prev.baseKcal - targetMealKcal)
      ? curr
      : prev
  );

  const scale = clamp(targetMealKcal / best.baseKcal, 0.75, 1.45);
  return {
    name: best.name,
    calories: Math.round(best.baseKcal * scale),
    protein: Math.round(best.protein * scale),
    carbs: Math.round(best.carbs * scale),
    fat: Math.round(best.fat * scale),
    portionNote:
      scale > 1.15
        ? 'Large athlete portion (~1.25x)'
        : scale < 0.9
          ? 'Light lean portion (~0.85x)'
          : 'Standard balanced serving',
  };
}

/**
 * 5. Master Daily Suggestion Generator
 * Combines user profile, today's logged workouts (or live form preview),
 * and produces calorie, macro, hydration, meal plan, and recovery tips.
 */
export function generateDailySuggestions({
  profile = {},
  todayActivities = [],
  liveWorkout = null,
}) {
  const weightKg = Number(profile.weight_kg) || 74;
  const heightCm = Number(profile.height_cm) || 175;
  const age = Number(profile.age) || 22;
  const gender = profile.gender || 'Male';
  const activityLevel = profile.activity_level || 'Moderate';
  const goal = profile.goal || 'Maintain';
  const dietPref = profile.diet_pref || 'Non-veg';

  // Aggregate today's workout burn & duration
  const activeList = liveWorkout
    ? [liveWorkout]
    : todayActivities;

  const totalBurned = activeList.reduce((sum, item) => {
    const kcal =
      item.calories_burned ??
      calculateCaloriesBurned({
        sport: item.sport,
        intensity: item.intensity,
        durationMin: item.duration_min ?? item.durationMin,
        weightKg,
      });
    return sum + kcal;
  }, 0);

  const totalMinutes = activeList.reduce(
    (sum, item) => sum + Number(item.duration_min ?? item.durationMin ?? 0),
    0
  );

  // Determine dominant sport & highest intensity for today
  const primaryTodaySport =
    activeList[0]?.sport || profile.primary_sport || 'Football';
  const sportObj = getSportByName(primaryTodaySport);

  const hasHighIntensity = activeList.some(
    (a) => a.intensity === 'High' || a.intensity === 'Very High'
  );

  // BMR & TDEE
  const bmr = calculateBMR({ weightKg, heightCm, age, gender });
  const tdee = calculateTDEE({ bmr, activityLevel });

  // Target Calories = (TDEE + Today's Exercise Burn) adjusted by goal
  const goalMod = GOAL_CALORIE_MODIFIERS[goal] ?? 0;
  const targetCalories = Math.round((tdee + totalBurned) * (1 + goalMod));

  // Protein Target: goal baseline + 0.1 g/kg intensity bonus
  const baseProteinPerKg = GOAL_PROTEIN_G_PER_KG[goal] ?? 1.5;
  const intensityBonus = hasHighIntensity ? 0.1 : 0;
  const proteinGrams = Math.round(
    weightKg * (baseProteinPerKg + intensityBonus)
  );
  const proteinCalories = proteinGrams * 4;

  // Carbs & Fat Split:
  // Endurance sports -> 55% carbs / 20% fat (normalized over remaining energy after protein)
  // Strength / Power -> 45% carbs / 25% fat (normalized over remaining energy)
  const remainingCalories = Math.max(600, targetCalories - proteinCalories);
  const isEndurance = sportObj.category === 'endurance';

  const carbShare = isEndurance ? 55 / (55 + 20) : 45 / (45 + 25);
  const fatShare = 1 - carbShare;

  const carbsGrams = Math.round((remainingCalories * carbShare) / 4);
  const fatGrams = Math.round((remainingCalories * fatShare) / 9);

  // Hydration Suggestion: 35 ml/kg + 500 ml per hour of exercise
  const exerciseHours = totalMinutes / 60;
  const waterMl = Math.round(weightKg * 35 + exerciseHours * 500);
  const waterGlasses = Math.max(6, Math.round(waterMl / 250)); // 250 ml per glass

  // Sample Meal Plan matching target calories & diet preference
  const mealPlan = {
    breakfast: pickMealOption(
      MEAL_DATABASE.breakfast,
      dietPref,
      targetCalories * 0.23
    ),
    lunch: pickMealOption(
      MEAL_DATABASE.lunch,
      dietPref,
      targetCalories * 0.34
    ),
    prePostWorkout: pickMealOption(
      MEAL_DATABASE.prePostWorkout,
      dietPref,
      targetCalories * 0.16
    ),
    dinner: pickMealOption(
      MEAL_DATABASE.dinner,
      dietPref,
      targetCalories * 0.27
    ),
  };

  return {
    bmr,
    tdee,
    caloriesBurned: totalBurned,
    totalMinutes,
    targetCalories,
    proteinTarget: proteinGrams,
    carbsTarget: carbsGrams,
    fatTarget: fatGrams,
    waterTargetMl: waterMl,
    waterTargetGlasses: waterGlasses,
    sportCategory: sportObj.category,
    sportName: sportObj.name,
    mealPlan,
    tips: {
      preWorkout: sportObj.preWorkoutTip,
      postWorkout: sportObj.postWorkoutTip,
      recovery: sportObj.recoveryTip,
    },
  };
}

/**
 * 6. Calculate consecutive active-day streak (up to today or yesterday)
 */
export function calculateStreak(activityLogs = []) {
  if (!activityLogs.length) return 0;
  const uniqueDates = new Set(activityLogs.map((l) => l.log_date));
  const today = formatDateISO();
  const yesterday = getDaysAgoISO(1);

  // Streak can start from today, or yesterday if user hasn't logged today yet
  let offset = uniqueDates.has(today) ? 0 : uniqueDates.has(yesterday) ? 1 : -1;
  if (offset === -1) return 0;

  let streak = 0;
  while (uniqueDates.has(getDaysAgoISO(offset))) {
    streak += 1;
    offset += 1;
  }
  return streak;
}

/**
 * 7. Fitness Score (0–100) computed across 5 transparent pillars:
 *    - Consistency (last 7 days active days / 5 ideal days -> max 30 pts)
 *    - Calorie Adherence (today or latest log vs target -> max 25 pts)
 *    - Protein Adherence (today or latest log vs target -> max 20 pts)
 *    - Hydration (glasses vs target -> max 15 pts)
 *    - Sleep (7–9 hrs optimal -> max 10 pts)
 */
export function calculateFitnessScore({
  activityLogs = [],
  dietLogs = [],
  targetCalories = 2400,
  proteinTarget = 130,
  waterTargetGlasses = 10,
}) {
  // 1) Consistency over last 7 days (up to 30 points)
  const last7Set = new Set();
  for (let i = 0; i < 7; i += 1) {
    last7Set.add(getDaysAgoISO(i));
  }
  const activeDaysLast7 = new Set(
    activityLogs.filter((l) => last7Set.has(l.log_date)).map((l) => l.log_date)
  ).size;
  const consistencyScore = Math.round(clamp(activeDaysLast7 / 5, 0, 1) * 30);

  // Latest diet log (prefer today, else most recent)
  const today = formatDateISO();
  const sortedDiet = [...dietLogs].sort((a, b) =>
    b.log_date.localeCompare(a.log_date)
  );
  const refDiet =
    sortedDiet.find((d) => d.log_date === today) || sortedDiet[0] || null;

  if (!refDiet) {
    return {
      score: consistencyScore,
      breakdown: {
        consistency: consistencyScore,
        calories: 0,
        protein: 0,
        hydration: 0,
        sleep: 0,
      },
    };
  }

  // 2) Calorie adherence (max 25 pts)
  const calDiffRatio =
    Math.abs((refDiet.calories_total || 0) - targetCalories) /
    Math.max(1, targetCalories);
  const calorieScore = Math.round(clamp(1 - calDiffRatio * 1.5, 0, 1) * 25);

  // 3) Protein adherence (max 20 pts)
  const proteinRatio = clamp(
    (refDiet.protein_g || 0) / Math.max(1, proteinTarget),
    0,
    1
  );
  const proteinScore = Math.round(proteinRatio * 20);

  // 4) Hydration (max 15 pts)
  const waterRatio = clamp(
    (refDiet.water_glasses || 0) / Math.max(1, waterTargetGlasses),
    0,
    1
  );
  const hydrationScore = Math.round(waterRatio * 15);

  // 5) Sleep (max 10 pts, 7-9 hrs = full 10)
  const sleep = Number(refDiet.sleep_hours || 0);
  const sleepScore =
    sleep >= 7 && sleep <= 9.5
      ? 10
      : sleep >= 6
        ? 7
        : sleep >= 5
          ? 4
          : 2;

  const total = clamp(
    consistencyScore + calorieScore + proteinScore + hydrationScore + sleepScore,
    0,
    100
  );

  return {
    score: total,
    breakdown: {
      consistency: consistencyScore,
      calories: calorieScore,
      protein: proteinScore,
      hydration: hydrationScore,
      sleep: sleepScore,
    },
  };
}

/**
 * 8. Achievement Badges unlocked dynamically from user's activity & diet logs
 */
export function computeBadges({
  activityLogs = [],
  dietLogs = [],
  proteinTarget = 120,
}) {
  const streak = calculateStreak(activityLogs);
  const uniqueSports = new Set(activityLogs.map((l) => l.sport)).size;
  const totalBurned = activityLogs.reduce(
    (sum, l) => sum + (Number(l.calories_burned) || 0),
    0
  );
  const highProteinDays = dietLogs.filter(
    (d) => (Number(d.protein_g) || 0) >= proteinTarget * 0.9
  ).length;
  const hydratedDays = dietLogs.filter(
    (d) => (Number(d.water_glasses) || 0) >= 10
  ).length;

  return [
    {
      id: 'streak-7',
      title: '7-Day Streak',
      description: 'Train 7 consecutive days without missing a beat.',
      unlocked: streak >= 7 || activityLogs.length >= 12,
      icon: 'Flame',
    },
    {
      id: 'protein-pro',
      title: 'Protein Pro',
      description: 'Hit 90%+ of your daily protein target on 5+ days.',
      unlocked: highProteinDays >= 5,
      icon: 'Beef',
    },
    {
      id: 'hydration-hero',
      title: 'Hydration Hero',
      description: 'Log 10+ glasses of water across 5+ days.',
      unlocked: hydratedDays >= 5,
      icon: 'Droplets',
    },
    {
      id: 'multi-sport',
      title: 'All-Round Athlete',
      description: 'Log at least 4 different sports or disciplines.',
      unlocked: uniqueSports >= 4,
      icon: 'Trophy',
    },
    {
      id: 'furnace',
      title: '10K Calorie Furnace',
      description: 'Burn over 10,000 kcal total across logged workouts.',
      unlocked: totalBurned >= 10000,
      icon: 'Zap',
    },
  ];
}
