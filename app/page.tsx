"use client"

import { useState, useEffect } from "react"
import { OnboardingFlow } from "@/components/onboarding-flow"
import { Dashboard } from "@/components/dashboard"
import { useUserData } from "@/lib/user-context"

export default function Home() {
  const { userData, isLoading } = useUserData()
  const [isOnboarded, setIsOnboarded] = useState(false)

  useEffect(() => {
    if (!isLoading) {
      setIsOnboarded(!!userData)
    }
  }, [userData, isLoading])

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="h-8 w-8 rounded-full border-4 border-primary border-t-transparent animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading FinGenie...</p>
        </div>
      </div>
    )
  }

  if (!isOnboarded) {
    return <OnboardingFlow onComplete={() => setIsOnboarded(true)} />
  }

  return <Dashboard />
}
