export interface Exercise {
  id: string
  name: string
  muscleGroup: "chest" | "back" | "legs" | "shoulders" | "arms" | "core" | "cardio"
  equipment?: string
  description?: string
}

export const exerciseDatabase: Exercise[] = [
  // Chest
  { id: "1", name: "Bench Press", muscleGroup: "chest", equipment: "Barbell" },
  { id: "2", name: "Push-ups", muscleGroup: "chest", equipment: "Bodyweight" },
  { id: "3", name: "Dumbbell Flyes", muscleGroup: "chest", equipment: "Dumbbells" },
  { id: "4", name: "Incline Press", muscleGroup: "chest", equipment: "Barbell/Dumbbells" },

  // Back
  { id: "5", name: "Pull-ups", muscleGroup: "back", equipment: "Bodyweight" },
  { id: "6", name: "Deadlifts", muscleGroup: "back", equipment: "Barbell" },
  { id: "7", name: "Bent Over Rows", muscleGroup: "back", equipment: "Barbell" },
  { id: "8", name: "Lat Pulldowns", muscleGroup: "back", equipment: "Cable Machine" },

  // Legs
  { id: "9", name: "Squats", muscleGroup: "legs", equipment: "Barbell" },
  { id: "10", name: "Lunges", muscleGroup: "legs", equipment: "Bodyweight/Dumbbells" },
  { id: "11", name: "Leg Press", muscleGroup: "legs", equipment: "Machine" },
  { id: "12", name: "Romanian Deadlifts", muscleGroup: "legs", equipment: "Barbell" },

  // Shoulders
  { id: "13", name: "Overhead Press", muscleGroup: "shoulders", equipment: "Barbell" },
  { id: "14", name: "Lateral Raises", muscleGroup: "shoulders", equipment: "Dumbbells" },
  { id: "15", name: "Front Raises", muscleGroup: "shoulders", equipment: "Dumbbells" },
  { id: "16", name: "Face Pulls", muscleGroup: "shoulders", equipment: "Cable Machine" },

  // Arms
  { id: "17", name: "Bicep Curls", muscleGroup: "arms", equipment: "Dumbbells" },
  { id: "18", name: "Tricep Dips", muscleGroup: "arms", equipment: "Bodyweight" },
  { id: "19", name: "Hammer Curls", muscleGroup: "arms", equipment: "Dumbbells" },
  { id: "20", name: "Tricep Extensions", muscleGroup: "arms", equipment: "Dumbbells/Cable" },

  // Core
  { id: "21", name: "Planks", muscleGroup: "core", equipment: "Bodyweight" },
  { id: "22", name: "Crunches", muscleGroup: "core", equipment: "Bodyweight" },
  { id: "23", name: "Russian Twists", muscleGroup: "core", equipment: "Bodyweight/Weight" },
  { id: "24", name: "Leg Raises", muscleGroup: "core", equipment: "Bodyweight" },

  // Cardio
  { id: "25", name: "Running", muscleGroup: "cardio", equipment: "None" },
  { id: "26", name: "Cycling", muscleGroup: "cardio", equipment: "Bike" },
  { id: "27", name: "Jump Rope", muscleGroup: "cardio", equipment: "Jump Rope" },
  { id: "28", name: "Burpees", muscleGroup: "cardio", equipment: "Bodyweight" },
]

export function getExercisesByMuscleGroup(muscleGroup: Exercise["muscleGroup"]) {
  return exerciseDatabase.filter((ex) => ex.muscleGroup === muscleGroup)
}

export function getExerciseById(id: string) {
  return exerciseDatabase.find((ex) => ex.id === id)
}
