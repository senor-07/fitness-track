"use client"

import { create } from "zustand"
import { persist } from "zustand/middleware"

export interface MealPlan {
  id: string
  name: string
  breakfast: number[]
  lunch: number[]
  dinner: number[]
  createdAt: string
}

interface MealPlanState {
  plans: MealPlan[]
  activePlanId: string | null
  addPlan: (plan: Omit<MealPlan, "id" | "createdAt">) => void
  updatePlan: (id: string, plan: Partial<MealPlan>) => void
  deletePlan: (id: string) => void
  setActivePlan: (id: string | null) => void
  getActivePlan: () => MealPlan | null
}

export const useMealPlanStore = create<MealPlanState>()(
  persist(
    (set, get) => ({
      plans: [],
      activePlanId: null,
      addPlan: (plan) => {
        const newPlan: MealPlan = {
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
      name: "meal-plan-storage",
    },
  ),
)
