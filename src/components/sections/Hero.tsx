'use client'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Button } from '@/components/ui/Button'

const TYPE_WORDS = ['Broken.', 'Vulnerable.', 'Unoptimized.', 'Risky.', 'Untested.']

function TypeWriter() {
  const [idx, setIdx] = useState(0)
  const [char, setChar] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = TYPE_WORDS[idx]
    const speed = deleting ? 40 : 80
    const t = setTimeout(() => {
      if (!deleting && char < current.length) setChar((c) => c + 1)
      else if (!deleting && char === current.length) setTimeout(() => setDeleting(true), 1200)
      else if (deleting && char > 0) setChar((c) => c - 1)
      else {
        setDeleting(false)
        setIdx((i) => (i + 1) % TYPE_WORDS.length)
      }
    }, speed)
    return () => clearTimeout(t)
  }, [char, deleting, idx])

  return (
    <span className="text-[#C8FF00]">
      {TYPE_WORDS[idx].slice(0, char)}
      <span className="animate-pulse2">|</span>
    </span>
  )
}

export function Hero() {
  const router = useRouter()
  const goToAudit = () => router.push('/audit')

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-28 pb-16 overflow-hidden bg-[#050505]">
      {/* Grid background */}
      <div className="absolute inset-0 grid-bg [mask-image:radial-gradient(ellipse_80%_80%_at_50%_50%,#000_60%,transparent_100%)] pointer-events-none" />

      {/* Glow orbs */}
      <div className="absolute top-[10%] left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-[#C8FF00]/[0.06] rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute top-[40%] right-0 w-[400px] h-[300px] bg-red-500/[0.04] rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 flex flex-col items-center text-center gap-7 relative z-10">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-white/[0.03] text-[11px] font-bold uppercase tracking-[2px] text-neutral-400"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#C8FF00] animate-pulse2" />
          AI Code Discernment Engine — v2.4.1
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-[44px] sm:text-6xl md:text-7xl lg:text-8xl font-extrabold tracking-tighter text-white leading-[0.95] max-w-4xl"
        >
          Your AI Code Is <TypeWriter />
          <br />
          <span className="text-white/40 italic font-normal font-serif" style={{ fontFamily: "'Instrument Serif', serif" }}>
            We Fix That.
          </span>
        </motion.h1>

        {/* Subhead */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-sm md:text-base text-neutral-400 max-w-lg leading-relaxed font-light"
        >
          Paste your AI-generated code. Get a ruthless security audit, optimized refactor,
          and gamified Discernment Scorecard — in seconds. Stop shipping hidden bugs.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex items-center gap-6 flex-wrap justify-center pt-2"
        >
          <Button variant="primary" size="lg" icon={<ArrowRight size={16} />} onClick={goToAudit}>
            Run Free Audit
          </Button>
          <div className="flex items-center gap-3 text-sm text-neutral-500">
            <div className="flex -space-x-2">
              {['JD', 'AS', 'MR', 'PK'].map((i) => (
                <div
                  key={i}
                  className="w-8 h-8 rounded-full bg-neutral-800 border-2 border-[#050505] flex items-center justify-center text-[10px] font-semibold text-neutral-300"
                >
                  {i}
                </div>
              ))}
            </div>
            <span>
              <strong className="text-white">2,400+</strong> audits run this week
            </span>
          </div>
        </motion.div>

        {/* Preview card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="w-full max-w-4xl mt-6"
        >
          <div className="bg-[#0d0d0d] border border-white/[0.07] rounded-2xl overflow-hidden shadow-[0_40px_80px_rgba(0,0,0,0.5)]">
            <div className="flex items-center justify-between px-4 py-3 bg-[#111] border-b border-white/5">
              <div className="flex gap-1.5">
                <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
                <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
                <span className="w-3 h-3 rounded-full bg-[#28c840]" />
              </div>
              <span className="text-[11px] text-neutral-500 font-mono">discern_audit.js — CodeDiscern</span>
              <span className="flex items-center gap-1.5 text-[10px] text-[#C8FF00] uppercase tracking-[2px] bg-[#C8FF00]/5 border border-[#C8FF00]/15 px-2.5 py-1 rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C8FF00] animate-pulse2" />
                Live Analysis
              </span>
            </div>
            <div className="grid md:grid-cols-2">
              <div className="p-5 border-b md:border-b-0 md:border-r border-white/5 bg-red-500/[0.03]">
                <div className="text-[10px] font-bold uppercase tracking-[2px] text-[#ff5f57] mb-3 font-mono">
                  ⚠ Original
                </div>
                <pre className="font-mono text-[11px] text-neutral-500 leading-7 whitespace-pre-wrap">{`// ❌ No input validation
async function fetchUser(id) {
  const res = await fetch(
    '/api/user/' + id  // SQLi risk
  );
  return res.json(); // No error handling
}`}</pre>
              </div>
              <div className="p-5 bg-[#C8FF00]/[0.03]">
                <div className="text-[10px] font-bold uppercase tracking-[2px] text-[#C8FF00] mb-3 font-mono">
                  ✓ Refactored
                </div>
                <pre className="font-mono text-[11px] text-[#C8FF00] leading-7 whitespace-pre-wrap">{`// ✓ FIXED: Validated + typed
async function fetchUser(
  id: string
): Promise<User | null> {
  if (!UUID_REGEX.test(id))
    throw new ValidationError();
  return api.get(\`/users/\${id}\`);
}`}</pre>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Scroll hint */}
        <motion.button
          onClick={goToAudit}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="flex items-center gap-1.5 text-[11px] uppercase tracking-widest text-neutral-500 hover:text-white transition-colors mt-2"
        >
          Try it live <ArrowUpRight size={12} />
        </motion.button>
      </div>
    </section>
  )
}
