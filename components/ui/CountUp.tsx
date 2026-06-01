'use client'

import { useEffect, useRef, useState } from 'react'

interface CountUpProps {
  value: string
  className?: string
}

function parseValue(raw: string): { num: number; suffix: string } {
  const match = raw.match(/^(\d+)(\+?)$/)
  if (match) return { num: parseInt(match[1], 10), suffix: match[2] ?? '' }
  return { num: 0, suffix: raw }
}

export default function CountUp({ value, className = '' }: CountUpProps) {
  const { num, suffix } = parseValue(value)
  const [display, setDisplay] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const ran = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el || ran.current) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !ran.current) {
          ran.current = true
          const duration = 1400
          const steps = 50
          const interval = duration / steps
          let step = 0
          const timer = setInterval(() => {
            step++
            const progress = step / steps
            // ease-out cubic
            const eased = 1 - Math.pow(1 - progress, 3)
            setDisplay(Math.round(eased * num))
            if (step >= steps) clearInterval(timer)
          }, interval)
        }
      },
      { threshold: 0.5 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [num])

  return (
    <span ref={ref} className={className}>
      {display}
      {suffix}
    </span>
  )
}
