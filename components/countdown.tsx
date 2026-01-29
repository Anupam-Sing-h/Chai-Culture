"use client"

import { useState, useEffect } from "react"

interface TimeLeft {
  days: number
  hours: number
  minutes: number
  seconds: number
}

export default function Countdown() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({ days: 0, hours: 0, minutes: 0, seconds: 0 })
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    
    // Set launch date to 60 days from now
    const launchDate = new Date()
    launchDate.setDate(launchDate.getDate() + 60)

    const calculateTimeLeft = () => {
      const difference = launchDate.getTime() - new Date().getTime()
      
      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        })
      }
    }

    calculateTimeLeft()
    const timer = setInterval(calculateTimeLeft, 1000)

    return () => clearInterval(timer)
  }, [])

  if (!mounted) {
    return (
      <div className="flex gap-4 sm:gap-6">
        {[0, 0, 0, 0].map((_, i) => (
          <div key={i} className="flex flex-col items-center">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-lg bg-chai-brown/50 border border-chai-gold/20 flex items-center justify-center backdrop-blur-sm">
              <span className="text-2xl sm:text-3xl font-serif font-bold text-chai-gold">--</span>
            </div>
            <span className="mt-2 text-xs sm:text-sm text-chai-cream-dark uppercase tracking-wider">
              {["Days", "Hours", "Minutes", "Seconds"][i]}
            </span>
          </div>
        ))}
      </div>
    )
  }

  const timeUnits = [
    { label: "Days", value: timeLeft.days },
    { label: "Hours", value: timeLeft.hours },
    { label: "Minutes", value: timeLeft.minutes },
    { label: "Seconds", value: timeLeft.seconds },
  ]

  return (
    <div className="flex gap-4 sm:gap-6">
      {timeUnits.map((unit) => (
        <div key={unit.label} className="flex flex-col items-center">
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-lg bg-chai-brown/50 border border-chai-gold/20 flex items-center justify-center backdrop-blur-sm hover:border-chai-gold/50 transition-colors duration-300">
            <span className="text-2xl sm:text-3xl font-serif font-bold text-chai-gold">
              {String(unit.value).padStart(2, "0")}
            </span>
          </div>
          <span className="mt-2 text-xs sm:text-sm text-chai-cream-dark uppercase tracking-wider">
            {unit.label}
          </span>
        </div>
      ))}
    </div>
  )
}
