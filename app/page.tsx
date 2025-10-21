"use client"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { GraduationCap, Sparkles } from "lucide-react"

export default function GraduationCountdown() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  })
  const [isGraduated, setIsGraduated] = useState(false)
  const [mounted, setMounted] = useState(false)

  // Graduation date: December 20, 2025, 7:00 PM
  const graduationDate = new Date("2025-12-20T19:00:00")

  useEffect(() => {
    setMounted(true)

    const calculateTimeLeft = () => {
      const now = new Date()
      const difference = graduationDate.getTime() - now.getTime()

      if (difference <= 0) {
        setIsGraduated(true)
        return
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24))
      const hours = Math.floor((difference / (1000 * 60 * 60)) % 24)
      const minutes = Math.floor((difference / 1000 / 60) % 60)
      const seconds = Math.floor((difference / 1000) % 60)

      setTimeLeft({ days, hours, minutes, seconds })
    }

    calculateTimeLeft()
    const timer = setInterval(calculateTimeLeft, 1000)

    return () => clearInterval(timer)
  }, [])

  if (!mounted) {
    return null
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-secondary/20 to-accent/30 flex flex-col items-center justify-center p-4 md:p-8 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-32 h-32 bg-primary/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-accent/10 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-secondary/10 rounded-full blur-2xl animate-pulse delay-500" />
      </div>

      <div className="max-w-5xl w-full space-y-8 md:space-y-12 relative z-10 animate-fade-in">
        {/* Header */}
        <div className="text-center space-y-4 animate-slide-down">
          <div className="flex items-center justify-center gap-3 mb-6">
            <GraduationCap className="w-12 h-12 md:w-16 md:h-16 text-primary animate-bounce" />
            <Sparkles className="w-8 h-8 md:w-10 md:h-10 text-accent animate-pulse" />
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground text-balance leading-tight">
            Contagem Regressiva para Formatura
          </h1>
          <p className="text-xl md:text-2xl lg:text-3xl text-muted-foreground text-balance">
            [Seu Nome Completo], Turma de Informática 2025
          </p>
        </div>

        {/* Countdown or Congratulations */}
        {!isGraduated ? (
          <Card className="p-8 md:p-12 bg-card/80 backdrop-blur-sm border-2 shadow-2xl animate-scale-in">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
              {[
                { label: "Dias", value: timeLeft.days },
                { label: "Horas", value: timeLeft.hours },
                { label: "Minutos", value: timeLeft.minutes },
                { label: "Segundos", value: timeLeft.seconds },
              ].map((item, index) => (
                <div
                  key={item.label}
                  className="text-center space-y-2 animate-fade-in"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="text-5xl md:text-6xl lg:text-7xl font-bold text-primary tabular-nums transition-all duration-300 hover:scale-110">
                    {item.value.toString().padStart(2, "0")}
                  </div>
                  <div className="text-sm md:text-base lg:text-lg text-muted-foreground uppercase tracking-wider font-medium">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        ) : (
          <Card className="p-8 md:p-12 bg-gradient-to-br from-primary/10 to-accent/10 backdrop-blur-sm border-2 border-primary shadow-2xl animate-celebration">
            <div className="text-center space-y-4">
              <div className="text-6xl md:text-8xl animate-bounce">🎓</div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground text-balance">Parabéns!</h2>
              <p className="text-xl md:text-2xl text-muted-foreground text-balance">
                O grande dia da nossa formatura chegou!
              </p>
            </div>
          </Card>
        )}

        {/* Graduation Image */}
        <div className="relative rounded-2xl overflow-hidden shadow-2xl animate-fade-in border-2 border-border">
          <img
            src="/graduation-ceremony-celebration-with-students-thro.jpg"
            alt="Celebração de formatura"
            className="w-full h-64 md:h-96 object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
        </div>

        {/* Personal Message */}
        <Card className="p-6 md:p-10 bg-card/80 backdrop-blur-sm shadow-xl animate-slide-up">
          <div className="space-y-4 text-center">
            <h3 className="text-2xl md:text-3xl font-bold text-foreground">O Que Vem Depois?</h3>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed text-balance max-w-3xl mx-auto">
              Depois da formatura, planejo viajar com meus amigos e aproveitar as férias! Vai ser uma aventura incrível
              celebrando essa conquista especial e criando memórias inesquecíveis juntos.
            </p>
          </div>
        </Card>

        {/* Footer */}
        <div className="text-center text-sm md:text-base text-muted-foreground animate-fade-in">
          <p>20 de Dezembro de 2025 • 19:00</p>
        </div>
      </div>
    </main>
  )
}
