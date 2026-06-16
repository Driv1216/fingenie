"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Progress } from "@/components/ui/progress"
import { ArrowRight, ArrowLeft, DollarSign } from "lucide-react"
import { useUserData } from "@/lib/user-context"

interface OnboardingFlowProps {
  onComplete: () => void
}

export function OnboardingFlow({ onComplete }: OnboardingFlowProps) {
  const { setUserData } = useUserData()
  const [currentStep, setCurrentStep] = useState(0)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    initial_balance: "",
    avg_monthly_income: "",
    income_frequency: "monthly" as "weekly" | "bi-weekly" | "monthly" | "annual",
    currency: "USD" as "USD" | "EUR" | "GBP" | "CAD" | "AUD",
  })

  const steps = [{ title: "Welcome" }, { title: "About You" }, { title: "Financial Setup" }]

  const handleNext = () => {
    if (currentStep === 1 && !formData.name.trim()) {
      alert("Please enter your name")
      return
    }
    if (currentStep === 2 && (!formData.initial_balance || !formData.avg_monthly_income)) {
      alert("Please fill in all financial information")
      return
    }

    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1)
    } else {
      setUserData(formData)
      onComplete()
    }
  }

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const updateFormData = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const progress = ((currentStep + 1) / steps.length) * 100

  return (
    <div className="min-h-screen bg-gradient-to-br from-card to-background flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        {/* Progress Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-2xl font-bold text-card-foreground">FinGenie</h1>
            <span className="text-sm text-muted-foreground">
              Step {currentStep + 1} of {steps.length}
            </span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        <Card className="shadow-lg">
          <CardContent className="p-8">
            {currentStep === 0 && (
              <div className="text-center space-y-6">
                <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                  <DollarSign className="h-8 w-8 text-primary" />
                </div>
                <div>
                  <CardTitle className="text-3xl mb-4">Welcome to FinGenie</CardTitle>
                  <CardDescription className="text-lg leading-relaxed">
                    Your AI-powered financial coach that adapts to your unique situation. Let's set up your financial
                    profile in just a couple of steps.
                  </CardDescription>
                </div>
              </div>
            )}

            {currentStep === 1 && (
              <div className="space-y-6">
                <div>
                  <CardTitle className="text-2xl mb-2">Tell Us About Yourself</CardTitle>
                  <CardDescription>Let's start with the basics so we can personalize your experience.</CardDescription>
                </div>

                <div className="space-y-4">
                  <div>
                    <Label htmlFor="name">Your Name</Label>
                    <Input
                      id="name"
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={(e) => updateFormData("name", e.target.value)}
                    />
                  </div>

                  <div>
                    <Label htmlFor="email">Email (Optional)</Label>
                    <Input
                      id="email"
                      placeholder="you@example.com"
                      type="email"
                      value={formData.email}
                      onChange={(e) => updateFormData("email", e.target.value)}
                    />
                  </div>
                </div>
              </div>
            )}

            {currentStep === 2 && (
              <div className="space-y-6">
                <div>
                  <CardTitle className="text-2xl mb-2">Financial Setup</CardTitle>
                  <CardDescription>
                    Tell us about your financial situation so we can personalize your experience.
                  </CardDescription>
                </div>

                <div className="space-y-4">
                  <div>
                    <Label htmlFor="balance">Initial Balance</Label>
                    <Input
                      id="balance"
                      placeholder="5000"
                      type="number"
                      value={formData.initial_balance}
                      onChange={(e) => updateFormData("initial_balance", e.target.value)}
                    />
                  </div>

                  <div>
                    <Label htmlFor="income">Average Monthly Income</Label>
                    <Input
                      id="income"
                      placeholder="3000"
                      type="number"
                      value={formData.avg_monthly_income}
                      onChange={(e) => updateFormData("avg_monthly_income", e.target.value)}
                    />
                  </div>

                  <div>
                    <Label htmlFor="frequency">Income Frequency</Label>
                    <Select
                      value={formData.income_frequency}
                      onValueChange={(value) =>
                        updateFormData("income_frequency", value as "weekly" | "bi-weekly" | "monthly" | "annual")
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select frequency" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="weekly">Weekly</SelectItem>
                        <SelectItem value="bi-weekly">Bi-weekly</SelectItem>
                        <SelectItem value="monthly">Monthly</SelectItem>
                        <SelectItem value="annual">Annual</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="currency">Currency</Label>
                    <Select
                      value={formData.currency}
                      onValueChange={(value) =>
                        updateFormData("currency", value as "USD" | "EUR" | "GBP" | "CAD" | "AUD")
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select currency" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="USD">USD ($)</SelectItem>
                        <SelectItem value="EUR">EUR (€)</SelectItem>
                        <SelectItem value="GBP">GBP (£)</SelectItem>
                        <SelectItem value="CAD">CAD (C$)</SelectItem>
                        <SelectItem value="AUD">AUD (A$)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
            )}

            <div className="flex justify-between mt-8">
              <Button
                variant="outline"
                onClick={handleBack}
                disabled={currentStep === 0}
                className="flex items-center space-x-2 bg-transparent"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Back</span>
              </Button>

              <Button onClick={handleNext} className="flex items-center space-x-2">
                <span>{currentStep === steps.length - 1 ? "Get Started" : "Next"}</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
