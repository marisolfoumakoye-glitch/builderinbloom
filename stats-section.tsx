"use client"

import { useRef, useState, useEffect } from "react"
import { motion, useInView } from "framer-motion"

interface CounterProps {
  to: number
  duration?: number
  prefix?: string
  suffix?: string
}

function AnimatedCounter({ to, duration = 2, prefix = "", suffix = "" }: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!inView) return
    let frame = 0
    const totalFrames = duration * 60
    const increment = to / totalFrames

    const timer = setInterval(() => {
      frame++
      const value = Math.min(Math.round(increment * frame), to)
      setCount(value)
      if (frame >= totalFrames) clearInterval(timer)
    }, 1000 / 60)

    return () => clearInterval(timer)
  }, [inView, to, duration])

  return (
    <span ref={ref}>
      {prefix}
      {count}
      {suffix}
    </span>
  )
}

const stats = [
  { to: 3, prefix: "", suffix: "", label: "Experience Tiers" },
  { to: 97, prefix: "$", suffix: "", label: "Entry Price" },
  { to: 12, prefix: "", suffix: " wks", label: "Canopy Journey" },
  { to: 100, prefix: "", suffix: "%", label: "Faith-Rooted" },
]

export function StatsSection() {
  return (
    <section className="bg-forest py-16 lg:py-20 relative overflow-hidden">
      {/* Subtle shimmer line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

      <div className="max-w-5xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4">
          {stats.map(({ to, prefix, suffix, label }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              className="text-center group"
            >
              <div className="font-playfair text-4xl lg:text-5xl text-gold font-bold mb-2 tabular-nums">
                <AnimatedCounter to={to} prefix={prefix} suffix={suffix} duration={2} />
              </div>
              <div className="w-8 h-px bg-gold/30 mx-auto mb-2 group-hover:w-16 transition-all duration-500" />
              <p className="text-cream/55 text-[10px] tracking-[0.3em] uppercase">{label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
