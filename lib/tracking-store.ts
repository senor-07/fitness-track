"use client"

import { create } from "zustand"
import { persist } from "zustand/middleware"

export interface WeightEntry {
  id: string
  date: string
  weight: number
  height: number
  bmi: number
  notes?: string
}

interface TrackingState {
  entries: WeightEntry[]
  height: number
  addEntry: (weight: number, height: number, notes?: string) => void
  updateEntry: (id: string, updates: Partial<WeightEntry>) => void
  deleteEntry: (id: string) => void
  getLatestEntry: () => WeightEntry | null
  getEntriesByDateRange: (startDate: string, endDate: string) => WeightEntry[]
}

function calculateBMI(weight: number, height: number): number {
  // BMI = weight (kg) / (height (m))^2
  const heightInMeters = height / 100
  return Number((weight / (heightInMeters * heightInMeters)).toFixed(1))
}

export const useTrackingStore = create<TrackingState>()(
  persist(
    (set, get) => ({
      entries: [],
      height: 170,
      addEntry: (weight, height, notes) => {
        const bmi = calculateBMI(weight, height)
        const newEntry: WeightEntry = {
          id: crypto.randomUUID(),
          date: new Date().toISOString(),
          weight,
          height,
          bmi,
          notes,
        }
        set((state) => ({
          entries: [...state.entries, newEntry].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()),
          height,
        }))
      },
      updateEntry: (id, updates) => {
        set((state) => ({
          entries: state.entries.map((entry) => {
            if (entry.id === id) {
              const updated = { ...entry, ...updates }
              if (updates.weight || updates.height) {
                updated.bmi = calculateBMI(updated.weight, updated.height)
              }
              return updated
            }
            return entry
          }),
        }))
      },
      deleteEntry: (id) => {
        set((state) => ({
          entries: state.entries.filter((entry) => entry.id !== id),
        }))
      },
      getLatestEntry: () => {
        const state = get()
        return state.entries[0] || null
      },
      getEntriesByDateRange: (startDate, endDate) => {
        const state = get()
        const start = new Date(startDate).getTime()
        const end = new Date(endDate).getTime()
        return state.entries.filter((entry) => {
          const entryDate = new Date(entry.date).getTime()
          return entryDate >= start && entryDate <= end
        })
      },
    }),
    {
      name: "tracking-storage",
    },
  ),
)
