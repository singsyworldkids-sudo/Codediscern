'use client'
import { useEffect, useState, useRef } from 'react'
import { useInView } from 'framer-motion'

export function ScoreRing({
  score,
  label,
  color,
  size = 88,
}: {
  score: number
  label: string
  color: string
  size?: number
}) {
  const r = size * 0.41
  const circ = 2 * Math.PI * r
  const [anim, setAnim] = useState(0)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-30px' })

  useEffect(() => {
    if (!inView) return
    const t = setTimeout(() => setAnim(score), 150)
    return () => clearTimeout(t)
  }, [inView, score])

  const dash = circ - (anim / 100) * circ
  const label2 =
    score >= 86 ? 'Excellent' :
    score >= 71 ? 'Good' :
    score >= 51 ? 'Fair' :
    score >= 26 ? 'Poor' : 'Critical'

  return (
    <div ref={ref} className="flex flex-col items-center gap-2">
      <div className="relative" style={{ width: size, height: size }}>
        {/* Background glow */}
        <div
          className="absolute inset-0 rounded-full opacity-0 hover:opacity-20 transition-opacity duration-500 blur-xl"
          style={{ background: color }}
        />
        <svg width={size} height={size} className="-rotate-90 relative z-10">
          {/* Track */}
          <circle
            cx={size / 2} cy={size / 2} r={r}
            fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="5"
          />
          {/* Progress */}
          <circle
            cx={size / 2} cy={size / 2} r={r}
            fill="none" stroke={color} strokeWidth="5"
            strokeDasharray={circ}
            strokeDashoffset={dash}
            strokeLinecap="round"
            style={{ transition: 'stroke-dashoffset 1.3s cubic-bezier(0.4,0,0.2,1)' }}
          />
        </svg>
        {/* Center text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center z-20">
          <span className="text-lg font-bold font-mono leading-none" style={{ color }}>
            {anim}
          </span>
          <span className="text-[8px] text-neutral-600 uppercase tracking-widest mt-0.5">%</span>
        </div>
      </div>
      <div className="text-center">
        <div className="text-[10px] uppercase tracking-widest text-neutral-400 font-semibold">{label}</div>
        <div className="text-[9px] uppercase tracking-widest mt-0.5" style={{ color, opacity: 0.7 }}>{label2}</div>
      </div>
    </div>
  )
}
