"use client"

import { useState } from "react"
import { exerciseDatabase, type Exercise } from "@/lib/exercise-data"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import type { WorkoutExercise } from "@/lib/workout-plan-store"

interface ExerciseSelectorProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onAdd: (exercise: WorkoutExercise) => void
}

const muscleGroups: Exercise["muscleGroup"][] = ["chest", "back", "legs", "shoulders", "arms", "core", "cardio"]

export function ExerciseSelector({ open, onOpenChange, onAdd }: ExerciseSelectorProps) {
  const [selectedExercise, setSelectedExercise] = useState<Exercise | null>(null)
  const [sets, setSets] = useState("3")
  const [reps, setReps] = useState("10")

  const handleAdd = () => {
    if (!selectedExercise) return

    onAdd({
      exerciseId: selectedExercise.id,
      sets: Number.parseInt(sets) || 3,
      reps: Number.parseInt(reps) || 10,
    })

    setSelectedExercise(null)
    setSets("3")
    setReps("10")
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[80vh]">
        <DialogHeader>
          <DialogTitle>Add Exercise</DialogTitle>
          <DialogDescription>Select an exercise and specify sets and reps</DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="chest" className="w-full">
          <TabsList className="grid w-full grid-cols-4 lg:grid-cols-7">
            {muscleGroups.map((group) => (
              <TabsTrigger key={group} value={group} className="capitalize text-xs">
                {group}
              </TabsTrigger>
            ))}
          </TabsList>

          {muscleGroups.map((group) => (
            <TabsContent key={group} value={group}>
              <ScrollArea className="h-[200px] w-full rounded-md border p-4">
                <div className="space-y-2">
                  {exerciseDatabase
                    .filter((ex) => ex.muscleGroup === group)
                    .map((exercise) => (
                      <button
                        key={exercise.id}
                        onClick={() => setSelectedExercise(exercise)}
                        className={`w-full text-left p-3 rounded-lg border transition-colors ${
                          selectedExercise?.id === exercise.id
                            ? "bg-primary text-primary-foreground border-primary"
                            : "hover:bg-muted"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-medium">{exercise.name}</span>
                          {exercise.equipment && (
                            <Badge variant="secondary" className="text-xs">
                              {exercise.equipment}
                            </Badge>
                          )}
                        </div>
                      </button>
                    ))}
                </div>
              </ScrollArea>
            </TabsContent>
          ))}
        </Tabs>

        {selectedExercise && (
          <div className="space-y-4 pt-4 border-t">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="sets">Sets</Label>
                <Input
                  id="sets"
                  type="number"
                  min="1"
                  value={sets}
                  onChange={(e) => setSets(e.target.value)}
                  placeholder="3"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="reps">Reps</Label>
                <Input
                  id="reps"
                  type="number"
                  min="1"
                  value={reps}
                  onChange={(e) => setReps(e.target.value)}
                  placeholder="10"
                />
              </div>
            </div>
          </div>
        )}

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleAdd} disabled={!selectedExercise}>
            Add Exercise
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
