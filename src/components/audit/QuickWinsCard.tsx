'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { CheckCircle2, Circle, Zap } from 'lucide-react'
import { TiltCard } from '@/components/ui/TiltCard'

export function QuickWinsCard({ wins }: { wins: string[] }) {
  const [checked, setChecked] = useState<Set<number>>(new Set())

  if (!wins?.length) return null

  function toggle(i: number) {
    setChecked((prev) => {
      const next = new Set(prev)
      next.has(i) ? next.delete(i) : next.add(i)
      return next
    })
  }

  const done = checked.size
  const total = wins.length

  return (
    <TiltCard>
      <div className="bg-[#0d0d0d] border border-[#C8FF00]/15 rounded-2xl p-7 relative overflow-hidden">
        <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-[#C8FF00]/[0.05] rounded-full blur-3xl pointer-events-none" />

        <div className="flex items-center justify-between mb-5 relative z-10">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-[#C8FF00]/10 border border-[#C8FF00]/20 flex items-center justify-center">
              <Zap size={16} className="text-[#C8FF00]" />
            </div>
            <div>
              <div className="text-[10px] font-bold uppercase tracking-[3px] text-[#C8FF00]">Quick Wins</div>
              <div className="text-sm font-bold text-white">Do These Right Now</div>
            </div>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold font-mono text-white">{done}<span className="text-neutral-600">/{total}</span></div>
            <div className="text-[10px] text-neutral-500 uppercase tracking-widest">Done</div>
          </div>
        </div>

        {/* Progress bar */}
        <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden mb-5 relative z-10">
          <motion.div
            animate={{ width: `${total ? (done / total) * 100 : 0}%` }}
            transition={{ duration: 0.4 }}
            className="h-full bg-[#C8FF00] rounded-full shadow-[0_0_10px_rgba(200,255,0,0.4)]"
          />
        </div>

        <ul className="flex flex-col gap-3 relative z-10">
          {wins.map((win, i) => (
            <motion.li
              key={i}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.07 }}
              onClick={() => toggle(i)}
              className="flex items-start gap-3 cursor-pointer group"
            >
              <div className="mt-0.5 flex-shrink-0">
                {checked.has(i) ? (
                  <CheckCircle2 size={17} className="text-[#C8FF00]" />
                ) : (
                  <Circle size={17} className="text-neutral-600 group-hover:text-neutral-400 transition-colors" />
                )}
              </div>
              <span className={`text-[13px] leading-relaxed transition-colors ${
                checked.has(i) ? 'line-through text-neutral-600' : 'text-neutral-300 group-hover:text-white'
              }`}>
                {win}
              </span>
            </motion.li>
          ))}
        </ul>

        {done === total && total > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-5 pt-4 border-t border-[#C8FF00]/10 text-center relative z-10"
          >
            <span className="text-sm font-bold text-[#C8FF00]">
              🎉 All quick wins done — your code is significantly safer!
            </span>
          </motion.div>
        )}
      </div>
    </TiltCard>
  )
}
