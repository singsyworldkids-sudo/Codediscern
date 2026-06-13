'use client'
import { useEffect, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

export function Counter({ target, suffix = '' }: { target: number; suffix?: string }) {
  const [val, setVal] = useState(0)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-50px' })

  useEffect(() => {
    if (!inView) return
    let start = 0
    const step = Math.max(1, Math.ceil(target / 60))
    const id = setInterval(() => {
      start += step
      if (start >= target) {
        setVal(target)
        clearInterval(id)
      } else {
        setVal(start)
      }
    }, 16)
    return () => clearInterval(id)
  }, [inView, target])

  return (
    <motion.span ref={ref} className="font-mono">
      {val.toLocaleString()}
      {suffix}
    </motion.span>
  )
}
