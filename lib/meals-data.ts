export interface Meal {
  id: number
  name: string
  category: "breakfast" | "lunch" | "dinner"
  foods: string[]
  nutrition: {
    carbs: { source: string; description: string }[]
    protein: { source: string; description: string; grams?: number }[]
    fats?: { source: string; description: string }[]
    micronutrients: string[]
  }
  totalProtein: number
  totalCarbs: number
  totalFats: number
  calories: number
}

export const mealsDatabase: Meal[] = [
  // Breakfast
  {
    id: 1,
    name: "Chapati + Eggs + Milk",
    category: "breakfast",
    foods: ["Chapati", "Eggs", "Milk"],
    nutrition: {
      carbs: [{ source: "Chapati", description: "wheat flour, oil - energy, some fiber" }],
      protein: [
        { source: "Eggs", description: "high-quality complete protein, B-vitamins", grams: 12 },
        { source: "Milk", description: "~7g protein per 200ml, calcium", grams: 7 },
      ],
      fats: [{ source: "Egg yolk + oil", description: "healthy fats" }],
      micronutrients: ["Calcium", "Vitamin D", "B12", "Iron"],
    },
    totalProtein: 19,
    totalCarbs: 45,
    totalFats: 15,
    calories: 395,
  },
  {
    id: 2,
    name: "Spaghetti + Beef + Orange",
    category: "breakfast",
    foods: ["Spaghetti", "Beef", "Orange"],
    nutrition: {
      carbs: [{ source: "Spaghetti", description: "quick digesting energy for muscles" }],
      protein: [{ source: "Beef", description: "rich in protein, iron, zinc, B12", grams: 26 }],
      micronutrients: ["Vitamin C (Orange)", "Iron", "Zinc", "B12"],
    },
    totalProtein: 26,
    totalCarbs: 50,
    totalFats: 12,
    calories: 420,
  },
  {
    id: 3,
    name: "Ugali + Beans + Ripe Banana",
    category: "breakfast",
    foods: ["Ugali", "Beans", "Ripe Banana"],
    nutrition: {
      carbs: [
        { source: "Ugali", description: "slow energy, fiber" },
        { source: "Banana", description: "fast energy, potassium" },
      ],
      protein: [{ source: "Beans", description: "plant protein, fiber, B-vitamins", grams: 15 }],
      micronutrients: ["Magnesium", "Potassium", "Iron", "B-vitamins"],
    },
    totalProtein: 15,
    totalCarbs: 65,
    totalFats: 5,
    calories: 365,
  },
  // Lunch
  {
    id: 4,
    name: "Rice + Chicken + Spinach",
    category: "lunch",
    foods: ["Rice", "Chicken", "Spinach"],
    nutrition: {
      carbs: [{ source: "Rice", description: "energy, glycogen refill" }],
      protein: [{ source: "Chicken", description: "lean protein, low fat, B-vitamins", grams: 31 }],
      micronutrients: ["Iron (Spinach)", "Calcium", "Folate", "Vitamin A", "Vitamin C"],
    },
    totalProtein: 31,
    totalCarbs: 52,
    totalFats: 8,
    calories: 400,
  },
  {
    id: 5,
    name: "Ugali + Omena + Managu",
    category: "lunch",
    foods: ["Ugali", "Omena", "Managu"],
    nutrition: {
      carbs: [{ source: "Ugali", description: "slow release carbs" }],
      protein: [{ source: "Omena", description: "protein, calcium, omega-3s, Vitamin D", grams: 20 }],
      micronutrients: ["Calcium", "Omega-3", "Iron", "Vitamin D", "Antioxidants"],
    },
    totalProtein: 20,
    totalCarbs: 48,
    totalFats: 10,
    calories: 360,
  },
  {
    id: 6,
    name: "Cooked Bananas + Beef + Kunde",
    category: "lunch",
    foods: ["Cooked Bananas", "Beef", "Kunde"],
    nutrition: {
      carbs: [{ source: "Bananas", description: "carbs, potassium, magnesium" }],
      protein: [{ source: "Beef", description: "protein, iron, zinc, B12", grams: 26 }],
      micronutrients: ["Calcium (Kunde)", "Iron", "Fiber", "Vitamin A", "Vitamin C"],
    },
    totalProtein: 26,
    totalCarbs: 55,
    totalFats: 12,
    calories: 430,
  },
  // Dinner
  {
    id: 7,
    name: "Viazi + Fish + Kales",
    category: "dinner",
    foods: ["Viazi (boiled potatoes)", "Fish", "Kales"],
    nutrition: {
      carbs: [{ source: "Potatoes", description: "carbs, potassium, fiber" }],
      protein: [{ source: "Fish", description: "protein, omega-3 fats, selenium, iodine", grams: 22 }],
      micronutrients: ["Iron (Kales)", "Calcium", "Vitamin K", "Vitamin C", "Omega-3"],
    },
    totalProtein: 22,
    totalCarbs: 42,
    totalFats: 9,
    calories: 340,
  },
  {
    id: 8,
    name: "Ugali + Lentils + Cabbage",
    category: "dinner",
    foods: ["Ugali", "Lentils", "Cabbage"],
    nutrition: {
      carbs: [{ source: "Ugali", description: "slow digesting carbs, fiber" }],
      protein: [{ source: "Lentils", description: "plant protein, iron, fiber, folate", grams: 18 }],
      micronutrients: ["Iron", "Folate", "Fiber", "Vitamin C", "Antioxidants"],
    },
    totalProtein: 18,
    totalCarbs: 58,
    totalFats: 4,
    calories: 340,
  },
  {
    id: 9,
    name: "Rice + Ndegu + Orange",
    category: "dinner",
    foods: ["Rice", "Ndegu (green grams)", "Orange"],
    nutrition: {
      carbs: [{ source: "Rice", description: "energy for muscles" }],
      protein: [{ source: "Ndegu", description: "plant protein, iron, fiber, zinc", grams: 16 }],
      micronutrients: ["Vitamin C (Orange)", "Iron", "Zinc", "Fiber", "Antioxidants"],
    },
    totalProtein: 16,
    totalCarbs: 54,
    totalFats: 5,
    calories: 325,
  },
]

export function getMealsByCategory(category: "breakfast" | "lunch" | "dinner") {
  return mealsDatabase.filter((meal) => meal.category === category)
}

export function getMealById(id: number) {
  return mealsDatabase.find((meal) => meal.id === id)
}

export function calculateTotalNutrition(mealIds: number[]) {
  const meals = mealIds.map((id) => getMealById(id)).filter(Boolean) as Meal[]

  return meals.reduce(
    (total, meal) => ({
      protein: total.protein + meal.totalProtein,
      carbs: total.carbs + meal.totalCarbs,
      fats: total.fats + meal.totalFats,
      calories: total.calories + meal.calories,
    }),
    { protein: 0, carbs: 0, fats: 0, calories: 0 },
  )
}
