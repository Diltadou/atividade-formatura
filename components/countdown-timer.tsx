"use client"

import { useState, useEffect } from "react"

interface TimeLeft {
  dias: number
  horas: number
  minutos: number
  segundos: number
  finished: boolean
}

export default function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    dias: 0,
    horas: 0,
    minutos: 0,
    segundos: 0,
    finished: false,
  })

  useEffect(() => {
    const calculateTimeLeft = () => {
      const graduationDate = new Date("2025-12-11T19:00:00").getTime()
      const now = new Date().getTime()
      const difference = graduationDate - now

      if (difference > 0) {
        setTimeLeft({
          dias: Math.floor(difference / (1000 * 60 * 60 * 24)),
          horas: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutos: Math.floor((difference / 1000 / 60) % 60),
          segundos: Math.floor((difference / 1000) % 60),
          finished: false,
        })
      } else {
        setTimeLeft({
          dias: 0,
          horas: 0,
          minutos: 0,
          segundos: 0,
          finished: true,
        })
      }
    }

    calculateTimeLeft()
    const timer = setInterval(calculateTimeLeft, 1000)

    return () => clearInterval(timer)
  }, [])

  if (timeLeft.finished) {
    return (
      <div className="bg-gradient-to-r from-green-400 to-emerald-500 rounded-2xl p-8 md:p-12 shadow-2xl text-center mb-12 animate-bounce">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">🎓 Parabéns! 🎓</h2>
        <p className="text-xl md:text-2xl text-white font-semibold">O grande dia da nossa formatura chegou!</p>
      </div>
    )
  }

  const TimeUnit = ({ value, label }: { value: number; label: string }) => (
    <div className="flex flex-col items-center">
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 md:p-8 shadow-lg transform transition hover:scale-110">
        <span className="text-4xl md:text-6xl font-bold text-blue-600 dark:text-blue-400 tabular-nums">
          {String(value).padStart(2, "0")}
        </span>
      </div>
      <p className="text-gray-600 dark:text-gray-400 font-semibold mt-3 text-sm md:text-base uppercase tracking-widest">
        {label}
      </p>
    </div>
  )

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 md:p-12 shadow-2xl mb-12">
      <h2 className="text-2xl md:text-3xl font-bold text-center text-gray-800 dark:text-white mb-8">Faltam:</h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
        <TimeUnit value={timeLeft.dias} label="Dias" />
        <TimeUnit value={timeLeft.horas} label="Horas" />
        <TimeUnit value={timeLeft.minutos} label="Minutos" />
        <TimeUnit value={timeLeft.segundos} label="Segundos" />
      </div>
    </div>
  )
}
