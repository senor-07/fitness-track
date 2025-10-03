"use client"

import { create } from "zustand"
import { persist } from "zustand/middleware"

export interface WorkoutExercise {
  exerciseId: string
  sets: number
  reps: number
  notes?: string
}

export interface WorkoutDay {
  id: string
  name: string
  exercises: WorkoutExercise[]
}

export interface WorkoutPlan {
  id: string
  name: string
  schedule: "weekly" | "fortnightly" | "monthly"
  days: WorkoutDay[]
  createdAt: string
}

interface WorkoutPlanState {
  plans: WorkoutPlan[]
  activePlanId: string | null
  addPlan: (plan: Omit<WorkoutPlan, "id" | "createdAt">) => void
  updatePlan: (id: string, plan: Partial<WorkoutPlan>) => void
  deletePlan: (id: string) => void
  setActivePlan: (id: string | null) => void
  getActivePlan: () => WorkoutPlan | null
}

export const useWorkoutPlanStore = create<WorkoutPlanState>()(
  persist(
    (set, get) => ({
      plans: [],
      activePlanId: null,
      addPlan: (plan) => {
        const newPlan: WorkoutPlan = {
          ...plan,
          id: crypto.randomUUID(),
          createdAt: new Date().toISOString(),
        }
        set((state) => ({
          plans: [...state.plans, newPlan],
          activePlanId: newPlan.id,
        }))
      },
      updatePlan: (id, updates) => {
        set((state) => ({
          plans: state.plans.map((plan) => (plan.id === id ? { ...plan, ...updates } : plan)),
        }))
      },
      deletePlan: (id) => {
        set((state) => ({
          plans: state.plans.filter((plan) => plan.id !== id),
          activePlanId: state.activePlanId === id ? null : state.activePlanId,
        }))
      },
      setActivePlan: (id) => set({ activePlanId: id }),
      getActivePlan: () => {
        const state = get()
        return state.plans.find((plan) => plan.id === state.activePlanId) || null
      },
    }),
    {
      name: "workout-plan-storage",
    },
  ),
)
