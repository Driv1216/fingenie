import type React from "react"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { UserProvider } from "@/lib/user-context"
import "./globals.css"

export const metadata = {
  title: "FinGenie - Your AI Financial Coach",
  description: "Get personalized financial coaching powered by AI",
    generator: 'v0.app'
}

export const viewport = {
  themeColor: "#164e63",
  userScalable: true,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${GeistSans.className} ${GeistMono.className}`}>
        <UserProvider>{children}</UserProvider>
      </body>
    </html>
  )
}
