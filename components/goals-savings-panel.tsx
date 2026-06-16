"use client"

import type React from "react"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Target, ChevronRight } from "lucide-react"
import { useUserData } from "@/lib/user-context"

interface Goal {
  id: string
  name: string
  current: number
  target: number
  deadline?: string
  category: string
  icon: React.ReactNode
}

export function GoalsSavingsPanel() {
  const { userData } = useUserData()

  const goals: Goal[] = []

  const getProgress = (current: number, target: number) => (current / target) * 100

  return (
    <Card>
      <CardHeader className="border-b">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-5 w-5 text-accent" />
              Your Goals
            </CardTitle>
            <CardDescription>Track progress toward financial milestones</CardDescription>
          </div>
          <Button size="sm" variant="outline">
            + New Goal
          </Button>
        </div>
      </CardHeader>

      <CardContent className="p-0">
        {goals.length === 0 ? (
          <div className="p-6 text-center space-y-3">
            <p className="text-sm text-muted-foreground">
              No goals yet. Create your first financial goal to start tracking progress.
            </p>
            <Button size="sm" className="w-full">
              Create Your First Goal
            </Button>
          </div>
        ) : (
          <div className="space-y-0">
            {goals.map((goal, idx) => {
              const progress = getProgress(goal.current, goal.target)
              return (
                <div
                  key={goal.id}
                  className={`p-6 hover:bg-muted/50 transition-colors cursor-pointer group ${idx !== goals.length - 1 ? "border-b" : ""}`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-lg bg-accent/10 flex items-center justify-center text-accent">
                        {goal.icon}
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground">{goal.name}</h3>
                        <p className="text-xs text-muted-foreground">
                          ${userData?.currency}
                          {goal.current.toLocaleString()} / ${userData?.currency}
                          {goal.target.toLocaleString()}
                        </p>
                      </div>
                    </div>
                    <ChevronRight className="h-5 w-5 text-muted-foreground group-hover:translate-x-1 transition-transform" />
                  </div>

                  <Progress value={progress} className="h-2 mb-2" />

                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-accent">{Math.round(progress)}% complete</span>
                    {goal.deadline && (
                      <Badge variant="outline" className="text-xs">
                        {goal.deadline}
                      </Badge>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        )}

        <div className="p-6 border-t bg-muted/30">
          <p className="text-sm text-muted-foreground mb-3">
            💡 <strong>Savings Rules</strong> automate your money toward these goals
          </p>
          <Button variant="outline" size="sm" className="w-full bg-transparent">
            Set Up Automation
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
