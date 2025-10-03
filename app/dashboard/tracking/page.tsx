"use client"

import { useState } from "react"
import { useTrackingStore } from "@/lib/tracking-store"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Plus, TrendingDown, TrendingUp, Minus, Trash2 } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts"

export default function TrackingPage() {
  const { entries, height, addEntry, deleteEntry } = useTrackingStore()
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [weight, setWeight] = useState("")
  const [heightInput, setHeightInput] = useState(height.toString())
  const [notes, setNotes] = useState("")

  const handleAddEntry = () => {
    const weightNum = Number.parseFloat(weight)
    const heightNum = Number.parseFloat(heightInput)

    if (!weightNum || !heightNum || weightNum <= 0 || heightNum <= 0) return

    addEntry(weightNum, heightNum, notes)
    setWeight("")
    setNotes("")
    setIsDialogOpen(false)
  }

  const latestEntry = entries[0]
  const previousEntry = entries[1]

  const weightChange = latestEntry && previousEntry ? latestEntry.weight - previousEntry.weight : 0
  const bmiChange = latestEntry && previousEntry ? latestEntry.bmi - previousEntry.bmi : 0

  const getBMICategory = (bmi: number) => {
    if (bmi < 18.5) return { label: "Underweight", color: "text-blue-500" }
    if (bmi < 25) return { label: "Normal", color: "text-green-500" }
    if (bmi < 30) return { label: "Overweight", color: "text-yellow-500" }
    return { label: "Obese", color: "text-red-500" }
  }

  const chartData = entries
    .slice()
    .reverse()
    .map((entry) => ({
      date: new Date(entry.date).toLocaleDateString("en-US", { month: "short", day: "numeric" }),
      weight: entry.weight,
      bmi: entry.bmi,
    }))

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Weight & BMI Tracking</h1>
          <p className="text-muted-foreground mt-2">Monitor your physical progress over time</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Add Entry
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add Weight Entry</DialogTitle>
              <DialogDescription>Record your current weight and height to track progress</DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="weight">Weight (kg)</Label>
                <Input
                  id="weight"
                  type="number"
                  step="0.1"
                  placeholder="70.5"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="height">Height (cm)</Label>
                <Input
                  id="height"
                  type="number"
                  step="0.1"
                  placeholder="170"
                  value={heightInput}
                  onChange={(e) => setHeightInput(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="notes">Notes (optional)</Label>
                <Textarea
                  id="notes"
                  placeholder="Any observations or notes..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleAddEntry} disabled={!weight || !heightInput}>
                Add Entry
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Current Stats */}
      {latestEntry ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Current Weight</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{latestEntry.weight} kg</div>
              {previousEntry && (
                <div className="flex items-center text-xs text-muted-foreground mt-1">
                  {weightChange > 0 ? (
                    <TrendingUp className="h-3 w-3 mr-1 text-red-500" />
                  ) : weightChange < 0 ? (
                    <TrendingDown className="h-3 w-3 mr-1 text-green-500" />
                  ) : (
                    <Minus className="h-3 w-3 mr-1" />
                  )}
                  <span className={weightChange > 0 ? "text-red-500" : weightChange < 0 ? "text-green-500" : ""}>
                    {Math.abs(weightChange).toFixed(1)} kg from last entry
                  </span>
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Current BMI</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{latestEntry.bmi}</div>
              <div className="flex items-center gap-2 mt-1">
                <Badge variant="secondary" className={getBMICategory(latestEntry.bmi).color}>
                  {getBMICategory(latestEntry.bmi).label}
                </Badge>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Height</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{latestEntry.height} cm</div>
              <p className="text-xs text-muted-foreground mt-1">{(latestEntry.height / 100).toFixed(2)} meters</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Entries</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{entries.length}</div>
              <p className="text-xs text-muted-foreground mt-1">Tracking records</p>
            </CardContent>
          </Card>
        </div>
      ) : (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <p className="text-muted-foreground mb-4">No entries yet. Start tracking your progress!</p>
            <Button onClick={() => setIsDialogOpen(true)}>
              <Plus className="mr-2 h-4 w-4" />
              Add First Entry
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Charts */}
      {entries.length > 1 && (
        <div className="grid gap-4 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Weight Progress</CardTitle>
              <CardDescription>Your weight over time</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis dataKey="date" className="text-xs" />
                  <YAxis className="text-xs" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "var(--radius)",
                    }}
                  />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="weight"
                    stroke="hsl(var(--primary))"
                    strokeWidth={2}
                    name="Weight (kg)"
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>BMI Progress</CardTitle>
              <CardDescription>Your BMI over time</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis dataKey="date" className="text-xs" />
                  <YAxis className="text-xs" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "var(--radius)",
                    }}
                  />
                  <Legend />
                  <Line type="monotone" dataKey="bmi" stroke="hsl(var(--chart-2))" strokeWidth={2} name="BMI" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Entry History */}
      {entries.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Entry History</CardTitle>
            <CardDescription>All your weight and BMI records</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {entries.map((entry) => {
                const category = getBMICategory(entry.bmi)
                return (
                  <div key={entry.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex-1">
                      <div className="flex items-center gap-3">
                        <div>
                          <p className="font-medium">
                            {new Date(entry.date).toLocaleDateString("en-US", {
                              year: "numeric",
                              month: "long",
                              day: "numeric",
                            })}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {entry.weight} kg • {entry.height} cm • BMI: {entry.bmi}
                          </p>
                        </div>
                        <Badge variant="secondary" className={category.color}>
                          {category.label}
                        </Badge>
                      </div>
                      {entry.notes && <p className="text-sm text-muted-foreground mt-2">{entry.notes}</p>}
                    </div>
                    <Button variant="ghost" size="icon" onClick={() => deleteEntry(entry.id)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      )}

      {/* BMI Reference */}
      <Card>
        <CardHeader>
          <CardTitle>BMI Reference Guide</CardTitle>
          <CardDescription>Understanding your BMI category</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div className="p-3 border rounded-lg">
              <p className="font-medium text-blue-500">Underweight</p>
              <p className="text-sm text-muted-foreground">BMI less than 18.5</p>
            </div>
            <div className="p-3 border rounded-lg">
              <p className="font-medium text-green-500">Normal</p>
              <p className="text-sm text-muted-foreground">BMI 18.5 - 24.9</p>
            </div>
            <div className="p-3 border rounded-lg">
              <p className="font-medium text-yellow-500">Overweight</p>
              <p className="text-sm text-muted-foreground">BMI 25 - 29.9</p>
            </div>
            <div className="p-3 border rounded-lg">
              <p className="font-medium text-red-500">Obese</p>
              <p className="text-sm text-muted-foreground">BMI 30 or greater</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
