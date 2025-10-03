"use client"

import { useState } from "react"
import { useWorkoutPlanStore, type WorkoutDay, type WorkoutExercise } from "@/lib/workout-plan-store"
import { getExerciseById } from "@/lib/exercise-data"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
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
  DialogTrigger,
} from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ExerciseSelector } from "@/components/exercise-selector"
import { Plus, Trash2, Save, Calendar } from "lucide-react"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

export default function ExercisesPage() {
  const { plans, addPlan, deletePlan, setActivePlan, getActivePlan } = useWorkoutPlanStore()
  const [isCreating, setIsCreating] = useState(false)
  const [planName, setPlanName] = useState("")
  const [schedule, setSchedule] = useState<"weekly" | "fortnightly" | "monthly">("weekly")
  const [workoutDays, setWorkoutDays] = useState<WorkoutDay[]>([])
  const [currentDayName, setCurrentDayName] = useState("")
  const [currentDayExercises, setCurrentDayExercises] = useState<WorkoutExercise[]>([])
  const [isExerciseSelectorOpen, setIsExerciseSelectorOpen] = useState(false)
  const [isSaveDialogOpen, setIsSaveDialogOpen] = useState(false)

  const activePlan = getActivePlan()

  const handleAddDay = () => {
    if (!currentDayName.trim() || currentDayExercises.length === 0) return

    const newDay: WorkoutDay = {
      id: crypto.randomUUID(),
      name: currentDayName,
      exercises: currentDayExercises,
    }

    setWorkoutDays([...workoutDays, newDay])
    setCurrentDayName("")
    setCurrentDayExercises([])
  }

  const handleRemoveDay = (dayId: string) => {
    setWorkoutDays(workoutDays.filter((day) => day.id !== dayId))
  }

  const handleAddExercise = (exercise: WorkoutExercise) => {
    setCurrentDayExercises([...currentDayExercises, exercise])
  }

  const handleRemoveExercise = (index: number) => {
    setCurrentDayExercises(currentDayExercises.filter((_, i) => i !== index))
  }

  const handleSavePlan = () => {
    if (!planName.trim() || workoutDays.length === 0) return

    addPlan({
      name: planName,
      schedule,
      days: workoutDays,
    })

    setPlanName("")
    setSchedule("weekly")
    setWorkoutDays([])
    setIsCreating(false)
    setIsSaveDialogOpen(false)
  }

  const loadPlan = (planId: string) => {
    const plan = plans.find((p) => p.id === planId)
    if (plan) {
      setActivePlan(planId)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Exercise Plans</h1>
          <p className="text-muted-foreground mt-2">Create personalized workout routines</p>
        </div>
        <Button onClick={() => setIsCreating(!isCreating)}>
          <Plus className="mr-2 h-4 w-4" />
          {isCreating ? "Cancel" : "New Plan"}
        </Button>
      </div>

      {/* Saved Plans */}
      {plans.length > 0 && !isCreating && (
        <div className="space-y-4">
          <h2 className="text-xl font-semibold">Your Workout Plans</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {plans.map((plan) => (
              <Card key={plan.id} className={activePlan?.id === plan.id ? "ring-2 ring-primary" : ""}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle>{plan.name}</CardTitle>
                      <CardDescription className="flex items-center gap-2 mt-1">
                        <Calendar className="h-3 w-3" />
                        {plan.schedule.charAt(0).toUpperCase() + plan.schedule.slice(1)} schedule
                      </CardDescription>
                    </div>
                    <Button variant="ghost" size="icon" onClick={() => deletePlan(plan.id)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground">{plan.days.length} workout days</p>
                    <Accordion type="single" collapsible className="w-full">
                      {plan.days.map((day) => (
                        <AccordionItem key={day.id} value={day.id}>
                          <AccordionTrigger className="text-sm">{day.name}</AccordionTrigger>
                          <AccordionContent>
                            <div className="space-y-2">
                              {day.exercises.map((ex, idx) => {
                                const exercise = getExerciseById(ex.exerciseId)
                                return (
                                  <div
                                    key={idx}
                                    className="flex items-center justify-between text-sm p-2 bg-muted rounded"
                                  >
                                    <span>{exercise?.name}</span>
                                    <Badge variant="secondary">
                                      {ex.sets}x{ex.reps}
                                    </Badge>
                                  </div>
                                )
                              })}
                            </div>
                          </AccordionContent>
                        </AccordionItem>
                      ))}
                    </Accordion>
                    <Button
                      variant={activePlan?.id === plan.id ? "secondary" : "outline"}
                      className="w-full mt-2"
                      onClick={() => loadPlan(plan.id)}
                    >
                      {activePlan?.id === plan.id ? "Active Plan" : "Set as Active"}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Create New Plan */}
      {isCreating && (
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Plan Details</CardTitle>
              <CardDescription>Set up your workout plan basics</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="plan-name">Plan Name</Label>
                <Input
                  id="plan-name"
                  placeholder="e.g., Upper/Lower Split"
                  value={planName}
                  onChange={(e) => setPlanName(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="schedule">Schedule</Label>
                <Select value={schedule} onValueChange={(v: any) => setSchedule(v)}>
                  <SelectTrigger id="schedule">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="weekly">Weekly</SelectItem>
                    <SelectItem value="fortnightly">Fortnightly</SelectItem>
                    <SelectItem value="monthly">Monthly</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Add Workout Day</CardTitle>
              <CardDescription>Create a workout day with exercises</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="day-name">Day Name</Label>
                <Input
                  id="day-name"
                  placeholder="e.g., Chest & Triceps"
                  value={currentDayName}
                  onChange={(e) => setCurrentDayName(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label>Exercises</Label>
                  <Button size="sm" variant="outline" onClick={() => setIsExerciseSelectorOpen(true)}>
                    <Plus className="mr-2 h-4 w-4" />
                    Add Exercise
                  </Button>
                </div>

                {currentDayExercises.length > 0 ? (
                  <ScrollArea className="h-[200px] w-full rounded-md border p-4">
                    <div className="space-y-2">
                      {currentDayExercises.map((ex, idx) => {
                        const exercise = getExerciseById(ex.exerciseId)
                        return (
                          <div key={idx} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                            <div>
                              <p className="font-medium">{exercise?.name}</p>
                              <p className="text-sm text-muted-foreground">
                                {ex.sets} sets × {ex.reps} reps
                              </p>
                            </div>
                            <Button variant="ghost" size="icon" onClick={() => handleRemoveExercise(idx)}>
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        )
                      })}
                    </div>
                  </ScrollArea>
                ) : (
                  <div className="text-center py-8 text-muted-foreground border rounded-lg">No exercises added yet</div>
                )}
              </div>

              <Button onClick={handleAddDay} disabled={!currentDayName.trim() || currentDayExercises.length === 0}>
                Add Day to Plan
              </Button>
            </CardContent>
          </Card>

          {workoutDays.length > 0 && (
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Plan Summary</CardTitle>
                    <CardDescription>{workoutDays.length} workout days</CardDescription>
                  </div>
                  <Dialog open={isSaveDialogOpen} onOpenChange={setIsSaveDialogOpen}>
                    <DialogTrigger asChild>
                      <Button>
                        <Save className="mr-2 h-4 w-4" />
                        Save Plan
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Save Workout Plan</DialogTitle>
                        <DialogDescription>
                          Save your workout plan with {workoutDays.length} days and make it active?
                        </DialogDescription>
                      </DialogHeader>
                      <DialogFooter>
                        <Button variant="outline" onClick={() => setIsSaveDialogOpen(false)}>
                          Cancel
                        </Button>
                        <Button onClick={handleSavePlan} disabled={!planName.trim()}>
                          Save Plan
                        </Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                </div>
              </CardHeader>
              <CardContent>
                <Accordion type="single" collapsible className="w-full">
                  {workoutDays.map((day) => (
                    <AccordionItem key={day.id} value={day.id}>
                      <AccordionTrigger>
                        <div className="flex items-center justify-between w-full pr-4">
                          <span>{day.name}</span>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={(e) => {
                              e.stopPropagation()
                              handleRemoveDay(day.id)
                            }}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent>
                        <div className="space-y-2">
                          {day.exercises.map((ex, idx) => {
                            const exercise = getExerciseById(ex.exerciseId)
                            return (
                              <div key={idx} className="flex items-center justify-between p-2 bg-muted rounded">
                                <span className="text-sm">{exercise?.name}</span>
                                <Badge variant="secondary">
                                  {ex.sets}x{ex.reps}
                                </Badge>
                              </div>
                            )
                          })}
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </CardContent>
            </Card>
          )}
        </div>
      )}

      <ExerciseSelector
        open={isExerciseSelectorOpen}
        onOpenChange={setIsExerciseSelectorOpen}
        onAdd={handleAddExercise}
      />
    </div>
  )
}
