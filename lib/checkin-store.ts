"use client"

import { create } from "zustand"
import { persist } from "zustand/middleware"

export interface MealCheckin {
  mealId: number
  mealName: string
  category: "breakfast" | "lunch" | "dinner"
  timestamp: string
}

export interface ExerciseCheckin {
  exerciseId: string
  exerciseName: string
  sets: number
  reps: number
  timestamp: string
}

export interface DailyCheckin {
  id: string
  date: string
  meals: MealCheckin[]
  exercises: ExerciseCheckin[]
  notes?: string
}

interface CheckinState {
  checkins: DailyCheckin[]
  getTodayCheckin: () => DailyCheckin | null
  addMealCheckin: (meal: Omit<MealCheckin, "timestamp">) => void
  addExerciseCheckin: (exercise: Omit<ExerciseCheckin, "timestamp">) => void
  updateNotes: (date: string, notes: string) => void
  getCheckinByDate: (date: string) => DailyCheckin | null
  getCheckinStats: (days: number) => {
    totalMeals: number
    totalExercises: number
    avgMealsPerDay: number
    avgExercisesPerDay: number
  }
}

export const useCheckinStore = create<CheckinState>()(
  persist(
    (set, get) => ({
      checkins: [],
      getTodayCheckin: () => {
        const today = new Date().toISOString().split("T")[0]
        return get().checkins.find((c) => c.date === today) || null
      },
      addMealCheckin: (meal) => {
        const today = new Date().toISOString().split("T")[0]
        const timestamp = new Date().toISOString()

        set((state) => {
          const existingCheckin = state.checkins.find((c) => c.date === today)

          if (existingCheckin) {
            return {
              checkins: state.checkins.map((c) =>
                c.date === today
                  ? {
                      ...c,
                      meals: [...c.meals, { ...meal, timestamp }],
                    }
                  : c,
              ),
            }
          } else {
            return {
              checkins: [
                ...state.checkins,
                {
                  id: crypto.randomUUID(),
                  date: today,
                  meals: [{ ...meal, timestamp }],
                  exercises: [],
                },
              ].sort((a, b) => b.date.localeCompare(a.date)),
            }
          }
        })
      },
      addExerciseCheckin: (exercise) => {
        const today = new Date().toISOString().split("T")[0]
        const timestamp = new Date().toISOString()

        set((state) => {
          const existingCheckin = state.checkins.find((c) => c.date === today)

          if (existingCheckin) {
            return {
              checkins: state.checkins.map((c) =>
                c.date === today
                  ? {
                      ...c,
                      exercises: [...c.exercises, { ...exercise, timestamp }],
                    }
                  : c,
              ),
            }
          } else {
            return {
              checkins: [
                ...state.checkins,
                {
                  id: crypto.randomUUID(),
                  date: today,
                  meals: [],
                  exercises: [{ ...exercise, timestamp }],
                },
              ].sort((a, b) => b.date.localeCompare(a.date)),
            }
          }
        })
      },
      updateNotes: (date, notes) => {
        set((state) => ({
          checkins: state.checkins.map((c) => (c.date === date ? { ...c, notes } : c)),
        }))
      },
      getCheckinByDate: (date) => {
        return get().checkins.find((c) => c.date === date) || null
      },
      getCheckinStats: (days) => {
        const state = get()
        const cutoffDate = new Date()
        cutoffDate.setDate(cutoffDate.getDate() - days)
        const cutoffStr = cutoffDate.toISOString().split("T")[0]

        const recentCheckins = state.checkins.filter((c) => c.date >= cutoffStr)

        const totalMeals = recentCheckins.reduce((sum, c) => sum + c.meals.length, 0)
        const totalExercises = recentCheckins.reduce((sum, c) => sum + c.exercises.length, 0)

        return {
          totalMeals,
          totalExercises,
          avgMealsPerDay: recentCheckins.length > 0 ? Number((totalMeals / recentCheckins.length).toFixed(1)) : 0,
          avgExercisesPerDay:
            recentCheckins.length > 0 ? Number((totalExercises / recentCheckins.length).toFixed(1)) : 0,
        }
      },
    }),
    {
      name: "checkin-storage",
    },
  ),
)
