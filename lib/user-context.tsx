"use client"

import { createContext, useContext, type ReactNode, useState, useEffect } from "react"

export interface UserData {
  initial_balance: string
  avg_monthly_income: string
  income_frequency: "weekly" | "bi-weekly" | "monthly" | "annual"
  currency: "USD" | "EUR" | "GBP" | "CAD" | "AUD"
  name?: string
  email?: string
}

interface UserContextType {
  userData: UserData | null
  setUserData: (data: UserData) => void
  clearUserData: () => void
  isLoading: boolean
}

const UserContext = createContext<UserContextType | undefined>(undefined)

export function UserProvider({ children }: { children: ReactNode }) {
  const [userData, setUserData] = useState<UserData | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  // Load data from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem("fingenie_user_data")
    if (stored) {
      try {
        setUserData(JSON.parse(stored))
      } catch (error) {
        console.error("[v0] Failed to parse stored user data:", error)
      }
    }
    setIsLoading(false)
  }, [])

  const handleSetUserData = (data: UserData) => {
    setUserData(data)
    localStorage.setItem("fingenie_user_data", JSON.stringify(data))
  }

  const handleClearUserData = () => {
    setUserData(null)
    localStorage.removeItem("fingenie_user_data")
  }

  return (
    <UserContext.Provider
      value={{
        userData,
        setUserData: handleSetUserData,
        clearUserData: handleClearUserData,
        isLoading,
      }}
    >
      {children}
    </UserContext.Provider>
  )
}

export function useUserData() {
  const context = useContext(UserContext)
  if (context === undefined) {
    throw new Error("useUserData must be used within UserProvider")
  }
  return context
}
