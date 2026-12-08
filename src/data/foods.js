/**
 * Quick-add food chips & Indian-friendly meal database used by:
 * 1) Log Activity & Diet quick-add chips (/log)
 * 2) Client-side personalized meal plan generator (src/utils/fitness.js)
 */

export const QUICK_ADD_FOODS = [
  { id: 'oats', name: 'Oats (60g + Milk)', calories: 290, protein: 11, carbs: 46, fat: 6, meal: 'Breakfast' },
  { id: 'eggs', name: 'Boiled Eggs (3)', calories: 230, protein: 19, carbs: 2, fat: 15, meal: 'Breakfast' },
  { id: 'chicken', name: 'Chicken Breast (150g)', calories: 248, protein: 46, carbs: 0, fat: 5, meal: 'Lunch' },
  { id: 'paneer', name: 'Grilled Paneer (120g)', calories: 318, protein: 22, carbs: 4, fat: 24, meal: 'Lunch' },
  { id: 'dal', name: 'Tadka Dal (1 bowl)', calories: 180, protein: 10, carbs: 26, fat: 4, meal: 'Lunch' },
  { id: 'rice', name: 'Steamed Rice (1.5 cup)', calories: 300, protein: 6, carbs: 66, fat: 1, meal: 'Lunch' },
  { id: 'roti', name: 'Whole Wheat Roti (2)', calories: 210, protein: 7, carbs: 42, fat: 2, meal: 'Dinner' },
  { id: 'banana', name: 'Banana (1 large)', calories: 110, protein: 1, carbs: 28, fat: 0, meal: 'Snacks' },
  { id: 'whey', name: 'Whey Shake (1 scoop)', calories: 130, protein: 25, carbs: 3, fat: 2, meal: 'Snacks' },
  { id: 'curd', name: 'Greek Curd / Dahi (200g)', calories: 150, protein: 12, carbs: 9, fat: 6, meal: 'Snacks' },
  { id: 'almonds', name: 'Almonds (20g)', calories: 120, protein: 4, carbs: 4, fat: 10, meal: 'Snacks' },
  { id: 'poha', name: 'Vegetable Poha (1 plate)', calories: 270, protein: 6, carbs: 48, fat: 6, meal: 'Breakfast' },
];

/**
 * Structured meal templates filtered by diet preference (Veg, Non-veg, Vegan, Eggetarian)
 * and scaled cleanly in fitness.js to match target daily calories & protein.
 */
export const MEAL_DATABASE = {
  breakfast: [
    {
      name: 'Masala Oats + 3 Egg Whites + 1 Whole Egg',
      dietTypes: ['Non-veg', 'Eggetarian'],
      baseKcal: 420,
      protein: 26,
      carbs: 48,
      fat: 12,
    },
    {
      name: 'Protein Oats with Soy/Almond Milk, Banana & Chia Seeds',
      dietTypes: ['Veg', 'Vegan', 'Eggetarian', 'Non-veg'],
      baseKcal: 410,
      protein: 18,
      carbs: 62,
      fat: 9,
    },
    {
      name: 'Moong Dal Chilla (2) with Mint Chutney & Curd',
      dietTypes: ['Veg', 'Eggetarian'],
      baseKcal: 380,
      protein: 21,
      carbs: 46,
      fat: 10,
    },
    {
      name: 'Tofu Scramble + Multigrain Toast + Peanut Butter',
      dietTypes: ['Vegan', 'Veg'],
      baseKcal: 430,
      protein: 24,
      carbs: 44,
      fat: 16,
    },
  ],
  lunch: [
    {
      name: 'Grilled Chicken Breast (180g), Steamed Rice, Dal & Kachumber Salad',
      dietTypes: ['Non-veg'],
      baseKcal: 650,
      protein: 52,
      carbs: 72,
      fat: 14,
    },
    {
      name: 'Paneer Bhurji (150g), 2 Whole Wheat Rotis, Dal Tadka & Curd',
      dietTypes: ['Veg', 'Eggetarian'],
      baseKcal: 640,
      protein: 34,
      carbs: 68,
      fat: 24,
    },
    {
      name: 'Egg Curry (3 Eggs), Jeera Rice, Mixed Veg & Raita',
      dietTypes: ['Eggetarian', 'Non-veg'],
      baseKcal: 620,
      protein: 30,
      carbs: 70,
      fat: 22,
    },
    {
      name: 'Soya Chunks Masala (60g dry), Brown Rice & Rajma Bowl',
      dietTypes: ['Vegan', 'Veg'],
      baseKcal: 610,
      protein: 38,
      carbs: 84,
      fat: 10,
    },
  ],
  prePostWorkout: [
    {
      name: 'Banana + Whey Protein Shake (1 scoop) + 10 Almonds',
      dietTypes: ['Veg', 'Non-veg', 'Eggetarian'],
      baseKcal: 310,
      protein: 28,
      carbs: 34,
      fat: 7,
    },
    {
      name: 'Roasted Chana + Sprouts Chaat + Plant Protein Shake',
      dietTypes: ['Vegan', 'Veg'],
      baseKcal: 320,
      protein: 26,
      carbs: 40,
      fat: 6,
    },
    {
      name: 'Boiled Eggs (2) + Sweet Potato Chaat with Lemon',
      dietTypes: ['Eggetarian', 'Non-veg'],
      baseKcal: 310,
      protein: 16,
      carbs: 38,
      fat: 10,
    },
  ],
  dinner: [
    {
      name: 'Tandoori Chicken / Fish Tikka (180g) + 2 Rotis + Stir-fried Veggies',
      dietTypes: ['Non-veg'],
      baseKcal: 540,
      protein: 45,
      carbs: 48,
      fat: 16,
    },
    {
      name: 'Palak Paneer / Low-oil Paneer Tikka + 2 Rotis + Cucumber Salad',
      dietTypes: ['Veg', 'Eggetarian'],
      baseKcal: 530,
      protein: 28,
      carbs: 52,
      fat: 22,
    },
    {
      name: 'Egg Bhurji (3 Eggs) + 2 Multigrain Rotis + Sauteed Spinach',
      dietTypes: ['Eggetarian', 'Non-veg'],
      baseKcal: 500,
      protein: 27,
      carbs: 46,
      fat: 20,
    },
    {
      name: 'Tofu & Chickpea Stir-Fry + Quinoa/Millet Khichdi',
      dietTypes: ['Vegan', 'Veg'],
      baseKcal: 520,
      protein: 29,
      carbs: 66,
      fat: 14,
    },
  ],
};
