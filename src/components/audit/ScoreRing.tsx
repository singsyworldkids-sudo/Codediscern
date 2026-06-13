'use client'
import { useEffect, useState, useRef } from 'react'
import { useInView } from 'framer-motion'

export function ScoreRing({ score, label, color }: { score: number; label: string; color: string }) {
  const r = 36
  const circ = 2 * Math.PI * r
  const [anim, setAnim] = useState(0)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-50px' })

  useEffect(() => {
    if (inView) {
      const t = setTimeout(() => setAnim(score), 200)
      return () => clearTimeout(t)
    }
  }, [inView, score])

  const dash = circ - (anim / 100) * circ

  return (
    <div ref={ref} className="flex flex-col items-center gap-1">
      <div className="relative w-[88px] h-[88px]">
        <svg width="88" height="88" className="-rotate-90 absolute inset-0">
          <circle cx="44" cy="44" r={r} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="5" />
          <circle
            cx="44"
            cy="44"
            r={r}
            fill="none"
            stroke={color}
            strokeWidth="5"
            strokeDasharray={circ}
            strokeDashoffset={dash}
            strokeLinecap="round"
            style={{ transition: 'stroke-dashoffset 1.2s cubic-bezier(0.4,0,0.2,1)' }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-xl font-bold font-mono" style={{ color }}>
            {anim}%
          </span>
        </div>
      </div>
      <span className="text-[10px] uppercase tracking-widest text-neutral-400 mt-1">{label}</span>
    </div>
  )
}
