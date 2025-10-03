"use client"

import type { Meal } from "@/lib/meals-data"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Plus, Check } from "lucide-react"

interface MealCardProps {
  meal: Meal
  isSelected?: boolean
  onToggle?: () => void
}

export function MealCard({ meal, isSelected, onToggle }: MealCardProps) {
  return (
    <Card className={isSelected ? "ring-2 ring-primary" : ""}>
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle className="text-lg">{meal.name}</CardTitle>
            <CardDescription className="mt-1">{meal.foods.join(" + ")}</CardDescription>
          </div>
          {onToggle && (
            <Button
              size="icon"
              variant={isSelected ? "default" : "outline"}
              onClick={onToggle}
              className="ml-2 shrink-0"
            >
              {isSelected ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="grid grid-cols-2 gap-2">
          <div className="space-y-1">
            <p className="text-xs text-muted-foreground">Protein</p>
            <p className="text-lg font-semibold">{meal.totalProtein}g</p>
          </div>
          <div className="space-y-1">
            <p className="text-xs text-muted-foreground">Carbs</p>
            <p className="text-lg font-semibold">{meal.totalCarbs}g</p>
          </div>
          <div className="space-y-1">
            <p className="text-xs text-muted-foreground">Fats</p>
            <p className="text-lg font-semibold">{meal.totalFats}g</p>
          </div>
          <div className="space-y-1">
            <p className="text-xs text-muted-foreground">Calories</p>
            <p className="text-lg font-semibold">{meal.calories}</p>
          </div>
        </div>

        <div className="space-y-2">
          <p className="text-xs font-medium text-muted-foreground">Key Nutrients</p>
          <div className="flex flex-wrap gap-1">
            {meal.nutrition.micronutrients.slice(0, 4).map((nutrient) => (
              <Badge key={nutrient} variant="secondary" className="text-xs">
                {nutrient}
              </Badge>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
