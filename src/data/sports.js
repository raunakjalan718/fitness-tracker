/**
 * Complete list of 15 supported sports, dynamic positions/roles,
 * MET (Metabolic Equivalent of Task) values by intensity,
 * sport energy classification (endurance vs strength/power),
 * and sport-specific nutrition/recovery guidance.
 */

export const INTENSITY_LEVELS = ['Low', 'Medium', 'High', 'Very High'];

export const SPORTS_LIST = [
  {
    name: 'Football',
    emoji: '⚽',
    category: 'endurance',
    positions: ['Goalkeeper', 'Defender', 'Midfielder', 'Winger', 'Striker'],
    mets: { Low: 5.5, Medium: 7.5, High: 9.8, 'Very High': 11.5 },
    preWorkoutTip:
      'Consume fast-digesting carbs (banana + oats or toast) 60–90 min before kick-off to top up muscle glycogen.',
    postWorkoutTip:
      'Prioritize a 3:1 carb-to-protein recovery meal within 45 min (e.g., rice/roti + lean protein + electrolytes).',
    recoveryTip:
      'Focus on hip flexor mobility, calf foam rolling, and 500–750 ml electrolyte rehydration.',
  },
  {
    name: 'Cricket',
    emoji: '🏏',
    category: 'endurance',
    positions: ['Batsman', 'Bowler (Fast)', 'Bowler (Spin)', 'All-rounder', 'Wicket-keeper'],
    mets: { Low: 4.0, Medium: 5.5, High: 7.2, 'Very High': 8.8 },
    preWorkoutTip:
      'Eat steady-release complex carbs and hydrate early—especially before long fielding or bowling spells.',
    postWorkoutTip:
      'Replenish electrolytes and pair 25–30g protein with complex carbs to repair shoulder & hamstring fatigue.',
    recoveryTip:
      'Do thoracic rotation stretches and shoulder band external rotations after intense bowling/throwing.',
  },
  {
    name: 'Basketball',
    emoji: '🏀',
    category: 'endurance',
    positions: ['Point Guard', 'Shooting Guard', 'Small Forward', 'Power Forward', 'Center'],
    mets: { Low: 5.0, Medium: 7.0, High: 9.0, 'Very High': 10.8 },
    preWorkoutTip:
      'Light carb-rich snack (banana + honey or fruit smoothie) 45–60 min pre-court for explosive vertical energy.',
    postWorkoutTip:
      'Combine 30g fast protein with simple + complex carbs to support repeated sprint recovery.',
    recoveryTip:
      'Decompress knees and ankles with calf stretches, quad rolling, and elevating legs for 10 minutes.',
  },
  {
    name: 'Badminton',
    emoji: '🏸',
    category: 'endurance',
    positions: ['Singles', 'Doubles'],
    mets: { Low: 4.5, Medium: 6.2, High: 8.0, 'Very High': 9.8 },
    preWorkoutTip:
      'Keep meals light and high in carbs 60–90 min before rallies so rapid court lunges feel effortless.',
    postWorkoutTip:
      'Hydrate with electrolytes and eat lean protein + carbs to recover fast-twitch lunge muscles.',
    recoveryTip:
      'Stretch forearms, wrists, glutes, and Achilles tendons after high-tempo footwork drills.',
  },
  {
    name: 'Tennis',
    emoji: '🎾',
    category: 'endurance',
    positions: ['Singles', 'Doubles'],
    mets: { Low: 4.8, Medium: 6.8, High: 8.5, 'Very High': 10.0 },
    preWorkoutTip:
      'Fuel with complex carbs and a pinch of sodium before long 3-set matches.',
    postWorkoutTip:
      'Restore glycogen and fluids within 30–45 min using fruit, curd/yogurt, or a balanced rice & protein bowl.',
    recoveryTip:
      'Perform rotator cuff mobility and lower-back twists to balance unilateral swing strain.',
  },
  {
    name: 'Volleyball',
    emoji: '🏐',
    category: 'strength',
    positions: ['Setter', 'Libero', 'Spiker', 'Blocker'],
    mets: { Low: 3.8, Medium: 5.5, High: 7.5, 'Very High': 9.0 },
    preWorkoutTip:
      'A moderate-carb snack with small protein (peanut butter banana toast) fuels jumping & lateral dives.',
    postWorkoutTip:
      'Aim for 25–35g quality protein after jumping sessions to support tendon and quad repair.',
    recoveryTip:
      'Ice/massage patellar tendons if volume was high and stretch shoulders and lats.',
  },
  {
    name: 'Swimming',
    emoji: '🏊',
    category: 'endurance',
    positions: ['Freestyle', 'Breaststroke', 'Butterfly', 'Backstroke'],
    mets: { Low: 5.8, Medium: 8.0, High: 10.0, 'Very High': 12.0 },
    preWorkoutTip:
      'Avoid heavy fats pre-pool; opt for easily digestible fruit or oats 60 min before laps.',
    postWorkoutTip:
      'Swimming suppresses thirst cues—drink 500 ml water + eat high-protein & carb recovery food immediately.',
    recoveryTip:
      'Open up lats and chest with doorway pec stretches and gentle thoracic extensions.',
  },
  {
    name: 'Running',
    emoji: '🏃',
    category: 'endurance',
    positions: ['Sprinter', 'Middle-distance', 'Long-distance'],
    mets: { Low: 6.5, Medium: 9.0, High: 11.2, 'Very High': 13.5 },
    preWorkoutTip:
      'Take 30–50g easy carbs (banana/dates) 30–60 min before tempo or interval runs.',
    postWorkoutTip:
      'Refuel glycogen rapidly with a 3:1 carb-to-protein ratio and add magnesium/potassium-rich foods.',
    recoveryTip:
      'Roll calves, hamstrings, and IT bands; include 10 min gentle walking cooldown.',
  },
  {
    name: 'Cycling',
    emoji: '🚴',
    category: 'endurance',
    positions: ['Road Endurance', 'Sprint / Track', 'Mountain / Trail', 'Indoor Spin'],
    mets: { Low: 5.5, Medium: 7.8, High: 10.0, 'Very High': 12.5 },
    preWorkoutTip:
      'Load slow-burning carbs (oats or brown rice) 90 min before climbs or long rides.',
    postWorkoutTip:
      'Replenish legs with high-carb grains + whey/paneer/eggs within 45 min of dismounting.',
    recoveryTip:
      'Counter seated posture with hip-flexor lunges, hamstring stretches, and lower-back decompression.',
  },
  {
    name: 'Hockey',
    emoji: '🏑',
    category: 'endurance',
    positions: ['Goalkeeper', 'Defender', 'Midfielder', 'Forward'],
    mets: { Low: 5.5, Medium: 7.8, High: 9.5, 'Very High': 11.2 },
    preWorkoutTip:
      'Carb-heavy pre-match meal 2 hours out, plus a quick fruit snack 30 min prior to push-back.',
    postWorkoutTip:
      'Prioritize fluid replacement and protein + carbs to recover from bent-over sprint posture.',
    recoveryTip:
      'Stretch lower back, glutes, and adductors thoroughly after turf sessions.',
  },
  {
    name: 'Kabaddi',
    emoji: '🤼',
    category: 'strength',
    positions: ['Raider', 'Defender (Corner)', 'Defender (Cover)', 'All-rounder'],
    mets: { Low: 6.0, Medium: 8.2, High: 10.2, 'Very High': 12.2 },
    preWorkoutTip:
      'Fuel explosive breath-hold raids with complex carbs + electrolytes 90 min prior.',
    postWorkoutTip:
      'High-protein meal (eggs/chicken/paneer/soya + dal-rice) to repair grappling muscle micro-tears.',
    recoveryTip:
      'Perform neck, shoulder, and hip mobility drills plus deep diaphragmatic breathing.',
  },
  {
    name: 'Gym/Weight Training',
    emoji: '🏋️',
    category: 'strength',
    positions: ['Hypertrophy / Split', 'Strength / Powerlifting', 'Full Body Conditioning', 'Calisthenics'],
    mets: { Low: 3.8, Medium: 5.5, High: 7.2, 'Very High': 8.5 },
    preWorkoutTip:
      'Eat 20g protein + 30–40g carbs 60–90 min before lifting to maximize strength output and reduce breakdown.',
    postWorkoutTip:
      'Consume 25–40g complete protein (whey, eggs, chicken, paneer/tofu) + carbs within 1 hour.',
    recoveryTip:
      'Target 7.5–9 hours of sleep for optimal muscle protein synthesis and CNS recovery.',
  },
  {
    name: 'Yoga',
    emoji: '🧘',
    category: 'strength',
    positions: ['Hatha / Mobility', 'Vinyasa Flow', 'Power / Ashtanga', 'Recovery & Breathwork'],
    mets: { Low: 2.5, Medium: 3.5, High: 4.8, 'Very High': 6.0 },
    preWorkoutTip:
      'Practice on a light stomach—only small fruit or herbal tea 45 min beforehand.',
    postWorkoutTip:
      'Nourish with fresh whole foods, leafy greens, and balanced plant/dairy protein.',
    recoveryTip:
      'Stay hydrated with warm water or lemon water and keep evening screen exposure low.',
  },
  {
    name: 'Athletics (Track & Field)',
    emoji: '🏅',
    category: 'endurance',
    positions: ['Sprints (100m-400m)', 'Middle/Long Distance', 'Jumps (Long/High/Triple)', 'Throws (Shot/Javelin/Discus)'],
    mets: { Low: 5.5, Medium: 8.0, High: 10.5, 'Very High': 12.8 },
    preWorkoutTip:
      'Time high-GI carbs 45 min before track repeats or explosive field attempts.',
    postWorkoutTip:
      'Pair 30g protein with clean carbs and creatine-friendly hydration post-session.',
    recoveryTip:
      'Prioritize hamstring & ankle mobility plus contrast showers after CNS-taxing sprints.',
  },
  {
    name: 'Table Tennis',
    emoji: '🏓',
    category: 'strength',
    positions: ['Singles', 'Doubles'],
    mets: { Low: 3.5, Medium: 4.5, High: 5.8, 'Very High': 7.0 },
    preWorkoutTip:
      'Maintain sharp reaction focus with steady blood sugar—avoid heavy sugary meals pre-match.',
    postWorkoutTip:
      'Light protein + hydration keeps recovery crisp across multi-round tournaments.',
    recoveryTip:
      'Release wrist, forearm, and lower-back tension with gentle rotational mobility.',
  },
];

export const getSportByName = (name) =>
  SPORTS_LIST.find((s) => s.name === name) || SPORTS_LIST[0];
