"use client"

import { useState } from "react"
import { getMealsByCategory, calculateTotalNutrition } from "@/lib/meals-data"
import { useMealPlanStore } from "@/lib/meal-plan-store"
import { MealCard } from "@/components/meal-card"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Save, Trash2 } from "lucide-react"
import { ScrollArea } from "@/components/ui/scroll-area"

export default function MealsPage() {
  const { plans, activePlanId, addPlan, deletePlan, setActivePlan, getActivePlan } = useMealPlanStore()
  const [selectedMeals, setSelectedMeals] = useState<{
    breakfast: number[]
    lunch: number[]
    dinner: number[]
  }>({
    breakfast: [],
    lunch: [],
    dinner: [],
  })
  const [planName, setPlanName] = useState("")
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  const activePlan = getActivePlan()

  const toggleMeal = (category: "breakfast" | "lunch" | "dinner", mealId: number) => {
    setSelectedMeals((prev) => {
      const current = prev[category]
      const isSelected = current.includes(mealId)
      return {
        ...prev,
        [category]: isSelected ? current.filter((id) => id !== mealId) : [...current, mealId],
      }
    })
  }

  const handleSavePlan = () => {
    if (!planName.trim()) return

    addPlan({
      name: planName,
      breakfast: selectedMeals.breakfast,
      lunch: selectedMeals.lunch,
      dinner: selectedMeals.dinner,
    })

    setPlanName("")
    setIsDialogOpen(false)
  }

  const loadPlan = (planId: string) => {
    const plan = plans.find((p) => p.id === planId)
    if (plan) {
      setSelectedMeals({
        breakfast: plan.breakfast,
        lunch: plan.lunch,
        dinner: plan.dinner,
      })
      setActivePlan(planId)
    }
  }

  const allSelectedMealIds = [...selectedMeals.breakfast, ...selectedMeals.lunch, ...selectedMeals.dinner]
  const totalNutrition = calculateTotalNutrition(allSelectedMealIds)

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Meal Plans</h1>
          <p className="text-muted-foreground mt-2">Create custom meal combinations and track nutrition</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button disabled={allSelectedMealIds.length === 0}>
              <Save className="mr-2 h-4 w-4" />
              Save Plan
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Save Meal Plan</DialogTitle>
              <DialogDescription>Give your meal plan a name to save it for later use.</DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="plan-name">Plan Name</Label>
                <Input
                  id="plan-name"
                  placeholder="e.g., High Protein Week"
                  value={planName}
                  onChange={(e) => setPlanName(e.target.value)}
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleSavePlan} disabled={!planName.trim()}>
                Save Plan
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Saved Plans */}
      {plans.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Saved Plans</CardTitle>
            <CardDescription>Load a previously saved meal plan</CardDescription>
          </CardHeader>
          <CardContent>
            <ScrollArea className="w-full">
              <div className="flex gap-2 pb-2">
                {plans.map((plan) => (
                  <div key={plan.id} className="flex items-center gap-2 shrink-0">
                    <Button
                      variant={activePlanId === plan.id ? "default" : "outline"}
                      size="sm"
                      onClick={() => loadPlan(plan.id)}
                    >
                      {plan.name}
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => deletePlan(plan.id)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>
      )}

      {/* Nutrition Summary */}
      {allSelectedMealIds.length > 0 && (
        <Card className="bg-primary/5 border-primary/20">
          <CardHeader>
            <CardTitle>Total Daily Nutrition</CardTitle>
            <CardDescription>Combined nutritional values from selected meals</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">Total Protein</p>
                <p className="text-2xl font-bold">{totalNutrition.protein}g</p>
              </div>
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">Total Carbs</p>
                <p className="text-2xl font-bold">{totalNutrition.carbs}g</p>
              </div>
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">Total Fats</p>
                <p className="text-2xl font-bold">{totalNutrition.fats}g</p>
              </div>
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">Total Calories</p>
                <p className="text-2xl font-bold">{totalNutrition.calories}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Meal Selection */}
      <Tabs defaultValue="breakfast" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="breakfast">
            Breakfast
            {selectedMeals.breakfast.length > 0 && (
              <span className="ml-2 text-xs">({selectedMeals.breakfast.length})</span>
            )}
          </TabsTrigger>
          <TabsTrigger value="lunch">
            Lunch
            {selectedMeals.lunch.length > 0 && <span className="ml-2 text-xs">({selectedMeals.lunch.length})</span>}
          </TabsTrigger>
          <TabsTrigger value="dinner">
            Dinner
            {selectedMeals.dinner.length > 0 && <span className="ml-2 text-xs">({selectedMeals.dinner.length})</span>}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="breakfast" className="space-y-4 mt-6">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {getMealsByCategory("breakfast").map((meal) => (
              <MealCard
                key={meal.id}
                meal={meal}
                isSelected={selectedMeals.breakfast.includes(meal.id)}
                onToggle={() => toggleMeal("breakfast", meal.id)}
              />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="lunch" className="space-y-4 mt-6">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {getMealsByCategory("lunch").map((meal) => (
              <MealCard
                key={meal.id}
                meal={meal}
                isSelected={selectedMeals.lunch.includes(meal.id)}
                onToggle={() => toggleMeal("lunch", meal.id)}
              />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="dinner" className="space-y-4 mt-6">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {getMealsByCategory("dinner").map((meal) => (
              <MealCard
                key={meal.id}
                meal={meal}
                isSelected={selectedMeals.dinner.includes(meal.id)}
                onToggle={() => toggleMeal("dinner", meal.id)}
              />
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
