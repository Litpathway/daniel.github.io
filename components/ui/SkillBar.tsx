'use client'

import { useEffect, useRef, useState } from 'react'

interface SkillBarProps {
  percent: number
  color?: string
}

export default function SkillBar({ percent, color = '#2fe07f' }: SkillBarProps) {
  const [width, setWidth] = useState(0)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setWidth(percent), 100)
          observer.unobserve(el)
        }
      },
      { threshold: 0.3 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [percent])

  return (
    <div
      ref={ref}
      className="h-1.5 w-full rounded-full overflow-hidden"
      style={{ background: 'rgba(255,255,255,0.06)' }}
      role="progressbar"
      aria-valuenow={percent}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div
        className="h-full rounded-full transition-all duration-1000 ease-out"
        style={{ width: `${width}%`, background: color }}
      />
    </div>
  )
}
