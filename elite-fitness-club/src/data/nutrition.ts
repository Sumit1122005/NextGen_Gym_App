export interface MealPlan {
  id: string;
  name: string;
  goal: string;
  calories: string;
  description: string;
  image: string;
  meals: { name: string; items: string }[];
}

export const mealPlans: MealPlan[] = [
  {
    id: "1",
    name: "Lean Muscle Builder",
    goal: "Muscle Gain",
    calories: "2600 - 2900 kcal",
    description:
      "A structured surplus plan with high protein targets to support consistent lean mass gain without excess fat.",
    image:
      "https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=1170&auto=format&fit=crop",
    meals: [
      { name: "Breakfast", items: "Oats, egg whites, banana, almond butter" },
      { name: "Lunch", items: "Grilled chicken, brown rice, mixed vegetables" },
      { name: "Snack", items: "Greek yogurt, mixed berries, walnuts" },
      { name: "Dinner", items: "Salmon, quinoa, roasted broccoli" },
    ],
  },
  {
    id: "2",
    name: "Fat Loss Reset",
    goal: "Fat Loss",
    calories: "1600 - 1900 kcal",
    description:
      "A sustainable deficit plan that keeps protein high to protect muscle while calories come down.",
    image:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=1170&auto=format&fit=crop",
    meals: [
      { name: "Breakfast", items: "Egg white omelet, spinach, avocado" },
      { name: "Lunch", items: "Turkey salad bowl, olive oil dressing" },
      { name: "Snack", items: "Protein shake, apple" },
      { name: "Dinner", items: "Grilled fish, steamed vegetables" },
    ],
  },
  {
    id: "3",
    name: "Performance Fuel",
    goal: "Athletic Performance",
    calories: "2800 - 3200 kcal",
    description:
      "Higher carbohydrate plan timed around training sessions to keep energy and output high.",
    image:
      "https://images.unsplash.com/photo-1547592180-85f173990554?q=80&w=1170&auto=format&fit=crop",
    meals: [
      { name: "Breakfast", items: "Oats, whey protein, mixed fruit" },
      { name: "Pre-Workout", items: "Banana, black coffee" },
      { name: "Post-Workout", items: "Chicken, white rice, cucumber salad" },
      { name: "Dinner", items: "Lean beef, sweet potato, greens" },
    ],
  },
];

export interface NutritionTip {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export const nutritionTips: NutritionTip[] = [
  {
    id: "1",
    title: "Protein First",
    description:
      "Build every meal around a protein source before adding carbs or fats.",
    icon: "Beef",
  },
  {
    id: "2",
    title: "Hydrate Consistently",
    description: "Aim for steady water intake throughout the day, not just around workouts.",
    icon: "Droplets",
  },
  {
    id: "3",
    title: "Whole Foods Majority",
    description:
      "Keep 80% of your intake from minimally processed whole foods.",
    icon: "Salad",
  },
  {
    id: "4",
    title: "Plan Ahead",
    description:
      "Prep meals in batches to remove decision fatigue during busy weekdays.",
    icon: "CalendarCheck",
  },
];
