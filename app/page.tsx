"use client"

import { useState, useEffect } from "react"
import CountdownTimer from "@/components/countdown-timer"
import GraduationMessage from "@/components/graduation-message"

export default function Home() {
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
  }, [])

  if (!isClient) {
    return null
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-2xl">
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 mb-4 animate-pulse">
            Formatura Kaike
          </h1>
          <p className="text-2xl md:text-3xl text-gray-700 dark:text-gray-300 font-semibold">Turma de 2025</p>
        </div>

        <CountdownTimer />

        <GraduationMessage />
      </div>
    </main>
  )
}
