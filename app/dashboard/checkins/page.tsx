"use client"

import { useState } from "react"
import { useCheckinStore } from "@/lib/checkin-store"
import { getMealById } from "@/lib/meals-data"
import { getExerciseById } from "@/lib/exercise-data"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Plus, CheckCircle2, Utensils, Dumbbell, Calendar } from "lucide-react"
import { mealsDatabase } from "@/lib/meals-data"
import { exerciseDatabase } from "@/lib/exercise-data"

export default function CheckinsPage() {
  const { checkins, getTodayCheckin, addMealCheckin, addExerciseCheckin, updateNotes, getCheckinStats } =
    useCheckinStore()
  const [isMealDialogOpen, setIsMealDialogOpen] = useState(false)
  const [isExerciseDialogOpen, setIsExerciseDialogOpen] = useState(false)
  const [selectedMealId, setSelectedMealId] = useState<number | null>(null)
  const [selectedExerciseId, setSelectedExerciseId] = useState<string | null>(null)
  const [exerciseSets, setExerciseSets] = useState("3")
  const [exerciseReps, setExerciseReps] = useState("10")
  const [dailyNotes, setDailyNotes] = useState("")

  const todayCheckin = getTodayCheckin()
  const stats = getCheckinStats(7)

  const handleMealCheckin = () => {
    if (!selectedMealId) return

    const meal = getMealById(selectedMealId)
    if (!meal) return

    addMealCheckin({
      mealId: meal.id,
      mealName: meal.name,
      category: meal.category,
    })

    setSelectedMealId(null)
    setIsMealDialogOpen(false)
  }

  const handleExerciseCheckin = () => {
    if (!selectedExerciseId) return

    const exercise = getExerciseById(selectedExerciseId)
    if (!exercise) return

    addExerciseCheckin({
      exerciseId: exercise.id,
      exerciseName: exercise.name,
      sets: Number.parseInt(exerciseSets) || 3,
      reps: Number.parseInt(exerciseReps) || 10,
    })

    setSelectedExerciseId(null)
    setExerciseSets("3")
    setExerciseReps("10")
    setIsExerciseDialogOpen(false)
  }

  const handleSaveNotes = () => {
    const today = new Date().toISOString().split("T")[0]
    updateNotes(today, dailyNotes)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Daily Check-ins</h1>
        <p className="text-muted-foreground mt-2">Log your meals and workouts to track consistency</p>
      </div>

      {/* Stats Overview */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Today's Meals</CardTitle>
            <Utensils className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{todayCheckin?.meals.length || 0}</div>
            <p className="text-xs text-muted-foreground">Logged today</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Today's Exercises</CardTitle>
            <Dumbbell className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{todayCheckin?.exercises.length || 0}</div>
            <p className="text-xs text-muted-foreground">Completed today</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">7-Day Meals</CardTitle>
            <Utensils className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalMeals}</div>
            <p className="text-xs text-muted-foreground">Avg: {stats.avgMealsPerDay}/day</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">7-Day Exercises</CardTitle>
            <Dumbbell className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalExercises}</div>
            <p className="text-xs text-muted-foreground">Avg: {stats.avgExercisesPerDay}/day</p>
          </CardContent>
        </Card>
      </div>

      {/* Today's Check-in */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Today's Check-in</CardTitle>
              <CardDescription>
                {new Date().toLocaleDateString("en-US", {
                  weekday: "long",
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </CardDescription>
            </div>
            <div className="flex gap-2">
              <Dialog open={isMealDialogOpen} onOpenChange={setIsMealDialogOpen}>
                <DialogTrigger asChild>
                  <Button size="sm">
                    <Plus className="mr-2 h-4 w-4" />
                    Log Meal
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl">
                  <DialogHeader>
                    <DialogTitle>Log Meal</DialogTitle>
                    <DialogDescription>Select the meal you've eaten</DialogDescription>
                  </DialogHeader>
                  <Tabs defaultValue="breakfast">
                    <TabsList className="grid w-full grid-cols-3">
                      <TabsTrigger value="breakfast">Breakfast</TabsTrigger>
                      <TabsTrigger value="lunch">Lunch</TabsTrigger>
                      <TabsTrigger value="dinner">Dinner</TabsTrigger>
                    </TabsList>
                    {(["breakfast", "lunch", "dinner"] as const).map((category) => (
                      <TabsContent key={category} value={category}>
                        <ScrollArea className="h-[300px] w-full rounded-md border p-4">
                          <div className="space-y-2">
                            {mealsDatabase
                              .filter((meal) => meal.category === category)
                              .map((meal) => (
                                <button
                                  key={meal.id}
                                  onClick={() => setSelectedMealId(meal.id)}
                                  className={`w-full text-left p-3 rounded-lg border transition-colors ${
                                    selectedMealId === meal.id
                                      ? "bg-primary text-primary-foreground border-primary"
                                      : "hover:bg-muted"
                                  }`}
                                >
                                  <p className="font-medium">{meal.name}</p>
                                  <p className="text-sm opacity-80">{meal.foods.join(" + ")}</p>
                                </button>
                              ))}
                          </div>
                        </ScrollArea>
                      </TabsContent>
                    ))}
                  </Tabs>
                  <DialogFooter>
                    <Button variant="outline" onClick={() => setIsMealDialogOpen(false)}>
                      Cancel
                    </Button>
                    <Button onClick={handleMealCheckin} disabled={!selectedMealId}>
                      Log Meal
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>

              <Dialog open={isExerciseDialogOpen} onOpenChange={setIsExerciseDialogOpen}>
                <DialogTrigger asChild>
                  <Button size="sm" variant="outline">
                    <Plus className="mr-2 h-4 w-4" />
                    Log Exercise
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl">
                  <DialogHeader>
                    <DialogTitle>Log Exercise</DialogTitle>
                    <DialogDescription>Select the exercise you completed</DialogDescription>
                  </DialogHeader>
                  <ScrollArea className="h-[300px] w-full rounded-md border p-4">
                    <div className="space-y-2">
                      {exerciseDatabase.map((exercise) => (
                        <button
                          key={exercise.id}
                          onClick={() => setSelectedExerciseId(exercise.id)}
                          className={`w-full text-left p-3 rounded-lg border transition-colors ${
                            selectedExerciseId === exercise.id
                              ? "bg-primary text-primary-foreground border-primary"
                              : "hover:bg-muted"
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="font-medium">{exercise.name}</p>
                              <p className="text-sm opacity-80 capitalize">{exercise.muscleGroup}</p>
                            </div>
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
                  {selectedExerciseId && (
                    <div className="grid grid-cols-2 gap-4 pt-4 border-t">
                      <div className="space-y-2">
                        <Label htmlFor="sets">Sets</Label>
                        <Input
                          id="sets"
                          type="number"
                          min="1"
                          value={exerciseSets}
                          onChange={(e) => setExerciseSets(e.target.value)}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="reps">Reps</Label>
                        <Input
                          id="reps"
                          type="number"
                          min="1"
                          value={exerciseReps}
                          onChange={(e) => setExerciseReps(e.target.value)}
                        />
                      </div>
                    </div>
                  )}
                  <DialogFooter>
                    <Button variant="outline" onClick={() => setIsExerciseDialogOpen(false)}>
                      Cancel
                    </Button>
                    <Button onClick={handleExerciseCheckin} disabled={!selectedExerciseId}>
                      Log Exercise
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {todayCheckin ? (
            <>
              <div className="space-y-3">
                <div>
                  <h3 className="font-medium mb-2 flex items-center gap-2">
                    <Utensils className="h-4 w-4" />
                    Meals ({todayCheckin.meals.length})
                  </h3>
                  {todayCheckin.meals.length > 0 ? (
                    <div className="space-y-2">
                      {todayCheckin.meals.map((meal, idx) => (
                        <div key={idx} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                          <div className="flex items-center gap-3">
                            <CheckCircle2 className="h-5 w-5 text-green-500" />
                            <div>
                              <p className="font-medium">{meal.mealName}</p>
                              <p className="text-xs text-muted-foreground">
                                {new Date(meal.timestamp).toLocaleTimeString("en-US", {
                                  hour: "2-digit",
                                  minute: "2-digit",
                                })}
                              </p>
                            </div>
                          </div>
                          <Badge variant="secondary" className="capitalize">
                            {meal.category}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-muted-foreground">No meals logged yet</p>
                  )}
                </div>

                <div>
                  <h3 className="font-medium mb-2 flex items-center gap-2">
                    <Dumbbell className="h-4 w-4" />
                    Exercises ({todayCheckin.exercises.length})
                  </h3>
                  {todayCheckin.exercises.length > 0 ? (
                    <div className="space-y-2">
                      {todayCheckin.exercises.map((exercise, idx) => (
                        <div key={idx} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                          <div className="flex items-center gap-3">
                            <CheckCircle2 className="h-5 w-5 text-green-500" />
                            <div>
                              <p className="font-medium">{exercise.exerciseName}</p>
                              <p className="text-xs text-muted-foreground">
                                {new Date(exercise.timestamp).toLocaleTimeString("en-US", {
                                  hour: "2-digit",
                                  minute: "2-digit",
                                })}
                              </p>
                            </div>
                          </div>
                          <Badge variant="secondary">
                            {exercise.sets}x{exercise.reps}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-muted-foreground">No exercises logged yet</p>
                  )}
                </div>
              </div>

              <div className="space-y-2 pt-4 border-t">
                <Label htmlFor="notes">Daily Notes</Label>
                <Textarea
                  id="notes"
                  placeholder="How did you feel today? Any observations..."
                  value={dailyNotes}
                  onChange={(e) => setDailyNotes(e.target.value)}
                  rows={3}
                />
                <Button size="sm" onClick={handleSaveNotes}>
                  Save Notes
                </Button>
              </div>
            </>
          ) : (
            <div className="text-center py-8 text-muted-foreground">
              <p>No check-ins yet today. Start logging your meals and exercises!</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* History */}
      {checkins.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Check-in History</CardTitle>
            <CardDescription>Your past check-ins</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {checkins.slice(0, 7).map((checkin) => (
                <div key={checkin.id} className="p-4 border rounded-lg">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      <p className="font-medium">
                        {new Date(checkin.date).toLocaleDateString("en-US", {
                          weekday: "short",
                          month: "short",
                          day: "numeric",
                        })}
                      </p>
                    </div>
                    <div className="flex gap-3 text-sm text-muted-foreground">
                      <span>{checkin.meals.length} meals</span>
                      <span>{checkin.exercises.length} exercises</span>
                    </div>
                  </div>
                  {checkin.notes && <p className="text-sm text-muted-foreground">{checkin.notes}</p>}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
